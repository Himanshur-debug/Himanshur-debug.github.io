# Himanshu Rattan — Portfolio

Personal developer portfolio deployed via GitHub Pages: **[himanshur-debug.github.io](https://himanshur-debug.github.io)**

## Stack

- **Frontend:** Vanilla HTML5, CSS3, ES6+ JavaScript (strict CSP, zero `innerHTML`)
- **3D Showcase:** Lazy-loaded [LUME](https://lume.io) 3D orbital carousel bundled with Vite (`assets/lume-scenes.js`)
- **Hosting:** GitHub Pages (`main` branch, root `/`)

## Project Structure

```text
├── index.html                  # Page markup, modals, and strict CSP
├── style.css                   # Dark/light theme tokens, responsive & print styles
├── script.js                   # UI logic, CSS 3D hero tilt, modals, lazy LUME loader
├── theme-init.js               # Pre-paint theme initializer (zero FOUC)
├── src/lume-scenes.js          # LUME 3D orbital carousel source
├── assets/lume-scenes.js       # Prebuilt Vite bundle served by GitHub Pages
└── scripts/verify-portfolio.mjs # Security, CSP, bundle, and unit verification suite
```

## Development

Requires **Node.js >= 18**.

```bash
npm install          # Install Vite and LUME dependencies
npm run build        # Rebuild assets/lume-scenes.js from src/lume-scenes.js
npm run verify       # Run security, CSP, bundle, and unit checks
python3 -m http.server 8000  # Local preview at http://localhost:8000
```

## Contact

- **Portfolio:** [himanshur-debug.github.io](https://himanshur-debug.github.io)
- **GitHub:** [github.com/Himanshur-debug](https://github.com/Himanshur-debug)
- **LinkedIn:** [linkedin.com/in/himanshurattan](https://www.linkedin.com/in/himanshurattan/)
- **Email:** [himanshu.rattan01@gmail.com](mailto:himanshu.rattan01@gmail.com)
