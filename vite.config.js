import { defineConfig } from 'vite';
import { transform } from 'esbuild';

/**
 * Targeted Vite build transforms for lume@0.3.0-alpha.46 (zero node_modules edits):
 * 1. Tree-shaking fix: Scene.js imports `{ version }` from `../index.js` (with an
 *    upstream TODO noting it breaks ESM tree-shaking), which pulls in unused
 *    FBX/GLTF/Collada loaders and duplicates Three.js.
 * 2. Strict CSP fix (script-src 'self', style-src 'self', zero 'unsafe-eval'/'unsafe-inline'):
 *    - Scene.js uses `solid-js/html` (which calls `new Function`) for a tiny
 *      3-div Shadow DOM template. Replace it with pure DOM + Solid createEffect.
 *    - @lume/element's unused `eventAttribute` handler calls `new Function(str)`.
 *      Replace it with a hard throw so zero `new Function` remains in the bundle.
 *    - @lume/element's LumeElement.#setStyle() injects inline <style> tags via
 *      `innerHTML`, which strict `style-src 'self'` blocks (breaking Shadow DOM
 *      layer layout). Replace all 3 injections with constructable `adoptedStyleSheets`
 *      (`CSSStyleSheet.replaceSync`), with idempotent refcounted handle cleanup and
 *      fail-closed no-op fallback if adoptedStyleSheets is unavailable.
 */
function lumeCspAndTreeShakeFix() {
  return {
    name: 'lume-csp-and-tree-shake-fix',
    transform(code, id) {
      if (/lume[\\/]dist[\\/]core[\\/]Scene\.js$/.test(id)) {
        const versionRegex = /import\s*\{\s*version\s*\}\s*from\s*['"]\.\.\/index\.js['"]\s*;/;
        if (!versionRegex.test(code)) {
          this.error('lume-csp-and-tree-shake-fix: Scene.js version import did not match.');
        }
        let patched = code.replace(versionRegex, "const version = '0.3.0-alpha.46';");

        const htmlImportRegex = /import\s+html\s+from\s+['"]solid-js\/html['"]\s*;/;
        if (!htmlImportRegex.test(patched)) {
          this.error('lume-csp-and-tree-shake-fix: Scene.js solid-js/html import did not match.');
        }
        patched = patched.replace(htmlImportRegex, '');

        const templateRegex = /template\s*=\s*\(\)\s*=>\s*html\s*`[\s\S]*?<slot\s+name="misc"><\/slot>\s*<\/div>\s*<\/div>\s*`;/;
        if (!templateRegex.test(patched)) {
          this.error('lume-csp-and-tree-shake-fix: Scene.js template pattern did not match; aborting build to protect strict CSP.');
        }
        patched = patched.replace(
          templateRegex,
          `template = () => {
            const container = document.createElement('div');
            container.className = 'container';
            const cssLayer = document.createElement('div');
            cssLayer.className = 'CSS3DLayer';
            this._cssLayer = cssLayer;
            createEffect(() => {
              cssLayer.style.zIndex = this.swapLayers ? '1' : '';
            });
            const glLayer = document.createElement('div');
            glLayer.className = 'WebGLLayer';
            this._glLayer = glLayer;
            const miscLayer = document.createElement('div');
            miscLayer.className = 'MiscellaneousLayer';
            this._miscLayer = miscLayer;
            const miscSlot = document.createElement('slot');
            miscSlot.name = 'misc';
            miscLayer.appendChild(miscSlot);
            container.append(cssLayer, glLayer, miscLayer);
            return container;
          };`
        );

        return { code: patched, map: null };
      }

      if (/@lume[\\/]element[\\/]dist[\\/]decorators[\\/]attribute\.js$/.test(id)) {
        const eventAttrRegex = /from:\s*str\s*=>\s*new\s+Function\(str\)/;
        if (!eventAttrRegex.test(code)) {
          this.error('lume-csp-and-tree-shake-fix: attribute.js eventAttribute pattern did not match.');
        }
        const patched = code.replace(
          eventAttrRegex,
          "from: () => { throw new Error('eventAttribute disabled under strict CSP'); }"
        );
        return { code: patched, map: null };
      }

      if (/@lume[\\/]element[\\/]dist[\\/]LumeElement\.js$/.test(id)) {
        const adoptHelper = `
const __adoptedHandles = new WeakMap();
function __adoptCss(target, cssText) {
  let host = target === document.head ? document : target;
  if (typeof CSSStyleSheet !== 'undefined' && host && 'adoptedStyleSheets' in host) {
    let sheet = new CSSStyleSheet();
    sheet.replaceSync(cssText);
    host.adoptedStyleSheets = [...host.adoptedStyleSheets, sheet];
    let removed = false;
    return {
      remove() {
        if (removed) return;
        removed = true;
        if (host && sheet) {
          host.adoptedStyleSheets = host.adoptedStyleSheets.filter((s) => s !== sheet);
        }
        host = null;
        sheet = null;
      }
    };
  }
  // Fail closed under strict style-src 'self' rather than injecting an inline <style> tag
  return { remove() {} };
}
`;
        let patched = adoptHelper + code;

        // 1. Shadow root static + instance CSS
        const shadowStyleRegex = /const staticStyle = document\.createElement\('style'\);\s*staticStyle\.innerHTML = `[\s\S]*?`;(?:\s*\/\/[^\n]*)*\s*this\.styleRoot\.appendChild\(staticStyle\);/;
        if (!shadowStyleRegex.test(patched)) {
          this.error('lume-csp-and-tree-shake-fix: LumeElement shadow style pattern did not match.');
        }
        patched = patched.replace(
          shadowStyleRegex,
          `const shadowCss = \`\${this.#defaultHostStyle(hostSelector)}\n\${staticCSS}\n\${instanceCSS}\`;
          if (this.#dynamicStyle) { this.#dynamicStyle.remove(); }
          this.#dynamicStyle = __adoptCss(this.styleRoot, shadowCss);`
        );

        // 2. Light DOM shared static CSS (per tagName, refcounted)
        const lightStyleRegex = /const staticStyle = document\.createElement\('style'\);\s*staticStyle\.innerHTML = `[\s\S]*?`;\s*staticStyle\.id = this\.tagName\.toLowerCase\(\);\s*this\.#styleRootNode\.appendChild\(staticStyle\);/;
        if (!lightStyleRegex.test(patched)) {
          this.error('lume-csp-and-tree-shake-fix: LumeElement light style pattern did not match.');
        }
        patched = patched.replace(
          lightStyleRegex,
          `const lightCss = \`\${this.#defaultHostStyle(hostSelector)}\n\${staticCSS ? staticCSS.replaceAll(':host', hostSelector) : staticCSS}\`;
          let rootHandles = __adoptedHandles.get(this.#styleRootNode);
          if (!rootHandles) __adoptedHandles.set(this.#styleRootNode, (rootHandles = new Map()));
          const prevHandle = rootHandles.get(this.tagName);
          if (prevHandle) { prevHandle.remove(); }
          rootHandles.set(this.tagName, __adoptCss(this.#styleRootNode, lightCss));`
        );

        // 3. Light DOM dynamic per-instance CSS
        const dynStyleRegex = /const instanceStyle = \(this\.#dynamicStyle = document\.createElement\('style'\)\);\s*instanceStyle\.id = id;\s*instanceStyle\.innerHTML = instanceCSS\.replaceAll\(':host', `\[\$\{id\}\]`\);\s*const rootNode = this\.getRootNode\(\);\s*this\.#styleRootNode = rootNode === document \? document\.head : rootNode;\s*this\.#styleRootNode\.appendChild\(instanceStyle\);/;
        if (!dynStyleRegex.test(patched)) {
          this.error('lume-csp-and-tree-shake-fix: LumeElement dynamic style pattern did not match.');
        }
        patched = patched.replace(
          dynStyleRegex,
          `const rootNode = this.getRootNode();
          this.#styleRootNode = rootNode === document ? document.head : rootNode;
          if (this.#dynamicStyle) { this.#dynamicStyle.remove(); }
          this.#dynamicStyle = __adoptCss(this.#styleRootNode, instanceCSS.replaceAll(':host', \`[\${id}]\`));`
        );

        // 4. Cleanup shared adopted handle when refCount reaches 0
        const cleanupRegex = /const style = this\.#styleRootNode\.querySelector\('#' \+ this\.tagName\);\s*style\?\.remove\(\);/;
        if (!cleanupRegex.test(patched)) {
          this.error('lume-csp-and-tree-shake-fix: LumeElement cleanup pattern did not match.');
        }
        patched = patched.replace(
          cleanupRegex,
          `const rootHandles = __adoptedHandles.get(this.#styleRootNode);
          const handle = rootHandles?.get(this.tagName);
          if (handle) { handle.remove(); rootHandles.delete(this.tagName); }`
        );

        return { code: patched, map: null };
      }

      return null;
    }
  };
}

/**
 * Vite 6 leaves whitespace/pretty-printing in `build.lib` ES output even when
 * `minify: 'esbuild'` is set. Running esbuild minify on the final single chunk
 * ensures compact production output while preserving ES module exports.
 */
function minifyEsLibChunk() {
  return {
    name: 'minify-es-lib-chunk',
    async renderChunk(code) {
      const result = await transform(code, {
        minify: true,
        target: 'es2020',
        format: 'esm',
        legalComments: 'none'
      });
      return { code: result.code, map: null };
    }
  };
}

export default defineConfig({
  base: './',
  copyPublicDir: false,
  plugins: [lumeCspAndTreeShakeFix(), minifyEsLibChunk()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    outDir: 'assets',
    emptyOutDir: false,
    target: 'es2020',
    minify: 'esbuild',
    sourcemap: false,
    lib: {
      entry: 'src/lume-scenes.js',
      formats: ['es'],
      fileName: () => 'lume-scenes.js'
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true
      }
    }
  }
});
