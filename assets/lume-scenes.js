var Lm = Object.defineProperty, Gh = (i) => {
  throw TypeError(i);
}, Nm = (i, e, t) => e in i ? Lm(i, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : i[e] = t, J = (i, e, t) => Nm(i, typeof e != "symbol" ? e + "" : e, t), Vh = (i, e, t) => e.has(i) || Gh("Cannot " + t), Vr = (i, e) => Object(e) !== e ? Gh('Cannot use the "in" operator on this value') : i.has(e), A = (i, e, t) => (Vh(i, e, "read from private field"), t ? t.call(i) : e.get(i)), ne = (i, e, t) => e.has(i) ? Gh("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(i) : e.set(i, t), ae = (i, e, t, r) => (Vh(i, e, "write to private field"), r ? r.call(i, t) : e.set(i, t), t), ge = (i, e, t) => (Vh(i, e, "access private method"), t), Im = (i, e, t, r) => ({ set _(a) {
  ae(i, e, a, t);
}, get _() {
  return A(i, e, r);
} }), mn, ua, Qi, da, Or, _r, tn, rn, zo, fa, Ac, xu, Mu, bu, wu, Tu, an, Ap, Rp, bo, Hs, Ri, wo, Rc, Cc, Ji, Cp, Pp, xl, Ml, Eu, Au, Pc, zi, Ur, To, Eo, Ao, sn, ss, Ho, Lc, hs, nn, zr, Lp, Np, on, Ci, ns, Ir, ds, ma, Ro, xi, Go, Ru, Cu, Ip, Nc, Ic, Dc, Vo, ln, cn, Co, Po, gn, Oc, Dp, Uc, Fc, Op;
class Dm {
  constructor() {
    ne(this, fa), ne(this, mn, /* @__PURE__ */ new Set()), ne(this, ua, !1), ne(this, Qi, 0), ne(this, da, 0), ne(this, Or, []), ne(this, _r, /* @__PURE__ */ new Set()), ne(this, tn, /* @__PURE__ */ new Set()), ne(this, rn, /* @__PURE__ */ new Set()), ne(this, zo, globalThis.requestAnimationFrame?.bind(globalThis));
  }
  addRenderTask(e) {
    if (typeof e != "function") throw new Error("Render task must be a function.");
    return A(this, Or).includes(e) || (A(this, Or).push(e), ae(this, da, A(this, da) + 1), A(this, ua) || ge(this, fa, Ac).call(this)), e;
  }
  removeRenderTask(e) {
    const t = A(this, Or).indexOf(e);
    t != -1 && (A(this, Or).splice(t, 1), ae(this, da, A(this, da) - 1), t <= A(this, Qi) && ae(this, Qi, A(this, Qi) - 1));
  }
  once(e, t = !0) {
    if (!(!t && A(this, mn).has(e))) return A(this, mn).add(e), this.addRenderTask((r, a) => (e(r, a), !1));
  }
  needsUpdate(e) {
    A(this, _r).has(e) && A(this, _r).delete(e), A(this, _r).add(e), ge(this, fa, Ac).call(this);
  }
  willUpdate(e) {
    return A(this, _r).has(e);
  }
  setFrameRequester(e) {
    ae(this, zo, e);
  }
}
mn = /* @__PURE__ */ new WeakMap(), ua = /* @__PURE__ */ new WeakMap(), Qi = /* @__PURE__ */ new WeakMap(), da = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), zo = /* @__PURE__ */ new WeakMap(), fa = /* @__PURE__ */ new WeakSet(), Ac = async function() {
  if (document.readyState === "loading" && await new Promise((e) => setTimeout(e)), A(this, ua)) return;
  ae(this, ua, !0);
  let i = performance.now();
  for (; A(this, ua); ) {
    const e = await ge(this, fa, xu).call(this), t = e - i;
    ge(this, fa, Mu).call(this, e, t), A(this, mn).clear(), await null, ge(this, fa, bu).call(this, e, t), A(this, Or).length || ae(this, ua, !1), i = e;
  }
}, xu = function() {
  return new Promise((i) => A(this, zo).call(this, i));
}, Mu = function(i, e) {
  for (ae(this, Qi, 0); A(this, Qi) < A(this, da); ae(this, Qi, A(this, Qi) + 1)) {
    const t = A(this, Or)[A(this, Qi)];
    t(i, e) === !1 && this.removeRenderTask(t);
  }
}, bu = function(i, e) {
  if (A(this, _r).size !== 0) {
    for (const t of A(this, _r)) t.update(i, e), Om(t) || A(this, rn).add(t), t.scene && A(this, tn).add(t.scene);
    A(this, _r).clear();
    for (const t of A(this, rn)) t.updateWorldMatrices();
    A(this, rn).clear();
    for (const t of A(this, tn)) t.drawScene();
    A(this, tn).clear();
  }
};
const Qt = new Dm();
function Om(i) {
  let e = i.composedSceneGraphParent;
  for (; e; ) {
    if (Qt.willUpdate(e)) return !0;
    e = e.composedSceneGraphParent;
  }
  return !1;
}
const Um = (i, e) => i === e, wi = Symbol("solid-proxy"), pa = Symbol("solid-track"), Wo = { equals: Um };
let Up = Gp;
const $r = 1, jo = 2, Fp = { owned: null, cleanups: null, context: null, owner: null };
var bt = null;
let bl = null;
let St = null, ni = null, xr = null, dl = 0;
function Wh(i, e) {
  const t = St, r = bt, a = i.length === 0, s = e === void 0 ? r : e, n = a ? Fp : { owned: null, cleanups: null, context: s ? s.context : null, owner: s }, o = a ? i : () => i(Fm(n));
  bt = n, St = null;
  try {
    return ya(o, !0);
  } finally {
    St = t, bt = r;
  }
}
function Fm(i) {
  return () => Bt(() => Sn(i));
}
function Pn(i, e) {
  e = e ? Object.assign({}, Wo, e) : Wo;
  const t = { value: i, observers: null, observerSlots: null, comparator: e.equals || void 0 }, r = (a) => (typeof a == "function" && (a = a(t.value)), Hp(t, a));
  return [zp.bind(t), r];
}
function kc(i, e, t) {
  const r = jh(i, e, !1, $r);
  Ln(r);
}
function It(i, e, t) {
  Up = Hm;
  const r = jh(i, e, !1, $r);
  r.user = !0, xr ? xr.push(r) : Ln(r);
}
function km(i, e, t) {
  t = t ? Object.assign({}, Wo, t) : Wo;
  const r = jh(i, e, !0, 0);
  return r.observers = null, r.observerSlots = null, r.comparator = t.equals || void 0, Ln(r), zp.bind(r);
}
function ga(i) {
  return ya(i, !1);
}
function Bt(i) {
  if (St === null) return i();
  const e = St;
  St = null;
  try {
    return i();
  } finally {
    St = e;
  }
}
function tr(i) {
  return bt === null || (bt.cleanups === null ? bt.cleanups = [i] : bt.cleanups.push(i)), i;
}
function yn() {
  return St;
}
function Xo() {
  return bt;
}
function kp(i, e) {
  const t = bt, r = St;
  bt = i, St = null;
  try {
    return ya(e, !0);
  } catch (a) {
    Xh(a);
  } finally {
    bt = t, St = r;
  }
}
function Bp(i) {
  i.observerSlots = i.observers.map((e, t) => {
    const r = e.sources;
    if (!r) return -1;
    for (let a = r.length - 1; a >= 0; a--) if (r[a] === i && e.sourceSlots && e.sourceSlots[a] === t) return a;
    return r.lastIndexOf(i);
  });
}
function zp() {
  if (this.sources && this.state) if (this.state === $r) Ln(this);
  else {
    const i = ni;
    ni = null, ya(() => Yo(this), !1), ni = i;
  }
  if (St) {
    const i = this.observers;
    if (!i || i[i.length - 1] !== St) {
      const e = i ? i.length : 0;
      if (St.sources) St.sources.push(this), St.sourceSlots.push(e);
      else {
        const t = [this], r = [e];
        St.sources = t, St.sourceSlots = r;
      }
      if (i) (!this.observerSlots || this.observerSlots.length !== i.length) && Bp(this), i.push(St), this.observerSlots.push(St.sources.length - 1);
      else {
        const t = [St], r = [St.sources.length - 1];
        this.observers = t, this.observerSlots = r;
      }
    }
  }
  return this.value;
}
function Hp(i, e, t) {
  let r = i.value;
  return (!i.comparator || !i.comparator(r, e)) && (i.value = e, i.observers && i.observers.length && ya(() => {
    for (let a = 0; a < i.observers.length; a += 1) {
      const s = i.observers[a], n = bl && bl.running;
      n && bl.disposed.has(s), (n ? !s.tState : !s.state) && (s.pure ? ni.push(s) : xr.push(s), s.observers && Vp(s)), n || (s.state = $r);
    }
    if (ni.length > 1e6) throw ni = [], new Error();
  }, !1)), e;
}
function Ln(i) {
  if (!i.fn) return;
  Sn(i, !0);
  const e = dl;
  Bm(i, i.value, e);
}
function Bm(i, e, t) {
  let r;
  const a = bt, s = St;
  St = bt = i;
  try {
    r = i.fn(e);
  } catch (n) {
    return i.pure && (i.state = $r, i.owned && i.owned.forEach((o) => Sn(o)), i.owned = null), i.updatedAt = t + 1, Xh(n);
  } finally {
    St = s, bt = a;
  }
  (!i.updatedAt || i.updatedAt <= t) && (i.updatedAt != null && "observers" in i ? Hp(i, r) : i.value = r, i.updatedAt = t);
}
function jh(i, e, t, r = $r, a) {
  const s = { fn: i, state: r, updatedAt: null, owned: null, sources: null, sourceSlots: null, cleanups: null, value: e, owner: bt, context: bt ? bt.context : null, pure: t };
  return bt === null || bt !== Fp && (bt.owned ? bt.owned.push(s) : bt.owned = [s]), s;
}
function qo(i) {
  if (i.state === 0) return;
  if (i.state === jo) return Yo(i);
  if (i.suspense && Bt(i.suspense.inFallback)) return i.suspense.effects.push(i);
  const e = [i];
  for (; (i = i.owner) && (!i.updatedAt || i.updatedAt < dl); ) i.state && e.push(i);
  for (let t = e.length - 1; t >= 0; t--) if (i = e[t], i.state === $r) Ln(i);
  else if (i.state === jo) {
    const r = ni;
    ni = null, ya(() => Yo(i, e[0]), !1), ni = r;
  }
}
function ya(i, e) {
  if (ni) return i();
  let t = !1;
  e || (ni = []), xr ? t = !0 : xr = [], dl++;
  try {
    const r = i();
    return zm(t), r;
  } catch (r) {
    t || (xr = null), ni = null, Xh(r);
  }
}
function zm(i) {
  if (ni && (Gp(ni), ni = null), i) return;
  const e = xr;
  xr = null, e.length && ya(() => Up(e), !1);
}
function Gp(i) {
  for (let e = 0; e < i.length; e++) qo(i[e]);
}
function Hm(i) {
  let e, t = 0;
  for (e = 0; e < i.length; e++) {
    const r = i[e];
    r.user ? i[t++] = r : qo(r);
  }
  for (e = 0; e < t; e++) qo(i[e]);
}
function Yo(i, e) {
  i.state = 0;
  for (let t = 0; t < i.sources.length; t += 1) {
    const r = i.sources[t];
    if (r.sources) {
      const a = r.state;
      a === $r ? r !== e && (!r.updatedAt || r.updatedAt < dl) && qo(r) : a === jo && Yo(r, e);
    }
  }
}
function Vp(i) {
  for (let e = 0; e < i.observers.length; e += 1) {
    const t = i.observers[e];
    t.state || (t.state = jo, t.pure ? ni.push(t) : xr.push(t), t.observers && Vp(t));
  }
}
function Sn(i, e) {
  let t;
  if (i.sources) for (; i.sources.length; ) {
    const r = i.sources.pop(), a = i.sourceSlots.pop(), s = r.observers;
    if (s && s.length) {
      (!r.observerSlots || r.observerSlots.length !== s.length) && Bp(r);
      const n = s.pop(), o = r.observerSlots.pop();
      a < s.length && (n.sourceSlots[o] = a, s[a] = n, r.observerSlots[a] = o);
    }
    !e && (!s || s.length);
  }
  if (i.tOwned) {
    for (t = i.tOwned.length - 1; t >= 0; t--) Sn(i.tOwned[t]);
    delete i.tOwned;
  }
  if (i.owned) {
    for (t = i.owned.length - 1; t >= 0; t--) Sn(i.owned[t]);
    i.owned = null;
  }
  if (i.cleanups) {
    for (t = i.cleanups.length - 1; t >= 0; t--) i.cleanups[t]();
    i.cleanups = null;
  }
  i.state = 0;
}
function Gm(i) {
  return i instanceof Error ? i : new Error(typeof i == "string" ? i : "Unknown error", { cause: i });
}
function Xh(i, e = bt) {
  throw Gm(i);
}
function pl(i, e) {
  let t = i, r;
  for (; t; ) {
    if (r = Object.getOwnPropertyDescriptor(t, e), r) return r.owner = t, r;
    t = t.__proto__;
  }
}
function Vm(i, e) {
  const [t, r] = Pn(i, e);
  return function(a) {
    return arguments.length === 0 ? t() : r(a);
  };
}
const wl = /* @__PURE__ */ new WeakMap();
function $o(i, e) {
  wl.has(i) || wl.set(i, /* @__PURE__ */ new Set()), wl.get(i).add(e);
}
const Zo = /* @__PURE__ */ new WeakSet();
function Wp(i, e, t) {
  let r = pl(i, e), a, s;
  const n = !!(r?.get || r?.set);
  if (r) {
    if (a = r.get, s = r.set, a && Zo.has(a)) return;
    if (n && !(a && s)) return Wm(e);
    if (!n) {
      if (!r.writable) return jm(e);
      t = r.value;
    }
  }
  const o = /* @__PURE__ */ new WeakMap(), u = { configurable: !0, enumerable: r?.enumerable, get: n ? function() {
    return Hr(this, o, t)(), a.call(this);
  } : function() {
    return Hr(this, o, t)();
  }, set: n ? function(l) {
    s.call(this, l), $o(this, e), Hr(this, o, t)(typeof l == "function" ? () => l : l);
  } : function(l) {
    $o(this, e), Hr(this, o, t)(typeof l == "function" ? () => l : l);
  } };
  Zo.add(u.get), Object.defineProperty(i, e, u);
}
function Hr(i, e, t) {
  let r = e.get(i);
  return r || e.set(i, r = Vm(t, { equals: !1 })), r;
}
function Wm(i) {
  console.warn(`Cannot signalify property named "${String(i)}" which had a getter or a setter, but not both. Reactivity on accessors works only when accessors have both get and set. Skipped.`);
}
function jm(i) {
  console.warn(`The \`@signal\` decorator was used on a property named "${String(i)}" that is not writable. Reactivity is not enabled for non-writable properties.`);
}
let xn = /* @__PURE__ */ new Map();
function Xm() {
  xn = /* @__PURE__ */ new Map();
}
const qm = Symbol();
function Li(i, e) {
  const { kind: t, name: r, metadata: a } = e, s = xn;
  if (e.static) throw new Error("@signal is not supported on static fields yet.");
  if (Ym(s), t === "field") {
    if (e.private && r !== "#finalize") throw new Error("@signal is not supported on private fields yet.");
    return r === "#finalize" ? xn = /* @__PURE__ */ new Map() : s.set(r, { initialValue: void 0, kind: t }), function(n) {
      if (r === "#finalize") {
        if (this[wi]) return this;
        for (const [o, u] of s) {
          let l = u.initialValue;
          if (!Object.hasOwn(this, o)) throw new $m(o);
          Wp(this, o, l);
        }
        return;
      }
      return s.get(r).initialValue = n, n;
    };
  } else if (t === "accessor") {
    const { get: n, set: o } = i, u = /* @__PURE__ */ new WeakMap();
    let l;
    const c = { init: function(h) {
      return l = h, h;
    }, get: function() {
      return Hr(this, u, l)(), n.call(this);
    }, set: function(h) {
      o.call(this, h), $o(this, r), Hr(this, u, l)(typeof h == "function" ? () => h : h);
    } };
    return Zo.add(c.get), c;
  } else if (t === "getter" || t === "setter") {
    const n = i, o = qm;
    Object.hasOwn(a, "signalStoragesPerProp") || (a.signalStoragesPerProp = {});
    const u = a.signalStoragesPerProp;
    let l = u[r];
    l || (u[r] = l = /* @__PURE__ */ new WeakMap()), Object.hasOwn(a, "getterSetterPairs") || (a.getterSetterPairs = {});
    const c = a.getterSetterPairs;
    if (queueMicrotask(() => {
      if (c[r] !== 2) throw new Zm(r);
    }), t === "getter") {
      c[r] ?? (c[r] = 0), c[r]++;
      const h = function() {
        return Hr(this, l, o)(), n.call(this);
      };
      return Zo.add(h), h;
    } else return c[r] ?? (c[r] = 0), c[r]++, function(h) {
      n.call(this, h), $o(this, r), Hr(this, l, o)(typeof h == "function" ? () => h : h);
    };
  } else throw new Jm();
}
let Tl = !1;
function Ym(i) {
  Tl || (Tl = !0, queueMicrotask(() => {
    if (Tl = !1, i === xn) throw new Error(`Stray @signal-decorated properties detected: ${Array.from(i.keys()).join(", ")}. Did you forget to use the \`@reactive\` decorator on a class that has properties decorated with \`@signal\`?`);
  }));
}
let $m = class extends Error {
  constructor(i) {
    super(`Property "${String(i)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(i)}" property decorated with \`@signal\`?`);
  }
}, Zm = class extends Error {
  constructor(i) {
    super(`Missing @signal decorator on setter or getter for property "${String(i)}". The @signal decorator will only work on a getter/setter pair with *both* getter and setter decorated with @signal.`);
  }
}, Jm = class extends Error {
  constructor() {
    super("The @signal decorator is only for use on fields, getters, setters, and auto accessors.");
  }
};
const Pu = Object.prototype.hasOwnProperty;
function jp(i, e) {
  if (typeof i != "function" || e && e.kind !== "class") throw new TypeError("The @reactive decorator is only for use on classes.");
  const t = i, r = xn;
  Xm();
  class a extends t {
    constructor(...n) {
      let o;
      if (yn() ? Bt(() => o = Reflect.construct(t, n, new.target)) : (super(...n), o = this), o[wi]) return o;
      for (const [u, l] of r) {
        let c = l.initialValue;
        if (!(Pu.call(o, u) || Pu.call(t.prototype, u))) throw new Km(u);
        Wp(o, u, c);
      }
      return o;
    }
  }
  return a;
}
let Km = class extends Error {
  constructor(i) {
    super(`Property "${String(i)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(i)}" property decorated with \`@signal\`?`);
  }
};
function Qm(i) {
  const [e, t] = Pn(!0);
  return It(() => e() && i()), { stop: () => t(!1), resume: () => t(!0) };
}
function qh(i) {
  var e, t, r, a, s, n, o, u, l;
  return l = class extends i {
    constructor() {
      super(...arguments), ne(this, t), ne(this, e, /* @__PURE__ */ new Set()), ne(this, s, null), ne(this, n, null);
    }
    createEffect(c) {
      ge(this, t, o).call(this, c);
    }
    stopEffects() {
      ge(this, t, u).call(this);
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), r = function(c) {
    let h = null;
    h = Qm(() => {
      h && A(this, e).add(h), It(c), tr(() => A(this, e).delete(h));
    }), A(this, e).add(h);
  }, a = function() {
    for (const c of A(this, e)) c.stop();
  }, s = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), o = function(c) {
    if (!A(this, s)) Wh((h) => {
      ae(this, s, Xo()), ae(this, n, h), ge(this, t, o).call(this, c);
    });
    else {
      let h = Xo();
      for (; h && h !== A(this, s); ) h = h?.owner ?? null;
      if (h === A(this, s)) return It(c);
      kp(A(this, s), () => It(c));
    }
  }, u = function() {
    var c;
    (c = A(this, n)) == null || c.call(this);
  }, l;
}
class eg extends qh(class {
}) {
}
function tg(i, e, t) {
  let r = t.length, a = e.length, s = r, n = 0, o = 0, u = e[a - 1].nextSibling, l = null;
  for (; n < a || o < s; ) {
    if (e[n] === t[o]) {
      n++, o++;
      continue;
    }
    for (; e[a - 1] === t[s - 1]; ) a--, s--;
    if (a === n) {
      const c = s < r ? o ? t[o - 1].nextSibling : t[s - o] : u;
      for (; o < s; ) i.insertBefore(t[o++], c);
    } else if (s === o) for (; n < a; ) (!l || !l.has(e[n])) && e[n].remove(), n++;
    else if (e[n] === t[s - 1] && t[o] === e[a - 1]) {
      const c = e[--a].nextSibling;
      i.insertBefore(t[o++], e[n++].nextSibling), i.insertBefore(t[--s], c), e[a] = t[s];
    } else {
      if (!l) {
        l = /* @__PURE__ */ new Map();
        let h = o;
        for (; h < s; ) l.set(t[h], h++);
      }
      const c = l.get(e[n]);
      if (c != null) if (o < c && c < s) {
        let h = n, p = 1, m;
        for (; ++h < a && h < s && !((m = l.get(e[h])) == null || m !== c + p); ) p++;
        if (p > c - o) {
          const g = e[n];
          for (; o < c; ) i.insertBefore(t[o++], g);
        } else i.replaceChild(t[o++], e[n++]);
      } else n++;
      else e[n++].remove();
    }
  }
}
function ig(i, e, t, r = {}) {
  let a;
  return Wh((s) => {
    a = s, e === document ? i() : rg(e, i(), e.firstChild ? null : void 0, t);
  }, r.owner), () => {
    a(), e.textContent = "";
  };
}
function rg(i, e, t, r) {
  if (t !== void 0 && !r && (r = []), typeof e != "function") return Jo(i, e, r, t);
  kc((a) => Jo(i, e(), a, t), r);
}
function Jo(i, e, t, r, a) {
  for (; typeof t == "function"; ) t = t();
  if (e === t) return t;
  const s = typeof e, n = r !== void 0;
  if (i = n && t[0] && t[0].parentNode || i, s === "string" || s === "number") {
    if (s === "number" && (e = e.toString(), e === t)) return t;
    if (n) {
      let o = t[0];
      o && o.nodeType === 3 ? o.data !== e && (o.data = e) : o = document.createTextNode(e), t = Aa(i, t, r, o);
    } else t !== "" && typeof t == "string" ? t = i.firstChild.data = e : t = i.textContent = e;
  } else if (e == null || s === "boolean") t = Aa(i, t, r);
  else {
    if (s === "function") return kc(() => {
      let o = e();
      for (; typeof o == "function"; ) o = o();
      t = Jo(i, o, t, r);
    }), () => t;
    if (Array.isArray(e)) {
      const o = [], u = t && Array.isArray(t);
      if (Bc(o, e, t, a)) return kc(() => t = Jo(i, o, t, r, !0)), () => t;
      if (o.length === 0) {
        if (t = Aa(i, t, r), n) return t;
      } else u ? t.length === 0 ? Lu(i, o, r) : tg(i, t, o) : (t && Aa(i), Lu(i, o));
      t = o;
    } else if (e.nodeType) {
      if (Array.isArray(t)) {
        if (n) return t = Aa(i, t, r, e);
        Aa(i, t, null, e);
      } else t == null || t === "" || !i.firstChild ? i.appendChild(e) : i.replaceChild(e, i.firstChild);
      t = e;
    }
  }
  return t;
}
function Bc(i, e, t, r) {
  let a = !1;
  for (let s = 0, n = e.length; s < n; s++) {
    let o = e[s], u = t && t[i.length], l;
    if (!(o == null || o === !0 || o === !1)) if ((l = typeof o) == "object" && o.nodeType) i.push(o);
    else if (Array.isArray(o)) a = Bc(i, o, u) || a;
    else if (l === "function") if (r) {
      for (; typeof o == "function"; ) o = o();
      a = Bc(i, Array.isArray(o) ? o : [o], Array.isArray(u) ? u : [u]) || a;
    } else i.push(o), a = !0;
    else {
      const c = String(o);
      u && u.nodeType === 3 && u.data === c ? i.push(u) : i.push(document.createTextNode(c));
    }
  }
  return a;
}
function Lu(i, e, t = null) {
  for (let r = 0, a = e.length; r < a; r++) i.insertBefore(e[r], t);
}
function Aa(i, e, t, r) {
  if (t === void 0) return i.textContent = "";
  const a = r || document.createTextNode("");
  if (e.length) {
    let s = !1;
    for (let n = e.length - 1; n >= 0; n--) {
      const o = e[n];
      if (a !== o) {
        const u = o.parentNode === i;
        !s && !n ? u ? i.replaceChild(a, o) : i.insertBefore(a, t) : u && o.remove();
      } else s = !0;
    }
  } else i.insertBefore(a, t);
  return [a];
}
function ag(i, e) {
  const [t, r] = Pn(i, e);
  return function(a) {
    return arguments.length === 0 ? t() : r(a);
  };
}
function sg(i, ...e) {
  if (i[wi]) return i;
  const t = e.length ? e : Object.keys(i).concat(Object.getOwnPropertySymbols(i));
  for (const r of t) {
    const a = Array.isArray(r), s = a ? r[0] : r, n = a ? r[1] : Bt(() => i[s]);
    Yh(i, s, n);
  }
  return i;
}
const Lo = /* @__PURE__ */ new WeakMap();
function ng(i, e) {
  return !!Lo.get(i)?.has(e);
}
function Ko(i, e) {
  Lo.has(i) || Lo.set(i, /* @__PURE__ */ new Set()), Lo.get(i).add(e);
}
const Qo = /* @__PURE__ */ new WeakSet();
function Yh(i, e, t) {
  let r = pl(i, e), a, s;
  const n = !!(r?.get || r?.set);
  if (r) {
    if (a = r.get, s = r.set, a && Qo.has(a)) return;
    if (n && !(a && s)) return og(e);
    if (!n) {
      if (!r.writable) return lg(e);
      t = r.value;
    }
  }
  const o = /* @__PURE__ */ new WeakMap(), u = { configurable: !0, enumerable: r?.enumerable, get: n ? function() {
    return Gr(this, o, t)(), a.call(this);
  } : function() {
    return Gr(this, o, t)();
  }, set: n ? function(l) {
    s.call(this, l), Ko(this, e), Gr(this, o, t)(typeof l == "function" ? () => l : l);
  } : function(l) {
    Ko(this, e), Gr(this, o, t)(typeof l == "function" ? () => l : l);
  } };
  Qo.add(u.get), Object.defineProperty(i, e, u);
}
function Gr(i, e, t) {
  let r = e.get(i);
  return r || e.set(i, r = ag(t, { equals: !1 })), r;
}
function og(i) {
  console.warn(`Cannot signalify property named "${String(i)}" which had a getter or a setter, but not both. Reactivity on accessors works only when accessors have both get and set. Skipped.`);
}
function lg(i) {
  console.warn(`The \`@signal\` decorator was used on a property named "${String(i)}" that is not writable. Reactivity is not enabled for non-writable properties.`);
}
let Mn = /* @__PURE__ */ new Map();
function cg() {
  Mn = /* @__PURE__ */ new Map();
}
const hg = Symbol();
function El(i, e) {
  const { kind: t, name: r, metadata: a } = e, s = Mn;
  if (e.static) throw new Error("@signal is not supported on static fields yet.");
  if (ug(s), t === "field") {
    if (e.private && r !== "#finalize") throw new Error("@signal is not supported on private fields yet.");
    return r === "#finalize" ? Mn = /* @__PURE__ */ new Map() : s.set(r, { initialValue: void 0, kind: t }), function(n) {
      if (r === "#finalize") {
        if (this[wi]) return this;
        for (const [o, u] of s) {
          let l = u.initialValue;
          if (!Object.hasOwn(this, o)) throw new dg(o);
          Yh(this, o, l);
        }
        return;
      }
      return s.get(r).initialValue = n, n;
    };
  } else if (t === "accessor") {
    const { get: n, set: o } = i, u = /* @__PURE__ */ new WeakMap();
    let l;
    const c = { init: function(h) {
      return l = h, h;
    }, get: function() {
      return Gr(this, u, l)(), n.call(this);
    }, set: function(h) {
      o.call(this, h), Ko(this, r), Gr(this, u, l)(typeof h == "function" ? () => h : h);
    } };
    return Qo.add(c.get), c;
  } else if (t === "getter" || t === "setter") {
    const n = i, o = hg;
    Object.hasOwn(a, "signalStoragesPerProp") || (a.signalStoragesPerProp = {});
    const u = a.signalStoragesPerProp;
    let l = u[r];
    l || (u[r] = l = /* @__PURE__ */ new WeakMap()), Object.hasOwn(a, "getterSetterPairs") || (a.getterSetterPairs = {});
    const c = a.getterSetterPairs;
    if (queueMicrotask(() => {
      if (c[r] !== 2) throw new pg(r);
    }), t === "getter") {
      c[r] ?? (c[r] = 0), c[r]++;
      const h = function() {
        return Gr(this, l, o)(), n.call(this);
      };
      return Qo.add(h), h;
    } else return c[r] ?? (c[r] = 0), c[r]++, function(h) {
      n.call(this, h), Ko(this, r), Gr(this, l, o)(typeof h == "function" ? () => h : h);
    };
  } else throw new fg();
}
let Al = !1;
function ug(i) {
  Al || (Al = !0, queueMicrotask(() => {
    if (Al = !1, i === Mn) throw new Error(`Stray @signal-decorated properties detected: ${Array.from(i.keys()).join(", ")}. Did you forget to use the \`@reactive\` decorator on a class that has properties decorated with \`@signal\`?`);
  }));
}
let dg = class extends Error {
  constructor(i) {
    super(`Property "${String(i)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(i)}" property decorated with \`@signal\`?`);
  }
};
class pg extends Error {
  constructor(e) {
    super(`Missing @signal decorator on setter or getter for property "${String(e)}". The @signal decorator will only work on a getter/setter pair with *both* getter and setter decorated with @signal.`);
  }
}
class fg extends Error {
  constructor() {
    super("The @signal decorator is only for use on fields, getters, setters, and auto accessors.");
  }
}
const Nu = Object.prototype.hasOwnProperty;
function mg(i, e) {
  if (typeof i != "function" || e && e.kind !== "class") throw new TypeError("The @reactive decorator is only for use on classes.");
  const t = i, r = Mn;
  cg();
  class a extends t {
    constructor(...n) {
      let o;
      if (yn() ? Bt(() => o = Reflect.construct(t, n, new.target)) : (super(...n), o = this), o[wi]) return o;
      for (const [u, l] of r) {
        let c = l.initialValue;
        if (!(Nu.call(o, u) || Nu.call(t.prototype, u))) throw new gg(u);
        Yh(o, u, c);
      }
      return o;
    }
  }
  return a;
}
class gg extends Error {
  constructor(e) {
    super(`Property "${String(e)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(e)}" property decorated with \`@signal\`?`);
  }
}
function vg(i) {
  const [e, t] = Pn(!0);
  return It(() => e() && i()), { stop: () => t(!1), resume: () => t(!0) };
}
function _g(i) {
  var e, t, r, a, s, n, o, u, l;
  return l = class extends i {
    constructor() {
      super(...arguments), ne(this, t), ne(this, e, /* @__PURE__ */ new Set()), ne(this, s, null), ne(this, n, null);
    }
    createEffect(c) {
      ge(this, t, o).call(this, c);
    }
    stopEffects() {
      ge(this, t, u).call(this);
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), r = function(c) {
    let h = null;
    h = vg(() => {
      h && A(this, e).add(h), It(c), tr(() => A(this, e).delete(h));
    }), A(this, e).add(h);
  }, a = function() {
    for (const c of A(this, e)) c.stop();
  }, s = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), o = function(c) {
    if (!A(this, s)) Wh((h) => {
      ae(this, s, Xo()), ae(this, n, h), ge(this, t, o).call(this, c);
    });
    else {
      let h = Xo();
      for (; h && h !== A(this, s); ) h = h?.owner ?? null;
      if (h === A(this, s)) return It(c);
      kp(A(this, s), () => It(c));
    }
  }, u = function() {
    var c;
    (c = A(this, n)) == null || c.call(this);
  }, l;
}
const Rl = /* @__PURE__ */ new WeakMap();
function Cl(i, e) {
  let t = i === document.head ? document : i;
  if (typeof CSSStyleSheet < "u" && t && "adoptedStyleSheets" in t) {
    let r = new CSSStyleSheet();
    r.replaceSync(e), t.adoptedStyleSheets = [...t.adoptedStyleSheets, r];
    let a = !1;
    return { remove() {
      a || (a = !0, t && r && (t.adoptedStyleSheets = t.adoptedStyleSheets.filter((s) => s !== r)), t = null, r = null);
    } };
  }
  return { remove() {
  } };
}
var us;
const yg = globalThis.HTMLElement ?? class {
  constructor() {
    throw new Error("@lume/element needs a DOM to operate with! If this code is running during server-side rendering, it means your app is trying to instantiate elements when it shouldn't be, and should be refactored to avoid doing that when no DOM is present.");
  }
}, lr = Symbol("root");
class gr extends (Tu = _g(yg), wu = lr, Tu) {
  constructor() {
    super(...arguments), ne(this, an), ne(this, Rp, ge(this, an, Ap).call(this)), J(this, "hasShadow", !0), J(this, "shadowOptions"), J(this, wu, null), ne(this, bo), ne(this, Ri, null), ne(this, wo, (e) => `${e} {
		display: block;
	}`), ne(this, Cc, Im(us, Rc)._++), ne(this, Ji, null);
  }
  static defineElement(e = this.elementName, t = customElements) {
    const r = typeof e == "string" ? e : this.elementName;
    if (t = typeof e == "string" ? customElements : e, this === us) throw new TypeError("defineElement() can only be called on a subclass of LumeElement.");
    if (!r) throw new TypeError("defineElement(): Element name cannot be empty.");
    if (t.get(r)) throw new TypeError(`defineElement(): registry has an existing definition for "${r}".`);
    const a = t.getName(this) ? class extends this {
    } : this;
    return a.elementName = r, t.define(r, a), a;
  }
  get templateRoot() {
    return this.hasShadow ? this[lr] ? this[lr] : this.shadowRoot ? this[lr] = this.shadowRoot : this[lr] = this.attachShadow({ mode: "open", ...this.shadowOptions }) : this;
  }
  set templateRoot(e) {
    if (!this.hasShadow) throw new Error("Can not set root, element.hasShadow is false.");
    if (this[lr] || this.shadowRoot) throw new Error("Element root can only be set once if there is no ShadowRoot.");
    this[lr] = e;
  }
  get root() {
    return this.templateRoot;
  }
  set root(e) {
    this.templateRoot = e;
  }
  get styleRoot() {
    return this.templateRoot;
  }
  attachShadow(e) {
    return this[lr] && console.warn("Element already has a root defined."), this[lr] = super.attachShadow(e);
  }
  connectedCallback() {
    const e = this.template;
    e && ae(this, bo, ig(typeof e == "function" ? e.bind(this) : () => e, this.templateRoot)), ge(this, an, Cp).call(this);
  }
  disconnectedCallback() {
    var e;
    this.stopEffects(), (e = A(this, bo)) == null || e.call(this), ge(this, an, Pp).call(this);
  }
  adoptedCallback() {
  }
}
an = /* @__PURE__ */ new WeakSet(), Ap = function() {
  const i = Object.keys(this);
  this._preUpgradeValues = /* @__PURE__ */ new Map();
  for (const e of i) {
    const t = Object.getOwnPropertyDescriptor(this, e);
    "value" in t && (delete this[e], this._preUpgradeValues.set(e, t.value), queueMicrotask(() => {
      ng(this, e) || e in this.__proto__ && (this[e] = t.value);
    }));
  }
}, Rp = /* @__PURE__ */ new WeakMap(), bo = /* @__PURE__ */ new WeakMap(), Hs = /* @__PURE__ */ new WeakMap(), Ri = /* @__PURE__ */ new WeakMap(), wo = /* @__PURE__ */ new WeakMap(), Rc = /* @__PURE__ */ new WeakMap(), Cc = /* @__PURE__ */ new WeakMap(), Ji = /* @__PURE__ */ new WeakMap(), Cp = function() {
  const i = this.constructor, e = typeof i.css == "function" ? i.css = i.css() : i.css || "", t = typeof this.css == "function" ? this.css() : this.css || "";
  if (this.hasShadow) {
    const r = `${A(this, wo).call(this, ":host")}
${e}
${t}`;
    A(this, Ji) && A(this, Ji).remove(), ae(this, Ji, Cl(this.styleRoot, r));
  } else {
    const r = this.getRootNode();
    ae(this, Ri, r === document ? document.head : r);
    let a = A(us, Hs).get(A(this, Ri));
    a || A(us, Hs).set(A(this, Ri), a = {});
    const s = a[this.tagName] || 0;
    if (a[this.tagName] = s + 1, s === 0) {
      const n = this.tagName.toLowerCase(), o = `${A(this, wo).call(this, n)}
${e && e.replaceAll(":host", n)}`;
      let u = Rl.get(A(this, Ri));
      u || Rl.set(A(this, Ri), u = /* @__PURE__ */ new Map());
      const l = u.get(this.tagName);
      l && l.remove(), u.set(this.tagName, Cl(A(this, Ri), o));
    }
    if (t) {
      const n = this.tagName.toLowerCase() + "-" + A(this, Cc);
      this.setAttribute(n, "");
      const o = this.getRootNode();
      ae(this, Ri, o === document ? document.head : o), A(this, Ji) && A(this, Ji).remove(), ae(this, Ji, Cl(A(this, Ri), t.replaceAll(":host", `[${n}]`)));
    }
  }
}, Pp = function() {
  do {
    if (this.hasShadow) break;
    const i = A(us, Hs).get(A(this, Ri));
    if (!i) break;
    let e = i[this.tagName];
    if (e === void 0) break;
    if (i[this.tagName] = --e, e === 0) {
      delete i[this.tagName];
      const t = Rl.get(A(this, Ri)), r = t?.get(this.tagName);
      r && (r.remove(), t.delete(this.tagName));
    }
  } while (!1);
  A(this, Ji) && A(this, Ji).remove();
}, J(gr, "elementName", ""), J(gr, "autoDefine", !0), J(gr, "observedAttributes"), J(gr, "observedAttributeHandlers"), ne(gr, Hs, /* @__PURE__ */ new WeakMap()), ne(gr, Rc, 0), us = gr, Symbol.metadata ?? (Symbol.metadata = Symbol.for("Symbol.metadata"));
function No(i) {
  return i.replace(/([a-zA-Z])(?=[A-Z])/g, "$1-").toLowerCase();
}
function Sg(i, e, t) {
  Object.defineProperty(i, e, { value: t, writable: !0, configurable: !0, enumerable: !0 });
}
const zc = [];
function tt(i, e) {
  if (arguments.length === 2) return Iu(i, e, void 0);
  const t = i;
  return (r, a) => Iu(r, a, t);
}
const Kt = (i, e) => {
  Object.hasOwn(e.metadata, "noSignal") || (e.metadata.noSignal = /* @__PURE__ */ new Set()), e.metadata.noSignal.add(e.name);
};
function Iu(i, e, t = {}) {
  const { kind: r, name: a, private: s, static: n, metadata: o } = e, u = !(Object.hasOwn(o, "noSignal") && o.noSignal || void 0)?.has(a);
  if (typeof a == "symbol") throw new Error("@attribute is not supported on symbol fields yet.");
  if (s) throw new Error("@attribute is not supported on private fields yet.");
  if (n) throw new Error("@attribute is not supported on static fields.");
  const l = (t.name ?? (t.dashcase === !1 ? a : No(a))).toLowerCase();
  if (zc.push((c) => Hc(c, l, a, t)), r === "field") {
    const c = u ? El(i, e) : (h) => h;
    return function(h) {
      h = c(h);
      const p = this[Fr][l];
      return p.default = "default" in t ? t.default : h, h;
    };
  } else if (r === "getter" || r === "setter") {
    if (u) return El(i, e);
  } else if (r === "accessor") {
    if (e.addInitializer(function() {
      const c = this[a], h = this[Fr][l];
      h.default = "default" in t ? t.default : c;
    }), u) return El(i, e);
  } else throw new Error("@attribute is only for use on fields, getters/setters, and auto accessors.");
}
function Hc(i, e, t, r) {
  if (!i.observedAttributes || !i.hasOwnProperty("observedAttributes")) {
    const a = i.__proto__.observedAttributes;
    if (a && !Array.isArray(a)) throw new TypeError("observedAttributes is in the wrong format. Did you forget to decorate your custom element class with the `@element` decorator?");
    Sg(i, "observedAttributes", [...a || []]);
  }
  if (!Array.isArray(i.observedAttributes)) throw new TypeError("observedAttributes is in the wrong format. Maybe you forgot to decorate your custom element class with the `@element` decorator.");
  !r.noWarn && !r.name && r.dashcase === !1 && e !== t && i.observedAttributes.includes(e) && console.warn(`The attribute name "${e}" is already used by another property that might have a different letter casing. If you know what you're doing, such as overriding a property in a subclass, disable this warning by setting the attribute option 'noWarn' to 'true'. If you don't know why you're seeing this warning, then it means you've caused an attribute name clash on your custom element from two different properties with possibly varying name case such as "fooBar" and "foobar" along with the attribute option 'dashcase' set to 'false', and you should either set 'dashcase' to 'true' to avoid name collisions, manually set a different attribute 'name', or change the property name to have different letters case insensitively.`), !r.noWarn && r.name && i.observedAttributes.includes(e) && console.warn(`The attribute name "${e}" is already used by another property with the same attribute name. If you know what you're doing, such as overriding a property in a subclass, disable this warning by setting the attribute option 'noWarn' to 'true'. If you don't know why you're seeing this warning, then it means you've caused an attribute name clash on your custom element from two different properties with the same attribute name, and you should either pick a different attribute 'name' value, or unset the attribute 'name' option (without setting the 'dashcase' option) to avoid name collisions.`), i.observedAttributes.includes(e) || i.observedAttributes.push(e), xg(i.prototype, e, t, r);
}
const Du = Symbol("hasAttributeChangedCallback"), Fr = Symbol("attributesToProps");
function xg(i, e, t, r) {
  if (!i[Du]) {
    i[Du] = !0;
    const a = i.attributeChangedCallback;
    i.attributeChangedCallback = function(s, n, o) {
      a ? a.call(this, s, n, o) : i.__proto__?.attributeChangedCallback?.call(this, s, n, o);
      const u = this[Fr][s];
      this[u.name] = o;
    };
  }
  Object.hasOwn(i, Fr) || (i[Fr] = { __proto__: i[Fr] || Object.prototype }), i[Fr][e] = { name: t, attributeHandler: r };
}
tt.string = { from: (i) => i };
const Ct = tt(tt.string);
tt.number = { from: (i) => +i };
const Ve = tt(tt.number);
tt.boolean = { from: (i) => i !== "false" };
const Ot = tt(tt.boolean), Mg = { from: () => {
  throw new Error("eventAttribute disabled under strict CSP");
}, dashcase: !1, sideEffect(i, e, t) {
  if (t && typeof t != "function") throw new Error("Event handlers must be functions.");
  const r = i[e], a = e.replace(/^on/, "");
  r && i.removeEventListener(a, r), t && i.addEventListener(a, t);
} };
tt.event = Mg, tt(tt.event), tt.json = { from: (i) => JSON.parse(i) }, tt(tt.json);
const Pl = Symbol("isAttributeHandler");
function Yt(i = {}, e) {
  if (typeof i == "string") {
    const t = i, r = !!(e ?? !0);
    return (a, s) => Ll(a, s, { elementName: t, autoDefine: r });
  }
  return typeof i == "object" ? (t, r) => Ll(t, r, i) : Ll(i, e);
}
function Ll(i, e, t = {}) {
  if (typeof i != "function" || e && e.kind !== "class") throw new Error("@element is only for use on classes.");
  const r = !!e, { metadata: a = {} } = e ?? {}, s = Object.hasOwn(a, "noSignal") && a.noSignal || void 0, n = i.observedAttributes;
  if (!Array.isArray(n) && n && typeof n == "object") {
    i.observedAttributes = void 0;
    const p = new Error().stack;
    console.warn(`Defining the static observedAttributes property as a map of attribute names to attribute handlers is now deprecated, please use the static observedAttributeHandlers property to define the map instead.
` + p);
    const m = n;
    for (const g in m) {
      const v = m[g], d = (v.name ?? (v.dashcase === !1 ? g : No(g))).toLowerCase();
      Hc(i, d, g, v);
    }
  }
  const o = Object.hasOwn(i, "observedAttributeHandlers") ? i.observedAttributeHandlers : void 0;
  if (o) for (const [p, m] of Object.entries(o)) {
    const g = (m.name ?? (m.dashcase === !1 ? p : No(p))).toLowerCase();
    Hc(i, g, p, o[p]);
  }
  queueMicrotask(() => {
    const p = Object.hasOwn(i, "observedAttributeHandlers") ? i.observedAttributeHandlers : void 0;
    r && !o && p && console.warn("When using 'static observedAttributeHandlers' do not use the 'element' function as a decorator, instead call it as a plain function, otherwise 'static observedAttributeHandlers' will not handled because class static fields are initialized after class decorators.");
  });
  const u = mg(i, e);
  class l extends u {
    constructor(...m) {
      super(...m), Bt(() => {
        bg(this);
        const g = l.prototype[Fr] ?? {}, v = Object.values(g);
        for (const d of v) {
          const f = d.name;
          if (s?.has(f)) continue;
          const y = Object.getOwnPropertyDescriptor(this, f), E = Object.getOwnPropertyDescriptor(i.prototype, f), S = !!y;
          let T = y ?? E;
          T || Uu(f);
          const { get: b, set: _ } = T, w = T && (b || _) && b ? b.call(this) : this[f];
          sg(S ? this : i.prototype, [f, w]);
        }
        for (const d of v) {
          const f = d.name, y = d.attributeHandler;
          if (!y) continue;
          const E = Object.getOwnPropertyDescriptor(this, f), S = Object.getOwnPropertyDescriptor(i.prototype, f), T = !!E;
          let b = E ?? S;
          b || Uu(f);
          const { get: _, set: w, writable: U } = b, I = !!(_ || w);
          if (!I && !T) throw new Error(`Cannot map attribute to prototype value property "${String(f)}". Only prototype getters/setters are supported. Either make the property a class field, or make two separate properties: one for the attribute as a class field, one for the prototype value property.`);
          if (I && !w || !I && !U) throw new Error(`An attribute decorator cannot be used on readonly property "${String(f)}".`);
          const G = I && _ ? _.call(this) : this[f];
          "default" in d || (d.default = "default" in y ? y.default : G), y.sideEffect?.(this, f, G);
          let j;
          if (I) {
            if (w?.[Pl]) continue;
          } else j = Symbol("attributeHandlerStorage:" + String(f)), this[j] = this[f];
          const F = T ? this : i.prototype, V = I ? _ : function() {
            return this[j];
          }, P = I ? function(B) {
            (typeof B == "string" || B === null) && (B = Ou(B, y, d)), Bt(() => y.sideEffect?.(this, f, B)), w.call(this, B);
          } : function(B) {
            (typeof B == "string" || B === null) && (B = Ou(B, y, d)), Bt(() => y.sideEffect?.(this, f, B)), this[j] = B;
          };
          V && (V[Pl] = !0), P[Pl] = !0, Object.defineProperty(F, f, { enumerable: b.enumerable, configurable: b.configurable, get: V, set: P });
        }
      });
    }
  }
  const c = [...zc];
  zc.length = 0;
  function h() {
    t.elementName || (t.elementName = i.elementName || No(i.name)), t.autoDefine ?? (t.autoDefine = i.autoDefine), Object.assign(i, t);
    for (const p of c) p(l);
    t.elementName && t.autoDefine && globalThis.window?.customElements?.define(t.elementName, l);
  }
  return e?.addInitializer ? e.addInitializer(h) : h(), l;
}
function bg(i) {
  if (i instanceof gr) for (const [e, t] of i._preUpgradeValues) {
    if (!(e in i)) continue;
    i._preUpgradeValues.delete(e);
    const r = Object.getOwnPropertyDescriptor(i, e);
    r && "value" in r && delete i[e], i[e] = t;
  }
}
function Ou(i, e, t) {
  return e ? i === null ? t.default : e.from ? e.from(i) : i : i;
}
function Uu(i) {
  throw new TypeError(`Missing descriptor for property "${String(i)}" while mapping attributes to properties. Make sure the @element decorator is the first decorator on your element class, and if you're using 'static observedAttributes' or 'static observedAttributeHandlers' make sure you also define the respective class fields for the initial values. If a pre-existing class is already decoratored with other decorators, extend from it, then use @element directly on the subclass.`);
}
const wg = "188", Tg = 0, Fu = 1, Eg = 2, Ag = 0, ps = 1, Gc = 2, hn = 3, Xr = 0, pi = 1, ir = 2, fs = 0, vn = 1, ku = 2, Bu = 3, zu = 4, Rg = 5, os = 100, Cg = 101, Pg = 102, Lg = 103, Ng = 104, Ig = 200, Dg = 201, Og = 202, Ug = 203, Xp = 204, qp = 205, Fg = 206, kg = 207, Bg = 208, zg = 209, Hg = 210, Gg = 211, Vg = 212, Wg = 213, jg = 214, Vc = 0, Wc = 1, jc = 2, bn = 3, Xc = 4, qc = 5, Yc = 6, $c = 7, $h = 0, Xg = 1, qg = 2, Mr = 0, Yp = 1, $p = 2, Zp = 3, Jp = 4, Kp = 5, Qp = 6, ef = 7, tf = 300, qr = 301, va = 302, Io = 303, Do = 304, Zc = 1e3, Sr = 1001, Jc = 1002, Pt = 1003, Nl = 1004, Hu = 1005, fi = 1006, Yg = 1007, ys = 1008, bi = 1009, rf = 1010, af = 1011, wn = 1012, Zh = 1013, ar = 1014, Pi = 1015, sr = 1016, Jh = 1017, Kh = 1018, Ss = 1020, sf = 35902, nf = 35899, of = 1021, lf = 1022, rr = 1023, wr = 1026, yr = 1027, Qh = 1028, eu = 1029, _a = 1030, tu = 1031, iu = 1033, Oo = 33776, Uo = 33777, Fo = 33778, ko = 33779, Kc = 35840, Qc = 35841, eh = 35842, th = 35843, ih = 36196, rh = 37492, ah = 37496, sh = 37488, nh = 37489, el = 37490, oh = 37491, lh = 37808, ch = 37809, hh = 37810, uh = 37811, dh = 37812, ph = 37813, fh = 37814, mh = 37815, gh = 37816, vh = 37817, _h = 37818, yh = 37819, Sh = 37820, xh = 37821, Mh = 36492, bh = 36494, wh = 36495, Th = 36283, Eh = 36284, tl = 36285, Ah = 36286, $g = 3200, il = 0, Zg = 1, kr = "", Mi = "srgb", rl = "srgb-linear", al = "linear", dt = "srgb", Il = 7680, Jg = 519, Kg = 512, Qg = 513, ev = 514, cf = 515, tv = 516, iv = 517, hf = 518, uf = 519, rv = 35044, Gu = 35048, Vu = "300 es", Hi = 2e3, Tn = 2001;
function av(i) {
  for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return !0;
  return !1;
}
function En(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function sv() {
  const i = En("canvas");
  return i.style.display = "block", i;
}
const Wu = {};
function ju(...i) {
  const e = "THREE." + i.shift();
  console.log(e, ...i);
}
function df(i) {
  const e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = i[1];
    t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i;
}
function je(...i) {
  i = df(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function ct(...i) {
  i = df(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
  }
}
function Gi(...i) {
  const e = i.join(" ");
  e in Wu || (Wu[e] = !0, je(...i));
}
function nv(i, e, t) {
  return new Promise(function(r, a) {
    function s() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          a();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          r();
      }
    }
    setTimeout(s, t);
  });
}
const ov = { [Vc]: Vc, [jc]: Yc, [Xc]: Xc, [bn]: qc, [Wc]: Wc, [Yc]: jc, [$c]: $c, [qc]: bn }, ii = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Dl = Math.PI / 180, Rh = 180 / Math.PI;
function Nn() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, r = Math.random() * 4294967295 | 0;
  return (ii[i & 255] + ii[i >> 8 & 255] + ii[i >> 16 & 255] + ii[i >> 24 & 255] + "-" + ii[e & 255] + ii[e >> 8 & 255] + "-" + ii[e >> 16 & 15 | 64] + ii[e >> 24 & 255] + "-" + ii[t & 63 | 128] + ii[t >> 8 & 255] + "-" + ii[t >> 16 & 255] + ii[t >> 24 & 255] + ii[r & 255] + ii[r >> 8 & 255] + ii[r >> 16 & 255] + ii[r >> 24 & 255]).toLowerCase();
}
function rt(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function lv(i, e) {
  return (i % e + e) % e;
}
function Ol(i, e, t) {
  return (1 - t) * i + t * e;
}
function Ch(i) {
  return Math.pow(2, Math.floor(Math.log2(i)));
}
function ru(i) {
  switch (i.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function cv(i, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return i;
  const t = ru(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(i / t, -1);
}
function hv(i, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return i;
  const t = ru(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(i * t);
}
class Sa {
  constructor(e = 0, t = 0, r = 0, a = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = r, this._w = a;
  }
  static slerpFlat(e, t, r, a, s, n, o) {
    let u = r[a + 0], l = r[a + 1], c = r[a + 2], h = r[a + 3], p = s[n + 0], m = s[n + 1], g = s[n + 2], v = s[n + 3];
    if (h !== v || u !== p || l !== m || c !== g) {
      let d = u * p + l * m + c * g + h * v;
      d < 0 && (p = -p, m = -m, g = -g, v = -v, d = -d);
      let f = 1 - o;
      if (d < 0.9995) {
        const y = Math.acos(d), E = Math.sin(y);
        f = Math.sin(f * y) / E, o = Math.sin(o * y) / E, u = u * f + p * o, l = l * f + m * o, c = c * f + g * o, h = h * f + v * o;
      } else {
        u = u * f + p * o, l = l * f + m * o, c = c * f + g * o, h = h * f + v * o;
        const y = 1 / Math.sqrt(u * u + l * l + c * c + h * h);
        u *= y, l *= y, c *= y, h *= y;
      }
    }
    e[t] = u, e[t + 1] = l, e[t + 2] = c, e[t + 3] = h;
  }
  static multiplyQuaternionsFlat(e, t, r, a, s, n) {
    const o = r[a], u = r[a + 1], l = r[a + 2], c = r[a + 3], h = s[n], p = s[n + 1], m = s[n + 2], g = s[n + 3];
    return e[t] = o * g + c * h + u * m - l * p, e[t + 1] = u * g + c * p + l * h - o * m, e[t + 2] = l * g + c * m + o * p - u * h, e[t + 3] = c * g - o * h - u * p - l * m, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, r, a) {
    return this._x = e, this._y = t, this._z = r, this._w = a, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = !0) {
    const r = e._x, a = e._y, s = e._z, n = e._order, o = Math.cos, u = Math.sin, l = o(r / 2), c = o(a / 2), h = o(s / 2), p = u(r / 2), m = u(a / 2), g = u(s / 2);
    switch (n) {
      case "XYZ":
        this._x = p * c * h + l * m * g, this._y = l * m * h - p * c * g, this._z = l * c * g + p * m * h, this._w = l * c * h - p * m * g;
        break;
      case "YXZ":
        this._x = p * c * h + l * m * g, this._y = l * m * h - p * c * g, this._z = l * c * g - p * m * h, this._w = l * c * h + p * m * g;
        break;
      case "ZXY":
        this._x = p * c * h - l * m * g, this._y = l * m * h + p * c * g, this._z = l * c * g + p * m * h, this._w = l * c * h - p * m * g;
        break;
      case "ZYX":
        this._x = p * c * h - l * m * g, this._y = l * m * h + p * c * g, this._z = l * c * g - p * m * h, this._w = l * c * h + p * m * g;
        break;
      case "YZX":
        this._x = p * c * h + l * m * g, this._y = l * m * h + p * c * g, this._z = l * c * g - p * m * h, this._w = l * c * h - p * m * g;
        break;
      case "XZY":
        this._x = p * c * h - l * m * g, this._y = l * m * h - p * c * g, this._z = l * c * g + p * m * h, this._w = l * c * h + p * m * g;
        break;
      default:
        je("Quaternion: .setFromEuler() encountered an unknown order: " + n);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const r = t / 2, a = Math.sin(r);
    return this._x = e.x * a, this._y = e.y * a, this._z = e.z * a, this._w = Math.cos(r), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, r = t[0], a = t[4], s = t[8], n = t[1], o = t[5], u = t[9], l = t[2], c = t[6], h = t[10], p = r + o + h;
    if (p > 0) {
      const m = 0.5 / Math.sqrt(p + 1);
      this._w = 0.25 / m, this._x = (c - u) * m, this._y = (s - l) * m, this._z = (n - a) * m;
    } else if (r > o && r > h) {
      const m = 2 * Math.sqrt(1 + r - o - h);
      this._w = (c - u) / m, this._x = 0.25 * m, this._y = (a + n) / m, this._z = (s + l) / m;
    } else if (o > h) {
      const m = 2 * Math.sqrt(1 + o - r - h);
      this._w = (s - l) / m, this._x = (a + n) / m, this._y = 0.25 * m, this._z = (u + c) / m;
    } else {
      const m = 2 * Math.sqrt(1 + h - r - o);
      this._w = (n - a) / m, this._x = (s + l) / m, this._y = (u + c) / m, this._z = 0.25 * m;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let r = e.dot(t) + 1;
    return r < 1e-8 ? (r = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = r) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = r)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = r), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(rt(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const r = this.angleTo(e);
    if (r === 0) return this;
    const a = Math.min(1, t / r);
    return this.slerp(e, a), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    const r = e._x, a = e._y, s = e._z, n = e._w, o = t._x, u = t._y, l = t._z, c = t._w;
    return this._x = r * c + n * o + a * l - s * u, this._y = a * c + n * u + s * o - r * l, this._z = s * c + n * l + r * u - a * o, this._w = n * c - r * o - a * u - s * l, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let r = e._x, a = e._y, s = e._z, n = e._w, o = this.dot(e);
    o < 0 && (r = -r, a = -a, s = -s, n = -n, o = -o);
    let u = 1 - t;
    if (o < 0.9995) {
      const l = Math.acos(o), c = Math.sin(l);
      u = Math.sin(u * l) / c, t = Math.sin(t * l) / c, this._x = this._x * u + r * t, this._y = this._y * u + a * t, this._z = this._z * u + s * t, this._w = this._w * u + n * t, this._onChangeCallback();
    } else this._x = this._x * u + r * t, this._y = this._y * u + a * t, this._z = this._z * u + s * t, this._w = this._w * u + n * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, r) {
    return this.copy(e).slerp(t, r);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), r = Math.random(), a = Math.sqrt(1 - r), s = Math.sqrt(r);
    return this.set(a * Math.sin(e), a * Math.cos(e), s * Math.sin(t), s * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
const pf = class {
  constructor(e = 0, t = 0, r = 0) {
    this.x = e, this.y = t, this.z = r;
  }
  set(e, t, r) {
    return r === void 0 && (r = this.z), this.x = e, this.y = t, this.z = r, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(Xu.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(Xu.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, r = this.y, a = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * r + s[6] * a, this.y = s[1] * t + s[4] * r + s[7] * a, this.z = s[2] * t + s[5] * r + s[8] * a, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, r = this.y, a = this.z, s = e.elements, n = 1 / (s[3] * t + s[7] * r + s[11] * a + s[15]);
    return this.x = (s[0] * t + s[4] * r + s[8] * a + s[12]) * n, this.y = (s[1] * t + s[5] * r + s[9] * a + s[13]) * n, this.z = (s[2] * t + s[6] * r + s[10] * a + s[14]) * n, this;
  }
  applyQuaternion(e) {
    const t = this.x, r = this.y, a = this.z, s = e.x, n = e.y, o = e.z, u = e.w, l = 2 * (n * a - o * r), c = 2 * (o * t - s * a), h = 2 * (s * r - n * t);
    return this.x = t + u * l + n * h - o * c, this.y = r + u * c + o * l - s * h, this.z = a + u * h + s * c - n * l, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, r = this.y, a = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * r + s[8] * a, this.y = s[1] * t + s[5] * r + s[9] * a, this.z = s[2] * t + s[6] * r + s[10] * a, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = rt(this.x, e.x, t.x), this.y = rt(this.y, e.y, t.y), this.z = rt(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = rt(this.x, e, t), this.y = rt(this.y, e, t), this.z = rt(this.z, e, t), this;
  }
  clampLength(e, t) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(rt(r, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, r) {
    return this.x = e.x + (t.x - e.x) * r, this.y = e.y + (t.y - e.y) * r, this.z = e.z + (t.z - e.z) * r, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const r = e.x, a = e.y, s = e.z, n = t.x, o = t.y, u = t.z;
    return this.x = a * u - s * o, this.y = s * n - r * u, this.z = r * o - a * n, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const r = e.dot(this) / t;
    return this.copy(e).multiplyScalar(r);
  }
  projectOnPlane(e) {
    return Ul.copy(this).projectOnVector(e), this.sub(Ul);
  }
  reflect(e) {
    return this.sub(Ul.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const r = this.dot(e) / t;
    return Math.acos(rt(r, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, r = this.y - e.y, a = this.z - e.z;
    return t * t + r * r + a * a;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, r) {
    const a = Math.sin(t) * e;
    return this.x = a * Math.sin(r), this.y = Math.cos(t) * e, this.z = a * Math.cos(r), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, r) {
    return this.x = e * Math.sin(t), this.y = r, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), r = this.setFromMatrixColumn(e, 1).length(), a = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = r, this.z = a, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, r = Math.sqrt(1 - t * t);
    return this.x = r * Math.cos(e), this.y = t, this.z = r * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
pf.prototype.isVector3 = !0;
let $ = pf;
const Ul = new $(), Xu = new Sa(), ff = class mf {
  constructor(e, t, r, a, s, n, o, u, l, c, h, p, m, g, v, d) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, r, a, s, n, o, u, l, c, h, p, m, g, v, d);
  }
  set(e, t, r, a, s, n, o, u, l, c, h, p, m, g, v, d) {
    const f = this.elements;
    return f[0] = e, f[4] = t, f[8] = r, f[12] = a, f[1] = s, f[5] = n, f[9] = o, f[13] = u, f[2] = l, f[6] = c, f[10] = h, f[14] = p, f[3] = m, f[7] = g, f[11] = v, f[15] = d, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new mf().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements, r = e.elements;
    return t[0] = r[0], t[1] = r[1], t[2] = r[2], t[3] = r[3], t[4] = r[4], t[5] = r[5], t[6] = r[6], t[7] = r[7], t[8] = r[8], t[9] = r[9], t[10] = r[10], t[11] = r[11], t[12] = r[12], t[13] = r[13], t[14] = r[14], t[15] = r[15], this;
  }
  copyPosition(e) {
    const t = this.elements, r = e.elements;
    return t[12] = r[12], t[13] = r[13], t[14] = r[14], this;
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, r) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), r.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), r.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, r) {
    return this.set(e.x, t.x, r.x, 0, e.y, t.y, r.y, 0, e.z, t.z, r.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0) return this.identity();
    const t = this.elements, r = e.elements, a = 1 / Ra.setFromMatrixColumn(e, 0).length(), s = 1 / Ra.setFromMatrixColumn(e, 1).length(), n = 1 / Ra.setFromMatrixColumn(e, 2).length();
    return t[0] = r[0] * a, t[1] = r[1] * a, t[2] = r[2] * a, t[3] = 0, t[4] = r[4] * s, t[5] = r[5] * s, t[6] = r[6] * s, t[7] = 0, t[8] = r[8] * n, t[9] = r[9] * n, t[10] = r[10] * n, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, r = e.x, a = e.y, s = e.z, n = Math.cos(r), o = Math.sin(r), u = Math.cos(a), l = Math.sin(a), c = Math.cos(s), h = Math.sin(s);
    if (e.order === "XYZ") {
      const p = n * c, m = n * h, g = o * c, v = o * h;
      t[0] = u * c, t[4] = -u * h, t[8] = l, t[1] = m + g * l, t[5] = p - v * l, t[9] = -o * u, t[2] = v - p * l, t[6] = g + m * l, t[10] = n * u;
    } else if (e.order === "YXZ") {
      const p = u * c, m = u * h, g = l * c, v = l * h;
      t[0] = p + v * o, t[4] = g * o - m, t[8] = n * l, t[1] = n * h, t[5] = n * c, t[9] = -o, t[2] = m * o - g, t[6] = v + p * o, t[10] = n * u;
    } else if (e.order === "ZXY") {
      const p = u * c, m = u * h, g = l * c, v = l * h;
      t[0] = p - v * o, t[4] = -n * h, t[8] = g + m * o, t[1] = m + g * o, t[5] = n * c, t[9] = v - p * o, t[2] = -n * l, t[6] = o, t[10] = n * u;
    } else if (e.order === "ZYX") {
      const p = n * c, m = n * h, g = o * c, v = o * h;
      t[0] = u * c, t[4] = g * l - m, t[8] = p * l + v, t[1] = u * h, t[5] = v * l + p, t[9] = m * l - g, t[2] = -l, t[6] = o * u, t[10] = n * u;
    } else if (e.order === "YZX") {
      const p = n * u, m = n * l, g = o * u, v = o * l;
      t[0] = u * c, t[4] = v - p * h, t[8] = g * h + m, t[1] = h, t[5] = n * c, t[9] = -o * c, t[2] = -l * c, t[6] = m * h + g, t[10] = p - v * h;
    } else if (e.order === "XZY") {
      const p = n * u, m = n * l, g = o * u, v = o * l;
      t[0] = u * c, t[4] = -h, t[8] = l * c, t[1] = p * h + v, t[5] = n * c, t[9] = m * h - g, t[2] = g * h - m, t[6] = o * c, t[10] = v * h + p;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(uv, e, dv);
  }
  lookAt(e, t, r) {
    const a = this.elements;
    return mi.subVectors(e, t), mi.lengthSq() === 0 && (mi.z = 1), mi.normalize(), Rr.crossVectors(r, mi), Rr.lengthSq() === 0 && (Math.abs(r.z) === 1 ? mi.x += 1e-4 : mi.z += 1e-4, mi.normalize(), Rr.crossVectors(r, mi)), Rr.normalize(), Fn.crossVectors(mi, Rr), a[0] = Rr.x, a[4] = Fn.x, a[8] = mi.x, a[1] = Rr.y, a[5] = Fn.y, a[9] = mi.y, a[2] = Rr.z, a[6] = Fn.z, a[10] = mi.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const r = e.elements, a = t.elements, s = this.elements, n = r[0], o = r[4], u = r[8], l = r[12], c = r[1], h = r[5], p = r[9], m = r[13], g = r[2], v = r[6], d = r[10], f = r[14], y = r[3], E = r[7], S = r[11], T = r[15], b = a[0], _ = a[4], w = a[8], U = a[12], I = a[1], G = a[5], j = a[9], F = a[13], V = a[2], P = a[6], B = a[10], O = a[14], R = a[3], D = a[7], W = a[11], re = a[15];
    return s[0] = n * b + o * I + u * V + l * R, s[4] = n * _ + o * G + u * P + l * D, s[8] = n * w + o * j + u * B + l * W, s[12] = n * U + o * F + u * O + l * re, s[1] = c * b + h * I + p * V + m * R, s[5] = c * _ + h * G + p * P + m * D, s[9] = c * w + h * j + p * B + m * W, s[13] = c * U + h * F + p * O + m * re, s[2] = g * b + v * I + d * V + f * R, s[6] = g * _ + v * G + d * P + f * D, s[10] = g * w + v * j + d * B + f * W, s[14] = g * U + v * F + d * O + f * re, s[3] = y * b + E * I + S * V + T * R, s[7] = y * _ + E * G + S * P + T * D, s[11] = y * w + E * j + S * B + T * W, s[15] = y * U + E * F + S * O + T * re, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], r = e[4], a = e[8], s = e[12], n = e[1], o = e[5], u = e[9], l = e[13], c = e[2], h = e[6], p = e[10], m = e[14], g = e[3], v = e[7], d = e[11], f = e[15], y = u * m - l * p, E = o * m - l * h, S = o * p - u * h, T = n * m - l * c, b = n * p - u * c, _ = n * h - o * c;
    return t * (v * y - d * E + f * S) - r * (g * y - d * T + f * b) + a * (g * E - v * T + f * _) - s * (g * S - v * b + d * _);
  }
  determinantAffine() {
    const e = this.elements, t = e[0], r = e[4], a = e[8], s = e[1], n = e[5], o = e[9], u = e[2], l = e[6], c = e[10];
    return t * (n * c - o * l) - r * (s * c - o * u) + a * (s * l - n * u);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, r) {
    const a = this.elements;
    return e.isVector3 ? (a[12] = e.x, a[13] = e.y, a[14] = e.z) : (a[12] = e, a[13] = t, a[14] = r), this;
  }
  invert() {
    const e = this.elements, t = e[0], r = e[1], a = e[2], s = e[3], n = e[4], o = e[5], u = e[6], l = e[7], c = e[8], h = e[9], p = e[10], m = e[11], g = e[12], v = e[13], d = e[14], f = e[15], y = t * o - r * n, E = t * u - a * n, S = t * l - s * n, T = r * u - a * o, b = r * l - s * o, _ = a * l - s * u, w = c * v - h * g, U = c * d - p * g, I = c * f - m * g, G = h * d - p * v, j = h * f - m * v, F = p * f - m * d, V = y * F - E * j + S * G + T * I - b * U + _ * w;
    if (V === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const P = 1 / V;
    return e[0] = (o * F - u * j + l * G) * P, e[1] = (a * j - r * F - s * G) * P, e[2] = (v * _ - d * b + f * T) * P, e[3] = (p * b - h * _ - m * T) * P, e[4] = (u * I - n * F - l * U) * P, e[5] = (t * F - a * I + s * U) * P, e[6] = (d * S - g * _ - f * E) * P, e[7] = (c * _ - p * S + m * E) * P, e[8] = (n * j - o * I + l * w) * P, e[9] = (r * I - t * j - s * w) * P, e[10] = (g * b - v * S + f * y) * P, e[11] = (h * S - c * b - m * y) * P, e[12] = (o * U - n * G - u * w) * P, e[13] = (t * G - r * U + a * w) * P, e[14] = (v * E - g * T - d * y) * P, e[15] = (c * T - h * E + p * y) * P, this;
  }
  scale(e) {
    const t = this.elements, r = e.x, a = e.y, s = e.z;
    return t[0] *= r, t[4] *= a, t[8] *= s, t[1] *= r, t[5] *= a, t[9] *= s, t[2] *= r, t[6] *= a, t[10] *= s, t[3] *= r, t[7] *= a, t[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], r = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], a = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, r, a));
  }
  makeTranslation(e, t, r) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, r, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    const t = Math.cos(e), r = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -r, 0, 0, r, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    const t = Math.cos(e), r = Math.sin(e);
    return this.set(t, 0, r, 0, 0, 1, 0, 0, -r, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    const t = Math.cos(e), r = Math.sin(e);
    return this.set(t, -r, 0, 0, r, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    const r = Math.cos(t), a = Math.sin(t), s = 1 - r, n = e.x, o = e.y, u = e.z, l = s * n, c = s * o;
    return this.set(l * n + r, l * o - a * u, l * u + a * o, 0, l * o + a * u, c * o + r, c * u - a * n, 0, l * u - a * o, c * u + a * n, s * u * u + r, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, r) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, r, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, r, a, s, n) {
    return this.set(1, r, s, 0, e, 1, n, 0, t, a, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, r) {
    const a = this.elements, s = t._x, n = t._y, o = t._z, u = t._w, l = s + s, c = n + n, h = o + o, p = s * l, m = s * c, g = s * h, v = n * c, d = n * h, f = o * h, y = u * l, E = u * c, S = u * h, T = r.x, b = r.y, _ = r.z;
    return a[0] = (1 - (v + f)) * T, a[1] = (m + S) * T, a[2] = (g - E) * T, a[3] = 0, a[4] = (m - S) * b, a[5] = (1 - (p + f)) * b, a[6] = (d + y) * b, a[7] = 0, a[8] = (g + E) * _, a[9] = (d - y) * _, a[10] = (1 - (p + v)) * _, a[11] = 0, a[12] = e.x, a[13] = e.y, a[14] = e.z, a[15] = 1, this;
  }
  decompose(e, t, r) {
    const a = this.elements;
    e.x = a[12], e.y = a[13], e.z = a[14];
    const s = this.determinantAffine();
    if (s === 0) return r.set(1, 1, 1), t.identity(), this;
    let n = Ra.set(a[0], a[1], a[2]).length();
    const o = Ra.set(a[4], a[5], a[6]).length(), u = Ra.set(a[8], a[9], a[10]).length();
    s < 0 && (n = -n), Ui.copy(this);
    const l = 1 / n, c = 1 / o, h = 1 / u;
    return Ui.elements[0] *= l, Ui.elements[1] *= l, Ui.elements[2] *= l, Ui.elements[4] *= c, Ui.elements[5] *= c, Ui.elements[6] *= c, Ui.elements[8] *= h, Ui.elements[9] *= h, Ui.elements[10] *= h, t.setFromRotationMatrix(Ui), r.x = n, r.y = o, r.z = u, this;
  }
  makePerspective(e, t, r, a, s, n, o = Hi, u = !1) {
    const l = this.elements, c = 2 * s / (t - e), h = 2 * s / (r - a), p = (t + e) / (t - e), m = (r + a) / (r - a);
    let g, v;
    if (u) g = s / (n - s), v = n * s / (n - s);
    else if (o === Hi) g = -(n + s) / (n - s), v = -2 * n * s / (n - s);
    else if (o === Tn) g = -n / (n - s), v = -n * s / (n - s);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = p, l[12] = 0, l[1] = 0, l[5] = h, l[9] = m, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = g, l[14] = v, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, r, a, s, n, o = Hi, u = !1) {
    const l = this.elements, c = 2 / (t - e), h = 2 / (r - a), p = -(t + e) / (t - e), m = -(r + a) / (r - a);
    let g, v;
    if (u) g = 1 / (n - s), v = n / (n - s);
    else if (o === Hi) g = -2 / (n - s), v = -(n + s) / (n - s);
    else if (o === Tn) g = -1 / (n - s), v = -s / (n - s);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = 0, l[12] = p, l[1] = 0, l[5] = h, l[9] = 0, l[13] = m, l[2] = 0, l[6] = 0, l[10] = g, l[14] = v, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, r = e.elements;
    for (let a = 0; a < 16; a++) if (t[a] !== r[a]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let r = 0; r < 16; r++) this.elements[r] = e[r + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const r = this.elements;
    return e[t] = r[0], e[t + 1] = r[1], e[t + 2] = r[2], e[t + 3] = r[3], e[t + 4] = r[4], e[t + 5] = r[5], e[t + 6] = r[6], e[t + 7] = r[7], e[t + 8] = r[8], e[t + 9] = r[9], e[t + 10] = r[10], e[t + 11] = r[11], e[t + 12] = r[12], e[t + 13] = r[13], e[t + 14] = r[14], e[t + 15] = r[15], e;
  }
};
ff.prototype.isMatrix4 = !0;
let mt = ff;
const Ra = new $(), Ui = new mt(), uv = new $(0, 0, 0), dv = new $(1, 1, 1), Rr = new $(), Fn = new $(), mi = new $();
class xa {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const r = this._listeners;
    r[e] === void 0 && (r[e] = []), r[e].indexOf(t) === -1 && r[e].push(t);
  }
  hasEventListener(e, t) {
    const r = this._listeners;
    return r === void 0 ? !1 : r[e] !== void 0 && r[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    const r = this._listeners;
    if (r === void 0) return;
    const a = r[e];
    if (a !== void 0) {
      const s = a.indexOf(t);
      s !== -1 && a.splice(s, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const r = t[e.type];
    if (r !== void 0) {
      e.target = this;
      const a = r.slice(0);
      for (let s = 0, n = a.length; s < n; s++) a[s].call(this, e);
      e.target = null;
    }
  }
}
const qu = new mt(), Yu = new Sa();
class nr {
  constructor(e = 0, t = 0, r = 0, a = nr.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = r, this._order = a;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, r, a = this._order) {
    return this._x = e, this._y = t, this._z = r, this._order = a, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, r = !0) {
    const a = e.elements, s = a[0], n = a[4], o = a[8], u = a[1], l = a[5], c = a[9], h = a[2], p = a[6], m = a[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(rt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-c, m), this._z = Math.atan2(-n, s)) : (this._x = Math.atan2(p, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-rt(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._y = Math.atan2(o, m), this._z = Math.atan2(u, l)) : (this._y = Math.atan2(-h, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(rt(p, -1, 1)), Math.abs(p) < 0.9999999 ? (this._y = Math.atan2(-h, m), this._z = Math.atan2(-n, l)) : (this._y = 0, this._z = Math.atan2(u, s));
        break;
      case "ZYX":
        this._y = Math.asin(-rt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(p, m), this._z = Math.atan2(u, s)) : (this._x = 0, this._z = Math.atan2(-n, l));
        break;
      case "YZX":
        this._z = Math.asin(rt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(-c, l), this._y = Math.atan2(-h, s)) : (this._x = 0, this._y = Math.atan2(o, m));
        break;
      case "XZY":
        this._z = Math.asin(-rt(n, -1, 1)), Math.abs(n) < 0.9999999 ? (this._x = Math.atan2(p, l), this._y = Math.atan2(o, s)) : (this._x = Math.atan2(-c, m), this._y = 0);
        break;
      default:
        je("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, r === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, r) {
    return qu.makeRotationFromQuaternion(e), this.setFromRotationMatrix(qu, t, r);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return Yu.setFromEuler(this), this.setFromQuaternion(Yu, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
nr.DEFAULT_ORDER = "XYZ";
class gf {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let qe = (xl = class {
  constructor(i, e, t, r, a, s, n, o, u) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], i !== void 0 && this.set(i, e, t, r, a, s, n, o, u);
  }
  set(i, e, t, r, a, s, n, o, u) {
    const l = this.elements;
    return l[0] = i, l[1] = r, l[2] = n, l[3] = e, l[4] = a, l[5] = o, l[6] = t, l[7] = s, l[8] = u, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(i) {
    const e = this.elements, t = i.elements;
    return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], e[4] = t[4], e[5] = t[5], e[6] = t[6], e[7] = t[7], e[8] = t[8], this;
  }
  extractBasis(i, e, t) {
    return i.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), t.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(i) {
    const e = i.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(i) {
    return this.multiplyMatrices(this, i);
  }
  premultiply(i) {
    return this.multiplyMatrices(i, this);
  }
  multiplyMatrices(i, e) {
    const t = i.elements, r = e.elements, a = this.elements, s = t[0], n = t[3], o = t[6], u = t[1], l = t[4], c = t[7], h = t[2], p = t[5], m = t[8], g = r[0], v = r[3], d = r[6], f = r[1], y = r[4], E = r[7], S = r[2], T = r[5], b = r[8];
    return a[0] = s * g + n * f + o * S, a[3] = s * v + n * y + o * T, a[6] = s * d + n * E + o * b, a[1] = u * g + l * f + c * S, a[4] = u * v + l * y + c * T, a[7] = u * d + l * E + c * b, a[2] = h * g + p * f + m * S, a[5] = h * v + p * y + m * T, a[8] = h * d + p * E + m * b, this;
  }
  multiplyScalar(i) {
    const e = this.elements;
    return e[0] *= i, e[3] *= i, e[6] *= i, e[1] *= i, e[4] *= i, e[7] *= i, e[2] *= i, e[5] *= i, e[8] *= i, this;
  }
  determinant() {
    const i = this.elements, e = i[0], t = i[1], r = i[2], a = i[3], s = i[4], n = i[5], o = i[6], u = i[7], l = i[8];
    return e * s * l - e * n * u - t * a * l + t * n * o + r * a * u - r * s * o;
  }
  invert() {
    const i = this.elements, e = i[0], t = i[1], r = i[2], a = i[3], s = i[4], n = i[5], o = i[6], u = i[7], l = i[8], c = l * s - n * u, h = n * o - l * a, p = u * a - s * o, m = e * c + t * h + r * p;
    if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const g = 1 / m;
    return i[0] = c * g, i[1] = (r * u - l * t) * g, i[2] = (n * t - r * s) * g, i[3] = h * g, i[4] = (l * e - r * o) * g, i[5] = (r * a - n * e) * g, i[6] = p * g, i[7] = (t * o - u * e) * g, i[8] = (s * e - t * a) * g, this;
  }
  transpose() {
    let i;
    const e = this.elements;
    return i = e[1], e[1] = e[3], e[3] = i, i = e[2], e[2] = e[6], e[6] = i, i = e[5], e[5] = e[7], e[7] = i, this;
  }
  getNormalMatrix(i) {
    return this.setFromMatrix4(i).invert().transpose();
  }
  transposeIntoArray(i) {
    const e = this.elements;
    return i[0] = e[0], i[1] = e[3], i[2] = e[6], i[3] = e[1], i[4] = e[4], i[5] = e[7], i[6] = e[2], i[7] = e[5], i[8] = e[8], this;
  }
  setUvTransform(i, e, t, r, a, s, n) {
    const o = Math.cos(a), u = Math.sin(a);
    return this.set(t * o, t * u, -t * (o * s + u * n) + s + i, -r * u, r * o, -r * (-u * s + o * n) + n + e, 0, 0, 1), this;
  }
  scale(i, e) {
    return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Fl.makeScale(i, e)), this;
  }
  rotate(i) {
    return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Fl.makeRotation(-i)), this;
  }
  translate(i, e) {
    return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Fl.makeTranslation(i, e)), this;
  }
  makeTranslation(i, e) {
    return i.isVector2 ? this.set(1, 0, i.x, 0, 1, i.y, 0, 0, 1) : this.set(1, 0, i, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(i) {
    const e = Math.cos(i), t = Math.sin(i);
    return this.set(e, -t, 0, t, e, 0, 0, 0, 1), this;
  }
  makeScale(i, e) {
    return this.set(i, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(i) {
    const e = this.elements, t = i.elements;
    for (let r = 0; r < 9; r++) if (e[r] !== t[r]) return !1;
    return !0;
  }
  fromArray(i, e = 0) {
    for (let t = 0; t < 9; t++) this.elements[t] = i[t + e];
    return this;
  }
  toArray(i = [], e = 0) {
    const t = this.elements;
    return i[e] = t[0], i[e + 1] = t[1], i[e + 2] = t[2], i[e + 3] = t[3], i[e + 4] = t[4], i[e + 5] = t[5], i[e + 6] = t[6], i[e + 7] = t[7], i[e + 8] = t[8], i;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, xl.prototype.isMatrix3 = !0, xl);
const Fl = new qe();
let pv = 0;
const $u = new $(), Ca = new Sa(), cr = new mt(), kn = new $(), Gs = new $(), fv = new $(), mv = new Sa(), Zu = new $(1, 0, 0), Ju = new $(0, 1, 0), Ku = new $(0, 0, 1), Qu = { type: "added" }, gv = { type: "removed" }, Pa = { type: "childadded", child: null }, kl = { type: "childremoved", child: null };
let Bl = !0, zl = !0;
class ci extends xa {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: pv++ }), this.uuid = Nn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = ci.DEFAULT_UP.clone();
    const e = new $(), t = new nr(), r = new Sa(), a = new $(1, 1, 1);
    function s() {
      r.setFromEuler(t, !1);
    }
    function n() {
      t.setFromQuaternion(r, void 0, !1);
    }
    t._onChange(s), r._onChange(n), Object.defineProperties(this, { position: { configurable: !0, enumerable: !0, value: e }, rotation: { configurable: !0, enumerable: !0, value: t }, quaternion: { configurable: !0, enumerable: !0, value: r }, scale: { configurable: !0, enumerable: !0, value: a }, modelViewMatrix: { value: new mt() }, normalMatrix: { value: new qe() } }), this.matrix = new mt(), this.matrixWorld = new mt(), this.matrixAutoUpdate = Bl, this.matrixWorldAutoUpdate = zl, this.matrixWorldNeedsUpdate = !1, this.layers = new gf(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return Ca.setFromAxisAngle(e, t), this.quaternion.multiply(Ca), this;
  }
  rotateOnWorldAxis(e, t) {
    return Ca.setFromAxisAngle(e, t), this.quaternion.premultiply(Ca), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Zu, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Ju, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Ku, e);
  }
  translateOnAxis(e, t) {
    return $u.copy(e).applyQuaternion(this.quaternion), this.position.add($u.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Zu, e);
  }
  translateY(e) {
    return this.translateOnAxis(Ju, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Ku, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(cr.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, r) {
    e.isVector3 ? kn.copy(e) : kn.set(e, t, r);
    const a = this.parent;
    this.updateWorldMatrix(!0, !1), Gs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? cr.lookAt(Gs, kn, this.up) : cr.lookAt(kn, Gs, this.up), this.quaternion.setFromRotationMatrix(cr), a && (cr.extractRotation(a.matrixWorld), Ca.setFromRotationMatrix(cr), this.quaternion.premultiply(Ca.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (ct("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Qu), Pa.child = e, this.dispatchEvent(Pa), Pa.child = null) : ct("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let r = 0; r < arguments.length; r++) this.remove(arguments[r]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(gv), kl.child = e, this.dispatchEvent(kl), kl.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), cr.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), cr.multiply(e.parent.matrixWorld)), e.applyMatrix4(cr), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Qu), Pa.child = e, this.dispatchEvent(Pa), Pa.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let r = 0, a = this.children.length; r < a; r++) {
      const s = this.children[r].getObjectByProperty(e, t);
      if (s !== void 0) return s;
    }
  }
  getObjectsByProperty(e, t, r = []) {
    this[e] === t && r.push(this);
    const a = this.children;
    for (let s = 0, n = a.length; s < n; s++) a[s].getObjectsByProperty(e, t, r);
    return r;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Gs, e, fv), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Gs, mv, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  intersectsFrustum() {
    return !0;
  }
  traverse(e) {
    e(this);
    const t = this.children;
    for (let r = 0, a = t.length; r < a; r++) t[r].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let r = 0, a = t.length; r < a; r++) t[r].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, r = e.y, a = e.z, s = this.matrix.elements;
      s[12] += t - s[0] * t - s[4] * r - s[8] * a, s[13] += r - s[1] * t - s[5] * r - s[9] * a, s[14] += a - s[2] * t - s[6] * r - s[10] * a;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let r = 0, a = t.length; r < a; r++) t[r].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, r = !1) {
    const a = this.parent;
    if (e === !0 && a !== null && a.updateWorldMatrix(!0, !1) === !0 && (r = !0), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || r) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, r = !0), t === !0) {
      const s = this.children;
      for (let n = 0, o = s.length; n < o; n++) s[n].updateWorldMatrix(!1, !0, r);
    }
    return r;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", r = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, r.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    const a = {};
    a.uuid = this.uuid, a.type = this.type, a.name = this.name, a.castShadow = this.castShadow, a.receiveShadow = this.receiveShadow, a.visible = this.visible, a.frustumCulled = this.frustumCulled, a.renderOrder = this.renderOrder, a.static = this.static, a.matrixAutoUpdate = this.matrixAutoUpdate, a.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate, Object.keys(this.userData).length > 0 && (a.userData = this.userData), a.layers = this.layers.mask, a.matrix = this.matrix.toArray(), a.up = this.up.toArray(), this.pivot !== null && (a.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (a.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (a.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isMesh && (a.count = this.count), this.isInstancedMesh && (a.type = "InstancedMesh", a.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (a.instanceColor = this.instanceColor.toJSON()), this.morphTexture !== null && (a.morphTexture = this.morphTexture.toJSON(e))), this.isBatchedMesh && (a.type = "BatchedMesh", a.perObjectFrustumCulled = this.perObjectFrustumCulled, a.sortObjects = this.sortObjects, a.drawRanges = this._drawRanges, a.reservedRanges = this._reservedRanges, a.geometryInfo = this._geometryInfo.map((o) => ({ ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })), a.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), a.availableInstanceIds = this._availableInstanceIds.slice(), a.availableGeometryIds = this._availableGeometryIds.slice(), a.nextIndexStart = this._nextIndexStart, a.nextVertexStart = this._nextVertexStart, a.geometryCount = this._geometryCount, a.maxInstanceCount = this._maxInstanceCount, a.maxVertexCount = this._maxVertexCount, a.maxIndexCount = this._maxIndexCount, a.geometryInitialized = this._geometryInitialized, a.matricesTexture = this._matricesTexture.toJSON(e), a.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (a.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (a.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (a.boundingBox = this.boundingBox.toJSON()));
    function s(o, u) {
      return o[u.uuid] === void 0 && (o[u.uuid] = u.toJSON(e)), u.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? a.background = this.background.toJSON() : this.background.isTexture && (a.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (a.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      a.geometry = s(e.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const u = o.shapes;
        if (Array.isArray(u)) for (let l = 0, c = u.length; l < c; l++) {
          const h = u[l];
          s(e.shapes, h);
        }
        else s(e.shapes, u);
      }
    }
    if (this.isSkinnedMesh && (a.bindMode = this.bindMode, a.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), a.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      const o = [];
      for (let u = 0, l = this.material.length; u < l; u++) o.push(s(e.materials, this.material[u]));
      a.material = o;
    } else a.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      a.children = [];
      for (let o = 0; o < this.children.length; o++) a.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      a.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const u = this.animations[o];
        a.animations.push(s(e.animations, u));
      }
    }
    if (t) {
      const o = n(e.geometries), u = n(e.materials), l = n(e.textures), c = n(e.images), h = n(e.shapes), p = n(e.skeletons), m = n(e.animations), g = n(e.nodes);
      o.length > 0 && (r.geometries = o), u.length > 0 && (r.materials = u), l.length > 0 && (r.textures = l), c.length > 0 && (r.images = c), h.length > 0 && (r.shapes = h), p.length > 0 && (r.skeletons = p), m.length > 0 && (r.animations = m), g.length > 0 && (r.nodes = g);
    }
    return r.object = a, r;
    function n(o) {
      const u = [];
      for (const l in o) {
        const c = o[l];
        delete c.metadata, u.push(c);
      }
      return u;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0) for (let r = 0; r < e.children.length; r++) {
      const a = e.children[r];
      this.add(a.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  static get DEFAULT_MATRIX_AUTO_UPDATE() {
    return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), Bl;
  }
  static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
    Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), Bl = e;
  }
  static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
    return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), zl;
  }
  static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
    Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), zl = e;
  }
}
ci.DEFAULT_UP = new $(0, 1, 0);
let Ph = class extends ci {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new nr(), this.environmentIntensity = 1, this.environmentRotation = new nr(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(i, e) {
    return super.copy(i, e), this.background = i.background !== null ? i.background.clone() : null, this.environment = i.environment !== null ? i.environment.clone() : null, this.fog = i.fog !== null ? i.fog.clone() : null, this.backgroundBlurriness = i.backgroundBlurriness, this.backgroundIntensity = i.backgroundIntensity, this.backgroundRotation.copy(i.backgroundRotation), this.environmentIntensity = i.environmentIntensity, this.environmentRotation.copy(i.environmentRotation), this.overrideMaterial = i.overrideMaterial !== null ? i.overrideMaterial.clone() : null, this.matrixAutoUpdate = i.matrixAutoUpdate, this;
  }
  toJSON(i) {
    const e = super.toJSON(i);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), e.object.backgroundBlurriness = this.backgroundBlurriness, e.object.backgroundIntensity = this.backgroundIntensity, e.object.backgroundRotation = this.backgroundRotation.toArray(), e.object.environmentIntensity = this.environmentIntensity, e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
};
const Bn = new $(), zn = new Sa(), Xi = new $();
class vf extends ci {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new mt(), this.projectionMatrix = new mt(), this.projectionMatrixInverse = new mt(), this.coordinateSystem = Hi, this._reversedDepth = !1;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(Bn, zn, Xi), Xi.x === 1 && Xi.y === 1 && Xi.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Bn, zn, Xi.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, r = !1) {
    const a = super.updateWorldMatrix(e, t, r);
    return this.matrixWorld.decompose(Bn, zn, Xi), Xi.x === 1 && Xi.y === 1 && Xi.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Bn, zn, Xi.set(1, 1, 1)).invert(), a;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
let Ke = (Ml = class {
  constructor(i = 0, e = 0) {
    this.x = i, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(i) {
    this.x = i;
  }
  get height() {
    return this.y;
  }
  set height(i) {
    this.y = i;
  }
  set(i, e) {
    return this.x = i, this.y = e, this;
  }
  setScalar(i) {
    return this.x = i, this.y = i, this;
  }
  setX(i) {
    return this.x = i, this;
  }
  setY(i) {
    return this.y = i, this;
  }
  setComponent(i, e) {
    switch (i) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + i);
    }
    return this;
  }
  getComponent(i) {
    switch (i) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + i);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(i) {
    return this.x = i.x, this.y = i.y, this;
  }
  add(i) {
    return this.x += i.x, this.y += i.y, this;
  }
  addScalar(i) {
    return this.x += i, this.y += i, this;
  }
  addVectors(i, e) {
    return this.x = i.x + e.x, this.y = i.y + e.y, this;
  }
  addScaledVector(i, e) {
    return this.x += i.x * e, this.y += i.y * e, this;
  }
  sub(i) {
    return this.x -= i.x, this.y -= i.y, this;
  }
  subScalar(i) {
    return this.x -= i, this.y -= i, this;
  }
  subVectors(i, e) {
    return this.x = i.x - e.x, this.y = i.y - e.y, this;
  }
  multiply(i) {
    return this.x *= i.x, this.y *= i.y, this;
  }
  multiplyScalar(i) {
    return this.x *= i, this.y *= i, this;
  }
  divide(i) {
    return this.x /= i.x, this.y /= i.y, this;
  }
  divideScalar(i) {
    return this.multiplyScalar(1 / i);
  }
  applyMatrix3(i) {
    const e = this.x, t = this.y, r = i.elements;
    return this.x = r[0] * e + r[3] * t + r[6], this.y = r[1] * e + r[4] * t + r[7], this;
  }
  min(i) {
    return this.x = Math.min(this.x, i.x), this.y = Math.min(this.y, i.y), this;
  }
  max(i) {
    return this.x = Math.max(this.x, i.x), this.y = Math.max(this.y, i.y), this;
  }
  clamp(i, e) {
    return this.x = rt(this.x, i.x, e.x), this.y = rt(this.y, i.y, e.y), this;
  }
  clampScalar(i, e) {
    return this.x = rt(this.x, i, e), this.y = rt(this.y, i, e), this;
  }
  clampLength(i, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(rt(t, i, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(i) {
    return this.x * i.x + this.y * i.y;
  }
  cross(i) {
    return this.x * i.y - this.y * i.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(i) {
    const e = Math.sqrt(this.lengthSq() * i.lengthSq());
    if (e === 0) return Math.PI / 2;
    const t = this.dot(i) / e;
    return Math.acos(rt(t, -1, 1));
  }
  distanceTo(i) {
    return Math.sqrt(this.distanceToSquared(i));
  }
  distanceToSquared(i) {
    const e = this.x - i.x, t = this.y - i.y;
    return e * e + t * t;
  }
  manhattanDistanceTo(i) {
    return Math.abs(this.x - i.x) + Math.abs(this.y - i.y);
  }
  setLength(i) {
    return this.normalize().multiplyScalar(i);
  }
  lerp(i, e) {
    return this.x += (i.x - this.x) * e, this.y += (i.y - this.y) * e, this;
  }
  lerpVectors(i, e, t) {
    return this.x = i.x + (e.x - i.x) * t, this.y = i.y + (e.y - i.y) * t, this;
  }
  equals(i) {
    return i.x === this.x && i.y === this.y;
  }
  fromArray(i, e = 0) {
    return this.x = i[e], this.y = i[e + 1], this;
  }
  toArray(i = [], e = 0) {
    return i[e] = this.x, i[e + 1] = this.y, i;
  }
  fromBufferAttribute(i, e) {
    return this.x = i.getX(e), this.y = i.getY(e), this;
  }
  rotateAround(i, e) {
    const t = Math.cos(e), r = Math.sin(e), a = this.x - i.x, s = this.y - i.y;
    return this.x = a * t - s * r + i.x, this.y = a * r + s * t + i.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, Ml.prototype.isVector2 = !0, Ml);
const Cr = new $(), ed = new Ke(), td = new Ke();
class ai extends vf {
  constructor(e = 50, t = 1, r = 0.1, a = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = r, this.far = a, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = Rh * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const e = Math.tan(Dl * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return Rh * 2 * Math.atan(Math.tan(Dl * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, r) {
    Cr.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(Cr.x, Cr.y).multiplyScalar(-e / Cr.z), Cr.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), r.set(Cr.x, Cr.y).multiplyScalar(-e / Cr.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, ed, td), t.subVectors(td, ed);
  }
  setViewOffset(e, t, r, a, s, n) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = r, this.view.offsetY = a, this.view.width = s, this.view.height = n, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(Dl * 0.5 * this.fov) / this.zoom, r = 2 * t, a = this.aspect * r, s = -0.5 * a;
    const n = this.view;
    if (this.view !== null && this.view.enabled) {
      const u = n.fullWidth, l = n.fullHeight;
      s += n.offsetX * a / u, t -= n.offsetY * r / l, a *= n.width / u, r *= n.height / l;
    }
    const o = this.filmOffset;
    o !== 0 && (s += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + a, t, t - r, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
const id = new qe().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), rd = new qe().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function vv() {
  const i = { enabled: !0, workingColorSpace: rl, spaces: {}, convert: function(a, s, n) {
    return this.enabled === !1 || s === n || !s || !n || (this.spaces[s].transfer === dt && (a.r = br(a.r), a.g = br(a.g), a.b = br(a.b)), this.spaces[s].primaries !== this.spaces[n].primaries && (a.applyMatrix3(this.spaces[s].toXYZ), a.applyMatrix3(this.spaces[n].fromXYZ)), this.spaces[n].transfer === dt && (a.r = ms(a.r), a.g = ms(a.g), a.b = ms(a.b))), a;
  }, workingToColorSpace: function(a, s) {
    return this.convert(a, this.workingColorSpace, s);
  }, colorSpaceToWorking: function(a, s) {
    return this.convert(a, s, this.workingColorSpace);
  }, getPrimaries: function(a) {
    return this.spaces[a].primaries;
  }, getTransfer: function(a) {
    return a === kr ? al : this.spaces[a].transfer;
  }, getToneMappingMode: function(a) {
    return this.spaces[a].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(a, s = this.workingColorSpace) {
    return a.fromArray(this.spaces[s].luminanceCoefficients);
  }, define: function(a) {
    Object.assign(this.spaces, a);
  }, _getMatrix: function(a, s, n) {
    return a.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ);
  }, _getDrawingBufferColorSpace: function(a) {
    return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(a = this.workingColorSpace) {
    return this.spaces[a].workingColorSpaceConfig.unpackColorSpace;
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], r = [0.3127, 0.329];
  return i.define({ [rl]: { primaries: e, whitePoint: r, transfer: al, toXYZ: id, fromXYZ: rd, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: Mi }, outputColorSpaceConfig: { drawingBufferColorSpace: Mi } }, [Mi]: { primaries: e, whitePoint: r, transfer: dt, toXYZ: id, fromXYZ: rd, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Mi } } }), i;
}
const at = vv();
function br(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function ms(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const _f = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Fi = { h: 0, s: 0, l: 0 }, ta = { h: 0, s: 0, l: 0 };
function Hl(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class We {
  constructor(e, t, r) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, r);
  }
  set(e, t, r) {
    if (t === void 0 && r === void 0) {
      const a = e;
      a && a.isColor ? this.copy(a) : typeof a == "number" ? this.setHex(a) : typeof a == "string" && this.setStyle(a);
    } else this.setRGB(e, t, r);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Mi) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, at.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, r, a = at.workingColorSpace) {
    return this.r = e, this.g = t, this.b = r, at.colorSpaceToWorking(this, a), this;
  }
  setHSL(e, t, r, a = at.workingColorSpace) {
    if (e = lv(e, 1), t = rt(t, 0, 1), r = rt(r, 0, 1), t === 0) this.r = this.g = this.b = r;
    else {
      const s = r <= 0.5 ? r * (1 + t) : r + t - r * t, n = 2 * r - s;
      this.r = Hl(n, s, e + 1 / 3), this.g = Hl(n, s, e), this.b = Hl(n, s, e - 1 / 3);
    }
    return at.colorSpaceToWorking(this, a), this;
  }
  setStyle(e, t = Mi) {
    function r(s) {
      s !== void 0 && parseFloat(s) < 1 && je("Color: Alpha component of " + e + " will be ignored.");
    }
    let a;
    if (a = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const n = a[1], o = a[2];
      switch (n) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return r(s[4]), this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, t);
          if (s = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return r(s[4]), this.setRGB(Math.min(100, parseFloat(s[1])) / 100, Math.min(100, parseFloat(s[2])) / 100, Math.min(100, parseFloat(s[3])) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return r(s[4]), this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, t);
          break;
        default:
          je("Color: Unknown color model " + e);
      }
    } else if (a = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = a[1], n = s.length;
      if (n === 3) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, t);
      if (n === 6) return this.setHex(parseInt(s, 16), t);
      je("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Mi) {
    const r = _f[e.toLowerCase()];
    return r !== void 0 ? this.setHex(r, t) : je("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = br(e.r), this.g = br(e.g), this.b = br(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = ms(e.r), this.g = ms(e.g), this.b = ms(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Mi) {
    return at.workingToColorSpace(ri.copy(this), e), Math.round(rt(ri.r * 255, 0, 255)) * 65536 + Math.round(rt(ri.g * 255, 0, 255)) * 256 + Math.round(rt(ri.b * 255, 0, 255));
  }
  getHexString(e = Mi) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = at.workingColorSpace) {
    at.workingToColorSpace(ri.copy(this), t);
    const r = ri.r, a = ri.g, s = ri.b, n = Math.max(r, a, s), o = Math.min(r, a, s);
    let u, l;
    const c = (o + n) / 2;
    if (o === n) u = 0, l = 0;
    else {
      const h = n - o;
      switch (l = c <= 0.5 ? h / (n + o) : h / (2 - n - o), n) {
        case r:
          u = (a - s) / h + (a < s ? 6 : 0);
          break;
        case a:
          u = (s - r) / h + 2;
          break;
        case s:
          u = (r - a) / h + 4;
          break;
      }
      u /= 6;
    }
    return e.h = u, e.s = l, e.l = c, e;
  }
  getRGB(e, t = at.workingColorSpace) {
    return at.workingToColorSpace(ri.copy(this), t), e.r = ri.r, e.g = ri.g, e.b = ri.b, e;
  }
  getStyle(e = Mi) {
    at.workingToColorSpace(ri.copy(this), e);
    const t = ri.r, r = ri.g, a = ri.b;
    return e !== Mi ? `color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(r * 255)},${Math.round(a * 255)})`;
  }
  offsetHSL(e, t, r) {
    return this.getHSL(Fi), this.setHSL(Fi.h + e, Fi.s + t, Fi.l + r);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, r) {
    return this.r = e.r + (t.r - e.r) * r, this.g = e.g + (t.g - e.g) * r, this.b = e.b + (t.b - e.b) * r, this;
  }
  lerpHSL(e, t) {
    this.getHSL(Fi), e.getHSL(ta), Fi.s === 0 && (Fi.h = ta.h), ta.s === 0 && (ta.h = Fi.h);
    const r = Ol(Fi.h, ta.h, t), a = Ol(Fi.s, ta.s, t), s = Ol(Fi.l, ta.l, t);
    return this.setHSL(r, a, s), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, r = this.g, a = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * r + s[6] * a, this.g = s[1] * t + s[4] * r + s[7] * a, this.b = s[2] * t + s[5] * r + s[8] * a, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const ri = new We();
We.NAMES = _f;
class au {
  constructor(e, t = 1, r = 1e3) {
    this.isFog = !0, this.name = "", this.color = new We(e), this.near = t, this.far = r;
  }
  clone() {
    return new au(this.color, this.near, this.far);
  }
  toJSON() {
    return { type: "Fog", name: this.name, color: this.color.getHex(), near: this.near, far: this.far };
  }
}
class su {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new We(e), this.density = t;
  }
  clone() {
    return new su(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
}
class Ma {
  constructor(e = new $(1 / 0, 1 / 0, 1 / 0), t = new $(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, r = e.length; t < r; t += 3) this.expandByPoint(ki.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, r = e.count; t < r; t++) this.expandByPoint(ki.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, r = e.length; t < r; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const r = ki.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(r), this.max.copy(e).add(r), this;
  }
  setFromObject(e, t = !1) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const r = e.geometry;
    if (r !== void 0) {
      const s = r.getAttribute("position");
      if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0) for (let n = 0, o = s.count; n < o; n++) e.isMesh === !0 ? e.getVertexPosition(n, ki) : ki.fromBufferAttribute(s, n), ki.applyMatrix4(e.matrixWorld), this.expandByPoint(ki);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Hn.copy(e.boundingBox)) : (r.boundingBox === null && r.computeBoundingBox(), Hn.copy(r.boundingBox)), Hn.applyMatrix4(e.matrixWorld), this.union(Hn);
    }
    const a = e.children;
    for (let s = 0, n = a.length; s < n; s++) this.expandByObject(a[s], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return e.isEmpty() ? !1 : (this.clampPoint(e.center, ki), ki.distanceToSquared(e.center) <= e.radius * e.radius);
  }
  intersectsPlane(e) {
    let t, r;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, r = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, r = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, r += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, r += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, r += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, r += e.normal.z * this.min.z), t <= -e.constant && r >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty() || (this.getCenter(Vs), Gn.subVectors(this.max, Vs), La.subVectors(e.a, Vs), Na.subVectors(e.b, Vs), Ia.subVectors(e.c, Vs), !Gl(_v, La, Na, Ia, Gn))) return !1;
    Pr.subVectors(Na, La), Lr.subVectors(Ia, Na), ia.subVectors(La, Ia);
    let t = [0, -Pr.z, Pr.y, 0, -Lr.z, Lr.y, 0, -ia.z, ia.y, Pr.z, 0, -Pr.x, Lr.z, 0, -Lr.x, ia.z, 0, -ia.x, -Pr.y, Pr.x, 0, -Lr.y, Lr.x, 0, -ia.y, ia.x, 0];
    return Gl(t, La, Na, Ia, Gn) ? (Vn.crossVectors(Pr, Lr), t = [Vn.x, Vn.y, Vn.z], Gl(t, La, Na, Ia, Gn)) : !1;
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, ki).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(ki).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (hr[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), hr[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), hr[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), hr[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), hr[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), hr[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), hr[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), hr[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(hr), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const hr = [new $(), new $(), new $(), new $(), new $(), new $(), new $(), new $()], ki = new $(), Hn = new Ma(), La = new $(), Na = new $(), Ia = new $(), Pr = new $(), Lr = new $(), ia = new $(), Vs = new $(), Gn = new $(), Vn = new $(), ra = new $(), _v = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function Gl(i, e, t, r, a) {
  for (let s = 0, n = i.length - 3; s <= n; s += 3) {
    ra.fromArray(i, s);
    const o = a.x * Math.abs(ra.x) + a.y * Math.abs(ra.y) + a.z * Math.abs(ra.z), u = e.dot(ra), l = t.dot(ra), c = r.dot(ra);
    if (Math.max(-Math.max(u, l, c), Math.min(u, l, c)) > o) return !1;
  }
  return !0;
}
const yv = new Ma(), Ws = new $(), Vl = new $();
let ba = class {
  constructor(i = new $(), e = -1) {
    this.isSphere = !0, this.center = i, this.radius = e;
  }
  set(i, e) {
    return this.center.copy(i), this.radius = e, this;
  }
  setFromPoints(i, e) {
    const t = this.center;
    e !== void 0 ? t.copy(e) : yv.setFromPoints(i).getCenter(t);
    let r = 0;
    for (let a = 0, s = i.length; a < s; a++) r = Math.max(r, t.distanceToSquared(i[a]));
    return this.radius = Math.sqrt(r), this;
  }
  copy(i) {
    return this.center.copy(i.center), this.radius = i.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(i) {
    return this.radius >= 0 && i.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(i) {
    return i.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(i) {
    if (this.isEmpty() || i.isEmpty()) return !1;
    const e = this.radius + i.radius;
    return i.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(i) {
    return i.intersectsSphere(this);
  }
  intersectsPlane(i) {
    return Math.abs(i.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(i, e) {
    const t = this.center.distanceToSquared(i);
    return e.copy(i), t > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(i) {
    return this.isEmpty() ? (i.makeEmpty(), i) : (i.set(this.center, this.center), i.expandByScalar(this.radius), i);
  }
  applyMatrix4(i) {
    return this.center.applyMatrix4(i), this.radius = this.radius * i.getMaxScaleOnAxis(), this;
  }
  translate(i) {
    return this.center.add(i), this;
  }
  expandByPoint(i) {
    if (this.isEmpty()) return this.center.copy(i), this.radius = 0, this;
    Ws.subVectors(i, this.center);
    const e = Ws.lengthSq();
    if (e > this.radius * this.radius) {
      const t = Math.sqrt(e), r = (t - this.radius) * 0.5;
      this.center.addScaledVector(Ws, r / t), this.radius += r;
    }
    return this;
  }
  union(i) {
    return i.isEmpty() ? this : this.isEmpty() ? (this.copy(i), this) : (this.center.equals(i.center) === !0 ? this.radius = Math.max(this.radius, i.radius) : (Vl.subVectors(i.center, this.center).setLength(i.radius), this.expandByPoint(Ws.copy(i.center).add(Vl)), this.expandByPoint(Ws.copy(i.center).sub(Vl))), this);
  }
  equals(i) {
    return i.center.equals(this.center) && i.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(i) {
    return this.radius = i.radius, this.center.fromArray(i.center), this;
  }
};
const Wl = new $(), Sv = new $(), xv = new qe();
class Dr {
  constructor(e = new $(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, r, a) {
    return this.normal.set(e, t, r), this.constant = a, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, r) {
    const a = Wl.subVectors(r, t).cross(Sv.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(a, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, r = !0) {
    const a = e.delta(Wl), s = this.normal.dot(a);
    if (s === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const n = -(e.start.dot(this.normal) + this.constant) / s;
    return r === !0 && (n < 0 || n > 1) ? null : t.copy(e.start).addScaledVector(a, n);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), r = this.distanceToPoint(e.end);
    return t < 0 && r > 0 || r < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    const r = t || xv.getNormalMatrix(e), a = this.coplanarPoint(Wl).applyMatrix4(e), s = this.normal.applyMatrix3(r).normalize();
    return this.constant = -a.dot(s), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { normal: this.normal.toArray(), constant: this.constant };
  }
  fromJSON(e) {
    return this.normal.fromArray(e.normal), this.constant = e.constant, this;
  }
}
const aa = new ba(), Mv = new Ke(0.5, 0.5), Wn = new $();
class An {
  constructor(e = new Dr(), t = new Dr(), r = new Dr(), a = new Dr(), s = new Dr(), n = new Dr()) {
    this.planes = [e, t, r, a, s, n];
  }
  set(e, t, r, a, s, n) {
    const o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(r), o[3].copy(a), o[4].copy(s), o[5].copy(n), this;
  }
  copy(e) {
    const t = this.planes;
    for (let r = 0; r < 6; r++) t[r].copy(e.planes[r]);
    return this;
  }
  setFromProjectionMatrix(e, t = Hi, r = !1) {
    const a = this.planes, s = e.elements, n = s[0], o = s[1], u = s[2], l = s[3], c = s[4], h = s[5], p = s[6], m = s[7], g = s[8], v = s[9], d = s[10], f = s[11], y = s[12], E = s[13], S = s[14], T = s[15];
    if (a[0].setComponents(l - n, m - c, f - g, T - y).normalize(), a[1].setComponents(l + n, m + c, f + g, T + y).normalize(), a[2].setComponents(l + o, m + h, f + v, T + E).normalize(), a[3].setComponents(l - o, m - h, f - v, T - E).normalize(), r) a[4].setComponents(u, p, d, S).normalize(), a[5].setComponents(l - u, m - p, f - d, T - S).normalize();
    else if (a[4].setComponents(l - u, m - p, f - d, T - S).normalize(), t === Hi) a[5].setComponents(l + u, m + p, f + d, T + S).normalize();
    else if (t === Tn) a[5].setComponents(u, p, d, S).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), aa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(aa);
  }
  intersectsSprite(e) {
    aa.center.set(0, 0, 0);
    const t = Mv.distanceTo(e.center);
    return aa.radius = 0.7071067811865476 + t, aa.applyMatrix4(e.matrixWorld), this.intersectsSphere(aa);
  }
  intersectsSphere(e) {
    const t = this.planes, r = e.center, a = -e.radius;
    for (let s = 0; s < 6; s++) if (t[s].distanceToPoint(r) < a) return !1;
    return !0;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let r = 0; r < 6; r++) {
      const a = t[r];
      if (Wn.x = a.normal.x > 0 ? e.max.x : e.min.x, Wn.y = a.normal.y > 0 ? e.max.y : e.min.y, Wn.z = a.normal.z > 0 ? e.max.z : e.min.z, a.distanceToPoint(Wn) < 0) return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(e) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ad = new mt();
class nu {
  constructor() {
    this.coordinateSystem = Hi, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e) {
    const t = e.cameras, r = this._frustums;
    for (let a = 0; a < t.length; a++) {
      const s = t[a];
      ad.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse), r[a] === void 0 && (r[a] = new An()), r[a].setFromProjectionMatrix(ad, s.coordinateSystem, s.reversedDepth);
    }
    return this._count = t.length, this;
  }
  getFrustum(e) {
    return this._frustums[e];
  }
  intersectsObject(e) {
    const t = this._frustums;
    for (let r = 0; r < this._count; r++) if (t[r].intersectsObject(e)) return !0;
    return !1;
  }
  intersectsSprite(e) {
    const t = this._frustums;
    for (let r = 0; r < this._count; r++) if (t[r].intersectsSprite(e)) return !0;
    return !1;
  }
  intersectsSphere(e) {
    const t = this._frustums;
    for (let r = 0; r < this._count; r++) if (t[r].intersectsSphere(e)) return !0;
    return !1;
  }
  intersectsBox(e) {
    const t = this._frustums;
    for (let r = 0; r < this._count; r++) if (t[r].intersectsBox(e)) return !0;
    return !1;
  }
  containsPoint(e) {
    const t = this._frustums;
    for (let r = 0; r < this._count; r++) if (t[r].containsPoint(e)) return !0;
    return !1;
  }
  copy(e) {
    this.coordinateSystem = e.coordinateSystem;
    const t = this._frustums, r = e._frustums;
    for (let a = 0; a < e._count; a++) t[a] === void 0 && (t[a] = new An()), t[a].copy(r[a]);
    return this._count = e._count, this;
  }
  clone() {
    return new nu().copy(this);
  }
}
const yf = class {
  constructor(e = 0, t = 0, r = 0, a = 1) {
    this.x = e, this.y = t, this.z = r, this.w = a;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, r, a) {
    return this.x = e, this.y = t, this.z = r, this.w = a, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    const t = this.x, r = this.y, a = this.z, s = this.w, n = e.elements;
    return this.x = n[0] * t + n[4] * r + n[8] * a + n[12] * s, this.y = n[1] * t + n[5] * r + n[9] * a + n[13] * s, this.z = n[2] * t + n[6] * r + n[10] * a + n[14] * s, this.w = n[3] * t + n[7] * r + n[11] * a + n[15] * s, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    const t = rt(e.w, -1, 1);
    this.w = 2 * Math.acos(t);
    const r = Math.sqrt(1 - t * t);
    return r < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / r, this.y = e.y / r, this.z = e.z / r), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, r, a, s;
    const n = e.elements, o = n[0], u = n[4], l = n[8], c = n[1], h = n[5], p = n[9], m = n[2], g = n[6], v = n[10];
    if (Math.abs(u - c) < 0.01 && Math.abs(l - m) < 0.01 && Math.abs(p - g) < 0.01) {
      if (Math.abs(u + c) < 0.1 && Math.abs(l + m) < 0.1 && Math.abs(p + g) < 0.1 && Math.abs(o + h + v - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const f = (o + 1) / 2, y = (h + 1) / 2, E = (v + 1) / 2, S = (u + c) / 4, T = (l + m) / 4, b = (p + g) / 4;
      return f > y && f > E ? f < 0.01 ? (r = 0, a = 0.707106781, s = 0.707106781) : (r = Math.sqrt(f), a = S / r, s = T / r) : y > E ? y < 0.01 ? (r = 0.707106781, a = 0, s = 0.707106781) : (a = Math.sqrt(y), r = S / a, s = b / a) : E < 0.01 ? (r = 0.707106781, a = 0.707106781, s = 0) : (s = Math.sqrt(E), r = T / s, a = b / s), this.set(r, a, s, t), this;
    }
    let d = Math.sqrt((g - p) * (g - p) + (l - m) * (l - m) + (c - u) * (c - u));
    return Math.abs(d) < 1e-3 && (d = 1), this.x = (g - p) / d, this.y = (l - m) / d, this.z = (c - u) / d, this.w = Math.acos((o + h + v - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = rt(this.x, e.x, t.x), this.y = rt(this.y, e.y, t.y), this.z = rt(this.z, e.z, t.z), this.w = rt(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = rt(this.x, e, t), this.y = rt(this.y, e, t), this.z = rt(this.z, e, t), this.w = rt(this.w, e, t), this;
  }
  clampLength(e, t) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(rt(r, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, r) {
    return this.x = e.x + (t.x - e.x) * r, this.y = e.y + (t.y - e.y) * r, this.z = e.z + (t.z - e.z) * r, this.w = e.w + (t.w - e.w) * r, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
yf.prototype.isVector4 = !0;
let wt = yf;
function Sf() {
  let i = null, e = !1, t = null, r = null;
  function a(s, n) {
    r = i.requestAnimationFrame(a), t(s, n);
  }
  return { start: function() {
    e !== !0 && t !== null && i !== null && (r = i.requestAnimationFrame(a), e = !0);
  }, stop: function() {
    i !== null && i.cancelAnimationFrame(r), e = !1;
  }, setAnimationLoop: function(s) {
    t = s;
  }, setContext: function(s) {
    i = s;
  } };
}
function bv(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(u, l) {
    const c = u.array, h = u.usage, p = c.byteLength, m = i.createBuffer();
    i.bindBuffer(l, m), i.bufferData(l, c, h), u.onUploadCallback();
    let g;
    if (c instanceof Float32Array) g = i.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) g = i.HALF_FLOAT;
    else if (c instanceof Uint16Array) g = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) g = i.SHORT;
    else if (c instanceof Uint32Array) g = i.UNSIGNED_INT;
    else if (c instanceof Int32Array) g = i.INT;
    else if (c instanceof Int8Array) g = i.BYTE;
    else if (c instanceof Uint8Array) g = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) g = i.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: m, type: g, bytesPerElement: c.BYTES_PER_ELEMENT, version: u.version, size: p };
  }
  function r(u, l, c) {
    const h = l.array, p = l.updateRanges;
    if (i.bindBuffer(c, u), p.length === 0) i.bufferSubData(c, 0, h);
    else {
      p.sort(a);
      let m = 0;
      for (let g = 1; g < p.length; g++) {
        const v = p[m], d = p[g];
        d.start <= v.start + v.count + 1 ? v.count = Math.max(v.count, d.start + d.count - v.start) : (++m, p[m] = d);
      }
      p.length = m + 1;
      for (let g = 0, v = p.length; g < v; g++) {
        const d = p[g];
        i.bufferSubData(c, d.start * h.BYTES_PER_ELEMENT, h, d.start, d.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function a(u, l) {
    return u.start - l.start;
  }
  function s(u) {
    return u.isInterleavedBufferAttribute && (u = u.data), e.get(u);
  }
  function n(u) {
    u.isInterleavedBufferAttribute && (u = u.data);
    const l = e.get(u);
    l && (i.deleteBuffer(l.buffer), e.delete(u));
  }
  function o(u, l) {
    if (u.isInterleavedBufferAttribute && (u = u.data), u.isGLBufferAttribute) {
      const h = e.get(u);
      (!h || h.version < u.version) && e.set(u, { buffer: u.buffer, type: u.type, bytesPerElement: u.elementSize, version: u.version });
      return;
    }
    const c = e.get(u);
    if (c === void 0) e.set(u, t(u, l));
    else if (c.version < u.version) {
      if (c.size !== u.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      r(c.buffer, u, l), c.version = u.version;
    }
  }
  return { get: s, remove: n, update: o };
}
const ur = new $(), jl = new $(), jn = new $(), Xn = new $();
class ou {
  constructor(e = new $(), t = new $(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, ur)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const r = t.dot(this.direction);
    return r < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, r);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = ur.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (ur.copy(this.origin).addScaledVector(this.direction, t), ur.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, r, a) {
    jl.copy(e).add(t).multiplyScalar(0.5), jn.copy(t).sub(e).normalize(), Xn.copy(this.origin).sub(jl);
    const s = e.distanceTo(t) * 0.5, n = -this.direction.dot(jn), o = Xn.dot(this.direction), u = -Xn.dot(jn), l = Xn.lengthSq(), c = Math.abs(1 - n * n);
    let h, p, m, g;
    if (c > 0) if (h = n * u - o, p = n * o - u, g = s * c, h >= 0) if (p >= -g) if (p <= g) {
      const v = 1 / c;
      h *= v, p *= v, m = h * (h + n * p + 2 * o) + p * (n * h + p + 2 * u) + l;
    } else p = s, h = Math.max(0, -(n * p + o)), m = -h * h + p * (p + 2 * u) + l;
    else p = -s, h = Math.max(0, -(n * p + o)), m = -h * h + p * (p + 2 * u) + l;
    else p <= -g ? (h = Math.max(0, -(-n * s + o)), p = h > 0 ? -s : Math.min(Math.max(-s, -u), s), m = -h * h + p * (p + 2 * u) + l) : p <= g ? (h = 0, p = Math.min(Math.max(-s, -u), s), m = p * (p + 2 * u) + l) : (h = Math.max(0, -(n * s + o)), p = h > 0 ? s : Math.min(Math.max(-s, -u), s), m = -h * h + p * (p + 2 * u) + l);
    else p = n > 0 ? -s : s, h = Math.max(0, -(n * p + o)), m = -h * h + p * (p + 2 * u) + l;
    return r && r.copy(this.origin).addScaledVector(this.direction, h), a && a.copy(jl).addScaledVector(jn, p), m;
  }
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    ur.subVectors(e.center, this.origin);
    const r = ur.dot(this.direction), a = ur.dot(ur) - r * r, s = e.radius * e.radius;
    if (a > s) return null;
    const n = Math.sqrt(s - a), o = r - n, u = r + n;
    return u < 0 ? null : o < 0 ? this.at(u, t) : this.at(o, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const r = -(this.origin.dot(e.normal) + e.constant) / t;
    return r >= 0 ? r : null;
  }
  intersectPlane(e, t) {
    const r = this.distanceToPlane(e);
    return r === null ? null : this.at(r, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let r, a, s, n, o, u;
    const l = 1 / this.direction.x, c = 1 / this.direction.y, h = 1 / this.direction.z, p = this.origin;
    return l >= 0 ? (r = (e.min.x - p.x) * l, a = (e.max.x - p.x) * l) : (r = (e.max.x - p.x) * l, a = (e.min.x - p.x) * l), c >= 0 ? (s = (e.min.y - p.y) * c, n = (e.max.y - p.y) * c) : (s = (e.max.y - p.y) * c, n = (e.min.y - p.y) * c), r > n || s > a || ((s > r || isNaN(r)) && (r = s), (n < a || isNaN(a)) && (a = n), h >= 0 ? (o = (e.min.z - p.z) * h, u = (e.max.z - p.z) * h) : (o = (e.max.z - p.z) * h, u = (e.min.z - p.z) * h), r > u || o > a) || ((o > r || r !== r) && (r = o), (u < a || a !== a) && (a = u), a < 0) ? null : this.at(r >= 0 ? r : a, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, ur) !== null;
  }
  intersectTriangle(e, t, r, a, s) {
    const n = this.origin, o = this.direction, u = o.x, l = o.y, c = o.z, h = e.x - n.x, p = e.y - n.y, m = e.z - n.z, g = t.x - n.x, v = t.y - n.y, d = t.z - n.z, f = r.x - n.x, y = r.y - n.y, E = r.z - n.z, S = Math.abs(u), T = Math.abs(l), b = Math.abs(c);
    let _, w, U, I, G, j, F, V, P, B, O, R;
    if (S >= T && S >= b ? (U = u, j = h, P = g, R = f, u >= 0 ? (_ = l, w = c, I = p, G = m, F = v, V = d, B = y, O = E) : (_ = c, w = l, I = m, G = p, F = d, V = v, B = E, O = y)) : T >= b ? (U = l, j = p, P = v, R = y, l >= 0 ? (_ = c, w = u, I = m, G = h, F = d, V = g, B = E, O = f) : (_ = u, w = c, I = h, G = m, F = g, V = d, B = f, O = E)) : (U = c, j = m, P = d, R = E, c >= 0 ? (_ = u, w = l, I = h, G = p, F = g, V = v, B = f, O = y) : (_ = l, w = u, I = p, G = h, F = v, V = g, B = y, O = f)), U === 0) return null;
    const D = _ / U, W = w / U, re = 1 / U, ee = I - D * j, ie = G - W * j, Z = F - D * P, pe = V - W * P, Re = B - D * R, Pe = O - W * R, ue = Re * pe - Pe * Z, Ne = ee * Pe - ie * Re, Qe = Z * ie - pe * ee;
    if (a) {
      if (ue < 0 || Ne < 0 || Qe < 0) return null;
    } else if ((ue < 0 || Ne < 0 || Qe < 0) && (ue > 0 || Ne > 0 || Qe > 0)) return null;
    const ze = ue + Ne + Qe;
    if (ze === 0) return null;
    const Xe = re * (ue * j + Ne * P + Qe * R);
    return (ze > 0 ? Xe < 0 : Xe > 0) ? null : this.at(Xe / ze, s);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Bi = new $(), dr = new $(), Xl = new $(), pr = new $(), Da = new $(), Oa = new $(), sd = new $(), ql = new $(), Yl = new $(), $l = new $(), Zl = new wt(), Jl = new wt(), Kl = new wt();
class Br {
  constructor(e = new $(), t = new $(), r = new $()) {
    this.a = e, this.b = t, this.c = r;
  }
  static getNormal(e, t, r, a) {
    a.subVectors(r, t), Bi.subVectors(e, t), a.cross(Bi);
    const s = a.lengthSq();
    return s > 0 ? a.multiplyScalar(1 / Math.sqrt(s)) : a.set(0, 0, 0);
  }
  static getBarycoord(e, t, r, a, s) {
    Bi.subVectors(a, t), dr.subVectors(r, t), Xl.subVectors(e, t);
    const n = Bi.dot(Bi), o = Bi.dot(dr), u = Bi.dot(Xl), l = dr.dot(dr), c = dr.dot(Xl), h = n * l - o * o;
    if (h === 0) return s.set(0, 0, 0), null;
    const p = 1 / h, m = (l * u - o * c) * p, g = (n * c - o * u) * p;
    return s.set(1 - m - g, g, m);
  }
  static containsPoint(e, t, r, a) {
    return this.getBarycoord(e, t, r, a, pr) === null ? !1 : pr.x >= 0 && pr.y >= 0 && pr.x + pr.y <= 1;
  }
  static getInterpolation(e, t, r, a, s, n, o, u) {
    return this.getBarycoord(e, t, r, a, pr) === null ? (u.x = 0, u.y = 0, "z" in u && (u.z = 0), "w" in u && (u.w = 0), null) : (u.setScalar(0), u.addScaledVector(s, pr.x), u.addScaledVector(n, pr.y), u.addScaledVector(o, pr.z), u);
  }
  static getInterpolatedAttribute(e, t, r, a, s, n) {
    return Zl.setScalar(0), Jl.setScalar(0), Kl.setScalar(0), Zl.fromBufferAttribute(e, t), Jl.fromBufferAttribute(e, r), Kl.fromBufferAttribute(e, a), n.setScalar(0), n.addScaledVector(Zl, s.x), n.addScaledVector(Jl, s.y), n.addScaledVector(Kl, s.z), n;
  }
  static isFrontFacing(e, t, r, a) {
    return Bi.subVectors(r, t), dr.subVectors(e, t), Bi.cross(dr).dot(a) < 0;
  }
  set(e, t, r) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(r), this;
  }
  setFromPointsAndIndices(e, t, r, a) {
    return this.a.copy(e[t]), this.b.copy(e[r]), this.c.copy(e[a]), this;
  }
  setFromAttributeAndIndices(e, t, r, a) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, r), this.c.fromBufferAttribute(e, a), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return Bi.subVectors(this.c, this.b), dr.subVectors(this.a, this.b), Bi.cross(dr).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Br.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return Br.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, r, a, s) {
    return Br.getInterpolation(e, this.a, this.b, this.c, t, r, a, s);
  }
  containsPoint(e) {
    return Br.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Br.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const r = this.a, a = this.b, s = this.c;
    let n, o;
    Da.subVectors(a, r), Oa.subVectors(s, r), ql.subVectors(e, r);
    const u = Da.dot(ql), l = Oa.dot(ql);
    if (u <= 0 && l <= 0) return t.copy(r);
    Yl.subVectors(e, a);
    const c = Da.dot(Yl), h = Oa.dot(Yl);
    if (c >= 0 && h <= c) return t.copy(a);
    const p = u * h - c * l;
    if (p <= 0 && u >= 0 && c <= 0 && u - c > 0) return n = u / (u - c), t.copy(r).addScaledVector(Da, n);
    $l.subVectors(e, s);
    const m = Da.dot($l), g = Oa.dot($l);
    if (g >= 0 && m <= g) return t.copy(s);
    const v = m * l - u * g;
    if (v <= 0 && l >= 0 && g <= 0) return o = l / (l - g), t.copy(r).addScaledVector(Oa, o);
    const d = c * g - m * h;
    if (d <= 0 && h - c >= 0 && m - g >= 0) return sd.subVectors(s, a), o = (h - c) / (h - c + (m - g)), t.copy(a).addScaledVector(sd, o);
    const f = 1 / (d + v + p);
    return n = v * f, o = p * f, t.copy(r).addScaledVector(Da, n).addScaledVector(Oa, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
let wv = 0;
class Tr extends xa {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: wv++ }), this.uuid = Nn(), this.name = "", this.type = "Material", this.blending = vn, this.side = Xr, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Xp, this.blendDst = qp, this.blendEquation = os, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new We(0, 0, 0), this.blendAlpha = 0, this.depthFunc = bn, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Jg, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Il, this.stencilZFail = Il, this.stencilZPass = Il, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0) for (const t in e) {
      const r = e[t];
      if (r === void 0) {
        je(`Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      const a = this[t];
      if (a === void 0) {
        je(`Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      a && a.isColor ? a.set(r) : a && a.isVector2 && r && r.isVector2 || a && a.isEuler && r && r.isEuler || a && a.isVector3 && r && r.isVector3 ? a.copy(r) : this[t] = r;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const r = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    r.uuid = this.uuid, r.type = this.type, r.blending = this.blending, r.side = this.side, r.shadowSide = this.shadowSide, r.vertexColors = this.vertexColors, r.opacity = this.opacity, r.transparent = this.transparent, r.blendSrc = this.blendSrc, r.blendDst = this.blendDst, r.blendEquation = this.blendEquation, r.blendSrcAlpha = this.blendSrcAlpha, r.blendDstAlpha = this.blendDstAlpha, r.blendEquationAlpha = this.blendEquationAlpha, r.blendColor = this.blendColor.getHex(), r.blendAlpha = this.blendAlpha, r.depthFunc = this.depthFunc, r.depthTest = this.depthTest, r.depthWrite = this.depthWrite, r.colorWrite = this.colorWrite, r.clipIntersection = this.clipIntersection, r.clipShadows = this.clipShadows, r.stencilWriteMask = this.stencilWriteMask, r.stencilFunc = this.stencilFunc, r.stencilRef = this.stencilRef, r.stencilFuncMask = this.stencilFuncMask, r.stencilFail = this.stencilFail, r.stencilZFail = this.stencilZFail, r.stencilZPass = this.stencilZPass, r.stencilWrite = this.stencilWrite, r.polygonOffset = this.polygonOffset, r.polygonOffsetFactor = this.polygonOffsetFactor, r.polygonOffsetUnits = this.polygonOffsetUnits, r.dithering = this.dithering, r.alphaTest = this.alphaTest, r.alphaHash = this.alphaHash, r.alphaToCoverage = this.alphaToCoverage, r.premultipliedAlpha = this.premultipliedAlpha, r.forceSinglePass = this.forceSinglePass, r.allowOverride = this.allowOverride, r.visible = this.visible, r.toneMapped = this.toneMapped, r.name = this.name, this.color && this.color.isColor && (r.color = this.color.getHex()), this.roughness !== void 0 && (r.roughness = this.roughness), this.metalness !== void 0 && (r.metalness = this.metalness), this.sheen !== void 0 && (r.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (r.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (r.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (r.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (r.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (r.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (r.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (r.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (r.shininess = this.shininess), this.clearcoat !== void 0 && (r.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (r.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (r.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (r.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (r.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (r.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (r.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, r.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (r.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (r.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (r.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (r.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (r.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (r.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (r.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (r.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (r.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (r.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (r.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (r.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (r.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (r.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (r.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (r.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (r.lightMap = this.lightMap.toJSON(e).uuid, r.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (r.aoMap = this.aoMap.toJSON(e).uuid, r.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (r.bumpMap = this.bumpMap.toJSON(e).uuid, r.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (r.normalMap = this.normalMap.toJSON(e).uuid, r.normalMapType = this.normalMapType, r.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (r.displacementMap = this.displacementMap.toJSON(e).uuid, r.displacementScale = this.displacementScale, r.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (r.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (r.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (r.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (r.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (r.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (r.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (r.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (r.combine = this.combine)), this.envMapRotation !== void 0 && (r.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (r.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (r.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (r.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (r.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (r.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (r.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (r.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (r.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (r.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (r.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (r.size = this.size), this.sizeAttenuation !== void 0 && (r.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (r.clippingPlanes = this.clippingPlanes.map((s) => s.toJSON())), this.rotation !== void 0 && (r.rotation = this.rotation), this.depthPacking !== void 0 && (r.depthPacking = this.depthPacking), this.linewidth !== void 0 && (r.linewidth = this.linewidth), this.linecap !== void 0 && (r.linecap = this.linecap), this.linejoin !== void 0 && (r.linejoin = this.linejoin), this.dashSize !== void 0 && (r.dashSize = this.dashSize), this.gapSize !== void 0 && (r.gapSize = this.gapSize), this.scale !== void 0 && (r.scale = this.scale), this.wireframe !== void 0 && (r.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (r.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (r.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (r.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (r.flatShading = this.flatShading), this.fog !== void 0 && (r.fog = this.fog), Object.keys(this.userData).length > 0 && (r.userData = this.userData);
    function a(s) {
      const n = [];
      for (const o in s) {
        const u = s[o];
        delete u.metadata, n.push(u);
      }
      return n;
    }
    if (t) {
      const s = a(e.textures), n = a(e.images);
      s.length > 0 && (r.textures = s), n.length > 0 && (r.images = n);
    }
    return r;
  }
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new We().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance === null ? 1 / 0 : e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((r) => new Dr().fromJSON(r))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let r = e.normalScale;
      Array.isArray(r) === !1 && (r = [r, r]), this.normalScale = new Ke().fromArray(r);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Ke().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let r = null;
    if (t !== null) {
      const a = t.length;
      r = new Array(a);
      for (let s = 0; s !== a; ++s) r[s] = t[s].clone();
    }
    return this.clippingPlanes = r, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
class xf extends Tr {
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new We(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new nr(), this.combine = $h, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const Lt = new $(), qn = new Ke();
let Tv = 0;
class Wr extends xa {
  constructor(e, t, r = !1) {
    if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Tv++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = r, this.usage = rv, this.updateRanges = [], this.gpuType = Pi, this.version = 0, this._normalizationScale = e !== void 0 ? ru(e) : void 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
  }
  copyAt(e, t, r) {
    e *= this.itemSize, r *= t.itemSize;
    for (let a = 0, s = this.itemSize; a < s; a++) this.array[e + a] = t.array[r + a];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, r = this.count; t < r; t++) qn.fromBufferAttribute(this, t), qn.applyMatrix3(e), this.setXY(t, qn.x, qn.y);
    else if (this.itemSize === 3) for (let t = 0, r = this.count; t < r; t++) Lt.fromBufferAttribute(this, t), Lt.applyMatrix3(e), this.setXYZ(t, Lt.x, Lt.y, Lt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, r = this.count; t < r; t++) Lt.fromBufferAttribute(this, t), Lt.applyMatrix4(e), this.setXYZ(t, Lt.x, Lt.y, Lt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, r = this.count; t < r; t++) Lt.fromBufferAttribute(this, t), Lt.applyNormalMatrix(e), this.setXYZ(t, Lt.x, Lt.y, Lt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, r = this.count; t < r; t++) Lt.fromBufferAttribute(this, t), Lt.transformDirection(e), this.setXYZ(t, Lt.x, Lt.y, Lt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let r = this.array[e * this.itemSize + t];
    return this.normalized && (r = this._denormalize(r)), r;
  }
  setComponent(e, t, r) {
    return this.normalized && (r = this._normalize(r)), this.array[e * this.itemSize + t] = r, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setX(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setY(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setW(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, r) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = r, this;
  }
  setXYZ(e, t, r, a) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), r = this._normalize(r), a = this._normalize(a)), this.array[e + 0] = t, this.array[e + 1] = r, this.array[e + 2] = a, this;
  }
  setXYZW(e, t, r, a, s) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), r = this._normalize(r), a = this._normalize(a), s = this._normalize(s)), this.array[e + 0] = t, this.array[e + 1] = r, this.array[e + 2] = a, this.array[e + 3] = s, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  _denormalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.max(e / t, -1) : cv(e, this.array);
  }
  _normalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : hv(e, this.array);
  }
}
class Mf extends Wr {
  constructor(e, t, r) {
    super(new Uint16Array(e), t, r);
  }
}
class bf extends Wr {
  constructor(e, t, r) {
    super(new Uint32Array(e), t, r);
  }
}
class oi extends Wr {
  constructor(e, t, r) {
    super(new Float32Array(e), t, r);
  }
}
let Ev = 0;
const Ti = new mt(), Ql = new ci(), Ua = new $(), gi = new Ma(), js = new Ma(), qi = new $(), Yn = new $(), $n = new $();
class Di extends xa {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Ev++ }), this.uuid = Nn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = !1;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (av(e) ? bf : Mf)(e, 1) : this.index = e, this;
  }
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, r = 0) {
    this.groups.push({ start: e, count: t, materialIndex: r });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
    const r = this.attributes.normal;
    if (r !== void 0) {
      const s = new qe().getNormalMatrix(e);
      r.applyNormalMatrix(s), r.needsUpdate = !0;
    }
    const a = this.attributes.tangent;
    return a !== void 0 && (a.transformDirection(e), a.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  applyQuaternion(e) {
    return Ti.makeRotationFromQuaternion(e), this.applyMatrix4(Ti), this;
  }
  rotateX(e) {
    return Ti.makeRotationX(e), this.applyMatrix4(Ti), this;
  }
  rotateY(e) {
    return Ti.makeRotationY(e), this.applyMatrix4(Ti), this;
  }
  rotateZ(e) {
    return Ti.makeRotationZ(e), this.applyMatrix4(Ti), this;
  }
  translate(e, t, r) {
    return Ti.makeTranslation(e, t, r), this.applyMatrix4(Ti), this;
  }
  scale(e, t, r) {
    return Ti.makeScale(e, t, r), this.applyMatrix4(Ti), this;
  }
  lookAt(e) {
    return Ql.lookAt(e), Ql.updateMatrix(), this.applyMatrix4(Ql.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ua).negate(), this.translate(Ua.x, Ua.y, Ua.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const r = [];
      for (let a = 0, s = e.length; a < s; a++) {
        const n = e[a];
        r.push(n.x, n.y, n.z || 0);
      }
      this.setAttribute("position", new oi(r, 3));
    } else {
      const r = Math.min(e.length, t.count);
      for (let a = 0; a < r; a++) {
        const s = e[a];
        t.setXYZ(a, s.x, s.y, s.z || 0);
      }
      e.length > t.count && je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ma());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new $(-1 / 0, -1 / 0, -1 / 0), new $(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
        const s = t[r];
        gi.setFromBufferAttribute(s), this.morphTargetsRelative ? (Yn.addVectors(this.boundingBox.min, gi.min), $n.addVectors(this.boundingBox.max, gi.max), this.boundingBox.expandByPoint(Yn), this.boundingBox.expandByPoint($n)) : (this.boundingBox.expandByPoint(gi.min), this.boundingBox.expandByPoint(gi.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new ba());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new $(), 1 / 0);
      return;
    }
    if (e) {
      const r = this.boundingSphere.center;
      if (gi.setFromBufferAttribute(e), t) for (let s = 0, n = t.length; s < n; s++) {
        const o = t[s];
        js.setFromBufferAttribute(o), this.morphTargetsRelative ? (Yn.addVectors(gi.min, js.min), $n.addVectors(gi.max, js.max), gi.expandByPoint(Yn), gi.expandByPoint($n)) : (gi.expandByPoint(js.min), gi.expandByPoint(js.max));
      }
      gi.getCenter(r);
      let a = 0;
      for (let s = 0, n = e.count; s < n; s++) qi.fromBufferAttribute(e, s), a = Math.max(a, r.distanceToSquared(qi));
      if (t) for (let s = 0, n = t.length; s < n; s++) {
        const o = t[s], u = this.morphTargetsRelative;
        for (let l = 0, c = o.count; l < c; l++) qi.fromBufferAttribute(o, l), u && (Ua.fromBufferAttribute(e, l), qi.add(Ua)), a = Math.max(a, r.distanceToSquared(qi));
      }
      this.boundingSphere.radius = Math.sqrt(a), isNaN(this.boundingSphere.radius) && ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const r = t.position, a = t.normal, s = t.uv;
    let n = this.getAttribute("tangent");
    (n === void 0 || n.count !== r.count) && (n = new Wr(new Float32Array(4 * r.count), 4), this.setAttribute("tangent", n));
    const o = [], u = [], l = new Uint8Array(r.count);
    for (let U = 0; U < r.count; U++) o[U] = new $(), u[U] = new $();
    const c = new $(), h = new $(), p = new $(), m = new Ke(), g = new Ke(), v = new Ke(), d = new $(), f = new $();
    function y(U, I, G) {
      l[U] = l[I] = l[G] = 1, c.fromBufferAttribute(r, U), h.fromBufferAttribute(r, I), p.fromBufferAttribute(r, G), m.fromBufferAttribute(s, U), g.fromBufferAttribute(s, I), v.fromBufferAttribute(s, G), h.sub(c), p.sub(c), g.sub(m), v.sub(m);
      const j = 1 / (g.x * v.y - v.x * g.y);
      isFinite(j) && (d.copy(h).multiplyScalar(v.y).addScaledVector(p, -g.y).multiplyScalar(j), f.copy(p).multiplyScalar(g.x).addScaledVector(h, -v.x).multiplyScalar(j), o[U].add(d), o[I].add(d), o[G].add(d), u[U].add(f), u[I].add(f), u[G].add(f));
    }
    let E = this.groups;
    E.length === 0 && (E = [{ start: 0, count: e.count }]);
    for (let U = 0, I = E.length; U < I; ++U) {
      const G = E[U], j = G.start, F = G.count;
      for (let V = j, P = Math.min(e.count, j + F); V < P; V += 3) y(e.getX(V + 0), e.getX(V + 1), e.getX(V + 2));
    }
    const S = new $(), T = new $(), b = new $(), _ = new $();
    function w(U) {
      b.fromBufferAttribute(a, U), _.copy(b);
      const I = o[U];
      S.copy(I), S.sub(b.multiplyScalar(b.dot(I))).normalize(), S.lengthSq() === 0 && (Math.abs(_.x) < 0.9 ? S.set(1, 0, 0) : S.set(0, 1, 0), S.crossVectors(_, S).normalize()), T.crossVectors(_, I);
      const G = T.dot(u[U]) < 0 ? -1 : 1;
      n.setXYZW(U, S.x, S.y, S.z, G);
    }
    for (let U = 0, I = r.count; U < I; ++U) l[U] && w(U);
    this._transformed = !0;
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let r = this.getAttribute("normal");
      if (r === void 0 || r.count !== t.count) r = new Wr(new Float32Array(t.count * 3), 3), this.setAttribute("normal", r);
      else for (let p = 0, m = r.count; p < m; p++) r.setXYZ(p, 0, 0, 0);
      const a = new $(), s = new $(), n = new $(), o = new $(), u = new $(), l = new $(), c = new $(), h = new $();
      if (e) for (let p = 0, m = e.count; p < m; p += 3) {
        const g = e.getX(p + 0), v = e.getX(p + 1), d = e.getX(p + 2);
        a.fromBufferAttribute(t, g), s.fromBufferAttribute(t, v), n.fromBufferAttribute(t, d), c.subVectors(n, s), h.subVectors(a, s), c.cross(h), o.fromBufferAttribute(r, g), u.fromBufferAttribute(r, v), l.fromBufferAttribute(r, d), o.add(c), u.add(c), l.add(c), r.setXYZ(g, o.x, o.y, o.z), r.setXYZ(v, u.x, u.y, u.z), r.setXYZ(d, l.x, l.y, l.z);
      }
      else for (let p = 0, m = t.count; p < m; p += 3) a.fromBufferAttribute(t, p + 0), s.fromBufferAttribute(t, p + 1), n.fromBufferAttribute(t, p + 2), c.subVectors(n, s), h.subVectors(a, s), c.cross(h), r.setXYZ(p + 0, c.x, c.y, c.z), r.setXYZ(p + 1, c.x, c.y, c.z), r.setXYZ(p + 2, c.x, c.y, c.z);
      this.normalizeNormals(), r.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, r = e.count; t < r; t++) qi.fromBufferAttribute(e, t), qi.normalize(), e.setXYZ(t, qi.x, qi.y, qi.z);
  }
  toNonIndexed() {
    function e(o, u) {
      const l = o.array, c = o.itemSize, h = o.normalized, p = new l.constructor(u.length * c);
      let m = 0, g = 0;
      for (let v = 0, d = u.length; v < d; v++) {
        o.isInterleavedBufferAttribute ? m = u[v] * o.data.stride + o.offset : m = u[v] * c;
        for (let f = 0; f < c; f++) p[g++] = l[m++];
      }
      return new Wr(p, c, h);
    }
    if (this.index === null) return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new Di(), r = this.index.array, a = this.attributes;
    for (const o in a) {
      const u = a[o], l = e(u, r);
      t.setAttribute(o, l);
    }
    const s = this.morphAttributes;
    for (const o in s) {
      const u = [], l = s[o];
      for (let c = 0, h = l.length; c < h; c++) {
        const p = l[c], m = e(p, r);
        u.push(m);
      }
      t.morphAttributes[o] = u;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const n = this.groups;
    for (let o = 0, u = n.length; o < u; o++) {
      const l = n[o];
      t.addGroup(l.start, l.count, l.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
      const u = this.parameters;
      for (const l in u) u[l] !== void 0 && (e[l] = u[l]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    const r = this.attributes;
    for (const u in r) {
      const l = r[u];
      e.data.attributes[u] = l.toJSON(e.data);
    }
    const a = {};
    let s = !1;
    for (const u in this.morphAttributes) {
      const l = this.morphAttributes[u], c = [];
      for (let h = 0, p = l.length; h < p; h++) {
        const m = l[h];
        c.push(m.toJSON(e.data));
      }
      c.length > 0 && (a[u] = c, s = !0);
    }
    s && (e.data.morphAttributes = a, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const n = this.groups;
    n.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(n)));
    const o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = o.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const r = e.index;
    r !== null && this.setIndex(r.clone());
    const a = e.attributes;
    for (const l in a) {
      const c = a[l];
      this.setAttribute(l, c.clone(t));
    }
    const s = e.morphAttributes;
    for (const l in s) {
      const c = [], h = s[l];
      for (let p = 0, m = h.length; p < m; p++) c.push(h[p].clone(t));
      this.morphAttributes[l] = c;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const n = e.groups;
    for (let l = 0, c = n.length; l < c; l++) {
      const h = n[l];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    const o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const u = e.boundingSphere;
    return u !== null && (this.boundingSphere = u.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const nd = new mt(), sa = new ou(), Zn = new ba(), od = new $(), Jn = new $(), Kn = new $(), Qn = new $(), ld = new $(), cd = new $(), hd = new $(), eo = new Ke(), to = new Ke(), io = new Ke(), ec = new wt(), ro = new wt(), ud = new $(), ao = new $();
let Ii = class extends ci {
  constructor(i = new Di(), e = new xf()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = i, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(i, e) {
    return super.copy(i, e), i.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = i.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, i.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, i.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(i.material) ? i.material.slice() : i.material, this.geometry = i.geometry, this.count = i.count, this;
  }
  updateMorphTargets() {
    const i = this.geometry.morphAttributes, e = Object.keys(i);
    if (e.length > 0) {
      const t = i[e[0]];
      if (t !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = t.length; r < a; r++) {
          const s = t[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[s] = r;
        }
      }
    }
  }
  getVertexPosition(i, e) {
    return this.getVertexAttribute("position", i, e);
  }
  getVertexAttribute(i, e, t) {
    const r = this.geometry, a = r.attributes[i], s = r.morphAttributes[i], n = r.morphTargetsRelative;
    t.fromBufferAttribute(a, e);
    const o = this.morphTargetInfluences;
    if (s && o) {
      ro.setScalar(0);
      for (let u = 0, l = s.length; u < l; u++) {
        const c = o[u];
        c !== 0 && (ec.fromBufferAttribute(s[u], e), n ? ro.addScaledVector(ec, c) : ro.addScaledVector(ec.sub(t), c));
      }
      t.add(ro);
    }
    return t;
  }
  intersectsFrustum(i) {
    return i.intersectsObject(this);
  }
  raycast(i, e) {
    const t = this.geometry, r = this.material, a = this.matrixWorld;
    r !== void 0 && (t.boundingSphere === null && t.computeBoundingSphere(), Zn.copy(t.boundingSphere), Zn.applyMatrix4(a), sa.copy(i.ray).recast(i.near), !(Zn.containsPoint(sa.origin) === !1 && (sa.intersectSphere(Zn, od) === null || sa.origin.distanceToSquared(od) > (i.far - i.near) ** 2)) && (nd.copy(a).invert(), sa.copy(i.ray).applyMatrix4(nd), !(t.boundingBox !== null && sa.intersectsBox(t.boundingBox) === !1) && this._computeIntersections(i, e, sa)));
  }
  _computeIntersections(i, e, t) {
    let r;
    const a = this.geometry, s = this.material, n = a.index, o = a.attributes.position, u = a.attributes.uv, l = a.attributes.uv1, c = a.attributes.normal, h = a.groups, p = a.drawRange;
    if (n !== null) if (Array.isArray(s)) for (let m = 0, g = h.length; m < g; m++) {
      const v = h[m], d = s[v.materialIndex], f = Math.max(v.start, p.start), y = Math.min(n.count, Math.min(v.start + v.count, p.start + p.count));
      for (let E = f, S = y; E < S; E += 3) {
        const T = n.getX(E), b = n.getX(E + 1), _ = n.getX(E + 2);
        r = so(this, d, i, t, u, l, c, T, b, _), r && (r.faceIndex = Math.floor(E / 3), r.face.materialIndex = v.materialIndex, e.push(r));
      }
    }
    else {
      const m = Math.max(0, p.start), g = Math.min(n.count, p.start + p.count);
      for (let v = m, d = g; v < d; v += 3) {
        const f = n.getX(v), y = n.getX(v + 1), E = n.getX(v + 2);
        r = so(this, s, i, t, u, l, c, f, y, E), r && (r.faceIndex = Math.floor(v / 3), e.push(r));
      }
    }
    else if (o !== void 0) if (Array.isArray(s)) for (let m = 0, g = h.length; m < g; m++) {
      const v = h[m], d = s[v.materialIndex], f = Math.max(v.start, p.start), y = Math.min(o.count, Math.min(v.start + v.count, p.start + p.count));
      for (let E = f, S = y; E < S; E += 3) {
        const T = E, b = E + 1, _ = E + 2;
        r = so(this, d, i, t, u, l, c, T, b, _), r && (r.faceIndex = Math.floor(E / 3), r.face.materialIndex = v.materialIndex, e.push(r));
      }
    }
    else {
      const m = Math.max(0, p.start), g = Math.min(o.count, p.start + p.count);
      for (let v = m, d = g; v < d; v += 3) {
        const f = v, y = v + 1, E = v + 2;
        r = so(this, s, i, t, u, l, c, f, y, E), r && (r.faceIndex = Math.floor(v / 3), e.push(r));
      }
    }
  }
};
function Av(i, e, t, r, a, s, n, o) {
  let u;
  if (e.side === pi ? u = r.intersectTriangle(n, s, a, !0, o) : u = r.intersectTriangle(a, s, n, e.side === Xr, o), u === null) return null;
  ao.copy(o), ao.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(ao);
  return l < t.near || l > t.far ? null : { distance: l, point: ao.clone(), object: i };
}
function so(i, e, t, r, a, s, n, o, u, l) {
  i.getVertexAttribute("position", o, Jn), i.getVertexAttribute("position", u, Kn), i.getVertexAttribute("position", l, Qn);
  const c = Av(i, e, t, r, Jn, Kn, Qn, ud);
  if (c) {
    const h = new $();
    Br.getBarycoord(ud, Jn, Kn, Qn, h), a && (i.getVertexAttribute("uv", o, eo), i.getVertexAttribute("uv", u, to), i.getVertexAttribute("uv", l, io), c.uv = new Ke().addScaledVector(eo, h.x).addScaledVector(to, h.y).addScaledVector(io, h.z)), s && (i.getVertexAttribute("uv1", o, eo), i.getVertexAttribute("uv1", u, to), i.getVertexAttribute("uv1", l, io), c.uv1 = new Ke().addScaledVector(eo, h.x).addScaledVector(to, h.y).addScaledVector(io, h.z)), n && (i.getVertexAttribute("normal", o, ld), i.getVertexAttribute("normal", u, cd), i.getVertexAttribute("normal", l, hd), c.normal = new $().addScaledVector(ld, h.x).addScaledVector(cd, h.y).addScaledVector(hd, h.z), c.normal.dot(r.direction) > 0 && c.normal.multiplyScalar(-1));
    const p = { a: o, b: u, c: l, normal: new $(), materialIndex: 0 };
    Br.getNormal(Jn, Kn, Qn, p.normal), c.face = p, c.barycoord = h;
  }
  return c;
}
class wa extends Di {
  constructor(e = 1, t = 1, r = 1, a = 1, s = 1, n = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: r, widthSegments: a, heightSegments: s, depthSegments: n };
    const o = this;
    a = Math.floor(a), s = Math.floor(s), n = Math.floor(n);
    const u = [], l = [], c = [], h = [];
    let p = 0, m = 0;
    g("z", "y", "x", -1, -1, r, t, e, n, s, 0), g("z", "y", "x", 1, -1, r, t, -e, n, s, 1), g("x", "z", "y", 1, 1, e, r, t, a, n, 2), g("x", "z", "y", 1, -1, e, r, -t, a, n, 3), g("x", "y", "z", 1, -1, e, t, r, a, s, 4), g("x", "y", "z", -1, -1, e, t, -r, a, s, 5), this.setIndex(u), this.setAttribute("position", new oi(l, 3)), this.setAttribute("normal", new oi(c, 3)), this.setAttribute("uv", new oi(h, 2));
    function g(v, d, f, y, E, S, T, b, _, w, U) {
      const I = S / _, G = T / w, j = S / 2, F = T / 2, V = b / 2, P = _ + 1, B = w + 1;
      let O = 0, R = 0;
      const D = new $();
      for (let W = 0; W < B; W++) {
        const re = W * G - F;
        for (let ee = 0; ee < P; ee++) {
          const ie = ee * I - j;
          D[v] = ie * y, D[d] = re * E, D[f] = V, l.push(D.x, D.y, D.z), D[v] = 0, D[d] = 0, D[f] = b > 0 ? 1 : -1, c.push(D.x, D.y, D.z), h.push(ee / _), h.push(1 - W / w), O += 1;
        }
      }
      for (let W = 0; W < w; W++) for (let re = 0; re < _; re++) {
        const ee = p + re + P * W, ie = p + re + P * (W + 1), Z = p + (re + 1) + P * (W + 1), pe = p + (re + 1) + P * W;
        u.push(ee, ie, pe), u.push(ie, Z, pe), R += 6;
      }
      o.addGroup(m, R, U), m += R, p += O;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new wa(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
const Fa = -90, ka = 1;
class lu extends ci {
  constructor(e, t, r) {
    super(), this.type = "CubeCamera", this.renderTarget = r, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const a = new ai(Fa, ka, e, t);
    a.layers = this.layers, this.add(a);
    const s = new ai(Fa, ka, e, t);
    s.layers = this.layers, this.add(s);
    const n = new ai(Fa, ka, e, t);
    n.layers = this.layers, this.add(n);
    const o = new ai(Fa, ka, e, t);
    o.layers = this.layers, this.add(o);
    const u = new ai(Fa, ka, e, t);
    u.layers = this.layers, this.add(u);
    const l = new ai(Fa, ka, e, t);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [r, a, s, n, o, u] = t;
    for (const l of t) this.remove(l);
    if (e === Hi) r.up.set(0, 1, 0), r.lookAt(1, 0, 0), a.up.set(0, 1, 0), a.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), n.up.set(0, 0, 1), n.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), u.up.set(0, 1, 0), u.lookAt(0, 0, -1);
    else if (e === Tn) r.up.set(0, -1, 0), r.lookAt(-1, 0, 0), a.up.set(0, -1, 0), a.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), n.up.set(0, 0, -1), n.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), u.up.set(0, -1, 0), u.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const l of t) this.add(l), l.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: r, activeMipmapLevel: a } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, n, o, u, l, c] = this.children, h = e.getRenderTarget(), p = e.getActiveCubeFace(), m = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = !1;
    const v = r.texture.mipmapsAutoUpdate;
    r.texture.mipmapsAutoUpdate = !1;
    let d = !1;
    e.isWebGLRenderer === !0 ? d = e.state.buffers.depth.getReversed() : d = e.reversedDepthBuffer, e.setRenderTarget(r, 0, a), d && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(r, 1, a), d && e.autoClear === !1 && e.clearDepth(), e.render(t, n), e.setRenderTarget(r, 2, a), d && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(r, 3, a), d && e.autoClear === !1 && e.clearDepth(), e.render(t, u), e.setRenderTarget(r, 4, a), d && e.autoClear === !1 && e.clearDepth(), e.render(t, l), r.texture.mipmapsAutoUpdate = v, e.setRenderTarget(r, 5, a), d && e.autoClear === !1 && e.clearDepth(), e.render(t, c), e.setRenderTarget(h, p, m), e.xr.enabled = g, r.texture.needsPMREMUpdate = !0;
  }
}
function xs(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const r in i[t]) {
      const a = i[t][r];
      if (dd(a)) a.isRenderTargetTexture ? (je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][r] = null) : e[t][r] = a.clone();
      else if (Array.isArray(a)) if (dd(a[0])) {
        const s = [];
        for (let n = 0, o = a.length; n < o; n++) s[n] = a[n].clone();
        e[t][r] = s;
      } else e[t][r] = a.slice();
      else e[t][r] = a;
    }
  }
  return e;
}
function ui(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const r = xs(i[t]);
    for (const a in r) e[a] = r[a];
  }
  return e;
}
function dd(i) {
  return i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion);
}
function Rv(i) {
  const e = [];
  for (let t = 0; t < i.length; t++) e.push(i[t].clone());
  return e;
}
function wf(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : at.workingColorSpace;
}
const Tf = { clone: xs, merge: ui }, Cv = `
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`, Pv = `
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;
class Yr extends Tr {
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Cv, this.fragmentShader = Pv, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = { clipCullDistance: !1, multiDraw: !1 }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = xs(e.uniforms), this.uniformsGroups = Rv(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.linewidth = e.linewidth, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const a in this.uniforms) {
      const s = this.uniforms[a].value;
      s && s.isTexture ? t.uniforms[a] = { type: "t", value: s.toJSON(e).uuid } : s && s.isColor ? t.uniforms[a] = { type: "c", value: s.getHex() } : s && s.isVector2 ? t.uniforms[a] = { type: "v2", value: s.toArray() } : s && s.isVector3 ? t.uniforms[a] = { type: "v3", value: s.toArray() } : s && s.isVector4 ? t.uniforms[a] = { type: "v4", value: s.toArray() } : s && s.isMatrix3 ? t.uniforms[a] = { type: "m3", value: s.toArray() } : s && s.isMatrix4 ? t.uniforms[a] = { type: "m4", value: s.toArray() } : t.uniforms[a] = { value: s };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const r = {};
    for (const a in this.extensions) this.extensions[a] === !0 && (r[a] = !0);
    return Object.keys(r).length > 0 && (t.extensions = r), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0) for (const r in e.uniforms) {
      const a = e.uniforms[r];
      switch (this.uniforms[r] = {}, a.type) {
        case "t":
          this.uniforms[r].value = t[a.value] || null;
          break;
        case "c":
          this.uniforms[r].value = new We().setHex(a.value);
          break;
        case "v2":
          this.uniforms[r].value = new Ke().fromArray(a.value);
          break;
        case "v3":
          this.uniforms[r].value = new $().fromArray(a.value);
          break;
        case "v4":
          this.uniforms[r].value = new wt().fromArray(a.value);
          break;
        case "m3":
          this.uniforms[r].value = new qe().fromArray(a.value);
          break;
        case "m4":
          this.uniforms[r].value = new mt().fromArray(a.value);
          break;
        default:
          this.uniforms[r].value = a.value;
      }
    }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (const r in e.extensions) this.extensions[r] = e.extensions[r];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
}
const Lv = `
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`, Nv = `
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (ατ)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids ατ == 0. Could also do ατ =1-ατ
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`, Iv = `
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`, Dv = `
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`, Ov = `
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`, Uv = `
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`, Fv = `
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );

	#endif

#endif
`, kv = `
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`, Bv = `
#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif

	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );

	}

#endif

#ifdef USE_BATCHING_COLOR

	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );

	}

#endif
`, zv = `
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`, Hv = `
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`, Gv = `
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`, Vv = `

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`, Wv = `

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/publication/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`, jv = `
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`, Xv = `
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE

		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			}
			#pragma unroll_loop_end

			clipOpacity *= 1.0 - unionClipOpacity;

		#endif

		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

			}
			#pragma unroll_loop_end

			if ( clipped ) discard;

		#endif

	#endif

#endif
`, qv = `
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`, Yv = `
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`, $v = `
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`, Zv = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`, Jv = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`, Kv = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`, Qv = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	vColor = vec4( 1.0 );

#endif

#ifdef USE_COLOR_ALPHA

	vColor *= color;

#elif defined( USE_COLOR )

	vColor.rgb *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.rgb *= instanceColor.rgb;

#endif

#ifdef USE_BATCHING_COLOR

	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );

#endif
`, e0 = `
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`, t0 = `

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

#endif
`, i0 = `
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`, r0 = `
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`, a0 = `
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`, s0 = `
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`, n0 = `
gl_FragColor = linearToOutputTexel( gl_FragColor );
`, o0 = `

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`, l0 = `
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );

		#ifdef ENVMAP_BLENDING_MULTIPLY

			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

		#elif defined( ENVMAP_BLENDING_MIX )

			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

		#elif defined( ENVMAP_BLENDING_ADD )

			outgoingLight += envColor.xyz * specularStrength * reflectivity;

		#endif

	#endif

#endif
`, c0 = `
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`, h0 = `
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`, u0 = `
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`, d0 = `
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`, p0 = `
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`, f0 = `
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`, m0 = `
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`, g0 = `
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`, v0 = `

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( textureLod( gradientMap, coord, 0.0 ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`, _0 = `
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`, y0 = `
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`, S0 = `
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`, x0 = `
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_SUN_LIGHTS > 0

	struct SunLight {
		vec3 direction;
		vec3 color;
	};

	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];

	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {

		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;

	}

#endif


#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {

		// GGX prefiltering of a sharp sky/ground horizon: Student-t marginal at low roughness, cosine irradiance at roughness = 1
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );

		// Box filtered over the pixel footprint, so the horizon doesn't alias on smooth surfaces
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );

		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;

	}

#endif

// Physical materials reflect ambient and hemisphere lights as a distant environment, looked up like getIBLRadiance()
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {

	// A uniform environment reflects its irradiance / PI at any roughness
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;

	#if ( NUM_HEMI_LIGHTS > 0 )

		// Mixing the lookup with the normal is more accurate for rough objects, see getIBLRadiance()
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );

		}
		#pragma unroll_loop_end

	#endif

	return radiance;

}

#include <lightprobes_pars_fragment>
`, M0 = `
#ifdef USE_ANISOTROPY

	// https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );

		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

	}

#endif

#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_PMREM

			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_PMREM

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );

			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );

			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_RETROREFLECTION

		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

			#ifdef ENVMAP_TYPE_PMREM

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );

				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );

				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );

				return envMapColor.rgb * envMapIntensity;

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_PMREM

				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

		#ifdef USE_RETROREFLECTION

			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

				#ifdef ENVMAP_TYPE_PMREM

					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );

				#else

					return vec3( 0.0 );

				#endif

			}

		#endif

	#endif

#endif
`, b0 = `
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`, w0 = `
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`, T0 = `
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`, E0 = `
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`, A0 = `
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef USE_DIFFUSE_ROUGHNESS

	float diffuseRoughnessFactor = diffuseRoughness;

	#ifdef USE_DIFFUSE_ROUGHNESSMAP

		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;

	#endif

	material.diffuseRoughness = saturate( diffuseRoughnessFactor );

#endif

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_DISPERSION

	material.dispersion = dispersion;

#endif

#ifdef USE_RETROREFLECTION

	material.retroreflectivity = retroreflectivity;

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`, R0 = `

uniform sampler2D dfgLUT;

struct PhysicalMaterial {

	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;

	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;

	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif

	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

#ifdef USE_DIFFUSE_ROUGHNESS

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
	const float EON_EPSILON = 1e-7;

	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {

		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );

		return A * ( 1.0 + roughness * gOverPi );

	}

	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {

		vec3 rho = saturate( diffuseColor );

		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;

		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );

		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );

		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );

		return singleScatter + multiScatter;

	}

	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {

		vec3 rho = saturate( diffuseColor );

		if ( roughness <= EON_EPSILON ) return rho;

		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );

		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );

	}

#endif

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney’s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float alphaT = max( material.alphaT, alpha );

		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );

	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;

	float DG = exp( a * dotNV + b );

	return saturate( DG );

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Agüera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

		#ifdef USE_CLEARCOAT

			vec3 Ncc = geometryClearcoatNormal;

			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );

			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );

			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);

			// LTC Fresnel Approximation for clearcoat
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;

			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );

		#endif

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif

	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	#ifdef USE_RETROREFLECTION

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );

	#ifdef USE_RETROREFLECTION

		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );

		F = mix( F, retroF, saturate( material.retroreflectivity ) );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );

	#else

		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );

	#endif

	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );

	#else

		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );

	#endif

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		diffuse *= sheenEnergyComp;

	#endif

	reflectedLight.indirectDiffuse += diffuse;

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	// Compute multiscattering separately for dielectric and metallic, then mix

	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );

	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );

	#endif

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// The multiple scattering lobe has the shape of the single scattering lobe, so it scales the radiance, see
	// Turquin, "Practical multiple scattering compensation for microfacet models"
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		indirectSpecular *= sheenEnergyComp;

	#endif

	reflectedLight.indirectSpecular += indirectSpecular;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}

// Jimenez et al. 2016, "Practical Realtime Strategies for Accurate Indirect Occlusion"
// Light surfaces bounce light back into their crevices, so they darken less
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {

	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;

	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );

}
`, C0 = `
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );

		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );

	#endif

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )

	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {

		sunLight = sunLights[ i ];

		getSunLightInfo( sunLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_LIGHT_PROBE_GRIDS > 0

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );

		// Sample the last grid whose cells contain the fragment.

		int probeGrid = - 1;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;

		}
		#pragma unroll_loop_end

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	// Same lookups as the environment map in lights_fragment_maps
	#ifdef USE_ANISOTROPY

		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		vec3 radianceNormal = geometryNormal;

	#endif

	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );

	#ifdef USE_RETROREFLECTION

		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );

	#endif

	vec3 clearcoatRadiance = vec3( 0.0 );

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`, P0 = `
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )

		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )

			irradiance += getIBLIrradiance( geometryNormal );

		#endif

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_RETROREFLECTION

		#ifdef USE_ANISOTROPY

			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

		#else

			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );

		#endif

		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );

	#endif

	radiance += iblRadiance;

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`, L0 = `
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`, N0 = `
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;

	// An axis with a single probe isn't offset along the normal, since that offset would span the whole grid.

	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;

	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;

	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );

	return max( result, vec3( 0.0 ) );

}

#endif
`, I0 = `
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`, D0 = `
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`, O0 = `
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`, U0 = `
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`, F0 = `
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`, k0 = `
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`, B0 = `
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`, z0 = `
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`, H0 = `
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`, G0 = `
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`, V0 = `
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`, W0 = `
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

	#if defined( USE_COLOR_ALPHA )

		vColor *= morphTargetBaseInfluence;

	#elif defined( USE_COLOR )

		vColor.rgb *= morphTargetBaseInfluence;

	#endif

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`, j0 = `
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`, X0 = `
#ifdef USE_MORPHTARGETS

	#ifndef USE_INSTANCING_MORPH

		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif

	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );

	}

#endif
`, q0 = `
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`, Y0 = `
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#ifdef DOUBLE_SIDED

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#ifdef DOUBLE_SIDED

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`, $0 = `

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;

	#if defined( USE_PACKED_NORMALMAP )

		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );

	#endif

	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`, Z0 = `
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`, J0 = `
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`, K0 = `
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`, Q0 = `
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`, e_ = `
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`, t_ = `
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`, i_ = `

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`, r_ = `

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`, a_ = `
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`, s_ = `
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}

vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}

vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}

float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}

float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}

vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`, n_ = `
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`, o_ = `
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`, l_ = `
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`, c_ = `
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`, h_ = `
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`, u_ = `
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`, d_ = `
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

		#define SUN_LIGHT_CASCADES 2

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];

		#else

			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];

		#endif

		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;

		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];

		#else

			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];

		#endif

		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		#else

			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		#endif

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];

		#elif defined( SHADOWMAP_TYPE_BASIC )

			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];

		#endif

		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	#if defined( SHADOWMAP_TYPE_PCF )

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {

			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;

		}

	#endif

	#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;

				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#elif defined( SHADOWMAP_TYPE_VSM )

		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;

				float mean = distribution.x;
				float variance = distribution.y * distribution.y;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					float hard_shadow = step( mean, shadowCoord.z );

				#else

					float hard_shadow = step( shadowCoord.z, mean );

				#endif
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					shadow = step( depth, shadowCoord.z );

				#else

					shadow = step( shadowCoord.z, depth );

				#endif

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#endif

	#if NUM_SUN_LIGHT_SHADOWS > 0

		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {

			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;

			float shadow = 1.0;

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];

				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {

					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);

					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );

				}

			}

			return shadow;

		}

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	#if defined( SHADOWMAP_TYPE_PCF )

	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;

			shadow = 0.0;

			for ( int i = 0; i < 5; i ++ ) {

				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );

				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );

				shadow += texture( shadowMap, vec4( direction, dp ) );

			}

			shadow *= 0.2;

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#elif defined( SHADOWMAP_TYPE_BASIC )

	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
			vec3 bd3D = normalize( lightToPosition );

			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				depth = 1.0 - depth;

			#endif

			shadow = step( dp, depth );

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#endif

	#endif

#endif
`, p_ = `

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`, f_ = `

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

	#endif

	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_SUN_LIGHT_SHADOWS > 0

		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`, m_ = `
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

	SunLightShadow sunLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {

		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`, g_ = `
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`, v_ = `
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`, __ = `
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`, y_ = `
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`, S_ = `
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`, x_ = `
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`, M_ = `
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`, b_ = `
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r, min( color.g, color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r, max( color.g, color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color, vec3( newPeak ), g );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`, w_ = `
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`, T_ = `
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec4 transmittedLight;
		vec3 transmittance;

		#ifdef USE_DISPERSION

			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );

			for ( int i = 0; i < 3; i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`, E_ = `
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	varying vec2 vDiffuseRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`, A_ = `
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`, R_ = `
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`, C_ = `
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`, P_ = `
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`, L_ = `
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`, N_ = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`, I_ = `

uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <envmap_common_pars_fragment>

#ifndef ENVMAP_TYPE_PMREM

// Samples beyond the edges of a face continue in its plane.
vec3 cubeDirection( int axis, float side, vec2 uv ) {

	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;

}

vec4 sampleBlurred( vec3 direction ) {

	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;

	// Fold the cubic weights into two bilinear samples per axis.
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);

}

#endif

void main() {

	#ifdef ENVMAP_TYPE_PMREM

		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );

	#else

		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;

		if ( backgroundBlurriness > 0.0 ) {

			texColor = sampleBlurred( direction );

		} else {

			texColor = textureCube( envMap, direction );

		}

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`, D_ = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`, O_ = `
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`, U_ = `
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`, F_ = `
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`, k_ = `
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`, B_ = `
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`, z_ = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`, H_ = `
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`, G_ = `
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`, V_ = `
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`, W_ = `
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`, j_ = `
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`, X_ = `
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, q_ = `
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`, Y_ = `
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`, $_ = `
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`, Z_ = `
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`, J_ = `
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`, K_ = `
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, Q_ = `
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`, ey = `
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`, ty = `
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;

	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif

#ifdef USE_DISPERSION
	uniform float dispersion;
#endif

#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`, iy = `
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, ry = `
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`, ay = `
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`, sy = `
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`, ny = `
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, oy = `
uniform vec3 color;
uniform float opacity;

#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`, ly = `
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`, cy = `
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`, Ze = { alphahash_fragment: Lv, alphahash_pars_fragment: Nv, alphamap_fragment: Iv, alphamap_pars_fragment: Dv, alphatest_fragment: Ov, alphatest_pars_fragment: Uv, aomap_fragment: Fv, aomap_pars_fragment: kv, batching_pars_vertex: Bv, batching_vertex: zv, begin_vertex: Hv, beginnormal_vertex: Gv, bsdfs: Vv, iridescence_fragment: Wv, bumpmap_pars_fragment: jv, clipping_planes_fragment: Xv, clipping_planes_pars_fragment: qv, clipping_planes_pars_vertex: Yv, clipping_planes_vertex: $v, color_fragment: Zv, color_pars_fragment: Jv, color_pars_vertex: Kv, color_vertex: Qv, common: e0, defaultnormal_vertex: t0, displacementmap_pars_vertex: i0, displacementmap_vertex: r0, emissivemap_fragment: a0, emissivemap_pars_fragment: s0, colorspace_fragment: n0, colorspace_pars_fragment: o0, envmap_fragment: l0, envmap_common_pars_fragment: c0, envmap_pars_fragment: h0, envmap_pars_vertex: u0, envmap_physical_pars_fragment: M0, envmap_vertex: d0, fog_vertex: p0, fog_pars_vertex: f0, fog_fragment: m0, fog_pars_fragment: g0, gradientmap_pars_fragment: v0, lightmap_pars_fragment: _0, lights_lambert_fragment: y0, lights_lambert_pars_fragment: S0, lights_pars_begin: x0, lights_toon_fragment: b0, lights_toon_pars_fragment: w0, lights_phong_fragment: T0, lights_phong_pars_fragment: E0, lights_physical_fragment: A0, lights_physical_pars_fragment: R0, lights_fragment_begin: C0, lights_fragment_maps: P0, lights_fragment_end: L0, lightprobes_pars_fragment: N0, logdepthbuf_fragment: I0, logdepthbuf_pars_fragment: D0, logdepthbuf_pars_vertex: O0, logdepthbuf_vertex: U0, map_fragment: F0, map_pars_fragment: k0, map_particle_fragment: B0, map_particle_pars_fragment: z0, metalnessmap_fragment: H0, metalnessmap_pars_fragment: G0, morphinstance_vertex: V0, morphcolor_vertex: W0, morphnormal_vertex: j0, morphtarget_pars_vertex: X0, morphtarget_vertex: q0, normal_fragment_begin: Y0, normal_fragment_maps: $0, normal_pars_fragment: Z0, normal_pars_vertex: J0, normal_vertex: K0, normalmap_pars_fragment: Q0, clearcoat_normal_fragment_begin: e_, clearcoat_normal_fragment_maps: t_, clearcoat_pars_fragment: i_, iridescence_pars_fragment: r_, opaque_fragment: a_, packing: s_, premultiplied_alpha_fragment: n_, project_vertex: o_, dithering_fragment: l_, dithering_pars_fragment: c_, roughnessmap_fragment: h_, roughnessmap_pars_fragment: u_, shadowmap_pars_fragment: d_, shadowmap_pars_vertex: p_, shadowmap_vertex: f_, shadowmask_pars_fragment: m_, skinbase_vertex: g_, skinning_pars_vertex: v_, skinning_vertex: __, skinnormal_vertex: y_, specularmap_fragment: S_, specularmap_pars_fragment: x_, tonemapping_fragment: M_, tonemapping_pars_fragment: b_, transmission_fragment: w_, transmission_pars_fragment: T_, uv_pars_fragment: E_, uv_pars_vertex: A_, uv_vertex: R_, worldpos_vertex: C_, background_vert: P_, background_frag: L_, backgroundCube_vert: N_, backgroundCube_frag: I_, cube_vert: D_, cube_frag: O_, depth_vert: U_, depth_frag: F_, distance_vert: k_, distance_frag: B_, equirect_vert: z_, equirect_frag: H_, linedashed_vert: G_, linedashed_frag: V_, meshbasic_vert: W_, meshbasic_frag: j_, meshlambert_vert: X_, meshlambert_frag: q_, meshmatcap_vert: Y_, meshmatcap_frag: $_, meshnormal_vert: Z_, meshnormal_frag: J_, meshphong_vert: K_, meshphong_frag: Q_, meshphysical_vert: ey, meshphysical_frag: ty, meshtoon_vert: iy, meshtoon_frag: ry, points_vert: ay, points_frag: sy, shadow_vert: ny, shadow_frag: oy, sprite_vert: ly, sprite_frag: cy };
let Ba;
class hy {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let r;
    if (e instanceof HTMLCanvasElement) r = e;
    else {
      Ba === void 0 && (Ba = En("canvas")), Ba.width = e.width, Ba.height = e.height;
      const a = Ba.getContext("2d");
      e instanceof ImageData ? a.putImageData(e, 0, 0) : a.drawImage(e, 0, 0, e.width, e.height), r = Ba;
    }
    return r.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = En("canvas");
      t.width = e.width, t.height = e.height;
      const r = t.getContext("2d");
      r.drawImage(e, 0, 0, e.width, e.height);
      const a = r.getImageData(0, 0, e.width, e.height), s = a.data;
      for (let n = 0; n < s.length; n++) s[n] = br(s[n] / 255) * 255;
      return r.putImageData(a, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let r = 0; r < t.length; r++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[r] = Math.floor(br(t[r] / 255) * 255) : t[r] = br(t[r]);
      return { data: t, width: e.width, height: e.height };
    } else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let uy = 0;
class cu {
  constructor(e = null) {
    this.isTextureSource = !0, Object.defineProperty(this, "id", { value: uy++ }), this.uuid = Nn(), this.data = e, this.dataReady = !0, this.version = 0;
  }
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width || 0, t.height || 0, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    const r = { uuid: this.uuid, url: "" }, a = this.data;
    if (a !== null) {
      let s;
      if (Array.isArray(a)) {
        s = [];
        for (let n = 0, o = a.length; n < o; n++) a[n].isDataTexture ? s.push(tc(a[n].image)) : s.push(tc(a[n]));
      } else s = tc(a);
      r.url = s;
    }
    return t || (e.images[this.uuid] = r), r;
  }
}
function tc(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? hy.getDataURL(i) : i.data ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name } : (je("Texture: Unable to serialize Texture."), {});
}
let dy = 0;
const ic = new $();
class li extends xa {
  constructor(e = li.DEFAULT_IMAGE, t = li.DEFAULT_MAPPING, r = Sr, a = Sr, s = fi, n = ys, o = rr, u = bi, l = li.DEFAULT_ANISOTROPY, c = kr) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: dy++ }), this.uuid = Nn(), this.name = "", this.source = new cu(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = r, this.wrapT = a, this.magFilter = s, this.minFilter = n, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = u, this.offset = new Ke(0, 0), this.repeat = new Ke(1, 1), this.center = new Ke(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new qe(), this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = c, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1;
  }
  get width() {
    return this.source.getSize(ic).x;
  }
  get height() {
    return this.source.getSize(ic).y;
  }
  get depth() {
    return this.source.getSize(ic).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  setValues(e) {
    for (const t in e) {
      const r = e[t];
      if (r === void 0) {
        je(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const a = this[t];
      if (a === void 0) {
        je(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      a && r && a.isVector2 && r.isVector2 || a && r && a.isVector3 && r.isVector3 || a && r && a.isMatrix3 && r.isMatrix3 ? a.copy(r) : this[t] = r;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const r = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, mipmapsAutoUpdate: this.mipmapsAutoUpdate, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (r.userData = this.userData), t || (e.textures[this.uuid] = r), r;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== tf) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Zc:
        e.x = e.x - Math.floor(e.x);
        break;
      case Sr:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case Jc:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Zc:
        e.y = e.y - Math.floor(e.y);
        break;
      case Sr:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case Jc:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
        break;
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
li.DEFAULT_IMAGE = null, li.DEFAULT_MAPPING = tf, li.DEFAULT_ANISOTROPY = 1;
class py extends xa {
  constructor(e = 1, t = 1, r = {}) {
    super(), r = Object.assign({ generateMipmaps: !1, internalFormat: null, minFilter: fi, depthBuffer: !0, stencilBuffer: !1, resolveColorBuffer: !0, resolveDepthBuffer: !0, resolveStencilBuffer: !0, storeMultisampledColorBuffer: !0, storeMultisampledDepthBuffer: !0, storeMultisampledStencilBuffer: !0, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: !1, useArrayDepthTexture: !1 }, r), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = r.depth, this.scissor = new wt(0, 0, e, t), this.scissorTest = !1, this.viewport = new wt(0, 0, e, t), this.textures = [];
    const a = r.count;
    for (let s = 0; s < a; s++) this.textures[s] = new li({ width: e, height: t, depth: r.depth }), this.textures[s].isRenderTargetTexture = !0, this.textures[s].renderTarget = this;
    this._setTextureOptions(r), this.depthBuffer = r.depthBuffer, this.stencilBuffer = r.stencilBuffer, this.resolveColorBuffer = r.resolveColorBuffer, this.resolveDepthBuffer = r.resolveDepthBuffer, this.resolveStencilBuffer = r.resolveStencilBuffer, this.storeMultisampledColorBuffer = r.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = r.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = r.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = r.depthTexture, this.samples = r.samples, this.multiview = r.multiview, this.useArrayDepthTexture = r.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    const t = { minFilter: fi, generateMipmaps: !1, flipY: !1, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let r = 0; r < this.textures.length; r++) this.textures[r].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, r = 1) {
    if (this.width !== e || this.height !== t || this.depth !== r) {
      this.width = e, this.height = t, this.depth = r;
      for (let s = 0, n = this.textures.length; s < n; s++) {
        const o = this.textures[s], u = o.images ? o.images[0] : o.image;
        u.width = e, u.height = t, u.depth = r, o.isData3DTexture !== !0 && (o.isArrayTexture = u.depth > 1);
      }
      const a = this._depthTexture;
      this.textures.length === 0 && a !== null && a.renderTarget === this && (a.image.width = e, a.image.height = t, a.image.depth = r), this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, r = e.textures.length; t < r; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
      const a = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new cu(a);
    }
    if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) if (e.depthTexture.renderTarget === e) {
      const t = e.depthTexture.clone();
      t.renderTarget = null, this.depthTexture = t;
    } else this.depthTexture = e.depthTexture;
    else this.depthTexture = null;
    return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Ni extends py {
  constructor(e = 1, t = 1, r = {}) {
    super(e, t, r), this.isWebGLRenderTarget = !0;
  }
}
class Ef extends li {
  constructor(e = [], t = qr, r, a, s, n, o, u, l, c) {
    super(e, t, r, a, s, n, o, u, l, c), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class hu extends Ni {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const r = { width: e, height: e, depth: 1 }, a = [r, r, r, r, r, r];
    this.texture = new Ef(a), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const r = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, a = new wa(5, 5, 5), s = new Yr({ name: "CubemapFromEquirect", uniforms: xs(r.uniforms), vertexShader: r.vertexShader, fragmentShader: r.fragmentShader, side: pi, blending: fs });
    s.uniforms.tEquirect.value = t;
    const n = new Ii(a, s), o = t.minFilter;
    return t.minFilter === ys && (t.minFilter = fi), new lu(1, 10, this).update(e, n), t.minFilter = o, n.geometry.dispose(), n.material.dispose(), this;
  }
  clear(e, t = !0, r = !0, a = !0) {
    const s = e.getRenderTarget();
    for (let n = 0; n < 6; n++) e.setRenderTarget(this, n), e.clear(t, r, a);
    e.setRenderTarget(s);
  }
}
class Af {
  constructor(e, t) {
    this._renderer = e, this._name = t, this._cubeCamera = new lu(1, 10, null), this._boxMesh = new Ii(new wa(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null;
  }
  fromTexture(e, t) {
    let r;
    return e.mapping === qr || e.mapping === va ? (this._cubemapMaterial === null && (this._cubemapMaterial = fd(this._name)), r = this._cubemapMaterial, r.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = pd(this._name)), r = this._equirectMaterial), r.uniforms.envMap.value = e, this.render(t, 0, r), t;
  }
  render(e, t, r) {
    const a = this._boxMesh, s = this._cubeCamera;
    a.material = r, s.renderTarget = e, s.activeMipmapLevel = t;
    const n = e.width >> t;
    e.viewport.set(0, 0, n, n), s.update(this._renderer, a), e.viewport.set(0, 0, e.width, e.height);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = fd(this._name), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = pd(this._name), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  _compileMaterial(e) {
    this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
}
function sl(i, e, t) {
  return new hu(i, { minFilter: ys, generateMipmaps: e, type: sr, colorSpace: rl, depthBuffer: t });
}
function Rs(i, e, t) {
  return new Yr({ name: i, uniforms: e, vertexShader: Ze.cube_vert, fragmentShader: t, side: pi, blending: fs, depthTest: !1, depthWrite: !1 });
}
function pd(i) {
  return Rs(i + "EquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function fd(i) {
  return Rs(i + "CubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`);
}
const fy = 256, md = 256, my = 512;
class gy {
  constructor(e) {
    this._cubeMapGenerator = new Af(e, "BackgroundBlur"), this._sourceTarget = null, this._blurMaterial = null;
  }
  fromTexture(e, t, r = null) {
    const a = t * 9 - 1, s = (a < 0 ? Math.max(a + 1, 0) : Math.pow(2, a)) / 64, n = Math.min(Math.max(Ch(6 / s), 16), fy), o = Math.min(2 * n, md), u = 2 / o, l = 2 / n, c = Math.max(Math.sqrt(Math.max(s * s - l * l / 3 - u * u / 6, 0)), 0.25 * l);
    r !== null && r.width !== n && (r.dispose(), r = null), r === null && (r = sl(n, !1, !1), r.texture.minFilter = fi);
    const h = this._getSourceTarget(e);
    this._blurMaterial === null && (this._blurMaterial = vy());
    const p = this._blurMaterial.uniforms;
    return p.envMap.value = h.texture, p.falloff.value = -0.5 / (c * c), p.level.value = Math.log2(h.width / o), p.sourceSize.value = o, p.radius.value = n > 16 ? Math.ceil(4 * c / u) : 0, this._cubeMapGenerator.render(r, 0, this._blurMaterial), r;
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._cubeMapGenerator.dispose();
  }
  _getSourceTarget(e) {
    const t = e.image, r = e.mapping === qr || e.mapping === va ? t[0].width || t[0].image.width : t.width / 8, a = Math.min(Math.max(Ch(r), md), my);
    return this._sourceTarget !== null && this._sourceTarget.width !== a && (this._sourceTarget.dispose(), this._sourceTarget = null), this._sourceTarget === null && (this._sourceTarget = sl(a, !0, !1)), this._cubeMapGenerator.fromTexture(e, this._sourceTarget), this._sourceTarget;
  }
}
function vy() {
  return Rs("BackgroundBlur", { envMap: { value: null }, falloff: { value: 0 }, level: { value: 0 }, sourceSize: { value: 0 }, radius: { value: 0 } }, `

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`);
}
class In extends Di {
  constructor(e = 1, t = 1, r = 1, a = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: r, heightSegments: a };
    const s = e / 2, n = t / 2, o = Math.floor(r), u = Math.floor(a), l = o + 1, c = u + 1, h = e / o, p = t / u, m = [], g = [], v = [], d = [];
    for (let f = 0; f < c; f++) {
      const y = f * p - n;
      for (let E = 0; E < l; E++) {
        const S = E * h - s;
        g.push(S, -y, 0), v.push(0, 0, 1), d.push(E / o), d.push(1 - f / u);
      }
    }
    for (let f = 0; f < u; f++) for (let y = 0; y < o; y++) {
      const E = y + l * f, S = y + l * (f + 1), T = y + 1 + l * (f + 1), b = y + 1 + l * f;
      m.push(E, S, b), m.push(S, T, b);
    }
    this.setIndex(m), this.setAttribute("position", new oi(g, 3)), this.setAttribute("normal", new oi(v, 3)), this.setAttribute("uv", new oi(d, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new In(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
const Ae = { common: { diffuse: { value: new We(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new qe() }, alphaMap: { value: null }, alphaMapTransform: { value: new qe() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new qe() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new qe() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new qe() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new qe() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new qe() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new qe() }, normalScale: { value: new Ke(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new qe() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new qe() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new qe() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new qe() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new We(16777215) } }, lights: { ambientLightColor: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] }, probesIntensity: { value: [] } }, points: { diffuse: { value: new We(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new qe() }, alphaTest: { value: 0 }, uvTransform: { value: new qe() } }, sprite: { diffuse: { value: new We(16777215) }, opacity: { value: 1 }, center: { value: new Ke(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new qe() }, alphaMap: { value: null }, alphaMapTransform: { value: new qe() }, alphaTest: { value: 0 } } }, er = { basic: { uniforms: ui([Ae.common, Ae.specularmap, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.fog]), vertexShader: Ze.meshbasic_vert, fragmentShader: Ze.meshbasic_frag }, lambert: { uniforms: ui([Ae.common, Ae.specularmap, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.fog, Ae.lights, { emissive: { value: new We(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Ze.meshlambert_vert, fragmentShader: Ze.meshlambert_frag }, phong: { uniforms: ui([Ae.common, Ae.specularmap, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.fog, Ae.lights, { emissive: { value: new We(0) }, specular: { value: new We(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Ze.meshphong_vert, fragmentShader: Ze.meshphong_frag }, standard: { uniforms: ui([Ae.common, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.roughnessmap, Ae.metalnessmap, Ae.fog, Ae.lights, { emissive: { value: new We(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Ze.meshphysical_vert, fragmentShader: Ze.meshphysical_frag }, toon: { uniforms: ui([Ae.common, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.gradientmap, Ae.fog, Ae.lights, { emissive: { value: new We(0) } }]), vertexShader: Ze.meshtoon_vert, fragmentShader: Ze.meshtoon_frag }, matcap: { uniforms: ui([Ae.common, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.fog, { matcap: { value: null } }]), vertexShader: Ze.meshmatcap_vert, fragmentShader: Ze.meshmatcap_frag }, points: { uniforms: ui([Ae.points, Ae.fog]), vertexShader: Ze.points_vert, fragmentShader: Ze.points_frag }, dashed: { uniforms: ui([Ae.common, Ae.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Ze.linedashed_vert, fragmentShader: Ze.linedashed_frag }, depth: { uniforms: ui([Ae.common, Ae.displacementmap]), vertexShader: Ze.depth_vert, fragmentShader: Ze.depth_frag }, normal: { uniforms: ui([Ae.common, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, { opacity: { value: 1 } }]), vertexShader: Ze.meshnormal_vert, fragmentShader: Ze.meshnormal_frag }, sprite: { uniforms: ui([Ae.sprite, Ae.fog]), vertexShader: Ze.sprite_vert, fragmentShader: Ze.sprite_frag }, background: { uniforms: { uvTransform: { value: new qe() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Ze.background_vert, fragmentShader: Ze.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new qe() } }, vertexShader: Ze.backgroundCube_vert, fragmentShader: Ze.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Ze.cube_vert, fragmentShader: Ze.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Ze.equirect_vert, fragmentShader: Ze.equirect_frag }, distance: { uniforms: ui([Ae.common, Ae.displacementmap, { referencePosition: { value: new $() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Ze.distance_vert, fragmentShader: Ze.distance_frag }, shadow: { uniforms: ui([Ae.lights, Ae.fog, { color: { value: new We(0) }, opacity: { value: 1 } }]), vertexShader: Ze.shadow_vert, fragmentShader: Ze.shadow_frag } };
er.physical = { uniforms: ui([er.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new qe() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new qe() }, clearcoatNormalScale: { value: new Ke(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new qe() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new qe() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new qe() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new qe() }, sheen: { value: 0 }, sheenColor: { value: new We(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new qe() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new qe() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new qe() }, transmissionSamplerSize: { value: new Ke() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new qe() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new We(0) }, specularColor: { value: new We(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new qe() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new qe() }, anisotropyVector: { value: new Ke() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new qe() } }]), vertexShader: Ze.meshphysical_vert, fragmentShader: Ze.meshphysical_frag };
const no = { r: 0, b: 0, g: 0 }, _y = new mt(), Rf = new qe();
Rf.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function yy(i, e, t, r, a, s) {
  const n = new We(0);
  let o = a === !0 ? 0 : 1, u, l, c = null, h = 0, p = null, m = /* @__PURE__ */ new WeakMap(), g = null;
  function v(T) {
    let b = T.isScene === !0 ? T.background : null;
    if (b && b.isTexture) {
      const _ = b.mapping;
      (_ === qr || _ === va || _ === Io || _ === Do) && T.backgroundBlurriness > 0 && b.isPMREMTexture === !1 ? b = d(T) : b = e.get(b);
    }
    return b;
  }
  function d(T) {
    const b = T.background;
    let _ = m.get(T);
    _ === void 0 && (_ = { texture: null, version: 0, blurriness: 0, renderTarget: null, onTextureDispose: function() {
      _.texture.removeEventListener("dispose", _.onTextureDispose), _.texture = null, _.renderTarget.dispose(), _.renderTarget = null;
    } }, m.set(T, _));
    const w = T.backgroundBlurriness;
    if (_.texture !== b || _.version !== b.pmremVersion || _.blurriness !== w) {
      const U = b.image;
      if (!(U && (b.isCubeTexture === !0 ? U.length === 6 && U.includes(void 0) === !1 : U.height > 0))) return null;
      g === null && (g = new gy(i)), _.renderTarget = g.fromTexture(b, w, _.renderTarget), _.texture !== b && (_.texture !== null && _.texture.removeEventListener("dispose", _.onTextureDispose), b.addEventListener("dispose", _.onTextureDispose), _.texture = b), _.version = b.pmremVersion, _.blurriness = w;
    }
    return _.renderTarget.texture;
  }
  function f(T) {
    let b = !1;
    const _ = v(T);
    _ === null ? E(n, o) : _ && _.isColor && (E(_, 1), b = !0);
    const w = i.xr.getEnvironmentBlendMode();
    w === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, s) : w === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, s), (i.autoClear || b) && (t.buffers.depth.setTest(!0), t.buffers.depth.setMask(!0), t.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function y(T, b) {
    const _ = v(b);
    _ && _.isCubeTexture ? (l === void 0 && (l = new Ii(new wa(1, 1, 1), new Yr({ name: "BackgroundCubeMaterial", uniforms: xs(er.backgroundCube.uniforms), vertexShader: er.backgroundCube.vertexShader, fragmentShader: er.backgroundCube.fragmentShader, side: pi, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(w, U, I) {
      this.matrixWorld.copyPosition(I.matrixWorld);
    }, Object.defineProperty(l.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), r.update(l)), l.material.uniforms.envMap.value = _, l.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(b.backgroundRotation)).transpose(), _.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(Rf), l.material.toneMapped = at.getTransfer(_.colorSpace) !== dt, (c !== _ || h !== _.version || p !== i.toneMapping) && (l.material.needsUpdate = !0, c = _, h = _.version, p = i.toneMapping), l.layers.enableAll(), T.unshift(l, l.geometry, l.material, 0, 0, null)) : _ && _.isTexture && (u === void 0 && (u = new Ii(new In(2, 2), new Yr({ name: "BackgroundMaterial", uniforms: xs(er.background.uniforms), vertexShader: er.background.vertexShader, fragmentShader: er.background.fragmentShader, side: Xr, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), u.geometry.deleteAttribute("normal"), Object.defineProperty(u.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), r.update(u)), u.material.uniforms.t2D.value = _, u.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, u.material.toneMapped = at.getTransfer(_.colorSpace) !== dt, _.matrixAutoUpdate === !0 && _.updateMatrix(), u.material.uniforms.uvTransform.value.copy(_.matrix), (c !== _ || h !== _.version || p !== i.toneMapping) && (u.material.needsUpdate = !0, c = _, h = _.version, p = i.toneMapping), u.layers.enableAll(), T.unshift(u, u.geometry, u.material, 0, 0, null));
  }
  function E(T, b) {
    T.getRGB(no, wf(i)), t.buffers.color.setClear(no.r, no.g, no.b, b, s);
  }
  function S() {
    l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), u !== void 0 && (u.geometry.dispose(), u.material.dispose(), u = void 0), m = /* @__PURE__ */ new WeakMap(), g !== null && (g.dispose(), g = null);
  }
  return { getClearColor: function() {
    return n;
  }, setClearColor: function(T, b = 1) {
    n.set(T), o = b, E(n, o);
  }, getClearAlpha: function() {
    return o;
  }, setClearAlpha: function(T) {
    o = T, E(n, o);
  }, render: f, addToRenderList: y, dispose: S };
}
function Sy(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), r = {}, a = p(null);
  let s = a, n = !1;
  function o(G, j, F, V, P) {
    let B = !1;
    const O = h(G, V, F, j);
    s !== O && (s = O, l(s.object)), B = m(G, V, F, P), B && g(G, V, F, P), P !== null && e.update(P, i.ELEMENT_ARRAY_BUFFER), (B || n) && (n = !1, S(G, j, F, V), P !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(P).buffer));
  }
  function u() {
    return i.createVertexArray();
  }
  function l(G) {
    return i.bindVertexArray(G);
  }
  function c(G) {
    return i.deleteVertexArray(G);
  }
  function h(G, j, F, V) {
    const P = V.wireframe === !0;
    let B = r[j.id];
    B === void 0 && (B = {}, r[j.id] = B);
    const O = G.isInstancedMesh === !0 ? G.id : 0;
    let R = B[O];
    R === void 0 && (R = {}, B[O] = R);
    let D = R[F.id];
    D === void 0 && (D = {}, R[F.id] = D);
    let W = D[P];
    return W === void 0 && (W = p(u()), D[P] = W), W;
  }
  function p(G) {
    const j = [], F = [], V = [];
    for (let P = 0; P < t; P++) j[P] = 0, F[P] = 0, V[P] = 0;
    return { geometry: null, program: null, wireframe: !1, newAttributes: j, enabledAttributes: F, attributeDivisors: V, object: G, attributes: {}, index: null };
  }
  function m(G, j, F, V) {
    const P = s.attributes, B = j.attributes;
    let O = 0;
    const R = F.getAttributes();
    for (const D in R) if (R[D].location >= 0) {
      const W = P[D];
      let re = B[D];
      if (re === void 0 && (D === "instanceMatrix" && G.instanceMatrix && (re = G.instanceMatrix), D === "instanceColor" && G.instanceColor && (re = G.instanceColor)), W === void 0 || W.attribute !== re || re && W.data !== re.data) return !0;
      O++;
    }
    return s.attributesNum !== O || s.index !== V;
  }
  function g(G, j, F, V) {
    const P = {}, B = j.attributes;
    let O = 0;
    const R = F.getAttributes();
    for (const D in R) if (R[D].location >= 0) {
      let W = B[D];
      W === void 0 && (D === "instanceMatrix" && G.instanceMatrix && (W = G.instanceMatrix), D === "instanceColor" && G.instanceColor && (W = G.instanceColor));
      const re = {};
      re.attribute = W, W && W.data && (re.data = W.data), P[D] = re, O++;
    }
    s.attributes = P, s.attributesNum = O, s.index = V;
  }
  function v() {
    const G = s.newAttributes;
    for (let j = 0, F = G.length; j < F; j++) G[j] = 0;
  }
  function d(G) {
    f(G, 0);
  }
  function f(G, j) {
    const F = s.newAttributes, V = s.enabledAttributes, P = s.attributeDivisors;
    F[G] = 1, V[G] === 0 && (i.enableVertexAttribArray(G), V[G] = 1), P[G] !== j && (i.vertexAttribDivisor(G, j), P[G] = j);
  }
  function y() {
    const G = s.newAttributes, j = s.enabledAttributes;
    for (let F = 0, V = j.length; F < V; F++) j[F] !== G[F] && (i.disableVertexAttribArray(F), j[F] = 0);
  }
  function E(G, j, F, V, P, B, O) {
    O === !0 ? i.vertexAttribIPointer(G, j, F, P, B) : i.vertexAttribPointer(G, j, F, V, P, B);
  }
  function S(G, j, F, V) {
    v();
    const P = V.attributes, B = F.getAttributes(), O = j.defaultAttributeValues;
    for (const R in B) {
      const D = B[R];
      if (D.location >= 0) {
        let W = P[R];
        if (W === void 0 && (R === "instanceMatrix" && G.instanceMatrix && (W = G.instanceMatrix), R === "instanceColor" && G.instanceColor && (W = G.instanceColor)), W !== void 0) {
          const re = W.normalized, ee = W.itemSize, ie = e.get(W);
          if (ie === void 0) continue;
          const Z = ie.buffer, pe = ie.type, Re = ie.bytesPerElement, Pe = pe === i.INT || pe === i.UNSIGNED_INT || W.gpuType === Zh;
          if (W.isInterleavedBufferAttribute) {
            const ue = W.data, Ne = ue.isInterleavedBuffer === !0 ? ue.stride : ue.itemSize, Qe = W.offset;
            if (ue.isInstancedInterleavedBuffer || ue.isInstancedBufferAttribute) {
              for (let ze = 0; ze < D.locationSize; ze++) f(D.location + ze, ue.meshPerAttribute);
              G.isInstancedMesh !== !0 && V._maxInstanceCount === void 0 && (V._maxInstanceCount = ue.meshPerAttribute * ue.count);
            } else for (let ze = 0; ze < D.locationSize; ze++) d(D.location + ze);
            i.bindBuffer(i.ARRAY_BUFFER, Z);
            for (let ze = 0; ze < D.locationSize; ze++) E(D.location + ze, ee / D.locationSize, pe, re, Ne * Re, (Qe + ee / D.locationSize * ze) * Re, Pe);
          } else {
            if (W.isInstancedBufferAttribute) {
              for (let ue = 0; ue < D.locationSize; ue++) f(D.location + ue, W.meshPerAttribute);
              G.isInstancedMesh !== !0 && V._maxInstanceCount === void 0 && (V._maxInstanceCount = W.meshPerAttribute * W.count);
            } else for (let ue = 0; ue < D.locationSize; ue++) d(D.location + ue);
            i.bindBuffer(i.ARRAY_BUFFER, Z);
            for (let ue = 0; ue < D.locationSize; ue++) E(D.location + ue, ee / D.locationSize, pe, re, ee * Re, ee / D.locationSize * ue * Re, Pe);
          }
        } else if (O !== void 0) {
          const re = O[R];
          if (re !== void 0) switch (re.length) {
            case 2:
              i.vertexAttrib2fv(D.location, re);
              break;
            case 3:
              i.vertexAttrib3fv(D.location, re);
              break;
            case 4:
              i.vertexAttrib4fv(D.location, re);
              break;
            default:
              i.vertexAttrib1fv(D.location, re);
          }
        }
      }
    }
    y();
  }
  function T() {
    U();
    for (const G in r) {
      const j = r[G];
      for (const F in j) {
        const V = j[F];
        for (const P in V) {
          const B = V[P];
          for (const O in B) c(B[O].object), delete B[O];
          delete V[P];
        }
      }
      delete r[G];
    }
  }
  function b(G) {
    if (r[G.id] === void 0) return;
    const j = r[G.id];
    for (const F in j) {
      const V = j[F];
      for (const P in V) {
        const B = V[P];
        for (const O in B) c(B[O].object), delete B[O];
        delete V[P];
      }
    }
    delete r[G.id];
  }
  function _(G) {
    for (const j in r) {
      const F = r[j];
      for (const V in F) {
        const P = F[V];
        if (P[G.id] === void 0) continue;
        const B = P[G.id];
        for (const O in B) c(B[O].object), delete B[O];
        delete P[G.id];
      }
    }
  }
  function w(G) {
    for (const j in r) {
      const F = r[j], V = G.isInstancedMesh === !0 ? G.id : 0, P = F[V];
      if (P !== void 0) {
        for (const B in P) {
          const O = P[B];
          for (const R in O) c(O[R].object), delete O[R];
          delete P[B];
        }
        delete F[V], Object.keys(F).length === 0 && delete r[j];
      }
    }
  }
  function U() {
    I(), n = !0, s !== a && (s = a, l(s.object));
  }
  function I() {
    a.geometry = null, a.program = null, a.wireframe = !1;
  }
  return { setup: o, reset: U, resetDefaultState: I, dispose: T, releaseStatesOfGeometry: b, releaseStatesOfObject: w, releaseStatesOfProgram: _, initAttributes: v, enableAttribute: d, disableUnusedAttributes: y };
}
function xy(i, e, t) {
  let r;
  function a(u) {
    r = u;
  }
  function s(u, l) {
    i.drawArrays(r, u, l), t.update(l, r, 1);
  }
  function n(u, l, c) {
    c !== 0 && (i.drawArraysInstanced(r, u, l, c), t.update(l, r, c));
  }
  function o(u, l, c) {
    if (c === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, u, 0, l, 0, c);
    let h = 0;
    for (let p = 0; p < c; p++) h += l[p];
    t.update(h, r, 1);
  }
  this.setMode = a, this.render = s, this.renderInstances = n, this.renderMultiDraw = o;
}
function My(i, e, t, r) {
  let a;
  function s() {
    if (a !== void 0) return a;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const _ = e.get("EXT_texture_filter_anisotropic");
      a = i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else a = 0;
    return a;
  }
  function n(_) {
    return !(_ !== rr && r.convert(_) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(_) {
    const w = _ === sr && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(_ !== bi && _ !== Pi && !w && r.convert(_) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function u(_) {
    if (_ === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0) return "highp";
      _ = "mediump";
    }
    return _ === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = t.precision !== void 0 ? t.precision : "highp";
  const c = u(l);
  c !== l && (je("WebGLRenderer:", l, "not supported, using", c, "instead."), l = c);
  const h = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control"), p = t.logarithmicDepthBuffer === !0 && h === !1;
  t.reversedDepthBuffer === !0 && h === !1 && je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === !0 && h === !0 && je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
  const m = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_TEXTURE_SIZE), d = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), f = i.getParameter(i.MAX_VERTEX_ATTRIBS), y = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), E = i.getParameter(i.MAX_VARYING_VECTORS), S = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), T = i.getParameter(i.MAX_SAMPLES), b = i.getParameter(i.SAMPLES);
  return { isWebGL2: !0, getMaxAnisotropy: s, getMaxPrecision: u, textureFormatReadable: n, textureTypeReadable: o, precision: l, logarithmicDepthBuffer: p, reversedDepthBuffer: h, maxTextures: m, maxVertexTextures: g, maxTextureSize: v, maxCubemapSize: d, maxAttributes: f, maxVertexUniforms: y, maxVaryings: E, maxFragmentUniforms: S, maxSamples: T, samples: b };
}
function by(i) {
  const e = this;
  let t = null, r = 0, a = !1, s = !1;
  const n = new Dr(), o = new qe(), u = { value: null, needsUpdate: !1 };
  this.uniform = u, this.numPlanes = 0, this.numIntersection = 0, this.init = function(h, p) {
    const m = h.length !== 0 || p || r !== 0 || a;
    return a = p, r = h.length, m;
  }, this.beginShadows = function() {
    s = !0, c(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(h, p) {
    t = c(h, p, 0);
  }, this.setState = function(h, p, m) {
    const g = h.clippingPlanes, v = h.clipIntersection, d = h.clipShadows, f = i.get(h);
    if (!a || g === null || g.length === 0 || s && !d) s ? c(null) : l();
    else {
      const y = s ? 0 : r, E = y * 4;
      let S = f.clippingState || null;
      u.value = S, S = c(g, p, E, m);
      for (let T = 0; T !== E; ++T) S[T] = t[T];
      f.clippingState = S, this.numIntersection = v ? this.numPlanes : 0, this.numPlanes += y;
    }
  };
  function l() {
    u.value !== t && (u.value = t, u.needsUpdate = r > 0), e.numPlanes = r, e.numIntersection = 0;
  }
  function c(h, p, m, g) {
    const v = h !== null ? h.length : 0;
    let d = null;
    if (v !== 0) {
      if (d = u.value, g !== !0 || d === null) {
        const f = m + v * 4, y = p.matrixWorldInverse;
        o.getNormalMatrix(y), (d === null || d.length < f) && (d = new Float32Array(f));
        for (let E = 0, S = m; E !== v; ++E, S += 4) n.copy(h[E]).applyMatrix4(y, o), n.normal.toArray(d, S), d[S + 3] = n.constant;
      }
      u.value = d, u.needsUpdate = !0;
    }
    return e.numPlanes = v, e.numIntersection = 0, d;
  }
}
const gd = 256, wy = 3, Ty = 20, Cf = 256, Pf = 16, Ey = 3, Ay = new $(), Ry = new We();
class Ms {
  constructor(e) {
    this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeMapGenerator = new Af(e, "PMREM"), this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(e, t = 0, r = 0.1, a = 100, s = {}) {
    const { size: n = 256, position: o = Ay } = s, u = this._renderer;
    this._setSize(n);
    const l = this._allocateTarget(), c = this._getSourceTarget(!0);
    t > 0 && (c.texture.mipmapsAutoUpdate = !1);
    const h = u.autoClear, p = u.autoClearColor, m = u.autoClearDepth, g = u.autoClearStencil, v = e.background;
    u.autoClear = !0, u.autoClearColor = !0, u.autoClearDepth = !0, u.autoClearStencil = !0, v === null && (e.background = u.getClearColor(Ry));
    const d = new lu(r, a, c);
    return d.position.copy(o), d.update(u, e), u.autoClear = h, u.autoClearColor = p, u.autoClearDepth = m, u.autoClearStencil = g, e.background = v, t > 0 && (c.texture.mipmapsAutoUpdate = !0, this._blur(l, t)), this._applyPMREM(l), l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubeMapGenerator.compileCubemapShader();
  }
  compileEquirectangularShader() {
    this._cubeMapGenerator.compileEquirectangularShader();
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._cubeMapGenerator.dispose();
  }
  static lodToRoughness(e, t) {
    return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
  }
  _setSize(e) {
    this._cubeSize = Math.max(gd, Ch(e));
  }
  _fromTexture(e, t) {
    e.mapping === qr || e.mapping === va ? this._setSize(e.image.length === 0 ? gd : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
    const r = t || this._allocateTarget();
    return this._cubeMapGenerator.fromTexture(e, this._getSourceTarget()), this._applyPMREM(r), r;
  }
  _allocateTarget() {
    const e = this._cubeSize, t = sl(e, !1, !1), r = Math.log2(e) - wy;
    for (let a = 0; a <= r; a++) t.texture.mipmaps.push({ width: e >> a, height: e >> a });
    return t.texture.name = "PMREM", t.texture.isPMREMTexture = !0, t;
  }
  _getSourceTarget(e = !1) {
    const t = this._cubeSize, r = this._sourceTarget;
    return (r === null || r.width !== t || e && r.depthBuffer === !1) && (r !== null && r.dispose(), this._sourceTarget = sl(t, !0, e)), this._sourceTarget;
  }
  _applyPMREM(e) {
    this._ggxMaterial === null && (this._ggxMaterial = Cy(), this._integrationMaterial = Py());
    const t = this._cubeSize, r = e.texture.mipmaps.length - 1, a = this._ggxMaterial.uniforms;
    a.envMap.value = this._sourceTarget.texture;
    const s = this._integrationMaterial.uniforms;
    s.envMap.value = this._sourceTarget.texture, s.sourceLod.value = Math.log2(t / Pf);
    for (let n = 0; n <= r; n++) {
      const o = Ms.lodToRoughness(n, r);
      if (n > r - Ey) s.roughness.value = o, this._cubeMapGenerator.render(e, n, this._integrationMaterial);
      else {
        const u = o > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Cf * Math.pow(o, 4))) + 0.5 : 0;
        a.roughness.value = o, a.lodBias.value = u, this._cubeMapGenerator.render(e, n, this._ggxMaterial);
      }
    }
  }
  _blur(e, t) {
    this._blurMaterial === null && (this._blurMaterial = Ly());
    const r = this._blurMaterial, a = r.uniforms, s = this._sourceTarget;
    a.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, a.envMap.value = s.texture, this._cubeMapGenerator.render(e, 0, r), a.envMap.value = e.texture, this._cubeMapGenerator.render(s, 0, r);
  }
}
function Cy() {
  return Rs("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${Cf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Py() {
  return Rs("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Pf } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Ly() {
  return Rs("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${Ty}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function Ny(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), r = null;
  function a(p, m = !1) {
    return p == null ? null : m ? n(p) : s(p);
  }
  function s(p) {
    if (p && p.isTexture) {
      const m = p.mapping;
      if (m === Io || m === Do) if (e.has(p)) {
        const g = e.get(p).texture;
        return o(g, p.mapping);
      } else {
        const g = p.image;
        if (g && g.height > 0) {
          const v = new hu(g.height);
          return v.fromEquirectangularTexture(i, p), e.set(p, v), p.addEventListener("dispose", l), o(v.texture, p.mapping);
        } else return null;
      }
    }
    return p;
  }
  function n(p) {
    if (p && p.isTexture && p.isPMREMTexture !== !0) {
      const m = p.mapping, g = m === Io || m === Do, v = m === qr || m === va;
      if (g || v) {
        let d = t.get(p);
        const f = d !== void 0 ? d.texture.pmremVersion : 0;
        if (p.isRenderTargetTexture && p.pmremVersion !== f) return r === null && (r = new Ms(i)), d = g ? r.fromEquirectangular(p, d) : r.fromCubemap(p, d), d.texture.pmremVersion = p.pmremVersion, t.set(p, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          const y = p.image;
          return g && y && y.height > 0 || v && y && u(y) ? (r === null && (r = new Ms(i)), d = g ? r.fromEquirectangular(p) : r.fromCubemap(p), d.texture.pmremVersion = p.pmremVersion, t.set(p, d), p.addEventListener("dispose", c), d.texture) : null;
        }
      }
    }
    return p;
  }
  function o(p, m) {
    return m === Io ? p.mapping = qr : m === Do && (p.mapping = va), p;
  }
  function u(p) {
    let m = 0;
    const g = 6;
    for (let v = 0; v < g; v++) p[v] !== void 0 && m++;
    return m === g;
  }
  function l(p) {
    const m = p.target;
    m.removeEventListener("dispose", l);
    const g = e.get(m);
    g !== void 0 && (e.delete(m), g.dispose());
  }
  function c(p) {
    const m = p.target;
    m.removeEventListener("dispose", c);
    const g = t.get(m);
    g !== void 0 && (t.delete(m), g.dispose());
  }
  function h() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), r !== null && (r.dispose(), r = null);
  }
  return { get: a, dispose: h };
}
function Iy(i) {
  const e = {};
  function t(r) {
    if (e[r] !== void 0) return e[r];
    const a = i.getExtension(r);
    return e[r] = a, a;
  }
  return { has: function(r) {
    return t(r) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(r) {
    const a = t(r);
    return a === null && Gi("WebGLRenderer: " + r + " extension not supported."), a;
  } };
}
function Dy(i, e, t, r) {
  const a = {}, s = /* @__PURE__ */ new WeakMap(), n = new FinalizationRegistry((g) => delete a[g]);
  function o(g) {
    u(g.target);
  }
  function u(g) {
    g.index !== null && e.remove(g.index);
    for (const d in g.attributes) e.remove(g.attributes[d]);
    g.removeEventListener("dispose", o), delete a[g.id], n.unregister(g);
    const v = s.get(g);
    v && (e.remove(v), s.delete(g)), r.releaseStatesOfGeometry(g), g.isInstancedBufferGeometry === !0 && delete g._maxInstanceCount, t.memory.geometries--;
  }
  function l(g, v) {
    return a[v.id] !== void 0 || (v.addEventListener("dispose", o), a[v.id] = new WeakRef(v), n.register(v, v.id, v), t.memory.geometries++), v;
  }
  function c(g) {
    const v = g.attributes;
    for (const d in v) e.update(v[d], i.ARRAY_BUFFER);
  }
  function h(g) {
    const v = g.index, d = g.attributes.position;
    let f = 0;
    if (d === void 0) return;
    const y = v !== null ? v.count : d.count - 1, E = d.count >= 65535 ? bf : Mf, S = new E(Math.ceil(y / 3) * 6, 1), T = S.array;
    if (v !== null) {
      const _ = v.array;
      f = v.version;
      for (let w = 0, U = 0; w < y; w += 3) {
        const I = _[w + 0], G = _[w + 1], j = _[w + 2];
        T[U++] = I, T[U++] = G, T[U++] = G, T[U++] = j, T[U++] = j, T[U++] = I;
      }
    } else {
      f = d.version;
      for (let _ = 0, w = 0; _ < y; _ += 3) {
        const U = _ + 0, I = _ + 1, G = _ + 2;
        T[w++] = U, T[w++] = I, T[w++] = I, T[w++] = G, T[w++] = G, T[w++] = U;
      }
    }
    S.version = f;
    const b = s.get(g);
    b && e.remove(b), s.set(g, S);
  }
  function p(g) {
    const v = s.get(g);
    if (v) {
      const d = g.index;
      d !== null && v.version < d.version && h(g);
    } else h(g);
    return s.get(g);
  }
  function m() {
    for (const g in a) {
      const v = a[g].deref();
      v !== void 0 && u(v);
    }
  }
  return { get: l, update: c, getWireframeAttribute: p, dispose: m };
}
function Oy(i, e, t) {
  let r;
  function a(h) {
    r = h;
  }
  let s, n;
  function o(h) {
    s = h.type, n = h.bytesPerElement;
  }
  function u(h, p) {
    i.drawElements(r, p, s, h * n), t.update(p, r, 1);
  }
  function l(h, p, m) {
    m !== 0 && (i.drawElementsInstanced(r, p, s, h * n, m), t.update(p, r, m));
  }
  function c(h, p, m) {
    if (m === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, p, 0, s, h, 0, m);
    let g = 0;
    for (let v = 0; v < m; v++) g += p[v];
    t.update(g, r, 1);
  }
  this.setMode = a, this.setIndex = o, this.render = u, this.renderInstances = l, this.renderMultiDraw = c;
}
function Uy(i) {
  const e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function r(s, n, o) {
    switch (t.calls++, n) {
      case i.TRIANGLES:
        t.triangles += o * (s / 3);
        break;
      case i.LINES:
        t.lines += o * (s / 2);
        break;
      case i.LINE_STRIP:
        t.lines += o * (s - 1);
        break;
      case i.LINE_LOOP:
        t.lines += o * s;
        break;
      case i.POINTS:
        t.points += o * s;
        break;
      default:
        ct("WebGLInfo: Unknown draw mode:", n);
        break;
    }
  }
  function a() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: !0, reset: a, update: r };
}
class Lf extends li {
  constructor(e = null, t = 1, r = 1, a = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: r, depth: a }, this.magFilter = Pt, this.minFilter = Pt, this.wrapR = Sr, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
function Fy(i, e, t) {
  const r = /* @__PURE__ */ new WeakMap(), a = new wt();
  function s(n, o, u) {
    const l = n.morphTargetInfluences, c = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, h = c !== void 0 ? c.length : 0;
    let p = r.get(o);
    if (p === void 0 || p.count !== h) {
      let m = function() {
        w.dispose(), r.delete(o), o.removeEventListener("dispose", m);
      };
      p !== void 0 && p.texture.dispose();
      const g = o.morphAttributes.position !== void 0, v = o.morphAttributes.normal !== void 0, d = o.morphAttributes.color !== void 0, f = o.morphAttributes.position || [], y = o.morphAttributes.normal || [], E = o.morphAttributes.color || [];
      let S = 0;
      g === !0 && (S = 1), v === !0 && (S = 2), d === !0 && (S = 3);
      let T = o.attributes.position.count * S, b = 1;
      T > e.maxTextureSize && (b = Math.ceil(T / e.maxTextureSize), T = e.maxTextureSize);
      const _ = new Float32Array(T * b * 4 * h), w = new Lf(_, T, b, h);
      w.type = Pi, w.needsUpdate = !0;
      const U = S * 4;
      for (let I = 0; I < h; I++) {
        const G = f[I], j = y[I], F = E[I], V = T * b * 4 * I;
        for (let P = 0; P < G.count; P++) {
          const B = P * U;
          g === !0 && (a.fromBufferAttribute(G, P), _[V + B + 0] = a.x, _[V + B + 1] = a.y, _[V + B + 2] = a.z, _[V + B + 3] = 0), v === !0 && (a.fromBufferAttribute(j, P), _[V + B + 4] = a.x, _[V + B + 5] = a.y, _[V + B + 6] = a.z, _[V + B + 7] = 0), d === !0 && (a.fromBufferAttribute(F, P), _[V + B + 8] = a.x, _[V + B + 9] = a.y, _[V + B + 10] = a.z, _[V + B + 11] = F.itemSize === 4 ? a.w : 1);
        }
      }
      p = { count: h, texture: w, size: new Ke(T, b) }, r.set(o, p), o.addEventListener("dispose", m);
    }
    if (n.isInstancedMesh === !0 && n.morphTexture !== null) u.getUniforms().setValue(i, "morphTexture", n.morphTexture, t);
    else {
      let m = 0;
      for (let v = 0; v < l.length; v++) m += l[v];
      const g = o.morphTargetsRelative ? 1 : 1 - m;
      u.getUniforms().setValue(i, "morphTargetBaseInfluence", g), u.getUniforms().setValue(i, "morphTargetInfluences", l);
    }
    u.getUniforms().setValue(i, "morphTargetsTexture", p.texture, t), u.getUniforms().setValue(i, "morphTargetsTextureSize", p.size);
  }
  return { update: s };
}
function ky(i, e, t, r, a) {
  let s = /* @__PURE__ */ new WeakMap();
  function n(l) {
    const c = a.render.frame, h = l.geometry, p = e.get(l, h);
    if (s.get(p) !== c && (e.update(p), s.set(p, c)), l.isInstancedMesh && (l.hasEventListener("dispose", u) === !1 && l.addEventListener("dispose", u), s.get(l) !== c && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
      const m = l.skeleton;
      s.get(m) !== c && (m.update(), s.set(m, c));
    }
    return p;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function u(l) {
    const c = l.target;
    c.removeEventListener("dispose", u), r.releaseStatesOfObject(c), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return { update: n, dispose: o };
}
class By extends Yr {
  constructor(e) {
    super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}
class Nf extends vf {
  constructor(e = -1, t = 1, r = 1, a = -1, s = 0.1, n = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = r, this.bottom = a, this.near = s, this.far = n, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, r, a, s, n) {
    this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = r, this.view.offsetY = a, this.view.width = s, this.view.height = n, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), r = (this.right + this.left) / 2, a = (this.top + this.bottom) / 2;
    let s = r - e, n = r + e, o = a + t, u = a - t;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, c = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += l * this.view.offsetX, n = s + l * this.view.width, o -= c * this.view.offsetY, u = o - c * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, n, o, u, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
class bs extends li {
  constructor(e, t, r = ar, a, s, n, o = Pt, u = Pt, l, c = wr, h = 1) {
    if (c !== wr && c !== yr) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const p = { width: e, height: t, depth: h };
    super(p, a, s, n, o, u, c, r, l), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new cu(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.compareFunction = this.compareFunction, t;
  }
}
const zy = { [Yp]: "LINEAR_TONE_MAPPING", [$p]: "REINHARD_TONE_MAPPING", [Zp]: "CINEON_TONE_MAPPING", [Jp]: "ACES_FILMIC_TONE_MAPPING", [Qp]: "AGX_TONE_MAPPING", [ef]: "NEUTRAL_TONE_MAPPING", [Kp]: "CUSTOM_TONE_MAPPING" };
function Hy(i, e, t, r, a, s) {
  const n = new Ni(e, t, { type: i, depthBuffer: a, stencilBuffer: s, samples: r ? 4 : 0, storeMultisampledDepthBuffer: !1, storeMultisampledStencilBuffer: !1, resolveDepthBuffer: !1, resolveStencilBuffer: !1 });
  let o = null, u = null, l = null;
  const c = new Di();
  c.setAttribute("position", new oi([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), c.setAttribute("uv", new oi([0, 2, 0, 0, 2, 0], 2));
  const h = new By({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: !1, depthWrite: !1 }), p = new Ii(c, h), m = new Nf(-1, 1, 1, -1, 0, 1);
  let g = null, v = null, d = !1, f, y = null, E = [], S = !1, T = performance.now();
  this.setSize = function(b, _) {
    n.setSize(b, _), o !== null && o.setSize(b, _), u !== null && u.setSize(b, _);
    for (let w = 0; w < E.length; w++) {
      const U = E[w];
      U.setSize && U.setSize(b, _);
    }
  }, this.setEffects = function(b) {
    E = b, S = E.length > 0 && E[0].isRenderPass === !0;
    const _ = n.width, w = n.height;
    E.length > 0 && o === null && (o = new Ni(_, w, { type: sr, depthBuffer: !1, stencilBuffer: !1 }), u = new Ni(_, w, { type: sr, depthBuffer: !1, stencilBuffer: !1 }));
    const U = a === !0 && E.some((I) => I.needsDepthTexture === !0);
    U !== (n.depthTexture !== null) && (U === !0 && l === null && (l = new bs(_, w), s === !0 && (l.format = yr, l.type = Ss)), n.dispose(), n.depthTexture = U ? l : null, n.resolveDepthBuffer = U, n.storeMultisampledDepthBuffer = U);
    for (let I = 0; I < E.length; I++) {
      const G = E[I];
      G.setSize && G.setSize(_, w), U && G.needsDepthTexture === !0 && G.setDepthTexture && G.setDepthTexture(l);
    }
  }, this.begin = function(b, _) {
    if (d || b.toneMapping === Mr && E.length === 0) return !1;
    if (y = _, _ !== null) {
      const w = _.width, U = _.height;
      (n.width !== w || n.height !== U) && this.setSize(w, U);
    }
    return S === !1 && b.setRenderTarget(n), f = b.toneMapping, b.toneMapping = Mr, !0;
  }, this.hasRenderPass = function() {
    return S;
  }, this.end = function(b) {
    b.toneMapping = f, d = !0;
    const _ = performance.now(), w = (_ - T) / 1e3;
    T = _;
    let U = n, I = o;
    for (let G = 0; G < E.length; G++) {
      const j = E[G];
      j.enabled !== !1 && (j.render(b, I, U, w), j.needsSwap !== !1 && (U = I, I = I === o ? u : o));
    }
    if (g !== b.outputColorSpace || v !== b.toneMapping) {
      g = b.outputColorSpace, v = b.toneMapping, h.defines = {}, at.getTransfer(g) === dt && (h.defines.SRGB_TRANSFER = "");
      const G = zy[v];
      G && (h.defines[G] = ""), h.needsUpdate = !0;
    }
    h.uniforms.tDiffuse.value = U.texture, b.setRenderTarget(y), b.render(p, m), y = null, d = !1;
  }, this.isCompositing = function() {
    return d;
  }, this.dispose = function() {
    n.dispose(), o !== null && o.dispose(), u !== null && u.dispose(), l !== null && l.dispose(), c.dispose(), h.dispose();
  };
}
class Gy extends li {
  constructor(e = null, t = 1, r = 1, a = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: r, depth: a }, this.magFilter = Pt, this.minFilter = Pt, this.wrapR = Sr, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
}
class If extends bs {
  constructor(e, t = ar, r = qr, a, s, n = Pt, o = Pt, u, l = wr) {
    const c = { width: e, height: e, depth: 1 }, h = [c, c, c, c, c, c];
    super(e, e, t, r, a, s, n, o, u, l), this.image = h, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
const Df = new li(), Of = new bs(1, 1), Uf = new If(1), Ff = new Lf(), kf = new Gy(), Bf = new Ef(), vd = [], _d = [], yd = new Float32Array(16), Sd = new Float32Array(9), xd = new Float32Array(4);
function Cs(i, e, t) {
  const r = i[0];
  if (r <= 0 || r > 0) return i;
  const a = e * t;
  let s = vd[a];
  if (s === void 0 && (s = new Float32Array(a), vd[a] = s), e !== 0) {
    r.toArray(s, 0);
    for (let n = 1, o = 0; n !== e; ++n) o += t, i[n].toArray(s, o);
  }
  return s;
}
function zt(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, r = i.length; t < r; t++) if (i[t] !== e[t]) return !1;
  return !0;
}
function Ht(i, e) {
  for (let t = 0, r = e.length; t < r; t++) i[t] = e[t];
}
function fl(i, e) {
  let t = _d[e];
  t === void 0 && (t = new Int32Array(e), _d[e] = t);
  for (let r = 0; r !== e; ++r) t[r] = i.allocateTextureUnit();
  return t;
}
function Vy(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function Wy(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (zt(t, e)) return;
    i.uniform2fv(this.addr, e), Ht(t, e);
  }
}
function jy(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (zt(t, e)) return;
    i.uniform3fv(this.addr, e), Ht(t, e);
  }
}
function Xy(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (zt(t, e)) return;
    i.uniform4fv(this.addr, e), Ht(t, e);
  }
}
function qy(i, e) {
  const t = this.cache, r = e.elements;
  if (r === void 0) {
    if (zt(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), Ht(t, e);
  } else {
    if (zt(t, r)) return;
    xd.set(r), i.uniformMatrix2fv(this.addr, !1, xd), Ht(t, r);
  }
}
function Yy(i, e) {
  const t = this.cache, r = e.elements;
  if (r === void 0) {
    if (zt(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), Ht(t, e);
  } else {
    if (zt(t, r)) return;
    Sd.set(r), i.uniformMatrix3fv(this.addr, !1, Sd), Ht(t, r);
  }
}
function $y(i, e) {
  const t = this.cache, r = e.elements;
  if (r === void 0) {
    if (zt(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), Ht(t, e);
  } else {
    if (zt(t, r)) return;
    yd.set(r), i.uniformMatrix4fv(this.addr, !1, yd), Ht(t, r);
  }
}
function Zy(i, e) {
  const t = this.cache;
  e = Number(e), t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function Jy(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (zt(t, e)) return;
    i.uniform2iv(this.addr, e), Ht(t, e);
  }
}
function Ky(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (zt(t, e)) return;
    i.uniform3iv(this.addr, e), Ht(t, e);
  }
}
function Qy(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (zt(t, e)) return;
    i.uniform4iv(this.addr, e), Ht(t, e);
  }
}
function eS(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function tS(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (zt(t, e)) return;
    i.uniform2uiv(this.addr, e), Ht(t, e);
  }
}
function iS(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (zt(t, e)) return;
    i.uniform3uiv(this.addr, e), Ht(t, e);
  }
}
function rS(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (zt(t, e)) return;
    i.uniform4uiv(this.addr, e), Ht(t, e);
  }
}
function ml(i) {
  return i.version === 0 && (i.compareFunction = uf, i.needsUpdate = !0), i;
}
function aS(i, e, t) {
  const r = this.cache, a = t.allocateTextureUnit();
  r[0] !== a && (i.uniform1i(this.addr, a), r[0] = a);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? s = ml(Of) : s = Df, t.setTexture2D(e || s, a);
}
function sS(i, e, t) {
  const r = this.cache, a = t.allocateTextureUnit();
  r[0] !== a && (i.uniform1i(this.addr, a), r[0] = a), t.setTexture3D(e || kf, a);
}
function nS(i, e, t) {
  const r = this.cache, a = t.allocateTextureUnit();
  r[0] !== a && (i.uniform1i(this.addr, a), r[0] = a);
  let s;
  this.type === i.SAMPLER_CUBE_SHADOW ? s = ml(Uf) : s = Bf, t.setTextureCube(e || s, a);
}
function oS(i, e, t) {
  const r = this.cache, a = t.allocateTextureUnit();
  r[0] !== a && (i.uniform1i(this.addr, a), r[0] = a), t.setTexture2DArray(e || Ff, a);
}
function lS(i) {
  switch (i) {
    case 5126:
      return Vy;
    case 35664:
      return Wy;
    case 35665:
      return jy;
    case 35666:
      return Xy;
    case 35674:
      return qy;
    case 35675:
      return Yy;
    case 35676:
      return $y;
    case 5124:
    case 35670:
      return Zy;
    case 35667:
    case 35671:
      return Jy;
    case 35668:
    case 35672:
      return Ky;
    case 35669:
    case 35673:
      return Qy;
    case 5125:
      return eS;
    case 36294:
      return tS;
    case 36295:
      return iS;
    case 36296:
      return rS;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return aS;
    case 35679:
    case 36299:
    case 36307:
      return sS;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return nS;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return oS;
  }
}
function cS(i, e) {
  i.uniform1fv(this.addr, e);
}
function hS(i, e) {
  const t = Cs(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function uS(i, e) {
  const t = Cs(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function dS(i, e) {
  const t = Cs(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function pS(i, e) {
  const t = Cs(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function fS(i, e) {
  const t = Cs(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function mS(i, e) {
  const t = Cs(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function gS(i, e) {
  i.uniform1iv(this.addr, e);
}
function vS(i, e) {
  i.uniform2iv(this.addr, e);
}
function _S(i, e) {
  i.uniform3iv(this.addr, e);
}
function yS(i, e) {
  i.uniform4iv(this.addr, e);
}
function SS(i, e) {
  i.uniform1uiv(this.addr, e);
}
function xS(i, e) {
  i.uniform2uiv(this.addr, e);
}
function MS(i, e) {
  i.uniform3uiv(this.addr, e);
}
function bS(i, e) {
  i.uniform4uiv(this.addr, e);
}
function wS(i, e, t) {
  const r = this.cache, a = e.length, s = fl(t, a);
  zt(r, s) || (i.uniform1iv(this.addr, s), Ht(r, s));
  let n;
  this.type === i.SAMPLER_2D_SHADOW ? n = ml(Of) : n = Df;
  for (let o = 0; o !== a; ++o) t.setTexture2D(e[o] || n, s[o]);
}
function TS(i, e, t) {
  const r = this.cache, a = e.length, s = fl(t, a);
  zt(r, s) || (i.uniform1iv(this.addr, s), Ht(r, s));
  for (let n = 0; n !== a; ++n) t.setTexture3D(e[n] || kf, s[n]);
}
function ES(i, e, t) {
  const r = this.cache, a = e.length, s = fl(t, a);
  zt(r, s) || (i.uniform1iv(this.addr, s), Ht(r, s));
  let n;
  this.type === i.SAMPLER_CUBE_SHADOW ? n = ml(Uf) : n = Bf;
  for (let o = 0; o !== a; ++o) t.setTextureCube(e[o] || n, s[o]);
}
function AS(i, e, t) {
  const r = this.cache, a = e.length, s = fl(t, a);
  zt(r, s) || (i.uniform1iv(this.addr, s), Ht(r, s));
  for (let n = 0; n !== a; ++n) t.setTexture2DArray(e[n] || Ff, s[n]);
}
function RS(i) {
  switch (i) {
    case 5126:
      return cS;
    case 35664:
      return hS;
    case 35665:
      return uS;
    case 35666:
      return dS;
    case 35674:
      return pS;
    case 35675:
      return fS;
    case 35676:
      return mS;
    case 5124:
    case 35670:
      return gS;
    case 35667:
    case 35671:
      return vS;
    case 35668:
    case 35672:
      return _S;
    case 35669:
    case 35673:
      return yS;
    case 5125:
      return SS;
    case 36294:
      return xS;
    case 36295:
      return MS;
    case 36296:
      return bS;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return wS;
    case 35679:
    case 36299:
    case 36307:
      return TS;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return ES;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return AS;
  }
}
class CS {
  constructor(e, t, r) {
    this.id = e, this.addr = r, this.cache = [], this.type = t.type, this.setValue = lS(t.type);
  }
}
class PS {
  constructor(e, t, r) {
    this.id = e, this.addr = r, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = RS(t.type);
  }
}
class LS {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, r) {
    const a = this.seq;
    for (let s = 0, n = a.length; s !== n; ++s) {
      const o = a[s];
      o.setValue(e, t[o.id], r);
    }
  }
}
const rc = /(\w+)(\])?(\[|\.)?/g;
function Md(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function NS(i, e, t) {
  const r = i.name, a = r.length;
  for (rc.lastIndex = 0; ; ) {
    const s = rc.exec(r), n = rc.lastIndex;
    let o = s[1];
    const u = s[2] === "]", l = s[3];
    if (u && (o = o | 0), l === void 0 || l === "[" && n + 2 === a) {
      Md(t, l === void 0 ? new CS(o, i, e) : new PS(o, i, e));
      break;
    } else {
      let c = t.map[o];
      c === void 0 && (c = new LS(o), Md(t, c)), t = c;
    }
  }
}
class Bo {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const r = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let n = 0; n < r; ++n) {
      const o = e.getActiveUniform(t, n), u = e.getUniformLocation(t, o.name);
      NS(o, u, this);
    }
    const a = [], s = [];
    for (const n of this.seq) n.type === e.SAMPLER_2D_SHADOW || n.type === e.SAMPLER_CUBE_SHADOW || n.type === e.SAMPLER_2D_ARRAY_SHADOW ? a.push(n) : s.push(n);
    a.length > 0 && (this.seq = a.concat(s));
  }
  setValue(e, t, r, a) {
    const s = this.map[t];
    s !== void 0 && s.setValue(e, r, a);
  }
  setOptional(e, t, r) {
    const a = t[r];
    a !== void 0 && this.setValue(e, r, a);
  }
  static upload(e, t, r, a) {
    for (let s = 0, n = t.length; s !== n; ++s) {
      const o = t[s], u = r[o.id];
      u.needsUpdate !== !1 && o.setValue(e, u.value, a);
    }
  }
  static seqWithValue(e, t) {
    const r = [];
    for (let a = 0, s = e.length; a !== s; ++a) {
      const n = e[a];
      n.id in t && r.push(n);
    }
    return r;
  }
}
function bd(i, e, t) {
  const r = i.createShader(e);
  return i.shaderSource(r, t), i.compileShader(r), r;
}
const IS = 37297;
let DS = 0;
function OS(i, e) {
  const t = i.split(`
`), r = [], a = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let n = a; n < s; n++) {
    const o = n + 1;
    r.push(`${o === e ? ">" : " "} ${o}: ${t[n]}`);
  }
  return r.join(`
`);
}
const wd = new qe();
function US(i) {
  at._getMatrix(wd, at.workingColorSpace, i);
  const e = `mat3( ${wd.elements.map((t) => t.toFixed(4))} )`;
  switch (at.getTransfer(i)) {
    case al:
      return [e, "LinearTransferOETF"];
    case dt:
      return [e, "sRGBTransferOETF"];
    default:
      return je("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function Td(i, e, t) {
  const r = i.getShaderParameter(e, i.COMPILE_STATUS), a = (i.getShaderInfoLog(e) || "").trim();
  if (r && a === "") return "";
  const s = /ERROR: 0:(\d+)/.exec(a);
  if (s) {
    const n = parseInt(s[1]);
    return t.toUpperCase() + `

` + a + `

` + OS(i.getShaderSource(e), n);
  } else return a;
}
function FS(i, e) {
  const t = US(e);
  return [`vec4 ${i}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
const kS = { [Yp]: "Linear", [$p]: "Reinhard", [Zp]: "Cineon", [Jp]: "ACESFilmic", [Qp]: "AgX", [ef]: "Neutral", [Kp]: "Custom" };
function BS(i, e) {
  const t = kS[e];
  return t === void 0 ? (je("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const oo = new $();
function zS() {
  at.getLuminanceCoefficients(oo);
  const i = oo.x.toFixed(4), e = oo.y.toFixed(4), t = oo.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function HS(i) {
  return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(un).join(`
`);
}
function GS(i) {
  const e = [];
  for (const t in i) {
    const r = i[t];
    r !== !1 && e.push("#define " + t + " " + r);
  }
  return e.join(`
`);
}
function VS(i, e) {
  const t = {}, r = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < r; a++) {
    const s = i.getActiveAttrib(e, a), n = s.name;
    let o = 1;
    s.type === i.FLOAT_MAT2 && (o = 2), s.type === i.FLOAT_MAT3 && (o = 3), s.type === i.FLOAT_MAT4 && (o = 4), t[n] = { type: s.type, location: i.getAttribLocation(e, n), locationSize: o };
  }
  return t;
}
function un(i) {
  return i !== "";
}
function Ed(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
}
function Ad(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const WS = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Lh(i) {
  return i.replace(WS, jS);
}
function jS(i, e) {
  const t = Ze[e];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  return Lh(t);
}
const XS = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Rd(i) {
  return i.replace(XS, qS);
}
function qS(i, e, t, r) {
  let a = "";
  for (let s = parseInt(e); s < parseInt(t); s++) a += r.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return a;
}
function Cd(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
const YS = { [ps]: "SHADOWMAP_TYPE_PCF", [hn]: "SHADOWMAP_TYPE_VSM" };
function $S(i) {
  return YS[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const ZS = { [va]: "ENVMAP_MODE_REFRACTION" };
function JS(i) {
  return i.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : ZS[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const KS = { [$h]: "ENVMAP_BLENDING_MULTIPLY", [Xg]: "ENVMAP_BLENDING_MIX", [qg]: "ENVMAP_BLENDING_ADD" };
function QS(i) {
  return i.envMap === !1 ? "ENVMAP_BLENDING_NONE" : KS[i.combine] || "ENVMAP_BLENDING_NONE";
}
function ex(i, e, t, r) {
  const a = i.getContext(), s = t.defines;
  let n = t.vertexShader, o = t.fragmentShader;
  const u = $S(t), l = t.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", c = JS(t), h = QS(t), p = HS(t), m = GS(s), g = a.createProgram();
  let v, d, f = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (v = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, m].filter(un).join(`
`), v.length > 0 && (v += `
`), d = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, m].filter(un).join(`
`), d.length > 0 && (d += `
`)) : (v = [Cd(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, m, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + u : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(un).join(`
`), d = [Cd(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, m, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + l : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + u : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Mr ? "#define TONE_MAPPING" : "", t.toneMapping !== Mr ? Ze.tonemapping_pars_fragment : "", t.toneMapping !== Mr ? BS("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Ze.colorspace_pars_fragment, FS("linearToOutputTexel", t.outputColorSpace), zS(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(un).join(`
`)), n = Lh(n), n = Ed(n, t), n = Ad(n, t), o = Lh(o), o = Ed(o, t), o = Ad(o, t), n = Rd(n), o = Rd(o), t.isRawShaderMaterial !== !0 && (f = `#version 300 es
`, v = [p, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + v, d = ["#define varying in", t.glslVersion === Vu ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Vu ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + d);
  const y = f + v + n, E = f + d + o, S = bd(a, a.VERTEX_SHADER, y), T = bd(a, a.FRAGMENT_SHADER, E);
  a.attachShader(g, S), a.attachShader(g, T), t.index0AttributeName !== void 0 ? a.bindAttribLocation(g, 0, t.index0AttributeName) : t.hasPositionAttribute === !0 && a.bindAttribLocation(g, 0, "position"), a.linkProgram(g);
  function b(I) {
    if (i.debug.checkShaderErrors) {
      const G = a.getProgramInfoLog(g) || "", j = a.getShaderInfoLog(S) || "", F = a.getShaderInfoLog(T) || "", V = G.trim(), P = j.trim(), B = F.trim();
      let O = !0, R = !0;
      if (a.getProgramParameter(g, a.LINK_STATUS) === !1) if (O = !1, typeof i.debug.onShaderError == "function") i.debug.onShaderError(a, g, S, T);
      else {
        const D = Td(a, S, "vertex"), W = Td(a, T, "fragment");
        ct("WebGLProgram: Shader Error " + a.getError() + " - VALIDATE_STATUS " + a.getProgramParameter(g, a.VALIDATE_STATUS) + `

Material Name: ` + I.name + `
Material Type: ` + I.type + `

Program Info Log: ` + V + `
` + D + `
` + W);
      }
      else V !== "" ? je("WebGLProgram: Program Info Log:", V) : (P === "" || B === "") && (R = !1);
      R && (I.diagnostics = { runnable: O, programLog: V, vertexShader: { log: P, prefix: v }, fragmentShader: { log: B, prefix: d } });
    }
    a.deleteShader(S), a.deleteShader(T), _ = new Bo(a, g), w = VS(a, g);
  }
  let _;
  this.getUniforms = function() {
    return _ === void 0 && b(this), _;
  };
  let w;
  this.getAttributes = function() {
    return w === void 0 && b(this), w;
  };
  let U = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return U === !1 && (U = a.getProgramParameter(g, IS)), U;
  }, this.destroy = function() {
    r.releaseStatesOfProgram(this), a.deleteProgram(g), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = DS++, this.cacheKey = e, this.usedTimes = 1, this.program = g, this.vertexShader = S, this.fragmentShader = T, this;
}
let tx = 0;
class ix {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, r) {
    const a = this._getShaderCacheForMaterial(e);
    return a.has(t) === !1 && (a.add(t), t.usedTimes++), a.has(r) === !1 && (a.add(r), r.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const r of t) r.usedTimes--, r.usedTimes === 0 && this.shaderCache.delete(r.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let r = t.get(e);
    return r === void 0 && (r = /* @__PURE__ */ new Set(), t.set(e, r)), r;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let r = t.get(e);
    return r === void 0 && (r = new rx(e), t.set(e, r)), r;
  }
}
class rx {
  constructor(e) {
    this.id = tx++, this.code = e, this.usedTimes = 0;
  }
}
function ax(i) {
  return i === _a || i === el || i === tl;
}
function sx(i, e, t, r, a, s) {
  const n = new gf(), o = new ix(), u = /* @__PURE__ */ new Set(), l = [], c = /* @__PURE__ */ new Map(), h = r.logarithmicDepthBuffer, p = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function m(_) {
    return u.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function g(_, w, U, I, G, j) {
    const F = I.fog, V = G.geometry, P = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? I.environment : null, B = _.isMeshStandardMaterial || _.isMeshLambertMaterial && !_.envMap || _.isMeshPhongMaterial && !_.envMap, O = e.get(_.envMap || P, B), R = p[_.type];
    let D = r.precision;
    _.precision !== null && (D = r.getMaxPrecision(_.precision), D !== _.precision && je("WebGLProgram.getParameters:", _.precision, "not supported, using", D, "instead."));
    const W = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color, re = W !== void 0 ? W.length : 0;
    let ee = 0;
    V.morphAttributes.position !== void 0 && (ee = 1), V.morphAttributes.normal !== void 0 && (ee = 2), V.morphAttributes.color !== void 0 && (ee = 3);
    let ie, Z, pe, Re;
    if (R) {
      const be = er[R];
      ie = be.vertexShader, Z = be.fragmentShader;
    } else {
      ie = _.vertexShader, Z = _.fragmentShader;
      const be = o.getVertexShaderStage(_), et = o.getFragmentShaderStage(_);
      o.update(_, be, et), pe = be.id, Re = et.id;
    }
    const Pe = i.getRenderTarget(), ue = i.state.buffers.depth.getReversed(), Ne = G.isInstancedMesh === !0, Qe = G.isBatchedMesh === !0, ze = !!_.map, Xe = !!_.matcap, Tt = !!O, xt = Tt && O.isPMREMTexture === !0, Ut = !!_.aoMap, pt = !!_.lightMap, Gt = !!_.bumpMap && _.wireframe === !1, ht = !!_.normalMap, $t = !!_.displacementMap, Mt = !!_.emissiveMap, Ft = !!_.metalnessMap, Vt = !!_.roughnessMap, Wt = _.anisotropy > 0, N = _.clearcoat > 0, Q = _.diffuseRoughness > 0, De = _.dispersion > 0, gt = _.retroreflectivity > 0, ve = _.iridescence > 0, Et = _.sheen > 0, ke = _.transmission > 0, He = Wt && !!_.anisotropyMap, C = N && !!_.clearcoatMap, x = N && !!_.clearcoatNormalMap, X = N && !!_.clearcoatRoughnessMap, oe = Q && !!_.diffuseRoughnessMap, te = ve && !!_.iridescenceMap, ye = ve && !!_.iridescenceThicknessMap, _e = Et && !!_.sheenColorMap, H = Et && !!_.sheenRoughnessMap, se = !!_.specularMap, we = !!_.specularColorMap, Ie = !!_.specularIntensityMap, L = ke && !!_.transmissionMap, ce = ke && !!_.thicknessMap, le = !!_.gradientMap, fe = !!_.alphaMap, Te = _.alphaTest > 0, Se = !!_.alphaHash, de = !!_.extensions;
    let Ce = Mr;
    _.toneMapped && (Pe === null || Pe.isXRRenderTarget === !0) && (Ce = i.toneMapping);
    const $e = xt ? O.isCompressedCubeTexture ? O.image[0].mipmaps : O.mipmaps : null, Fe = { shaderID: R, shaderType: _.type, shaderName: _.name, vertexShader: ie, fragmentShader: Z, defines: _.defines, customVertexShaderID: pe, customFragmentShaderID: Re, isRawShaderMaterial: _.isRawShaderMaterial === !0, glslVersion: _.glslVersion, precision: D, batching: Qe, batchingColor: Qe && G._colorsTexture !== null, instancing: Ne, instancingColor: Ne && G.instanceColor !== null, instancingMorph: Ne && G.morphTexture !== null, outputColorSpace: Pe === null ? i.outputColorSpace : Pe.isXRRenderTarget === !0 ? Pe.texture.colorSpace : at.workingColorSpace, alphaToCoverage: !!_.alphaToCoverage, map: ze, matcap: Xe, envMap: Tt, envMapMode: Tt && O.mapping, envMapPMREM: xt, envMapMaxLod: xt ? $e.length - 1 : null, envMapSize: xt ? $e[0].width : null, aoMap: Ut, lightMap: pt, bumpMap: Gt, normalMap: ht, displacementMap: $t, emissiveMap: Mt, normalMapObjectSpace: ht && _.normalMapType === Zg, normalMapTangentSpace: ht && _.normalMapType === il, packedNormalMap: ht && _.normalMapType === il && ax(_.normalMap.format), metalnessMap: Ft, roughnessMap: Vt, anisotropy: Wt, anisotropyMap: He, clearcoat: N, clearcoatMap: C, clearcoatNormalMap: x, clearcoatRoughnessMap: X, diffuseRoughness: Q, diffuseRoughnessMap: oe, dispersion: De, retroreflection: gt, iridescence: ve, iridescenceMap: te, iridescenceThicknessMap: ye, sheen: Et, sheenColorMap: _e, sheenRoughnessMap: H, specularMap: se, specularColorMap: we, specularIntensityMap: Ie, transmission: ke, transmissionMap: L, thicknessMap: ce, gradientMap: le, opaque: _.transparent === !1 && _.blending === vn && _.alphaToCoverage === !1, alphaMap: fe, alphaTest: Te, alphaHash: Se, combine: _.combine, mapUv: ze && m(_.map.channel), aoMapUv: Ut && m(_.aoMap.channel), lightMapUv: pt && m(_.lightMap.channel), bumpMapUv: Gt && m(_.bumpMap.channel), normalMapUv: ht && m(_.normalMap.channel), displacementMapUv: $t && m(_.displacementMap.channel), emissiveMapUv: Mt && m(_.emissiveMap.channel), metalnessMapUv: Ft && m(_.metalnessMap.channel), roughnessMapUv: Vt && m(_.roughnessMap.channel), anisotropyMapUv: He && m(_.anisotropyMap.channel), clearcoatMapUv: C && m(_.clearcoatMap.channel), clearcoatNormalMapUv: x && m(_.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: X && m(_.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: oe && m(_.diffuseRoughnessMap.channel), iridescenceMapUv: te && m(_.iridescenceMap.channel), iridescenceThicknessMapUv: ye && m(_.iridescenceThicknessMap.channel), sheenColorMapUv: _e && m(_.sheenColorMap.channel), sheenRoughnessMapUv: H && m(_.sheenRoughnessMap.channel), specularMapUv: se && m(_.specularMap.channel), specularColorMapUv: we && m(_.specularColorMap.channel), specularIntensityMapUv: Ie && m(_.specularIntensityMap.channel), transmissionMapUv: L && m(_.transmissionMap.channel), thicknessMapUv: ce && m(_.thicknessMap.channel), alphaMapUv: fe && m(_.alphaMap.channel), vertexTangents: !!V.attributes.tangent && (ht || Wt), vertexNormals: !!V.attributes.normal, vertexColors: _.vertexColors, vertexAlphas: _.vertexColors === !0 && !!V.attributes.color && V.attributes.color.itemSize === 4, pointsUvs: G.isPoints === !0 && !!V.attributes.uv && (ze || fe), fog: !!F, useFog: _.fog === !0, fogExp2: !!F && F.isFogExp2, flatShading: _.wireframe === !1 && (_.flatShading === !0 || V.attributes.normal === void 0 && ht === !1 && (_.isMeshLambertMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isMeshPhysicalMaterial)), sizeAttenuation: _.sizeAttenuation === !0, logarithmicDepthBuffer: h, reversedDepthBuffer: ue, skinning: G.isSkinnedMesh === !0, hasPositionAttribute: V.attributes.position !== void 0, morphTargets: V.morphAttributes.position !== void 0, morphNormals: V.morphAttributes.normal !== void 0, morphColors: V.morphAttributes.color !== void 0, morphTargetsCount: re, morphTextureStride: ee, numSunLights: w.sun.length, numDirLights: w.directional.length, numPointLights: w.point.length, numSpotLights: w.spot.length, numSpotLightMaps: w.spotLightMap.length, numRectAreaLights: w.rectArea.length, numHemiLights: w.hemi.length, numSunLightShadows: w.sunShadowMap.length, numDirLightShadows: w.directionalShadowMap.length, numPointLightShadows: w.pointShadowMap.length, numSpotLightShadows: w.spotShadowMap.length, numSpotLightShadowsWithMaps: w.numSpotLightShadowsWithMaps, numLightProbeGrids: j.filter((be) => be.texture !== null).length, numClippingPlanes: s.numPlanes, numClipIntersection: s.numIntersection, dithering: _.dithering, shadowMapEnabled: i.shadowMap.enabled && U.length > 0, shadowMapType: i.shadowMap.type, toneMapping: Ce, decodeVideoTexture: ze && _.map.isVideoTexture === !0 && at.getTransfer(_.map.colorSpace) === dt, decodeVideoTextureEmissive: Mt && _.emissiveMap.isVideoTexture === !0 && at.getTransfer(_.emissiveMap.colorSpace) === dt, premultipliedAlpha: _.premultipliedAlpha, doubleSided: _.side === ir, flipSided: _.side === pi, useDepthPacking: _.depthPacking >= 0, depthPacking: _.depthPacking || 0, index0AttributeName: _.index0AttributeName, extensionClipCullDistance: de && _.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (de && _.extensions.multiDraw === !0 || Qe) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: _.customProgramCacheKey() };
    return Fe.vertexUv1s = u.has(1), Fe.vertexUv2s = u.has(2), Fe.vertexUv3s = u.has(3), u.clear(), Fe;
  }
  function v(_) {
    const w = [];
    if (_.shaderID ? w.push(_.shaderID) : (w.push(_.customVertexShaderID), w.push(_.customFragmentShaderID)), _.defines !== void 0) for (const U in _.defines) w.push(U), w.push(_.defines[U]);
    return _.isRawShaderMaterial === !1 && (d(w, _), f(w, _)), w.push(_.customProgramCacheKey), w.join();
  }
  function d(_, w) {
    _.push(w.precision), _.push(w.outputColorSpace), _.push(w.envMapMode), _.push(w.envMapPMREM), _.push(w.envMapMaxLod), _.push(w.envMapSize), _.push(w.mapUv), _.push(w.alphaMapUv), _.push(w.lightMapUv), _.push(w.aoMapUv), _.push(w.bumpMapUv), _.push(w.normalMapUv), _.push(w.displacementMapUv), _.push(w.emissiveMapUv), _.push(w.metalnessMapUv), _.push(w.roughnessMapUv), _.push(w.anisotropyMapUv), _.push(w.clearcoatMapUv), _.push(w.clearcoatNormalMapUv), _.push(w.clearcoatRoughnessMapUv), _.push(w.diffuseRoughnessMapUv), _.push(w.iridescenceMapUv), _.push(w.iridescenceThicknessMapUv), _.push(w.sheenColorMapUv), _.push(w.sheenRoughnessMapUv), _.push(w.specularMapUv), _.push(w.specularColorMapUv), _.push(w.specularIntensityMapUv), _.push(w.transmissionMapUv), _.push(w.thicknessMapUv), _.push(w.combine), _.push(w.fogExp2), _.push(w.sizeAttenuation), _.push(w.morphTargetsCount), _.push(w.numSunLights), _.push(w.numDirLights), _.push(w.numPointLights), _.push(w.numSpotLights), _.push(w.numSpotLightMaps), _.push(w.numHemiLights), _.push(w.numRectAreaLights), _.push(w.numSunLightShadows), _.push(w.numDirLightShadows), _.push(w.numPointLightShadows), _.push(w.numSpotLightShadows), _.push(w.numSpotLightShadowsWithMaps), _.push(w.numLightProbeGrids), _.push(w.shadowMapType), _.push(w.toneMapping), _.push(w.numClippingPlanes), _.push(w.numClipIntersection), _.push(w.depthPacking);
  }
  function f(_, w) {
    n.disableAll(), w.instancing && n.enable(0), w.instancingColor && n.enable(1), w.instancingMorph && n.enable(2), w.matcap && n.enable(3), w.envMap && n.enable(4), w.normalMapObjectSpace && n.enable(5), w.normalMapTangentSpace && n.enable(6), w.clearcoat && n.enable(7), w.iridescence && n.enable(8), w.alphaTest && n.enable(9), w.vertexColors && n.enable(10), w.vertexAlphas && n.enable(11), w.vertexUv1s && n.enable(12), w.vertexUv2s && n.enable(13), w.vertexUv3s && n.enable(14), w.vertexTangents && n.enable(15), w.anisotropy && n.enable(16), w.alphaHash && n.enable(17), w.batching && n.enable(18), w.dispersion && n.enable(19), w.retroreflection && n.enable(24), w.diffuseRoughness && n.enable(25), w.batchingColor && n.enable(20), w.gradientMap && n.enable(21), w.packedNormalMap && n.enable(22), w.vertexNormals && n.enable(23), _.push(n.mask), n.disableAll(), w.fog && n.enable(0), w.useFog && n.enable(1), w.flatShading && n.enable(2), w.logarithmicDepthBuffer && n.enable(3), w.reversedDepthBuffer && n.enable(4), w.skinning && n.enable(5), w.morphTargets && n.enable(6), w.morphNormals && n.enable(7), w.morphColors && n.enable(8), w.premultipliedAlpha && n.enable(9), w.shadowMapEnabled && n.enable(10), w.doubleSided && n.enable(11), w.flipSided && n.enable(12), w.useDepthPacking && n.enable(13), w.dithering && n.enable(14), w.transmission && n.enable(15), w.sheen && n.enable(16), w.opaque && n.enable(17), w.pointsUvs && n.enable(18), w.decodeVideoTexture && n.enable(19), w.decodeVideoTextureEmissive && n.enable(20), w.alphaToCoverage && n.enable(21), w.numLightProbeGrids > 0 && n.enable(22), w.hasPositionAttribute && n.enable(23), _.push(n.mask);
  }
  function y(_) {
    const w = p[_.type];
    let U;
    if (w) {
      const I = er[w];
      U = Tf.clone(I.uniforms);
    } else U = _.uniforms;
    return U;
  }
  function E(_, w) {
    let U = c.get(w);
    return U !== void 0 ? ++U.usedTimes : (U = new ex(i, w, _, a), l.push(U), c.set(w, U)), U;
  }
  function S(_) {
    if (--_.usedTimes === 0) {
      const w = l.indexOf(_);
      l[w] = l[l.length - 1], l.pop(), c.delete(_.cacheKey), _.destroy();
    }
  }
  function T(_) {
    o.remove(_);
  }
  function b() {
    o.dispose();
  }
  return { getParameters: g, getProgramCacheKey: v, getUniforms: y, acquireProgram: E, releaseProgram: S, releaseShaderCache: T, programs: l, dispose: b };
}
function nx() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n) {
    return i.has(n);
  }
  function t(n) {
    let o = i.get(n);
    return o === void 0 && (o = {}, i.set(n, o)), o;
  }
  function r(n) {
    i.delete(n);
  }
  function a(n, o, u) {
    i.get(n)[o] = u;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: r, update: a, dispose: s };
}
function ox(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.materialVariant !== e.materialVariant ? i.materialVariant - e.materialVariant : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function Pd(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function Ld() {
  const i = [];
  let e = 0;
  const t = [], r = [], a = [];
  function s() {
    e = 0, t.length = 0, r.length = 0, a.length = 0;
  }
  function n(p) {
    let m = 0;
    return p.isInstancedMesh && (m += 2), p.isSkinnedMesh && (m += 1), m;
  }
  function o(p, m, g, v, d, f) {
    let y = i[e];
    return y === void 0 ? (y = { id: p.id, object: p, geometry: m, material: g, materialVariant: n(p), groupOrder: v, renderOrder: p.renderOrder, z: d, group: f }, i[e] = y) : (y.id = p.id, y.object = p, y.geometry = m, y.material = g, y.materialVariant = n(p), y.groupOrder = v, y.renderOrder = p.renderOrder, y.z = d, y.group = f), e++, y;
  }
  function u(p, m, g, v, d, f, y) {
    y.reversedDepth === !0 && (d = -d);
    const E = o(p, m, g, v, d, f);
    g.transmission > 0 ? r.push(E) : g.transparent === !0 ? a.push(E) : t.push(E);
  }
  function l(p, m, g, v, d, f) {
    const y = o(p, m, g, v, d, f);
    g.transmission > 0 ? r.unshift(y) : g.transparent === !0 ? a.unshift(y) : t.unshift(y);
  }
  function c(p, m) {
    t.length > 1 && t.sort(p || ox), r.length > 1 && r.sort(m || Pd), a.length > 1 && a.sort(m || Pd);
  }
  function h() {
    for (let p = e, m = i.length; p < m; p++) {
      const g = i[p];
      if (g.id === null) break;
      g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null;
    }
  }
  return { opaque: t, transmissive: r, transparent: a, init: s, push: u, unshift: l, finish: h, sort: c };
}
function lx() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(r, a) {
    const s = i.get(r);
    let n;
    return s === void 0 ? (n = new Ld(), i.set(r, [n])) : a >= s.length ? (n = new Ld(), s.push(n)) : n = s[a], n;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function cx() {
  const i = {};
  return { get: function(e) {
    if (i[e.id] !== void 0) return i[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { direction: new $(), color: new We() };
        break;
      case "SpotLight":
        t = { position: new $(), direction: new $(), color: new We(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new $(), color: new We(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new $(), skyColor: new We(), groundColor: new We() };
        break;
      case "RectAreaLight":
        t = { color: new We(), position: new $(), halfWidth: new $(), halfHeight: new $() };
        break;
    }
    return i[e.id] = t, t;
  } };
}
function hx() {
  const i = {};
  return { get: function(e) {
    if (i[e.id] !== void 0) return i[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i[e.id] = t, t;
  } };
}
let ux = 0;
function dx(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function px(i) {
  const e = new cx(), t = hx(), r = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1 }, ambient: [0, 0, 0], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0 }, a = new $(), s = new mt(), n = new mt();
  function o(l) {
    let c = 0, h = 0, p = 0, m = 0, g = 0, v = 0, d = 0, f = 0, y = 0, E = 0, S = 0, T = 0, b = 0, _ = 0, w = 0, U = 0;
    l.sort(dx);
    for (let G = 0, j = l.length; G < j; G++) {
      const F = l[G], V = F.color, P = F.intensity, B = F.distance;
      let O = null;
      if (F.shadow && F.shadow.map && (F.shadow.map.texture.format === _a ? O = F.shadow.map.texture : O = F.shadow.map.depthTexture || F.shadow.map.texture), F.isAmbientLight) c += V.r * P, h += V.g * P, p += V.b * P;
      else if (F.isSunLight) {
        const R = e.get(F);
        if (R.color.copy(F.color).multiplyScalar(F.intensity), F.castShadow) {
          const D = F.shadow, W = t.get(F);
          W.shadowIntensity = D.intensity, W.shadowBias = D.bias, W.shadowNormalBias = D.normalBias, W.shadowRadius = D.radius, W.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()), r.sunShadow[g] = W, r.sunShadowMap[g] = O;
          const re = D.getViewportCount();
          for (let ee = 0; ee < re; ee++) r.sunShadowMatrix[v + ee] = D.getMatrix(ee), r.sunShadowCascade[v + ee] = D._cascadeData[ee];
          v += re, g++;
        }
        r.sun[m] = R, m++;
      } else if (F.isDirectionalLight) {
        const R = e.get(F);
        if (R.color.copy(F.color).multiplyScalar(F.intensity), F.castShadow) {
          const D = F.shadow, W = t.get(F);
          W.shadowIntensity = D.intensity, W.shadowBias = D.bias, W.shadowNormalBias = D.normalBias, W.shadowRadius = D.radius, W.shadowMapSize = D.mapSize, r.directionalShadow[d] = W, r.directionalShadowMap[d] = O, r.directionalShadowMatrix[d] = F.shadow.matrix, T++;
        }
        r.directional[d] = R, d++;
      } else if (F.isSpotLight) {
        const R = e.get(F);
        R.position.setFromMatrixPosition(F.matrixWorld), R.color.copy(V).multiplyScalar(P), R.distance = B, R.coneCos = Math.cos(F.angle), R.penumbraCos = Math.cos(F.angle * (1 - F.penumbra)), R.decay = F.decay, r.spot[y] = R;
        const D = F.shadow;
        if (F.map && (r.spotLightMap[w] = F.map, w++, D.updateMatrices(F), F.castShadow && U++), r.spotLightMatrix[y] = D.matrix, F.castShadow) {
          const W = t.get(F);
          W.shadowIntensity = D.intensity, W.shadowBias = D.bias, W.shadowNormalBias = D.normalBias, W.shadowRadius = D.radius, W.shadowMapSize = D.mapSize, r.spotShadow[y] = W, r.spotShadowMap[y] = O, _++;
        }
        y++;
      } else if (F.isRectAreaLight) {
        const R = e.get(F);
        R.color.copy(V).multiplyScalar(P), R.halfWidth.set(F.width * 0.5, 0, 0), R.halfHeight.set(0, F.height * 0.5, 0), r.rectArea[E] = R, E++;
      } else if (F.isPointLight) {
        const R = e.get(F);
        if (R.color.copy(F.color).multiplyScalar(F.intensity), R.distance = F.distance, R.decay = F.decay, F.castShadow) {
          const D = F.shadow, W = t.get(F);
          W.shadowIntensity = D.intensity, W.shadowBias = D.bias, W.shadowNormalBias = D.normalBias, W.shadowRadius = D.radius, W.shadowMapSize = D.mapSize, W.shadowCameraNear = D.camera.near, W.shadowCameraFar = D.camera.far, r.pointShadow[f] = W, r.pointShadowMap[f] = O, r.pointShadowMatrix[f] = F.shadow.matrix, b++;
        }
        r.point[f] = R, f++;
      } else if (F.isHemisphereLight) {
        const R = e.get(F);
        R.skyColor.copy(F.color).multiplyScalar(P), R.groundColor.copy(F.groundColor).multiplyScalar(P), r.hemi[S] = R, S++;
      }
    }
    E > 0 && (i.has("OES_texture_float_linear") === !0 ? (r.rectAreaLTC1 = Ae.LTC_FLOAT_1, r.rectAreaLTC2 = Ae.LTC_FLOAT_2) : (r.rectAreaLTC1 = Ae.LTC_HALF_1, r.rectAreaLTC2 = Ae.LTC_HALF_2)), r.ambient[0] = c, r.ambient[1] = h, r.ambient[2] = p;
    const I = r.hash;
    (I.sunLength !== m || I.directionalLength !== d || I.pointLength !== f || I.spotLength !== y || I.rectAreaLength !== E || I.hemiLength !== S || I.numSunShadows !== g || I.numDirectionalShadows !== T || I.numPointShadows !== b || I.numSpotShadows !== _ || I.numSpotMaps !== w) && (r.sun.length = m, r.directional.length = d, r.spot.length = y, r.rectArea.length = E, r.point.length = f, r.hemi.length = S, r.sunShadow.length = g, r.sunShadowMap.length = g, r.sunShadowMatrix.length = v, r.sunShadowCascade.length = v, r.directionalShadow.length = T, r.directionalShadowMap.length = T, r.directionalShadowMatrix.length = T, r.pointShadow.length = b, r.pointShadowMap.length = b, r.pointShadowMatrix.length = b, r.spotShadow.length = _, r.spotShadowMap.length = _, r.spotLightMatrix.length = _ + w - U, r.spotLightMap.length = w, r.numSpotLightShadowsWithMaps = U, I.sunLength = m, I.directionalLength = d, I.pointLength = f, I.spotLength = y, I.rectAreaLength = E, I.hemiLength = S, I.numSunShadows = g, I.numDirectionalShadows = T, I.numPointShadows = b, I.numSpotShadows = _, I.numSpotMaps = w, r.version = ux++);
  }
  function u(l, c) {
    let h = 0, p = 0, m = 0, g = 0, v = 0, d = 0;
    const f = c.matrixWorldInverse;
    for (let y = 0, E = l.length; y < E; y++) {
      const S = l[y];
      if (S.isSunLight) {
        const T = r.sun[h];
        T.direction.setFromMatrixPosition(S.matrixWorld), T.direction.transformDirection(f), h++;
      } else if (S.isDirectionalLight) {
        const T = r.directional[p];
        T.direction.setFromMatrixPosition(S.matrixWorld), a.setFromMatrixPosition(S.target.matrixWorld), T.direction.sub(a), T.direction.transformDirection(f), p++;
      } else if (S.isSpotLight) {
        const T = r.spot[g];
        T.position.setFromMatrixPosition(S.matrixWorld), T.position.applyMatrix4(f), T.direction.setFromMatrixPosition(S.matrixWorld), a.setFromMatrixPosition(S.target.matrixWorld), T.direction.sub(a), T.direction.transformDirection(f), g++;
      } else if (S.isRectAreaLight) {
        const T = r.rectArea[v];
        T.position.setFromMatrixPosition(S.matrixWorld), T.position.applyMatrix4(f), n.identity(), s.copy(S.matrixWorld), s.premultiply(f), n.extractRotation(s), T.halfWidth.set(S.width * 0.5, 0, 0), T.halfHeight.set(0, S.height * 0.5, 0), T.halfWidth.applyMatrix4(n), T.halfHeight.applyMatrix4(n), v++;
      } else if (S.isPointLight) {
        const T = r.point[m];
        T.position.setFromMatrixPosition(S.matrixWorld), T.position.applyMatrix4(f), m++;
      } else if (S.isHemisphereLight) {
        const T = r.hemi[d];
        T.direction.setFromMatrixPosition(S.matrixWorld), T.direction.transformDirection(f), d++;
      }
    }
  }
  return { setup: o, setupView: u, state: r };
}
function Nd(i) {
  const e = new px(i), t = [], r = [], a = [];
  function s(h) {
    c.camera = h, t.length = 0, r.length = 0, a.length = 0;
  }
  function n(h) {
    h.isLightProbeGrid ? a.push(h) : t.push(h);
  }
  function o(h) {
    r.push(h);
  }
  function u() {
    e.setup(t), a.sort((h, p) => h.priority - p.priority || h.id - p.id);
  }
  function l(h) {
    e.setupView(t, h);
  }
  const c = { lightsArray: t, shadowsArray: r, lightProbeGridArray: a, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: s, state: c, setupLights: u, setupLightsView: l, pushLight: n, pushShadow: o };
}
function fx(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(a, s = 0) {
    const n = e.get(a);
    let o;
    return n === void 0 ? (o = new Nd(i), e.set(a, [o])) : s >= n.length ? (o = new Nd(i), n.push(o)) : o = n[s], o;
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: r };
}
class mx extends Tr {
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = $g, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class gx extends Tr {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const vx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}
`, _x = `
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );

	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );

}
`, yx = [new $(1, 0, 0), new $(-1, 0, 0), new $(0, 1, 0), new $(0, -1, 0), new $(0, 0, 1), new $(0, 0, -1)], Sx = [new $(0, -1, 0), new $(0, -1, 0), new $(0, 0, 1), new $(0, 0, -1), new $(0, -1, 0), new $(0, -1, 0)], Id = new mt(), Xs = new $(), ac = new $();
function xx(i, e, t) {
  let r = new An();
  const a = new Ke(), s = new Ke(), n = new wt(), o = new mx(), u = new gx(), l = {}, c = t.maxTextureSize, h = { [Xr]: pi, [pi]: Xr, [ir]: ir }, p = new Yr({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Ke() }, radius: { value: 4 } }, vertexShader: vx, fragmentShader: _x }), m = p.clone();
  m.defines.HORIZONTAL_PASS = 1;
  const g = new Di();
  g.setAttribute("position", new Wr(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const v = new Ii(g, p), d = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = ps;
  let f = this.type;
  this.render = function(b, _, w) {
    if (d.enabled === !1 || d.autoUpdate === !1 && d.needsUpdate === !1 || b.length === 0) return;
    this.type === Gc && (je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = ps);
    const U = i.getRenderTarget(), I = i.getActiveCubeFace(), G = i.getActiveMipmapLevel(), j = i.state;
    j.setBlending(fs), j.buffers.depth.getReversed() === !0 ? j.buffers.color.setClear(0, 0, 0, 0) : j.buffers.color.setClear(1, 1, 1, 1), j.buffers.depth.setTest(!0), j.setScissorTest(!1);
    const F = f !== this.type;
    F && _.traverse(function(V) {
      V.material && (Array.isArray(V.material) ? V.material.forEach((P) => P.needsUpdate = !0) : V.material.needsUpdate = !0);
    });
    for (let V = 0, P = b.length; V < P; V++) {
      const B = b[V], O = B.shadow;
      if (O === void 0) {
        je("WebGLShadowMap:", B, "has no shadow.");
        continue;
      }
      if (O.autoUpdate === !1 && O.needsUpdate === !1) continue;
      a.copy(O.mapSize);
      const R = O.getFrameExtents();
      a.multiply(R), s.copy(O.mapSize), (a.x > c || a.y > c) && (a.x > c && (s.x = Math.floor(c / R.x), a.x = s.x * R.x, O.mapSize.x = s.x), a.y > c && (s.y = Math.floor(c / R.y), a.y = s.y * R.y, O.mapSize.y = s.y));
      const D = i.state.buffers.depth.getReversed();
      if (O.camera._reversedDepth = D, O.map === null || F === !0) {
        if (O.map !== null && (O.map.depthTexture !== null && (O.map.depthTexture.dispose(), O.map.depthTexture = null), O.map.dispose()), this.type === hn) {
          if (B.isPointLight) {
            je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          O.map = new Ni(a.x, a.y, { format: _a, type: sr, minFilter: fi, magFilter: fi, generateMipmaps: !1 }), O.map.texture.name = B.name + ".shadowMap", O.map.depthTexture = new bs(a.x, a.y, Pi), O.map.depthTexture.name = B.name + ".shadowMapDepth", O.map.depthTexture.format = wr, O.map.depthTexture.compareFunction = null, O.map.depthTexture.minFilter = Pt, O.map.depthTexture.magFilter = Pt;
        } else B.isPointLight ? (O.map = new hu(a.x), O.map.depthTexture = new If(a.x, ar)) : (O.map = new Ni(a.x, a.y), O.map.depthTexture = new bs(a.x, a.y, ar)), O.map.depthTexture.name = B.name + ".shadowMap", O.map.depthTexture.format = wr, this.type === ps ? (O.map.depthTexture.compareFunction = D ? hf : cf, O.map.depthTexture.minFilter = fi, O.map.depthTexture.magFilter = fi) : (O.map.depthTexture.compareFunction = null, O.map.depthTexture.minFilter = Pt, O.map.depthTexture.magFilter = Pt);
        O.camera.updateProjectionMatrix();
      }
      O.map.isWebGLCubeRenderTarget !== !0 && (O.map.width !== a.x || O.map.height !== a.y) && O.map.setSize(a.x, a.y);
      const W = O.map.isWebGLCubeRenderTarget ? 6 : O.getViewportCount();
      B.isPointLight !== !0 && O.updateMatrices(B, w);
      const re = (O.camera.layers.mask & 4294967294) !== 0 ? O.camera.layers : w.layers;
      for (let ee = 0; ee < W; ee++) {
        const ie = O.getCamera(ee);
        if (B.isPointLight) {
          const Z = O.camera, pe = O.matrix, Re = B.distance || Z.far;
          Re !== Z.far && (Z.far = Re, Z.updateProjectionMatrix()), Xs.setFromMatrixPosition(B.matrixWorld), Z.position.copy(Xs), ac.copy(Z.position), ac.add(yx[ee]), Z.up.copy(Sx[ee]), Z.lookAt(ac), Z.updateMatrixWorld(), pe.makeTranslation(-Xs.x, -Xs.y, -Xs.z), Id.multiplyMatrices(Z.projectionMatrix, Z.matrixWorldInverse), O._frustum.setFromProjectionMatrix(Id, Z.coordinateSystem, Z.reversedDepth);
        }
        if (O.map.isWebGLCubeRenderTarget) i.setRenderTarget(O.map, ee), i.clear();
        else {
          ee === 0 && (i.setRenderTarget(O.map), i.clear());
          const Z = O.getViewport(ee);
          n.set(s.x * Z.x, s.y * Z.y, s.x * Z.z, s.y * Z.w), j.viewport(n);
        }
        r = O.getFrustum(ee), S(_, w, ie, B, re, this.type);
      }
      O.isPointLightShadow !== !0 && this.type === hn && y(O, w), O.needsUpdate = !1;
    }
    f = this.type, d.needsUpdate = !1, i.setRenderTarget(U, I, G);
  };
  function y(b, _) {
    const w = e.update(v);
    p.defines.VSM_SAMPLES !== b.blurSamples && (p.defines.VSM_SAMPLES = b.blurSamples, m.defines.VSM_SAMPLES = b.blurSamples, p.needsUpdate = !0, m.needsUpdate = !0), b.mapPass === null ? b.mapPass = new Ni(a.x, a.y, { format: _a, type: sr }) : (b.mapPass.width !== b.map.width || b.mapPass.height !== b.map.height) && b.mapPass.setSize(b.map.width, b.map.height), p.uniforms.shadow_pass.value = b.map.depthTexture, p.uniforms.resolution.value.set(b.map.width, b.map.height), p.uniforms.radius.value = b.radius, i.setRenderTarget(b.mapPass), i.clear(), i.renderBufferDirect(_, null, w, p, v, null), m.uniforms.shadow_pass.value = b.mapPass.texture, m.uniforms.resolution.value.set(b.map.width, b.map.height), m.uniforms.radius.value = b.radius, i.setRenderTarget(b.map), i.clear(), i.renderBufferDirect(_, null, w, m, v, null);
  }
  function E(b, _, w, U) {
    let I = null;
    const G = w.isPointLight === !0 ? b.customDistanceMaterial : b.customDepthMaterial;
    if (G !== void 0) I = G;
    else if (I = w.isPointLight === !0 ? u : o, i.localClippingEnabled && _.clipShadows === !0 && Array.isArray(_.clippingPlanes) && _.clippingPlanes.length !== 0 || _.displacementMap && _.displacementScale !== 0 || _.alphaMap && _.alphaTest > 0 || _.map && _.alphaTest > 0 || _.alphaToCoverage === !0) {
      const j = I.uuid, F = _.uuid;
      let V = l[j];
      V === void 0 && (V = {}, l[j] = V);
      let P = V[F];
      P === void 0 && (P = I.clone(), V[F] = P, _.addEventListener("dispose", T)), I = P;
    }
    if (I.visible = _.visible, I.wireframe = _.wireframe, U === hn ? I.side = _.shadowSide !== null ? _.shadowSide : _.side : I.side = _.shadowSide !== null ? _.shadowSide : h[_.side], I.alphaMap = _.alphaMap, I.alphaTest = _.alphaToCoverage === !0 ? 0.5 : _.alphaTest, I.map = _.map, I.clipShadows = _.clipShadows, I.clippingPlanes = _.clippingPlanes, I.clipIntersection = _.clipIntersection, I.displacementMap = _.displacementMap, I.displacementScale = _.displacementScale, I.displacementBias = _.displacementBias, I.wireframeLinewidth = _.wireframeLinewidth, I.linewidth = _.linewidth, w.isPointLight === !0 && I.isMeshDistanceMaterial === !0) {
      const j = i.properties.get(I);
      j.light = w;
    }
    return I;
  }
  function S(b, _, w, U, I, G) {
    if (b.visible === !1) return;
    if (b.layers.test(I) && (b.isMesh || b.isLine || b.isPoints) && (b.castShadow || b.receiveShadow && G === hn) && (!b.frustumCulled || b.intersectsFrustum(r))) {
      b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse, b.matrixWorld);
      const F = e.update(b), V = b.material;
      if (Array.isArray(V)) {
        const P = F.groups;
        for (let B = 0, O = P.length; B < O; B++) {
          const R = P[B], D = V[R.materialIndex];
          if (D && D.visible) {
            const W = E(b, D, U, G);
            b.onBeforeShadow(i, b, _, w, F, W, R), i.renderBufferDirect(w, null, F, W, b, R), b.onAfterShadow(i, b, _, w, F, W, R);
          }
        }
      } else if (V.visible) {
        const P = E(b, V, U, G);
        b.onBeforeShadow(i, b, _, w, F, P, null), i.renderBufferDirect(w, null, F, P, b, null), b.onAfterShadow(i, b, _, w, F, P, null);
      }
    }
    const j = b.children;
    for (let F = 0, V = j.length; F < V; F++) S(j[F], _, w, U, I, G);
  }
  function T(b) {
    b.target.removeEventListener("dispose", T);
    for (const _ in l) {
      const w = l[_], U = b.target.uuid;
      U in w && (w[U].dispose(), delete w[U]);
    }
  }
}
function Mx(i, e) {
  function t() {
    let L = !1;
    const ce = new wt();
    let le = null;
    const fe = new wt(0, 0, 0, 0);
    return { setMask: function(Te) {
      le !== Te && !L && (i.colorMask(Te, Te, Te, Te), le = Te);
    }, setLocked: function(Te) {
      L = Te;
    }, setClear: function(Te, Se, de, Ce, $e) {
      $e === !0 && (Te *= Ce, Se *= Ce, de *= Ce), ce.set(Te, Se, de, Ce), fe.equals(ce) === !1 && (i.clearColor(Te, Se, de, Ce), fe.copy(ce));
    }, reset: function() {
      L = !1, le = null, fe.set(-1, 0, 0, 0);
    } };
  }
  function r() {
    let L = !1, ce = !1, le = null, fe = null, Te = null;
    return { setReversed: function(Se) {
      if (ce !== Se) {
        const de = e.get("EXT_clip_control");
        Se ? de.clipControlEXT(de.LOWER_LEFT_EXT, de.ZERO_TO_ONE_EXT) : de.clipControlEXT(de.LOWER_LEFT_EXT, de.NEGATIVE_ONE_TO_ONE_EXT), ce = Se;
        const Ce = Te;
        Te = null, this.setClear(Ce);
      }
    }, getReversed: function() {
      return ce;
    }, setTest: function(Se) {
      Se ? ue(i.DEPTH_TEST) : Ne(i.DEPTH_TEST);
    }, setMask: function(Se) {
      le !== Se && !L && (i.depthMask(Se), le = Se);
    }, setFunc: function(Se) {
      if (ce && (Se = ov[Se]), fe !== Se) {
        switch (Se) {
          case Vc:
            i.depthFunc(i.NEVER);
            break;
          case Wc:
            i.depthFunc(i.ALWAYS);
            break;
          case jc:
            i.depthFunc(i.LESS);
            break;
          case bn:
            i.depthFunc(i.LEQUAL);
            break;
          case Xc:
            i.depthFunc(i.EQUAL);
            break;
          case qc:
            i.depthFunc(i.GEQUAL);
            break;
          case Yc:
            i.depthFunc(i.GREATER);
            break;
          case $c:
            i.depthFunc(i.NOTEQUAL);
            break;
          default:
            i.depthFunc(i.LEQUAL);
        }
        fe = Se;
      }
    }, setLocked: function(Se) {
      L = Se;
    }, setClear: function(Se) {
      Te !== Se && (Te = Se, ce && (Se = 1 - Se), i.clearDepth(Se));
    }, reset: function() {
      L = !1, le = null, fe = null, Te = null, ce = !1;
    } };
  }
  function a() {
    let L = !1, ce = null, le = null, fe = null, Te = null, Se = null, de = null, Ce = null, $e = null;
    return { setTest: function(Fe) {
      L || (Fe ? ue(i.STENCIL_TEST) : Ne(i.STENCIL_TEST));
    }, setMask: function(Fe) {
      ce !== Fe && !L && (i.stencilMask(Fe), ce = Fe);
    }, setFunc: function(Fe, be, et) {
      (le !== Fe || fe !== be || Te !== et) && (i.stencilFunc(Fe, be, et), le = Fe, fe = be, Te = et);
    }, setOp: function(Fe, be, et) {
      (Se !== Fe || de !== be || Ce !== et) && (i.stencilOp(Fe, be, et), Se = Fe, de = be, Ce = et);
    }, setLocked: function(Fe) {
      L = Fe;
    }, setClear: function(Fe) {
      $e !== Fe && (i.clearStencil(Fe), $e = Fe);
    }, reset: function() {
      L = !1, ce = null, le = null, fe = null, Te = null, Se = null, de = null, Ce = null, $e = null;
    } };
  }
  const s = new t(), n = new r(), o = new a();
  let u = {};
  const l = /* @__PURE__ */ new WeakMap();
  let c = {}, h = {}, p = {}, m = /* @__PURE__ */ new WeakMap(), g = [], v = null, d = !1, f = null, y = null, E = null, S = null, T = null, b = null, _ = null, w = new We(0, 0, 0), U = 0, I = !1, G = null, j = null, F = null, V = null, P = null;
  const B = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let O = !1, R = 0;
  const D = i.getParameter(i.VERSION);
  D.indexOf("WebGL") !== -1 ? (R = parseFloat(/^WebGL (\d)/.exec(D)[1]), O = R >= 1) : D.indexOf("OpenGL ES") !== -1 && (R = parseFloat(/^OpenGL ES (\d)/.exec(D)[1]), O = R >= 2);
  let W = null, re = {};
  const ee = i.getParameter(i.SCISSOR_BOX), ie = i.getParameter(i.VIEWPORT), Z = new wt().fromArray(ee), pe = new wt().fromArray(ie);
  function Re(L, ce, le, fe) {
    const Te = new Uint8Array(4), Se = i.createTexture();
    i.bindTexture(L, Se), i.texParameteri(L, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(L, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let de = 0; de < le; de++) L === i.TEXTURE_3D || L === i.TEXTURE_2D_ARRAY ? i.texImage3D(ce, 0, i.RGBA, 1, 1, fe, 0, i.RGBA, i.UNSIGNED_BYTE, Te) : i.texImage2D(ce + de, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, Te);
    return Se;
  }
  const Pe = {};
  Pe[i.TEXTURE_2D] = Re(i.TEXTURE_2D, i.TEXTURE_2D, 1), Pe[i.TEXTURE_CUBE_MAP] = Re(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Pe[i.TEXTURE_2D_ARRAY] = Re(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Pe[i.TEXTURE_3D] = Re(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), n.setClear(1), o.setClear(0), ue(i.DEPTH_TEST), n.setFunc(bn), ht(!1), $t(Fu), ue(i.CULL_FACE), pt(fs);
  function ue(L) {
    c[L] !== !0 && (i.enable(L), c[L] = !0);
  }
  function Ne(L) {
    c[L] !== !1 && (i.disable(L), c[L] = !1);
  }
  function Qe(L, ce) {
    return L === i.FRAMEBUFFER ? p[i.DRAW_FRAMEBUFFER] === ce && p[i.READ_FRAMEBUFFER] === ce ? !1 : (i.bindFramebuffer(i.FRAMEBUFFER, ce), p[i.DRAW_FRAMEBUFFER] = ce, p[i.READ_FRAMEBUFFER] = ce, !0) : p[L] === ce ? !1 : (i.bindFramebuffer(L, ce), p[L] = ce, !0);
  }
  function ze(L) {
    return L === i.FRAMEBUFFER && (L = i.DRAW_FRAMEBUFFER), p[L] || null;
  }
  function Xe(L, ce) {
    let le = g, fe = !1;
    if (L) {
      le = m.get(ce), le === void 0 && (le = [], m.set(ce, le));
      const Te = L.textures;
      if (le.length !== Te.length || le[0] !== i.COLOR_ATTACHMENT0) {
        for (let Se = 0, de = Te.length; Se < de; Se++) le[Se] = i.COLOR_ATTACHMENT0 + Se;
        le.length = Te.length, fe = !0;
      }
    } else le[0] !== i.BACK && (le[0] = i.BACK, fe = !0);
    fe && i.drawBuffers(le);
  }
  function Tt(L) {
    return v !== L ? (i.useProgram(L), v = L, !0) : !1;
  }
  const xt = { [os]: i.FUNC_ADD, [Cg]: i.FUNC_SUBTRACT, [Pg]: i.FUNC_REVERSE_SUBTRACT };
  xt[Lg] = i.MIN, xt[Ng] = i.MAX;
  const Ut = { [Ig]: i.ZERO, [Dg]: i.ONE, [Og]: i.SRC_COLOR, [Xp]: i.SRC_ALPHA, [Hg]: i.SRC_ALPHA_SATURATE, [Bg]: i.DST_COLOR, [Fg]: i.DST_ALPHA, [Ug]: i.ONE_MINUS_SRC_COLOR, [qp]: i.ONE_MINUS_SRC_ALPHA, [zg]: i.ONE_MINUS_DST_COLOR, [kg]: i.ONE_MINUS_DST_ALPHA, [Gg]: i.CONSTANT_COLOR, [Vg]: i.ONE_MINUS_CONSTANT_COLOR, [Wg]: i.CONSTANT_ALPHA, [jg]: i.ONE_MINUS_CONSTANT_ALPHA };
  function pt(L, ce, le, fe, Te, Se, de, Ce, $e, Fe) {
    if (L === fs) {
      d === !0 && (Ne(i.BLEND), d = !1);
      return;
    }
    if (d === !1 && (ue(i.BLEND), d = !0), L !== Rg) {
      if (L !== f || Fe !== I) {
        if ((y !== os || T !== os) && (i.blendEquation(i.FUNC_ADD), y = os, T = os), Fe) switch (L) {
          case vn:
            i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
            break;
          case ku:
            i.blendFunc(i.ONE, i.ONE);
            break;
          case Bu:
            i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
            break;
          case zu:
            i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
            break;
          default:
            ct("WebGLState: Invalid blending: ", L);
            break;
        }
        else switch (L) {
          case vn:
            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
            break;
          case ku:
            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
            break;
          case Bu:
            ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case zu:
            ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            ct("WebGLState: Invalid blending: ", L);
            break;
        }
        E = null, S = null, b = null, _ = null, w.set(0, 0, 0), U = 0, f = L, I = Fe;
      }
      return;
    }
    Te = Te || ce, Se = Se || le, de = de || fe, (ce !== y || Te !== T) && (i.blendEquationSeparate(xt[ce], xt[Te]), y = ce, T = Te), (le !== E || fe !== S || Se !== b || de !== _) && (i.blendFuncSeparate(Ut[le], Ut[fe], Ut[Se], Ut[de]), E = le, S = fe, b = Se, _ = de), (Ce.equals(w) === !1 || $e !== U) && (i.blendColor(Ce.r, Ce.g, Ce.b, $e), w.copy(Ce), U = $e), f = L, I = !1;
  }
  function Gt(L, ce) {
    L.side === ir ? Ne(i.CULL_FACE) : ue(i.CULL_FACE);
    let le = L.side === pi;
    ce && (le = !le), ht(le), L.blending === vn && L.transparent === !1 ? pt(fs) : pt(L.blending, L.blendEquation, L.blendSrc, L.blendDst, L.blendEquationAlpha, L.blendSrcAlpha, L.blendDstAlpha, L.blendColor, L.blendAlpha, L.premultipliedAlpha), n.setFunc(L.depthFunc), n.setTest(L.depthTest), n.setMask(L.depthWrite), s.setMask(L.colorWrite);
    const fe = L.stencilWrite;
    o.setTest(fe), fe && (o.setMask(L.stencilWriteMask), o.setFunc(L.stencilFunc, L.stencilRef, L.stencilFuncMask), o.setOp(L.stencilFail, L.stencilZFail, L.stencilZPass)), Ft(L.polygonOffset, L.polygonOffsetFactor, L.polygonOffsetUnits), L.alphaToCoverage === !0 ? ue(i.SAMPLE_ALPHA_TO_COVERAGE) : Ne(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function ht(L) {
    G !== L && (L ? i.frontFace(i.CW) : i.frontFace(i.CCW), G = L);
  }
  function $t(L) {
    L !== Tg ? (ue(i.CULL_FACE), L !== j && (L === Fu ? i.cullFace(i.BACK) : L === Eg ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Ne(i.CULL_FACE), j = L;
  }
  function Mt(L) {
    L !== F && (O && i.lineWidth(L), F = L);
  }
  function Ft(L, ce, le) {
    L ? (ue(i.POLYGON_OFFSET_FILL), (V !== ce || P !== le) && (V = ce, P = le, n.getReversed() && (ce = -ce, le = -le), i.polygonOffset(ce, le))) : Ne(i.POLYGON_OFFSET_FILL);
  }
  function Vt(L) {
    L ? ue(i.SCISSOR_TEST) : Ne(i.SCISSOR_TEST);
  }
  function Wt(L) {
    L === void 0 && (L = i.TEXTURE0 + B - 1), W !== L && (i.activeTexture(L), W = L);
  }
  function N(L, ce, le) {
    le === void 0 && (W === null ? le = i.TEXTURE0 + B - 1 : le = W);
    let fe = re[le];
    fe === void 0 && (fe = { type: void 0, texture: void 0 }, re[le] = fe), (fe.type !== L || fe.texture !== ce) && (W !== le && (i.activeTexture(le), W = le), i.bindTexture(L, ce || Pe[L]), fe.type = L, fe.texture = ce);
  }
  function Q() {
    const L = re[W];
    L !== void 0 && L.type !== void 0 && (i.bindTexture(L.type, null), L.type = void 0, L.texture = void 0);
  }
  function De() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function gt() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function ve() {
    try {
      i.texSubImage2D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function Et() {
    try {
      i.texSubImage3D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function ke() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function He() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function C() {
    try {
      i.texStorage2D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function x() {
    try {
      i.texStorage3D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function X() {
    try {
      i.texImage2D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function oe() {
    try {
      i.texImage3D(...arguments);
    } catch (L) {
      ct("WebGLState:", L);
    }
  }
  function te(L) {
    return h[L] !== void 0 ? h[L] : i.getParameter(L);
  }
  function ye(L, ce) {
    h[L] !== ce && (i.pixelStorei(L, ce), h[L] = ce);
  }
  function _e(L) {
    Z.equals(L) === !1 && (i.scissor(L.x, L.y, L.z, L.w), Z.copy(L));
  }
  function H(L) {
    pe.equals(L) === !1 && (i.viewport(L.x, L.y, L.z, L.w), pe.copy(L));
  }
  function se(L, ce) {
    let le = l.get(ce);
    le === void 0 && (le = /* @__PURE__ */ new WeakMap(), l.set(ce, le));
    let fe = le.get(L);
    fe === void 0 && (fe = i.getUniformBlockIndex(ce, L.name), i.uniformBlockBinding(ce, fe, fe), le.set(L, fe));
  }
  function we(L, ce, le) {
    const fe = l.get(ce).get(L);
    u[fe] !== le && (i.bindBufferBase(i.UNIFORM_BUFFER, fe, le), u[fe] = le);
  }
  function Ie() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), n.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), i.pixelStorei(i.PACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL), i.pixelStorei(i.PACK_ROW_LENGTH, 0), i.pixelStorei(i.PACK_SKIP_PIXELS, 0), i.pixelStorei(i.PACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_ROW_LENGTH, 0), i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0), i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0), i.pixelStorei(i.UNPACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0), c = {}, h = {}, W = null, re = {}, p = {}, u = {}, m = /* @__PURE__ */ new WeakMap(), g = [], v = null, d = !1, f = null, y = null, E = null, S = null, T = null, b = null, _ = null, w = new We(0, 0, 0), U = 0, I = !1, G = null, j = null, F = null, V = null, P = null, Z.set(0, 0, i.canvas.width, i.canvas.height), pe.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), n.reset(), o.reset();
  }
  return { buffers: { color: s, depth: n, stencil: o }, enable: ue, disable: Ne, bindFramebuffer: Qe, getBoundFramebuffer: ze, drawBuffers: Xe, useProgram: Tt, setBlending: pt, setMaterial: Gt, setFlipSided: ht, setCullFace: $t, setLineWidth: Mt, setPolygonOffset: Ft, setScissorTest: Vt, activeTexture: Wt, bindTexture: N, unbindTexture: Q, compressedTexImage2D: De, compressedTexImage3D: gt, texImage2D: X, texImage3D: oe, pixelStorei: ye, getParameter: te, updateUBOMapping: se, uniformBlockBinding: we, texStorage2D: C, texStorage3D: x, texSubImage2D: ve, texSubImage3D: Et, compressedTexSubImage2D: ke, compressedTexSubImage3D: He, scissor: _e, viewport: H, reset: Ie };
}
function Dd(i, e, t, r) {
  const a = bx(r);
  switch (t) {
    case of:
      return i * e;
    case Qh:
      return i * e / a.components * a.byteLength;
    case eu:
      return i * e / a.components * a.byteLength;
    case _a:
      return i * e * 2 / a.components * a.byteLength;
    case tu:
      return i * e * 2 / a.components * a.byteLength;
    case lf:
      return i * e * 3 / a.components * a.byteLength;
    case rr:
      return i * e * 4 / a.components * a.byteLength;
    case iu:
      return i * e * 4 / a.components * a.byteLength;
    case Oo:
    case Uo:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Fo:
    case ko:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Qc:
    case th:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case Kc:
    case eh:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    case ih:
    case rh:
    case sh:
    case nh:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case ah:
    case el:
    case oh:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case lh:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case ch:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case hh:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case uh:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case dh:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case ph:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case fh:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case mh:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case gh:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case vh:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case _h:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case yh:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Sh:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case xh:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Mh:
    case bh:
    case wh:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    case Th:
    case Eh:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case tl:
    case Ah:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function bx(i) {
  switch (i) {
    case bi:
    case rf:
      return { byteLength: 1, components: 1 };
    case wn:
    case af:
    case sr:
      return { byteLength: 2, components: 1 };
    case Jh:
    case Kh:
      return { byteLength: 2, components: 4 };
    case ar:
    case Zh:
    case Pi:
      return { byteLength: 4, components: 1 };
    case sf:
    case nf:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
}
function wx(i, e, t, r, a, s, n) {
  const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, u = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new Ke(), c = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set();
  let p;
  const m = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new Set(), v = new FinalizationRegistry((C) => g.delete(C));
  let d = !1;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function f(C, x) {
    return d ? new OffscreenCanvas(C, x) : En("canvas");
  }
  function y(C, x, X) {
    let oe = 1;
    const te = He(C);
    if ((te.width > X || te.height > X) && (oe = X / Math.max(te.width, te.height)), oe < 1) if (typeof HTMLImageElement < "u" && C instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && C instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && C instanceof ImageBitmap || typeof VideoFrame < "u" && C instanceof VideoFrame) {
      const ye = Math.floor(oe * te.width), _e = Math.floor(oe * te.height);
      p === void 0 && (p = f(ye, _e));
      const H = x ? f(ye, _e) : p;
      return H.width = ye, H.height = _e, H.getContext("2d").drawImage(C, 0, 0, ye, _e), je("WebGLRenderer: Texture has been resized from (" + te.width + "x" + te.height + ") to (" + ye + "x" + _e + ")."), H;
    } else return "data" in C && je("WebGLRenderer: Image in DataTexture is too big (" + te.width + "x" + te.height + ")."), C;
    return C;
  }
  function E(C) {
    return C.type === Pi && (e.has("OES_texture_float_linear") === !1 || e.has("EXT_color_buffer_float") === !1) ? !1 : C.generateMipmaps;
  }
  function S(C) {
    i.generateMipmap(C);
  }
  function T(C) {
    return C.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : C.isWebGL3DRenderTarget ? i.TEXTURE_3D : C.isWebGLArrayRenderTarget || C.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function b(C, x, X, oe, te, ye = !1) {
    if (C !== null) {
      if (i[C] !== void 0) return i[C];
      je("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + C + "'");
    }
    let _e;
    oe && (_e = e.get("EXT_texture_norm16"), _e || je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let H = x;
    if (x === i.RED && (X === i.FLOAT && (H = i.R32F), X === i.HALF_FLOAT && (H = i.R16F), X === i.UNSIGNED_BYTE && (H = i.R8), X === i.UNSIGNED_SHORT && _e && (H = _e.R16_EXT), X === i.SHORT && _e && (H = _e.R16_SNORM_EXT)), x === i.RED_INTEGER && (X === i.UNSIGNED_BYTE && (H = i.R8UI), X === i.UNSIGNED_SHORT && (H = i.R16UI), X === i.UNSIGNED_INT && (H = i.R32UI), X === i.BYTE && (H = i.R8I), X === i.SHORT && (H = i.R16I), X === i.INT && (H = i.R32I)), x === i.RG && (X === i.FLOAT && (H = i.RG32F), X === i.HALF_FLOAT && (H = i.RG16F), X === i.UNSIGNED_BYTE && (H = i.RG8), X === i.UNSIGNED_SHORT && _e && (H = _e.RG16_EXT), X === i.SHORT && _e && (H = _e.RG16_SNORM_EXT)), x === i.RG_INTEGER && (X === i.UNSIGNED_BYTE && (H = i.RG8UI), X === i.UNSIGNED_SHORT && (H = i.RG16UI), X === i.UNSIGNED_INT && (H = i.RG32UI), X === i.BYTE && (H = i.RG8I), X === i.SHORT && (H = i.RG16I), X === i.INT && (H = i.RG32I)), x === i.RGB_INTEGER && (X === i.UNSIGNED_BYTE && (H = i.RGB8UI), X === i.UNSIGNED_SHORT && (H = i.RGB16UI), X === i.UNSIGNED_INT && (H = i.RGB32UI), X === i.BYTE && (H = i.RGB8I), X === i.SHORT && (H = i.RGB16I), X === i.INT && (H = i.RGB32I)), x === i.RGBA_INTEGER && (X === i.UNSIGNED_BYTE && (H = i.RGBA8UI), X === i.UNSIGNED_SHORT && (H = i.RGBA16UI), X === i.UNSIGNED_INT && (H = i.RGBA32UI), X === i.BYTE && (H = i.RGBA8I), X === i.SHORT && (H = i.RGBA16I), X === i.INT && (H = i.RGBA32I)), x === i.RGB && (X === i.UNSIGNED_SHORT && _e && (H = _e.RGB16_EXT), X === i.SHORT && _e && (H = _e.RGB16_SNORM_EXT), X === i.UNSIGNED_INT_5_9_9_9_REV && (H = i.RGB9_E5), X === i.UNSIGNED_INT_10F_11F_11F_REV && (H = i.R11F_G11F_B10F)), x === i.RGBA) {
      const se = ye ? al : at.getTransfer(te);
      X === i.FLOAT && (H = i.RGBA32F), X === i.HALF_FLOAT && (H = i.RGBA16F), X === i.UNSIGNED_BYTE && (H = se === dt ? i.SRGB8_ALPHA8 : i.RGBA8), X === i.UNSIGNED_SHORT && _e && (H = _e.RGBA16_EXT), X === i.SHORT && _e && (H = _e.RGBA16_SNORM_EXT), X === i.UNSIGNED_SHORT_4_4_4_4 && (H = i.RGBA4), X === i.UNSIGNED_SHORT_5_5_5_1 && (H = i.RGB5_A1);
    }
    return (H === i.R16F || H === i.R32F || H === i.RG16F || H === i.RG32F || H === i.RGBA16F || H === i.RGBA32F) && e.get("EXT_color_buffer_float"), H;
  }
  function _(C, x) {
    let X;
    return C ? x === null || x === ar || x === Ss ? X = i.DEPTH24_STENCIL8 : x === Pi ? X = i.DEPTH32F_STENCIL8 : x === wn && (X = i.DEPTH24_STENCIL8, je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === ar || x === Ss ? X = i.DEPTH_COMPONENT24 : x === Pi ? X = i.DEPTH_COMPONENT32F : x === wn && (X = i.DEPTH_COMPONENT16), X;
  }
  function w(C, x) {
    return E(C) === !0 || C.isFramebufferTexture && C.minFilter !== Pt && C.minFilter !== fi ? Math.log2(Math.max(x.width, x.height)) + 1 : C.mipmaps.length > 0 ? C.mipmaps.length : C.isCompressedTexture && Array.isArray(C.image) ? x.mipmaps.length : 1;
  }
  function U(C) {
    const x = new WeakRef(C);
    r.get(C).__ref = x, g.add(x), v.register(C, x, x);
  }
  function I(C) {
    const x = r.get(C).__ref;
    x !== void 0 && (g.delete(x), v.unregister(x));
  }
  function G(C) {
    F(C.target);
  }
  function j(C) {
    V(C.target);
  }
  function F(C) {
    C.removeEventListener("dispose", G), I(C), B(C), C.isVideoTexture && c.delete(C), C.isHTMLTexture && h.delete(C);
  }
  function V(C) {
    C.removeEventListener("dispose", j), I(C), R(C);
  }
  function P() {
    for (const C of g) {
      const x = C.deref();
      x !== void 0 && (x.isRenderTarget === !0 ? V(x) : F(x));
    }
    g.clear(), h.clear();
  }
  function B(C) {
    const x = r.get(C);
    if (x.__webglInit === void 0) return;
    const X = C.source, oe = m.get(X);
    if (oe) {
      const te = oe[x.__cacheKey];
      te.usedTimes--, te.usedTimes === 0 && O(C), Object.keys(oe).length === 0 && m.delete(X);
    }
    r.remove(C);
  }
  function O(C) {
    const x = r.get(C);
    i.deleteTexture(x.__webglTexture);
    const X = C.source, oe = m.get(X);
    delete oe[x.__cacheKey], n.memory.textures--;
  }
  function R(C) {
    const x = r.get(C);
    x.__depthDisposeCallback && x.__depthDisposeCallback();
    const X = C.depthTexture;
    if (X && X.renderTarget === C && F(X), C.isWebGLCubeRenderTarget) for (let te = 0; te < 6; te++) {
      if (Array.isArray(x.__webglFramebuffer[te])) for (let ye = 0; ye < x.__webglFramebuffer[te].length; ye++) i.deleteFramebuffer(x.__webglFramebuffer[te][ye]);
      else i.deleteFramebuffer(x.__webglFramebuffer[te]);
      x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[te]);
    }
    else {
      if (Array.isArray(x.__webglFramebuffer)) for (let te = 0; te < x.__webglFramebuffer.length; te++) i.deleteFramebuffer(x.__webglFramebuffer[te]);
      else i.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && i.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer) for (let te = 0; te < x.__webglColorRenderbuffer.length; te++) x.__webglColorRenderbuffer[te] && i.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);
      x.__webglDepthRenderbuffer && i.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    const oe = C.textures;
    for (let te = 0, ye = oe.length; te < ye; te++) {
      const _e = r.get(oe[te]);
      _e.__webglTexture && (i.deleteTexture(_e.__webglTexture), n.memory.textures--), r.remove(oe[te]);
    }
    r.remove(C);
  }
  let D = 0;
  function W() {
    D = 0;
  }
  function re() {
    return D;
  }
  function ee(C) {
    D = C;
  }
  function ie() {
    const C = D;
    return C >= a.maxTextures && je("WebGLTextures: Trying to use " + (C + 1) + " texture units while this GPU supports only " + a.maxTextures), D += 1, C;
  }
  function Z(C) {
    const x = [];
    return x.push(C.wrapS), x.push(C.wrapT), x.push(C.wrapR || 0), x.push(C.magFilter), x.push(C.minFilter), x.push(C.anisotropy), x.push(C.internalFormat), x.push(C.format), x.push(C.type), x.push(C.generateMipmaps), x.push(C.mipmapsAutoUpdate), x.push(C.premultiplyAlpha), x.push(C.flipY), x.push(C.unpackAlignment), x.push(C.colorSpace), x.join();
  }
  function pe(C, x) {
    const X = r.get(C);
    if (C.isVideoTexture && Et(C), C.isRenderTargetTexture === !1 && C.isExternalTexture !== !0 && C.version > 0 && X.__version !== C.version) {
      const oe = C.image;
      if (oe === null) je("WebGLRenderer: Texture marked for update but no image data found.");
      else if (oe.complete === !1) je("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        pt(X, C, x);
        return;
      }
    } else C.isExternalTexture && (X.__webglTexture = C.sourceTexture ? C.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, X.__webglTexture, i.TEXTURE0 + x);
  }
  function Re(C, x) {
    const X = r.get(C);
    if (C.isRenderTargetTexture === !1 && C.version > 0 && X.__version !== C.version) {
      pt(X, C, x);
      return;
    } else C.isExternalTexture && (X.__webglTexture = C.sourceTexture ? C.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D_ARRAY, X.__webglTexture, i.TEXTURE0 + x);
  }
  function Pe(C, x) {
    const X = r.get(C);
    if (C.isRenderTargetTexture === !1 && C.version > 0 && X.__version !== C.version) {
      pt(X, C, x);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, X.__webglTexture, i.TEXTURE0 + x);
  }
  function ue(C, x) {
    const X = r.get(C);
    if (C.version > 0 && X.__version !== C.version) {
      Gt(X, C, x);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, X.__webglTexture, i.TEXTURE0 + x);
  }
  const Ne = { [Zc]: i.REPEAT, [Sr]: i.CLAMP_TO_EDGE, [Jc]: i.MIRRORED_REPEAT }, Qe = { [Pt]: i.NEAREST, [Nl]: i.NEAREST_MIPMAP_NEAREST, [Hu]: i.NEAREST_MIPMAP_LINEAR, [fi]: i.LINEAR, [Yg]: i.LINEAR_MIPMAP_NEAREST, [ys]: i.LINEAR_MIPMAP_LINEAR }, ze = { [Kg]: i.NEVER, [uf]: i.ALWAYS, [Qg]: i.LESS, [cf]: i.LEQUAL, [ev]: i.EQUAL, [hf]: i.GEQUAL, [tv]: i.GREATER, [iv]: i.NOTEQUAL };
  function Xe(C, x) {
    let X = x.magFilter, oe = x.minFilter;
    if (x.type === Pi && x.format !== wr && x.format !== yr && e.has("OES_texture_float_linear") === !1 && ((X !== Pt || oe !== Pt && oe !== Nl) && Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."), X = Pt, oe = oe !== Pt && oe !== fi && x.mipmaps.length > 0 ? Nl : Pt), i.texParameteri(C, i.TEXTURE_WRAP_S, Ne[x.wrapS]), i.texParameteri(C, i.TEXTURE_WRAP_T, Ne[x.wrapT]), (C === i.TEXTURE_3D || C === i.TEXTURE_2D_ARRAY) && i.texParameteri(C, i.TEXTURE_WRAP_R, Ne[x.wrapR]), i.texParameteri(C, i.TEXTURE_MAG_FILTER, Qe[X]), i.texParameteri(C, i.TEXTURE_MIN_FILTER, Qe[oe]), x.compareFunction && (i.texParameteri(C, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(C, i.TEXTURE_COMPARE_FUNC, ze[x.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (x.magFilter === Pt || x.minFilter !== Hu && x.minFilter !== ys || x.type === Pi && e.has("OES_texture_float_linear") === !1) return;
      if (x.anisotropy > 1 || r.get(x).__currentAnisotropy) {
        const te = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(C, te.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, a.getMaxAnisotropy())), r.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function Tt(C, x) {
    let X = !1;
    C.__webglInit === void 0 && (C.__webglInit = !0, x.addEventListener("dispose", G), U(x));
    const oe = x.source;
    let te = m.get(oe);
    te === void 0 && (te = {}, m.set(oe, te));
    const ye = Z(x);
    if (ye !== C.__cacheKey) {
      te[ye] === void 0 && (te[ye] = { texture: i.createTexture(), usedTimes: 0 }, n.memory.textures++, X = !0), te[ye].usedTimes++;
      const _e = te[C.__cacheKey];
      _e !== void 0 && (te[C.__cacheKey].usedTimes--, _e.usedTimes === 0 && O(x)), C.__cacheKey = ye, C.__webglTexture = te[ye].texture;
    }
    return X;
  }
  function xt(C, x, X) {
    return Math.floor(Math.floor(C / X) / x);
  }
  function Ut(C, x, X, oe) {
    const te = C.updateRanges;
    if (te.length === 0) t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, x.width, x.height, X, oe, x.data);
    else {
      te.sort((we, Ie) => we.start - Ie.start);
      let ye = 0;
      for (let we = 1; we < te.length; we++) {
        const Ie = te[ye], L = te[we], ce = Ie.start + Ie.count, le = xt(L.start, x.width, 4), fe = xt(Ie.start, x.width, 4);
        L.start <= ce + 1 && le === fe && xt(L.start + L.count - 1, x.width, 4) === le ? Ie.count = Math.max(Ie.count, L.start + L.count - Ie.start) : (++ye, te[ye] = L);
      }
      te.length = ye + 1;
      const _e = t.getParameter(i.UNPACK_ROW_LENGTH), H = t.getParameter(i.UNPACK_SKIP_PIXELS), se = t.getParameter(i.UNPACK_SKIP_ROWS);
      t.pixelStorei(i.UNPACK_ROW_LENGTH, x.width);
      for (let we = 0, Ie = te.length; we < Ie; we++) {
        const L = te[we], ce = Math.floor(L.start / 4), le = Math.ceil(L.count / 4), fe = ce % x.width, Te = Math.floor(ce / x.width), Se = le;
        t.pixelStorei(i.UNPACK_SKIP_PIXELS, fe), t.pixelStorei(i.UNPACK_SKIP_ROWS, Te), t.texSubImage2D(i.TEXTURE_2D, 0, fe, Te, Se, 1, X, oe, x.data);
      }
      C.clearUpdateRanges(), t.pixelStorei(i.UNPACK_ROW_LENGTH, _e), t.pixelStorei(i.UNPACK_SKIP_PIXELS, H), t.pixelStorei(i.UNPACK_SKIP_ROWS, se);
    }
  }
  function pt(C, x, X) {
    let oe = i.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (oe = i.TEXTURE_2D_ARRAY), x.isData3DTexture && (oe = i.TEXTURE_3D);
    const te = Tt(C, x), ye = x.source;
    t.bindTexture(oe, C.__webglTexture, i.TEXTURE0 + X);
    const _e = r.get(ye);
    if (ye.version !== _e.__version || te === !0) {
      if (t.activeTexture(i.TEXTURE0 + X), !(typeof ImageBitmap < "u" && x.image instanceof ImageBitmap)) {
        const de = at.getPrimaries(at.workingColorSpace), Ce = x.colorSpace === kr ? null : at.getPrimaries(x.colorSpace), $e = x.colorSpace === kr || de === Ce ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, $e);
      }
      t.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment);
      let H = y(x.image, !1, a.maxTextureSize);
      H = ke(x, H);
      const se = s.convert(x.format, x.colorSpace), we = s.convert(x.type);
      let Ie = b(x.internalFormat, se, we, x.normalized, x.colorSpace, x.isVideoTexture);
      Xe(oe, x);
      let L;
      const ce = x.mipmaps, le = x.isVideoTexture !== !0, fe = _e.__version === void 0 || te === !0, Te = ye.dataReady, Se = w(x, H);
      if (x.isDepthTexture) Ie = _(x.format === yr, x.type), fe && (le ? t.texStorage2D(i.TEXTURE_2D, 1, Ie, H.width, H.height) : t.texImage2D(i.TEXTURE_2D, 0, Ie, H.width, H.height, 0, se, we, null));
      else if (x.isDataTexture) if (ce.length > 0) {
        le && fe && t.texStorage2D(i.TEXTURE_2D, Se, Ie, ce[0].width, ce[0].height);
        for (let de = 0, Ce = ce.length; de < Ce; de++) L = ce[de], le ? Te && t.texSubImage2D(i.TEXTURE_2D, de, 0, 0, L.width, L.height, se, we, L.data) : t.texImage2D(i.TEXTURE_2D, de, Ie, L.width, L.height, 0, se, we, L.data);
        x.generateMipmaps = !1;
      } else le ? (fe && t.texStorage2D(i.TEXTURE_2D, Se, Ie, H.width, H.height), Te && Ut(x, H, se, we)) : t.texImage2D(i.TEXTURE_2D, 0, Ie, H.width, H.height, 0, se, we, H.data);
      else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) {
        le && fe && t.texStorage3D(i.TEXTURE_2D_ARRAY, Se, Ie, ce[0].width, ce[0].height, H.depth);
        for (let de = 0, Ce = ce.length; de < Ce; de++) if (L = ce[de], x.format !== rr) if (se !== null) if (le) {
          if (Te) if (x.layerUpdates.size > 0) {
            const $e = Dd(L.width, L.height, x.format, x.type);
            for (const Fe of x.layerUpdates) {
              const be = L.data.subarray(Fe * $e / L.data.BYTES_PER_ELEMENT, (Fe + 1) * $e / L.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, de, 0, 0, Fe, L.width, L.height, 1, se, be);
            }
          } else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, de, 0, 0, 0, L.width, L.height, H.depth, se, L.data);
        } else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, de, Ie, L.width, L.height, H.depth, 0, L.data, 0, 0);
        else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else le ? Te && t.texSubImage3D(i.TEXTURE_2D_ARRAY, de, 0, 0, 0, L.width, L.height, H.depth, se, we, L.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, de, Ie, L.width, L.height, H.depth, 0, se, we, L.data);
        x.layerUpdates.size > 0 && x.clearLayerUpdates();
      } else {
        le && fe && t.texStorage2D(i.TEXTURE_2D, Se, Ie, ce[0].width, ce[0].height);
        for (let de = 0, Ce = ce.length; de < Ce; de++) L = ce[de], x.format !== rr ? se !== null ? le ? Te && t.compressedTexSubImage2D(i.TEXTURE_2D, de, 0, 0, L.width, L.height, se, L.data) : t.compressedTexImage2D(i.TEXTURE_2D, de, Ie, L.width, L.height, 0, L.data) : je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : le ? Te && t.texSubImage2D(i.TEXTURE_2D, de, 0, 0, L.width, L.height, se, we, L.data) : t.texImage2D(i.TEXTURE_2D, de, Ie, L.width, L.height, 0, se, we, L.data);
      }
      else if (x.isDataArrayTexture) if (le) {
        if (fe && t.texStorage3D(i.TEXTURE_2D_ARRAY, Se, Ie, H.width, H.height, H.depth), Te) if (x.layerUpdates.size > 0) {
          const de = Dd(H.width, H.height, x.format, x.type);
          for (const Ce of x.layerUpdates) {
            const $e = H.data.subarray(Ce * de / H.data.BYTES_PER_ELEMENT, (Ce + 1) * de / H.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Ce, H.width, H.height, 1, se, we, $e);
          }
          x.clearLayerUpdates();
        } else t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, H.width, H.height, H.depth, se, we, H.data);
      } else t.texImage3D(i.TEXTURE_2D_ARRAY, 0, Ie, H.width, H.height, H.depth, 0, se, we, H.data);
      else if (x.isData3DTexture) le ? (fe && t.texStorage3D(i.TEXTURE_3D, Se, Ie, H.width, H.height, H.depth), Te && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, H.width, H.height, H.depth, se, we, H.data)) : t.texImage3D(i.TEXTURE_3D, 0, Ie, H.width, H.height, H.depth, 0, se, we, H.data);
      else if (x.isFramebufferTexture) {
        if (fe) if (le) t.texStorage2D(i.TEXTURE_2D, Se, Ie, H.width, H.height);
        else {
          let de = H.width, Ce = H.height;
          for (let $e = 0; $e < Se; $e++) t.texImage2D(i.TEXTURE_2D, $e, Ie, de, Ce, 0, se, we, null), de >>= 1, Ce >>= 1;
        }
      } else if (x.isHTMLTexture) {
        if (typeof i.texElementSubImage2D == "function") {
          const de = i.canvas;
          if (de.getAttribute("content") !== "drawable" && de.setAttribute("content", "drawable"), H.hasAttribute("drawable") || H.setAttribute("drawable", ""), H.parentNode !== de) {
            de.appendChild(H), h.add(x), de.onpaint = (be) => {
              const et = be.changedElements;
              for (const ut of h) et.includes(ut.image) && (ut.needsUpdate = !0);
            }, de.requestPaint();
            return;
          }
          let Ce;
          try {
            Ce = de.getElementImageDefaultSize(H);
          } catch (be) {
            if (be.name !== "InvalidStateError") throw be;
            de.requestPaint();
            return;
          }
          const $e = Math.ceil(Ce.width), Fe = Math.ceil(Ce.height);
          if ($e === 0 || Fe === 0) return;
          (fe || C.__width !== $e || C.__height !== Fe) && (t.texImage2D(i.TEXTURE_2D, 0, i.RGBA8, $e, Fe, 0, i.RGBA, i.UNSIGNED_BYTE, null), C.__width = $e, C.__height = Fe), i.texElementSubImage2D(i.TEXTURE_2D, 0, 0, 0, H, { width: $e, height: Fe }), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
        }
      } else if (ce.length > 0) {
        if (le && fe) {
          const de = He(ce[0]);
          t.texStorage2D(i.TEXTURE_2D, Se, Ie, de.width, de.height);
        }
        for (let de = 0, Ce = ce.length; de < Ce; de++) L = ce[de], le ? Te && t.texSubImage2D(i.TEXTURE_2D, de, 0, 0, se, we, L) : t.texImage2D(i.TEXTURE_2D, de, Ie, se, we, L);
        x.generateMipmaps = !1;
      } else if (le) {
        if (fe) {
          const de = He(H);
          t.texStorage2D(i.TEXTURE_2D, Se, Ie, de.width, de.height);
        }
        Te && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, se, we, H);
      } else t.texImage2D(i.TEXTURE_2D, 0, Ie, se, we, H);
      E(x) && x.mipmapsAutoUpdate === !0 && S(oe), _e.__version = ye.version, x.onUpdate && x.onUpdate(x);
    }
    C.__version = x.version;
  }
  function Gt(C, x, X) {
    if (x.image.length !== 6) return;
    const oe = Tt(C, x), te = x.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, C.__webglTexture, i.TEXTURE0 + X);
    const ye = r.get(te);
    if (te.version !== ye.__version || oe === !0) {
      t.activeTexture(i.TEXTURE0 + X);
      const _e = at.getPrimaries(at.workingColorSpace), H = x.colorSpace === kr ? null : at.getPrimaries(x.colorSpace), se = x.colorSpace === kr || _e === H ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, se);
      const we = x.isCompressedTexture || x.image[0].isCompressedTexture, Ie = x.image[0] && x.image[0].isDataTexture, L = [];
      for (let be = 0; be < 6; be++) !we && !Ie ? L[be] = y(x.image[be], !0, a.maxCubemapSize) : L[be] = Ie ? x.image[be].image : x.image[be], L[be] = ke(x, L[be]);
      const ce = L[0], le = s.convert(x.format, x.colorSpace), fe = s.convert(x.type);
      let Te = b(x.internalFormat, le, fe, x.normalized, x.colorSpace);
      const Se = x.isVideoTexture !== !0, de = ye.__version === void 0 || oe === !0, Ce = te.dataReady;
      let $e = w(x, ce);
      Xe(i.TEXTURE_CUBE_MAP, x);
      let Fe;
      if (x.isDepthTexture) {
        if (Te = _(x.format === yr, x.type), de) if (Se) t.texStorage2D(i.TEXTURE_CUBE_MAP, 1, Te, ce.width, ce.height);
        else for (let be = 0; be < 6; be++) t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, 0, Te, ce.width, ce.height, 0, le, fe, null);
      } else if (we) {
        Se && de && t.texStorage2D(i.TEXTURE_CUBE_MAP, $e, Te, ce.width, ce.height);
        for (let be = 0; be < 6; be++) {
          Fe = L[be].mipmaps;
          for (let et = 0; et < Fe.length; et++) {
            const ut = Fe[et];
            x.format !== rr ? le !== null ? Se ? Ce && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et, 0, 0, ut.width, ut.height, le, ut.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et, Te, ut.width, ut.height, 0, ut.data) : je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Se ? Ce && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et, 0, 0, ut.width, ut.height, le, fe, ut.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et, Te, ut.width, ut.height, 0, le, fe, ut.data);
          }
        }
      } else {
        if (Fe = x.mipmaps, Se && de) {
          Fe.length > 0 && $e++;
          const be = He(L[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, $e, Te, be.width, be.height);
        }
        for (let be = 0; be < 6; be++) if (Ie) {
          Se ? Ce && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, 0, 0, 0, L[be].width, L[be].height, le, fe, L[be].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, 0, Te, L[be].width, L[be].height, 0, le, fe, L[be].data);
          for (let et = 0; et < Fe.length; et++) {
            const ut = Fe[et].image[be].image;
            Se ? Ce && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et + 1, 0, 0, ut.width, ut.height, le, fe, ut.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et + 1, Te, ut.width, ut.height, 0, le, fe, ut.data);
          }
        } else {
          Se ? Ce && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, 0, 0, 0, le, fe, L[be]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, 0, Te, le, fe, L[be]);
          for (let et = 0; et < Fe.length; et++) {
            const ut = Fe[et];
            Se ? Ce && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et + 1, 0, 0, le, fe, ut.image[be]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + be, et + 1, Te, le, fe, ut.image[be]);
          }
        }
      }
      E(x) && x.mipmapsAutoUpdate === !0 && S(i.TEXTURE_CUBE_MAP), ye.__version = te.version, x.onUpdate && x.onUpdate(x);
    }
    C.__version = x.version;
  }
  function ht(C, x, X, oe, te, ye) {
    const _e = s.convert(X.format, X.colorSpace), H = s.convert(X.type), se = b(X.internalFormat, _e, H, X.normalized, X.colorSpace), we = r.get(x), Ie = r.get(X);
    if (Ie.__renderTarget = x, !we.__hasExternalTextures) {
      const L = Math.max(1, x.width >> ye), ce = Math.max(1, x.height >> ye);
      te === i.TEXTURE_3D || te === i.TEXTURE_2D_ARRAY ? t.texImage3D(te, ye, se, L, ce, x.depth, 0, _e, H, null) : t.texImage2D(te, ye, se, L, ce, 0, _e, H, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, C), ve(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, oe, te, Ie.__webglTexture, 0, gt(x)) : (te === i.TEXTURE_2D || te >= i.TEXTURE_CUBE_MAP_POSITIVE_X && te <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, oe, te, Ie.__webglTexture, ye), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function $t(C, x, X) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, C), x.depthBuffer) {
      const oe = x.depthTexture, te = oe && oe.isDepthTexture ? oe.type : null, ye = _(x.stencilBuffer, te), _e = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      ve(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, gt(x), ye, x.width, x.height) : X ? i.renderbufferStorageMultisample(i.RENDERBUFFER, gt(x), ye, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, ye, x.width, x.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, _e, i.RENDERBUFFER, C);
    } else {
      const oe = x.textures;
      for (let te = 0; te < oe.length; te++) {
        const ye = oe[te], _e = s.convert(ye.format, ye.colorSpace), H = s.convert(ye.type), se = b(ye.internalFormat, _e, H, ye.normalized, ye.colorSpace);
        ve(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, gt(x), se, x.width, x.height) : X ? i.renderbufferStorageMultisample(i.RENDERBUFFER, gt(x), se, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, se, x.width, x.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Mt(C, x, X) {
    const oe = x.isWebGLCubeRenderTarget === !0;
    if (t.bindFramebuffer(i.FRAMEBUFFER, C), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const te = r.get(x.depthTexture);
    te.__renderTarget = x;
    const ye = oe ? x.depthTexture.image[0] : x.depthTexture.image;
    (!te.__webglTexture || ye.width !== x.width || ye.height !== x.height) && (ye.width = x.width, ye.height = x.height, x.depthTexture.needsUpdate = !0), oe ? ue(x.depthTexture, 0) : pe(x.depthTexture, 0);
    const _e = te.__webglTexture, H = gt(x), se = oe ? i.TEXTURE_CUBE_MAP_POSITIVE_X + X : i.TEXTURE_2D, we = x.depthTexture.format === yr ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
    if (x.depthTexture.format === wr) ve(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, we, se, _e, 0, H) : i.framebufferTexture2D(i.FRAMEBUFFER, we, se, _e, 0);
    else if (x.depthTexture.format === yr) ve(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, we, se, _e, 0, H) : i.framebufferTexture2D(i.FRAMEBUFFER, we, se, _e, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Ft(C) {
    const x = r.get(C), X = C.isWebGLCubeRenderTarget === !0;
    if (x.__boundDepthTexture !== C.depthTexture) {
      const oe = C.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), oe) {
        const te = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, oe.removeEventListener("dispose", te);
        };
        oe.addEventListener("dispose", te), x.__depthDisposeCallback = te;
      }
      x.__boundDepthTexture = oe;
    }
    if (C.depthTexture && !x.__autoAllocateDepthBuffer) if (X) for (let oe = 0; oe < 6; oe++) Mt(x.__webglFramebuffer[oe], C, oe);
    else C.texture.mipmaps.length > 0 ? Mt(x.__webglFramebuffer[0], C, 0) : Mt(x.__webglFramebuffer, C, 0);
    else if (X) {
      x.__webglDepthbuffer = [];
      for (let oe = 0; oe < 6; oe++) if (t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[oe]), x.__webglDepthbuffer[oe] === void 0) x.__webglDepthbuffer[oe] = i.createRenderbuffer(), $t(x.__webglDepthbuffer[oe], C, !1);
      else {
        const te = C.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ye = x.__webglDepthbuffer[oe];
        i.bindRenderbuffer(i.RENDERBUFFER, ye), i.framebufferRenderbuffer(i.FRAMEBUFFER, te, i.RENDERBUFFER, ye);
      }
    } else if (C.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = i.createRenderbuffer(), $t(x.__webglDepthbuffer, C, !1);
    else {
      const oe = C.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, te = x.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, te), i.framebufferRenderbuffer(i.FRAMEBUFFER, oe, i.RENDERBUFFER, te);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Vt(C, x, X) {
    const oe = r.get(C);
    x !== void 0 && ht(oe.__webglFramebuffer, C, C.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), X !== void 0 && Ft(C);
  }
  function Wt(C) {
    const x = C.texture, X = r.get(C), oe = r.get(x);
    C.addEventListener("dispose", j), U(C);
    const te = C.textures, ye = C.isWebGLCubeRenderTarget === !0, _e = te.length > 1;
    if (_e || (oe.__webglTexture === void 0 && (oe.__webglTexture = i.createTexture()), oe.__version = x.version, n.memory.textures++), ye) {
      X.__webglFramebuffer = [];
      for (let H = 0; H < 6; H++) if (x.mipmaps.length > 0) {
        X.__webglFramebuffer[H] = [];
        for (let se = 0; se < x.mipmaps.length; se++) X.__webglFramebuffer[H][se] = i.createFramebuffer();
      } else X.__webglFramebuffer[H] = i.createFramebuffer();
    } else {
      if (x.mipmaps.length > 0) {
        X.__webglFramebuffer = [];
        for (let H = 0; H < x.mipmaps.length; H++) X.__webglFramebuffer[H] = i.createFramebuffer();
      } else X.__webglFramebuffer = i.createFramebuffer();
      if (_e) for (let H = 0, se = te.length; H < se; H++) {
        const we = r.get(te[H]);
        we.__webglTexture === void 0 && (we.__webglTexture = i.createTexture(), n.memory.textures++);
      }
      if (C.samples > 0 && ve(C) === !1) {
        X.__webglMultisampledFramebuffer = i.createFramebuffer(), X.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, X.__webglMultisampledFramebuffer);
        for (let H = 0; H < te.length; H++) {
          const se = te[H];
          X.__webglColorRenderbuffer[H] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, X.__webglColorRenderbuffer[H]);
          const we = s.convert(se.format, se.colorSpace), Ie = s.convert(se.type), L = b(se.internalFormat, we, Ie, se.normalized, se.colorSpace, C.isXRRenderTarget === !0), ce = gt(C);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, ce, L, C.width, C.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + H, i.RENDERBUFFER, X.__webglColorRenderbuffer[H]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), C.depthBuffer && (X.__webglDepthRenderbuffer = i.createRenderbuffer(), $t(X.__webglDepthRenderbuffer, C, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (ye) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, oe.__webglTexture), Xe(i.TEXTURE_CUBE_MAP, x);
      for (let H = 0; H < 6; H++) if (x.mipmaps.length > 0) for (let se = 0; se < x.mipmaps.length; se++) ht(X.__webglFramebuffer[H][se], C, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + H, se);
      else ht(X.__webglFramebuffer[H], C, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + H, 0);
      E(x) ? S(i.TEXTURE_CUBE_MAP) : x.mipmaps.length > 0 && i.texParameteri(i.TEXTURE_CUBE_MAP, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
    } else if (_e) {
      for (let H = 0, se = te.length; H < se; H++) {
        const we = te[H], Ie = r.get(we);
        let L = i.TEXTURE_2D;
        (C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (L = C.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(L, Ie.__webglTexture), Xe(L, we), ht(X.__webglFramebuffer, C, we, i.COLOR_ATTACHMENT0 + H, L, 0), E(we) && S(L);
      }
      t.unbindTexture();
    } else {
      let H = i.TEXTURE_2D;
      if ((C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (H = C.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(H, oe.__webglTexture), Xe(H, x), x.mipmaps.length > 0) for (let se = 0; se < x.mipmaps.length; se++) ht(X.__webglFramebuffer[se], C, x, i.COLOR_ATTACHMENT0, H, se);
      else ht(X.__webglFramebuffer, C, x, i.COLOR_ATTACHMENT0, H, 0);
      E(x) ? S(H) : x.mipmaps.length > 0 && i.texParameteri(H, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
    }
    C.depthBuffer && Ft(C);
  }
  function N(C) {
    const x = C.textures;
    for (let X = 0, oe = x.length; X < oe; X++) {
      const te = x[X];
      if (E(te) && te.mipmapsAutoUpdate === !0) {
        const ye = T(C), _e = r.get(te).__webglTexture;
        t.bindTexture(ye, _e), S(ye), t.unbindTexture();
      }
    }
  }
  const Q = [];
  function De(C) {
    if (C.samples > 0) {
      if (ve(C) === !1) {
        const x = C.textures, X = C.width, oe = C.height;
        let te = i.COLOR_BUFFER_BIT;
        const ye = C.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, _e = r.get(C), H = x.length > 1;
        if (H) for (let se = 0; se < x.length; se++) t.bindFramebuffer(i.FRAMEBUFFER, _e.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, _e.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, _e.__webglMultisampledFramebuffer), C.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, _e.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, _e.__webglFramebuffer);
        for (let se = 0; se < x.length; se++) {
          if (C.resolveDepthBuffer && (C.depthBuffer && (te |= i.DEPTH_BUFFER_BIT), C.stencilBuffer && C.resolveStencilBuffer && (te |= i.STENCIL_BUFFER_BIT)), H) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, _e.__webglColorRenderbuffer[se]);
            const we = r.get(x[se]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, we, 0);
          }
          i.blitFramebuffer(0, 0, X, oe, 0, 0, X, oe, te, i.NEAREST), u === !0 && (Q.length = 0, Q.push(i.COLOR_ATTACHMENT0 + se), C.depthBuffer && C.storeMultisampledDepthBuffer === !1 && Q.push(ye), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, Q));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), H) for (let se = 0; se < x.length; se++) {
          t.bindFramebuffer(i.FRAMEBUFFER, _e.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.RENDERBUFFER, _e.__webglColorRenderbuffer[se]);
          const we = r.get(x[se]).__webglTexture;
          t.bindFramebuffer(i.FRAMEBUFFER, _e.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + se, i.TEXTURE_2D, we, 0);
        }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, _e.__webglMultisampledFramebuffer);
      } else if (C.depthBuffer && C.storeMultisampledDepthBuffer === !1 && u) {
        const x = C.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function gt(C) {
    return Math.min(a.maxSamples, C.samples);
  }
  function ve(C) {
    const x = r.get(C);
    return C.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && x.__useRenderToTexture !== !1;
  }
  function Et(C) {
    const x = n.render.frame;
    c.get(C) !== x && (c.set(C, x), C.update());
  }
  function ke(C, x) {
    const X = C.colorSpace, oe = C.format, te = C.type;
    return C.isCompressedTexture === !0 || C.isVideoTexture === !0 || X !== rl && X !== kr && (at.getTransfer(X) === dt ? (oe !== rr || te !== bi) && je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : ct("WebGLTextures: Unsupported texture color space:", X)), x;
  }
  function He(C) {
    return typeof HTMLImageElement < "u" && C instanceof HTMLImageElement ? (l.width = C.naturalWidth || C.width, l.height = C.naturalHeight || C.height) : typeof VideoFrame < "u" && C instanceof VideoFrame ? (l.width = C.displayWidth, l.height = C.displayHeight) : (l.width = C.width, l.height = C.height), l;
  }
  this.allocateTextureUnit = ie, this.resetTextureUnits = W, this.getTextureUnits = re, this.setTextureUnits = ee, this.setTexture2D = pe, this.setTexture2DArray = Re, this.setTexture3D = Pe, this.setTextureCube = ue, this.rebindTextures = Vt, this.setupRenderTarget = Wt, this.updateRenderTargetMipmap = N, this.updateMultisampleRenderTarget = De, this.setupDepthRenderbuffer = Ft, this.setupFrameBufferTexture = ht, this.useMultisampledRTT = ve, this.dispose = P;
}
function Tx(i, e) {
  function t(r, a = kr) {
    let s;
    const n = at.getTransfer(a);
    if (r === bi) return i.UNSIGNED_BYTE;
    if (r === Jh) return i.UNSIGNED_SHORT_4_4_4_4;
    if (r === Kh) return i.UNSIGNED_SHORT_5_5_5_1;
    if (r === sf) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (r === nf) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (r === rf) return i.BYTE;
    if (r === af) return i.SHORT;
    if (r === wn) return i.UNSIGNED_SHORT;
    if (r === Zh) return i.INT;
    if (r === ar) return i.UNSIGNED_INT;
    if (r === Pi) return i.FLOAT;
    if (r === sr) return i.HALF_FLOAT;
    if (r === of) return i.ALPHA;
    if (r === lf) return i.RGB;
    if (r === rr) return i.RGBA;
    if (r === wr) return i.DEPTH_COMPONENT;
    if (r === yr) return i.DEPTH_STENCIL;
    if (r === Qh) return i.RED;
    if (r === eu) return i.RED_INTEGER;
    if (r === _a) return i.RG;
    if (r === tu) return i.RG_INTEGER;
    if (r === iu) return i.RGBA_INTEGER;
    if (r === Oo || r === Uo || r === Fo || r === ko) if (n === dt) if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
      if (r === Oo) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (r === Uo) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (r === Fo) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (r === ko) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
      if (r === Oo) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (r === Uo) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (r === Fo) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (r === ko) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (r === Kc || r === Qc || r === eh || r === th) if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
      if (r === Kc) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (r === Qc) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (r === eh) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (r === th) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (r === ih || r === rh || r === ah || r === sh || r === nh || r === el || r === oh) if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
      if (r === ih || r === rh) return n === dt ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
      if (r === ah) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
      if (r === sh) return s.COMPRESSED_R11_EAC;
      if (r === nh) return s.COMPRESSED_SIGNED_R11_EAC;
      if (r === el) return s.COMPRESSED_RG11_EAC;
      if (r === oh) return s.COMPRESSED_SIGNED_RG11_EAC;
    } else return null;
    if (r === lh || r === ch || r === hh || r === uh || r === dh || r === ph || r === fh || r === mh || r === gh || r === vh || r === _h || r === yh || r === Sh || r === xh) if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
      if (r === lh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (r === ch) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (r === hh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (r === uh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (r === dh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (r === ph) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (r === fh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (r === mh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (r === gh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (r === vh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (r === _h) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (r === yh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (r === Sh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (r === xh) return n === dt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (r === Mh || r === bh || r === wh) if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
      if (r === Mh) return n === dt ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (r === bh) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (r === wh) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (r === Th || r === Eh || r === tl || r === Ah) if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
      if (r === Th) return s.COMPRESSED_RED_RGTC1_EXT;
      if (r === Eh) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (r === tl) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (r === Ah) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return r === Ss ? i.UNSIGNED_INT_24_8 : i[r] !== void 0 ? i[r] : null;
  }
  return { convert: t };
}
class Ex extends ai {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e, this.perCameraFrustumCulled = !1;
  }
}
class lo extends ci {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Ax = { type: "move" };
class sc {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new lo(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new lo(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new $(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new $()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new lo(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new $(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new $(), this._grip.eventsEnabled = !1), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t) for (const r of e.hand.values()) this._getHandJoint(t, r);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(e, t, r) {
    let a = null, s = null, n = null;
    const o = this._targetRay, u = this._grip, l = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (l && e.hand) {
        n = !0;
        for (const v of e.hand.values()) {
          const d = t.getJointPose(v, r), f = this._getHandJoint(l, v);
          d !== null && (f.matrix.fromArray(d.transform.matrix), f.matrix.decompose(f.position, f.quaternion, f.scale), f.matrixWorldNeedsUpdate = !0, f.jointRadius = d.radius), f.visible = d !== null;
        }
        const c = l.joints["index-finger-tip"], h = l.joints["thumb-tip"], p = c.position.distanceTo(h.position), m = 0.02, g = 5e-3;
        l.inputState.pinching && p > m + g ? (l.inputState.pinching = !1, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !l.inputState.pinching && p <= m - g && (l.inputState.pinching = !0, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else u !== null && e.gripSpace && (s = t.getPose(e.gripSpace, r), s !== null && (u.matrix.fromArray(s.transform.matrix), u.matrix.decompose(u.position, u.quaternion, u.scale), u.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (u.hasLinearVelocity = !0, u.linearVelocity.copy(s.linearVelocity)) : u.hasLinearVelocity = !1, s.angularVelocity ? (u.hasAngularVelocity = !0, u.angularVelocity.copy(s.angularVelocity)) : u.hasAngularVelocity = !1, u.eventsEnabled && u.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      o !== null && (a = t.getPose(e.targetRaySpace, r), a === null && s !== null && (a = s), a !== null && (o.matrix.fromArray(a.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = !0, a.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(a.linearVelocity)) : o.hasLinearVelocity = !1, a.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(a.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Ax)));
    }
    return o !== null && (o.visible = a !== null), u !== null && (u.visible = s !== null), l !== null && (l.visible = n !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const r = new lo();
      r.matrixAutoUpdate = !1, r.visible = !1, e.joints[t.jointName] = r, e.add(r);
    }
    return e.joints[t.jointName];
  }
}
class zf extends li {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
const Rx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Cx = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class Px {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      const r = new zf(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = r;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, r = new Yr({ vertexShader: Rx, fragmentShader: Cx, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new Ii(new In(20, 20), r);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class Lx extends xa {
  constructor(e, t) {
    super();
    const r = this;
    let a = null, s = 1, n = null, o = "local-floor", u = 1, l = null, c = null, h = null, p = null, m = null, g = null;
    const v = typeof XRWebGLBinding < "u", d = new Px(), f = {}, y = t.getContextAttributes();
    let E = null, S = null;
    const T = [], b = [], _ = new Ke();
    let w = null, U = null;
    const I = new ai();
    I.viewport = new wt();
    const G = new ai();
    G.viewport = new wt();
    const j = [I, G], F = new Ex();
    let V = null, P = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Z) {
      let pe = T[Z];
      return pe === void 0 && (pe = new sc(), T[Z] = pe), pe.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let pe = T[Z];
      return pe === void 0 && (pe = new sc(), T[Z] = pe), pe.getGripSpace();
    }, this.getHand = function(Z) {
      let pe = T[Z];
      return pe === void 0 && (pe = new sc(), T[Z] = pe), pe.getHandSpace();
    };
    function B(Z) {
      const pe = b.indexOf(Z.inputSource);
      if (pe === -1) return;
      const Re = T[pe];
      Re !== void 0 && (Re.update(Z.inputSource, Z.frame, l || n), Re.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function O() {
      a.removeEventListener("select", B), a.removeEventListener("selectstart", B), a.removeEventListener("selectend", B), a.removeEventListener("squeeze", B), a.removeEventListener("squeezestart", B), a.removeEventListener("squeezeend", B), a.removeEventListener("end", O), a.removeEventListener("inputsourceschange", R);
      for (let Z = 0; Z < T.length; Z++) {
        const pe = b[Z];
        pe !== null && (b[Z] = null, T[Z].disconnect(pe));
      }
      V = null, P = null, d.reset();
      for (const Z in f) delete f[Z];
      if (e.setRenderTarget(E), m = null, p = null, h = null, a = null, S = null, ie.stop(), r.isPresenting = !1, e.setPixelRatio(w), e.setSize(_.width, _.height, !1), U !== null) {
        const Z = U.camera;
        Z.fov = U.fov, Z.zoom = U.zoom, Z.updateProjectionMatrix(), U = null;
      }
      r.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      s = Z, r.isPresenting === !0 && je("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      o = Z, r.isPresenting === !0 && je("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || n;
    }, this.setReferenceSpace = function(Z) {
      l = Z;
    }, this.getBaseLayer = function() {
      return p !== null ? p : m;
    }, this.getBinding = function() {
      return h === null && v && (h = new XRWebGLBinding(a, t)), h;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return a;
    }, this.setSession = async function(Z) {
      if (a = Z, a !== null) {
        if (E = e.getRenderTarget(), a.addEventListener("select", B), a.addEventListener("selectstart", B), a.addEventListener("selectend", B), a.addEventListener("squeeze", B), a.addEventListener("squeezestart", B), a.addEventListener("squeezeend", B), a.addEventListener("end", O), a.addEventListener("inputsourceschange", R), y.xrCompatible !== !0 && await t.makeXRCompatible(), w = e.getPixelRatio(), e.getSize(_), v && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let pe = null, Re = null, Pe = null;
          y.depth && (Pe = y.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, pe = y.stencil ? yr : wr, Re = y.stencil ? Ss : ar);
          const ue = { colorFormat: t.RGBA8, depthFormat: Pe, scaleFactor: s };
          h = this.getBinding(), p = h.createProjectionLayer(ue), a.updateRenderState({ layers: [p] }), e.setPixelRatio(1), e.setSize(p.textureWidth, p.textureHeight, !1), S = new Ni(p.textureWidth, p.textureHeight, { format: rr, type: bi, depthTexture: new bs(p.textureWidth, p.textureHeight, Re, void 0, void 0, void 0, void 0, void 0, void 0, pe), stencilBuffer: y.stencil, colorSpace: e.outputColorSpace, samples: y.antialias ? 4 : 0, resolveDepthBuffer: p.ignoreDepthValues === !1, resolveStencilBuffer: p.ignoreDepthValues === !1, storeMultisampledDepthBuffer: p.ignoreDepthValues === !1, storeMultisampledStencilBuffer: p.ignoreDepthValues === !1 });
        } else {
          const pe = { antialias: y.antialias, alpha: !0, depth: y.depth, stencil: y.stencil, framebufferScaleFactor: s };
          m = new XRWebGLLayer(a, t, pe), a.updateRenderState({ baseLayer: m }), e.setPixelRatio(1), e.setSize(m.framebufferWidth, m.framebufferHeight, !1), S = new Ni(m.framebufferWidth, m.framebufferHeight, { format: rr, type: bi, colorSpace: e.outputColorSpace, stencilBuffer: y.stencil, resolveDepthBuffer: m.ignoreDepthValues === !1, resolveStencilBuffer: m.ignoreDepthValues === !1, storeMultisampledDepthBuffer: m.ignoreDepthValues === !1, storeMultisampledStencilBuffer: m.ignoreDepthValues === !1 });
        }
        S.isXRRenderTarget = !0, this.setFoveation(u), l = null, n = await a.requestReferenceSpace(o), ie.setContext(a), ie.start(), r.isPresenting = !0, r.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (a !== null) return a.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return d.getDepthTexture();
    };
    function R(Z) {
      for (let pe = 0; pe < Z.removed.length; pe++) {
        const Re = Z.removed[pe], Pe = b.indexOf(Re);
        Pe >= 0 && (b[Pe] = null, T[Pe].disconnect(Re));
      }
      for (let pe = 0; pe < Z.added.length; pe++) {
        const Re = Z.added[pe];
        let Pe = b.indexOf(Re);
        if (Pe === -1) {
          for (let Ne = 0; Ne < T.length; Ne++) if (Ne >= b.length) {
            b.push(Re), Pe = Ne;
            break;
          } else if (b[Ne] === null) {
            b[Ne] = Re, Pe = Ne;
            break;
          }
          if (Pe === -1) break;
        }
        const ue = T[Pe];
        ue && ue.connect(Re);
      }
    }
    function D(Z, pe) {
      pe === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(pe.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (a === null) return;
      let pe = Z.near, Re = Z.far;
      d.texture !== null && (d.depthNear > 0 && (pe = d.depthNear), d.depthFar > 0 && (Re = d.depthFar)), F.near = G.near = I.near = pe, F.far = G.far = I.far = Re, (V !== F.near || P !== F.far) && (a.updateRenderState({ depthNear: F.near, depthFar: F.far }), V = F.near, P = F.far), F.layers.mask = Z.layers.mask | 6, I.layers.mask = F.layers.mask & -5, G.layers.mask = F.layers.mask & -3;
      const Pe = Z.parent, ue = F.cameras;
      D(F, Pe);
      for (let Ne = 0; Ne < ue.length; Ne++) D(ue[Ne], Pe);
      F.projectionMatrix.copy(I.projectionMatrix), F.projectionMatrixInverse.copy(I.projectionMatrixInverse), U === null && Z.isPerspectiveCamera && (U = { camera: Z, fov: Z.fov, zoom: Z.zoom }), W(Z, F, Pe);
    };
    function W(Z, pe, Re) {
      Re === null ? Z.matrix.copy(pe.matrixWorld) : (Z.matrix.copy(Re.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(pe.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(pe.projectionMatrix), Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = Rh * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return F;
    }, this.getFoveation = function() {
      if (!(p === null && m === null)) return u;
    }, this.setFoveation = function(Z) {
      u = Z, p !== null && (p.fixedFoveation = Z), m !== null && m.fixedFoveation !== void 0 && (m.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return d.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return d.getMesh(F);
    }, this.getCameraTexture = function(Z) {
      return f[Z];
    };
    let re = null;
    function ee(Z, pe) {
      if (c = pe.getViewerPose(l || n), g = pe, c !== null) {
        const Re = c.views;
        m !== null && (e.setRenderTargetFramebuffer(S, m.framebuffer), e.setRenderTarget(S));
        let Pe = !1;
        Re.length !== F.cameras.length && (F.cameras.length = 0, Pe = !0);
        for (let Ne = 0; Ne < Re.length; Ne++) {
          const Qe = Re[Ne];
          let ze = null;
          if (m !== null) ze = m.getViewport(Qe);
          else {
            const Tt = h.getViewSubImage(p, Qe);
            ze = Tt.viewport, Ne === 0 && (e.setRenderTargetTextures(S, Tt.colorTexture, Tt.depthStencilTexture), e.setRenderTarget(S));
          }
          let Xe = j[Ne];
          Xe === void 0 && (Xe = new ai(), Xe.layers.enable(Ne), Xe.viewport = new wt(), j[Ne] = Xe), Xe.matrix.fromArray(Qe.transform.matrix), Xe.matrix.decompose(Xe.position, Xe.quaternion, Xe.scale), Xe.projectionMatrix.fromArray(Qe.projectionMatrix), Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(), Xe.viewport.set(ze.x, ze.y, ze.width, ze.height), Ne === 0 && (F.matrix.copy(Xe.matrix), F.matrix.decompose(F.position, F.quaternion, F.scale)), Pe === !0 && F.cameras.push(Xe);
        }
        const ue = a.enabledFeatures;
        if (ue && ue.includes("depth-sensing") && a.depthUsage == "gpu-optimized" && v) {
          h = r.getBinding();
          const Ne = h.getDepthInformation(Re[0]);
          Ne && Ne.isValid && Ne.texture && d.init(Ne, a.renderState);
        }
        if (ue && ue.includes("camera-access") && v) {
          e.state.unbindTexture(), h = r.getBinding();
          for (let Ne = 0; Ne < Re.length; Ne++) {
            const Qe = Re[Ne].camera;
            if (Qe) {
              let ze = f[Qe];
              ze || (ze = new zf(), f[Qe] = ze);
              const Xe = h.getCameraImage(Qe);
              ze.sourceTexture = Xe;
            }
          }
        }
      }
      for (let Re = 0; Re < T.length; Re++) {
        const Pe = b[Re], ue = T[Re];
        Pe !== null && ue !== void 0 && ue.update(Pe, pe, l || n);
      }
      re && re(Z, pe), pe.detectedPlanes && r.dispatchEvent({ type: "planesdetected", data: pe }), g = null;
    }
    const ie = new Sf();
    ie.setAnimationLoop(ee), this.setAnimationLoop = function(Z) {
      re = Z;
    }, this.dispose = function() {
    };
  }
}
const Nx = new mt(), Hf = new qe();
Hf.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Ix(i, e) {
  function t(d, f) {
    d.matrixAutoUpdate === !0 && d.updateMatrix(), f.value.copy(d.matrix);
  }
  function r(d, f) {
    f.color.getRGB(d.fogColor.value, wf(i)), f.isFog ? (d.fogNear.value = f.near, d.fogFar.value = f.far) : f.isFogExp2 && (d.fogDensity.value = f.density);
  }
  function a(d, f, y, E, S) {
    f.isNodeMaterial ? f.uniformsNeedUpdate = !1 : f.isMeshBasicMaterial ? s(d, f) : f.isMeshLambertMaterial ? (s(d, f), f.envMap && (d.envMapIntensity.value = f.envMapIntensity)) : f.isMeshToonMaterial ? (s(d, f), h(d, f)) : f.isMeshPhongMaterial ? (s(d, f), c(d, f), f.envMap && (d.envMapIntensity.value = f.envMapIntensity)) : f.isMeshStandardMaterial ? (s(d, f), p(d, f), f.isMeshPhysicalMaterial && m(d, f, S)) : f.isMeshMatcapMaterial ? (s(d, f), g(d, f)) : f.isMeshDepthMaterial ? s(d, f) : f.isMeshDistanceMaterial ? (s(d, f), v(d, f)) : f.isMeshNormalMaterial ? s(d, f) : f.isLineBasicMaterial ? (n(d, f), f.isLineDashedMaterial && o(d, f)) : f.isPointsMaterial ? u(d, f, y, E) : f.isSpriteMaterial ? l(d, f) : f.isShadowMaterial ? (d.color.value.copy(f.color), d.opacity.value = f.opacity) : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function s(d, f) {
    d.opacity.value = f.opacity, f.color && d.diffuse.value.copy(f.color), f.emissive && d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity), f.map && (d.map.value = f.map, t(f.map, d.mapTransform)), f.alphaMap && (d.alphaMap.value = f.alphaMap, t(f.alphaMap, d.alphaMapTransform)), f.bumpMap && (d.bumpMap.value = f.bumpMap, t(f.bumpMap, d.bumpMapTransform), d.bumpScale.value = f.bumpScale, f.side === pi && (d.bumpScale.value *= -1)), f.normalMap && (d.normalMap.value = f.normalMap, t(f.normalMap, d.normalMapTransform), d.normalScale.value.copy(f.normalScale), f.side === pi && d.normalScale.value.negate()), f.displacementMap && (d.displacementMap.value = f.displacementMap, t(f.displacementMap, d.displacementMapTransform), d.displacementScale.value = f.displacementScale, d.displacementBias.value = f.displacementBias), f.emissiveMap && (d.emissiveMap.value = f.emissiveMap, t(f.emissiveMap, d.emissiveMapTransform)), f.specularMap && (d.specularMap.value = f.specularMap, t(f.specularMap, d.specularMapTransform)), f.alphaTest > 0 && (d.alphaTest.value = f.alphaTest);
    const y = e.get(f), E = y.envMap, S = y.envMapRotation;
    E && (d.envMap.value = E, d.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(S)).transpose(), E.isCubeTexture && E.isRenderTargetTexture === !1 && d.envMapRotation.value.premultiply(Hf), d.reflectivity.value = f.reflectivity, d.ior.value = f.ior, d.refractionRatio.value = f.refractionRatio), f.lightMap && (d.lightMap.value = f.lightMap, d.lightMapIntensity.value = f.lightMapIntensity, t(f.lightMap, d.lightMapTransform)), f.aoMap && (d.aoMap.value = f.aoMap, d.aoMapIntensity.value = f.aoMapIntensity, t(f.aoMap, d.aoMapTransform));
  }
  function n(d, f) {
    d.diffuse.value.copy(f.color), d.opacity.value = f.opacity, f.map && (d.map.value = f.map, t(f.map, d.mapTransform));
  }
  function o(d, f) {
    d.dashSize.value = f.dashSize, d.totalSize.value = f.dashSize + f.gapSize, d.scale.value = f.scale;
  }
  function u(d, f, y, E) {
    d.diffuse.value.copy(f.color), d.opacity.value = f.opacity, d.size.value = f.size * y, d.scale.value = E * 0.5, f.map && (d.map.value = f.map, t(f.map, d.uvTransform)), f.alphaMap && (d.alphaMap.value = f.alphaMap, t(f.alphaMap, d.alphaMapTransform)), f.alphaTest > 0 && (d.alphaTest.value = f.alphaTest);
  }
  function l(d, f) {
    d.diffuse.value.copy(f.color), d.opacity.value = f.opacity, d.rotation.value = f.rotation, f.map && (d.map.value = f.map, t(f.map, d.mapTransform)), f.alphaMap && (d.alphaMap.value = f.alphaMap, t(f.alphaMap, d.alphaMapTransform)), f.alphaTest > 0 && (d.alphaTest.value = f.alphaTest);
  }
  function c(d, f) {
    d.specular.value.copy(f.specular), d.shininess.value = Math.max(f.shininess, 1e-4);
  }
  function h(d, f) {
    f.gradientMap && (d.gradientMap.value = f.gradientMap);
  }
  function p(d, f) {
    d.metalness.value = f.metalness, f.metalnessMap && (d.metalnessMap.value = f.metalnessMap, t(f.metalnessMap, d.metalnessMapTransform)), d.roughness.value = f.roughness, f.roughnessMap && (d.roughnessMap.value = f.roughnessMap, t(f.roughnessMap, d.roughnessMapTransform)), f.envMap && (d.envMapIntensity.value = f.envMapIntensity);
  }
  function m(d, f, y) {
    d.ior.value = f.ior, f.diffuseRoughness > 0 && (d.diffuseRoughness.value = f.diffuseRoughness, f.diffuseRoughnessMap && (d.diffuseRoughnessMap.value = f.diffuseRoughnessMap, t(f.diffuseRoughnessMap, d.diffuseRoughnessMapTransform))), f.sheen > 0 && (d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen), d.sheenRoughness.value = f.sheenRoughness, f.sheenColorMap && (d.sheenColorMap.value = f.sheenColorMap, t(f.sheenColorMap, d.sheenColorMapTransform)), f.sheenRoughnessMap && (d.sheenRoughnessMap.value = f.sheenRoughnessMap, t(f.sheenRoughnessMap, d.sheenRoughnessMapTransform))), f.clearcoat > 0 && (d.clearcoat.value = f.clearcoat, d.clearcoatRoughness.value = f.clearcoatRoughness, f.clearcoatMap && (d.clearcoatMap.value = f.clearcoatMap, t(f.clearcoatMap, d.clearcoatMapTransform)), f.clearcoatRoughnessMap && (d.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap, t(f.clearcoatRoughnessMap, d.clearcoatRoughnessMapTransform)), f.clearcoatNormalMap && (d.clearcoatNormalMap.value = f.clearcoatNormalMap, t(f.clearcoatNormalMap, d.clearcoatNormalMapTransform), d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale), f.side === pi && d.clearcoatNormalScale.value.negate())), f.dispersion > 0 && (d.dispersion.value = f.dispersion), f.retroreflectivity > 0 && (d.retroreflectivity.value = f.retroreflectivity), f.iridescence > 0 && (d.iridescence.value = f.iridescence, d.iridescenceIOR.value = f.iridescenceIOR, d.iridescenceThicknessMinimum.value = f.iridescenceThicknessMinimum, d.iridescenceThicknessMaximum.value = f.iridescenceThicknessMaximum, f.iridescenceMap && (d.iridescenceMap.value = f.iridescenceMap, t(f.iridescenceMap, d.iridescenceMapTransform)), f.iridescenceThicknessMap && (d.iridescenceThicknessMap.value = f.iridescenceThicknessMap, t(f.iridescenceThicknessMap, d.iridescenceThicknessMapTransform))), f.transmission > 0 && (d.transmission.value = f.transmission, d.transmissionSamplerMap.value = y.texture, d.transmissionSamplerSize.value.set(y.width, y.height), f.transmissionMap && (d.transmissionMap.value = f.transmissionMap, t(f.transmissionMap, d.transmissionMapTransform)), d.thickness.value = f.thickness, f.thicknessMap && (d.thicknessMap.value = f.thicknessMap, t(f.thicknessMap, d.thicknessMapTransform)), d.attenuationDistance.value = f.attenuationDistance, d.attenuationColor.value.copy(f.attenuationColor)), f.anisotropy > 0 && (d.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation), f.anisotropy * Math.sin(f.anisotropyRotation)), f.anisotropyMap && (d.anisotropyMap.value = f.anisotropyMap, t(f.anisotropyMap, d.anisotropyMapTransform))), d.specularIntensity.value = f.specularIntensity, d.specularColor.value.copy(f.specularColor), f.specularColorMap && (d.specularColorMap.value = f.specularColorMap, t(f.specularColorMap, d.specularColorMapTransform)), f.specularIntensityMap && (d.specularIntensityMap.value = f.specularIntensityMap, t(f.specularIntensityMap, d.specularIntensityMapTransform));
  }
  function g(d, f) {
    f.matcap && (d.matcap.value = f.matcap);
  }
  function v(d, f) {
    const y = e.get(f).light;
    d.referencePosition.value.setFromMatrixPosition(y.matrixWorld), d.nearDistance.value = y.shadow.camera.near, d.farDistance.value = y.shadow.camera.far;
  }
  return { refreshFogUniforms: r, refreshMaterialUniforms: a };
}
function Dx(i, e, t, r) {
  let a = {}, s = {};
  function n(y, E) {
    const S = E.program;
    r.uniformBlockBinding(y, S, a[y.id]);
  }
  function o(y, E) {
    let S = a[y.id];
    S === void 0 && (g(y), S = u(y), a[y.id] = S, y.addEventListener("dispose", d));
    const T = E.program;
    r.updateUBOMapping(y, T);
    const b = e.render.frame;
    s[y.id] !== b && (l(y), s[y.id] = b);
  }
  function u(y) {
    const E = i.createBuffer(), S = y.__size, T = y.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, E), i.bufferData(i.UNIFORM_BUFFER, S, T), i.bindBuffer(i.UNIFORM_BUFFER, null), E;
  }
  function l(y) {
    const E = a[y.id], S = y.uniforms, T = y.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, E);
    for (let b = 0, _ = S.length; b < _; b++) {
      const w = S[b];
      if (Array.isArray(w)) for (let U = 0, I = w.length; U < I; U++) c(w[U], b, U, T);
      else c(w, b, 0, T);
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function c(y, E, S, T) {
    if (p(y, E, S, T) === !0) {
      const b = y.__offset, _ = y.value;
      if (Array.isArray(_)) {
        let w = 0;
        for (let U = 0; U < _.length; U++) {
          const I = _[U], G = v(I, !0);
          h(I, y.__data, w), w += G.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else h(_, y.__data, 0);
      i.bufferSubData(i.UNIFORM_BUFFER, b, y.__data);
    }
  }
  function h(y, E, S) {
    typeof y == "number" || typeof y == "boolean" ? E[S] = y : y.isMatrix3 ? (E[S] = y.elements[0], E[S + 1] = y.elements[1], E[S + 2] = y.elements[2], E[S + 3] = 0, E[S + 4] = y.elements[3], E[S + 5] = y.elements[4], E[S + 6] = y.elements[5], E[S + 7] = 0, E[S + 8] = y.elements[6], E[S + 9] = y.elements[7], E[S + 10] = y.elements[8], E[S + 11] = 0) : ArrayBuffer.isView(y) ? E.set(y.subarray(0, E.length - S), S) : y.toArray(E, S);
  }
  function p(y, E, S, T) {
    const b = y.value, _ = E + "_" + S;
    if (Array.isArray(b)) {
      T[_] === void 0 && (T[_] = []);
      const w = T[_];
      let U = !1;
      for (let I = 0; I < b.length; I++) m(b[I], w, I) === !0 && (U = !0);
      return U;
    }
    return m(b, T, _);
  }
  function m(y, E, S) {
    if (E[S] === void 0) return typeof y == "number" || typeof y == "boolean" ? E[S] = y : ArrayBuffer.isView(y) ? E[S] = y.slice() : E[S] = y.clone(), !0;
    {
      const T = E[S];
      if (typeof y == "number" || typeof y == "boolean") {
        if (T !== y) return E[S] = y, !0;
      } else {
        if (ArrayBuffer.isView(y)) return !0;
        if (T.equals(y) === !1) return T.copy(y), !0;
      }
    }
    return !1;
  }
  function g(y) {
    const E = y.uniforms;
    let S = 0;
    const T = 16;
    for (let _ = 0, w = E.length; _ < w; _++) {
      const U = Array.isArray(E[_]) ? E[_] : [E[_]];
      for (let I = 0, G = U.length; I < G; I++) {
        const j = U[I], F = Array.isArray(j.value) ? j.value : [j.value], V = Array.isArray(E[_]) || Array.isArray(j.value);
        let P = S;
        for (let O = 0, R = F.length; O < R; O++) {
          const D = F[O], W = v(D, V), re = S % T, ee = re % W.boundary, ie = re + ee;
          S += ee, ie !== 0 && T - ie < W.storage && (S += T - ie), O === 0 && (P = S), S += W.storage;
        }
        const B = j.type === "int" ? Int32Array : j.type === "uint" ? Uint32Array : Float32Array;
        j.__data = new B((S - P) / Float32Array.BYTES_PER_ELEMENT), j.__offset = P;
      }
    }
    const b = S % T;
    return b > 0 && (S += T - b), y.__size = S, y.__cache = {}, this;
  }
  function v(y, E) {
    const S = { boundary: 0, storage: 0 };
    return typeof y == "number" || typeof y == "boolean" ? (S.boundary = 4, S.storage = 4) : y.isVector2 ? (S.boundary = 8, S.storage = 8) : y.isVector3 || y.isColor ? (S.boundary = 16, S.storage = 12) : y.isVector4 ? (S.boundary = 16, S.storage = 16) : y.isMatrix3 ? (S.boundary = 16, S.storage = 48) : y.isMatrix4 ? (S.boundary = 16, S.storage = 64) : y.isTexture ? je("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(y) ? (S.boundary = 16, S.storage = y.byteLength) : je("WebGLRenderer: Unsupported uniform value type.", y), E === !0 && (S.boundary = 16, S.storage = Math.ceil(S.storage / 16) * 16), S;
  }
  function d(y) {
    const E = y.target;
    E.removeEventListener("dispose", d), i.deleteBuffer(a[E.id]), delete a[E.id], delete s[E.id];
  }
  function f() {
    for (const y in a) i.deleteBuffer(a[y]);
    a = {}, s = {};
  }
  return { bind: n, update: o, dispose: f };
}
class Gf extends li {
  constructor(e = null, t = 1, r = 1, a, s, n, o, u, l = Pt, c = Pt, h, p) {
    super(null, n, o, u, l, c, a, s, h, p), this.isDataTexture = !0, this.image = { data: e, width: t, height: r }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const Ox = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
let Yi = null;
function Ux() {
  return Yi === null && (Yi = new Gf(Ox, 16, 16, _a, sr), Yi.name = "DFG_LUT", Yi.minFilter = fi, Yi.magFilter = fi, Yi.wrapS = Sr, Yi.wrapT = Sr, Yi.generateMipmaps = !1, Yi.needsUpdate = !0), Yi;
}
class Fx {
  constructor(e = {}) {
    const { canvas: t = sv(), context: r = null, depth: a = !0, stencil: s = !1, alpha: n = !1, antialias: o = !1, premultipliedAlpha: u = !0, preserveDrawingBuffer: l = !1, powerPreference: c = "default", failIfMajorPerformanceCaveat: h = !1, reversedDepthBuffer: p = !1, outputBufferType: m = bi } = e;
    this.isWebGLRenderer = !0;
    let g;
    if (r !== null) {
      if (typeof WebGLRenderingContext < "u" && r instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = r.getContextAttributes().alpha;
    } else g = n;
    const v = m, d = /* @__PURE__ */ new Set([iu, tu, eu]), f = /* @__PURE__ */ new Set([bi, ar, wn, Ss, Jh, Kh]), y = new Uint32Array(4), E = new Int32Array(4), S = { textures: [], min: [], max: [], resolution: [], intensity: [] };
    let T = null, b = null;
    const _ = [], w = [];
    let U = null;
    this.domElement = t, this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = Mr, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const I = this;
    let G = !1, j = null, F = null, V = null, P = null;
    this._outputColorSpace = Mi;
    let B = 0, O = 0, R = null, D = -1, W = null;
    const re = new wt(), ee = new wt();
    let ie = null;
    const Z = new We(0);
    let pe = 0, Re = t.width, Pe = t.height, ue = 1, Ne = null, Qe = null;
    const ze = new wt(0, 0, Re, Pe), Xe = new wt(0, 0, Re, Pe);
    let Tt = !1;
    const xt = new An(), Ut = new nu();
    let pt = !1, Gt = !1;
    const ht = new mt(), $t = new $(), Mt = new wt(), Ft = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Vt = !1;
    function Wt() {
      return R === null ? ue : 1;
    }
    let N = r;
    function Q(M, k) {
      return t.getContext(M, k);
    }
    let De, gt, ve, Et, ke, He, C, x, X, oe, te, ye, _e, H, se, we, Ie, L, ce, le, fe, Te, Se;
    try {
      const M = { alpha: !0, depth: a, stencil: s, antialias: o, premultipliedAlpha: u, preserveDrawingBuffer: l, powerPreference: c, failIfMajorPerformanceCaveat: h };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${wg}`), t.addEventListener("webglcontextlost", $e, !1), t.addEventListener("webglcontextrestored", Fe, !1), t.addEventListener("webglcontextcreationerror", be, !1), N === null) {
        const k = "webgl2";
        if (N = Q(k, M), N === null) throw Q(k) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      de();
    } catch (M) {
      throw t.removeEventListener("webglcontextlost", $e, !1), t.removeEventListener("webglcontextrestored", Fe, !1), t.removeEventListener("webglcontextcreationerror", be, !1), ct("WebGLRenderer: " + M.message), M;
    }
    function de() {
      De = new Iy(N), De.init(), fe = new Tx(N, De), gt = new My(N, De, e, fe), ve = new Mx(N, De), gt.reversedDepthBuffer && p && ve.buffers.depth.setReversed(!0), F = N.createFramebuffer(), V = N.createFramebuffer(), P = N.createFramebuffer(), Et = new Uy(N), ke = new nx(), He = new wx(N, De, ve, ke, gt, fe, Et), C = new Ny(I), x = new bv(N), Te = new Sy(N, x), X = new Dy(N, x, Et, Te), oe = new ky(N, X, x, Te, Et), L = new Fy(N, gt, He), se = new by(ke), te = new sx(I, C, De, gt, Te, se), ye = new Ix(I, ke), _e = new lx(), H = new fx(De), Ie = new yy(I, C, ve, oe, g, u), we = new xx(I, oe, gt), Se = new Dx(N, Et, gt, ve), ce = new xy(N, De, Et), le = new Oy(N, De, Et), Et.programs = te.programs, I.capabilities = gt, I.extensions = De, I.properties = ke, I.renderLists = _e, I.shadowMap = we, I.state = ve, I.info = Et;
    }
    v !== bi && (U = new Hy(v, t.width, t.height, o, a, s));
    const Ce = new Lx(I, N);
    this.xr = Ce, this.getContext = function() {
      return N;
    }, this.getContextAttributes = function() {
      return N.getContextAttributes();
    }, this.forceContextLoss = function() {
      const M = De.get("WEBGL_lose_context");
      M && M.loseContext();
    }, this.forceContextRestore = function() {
      const M = De.get("WEBGL_lose_context");
      M && M.restoreContext();
    }, this.getPixelRatio = function() {
      return ue;
    }, this.setPixelRatio = function(M) {
      M === void 0 || M === ue || (ue = M, this.setSize(Re, Pe, !1));
    }, this.getSize = function(M) {
      return M.set(Re, Pe);
    }, this.setSize = function(M, k, K = !0) {
      if (Ce.isPresenting) {
        je("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Re = M, Pe = k, t.width = Math.floor(M * ue), t.height = Math.floor(k * ue), K === !0 && (t.style.width = M + "px", t.style.height = k + "px"), U !== null && U.setSize(t.width, t.height), this.setViewport(0, 0, M, k);
    }, this.getDrawingBufferSize = function(M) {
      return M.set(Re * ue, Pe * ue).floor();
    }, this.setDrawingBufferSize = function(M, k, K) {
      Re = M, Pe = k, ue = K, t.width = Math.floor(M * K), t.height = Math.floor(k * K), U !== null && U.setSize(t.width, t.height), this.setViewport(0, 0, M, k);
    }, this.setEffects = function(M) {
      if (v === bi) {
        ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (M) {
        for (let k = 0; k < M.length; k++) if (M[k].isOutputPass === !0) {
          je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      U.setEffects(M || []);
    }, this.getCurrentViewport = function(M) {
      return M.copy(re);
    }, this.getViewport = function(M) {
      return M.copy(ze);
    }, this.setViewport = function(M, k, K, Y) {
      M.isVector4 ? ze.set(M.x, M.y, M.z, M.w) : ze.set(M, k, K, Y), ve.viewport(re.copy(ze).multiplyScalar(Wt()).round());
    }, this.getScissor = function(M) {
      return M.copy(Xe);
    }, this.setScissor = function(M, k, K, Y) {
      M.isVector4 ? Xe.set(M.x, M.y, M.z, M.w) : Xe.set(M, k, K, Y), ve.scissor(ee.copy(Xe).multiplyScalar(Wt()).round());
    }, this.getScissorTest = function() {
      return Tt;
    }, this.setScissorTest = function(M) {
      ve.setScissorTest(Tt = M);
    }, this.setOpaqueSort = function(M) {
      Ne = M;
    }, this.setTransparentSort = function(M) {
      Qe = M;
    }, this.getClearColor = function(M) {
      return M.copy(Ie.getClearColor());
    }, this.setClearColor = function() {
      Ie.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Ie.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ie.setClearAlpha(...arguments);
    }, this.clear = function(M = !0, k = !0, K = !0) {
      let Y = 0;
      if (M) {
        let q = !1;
        if (R !== null) {
          const me = R.texture.format;
          q = d.has(me);
        }
        if (q) {
          const me = R.texture.type, Ee = f.has(me), Me = Ie.getClearColor(), Le = Ie.getClearAlpha(), Ge = Me.r, Ye = Me.g, nt = Me.b;
          Ee ? (y[0] = Ge, y[1] = Ye, y[2] = nt, y[3] = Le, N.clearBufferuiv(N.COLOR, 0, y)) : (E[0] = Ge, E[1] = Ye, E[2] = nt, E[3] = Le, N.clearBufferiv(N.COLOR, 0, E));
        } else Y |= N.COLOR_BUFFER_BIT;
      }
      k && (Y |= N.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), K && (Y |= N.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), Y !== 0 && N.clear(Y);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function(M) {
      M.setRenderer(this), j = M;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", $e, !1), t.removeEventListener("webglcontextrestored", Fe, !1), t.removeEventListener("webglcontextcreationerror", be, !1), U !== null && U.dispose(), Ie.dispose(), _e.dispose(), H.dispose(), He.dispose(), ke.dispose(), C.dispose(), oe.dispose(), X.dispose(), Te.dispose(), Se.dispose(), te.dispose(), Ce.dispose(), Ce.removeEventListener("sessionstart", Is), Ce.removeEventListener("sessionend", Ds), Wi.stop();
    };
    function $e(M) {
      M.preventDefault(), ju("WebGLRenderer: Context Lost."), G = !0;
    }
    function Fe() {
      ju("WebGLRenderer: Context Restored."), G = !1;
      const M = Et.autoReset, k = we.enabled, K = we.autoUpdate, Y = we.needsUpdate, q = we.type;
      de(), Et.autoReset = M, we.enabled = k, we.autoUpdate = K, we.needsUpdate = Y, we.type = q;
    }
    function be(M) {
      ct("WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function et(M) {
      const k = M.target;
      k.removeEventListener("dispose", et), ut(k);
    }
    function ut(M) {
      On(M), ke.remove(M);
    }
    function On(M) {
      const k = ke.get(M).programs;
      k !== void 0 && (k.forEach(function(K) {
        te.releaseProgram(K);
      }), (M.isShaderMaterial || M.isNodeMaterial) && te.releaseShaderCache(M));
    }
    this.renderBufferDirect = function(M, k, K, Y, q, me) {
      k === null && (k = Ft);
      const Ee = q.isMesh && q.matrixWorld.determinantAffine() < 0, Me = xe(M, k, K, Y, q);
      ve.setMaterial(Y, Ee);
      let Le = K.index, Ge = 1;
      if (Y.wireframe === !0) {
        if (Le = X.getWireframeAttribute(K), Le === void 0) return;
        Ge = 2;
      }
      const Ye = K.drawRange, nt = K.attributes.position;
      let Oe = Ye.start * Ge, lt = (Ye.start + Ye.count) * Ge;
      me !== null && (Oe = Math.max(Oe, me.start * Ge), lt = Math.min(lt, (me.start + me.count) * Ge)), Le !== null ? (Oe = Math.max(Oe, 0), lt = Math.min(lt, Le.count)) : nt != null && (Oe = Math.max(Oe, 0), lt = Math.min(lt, nt.count));
      const At = lt - Oe;
      if (At < 0 || At === 1 / 0) return;
      Te.setup(q, Y, Me, K, Le);
      let vt, yt = ce;
      if (Le !== null && (vt = x.get(Le), yt = le, yt.setIndex(vt)), q.isMesh) Y.wireframe === !0 ? (ve.setLineWidth(Y.wireframeLinewidth * Wt()), yt.setMode(N.LINES)) : yt.setMode(N.TRIANGLES);
      else if (q.isLine) {
        let Rt = Y.linewidth;
        Rt === void 0 && (Rt = 1), ve.setLineWidth(Rt * Wt()), q.isLineSegments ? yt.setMode(N.LINES) : q.isLineLoop ? yt.setMode(N.LINE_LOOP) : yt.setMode(N.LINE_STRIP);
      } else q.isPoints ? yt.setMode(N.POINTS) : q.isSprite && yt.setMode(N.TRIANGLES);
      if (q.isBatchedMesh) if (De.get("WEBGL_multi_draw")) yt.renderMultiDraw(q._multiDrawStarts, q._multiDrawCounts, q._multiDrawCount);
      else {
        const Rt = q._multiDrawStarts, Ue = q._multiDrawCounts, hi = q._multiDrawCount, Kr = Le ? x.get(Le).bytesPerElement : 1, Qr = ke.get(Y).currentProgram.getUniforms();
        for (let ei = 0; ei < hi; ei++) Qr.setValue(N, "_gl_DrawID", ei), yt.render(Rt[ei] / Kr, Ue[ei]);
      }
      else if (q.isInstancedMesh) yt.renderInstances(Oe, At, q.count);
      else if (K.isInstancedBufferGeometry) {
        const Rt = K._maxInstanceCount !== void 0 ? K._maxInstanceCount : 1 / 0, Ue = Math.min(K.instanceCount, Rt);
        yt.renderInstances(Oe, At, Ue);
      } else yt.render(Oe, At);
    };
    function Ls(M, k, K, Y) {
      j !== null && M.isNodeMaterial && j.setObject(Y, M), pt === !0 && se.setState(M, K, !1), M.transparent === !0 && M.side === ir && M.forceSinglePass === !1 ? (M.side = pi, M.needsUpdate = !0, Er(M, k, Y), M.side = Xr, M.needsUpdate = !0, Er(M, k, Y), M.side = ir) : Er(M, k, Y);
    }
    this.compile = function(M, k, K = null) {
      K === null && (K = M), j !== null && j.renderStart(M, k, K), b = H.get(K), b.init(k), w.push(b), K.traverseVisible(function(q) {
        q.isLight && q.layers.test(k.layers) && (b.pushLight(q), q.castShadow && b.pushShadow(q));
      }), M !== K && M.traverseVisible(function(q) {
        q.isLight && q.layers.test(k.layers) && (b.pushLight(q), q.castShadow && b.pushShadow(q));
      }), b.setupLights(), j !== null && j.updateLights(b.state.lightsArray), Gt = this.localClippingEnabled, pt = se.init(this.clippingPlanes, Gt), pt === !0 && se.setGlobalState(this.clippingPlanes, k), j !== null && we.render(b.state.shadowsArray, K, k);
      const Y = /* @__PURE__ */ new Set();
      return M.traverse(function(q) {
        if (!(q.isMesh || q.isPoints || q.isLine || q.isSprite)) return;
        const me = q.material;
        if (me) if (Array.isArray(me)) for (let Ee = 0; Ee < me.length; Ee++) {
          const Me = me[Ee];
          Ls(Me, K, k, q), Y.add(Me);
        }
        else Ls(me, K, k, q), Y.add(me);
      }), b = w.pop(), j !== null && j.renderEnd(), Y;
    }, this.compileAsync = function(M, k, K = null) {
      const Y = this.compile(M, k, K);
      return new Promise((q) => {
        function me() {
          if (Y.forEach(function(Ee) {
            const Me = ke.get(Ee).currentProgram;
            (Me === void 0 || Me.isReady()) && Y.delete(Ee);
          }), Y.size === 0) {
            q(M);
            return;
          }
          setTimeout(me, 10);
        }
        De.get("KHR_parallel_shader_compile") !== null ? me() : setTimeout(me, 10);
      });
    };
    let Ea = null;
    function Ns(M) {
      Ea && Ea(M);
    }
    function Is() {
      Wi.stop();
    }
    function Ds() {
      Wi.start();
    }
    const Wi = new Sf();
    Wi.setAnimationLoop(Ns), typeof self < "u" && Wi.setContext(self), this.setAnimationLoop = function(M) {
      Ea = M, Ce.setAnimationLoop(M), M === null ? Wi.stop() : Wi.start();
    }, Ce.addEventListener("sessionstart", Is), Ce.addEventListener("sessionend", Ds), this.render = function(M, k) {
      if (k !== void 0 && k.isCamera !== !0) {
        ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (G === !0) return;
      j !== null && j.renderStart(M, k);
      const K = Ce.enabled === !0 && Ce.isPresenting === !0, Y = U !== null && (R === null || K) && U.begin(I, R);
      if (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(), k.parent === null && k.matrixWorldAutoUpdate === !0 && k.updateMatrixWorld(), Ce.enabled === !0 && Ce.isPresenting === !0 && (U === null || U.isCompositing() === !1) && (Ce.cameraAutoUpdate === !0 && Ce.updateCamera(k), k = Ce.getCamera()), M.isScene === !0 && M.onBeforeRender(I, M, k, R), b = H.get(M, w.length), b.init(k), b.state.textureUnits = He.getTextureUnits(), w.push(b), ht.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse), k.isArrayCamera ? Ut.setFromArrayCamera(k) : xt.setFromProjectionMatrix(ht, Hi, k.reversedDepth), Gt = this.localClippingEnabled, pt = se.init(this.clippingPlanes, Gt), T = _e.get(M, _.length), T.init(), _.push(T), this.info.render.frame++, Ce.enabled === !0 && Ce.isPresenting === !0) {
        const me = I.xr.getDepthSensingMesh();
        me !== null && Zr(me, k, -1 / 0, I.sortObjects);
      }
      Zr(M, k, 0, I.sortObjects), T.finish(), j !== null && j.updateLights(b.state.lightsArray), I.sortObjects === !0 && T.sort(Ne, Qe), Vt = Ce.enabled === !1 || Ce.isPresenting === !1 || Ce.hasDepthSensing() === !1, Vt && Ie.addToRenderList(T, M), this.info.autoReset === !0 && this.info.reset(), pt === !0 && se.beginShadows();
      const q = b.state.shadowsArray;
      if (we.render(q, M, k), pt === !0 && se.endShadows(), (Y && U.hasRenderPass()) === !1) {
        const me = T.opaque, Ee = T.transmissive;
        if (b.setupLights(), k.isArrayCamera) {
          const Me = k.cameras;
          if (Ee.length > 0) for (let Le = 0, Ge = Me.length; Le < Ge; Le++) {
            const Ye = Me[Le];
            Us(me, Ee, M, Ye);
          }
          Vt && Ie.render(M);
          for (let Le = 0, Ge = Me.length; Le < Ge; Le++) {
            const Ye = Me[Le];
            Os(T, M, Ye, Ye.viewport);
          }
        } else Ee.length > 0 && Us(me, Ee, M, k), Vt && Ie.render(M), Os(T, M, k);
      }
      R !== null && O === 0 && (He.updateMultisampleRenderTarget(R), He.updateRenderTargetMipmap(R)), Y && U.end(I), M.isScene === !0 && M.onAfterRender(I, M, k), Te.resetDefaultState(), D = -1, W = null, w.pop(), w.length > 0 ? (b = w[w.length - 1], He.setTextureUnits(b.state.textureUnits), pt === !0 && se.setGlobalState(I.clippingPlanes, b.state.camera)) : b = null, _.pop(), _.length > 0 ? T = _[_.length - 1] : T = null, j !== null && j.renderEnd();
    };
    function Zr(M, k, K, Y) {
      if (M.visible === !1) return;
      if (M.layers.test(k.layers)) {
        if (M.isGroup) K = M.renderOrder;
        else if (M.isLOD) M.autoUpdate === !0 && M.update(k);
        else if (M.isLight) b.pushLight(M), M.castShadow && b.pushShadow(M);
        else if (M.isSprite) {
          const me = k.isArrayCamera ? Ut : xt;
          if (!M.frustumCulled || M.intersectsFrustum(me)) {
            Y && Mt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ht);
            const Ee = oe.update(M), Me = M.material;
            Me.visible && T.push(M, Ee, Me, K, Mt.z, null, k);
          }
        } else if (M.isMesh || M.isLine || M.isPoints) {
          const me = k.isArrayCamera ? Ut : xt;
          if (!M.frustumCulled || M.intersectsFrustum(me)) {
            const Ee = oe.update(M), Me = M.material;
            if (Y && (M.boundingSphere !== void 0 ? (M.boundingSphere === null && M.computeBoundingSphere(), Mt.copy(M.boundingSphere.center)) : (Ee.boundingSphere === null && Ee.computeBoundingSphere(), Mt.copy(Ee.boundingSphere.center)), Mt.applyMatrix4(M.matrixWorld).applyMatrix4(ht)), Array.isArray(Me)) {
              const Le = Ee.groups;
              for (let Ge = 0, Ye = Le.length; Ge < Ye; Ge++) {
                const nt = Le[Ge], Oe = Me[nt.materialIndex];
                Oe && Oe.visible && T.push(M, Ee, Oe, K, Mt.z, nt, k);
              }
            } else Me.visible && T.push(M, Ee, Me, K, Mt.z, null, k);
          }
        }
      }
      const q = M.children;
      for (let me = 0, Ee = q.length; me < Ee; me++) Zr(q[me], k, K, Y);
    }
    function Os(M, k, K, Y) {
      const { opaque: q, transmissive: me, transparent: Ee } = M;
      b.setupLightsView(K), pt === !0 && se.setGlobalState(I.clippingPlanes, K), Y && ve.viewport(re.copy(Y)), q.length > 0 && Jr(q, k, K), me.length > 0 && Jr(me, k, K), Ee.length > 0 && Jr(Ee, k, K), ve.buffers.depth.setTest(!0), ve.buffers.depth.setMask(!0), ve.buffers.color.setMask(!0), ve.setPolygonOffset(!1);
    }
    function Us(M, k, K, Y) {
      if ((K.isScene === !0 ? K.overrideMaterial : null) !== null) return;
      if (b.state.transmissionRenderTarget[Y.id] === void 0) {
        const nt = De.has("EXT_color_buffer_half_float") || De.has("EXT_color_buffer_float");
        b.state.transmissionRenderTarget[Y.id] = new Ni(1, 1, { generateMipmaps: !0, type: nt ? sr : bi, minFilter: ys, samples: Math.max(4, gt.samples), stencilBuffer: s, resolveDepthBuffer: !1, resolveStencilBuffer: !1, storeMultisampledDepthBuffer: !1, storeMultisampledStencilBuffer: !1, colorSpace: at.workingColorSpace });
      }
      const q = b.state.transmissionRenderTarget[Y.id], me = Y.viewport || re;
      q.setSize(me.z * I.transmissionResolutionScale, me.w * I.transmissionResolutionScale);
      const Ee = I.getRenderTarget(), Me = I.getActiveCubeFace(), Le = I.getActiveMipmapLevel();
      I.setRenderTarget(q), I.getClearColor(Z), pe = I.getClearAlpha(), pe < 1 && I.setClearColor(16777215, 0.5), I.clear(), Vt && Ie.render(K);
      const Ge = I.toneMapping;
      I.toneMapping = Mr;
      const Ye = Y.viewport;
      if (Y.viewport !== void 0 && (Y.viewport = void 0), b.setupLightsView(Y), pt === !0 && se.setGlobalState(I.clippingPlanes, Y), Jr(M, K, Y), He.updateMultisampleRenderTarget(q), He.updateRenderTargetMipmap(q), De.has("WEBGL_multisampled_render_to_texture") === !1) {
        let nt = !1;
        for (let Oe = 0, lt = k.length; Oe < lt; Oe++) {
          const At = k[Oe], { object: vt, geometry: yt, material: Rt, group: Ue } = At;
          if (Rt.side === ir && vt.layers.test(Y.layers)) {
            const hi = Rt.side;
            Rt.side = pi, Rt.needsUpdate = !0, Fs(vt, K, Y, yt, Rt, Ue), Rt.side = hi, Rt.needsUpdate = !0, nt = !0;
          }
        }
        nt === !0 && (He.updateMultisampleRenderTarget(q), He.updateRenderTargetMipmap(q));
      }
      I.setRenderTarget(Ee, Me, Le), I.setClearColor(Z, pe), Ye !== void 0 && (Y.viewport = Ye), I.toneMapping = Ge;
    }
    function Jr(M, k, K) {
      const Y = k.isScene === !0 ? k.overrideMaterial : null;
      for (let q = 0, me = M.length; q < me; q++) {
        const Ee = M[q], { object: Me, geometry: Le, group: Ge } = Ee;
        let Ye = Ee.material;
        Ye.allowOverride === !0 && Y !== null && (Ye = Y), Me.layers.test(K.layers) && Fs(Me, k, K, Le, Ye, Ge);
      }
    }
    function Fs(M, k, K, Y, q, me) {
      j !== null && q.isNodeMaterial && j.setObject(M, q), M.onBeforeRender(I, k, K, Y, q, me), M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse, M.matrixWorld), M.normalMatrix.getNormalMatrix(M.modelViewMatrix), q.onBeforeRender(I, k, K, Y, M, me), q.transparent === !0 && q.side === ir && q.forceSinglePass === !1 ? (q.side = pi, q.needsUpdate = !0, I.renderBufferDirect(K, k, Y, q, M, me), q.side = Xr, q.needsUpdate = !0, I.renderBufferDirect(K, k, Y, q, M, me), q.side = ir) : I.renderBufferDirect(K, k, Y, q, M, me), M.onAfterRender(I, k, K, Y, q, me);
    }
    function ks(M) {
      let k = 0;
      for (const K of M) K.texture !== null && k++;
      return k;
    }
    function Er(M, k, K) {
      k.isScene !== !0 && (k = Ft);
      const Y = ke.get(M), q = b.state.lights, me = b.state.shadowsArray, Ee = q.state.version, Me = te.getParameters(M, q.state, me, k, K, b.state.lightProbeGridArray), Le = te.getProgramCacheKey(Me);
      let Ge = Y.programs;
      Y.environment = M.isMeshStandardMaterial || M.isMeshLambertMaterial || M.isMeshPhongMaterial ? k.environment : null, Y.fog = k.fog;
      const Ye = M.isMeshStandardMaterial || M.isMeshLambertMaterial && !M.envMap || M.isMeshPhongMaterial && !M.envMap;
      Y.envMap = C.get(M.envMap || Y.environment, Ye), Y.envMapRotation = Y.environment !== null && M.envMap === null ? k.environmentRotation : M.envMapRotation, Ge === void 0 && (M.addEventListener("dispose", et), Ge = /* @__PURE__ */ new Map(), Y.programs = Ge, Y.programVariants = /* @__PURE__ */ new Map());
      let nt = Ge.get(Le);
      if (nt !== void 0) {
        if (Y.currentProgram === nt && Y.lightsStateVersion === Ee) return z(M, Me), nt;
      } else Me.uniforms = te.getUniforms(M), j !== null && M.isNodeMaterial && j.build(M, K, Me), M.onBeforeCompile(Me, I), nt = te.acquireProgram(Me, Le), Ge.set(Le, nt), Y.uniforms = Me.uniforms;
      const Oe = Y.uniforms;
      return (!M.isShaderMaterial && !M.isRawShaderMaterial || M.clipping === !0) && (Oe.clippingPlanes = se.uniform), z(M, Me), Y.needsLights = or(M), Y.lightsStateVersion = Ee, Y.needsLights && (Oe.ambientLightColor.value = q.state.ambient, Oe.sunLights.value = q.state.sun, Oe.sunLightShadows.value = q.state.sunShadow, Oe.directionalLights.value = q.state.directional, Oe.directionalLightShadows.value = q.state.directionalShadow, Oe.spotLights.value = q.state.spot, Oe.spotLightShadows.value = q.state.spotShadow, Oe.rectAreaLights.value = q.state.rectArea, Oe.ltc_1.value = q.state.rectAreaLTC1, Oe.ltc_2.value = q.state.rectAreaLTC2, Oe.pointLights.value = q.state.point, Oe.pointLightShadows.value = q.state.pointShadow, Oe.hemisphereLights.value = q.state.hemi, Oe.sunShadowMatrix.value = q.state.sunShadowMatrix, Oe.sunShadowCascade.value = q.state.sunShadowCascade, Oe.directionalShadowMatrix.value = q.state.directionalShadowMatrix, Oe.spotLightMatrix.value = q.state.spotLightMatrix, Oe.spotLightMap.value = q.state.spotLightMap, Oe.pointShadowMatrix.value = q.state.pointShadowMatrix), Y.numLightProbeGrids = ks(b.state.lightProbeGridArray), Y.currentProgram = nt, Y.uniformsList = null, nt;
    }
    function Bs(M, k, K, Y, q) {
      const me = ke.get(M), Ee = me.currentProgram.id + "," + Y + "," + q;
      let Me = me.programVariants.get(Ee);
      return Me === void 0 ? (Me = Er(M, k, K), me.programVariants.set(Ee, Me)) : (me.currentProgram = Me, me.uniformsList = null, me.outputColorSpace = Y, me.toneMapping = q), Me;
    }
    function he(M) {
      if (M.uniformsList === null) {
        const k = M.currentProgram.getUniforms();
        M.uniformsList = Bo.seqWithValue(k.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function z(M, k) {
      const K = ke.get(M);
      K.outputColorSpace = k.outputColorSpace, K.batching = k.batching, K.batchingColor = k.batchingColor, K.instancing = k.instancing, K.instancingColor = k.instancingColor, K.instancingMorph = k.instancingMorph, K.skinning = k.skinning, K.morphTargets = k.morphTargets, K.morphNormals = k.morphNormals, K.morphColors = k.morphColors, K.morphTargetsCount = k.morphTargetsCount, K.numClippingPlanes = k.numClippingPlanes, K.numIntersection = k.numClipIntersection, K.vertexAlphas = k.vertexAlphas, K.vertexTangents = k.vertexTangents, K.toneMapping = k.toneMapping;
    }
    function xe(M, k, K, Y, q) {
      k.isScene !== !0 && (k = Ft), He.resetTextureUnits();
      const me = k.fog, Ee = Y.isMeshStandardMaterial || Y.isMeshLambertMaterial || Y.isMeshPhongMaterial ? k.environment : null, Me = R === null ? I.outputColorSpace : R.isXRRenderTarget === !0 ? R.texture.colorSpace : at.workingColorSpace, Le = Y.isMeshStandardMaterial || Y.isMeshLambertMaterial && !Y.envMap || Y.isMeshPhongMaterial && !Y.envMap, Ge = C.get(Y.envMap || Ee, Le), Ye = Y.vertexColors === !0 && !!K.attributes.color && K.attributes.color.itemSize === 4, nt = !!K.attributes.tangent && (!!Y.normalMap || Y.anisotropy > 0), Oe = !!K.morphAttributes.position, lt = !!K.morphAttributes.normal, At = !!K.morphAttributes.color;
      let vt = Mr;
      Y.toneMapped && (R === null || R.isXRRenderTarget === !0) && (vt = I.toneMapping);
      const yt = K.morphAttributes.position || K.morphAttributes.normal || K.morphAttributes.color, Rt = yt !== void 0 ? yt.length : 0, Ue = ke.get(Y), hi = b.state.lights;
      if (pt === !0 && (Gt === !0 || M !== W)) {
        const _t = M === W && Y.id === D;
        se.setState(Y, M, _t);
      }
      let Kr = !1, Qr = !1;
      Y.version === Ue.__version ? Ue.needsLights && Ue.lightsStateVersion !== hi.state.version || q.isBatchedMesh && Ue.batching === !1 || !q.isBatchedMesh && Ue.batching === !0 || q.isBatchedMesh && Ue.batchingColor === !0 && q._colorsTexture === null || q.isBatchedMesh && Ue.batchingColor === !1 && q._colorsTexture !== null || q.isInstancedMesh && Ue.instancing === !1 || !q.isInstancedMesh && Ue.instancing === !0 || q.isSkinnedMesh && Ue.skinning === !1 || !q.isSkinnedMesh && Ue.skinning === !0 || q.isInstancedMesh && Ue.instancingColor === !0 && q.instanceColor === null || q.isInstancedMesh && Ue.instancingColor === !1 && q.instanceColor !== null || q.isInstancedMesh && Ue.instancingMorph === !0 && q.morphTexture === null || q.isInstancedMesh && Ue.instancingMorph === !1 && q.morphTexture !== null || Ue.envMap !== Ge || Y.fog === !0 && Ue.fog !== me || Ue.numClippingPlanes !== void 0 && (Ue.numClippingPlanes !== se.numPlanes || Ue.numIntersection !== se.numIntersection) || Ue.vertexAlphas !== Ye || Ue.vertexTangents !== nt || Ue.morphTargets !== Oe || Ue.morphNormals !== lt || Ue.morphColors !== At || Ue.morphTargetsCount !== Rt || Ue.numLightProbeGrids !== ks(b.state.lightProbeGridArray) ? Kr = !0 : (Ue.outputColorSpace !== Me || Ue.toneMapping !== vt) && (Qr = !0) : (Kr = !0, Ue.__version = Y.version);
      let ei = Ue.currentProgram;
      (Kr === !0 || Qr === !0) && (ei = Qr === !0 ? Bs(Y, k, q, Me, vt) : Er(Y, k, q), j && Y.isNodeMaterial && j.onUpdateProgram(Y, ei, Ue));
      let Un = !1, Ar = !1, ea = !1;
      const ot = ei.getUniforms(), jt = Ue.uniforms;
      if (ve.useProgram(ei.program) && (Un = !0, Ar = !0, ea = !0), Y.id !== D && (D = Y.id, Ar = !0), Un || W !== M) {
        ve.buffers.depth.getReversed() && M.reversedDepth !== !0 && (M._reversedDepth = !0, M.updateProjectionMatrix()), ot.setValue(N, "projectionMatrix", M.projectionMatrix), ot.setValue(N, "viewMatrix", M.matrixWorldInverse);
        const _t = ot.map.cameraPosition;
        _t !== void 0 && _t.setValue(N, $t.setFromMatrixPosition(M.matrixWorld)), gt.logarithmicDepthBuffer && ot.setValue(N, "logDepthBufFC", 2 / (Math.log(M.far + 1) / Math.LN2)), (Y.isMeshPhongMaterial || Y.isMeshToonMaterial || Y.isMeshLambertMaterial || Y.isMeshBasicMaterial || Y.isMeshStandardMaterial || Y.isShaderMaterial) && ot.setValue(N, "isOrthographic", M.isOrthographicCamera === !0), W !== M && (W = M, Ar = !0, ea = !0);
      }
      if (Ue.needsLights && (hi.state.sunShadowMap.length > 0 && ot.setValue(N, "sunShadowMap", hi.state.sunShadowMap, He), hi.state.directionalShadowMap.length > 0 && ot.setValue(N, "directionalShadowMap", hi.state.directionalShadowMap, He), hi.state.spotShadowMap.length > 0 && ot.setValue(N, "spotShadowMap", hi.state.spotShadowMap, He), hi.state.pointShadowMap.length > 0 && ot.setValue(N, "pointShadowMap", hi.state.pointShadowMap, He)), q.isSkinnedMesh) {
        ot.setOptional(N, q, "bindMatrix"), ot.setOptional(N, q, "bindMatrixInverse");
        const _t = q.skeleton;
        _t && (_t.boneTexture === null && _t.computeBoneTexture(), ot.setValue(N, "boneTexture", _t.boneTexture, He));
      }
      q.isBatchedMesh && (ot.setOptional(N, q, "batchingTexture"), ot.setValue(N, "batchingTexture", q._matricesTexture, He), ot.setOptional(N, q, "batchingIdTexture"), ot.setValue(N, "batchingIdTexture", q._indirectTexture, He), ot.setOptional(N, q, "batchingColorTexture"), q._colorsTexture !== null && ot.setValue(N, "batchingColorTexture", q._colorsTexture, He));
      const Oi = K.morphAttributes;
      if ((Oi.position !== void 0 || Oi.normal !== void 0 || Oi.color !== void 0) && L.update(q, K, ei), (Ar || Ue.receiveShadow !== q.receiveShadow) && (Ue.receiveShadow = q.receiveShadow, ot.setValue(N, "receiveShadow", q.receiveShadow)), (Y.isMeshStandardMaterial || Y.isMeshLambertMaterial || Y.isMeshPhongMaterial) && Y.envMap === null && k.environment !== null && (jt.envMapIntensity.value = k.environmentIntensity), jt.dfgLUT !== void 0 && (jt.dfgLUT.value = Ux()), Ar) {
        if (ot.setValue(N, "toneMappingExposure", I.toneMappingExposure), Ue.needsLights && Zt(jt, ea), me && Y.fog === !0 && ye.refreshFogUniforms(jt, me), ye.refreshMaterialUniforms(jt, Y, ue, Pe, b.state.transmissionRenderTarget[M.id]), Ue.needsLights && Ue.numLightProbeGrids > 0) {
          const _t = S;
          let ti = 0;
          for (const ji of b.state.lightProbeGridArray) ji.texture !== null && (_t.textures[ti] = ji.texture, _t.min[ti] = ji.boundingBox.min, _t.max[ti] = ji.boundingBox.max, _t.resolution[ti] = ji.resolution, _t.intensity[ti] = ji.intensity, ti++);
          for (const ji in _t) _t[ji].length = ti;
          jt.probesSH.value = _t.textures, jt.probesMin.value = _t.min, jt.probesMax.value = _t.max, jt.probesResolution.value = _t.resolution, jt.probesIntensity.value = _t.intensity;
        }
        Bo.upload(N, he(Ue), jt, He);
      }
      if (Y.isShaderMaterial && Y.uniformsNeedUpdate === !0 && (Bo.upload(N, he(Ue), jt, He), Y.uniformsNeedUpdate = !1), Y.isSpriteMaterial && ot.setValue(N, "center", q.center), ot.setValue(N, "modelViewMatrix", q.modelViewMatrix), ot.setValue(N, "normalMatrix", q.normalMatrix), ot.setValue(N, "modelMatrix", q.matrixWorld), Y.uniformsGroups !== void 0) {
        const _t = Y.uniformsGroups;
        for (let ti = 0, ji = _t.length; ti < ji; ti++) {
          const Su = _t[ti];
          Se.update(Su, ei), Se.bind(Su, ei);
        }
      }
      return ei;
    }
    function Zt(M, k) {
      M.ambientLightColor.needsUpdate = k, M.sunLights.needsUpdate = k, M.sunLightShadows.needsUpdate = k, M.directionalLights.needsUpdate = k, M.directionalLightShadows.needsUpdate = k, M.pointLights.needsUpdate = k, M.pointLightShadows.needsUpdate = k, M.spotLights.needsUpdate = k, M.spotLightShadows.needsUpdate = k, M.rectAreaLights.needsUpdate = k, M.hemisphereLights.needsUpdate = k;
    }
    function or(M) {
      return M.isMeshLambertMaterial || M.isMeshToonMaterial || M.isMeshPhongMaterial || M.isMeshStandardMaterial || M.isShadowMaterial || M.isShaderMaterial && M.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return B;
    }, this.getActiveMipmapLevel = function() {
      return O;
    }, this.getRenderTarget = function() {
      return R;
    }, this.setRenderTargetTextures = function(M, k, K) {
      const Y = ke.get(M);
      Y.__autoAllocateDepthBuffer = M.resolveDepthBuffer === !1, Y.__autoAllocateDepthBuffer === !1 && (Y.__useRenderToTexture = !1), ke.get(M.texture).__webglTexture = k, ke.get(M.depthTexture).__webglTexture = Y.__autoAllocateDepthBuffer ? void 0 : K, Y.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(M, k) {
      const K = ke.get(M);
      K.__webglFramebuffer = k, K.__useDefaultFramebuffer = k === void 0;
    }, this.setRenderTarget = function(M, k = 0, K = 0) {
      R = M, B = k, O = K;
      let Y = null, q = !1, me = !1;
      if (M) {
        const Ee = ke.get(M);
        if (Ee.__useDefaultFramebuffer !== void 0) {
          ve.bindFramebuffer(N.FRAMEBUFFER, Ee.__webglFramebuffer), re.copy(M.viewport), ee.copy(M.scissor), ie = M.scissorTest, ve.viewport(re), ve.scissor(ee), ve.setScissorTest(ie), D = -1;
          return;
        } else if (Ee.__webglFramebuffer === void 0) He.setupRenderTarget(M);
        else if (Ee.__hasExternalTextures) He.rebindTextures(M, ke.get(M.texture).__webglTexture, ke.get(M.depthTexture).__webglTexture);
        else if (M.depthBuffer) {
          const Ge = M.depthTexture;
          if (Ee.__boundDepthTexture !== Ge) {
            if (Ge !== null && ke.has(Ge) && (M.width !== Ge.image.width || M.height !== Ge.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            He.setupDepthRenderbuffer(M);
          }
        }
        const Me = M.texture;
        (Me.isData3DTexture || Me.isDataArrayTexture || Me.isCompressedArrayTexture) && (me = !0);
        const Le = ke.get(M).__webglFramebuffer;
        M.isWebGLCubeRenderTarget ? (Array.isArray(Le[k]) ? Y = Le[k][K] : Y = Le[k], q = !0) : M.samples > 0 && He.useMultisampledRTT(M) === !1 ? Y = ke.get(M).__webglMultisampledFramebuffer : Array.isArray(Le) ? Y = Le[K] : Y = Le, re.copy(M.viewport), ee.copy(M.scissor), ie = M.scissorTest;
      } else re.copy(ze).multiplyScalar(ue).round(), ee.copy(Xe).multiplyScalar(ue).round(), ie = Tt;
      if (K !== 0 && (Y = F), ve.bindFramebuffer(N.FRAMEBUFFER, Y) && ve.drawBuffers(M, Y), ve.viewport(re), ve.scissor(ee), ve.setScissorTest(ie), q) {
        const Ee = ke.get(M.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + k, Ee.__webglTexture, K);
      } else if (me) {
        const Ee = k;
        for (let Me = 0; Me < M.textures.length; Me++) {
          const Le = ke.get(M.textures[Me]);
          N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0 + Me, Le.__webglTexture, K, Ee);
        }
      } else if (M !== null && K !== 0) {
        const Ee = ke.get(M.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, Ee.__webglTexture, K);
      }
      D = -1;
    };
    function zs(M) {
      const k = ke.get(M);
      return (k.__readFormat !== M.format || k.__readType !== M.type) && (k.__readFormat = M.format, k.__readType = M.type, k.__formatReadable = gt.textureFormatReadable(M.format), k.__typeReadable = gt.textureTypeReadable(M.type)), k;
    }
    this.readRenderTargetPixels = function(M, k, K, Y, q, me, Ee, Me = 0) {
      if (!(M && M.isWebGLRenderTarget)) {
        ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Le = ke.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && Ee !== void 0 && (Le = Le[Ee]), Array.isArray(Le) && (Le = Le[0]), Le) {
        const Ge = ve.getBoundFramebuffer(N.READ_FRAMEBUFFER);
        ve.bindFramebuffer(N.READ_FRAMEBUFFER, Le);
        try {
          const Ye = M.textures[Me], nt = Ye.format, Oe = Ye.type;
          M.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + Me);
          const lt = zs(Ye);
          if (lt.__formatReadable === !1) {
            ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (lt.__typeReadable === !1) {
            ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          k >= 0 && k <= M.width - Y && K >= 0 && K <= M.height - q && N.readPixels(k, K, Y, q, fe.convert(nt), fe.convert(Oe), me);
        } finally {
          ve.bindFramebuffer(N.READ_FRAMEBUFFER, Ge);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(M, k, K, Y, q, me, Ee, Me = 0) {
      if (!(M && M.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Le = ke.get(M).__webglFramebuffer;
      if (M.isWebGLCubeRenderTarget && Ee !== void 0 && (Le = Le[Ee]), Array.isArray(Le) && (Le = Le[0]), Le) if (k >= 0 && k <= M.width - Y && K >= 0 && K <= M.height - q) {
        const Ge = ve.getBoundFramebuffer(N.READ_FRAMEBUFFER);
        ve.bindFramebuffer(N.READ_FRAMEBUFFER, Le);
        const Ye = M.textures[Me], nt = Ye.format, Oe = Ye.type;
        M.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + Me);
        const lt = zs(Ye);
        if (lt.__formatReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (lt.__typeReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        const At = N.createBuffer();
        N.bindBuffer(N.PIXEL_PACK_BUFFER, At), N.bufferData(N.PIXEL_PACK_BUFFER, me.byteLength, N.STREAM_READ), N.readPixels(k, K, Y, q, fe.convert(nt), fe.convert(Oe), 0), N.bindBuffer(N.PIXEL_PACK_BUFFER, null), ve.bindFramebuffer(N.READ_FRAMEBUFFER, Ge);
        const vt = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return N.flush(), await nv(N, vt, 4), N.bindBuffer(N.PIXEL_PACK_BUFFER, At), N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, me), N.bindBuffer(N.PIXEL_PACK_BUFFER, null), N.deleteBuffer(At), N.deleteSync(vt), me;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(M, k = null, K = 0) {
      const Y = Math.pow(2, -K), q = Math.floor(M.image.width * Y), me = Math.floor(M.image.height * Y), Ee = k !== null ? k.x : 0, Me = k !== null ? k.y : 0;
      He.setTexture2D(M, 0), ve.activeTexture(N.TEXTURE0), N.copyTexSubImage2D(N.TEXTURE_2D, K, 0, 0, Ee, Me, q, me), ve.unbindTexture();
    }, this.copyTextureToTexture = function(M, k, K = null, Y = null, q = 0, me = 0) {
      let Ee, Me, Le, Ge, Ye, nt, Oe, lt, At;
      const vt = M.isCompressedTexture ? M.mipmaps[me] : M.image;
      if (K !== null) Ee = K.max.x - K.min.x, Me = K.max.y - K.min.y, Le = K.isBox3 ? K.max.z - K.min.z : 1, Ge = K.min.x, Ye = K.min.y, nt = K.isBox3 ? K.min.z : 0;
      else {
        const ot = Math.pow(2, -q);
        Ee = Math.floor(M.width * ot), Me = Math.floor(M.height * ot), M.isDataArrayTexture ? Le = vt.depth : M.isData3DTexture ? Le = Math.floor(vt.depth * ot) : Le = 1, Ge = 0, Ye = 0, nt = 0;
      }
      Y !== null ? (Oe = Y.x, lt = Y.y, At = Y.z) : (Oe = 0, lt = 0, At = 0);
      const yt = fe.convert(k.format), Rt = fe.convert(k.type);
      let Ue;
      k.isData3DTexture ? (He.setTexture3D(k, 0), Ue = N.TEXTURE_3D) : k.isDataArrayTexture || k.isCompressedArrayTexture ? (He.setTexture2DArray(k, 0), Ue = N.TEXTURE_2D_ARRAY) : (He.setTexture2D(k, 0), Ue = N.TEXTURE_2D), ve.activeTexture(N.TEXTURE0), ve.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, k.flipY), ve.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL, k.premultiplyAlpha), ve.pixelStorei(N.UNPACK_ALIGNMENT, k.unpackAlignment);
      const hi = ve.getParameter(N.UNPACK_ROW_LENGTH), Kr = ve.getParameter(N.UNPACK_IMAGE_HEIGHT), Qr = ve.getParameter(N.UNPACK_SKIP_PIXELS), ei = ve.getParameter(N.UNPACK_SKIP_ROWS), Un = ve.getParameter(N.UNPACK_SKIP_IMAGES);
      ve.pixelStorei(N.UNPACK_ROW_LENGTH, vt.width), ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT, vt.height), ve.pixelStorei(N.UNPACK_SKIP_PIXELS, Ge), ve.pixelStorei(N.UNPACK_SKIP_ROWS, Ye), ve.pixelStorei(N.UNPACK_SKIP_IMAGES, nt);
      const Ar = M.isDataArrayTexture || M.isData3DTexture, ea = k.isDataArrayTexture || k.isData3DTexture;
      if (M.isDepthTexture) {
        const ot = ke.get(M), jt = ke.get(k), Oi = ke.get(ot.__renderTarget), _t = ke.get(jt.__renderTarget);
        ve.bindFramebuffer(N.READ_FRAMEBUFFER, Oi.__webglFramebuffer), ve.bindFramebuffer(N.DRAW_FRAMEBUFFER, _t.__webglFramebuffer);
        for (let ti = 0; ti < Le; ti++) Ar && (N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ke.get(M).__webglTexture, q, nt + ti), N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ke.get(k).__webglTexture, me, At + ti)), N.blitFramebuffer(Ge, Ye, Ge + Ee, Ye + Me, Oe, lt, Oe + Ee, lt + Me, N.DEPTH_BUFFER_BIT, N.NEAREST);
        ve.bindFramebuffer(N.READ_FRAMEBUFFER, null), ve.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else if (q !== 0 || M.isRenderTargetTexture || ke.has(M)) {
        const ot = ke.get(M), jt = ke.get(k);
        ve.bindFramebuffer(N.READ_FRAMEBUFFER, V), ve.bindFramebuffer(N.DRAW_FRAMEBUFFER, P);
        for (let Oi = 0; Oi < Le; Oi++) Ar ? N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ot.__webglTexture, q, nt + Oi) : N.framebufferTexture2D(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, ot.__webglTexture, q), ea ? N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, jt.__webglTexture, me, At + Oi) : N.framebufferTexture2D(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, jt.__webglTexture, me), q !== 0 ? N.blitFramebuffer(Ge, Ye, Ge + Ee, Ye + Me, Oe, lt, Oe + Ee, lt + Me, N.COLOR_BUFFER_BIT, N.NEAREST) : ea ? N.copyTexSubImage3D(Ue, me, Oe, lt, At + Oi, Ge, Ye, Ee, Me) : N.copyTexSubImage2D(Ue, me, Oe, lt, Ge, Ye, Ee, Me);
        ve.bindFramebuffer(N.READ_FRAMEBUFFER, null), ve.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else ea ? M.isDataTexture || M.isData3DTexture ? N.texSubImage3D(Ue, me, Oe, lt, At, Ee, Me, Le, yt, Rt, vt.data) : k.isCompressedArrayTexture ? N.compressedTexSubImage3D(Ue, me, Oe, lt, At, vt.width, vt.height, Le, yt, vt.data) : N.texSubImage3D(Ue, me, Oe, lt, At, Ee, Me, Le, yt, Rt, vt) : M.isDataTexture ? N.texSubImage2D(N.TEXTURE_2D, me, Oe, lt, Ee, Me, yt, Rt, vt.data) : M.isCompressedTexture ? N.compressedTexSubImage2D(N.TEXTURE_2D, me, Oe, lt, vt.width, vt.height, yt, vt.data) : N.texSubImage2D(N.TEXTURE_2D, me, Oe, lt, Ee, Me, yt, Rt, vt);
      ve.pixelStorei(N.UNPACK_ROW_LENGTH, hi), ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT, Kr), ve.pixelStorei(N.UNPACK_SKIP_PIXELS, Qr), ve.pixelStorei(N.UNPACK_SKIP_ROWS, ei), ve.pixelStorei(N.UNPACK_SKIP_IMAGES, Un), me === 0 && k.generateMipmaps === !0 && k.mipmapsAutoUpdate === !0 && N.generateMipmap(Ue), ve.unbindTexture();
    }, this.initRenderTarget = function(M) {
      ke.get(M).__webglFramebuffer === void 0 && He.setupRenderTarget(M);
    }, this.initTexture = function(M) {
      M.isCubeTexture ? He.setTextureCube(M, 0) : M.isData3DTexture ? He.setTexture3D(M, 0) : M.isDataArrayTexture || M.isCompressedArrayTexture ? He.setTexture2DArray(M, 0) : He.setTexture2D(M, 0), ve.unbindTexture();
    }, this.resetState = function() {
      B = 0, O = 0, R = null, ve.reset(), Te.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return Hi;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = at._getDrawingBufferColorSpace(e), t.unpackColorSpace = at._getUnpackColorSpace();
  }
}
const nc = { enabled: !1, files: {}, add: function(i, e) {
  this.enabled !== !1 && (Od(i) || (this.files[i] = e));
}, get: function(i) {
  if (this.enabled !== !1 && !Od(i)) return this.files[i];
}, remove: function(i) {
  delete this.files[i];
}, clear: function() {
  this.files = {};
} };
function Od(i) {
  try {
    const e = i.slice(i.indexOf(":") + 1);
    return new URL(e).protocol === "blob:";
  } catch {
    return !1;
  }
}
class kx {
  constructor(e, t, r) {
    const a = this;
    let s = !1, n = 0, o = 0, u;
    const l = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = r, this._abortController = null, this.itemStart = function(c) {
      o++, s === !1 && a.onStart !== void 0 && a.onStart(c, n, o), s = !0;
    }, this.itemEnd = function(c) {
      n++, a.onProgress !== void 0 && a.onProgress(c, n, o), n === o && (s = !1, a.onLoad !== void 0 && a.onLoad());
    }, this.itemError = function(c) {
      a.onError !== void 0 && a.onError(c);
    }, this.resolveURL = function(c) {
      return c = c.normalize("NFC"), u ? u(c) : c;
    }, this.setURLModifier = function(c) {
      return u = c, this;
    }, this.addHandler = function(c, h) {
      return l.push(c, h), this;
    }, this.removeHandler = function(c) {
      const h = l.indexOf(c);
      return h !== -1 && l.splice(h, 2), this;
    }, this.getHandler = function(c) {
      for (let h = 0, p = l.length; h < p; h += 2) {
        const m = l[h], g = l[h + 1];
        if (m.global && (m.lastIndex = 0), m.test(c)) return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this._abortController = null, this;
    };
  }
  get abortController() {
    return this._abortController || (this._abortController = new AbortController()), this._abortController;
  }
}
const Bx = new kx();
class uu {
  constructor(e) {
    this.manager = e !== void 0 ? e : Bx, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {}, this.priority = "auto", this.cache = "default", typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  load() {
  }
  loadAsync(e, t) {
    const r = this;
    return new Promise(function(a, s) {
      r.load(e, a, t, s);
    });
  }
  parse() {
  }
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  setPath(e) {
    return this.path = e, this;
  }
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  setPriority(e) {
    return this.priority = e, this;
  }
  setCache(e) {
    return this.cache = e, this;
  }
  abort() {
    return this;
  }
}
uu.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const za = /* @__PURE__ */ new WeakMap();
class zx extends uu {
  constructor(e) {
    super(e);
  }
  load(e, t, r, a) {
    this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const s = this, n = nc.get(`image:${e}`);
    if (n !== void 0) {
      if (n.complete === !0) s.manager.itemStart(e), setTimeout(function() {
        t && t(n), s.manager.itemEnd(e);
      }, 0);
      else {
        let h = za.get(n);
        h === void 0 && (h = [], za.set(n, h)), h.push({ onLoad: t, onError: a });
      }
      return n;
    }
    const o = En("img");
    function u() {
      c(), t && t(this);
      const h = za.get(this) || [];
      for (let p = 0; p < h.length; p++) {
        const m = h[p];
        m.onLoad && m.onLoad(this);
      }
      za.delete(this), s.manager.itemEnd(e);
    }
    function l(h) {
      c(), a && a(h), nc.remove(`image:${e}`);
      const p = za.get(this) || [];
      for (let m = 0; m < p.length; m++) {
        const g = p[m];
        g.onError && g.onError(h);
      }
      za.delete(this), s.manager.itemError(e), s.manager.itemEnd(e);
    }
    function c() {
      o.removeEventListener("load", u, !1), o.removeEventListener("error", l, !1);
    }
    return o.addEventListener("load", u, !1), o.addEventListener("error", l, !1), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), nc.add(`image:${e}`, o), s.manager.itemStart(e), o.fetchPriority = this.priority, o.src = e, o;
  }
}
class Nh extends uu {
  constructor(e) {
    super(e);
  }
  load(e, t, r, a) {
    const s = new li(), n = new zx(this.manager);
    return n.setPriority(this.priority), n.setCache(this.cache), n.setCrossOrigin(this.crossOrigin), n.setPath(this.path), n.load(e, function(o) {
      s.image = o, s.needsUpdate = !0, t !== void 0 && t(s);
    }, r, a), s;
  }
}
class Ud extends Wr {
  constructor(e, t, r, a = 1) {
    super(e, t, r), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = a;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = !0, e;
  }
}
const Ha = new mt(), Fd = new mt(), co = [], kd = new Ma(), Hx = new mt(), qs = new Ii(), Ys = new ba();
let Gx = class extends Ii {
  constructor(i, e, t) {
    super(i, e), this.isInstancedMesh = !0, this.instanceMatrix = new Ud(new Float32Array(t * 16), 16), this.instanceColor = null, this.morphTexture = null, this.previousMorphTexture = null, this.count = t, this.boundingBox = null, this.boundingSphere = null;
    for (let r = 0; r < t; r++) this.setMatrixAt(r, Hx);
  }
  computeBoundingBox() {
    const i = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Ma()), i.boundingBox === null && i.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let t = 0; t < e; t++) this.getMatrixAt(t, Ha), kd.copy(i.boundingBox).applyMatrix4(Ha), this.boundingBox.union(kd);
  }
  computeBoundingSphere() {
    const i = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new ba()), i.boundingSphere === null && i.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let t = 0; t < e; t++) this.getMatrixAt(t, Ha), Ys.copy(i.boundingSphere).applyMatrix4(Ha), this.boundingSphere.union(Ys);
  }
  copy(i, e) {
    return super.copy(i, e), this.instanceMatrix.copy(i.instanceMatrix), this.morphTexture = i.morphTexture !== null ? i.morphTexture.clone() : null, this.instanceColor = i.instanceColor !== null ? i.instanceColor.clone() : null, this.count = i.count, this.boundingBox = i.boundingBox !== null ? i.boundingBox.clone() : null, this.boundingSphere = i.boundingSphere !== null ? i.boundingSphere.clone() : null, this;
  }
  getColorAt(i, e) {
    return this.instanceColor === null ? e.setRGB(1, 1, 1) : e.fromArray(this.instanceColor.array, i * 3);
  }
  getMatrixAt(i, e) {
    return e.fromArray(this.instanceMatrix.array, i * 16);
  }
  getMorphAt(i, e) {
    const t = e.morphTargetInfluences, r = this.morphTexture.source.data.data, a = t.length + 1, s = i * a + 1;
    for (let n = 0; n < t.length; n++) t[n] = r[s + n];
  }
  raycast(i, e) {
    const t = this.matrixWorld, r = this.count;
    if (qs.geometry = this.geometry, qs.material = this.material, qs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Ys.copy(this.boundingSphere), Ys.applyMatrix4(t), i.ray.intersectsSphere(Ys) !== !1)) for (let a = 0; a < r; a++) {
      this.getMatrixAt(a, Ha), Fd.multiplyMatrices(t, Ha), qs.matrixWorld = Fd, qs.raycast(i, co);
      for (let s = 0, n = co.length; s < n; s++) {
        const o = co[s];
        o.instanceId = a, o.object = this, e.push(o);
      }
      co.length = 0;
    }
  }
  setColorAt(i, e) {
    return this.instanceColor === null && (this.instanceColor = new Ud(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, i * 3), this;
  }
  setMatrixAt(i, e) {
    return e.toArray(this.instanceMatrix.array, i * 16), this;
  }
  setMorphAt(i, e) {
    const t = e.morphTargetInfluences, r = t.length + 1;
    this.morphTexture === null && (this.morphTexture = new Gf(new Float32Array(r * this.count), r, this.count, Qh, Pi));
    const a = this.morphTexture.source.data.data;
    let s = 0;
    for (let u = 0; u < t.length; u++) s += t[u];
    const n = this.geometry.morphTargetsRelative ? 1 : 1 - s, o = r * i;
    return a[o] = n, a.set(t, o + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this.previousMorphTexture !== null && (this.previousMorphTexture.dispose(), this.previousMorphTexture = null);
  }
};
class Vx extends Tr {
  constructor(e) {
    super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new We(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
const nl = new $(), ol = new $(), Bd = new mt(), $s = new ou(), ho = new ba(), oc = new $(), zd = new $();
let Wx = class extends ci {
  constructor(i = new Di(), e = new Vx()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = i, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(i, e) {
    return super.copy(i, e), i.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = i.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, i.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, i.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(i.material) ? i.material.slice() : i.material, this.geometry = i.geometry, this;
  }
  computeLineDistances() {
    const i = this.geometry;
    if (i.index === null) {
      const e = i.attributes.position, t = [0];
      for (let r = 1, a = e.count; r < a; r++) nl.fromBufferAttribute(e, r - 1), ol.fromBufferAttribute(e, r), t[r] = t[r - 1], t[r] += nl.distanceTo(ol);
      i.setAttribute("lineDistance", new oi(t, 1));
    } else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  intersectsFrustum(i) {
    return i.intersectsObject(this);
  }
  raycast(i, e) {
    const t = this.geometry, r = this.matrixWorld, a = i.params.Line.threshold, s = t.drawRange;
    if (t.boundingSphere === null && t.computeBoundingSphere(), ho.copy(t.boundingSphere), ho.applyMatrix4(r), ho.radius += a, i.ray.intersectsSphere(ho) === !1) return;
    Bd.copy(r).invert(), $s.copy(i.ray).applyMatrix4(Bd);
    const n = a / r.getMaxScaleOnAxis(), o = n * n, u = this.isLineSegments ? 2 : 1, l = t.index, c = t.attributes.position;
    if (l !== null) {
      const h = Math.max(0, s.start), p = Math.min(l.count, s.start + s.count);
      for (let m = h, g = p - 1; m < g; m += u) {
        const v = l.getX(m), d = l.getX(m + 1), f = uo(this, i, $s, o, v, d, m);
        f && e.push(f);
      }
      if (this.isLineLoop) {
        const m = l.getX(p - 1), g = l.getX(h), v = uo(this, i, $s, o, m, g, p - 1);
        v && e.push(v);
      }
    } else {
      const h = Math.max(0, s.start), p = Math.min(c.count, s.start + s.count);
      for (let m = h, g = p - 1; m < g; m += u) {
        const v = uo(this, i, $s, o, m, m + 1, m);
        v && e.push(v);
      }
      if (this.isLineLoop) {
        const m = uo(this, i, $s, o, p - 1, h, p - 1);
        m && e.push(m);
      }
    }
  }
  updateMorphTargets() {
    const i = this.geometry.morphAttributes, e = Object.keys(i);
    if (e.length > 0) {
      const t = i[e[0]];
      if (t !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = t.length; r < a; r++) {
          const s = t[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[s] = r;
        }
      }
    }
  }
};
function uo(i, e, t, r, a, s, n) {
  const o = i.geometry.attributes.position;
  if (nl.fromBufferAttribute(o, a), ol.fromBufferAttribute(o, s), t.distanceSqToSegment(nl, ol, oc, zd) > r) return;
  oc.applyMatrix4(i.matrixWorld);
  const u = e.ray.origin.distanceTo(oc);
  if (!(u < e.near || u > e.far)) return { distance: u, point: zd.clone().applyMatrix4(i.matrixWorld), index: n, face: null, faceIndex: null, barycoord: null, object: i };
}
class jx extends Tr {
  constructor(e) {
    super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new We(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}
const Hd = new mt(), Ih = new ou(), po = new ba(), fo = new $();
let Xx = class extends ci {
  constructor(i = new Di(), e = new jx()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = i, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(i, e) {
    return super.copy(i, e), i.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = i.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, i.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, i.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(i.material) ? i.material.slice() : i.material, this.geometry = i.geometry, this;
  }
  intersectsFrustum(i) {
    return i.intersectsObject(this);
  }
  raycast(i, e) {
    const t = this.geometry, r = this.matrixWorld, a = i.params.Points.threshold, s = t.drawRange;
    if (t.boundingSphere === null && t.computeBoundingSphere(), po.copy(t.boundingSphere), po.applyMatrix4(r), po.radius += a, i.ray.intersectsSphere(po) === !1) return;
    Hd.copy(r).invert(), Ih.copy(i.ray).applyMatrix4(Hd);
    const n = a / r.getMaxScaleOnAxis(), o = n * n, u = t.index, l = t.attributes.position;
    if (u !== null) {
      const c = Math.max(0, s.start), h = Math.min(u.count, s.start + s.count);
      for (let p = c, m = h; p < m; p++) {
        const g = u.getX(p);
        fo.fromBufferAttribute(l, g), Gd(fo, g, o, r, i, e, this);
      }
    } else {
      const c = Math.max(0, s.start), h = Math.min(l.count, s.start + s.count);
      for (let p = c, m = h; p < m; p++) fo.fromBufferAttribute(l, p), Gd(fo, p, o, r, i, e, this);
    }
  }
  updateMorphTargets() {
    const i = this.geometry.morphAttributes, e = Object.keys(i);
    if (e.length > 0) {
      const t = i[e[0]];
      if (t !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = t.length; r < a; r++) {
          const s = t[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[s] = r;
        }
      }
    }
  }
};
function Gd(i, e, t, r, a, s, n) {
  const o = Ih.distanceSqToPoint(i);
  if (o < t) {
    const u = new $();
    Ih.closestPointToPoint(i, u), u.applyMatrix4(r);
    const l = a.ray.origin.distanceTo(u);
    if (l < a.near || l > a.far) return;
    s.push({ distance: l, distanceToRay: Math.sqrt(o), point: u, index: e, face: null, faceIndex: null, barycoord: null, object: n });
  }
}
class gl extends Di {
  constructor(e = 1, t = 32, r = 16, a = 0, s = Math.PI * 2, n = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: r, phiStart: a, phiLength: s, thetaStart: n, thetaLength: o }, t = Math.max(3, Math.floor(t)), r = Math.max(2, Math.floor(r));
    const u = Math.min(n + o, Math.PI);
    let l = 0;
    const c = [], h = new $(), p = new $(), m = [], g = [], v = [], d = [];
    for (let f = 0; f <= r; f++) {
      const y = [], E = f / r, S = n + E * o, T = e * Math.cos(S), b = Math.sqrt(e * e - T * T);
      let _ = 0;
      f === 0 && n === 0 ? _ = 0.5 / t : f === r && u === Math.PI && (_ = -0.5 / t);
      for (let w = 0; w <= t; w++) {
        const U = w / t, I = a + U * s;
        h.x = -b * Math.cos(I), h.y = T, h.z = b * Math.sin(I), g.push(h.x, h.y, h.z), p.copy(h).normalize(), v.push(p.x, p.y, p.z), d.push(U + _, 1 - E), y.push(l++);
      }
      c.push(y);
    }
    for (let f = 0; f < r; f++) for (let y = 0; y < t; y++) {
      const E = c[f][y + 1], S = c[f][y], T = c[f + 1][y], b = c[f + 1][y + 1];
      (f !== 0 || n > 0) && m.push(E, S, b), (f !== r - 1 || u < Math.PI) && m.push(S, T, b);
    }
    this.setIndex(m), this.setAttribute("position", new oi(g, 3)), this.setAttribute("normal", new oi(v, 3)), this.setAttribute("uv", new oi(d, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new gl(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
}
class du extends Di {
  constructor(e = 1, t = 0.4, r = 12, a = 48, s = Math.PI * 2, n = 0, o = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: r, tubularSegments: a, arc: s, thetaStart: n, thetaLength: o }, r = Math.floor(r), a = Math.floor(a);
    const u = [], l = [], c = [], h = [], p = new $(), m = new $(), g = new $();
    for (let v = 0; v <= r; v++) {
      const d = n + v / r * o;
      for (let f = 0; f <= a; f++) {
        const y = f / a * s;
        m.x = (e + t * Math.cos(d)) * Math.cos(y), m.y = (e + t * Math.cos(d)) * Math.sin(y), m.z = t * Math.sin(d), l.push(m.x, m.y, m.z), p.x = e * Math.cos(y), p.y = e * Math.sin(y), g.subVectors(m, p).normalize(), c.push(g.x, g.y, g.z), h.push(f / a), h.push(v / r);
      }
    }
    for (let v = 1; v <= r; v++) for (let d = 1; d <= a; d++) {
      const f = (a + 1) * v + d - 1, y = (a + 1) * (v - 1) + d - 1, E = (a + 1) * (v - 1) + d, S = (a + 1) * v + d;
      u.push(f, y, S), u.push(y, E, S);
    }
    this.setIndex(u), this.setAttribute("position", new oi(l, 3)), this.setAttribute("normal", new oi(c, 3)), this.setAttribute("uv", new oi(h, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new du(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc, e.thetaStart, e.thetaLength);
  }
}
class Vf extends Tr {
  constructor(e) {
    super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new We(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new We(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = il, this.normalScale = new Ke(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new nr(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class qx extends Vf {
  constructor(e) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new Ke(1, 1), this.clearcoatNormalMap = null, this.diffuseRoughnessMap = null, this.ior = 1.5, this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessMinimum = 100, this.iridescenceThicknessMaximum = 400, this.iridescenceThicknessMap = null, this.sheenColor = new We(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new We(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new We(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._diffuseRoughness = 0, this._dispersion = 0, this._iridescence = 0, this._retroreflectivity = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(e) {
    this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(e) {
    this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
  }
  get diffuseRoughness() {
    return this._diffuseRoughness;
  }
  set diffuseRoughness(e) {
    this._diffuseRoughness > 0 != e > 0 && this.version++, this._diffuseRoughness = e;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(e) {
    this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(e) {
    this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
  }
  get reflectivity() {
    return rt(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
  }
  set reflectivity(e) {
    this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
  }
  get retroreflectivity() {
    return this._retroreflectivity;
  }
  set retroreflectivity(e) {
    this._retroreflectivity > 0 != e > 0 && this.version++, this._retroreflectivity = e;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(e) {
    this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(e) {
    this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
  }
  get iridescenceThicknessRange() {
    return Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), [this.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum];
  }
  set iridescenceThicknessRange(e) {
    Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), this.iridescenceThicknessMinimum = e[0], this.iridescenceThicknessMaximum = e[1];
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.diffuseRoughness = e.diffuseRoughness, this.diffuseRoughnessMap = e.diffuseRoughnessMap, this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum, this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.retroreflectivity = e.retroreflectivity, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
  }
}
class Yx extends Tr {
  constructor(e) {
    super(), this.isMeshPhongMaterial = !0, this.type = "MeshPhongMaterial", this.color = new We(16777215), this.specular = new We(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new We(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = il, this.normalScale = new Ke(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new nr(), this.combine = $h, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.specular.copy(e.specular), this.shininess = e.shininess, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
let pu = class extends ci {
  static registerNode(i) {
    this.prototype._lightNode = i;
  }
  constructor(i, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new We(i), this.intensity = e;
  }
  copy(i, e) {
    return super.copy(i, e), this.color.copy(i.color), this.intensity = i.intensity, this;
  }
  toJSON(i) {
    const e = super.toJSON(i);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, e;
  }
};
const lc = new mt(), Vd = new $(), Wd = new $();
class $x {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.filterNode = null, this.shadowNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Ke(512, 512), this.mapType = bi, this.map = null, this.mapPass = null, this.matrix = new mt(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new An(), this._frameExtents = new Ke(1, 1), this._viewportCount = 1, this._viewports = [new wt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getCamera() {
    return this.camera;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    const t = this.camera;
    Vd.setFromMatrixPosition(e.matrixWorld), t.position.copy(Vd), Wd.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Wd), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
  }
  _updateMatrix(e, t, r, a) {
    lc.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), r.setFromProjectionMatrix(lc, e.coordinateSystem, e.reversedDepth);
    const s = this._frameExtents, n = a ? a.z / s.x : 1, o = a ? a.w / s.y : 1, u = a ? a.x / s.x : 0, l = a ? a.y / s.y : 0;
    e.coordinateSystem === Tn || e.reversedDepth ? t.set(0.5 * n, 0, 0, 0.5 * n + u, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(0.5 * n, 0, 0, 0.5 * n + u, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t.multiply(lc);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this.filterNode = e.filterNode, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const e = {};
    return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.autoUpdate = this.autoUpdate, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(!1).object, delete e.camera.matrix, e;
  }
}
class Zx extends $x {
  constructor() {
    super(new ai(90, 1, 0.5, 500)), this.isPointLightShadow = !0;
  }
}
let Jx = class extends pu {
  constructor(i, e, t = 0, r = 2) {
    super(i, e), this.isPointLight = !0, this.type = "PointLight", this.distance = t, this.decay = r, this.shadow = new Zx();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(i) {
    this.intensity = i / (4 * Math.PI);
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(i, e) {
    return super.copy(i, e), this.distance = i.distance, this.decay = i.decay, this.shadow = i.shadow.clone(), this;
  }
  toJSON(i) {
    const e = super.toJSON(i);
    return e.object.distance = this.distance, e.object.decay = this.decay, e.object.shadow = this.shadow.toJSON(), e;
  }
}, Kx = class extends pu {
  constructor(i, e) {
    super(i, e), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
};
class Qx extends Ii {
  constructor(e, t, r) {
    const a = new gl(t, 4, 2), s = new xf({ wireframe: !0, fog: !1, toneMapped: !1 });
    super(a, s), this.light = e, this.color = r, this.type = "PointLightHelper", this.matrix = this.light.matrixWorld, this.matrixAutoUpdate = !1, this.update();
  }
  dispose() {
    super.dispose(), this.geometry.dispose(), this.material.dispose();
  }
  update() {
    this.matrixWorldNeedsUpdate = !0, this.light.updateWorldMatrix(!0, !1), this.color !== void 0 ? this.material.color.set(this.color) : this.material.color.copy(this.light.color);
  }
}
const jd = "188", Xd = {};
function eM(i) {
  const e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = i[1];
    t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i;
}
function Wf(...i) {
  i = eM(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function cc(...i) {
  const e = i.join(" ");
  e in Xd || (Xd[e] = !0, Wf(...i));
}
function Ga(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
const jf = class {
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const t = this.x, r = this.y, a = e.elements;
    return this.x = a[0] * t + a[3] * r + a[6], this.y = a[1] * t + a[4] * r + a[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Ga(this.x, e.x, t.x), this.y = Ga(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Ga(this.x, e, t), this.y = Ga(this.y, e, t), this;
  }
  clampLength(e, t) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(Ga(r, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const r = this.dot(e) / t;
    return Math.acos(Ga(r, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, r = this.y - e.y;
    return t * t + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, r) {
    return this.x = e.x + (t.x - e.x) * r, this.y = e.y + (t.y - e.y) * r, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    const r = Math.cos(t), a = Math.sin(t), s = this.x - e.x, n = this.y - e.y;
    return this.x = s * r - n * a + e.x, this.y = s * a + n * r + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
jf.prototype.isVector2 = !0;
let tM = jf;
const Xf = class {
  constructor(e, t, r, a, s, n, o, u, l) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, r, a, s, n, o, u, l);
  }
  set(e, t, r, a, s, n, o, u, l) {
    const c = this.elements;
    return c[0] = e, c[1] = a, c[2] = o, c[3] = t, c[4] = s, c[5] = u, c[6] = r, c[7] = n, c[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    const t = this.elements, r = e.elements;
    return t[0] = r[0], t[1] = r[1], t[2] = r[2], t[3] = r[3], t[4] = r[4], t[5] = r[5], t[6] = r[6], t[7] = r[7], t[8] = r[8], this;
  }
  extractBasis(e, t, r) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), r.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const r = e.elements, a = t.elements, s = this.elements, n = r[0], o = r[3], u = r[6], l = r[1], c = r[4], h = r[7], p = r[2], m = r[5], g = r[8], v = a[0], d = a[3], f = a[6], y = a[1], E = a[4], S = a[7], T = a[2], b = a[5], _ = a[8];
    return s[0] = n * v + o * y + u * T, s[3] = n * d + o * E + u * b, s[6] = n * f + o * S + u * _, s[1] = l * v + c * y + h * T, s[4] = l * d + c * E + h * b, s[7] = l * f + c * S + h * _, s[2] = p * v + m * y + g * T, s[5] = p * d + m * E + g * b, s[8] = p * f + m * S + g * _, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], r = e[1], a = e[2], s = e[3], n = e[4], o = e[5], u = e[6], l = e[7], c = e[8];
    return t * n * c - t * o * l - r * s * c + r * o * u + a * s * l - a * n * u;
  }
  invert() {
    const e = this.elements, t = e[0], r = e[1], a = e[2], s = e[3], n = e[4], o = e[5], u = e[6], l = e[7], c = e[8], h = c * n - o * l, p = o * u - c * s, m = l * s - n * u, g = t * h + r * p + a * m;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / g;
    return e[0] = h * v, e[1] = (a * l - c * r) * v, e[2] = (o * r - a * n) * v, e[3] = p * v, e[4] = (c * t - a * u) * v, e[5] = (a * s - o * t) * v, e[6] = m * v, e[7] = (r * u - l * t) * v, e[8] = (n * t - r * s) * v, this;
  }
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, r, a, s, n, o) {
    const u = Math.cos(s), l = Math.sin(s);
    return this.set(r * u, r * l, -r * (u * n + l * o) + n + e, -a * l, a * u, -a * (-l * n + u * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return cc("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(hc.makeScale(e, t)), this;
  }
  rotate(e) {
    return cc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(hc.makeRotation(-e)), this;
  }
  translate(e, t) {
    return cc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(hc.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    const t = Math.cos(e), r = Math.sin(e);
    return this.set(t, -r, 0, r, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    const t = this.elements, r = e.elements;
    for (let a = 0; a < 9; a++) if (t[a] !== r[a]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let r = 0; r < 9; r++) this.elements[r] = e[r + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const r = this.elements;
    return e[t] = r[0], e[t + 1] = r[1], e[t + 2] = r[2], e[t + 3] = r[3], e[t + 4] = r[4], e[t + 5] = r[5], e[t + 6] = r[6], e[t + 7] = r[7], e[t + 8] = r[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
Xf.prototype.isMatrix3 = !0;
let fu = Xf;
const hc = new fu();
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: jd } })), typeof window < "u" && (window.__THREE__ ? Wf("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = jd);
const iM = new fu();
iM.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
const rM = new fu();
rM.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
const qd = { name: "TriangleBlurShader", uniforms: { tDiffuse: { value: null }, delta: { value: new tM(1, 1) } }, vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		#include <common>

		#define ITERATIONS 10.0

		uniform sampler2D tDiffuse;
		uniform vec2 delta;

		varying vec2 vUv;

		void main() {

			vec4 color = vec4( 0.0 );

			float total = 0.0;

		// randomize the lookup values to hide the fixed number of samples

			float offset = rand( vUv );

			for ( float t = -ITERATIONS; t <= ITERATIONS; t ++ ) {

				float percent = ( t + offset - 0.5 ) / ITERATIONS;
				float weight = 1.0 - abs( percent );

				color += texture2D( tDiffuse, vUv + delta * percent ) * weight;
				total += weight;

			}

			gl_FragColor = color / total;

		}` };
function aM(i, e, t = 0.1, r = 1, a = 10) {
  const s = e.image.width, n = e.image.height, o = new Nf(-1, 1, 1, -1, 0, 1), u = new Ph(), l = new Ni(s, n), c = new Ni(s, n), h = sM(a), p = new Yr({ vertexShader: h.vertexShader, fragmentShader: h.fragmentShader, uniforms: Tf.clone(h.uniforms) });
  p.uniforms.delta.value = new Ke(1, 1);
  const m = new In(2, 2), g = new Ii(m, p);
  u.add(g);
  let v = e;
  for (; r--; ) p.uniforms.blurTexture.value = v, p.uniforms.delta.value = new Ke(t, 0), i.setRenderTarget(l), i.render(u, o), i.setRenderTarget(null), v = l.texture, p.uniforms.blurTexture.value = v, p.uniforms.delta.value = new Ke(0, t), i.setRenderTarget(c), i.render(u, o), i.setRenderTarget(null), v = c.texture;
  return v;
}
function sM(i = 10) {
  const { texture: e, ...t } = qd.uniforms, r = { ...qd, name: "TriangleBlurShader2", uniforms: { ...t, blurTexture: { value: null } } };
  return r.fragmentShader = r.fragmentShader.replace("uniform sampler2D texture;", "uniform sampler2D blurTexture;"), r.fragmentShader = r.fragmentShader.replace("texture2D( texture", "texture2D( blurTexture"), r.fragmentShader = r.fragmentShader.replace("#define ITERATIONS 10.0", "#define ITERATIONS " + i + ".0"), r;
}
globalThis.navigator || (globalThis.navigator = {});
class ws {
  static createButton(e, t = {}) {
    const r = document.createElement("button");
    function a() {
      let l = null;
      async function c(m) {
        m.addEventListener("end", h), l = m;
        try {
          await e.xr.setSession(m), r.textContent = "EXIT VR";
        } catch (g) {
          console.error("VRButton: Unable to set the XR session.", g), m.end();
        }
      }
      function h() {
        l.removeEventListener("end", h), r.textContent = "ENTER VR", l = null;
      }
      r.style.display = "", r.style.cursor = "pointer", r.style.left = "calc(50% - 50px)", r.style.width = "100px", r.textContent = "ENTER VR";
      const p = { ...t, optionalFeatures: ["local-floor", "bounded-floor", "layers", ...t.optionalFeatures || []] };
      r.onmouseenter = function() {
        r.style.opacity = "1.0";
      }, r.onmouseleave = function() {
        r.style.opacity = "0.5";
      }, r.onclick = function() {
        l === null ? navigator.xr.requestSession("immersive-vr", p).then(c).catch((m) => {
          console.error("VRButton: Unable to start the XR session.", m);
        }) : (l.end(), navigator.xr.offerSession !== void 0 && navigator.xr.offerSession("immersive-vr", p).then(c).catch((m) => {
          console.warn(m);
        }));
      }, navigator.xr.offerSession !== void 0 && navigator.xr.offerSession("immersive-vr", p).then(c).catch((m) => {
        console.warn(m);
      });
    }
    function s() {
      r.style.display = "", r.style.cursor = "auto", r.style.left = "calc(50% - 75px)", r.style.width = "150px", r.onmouseenter = null, r.onmouseleave = null, r.onclick = null;
    }
    function n() {
      s(), r.textContent = "VR NOT SUPPORTED";
    }
    function o(l) {
      s(), console.warn("Exception when trying to call xr.isSessionSupported", l), r.textContent = "VR NOT ALLOWED";
    }
    function u(l) {
      l.style.position = "absolute", l.style.bottom = "20px", l.style.padding = "12px 6px", l.style.border = "1px solid #fff", l.style.borderRadius = "4px", l.style.background = "rgba(0,0,0,0.1)", l.style.color = "#fff", l.style.font = "normal 13px sans-serif", l.style.textAlign = "center", l.style.opacity = "0.5", l.style.outline = "none", l.style.zIndex = "999";
    }
    if ("xr" in navigator) return r.id = "VRButton", r.style.display = "none", u(r), navigator.xr.isSessionSupported("immersive-vr").then(function(l) {
      l ? a() : n(), l && ws.xrSessionIsGranted && r.click();
    }).catch(o), r;
    {
      const l = document.createElement("a");
      return window.isSecureContext === !1 ? (l.href = document.location.href.replace(/^http:/, "https:"), l.innerHTML = "WEBXR NEEDS HTTPS") : (l.href = "https://immersiveweb.dev/", l.innerHTML = "WEBXR NOT AVAILABLE"), l.style.left = "calc(50% - 90px)", l.style.width = "180px", l.style.textDecoration = "none", u(l), l;
    }
  }
  static registerSessionGrantedListener() {
    if (typeof navigator < "u" && "xr" in navigator) {
      if (/WebXRViewer\//i.test(navigator.userAgent)) return;
      navigator.xr.addEventListener("sessiongranted", () => {
        ws.xrSessionIsGranted = !0;
      });
    }
  }
}
ws.xrSessionIsGranted = !1, ws.registerSessionGrantedListener();
var Yd = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, uc = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let dc = null, pc = !1, nM = (() => {
  var i, e, t, r, a, s;
  let n = [jp], o, u = [], l, c, h = [], p = [];
  var m = (s = class {
    constructor() {
      if (ne(this, e), J(this, "sceneStates", /* @__PURE__ */ new WeakMap()), J(this, "localClippingEnabled", uc(this, h, !1)), ne(this, i, (uc(this, p), 0)), ne(this, r, 0), !pc) throw new Error("class is a singleton, use the static .singleton() method to get an instance");
    }
    static singleton() {
      if (dc) return dc;
      try {
        return pc = !0, dc = new m();
      } catch (g) {
        throw g;
      } finally {
        pc = !1;
      }
    }
    initialized(g) {
      return this.sceneStates.has(g);
    }
    initialize(g) {
      let v = this.sceneStates.get(g);
      if (v) return;
      const d = new Fx({ alpha: !0, premultipliedAlpha: !0, antialias: !0 }), f = new eg();
      f.createEffect(() => {
        d.localClippingEnabled = this.localClippingEnabled;
      }), d.xr.enabled = !0, d.setPixelRatio(globalThis.devicePixelRatio), d.shadowMap.enabled = !0, d.shadowMap.type = Gc, this.sceneStates.set(g, v = { renderer: d, effects: f }), g._glLayer.appendChild(d.domElement);
    }
    uninitialize(g) {
      const v = this.sceneStates.get(g);
      v && (g._glLayer?.removeChild(v.renderer.domElement), v.renderer.dispose(), v.pmremgen?.dispose(), v.effects.stopEffects(), this.sceneStates.delete(g));
    }
    drawScene(g) {
      const v = this.sceneStates.get(g);
      if (!v) throw new ReferenceError("Can not draw scene. Scene state should be initialized first.");
      const { renderer: d } = v;
      d.render(g.three, g.threeCamera);
    }
    updateResolution(g, v, d) {
      Qt.once(() => {
        this.initialized(g) && this.sceneStates.get(g).renderer.setSize(v, d);
      }, !1);
    }
    setClearColor(g, v, d) {
      const f = this.sceneStates.get(g);
      if (!f) throw new ReferenceError("Unable to set clear color. Scene state should be initialized first.");
      f.renderer.setClearColor(v, d);
    }
    setClearAlpha(g, v) {
      const d = this.sceneStates.get(g);
      if (!d) throw new ReferenceError("Unable to set clear alpha. Scene state should be initialized first.");
      d.renderer.setClearAlpha(v);
    }
    setShadowMapType(g, v) {
      const d = this.sceneStates.get(g);
      if (!d) throw new ReferenceError("Unable to set clear alpha. Scene state should be initialized first.");
      if (!v) {
        d.renderer.shadowMap.type = ps;
        return;
      }
      v = v.toLowerCase(), v == "pcf" ? d.renderer.shadowMap.type = ps : v == "pcfsoft" ? d.renderer.shadowMap.type = Gc : v == "basic" && (d.renderer.shadowMap.type = Ag);
    }
    setPhysicallyCorrectLights(g, v) {
      const d = this.sceneStates.get(g);
      if (!d) throw new ReferenceError("Unable to set value. Scene state should be initialized first.");
      d.renderer.physicallyCorrectLights = v, d.renderer.useLegacyLights = !v;
    }
    enableBackground(g, v, d, f) {
      const y = this.sceneStates.get(g);
      if (!y) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      ae(this, i, A(this, i) + 1), y.bgIsEquirectangular = v, v && (y.pmremgen || (y.pmremgen = new Ms(y.renderer), y.pmremgen.compileCubemapShader())), y.hasBg = !0, ge(this, e, t).call(this, g, d, f);
    }
    disableBackground(g) {
      const v = this.sceneStates.get(g);
      if (!v) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      ae(this, i, A(this, i) + 1), !v.hasBg && !v.hasEnv && (v.pmremgen?.dispose(), v.pmremgen = void 0), v.bgTexture?.dispose(), v.hasBg = !1;
    }
    enableEnvironment(g, v) {
      const d = this.sceneStates.get(g);
      if (!d) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      ae(this, r, A(this, r) + 1), d.pmremgen || (d.pmremgen = new Ms(d.renderer), d.pmremgen.compileCubemapShader()), d.hasEnv = !0, ge(this, e, a).call(this, g, v);
    }
    disableEnvironment(g) {
      const v = this.sceneStates.get(g);
      if (!v) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      ae(this, r, A(this, r) + 1), !v.hasBg && !v.hasEnv && (v.pmremgen?.dispose(), v.pmremgen = void 0), v.envTexture?.dispose(), v.hasEnv = !1;
    }
    requestFrame(g, v) {
      const d = this.sceneStates.get(g);
      if (!d) throw new ReferenceError("Unable to request frame. Scene state should be initialized first.");
      const { renderer: f } = d;
      f.setAnimationLoop ? f.setAnimationLoop(v) : f.animate && f.animate(v);
    }
    enableVR(g, v) {
      const d = this.sceneStates.get(g);
      if (!d) throw new ReferenceError("Unable to enable VR. Scene state should be initialized first.");
      const { renderer: f } = d;
      f.xr.enabled = v;
    }
    createDefaultVRButton(g) {
      const v = this.sceneStates.get(g);
      if (!v) throw new ReferenceError("Unable to create VR button. Scene state should be initialized first.");
      const { renderer: d } = v;
      return ws.createButton(d);
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function(g, v, d) {
    const f = this.sceneStates.get(g);
    if (!f) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
    const y = A(this, i);
    new Nh().load(g.background ?? "", (E) => {
      y === A(this, i) && (v > 0 && (f.bgTexture = aM(f.renderer, E, v, 2), E.dispose(), E = f.bgTexture), f.bgIsEquirectangular ? (f.bgTexture = f.pmremgen.fromEquirectangular(E).texture, E.dispose()) : f.bgTexture = E, d(f.bgTexture));
    });
  }, r = /* @__PURE__ */ new WeakMap(), a = function(g, v) {
    const d = this.sceneStates.get(g);
    if (!d) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
    const f = A(this, r);
    new Nh().load(g.environment ?? "", (y) => {
      f === A(this, r) && (d.envTexture = d.pmremgen.fromEquirectangular(y).texture, y.dispose(), v(d.envTexture));
    });
  }, l = s, (() => {
    const g = typeof Symbol == "function" && Symbol.metadata ? /* @__PURE__ */ Object.create(null) : void 0;
    c = [Li], Yd(null, null, c, { kind: "field", name: "localClippingEnabled", static: !1, private: !1, access: { has: (v) => "localClippingEnabled" in v, get: (v) => v.localClippingEnabled, set: (v, d) => {
      v.localClippingEnabled = d;
    } }, metadata: g }, h, p), Yd(null, o = { value: l }, n, { kind: "class", name: l.name, metadata: g }, null, u), m = l = o.value, g && Object.defineProperty(l, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: g }), uc(l, u);
  })(), s);
  return m = l;
})();
const Zs = Symbol("pivot");
class Dh extends (Au = ci, Eu = Zs, Au) {
  constructor() {
    super(...arguments), J(this, "type", "Object3DWithPivot"), J(this, Eu);
  }
  get pivot() {
    return this[Zs] || (this[Zs] = new $()), this[Zs];
  }
  set pivot(e) {
    this[Zs] = e;
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e.x !== 0 || e.y !== 0 || e.z !== 0) {
      const t = e.x, r = e.y, a = e.z, s = this.matrix.elements;
      s[12] += t - s[0] * t - s[4] * r - s[8] * a, s[13] += r - s[1] * t - s[5] * r - s[9] * a, s[14] += a - s[2] * t - s[6] * r - s[10] * a;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
}
ci.prototype.updateMatrix = Dh.prototype.updateMatrix, Object.defineProperty(ci.prototype, "pivot", Object.getOwnPropertyDescriptor(Dh.prototype, "pivot"));
function qf(i) {
  return "geometry" in i && "material" in i;
}
function oM(i) {
  if (!qf(i)) return;
  const e = [].concat(i.material);
  for (const t of e) t.dispose();
}
function $d(i, e = !0, t = !0, r = !0) {
  i && (qf(i) && (i.geometry && t && i.geometry.dispose(), r && oM(i)), e && queueMicrotask(() => {
    i.parent && i.parent.remove(i);
  }));
}
function lM(i) {
  return !!i.isPerspectiveCamera;
}
function Zd(i) {
  return !!i.isOrthographicCamera;
}
class mu extends Dh {
  constructor(e) {
    super(), J(this, "element"), J(this, "type", "CSS3DObjectNested"), ne(this, Pc, requestAnimationFrame(() => {
      this.element.style.position = "absolute";
    })), this.element = e;
  }
  dispose() {
    cancelAnimationFrame(A(this, Pc));
  }
}
Pc = /* @__PURE__ */ new WeakMap();
class cM extends mu {
}
class hM {
  constructor() {
    ne(this, Ho), J(this, "domElement"), ne(this, zi, new mt()), ne(this, Ur, { camera: { fov: 0, style: "" }, objects: /* @__PURE__ */ new WeakMap() }), ne(this, To, 0), ne(this, Eo, 0), ne(this, Ao, 0), ne(this, sn, 0), ne(this, ss);
    const e = document.createElement("div");
    e.classList.add("CSS3DRendererNested"), e.style.overflow = "hidden", this.domElement = e;
    const t = document.createElement("div");
    t.classList.add("cameraElement"), t.appendChild(document.createElement("slot")), t.style.transformStyle = "preserve-3d", e.appendChild(t), ae(this, ss, t);
  }
  getSize() {
    return { width: A(this, To), height: A(this, Eo) };
  }
  setSize(e, t) {
    ae(this, To, e), ae(this, Eo, t), ae(this, Ao, e / 2), ae(this, sn, t / 2), this.domElement.style.width = e + "px", this.domElement.style.height = t + "px", A(this, ss).style.width = e + "px", A(this, ss).style.height = t + "px";
  }
  render(e, t) {
    const r = t.projectionMatrix.elements[5] * A(this, sn);
    A(this, Ur).camera.fov !== r && (lM(t) && (this.domElement.style.perspective = r + "px"), A(this, Ur).camera.fov = r), e.updateMatrixWorld(), t.parent === null && t.updateMatrixWorld(void 0);
    let a = 0, s = 0;
    Zd(t) && (a = -(t.right + t.left) / 2, s = (t.top + t.bottom) / 2);
    const n = (Zd(t) ? "scale(" + r + ")translate(" + st(a) + "px," + st(s) + "px)" + Jd(t.matrixWorldInverse) : "translateZ(" + r + "px)" + Jd(t.matrixWorldInverse)) + "translate(" + A(this, Ao) + "px," + A(this, sn) + "px)";
    A(this, Ur).camera.style !== n && (A(this, ss).style.transform = n, A(this, Ur).camera.style = n), ge(this, Ho, Lc).call(this, e, t);
  }
}
zi = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), To = /* @__PURE__ */ new WeakMap(), Eo = /* @__PURE__ */ new WeakMap(), Ao = /* @__PURE__ */ new WeakMap(), sn = /* @__PURE__ */ new WeakMap(), ss = /* @__PURE__ */ new WeakMap(), Ho = /* @__PURE__ */ new WeakSet(), Lc = function(i, e) {
  if (i instanceof mu) {
    let t = "";
    i instanceof cM ? (A(this, zi).copy(e.matrixWorldInverse), A(this, zi).transpose(), A(this, zi).copyPosition(i.matrixWorld), A(this, zi).scale(i.scale), A(this, zi).elements[3] = 0, A(this, zi).elements[7] = 0, A(this, zi).elements[11] = 0, A(this, zi).elements[15] = 1, t = Kd(i, A(this, zi))) : t = Kd(i, i.matrix);
    const r = i.element, a = A(this, Ur).objects.get(i);
    if (a === void 0 || a.style !== t) {
      r.style.transform = t;
      const s = { style: t };
      A(this, Ur).objects.set(i, s);
    }
  }
  for (let t = 0, r = i.children.length; t < r; t++) ge(this, Ho, Lc).call(this, i.children[t], e);
};
function Jd(i) {
  const e = i.elements;
  return "matrix3d(" + st(e[0]) + "," + st(-e[1]) + "," + st(e[2]) + "," + st(e[3]) + "," + st(e[4]) + "," + st(-e[5]) + "," + st(e[6]) + "," + st(e[7]) + "," + st(e[8]) + "," + st(-e[9]) + "," + st(e[10]) + "," + st(e[11]) + "," + st(e[12]) + "," + st(-e[13]) + "," + st(e[14]) + "," + st(e[15]) + ")";
}
function Kd(i, e) {
  const t = i.parent, r = t && t.type === "Scene", a = e.elements, s = "matrix3d(" + st(a[0]) + "," + st(a[1]) + "," + st(a[2]) + "," + st(a[3]) + "," + st((r ? -1 : 1) * a[4]) + "," + st((r ? -1 : 1) * a[5]) + "," + st((r ? -1 : 1) * a[6]) + "," + st((r ? -1 : 1) * a[7]) + "," + st(a[8]) + "," + st(a[9]) + "," + st(a[10]) + "," + st(a[11]) + "," + st(a[12]) + "," + st((r ? 1 : -1) * a[13]) + "," + st(a[14]) + "," + st(a[15]) + ")";
  return `${r ? "translate(-50%, -50%)" : ""} ${s}`;
}
function st(i) {
  return Math.abs(i) < 1e-10 ? 0 : i;
}
let fc = null, mc = !1;
class gu {
  constructor() {
    if (J(this, "sceneStates", /* @__PURE__ */ new WeakMap()), !mc) throw new Error("class is a singleton, use the static .singleton() method to get an instance");
  }
  static singleton() {
    if (fc) return fc;
    try {
      return mc = !0, fc = new gu();
    } catch (e) {
      throw e;
    } finally {
      mc = !1;
    }
  }
  initialized(e) {
    return this.sceneStates.has(e);
  }
  initialize(e) {
    let t = this.sceneStates.get(e);
    if (t) return;
    this.sceneStates.set(e, t = { renderer: new hM() });
    const { renderer: r } = t;
    e._cssLayer.appendChild(r.domElement);
  }
  uninitialize(e) {
    const t = this.sceneStates.get(e);
    t && (e._cssLayer?.removeChild(t.renderer.domElement), this.sceneStates.delete(e));
  }
  drawScene(e) {
    const t = this.sceneStates.get(e);
    if (!t) throw new ReferenceError("Can not draw scene. Scene state should be initialized first.");
    const { renderer: r } = t;
    r.render(e.threeCSS, e.threeCamera);
  }
  updateResolution(e, t, r) {
    Qt.once(() => {
      this.initialized(e) && this.sceneStates.get(e).renderer.setSize(t, r);
    });
  }
  requestFrame(e, t) {
    requestAnimationFrame(t);
  }
}
function uM(i, ...e) {
  let t = "", r = "";
  const a = [...i.raw], s = a.length - 1, n = a[s].match(/\/[gimuy]*$/);
  let o = !1;
  a[0].match(/^\//) ? n ? (a[0] = a[0].replace("/", ""), r = n[0].replace("/", ""), a[s] = a[s].replace(/\/[gimuy]*$/, "")) : o = !0 : n && (o = !0);
  for (let u = 0, l = e.length; u < l; u += 1) {
    const c = e[u];
    t += a[u], t += c instanceof RegExp ? c.source : String(c);
  }
  if (t += a[s], o) throw new TypeError(`regex has unmatched slashes, f.e. r\`/foo\` or r\`foo/\` instead of r\`/foo/\`. Input was: ${t}.`);
  return new RegExp(t, r);
}
const Yf = uM, dM = (i) => i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Qd = {};
function $f(i, e = ",") {
  e = e || ",";
  let t = Qd[e];
  return t || (t = Yf`/(?:\s*${dM(e)}\s*)|(?:\s+)/g`, Qd[e] = t), i.trim().split(t);
}
var mo = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, na = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, Va = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const pM = { x: void 0, y: void 0, z: void 0 };
let _n = (() => {
  var i, e, t, r, a, s, n, o, u, l, c, h, p, m;
  let g = [jp], v, d = [], f, y = Object, E, S = [], T = [], b, _, w = [], U = [], I, G, j = [], F = [], V;
  return m = class extends y {
    constructor(P, B, O) {
      super(), ne(this, e), ne(this, i, na(this, S, void 0)), ne(this, a, (na(this, T), na(this, w, void 0))), ne(this, o, (na(this, U), na(this, j, void 0))), J(this, "asDependency", (na(this, F), () => (this.x, this.y, this.z, this))), ge(this, e, h).call(this, P, B, O);
    }
    set x(P) {
      typeof P == "string" && (P = this.deserializeValue("x", P)), this.checkValue("x", P) && ae(this, e, P, r);
    }
    get x() {
      return A(this, e, t);
    }
    set y(P) {
      typeof P == "string" && (P = this.deserializeValue("y", P)), this.checkValue("y", P) && ae(this, e, P, n);
    }
    get y() {
      return A(this, e, s);
    }
    set z(P) {
      typeof P == "string" && (P = this.deserializeValue("z", P)), this.checkValue("z", P) && ae(this, e, P, l);
    }
    get z() {
      return A(this, e, u);
    }
    fromDefault() {
      return this.from(A(this, e, c)), this;
    }
    from(P, B, O) {
      return ge(this, e, h).call(this, P, B, O);
    }
    set(P, B, O) {
      return ga(() => {
        this.x = P, this.y = B, this.z = O;
      }), this;
    }
    fromArray(P) {
      return this.set(P[0], P[1], P[2]), this;
    }
    toArray() {
      return [this.x, this.y, this.z];
    }
    fromObject(P) {
      return this.set(P.x, P.y, P.z), this;
    }
    toObject() {
      return { x: this.x, y: this.y, z: this.z };
    }
    fromString(P, B = ",") {
      return this.fromArray(ge(this, e, p).call(this, P, B)), this;
    }
    toString(P = "") {
      return P ? `${this.x}${P} ${this.y}${P} ${this.z}` : `${this.x} ${this.y} ${this.z}`;
    }
    deserializeValue(P, B) {
      return B;
    }
    checkValue(P, B) {
      return !0;
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return b.get.call(this);
  }, r = function(P) {
    return b.set.call(this, P);
  }, a = /* @__PURE__ */ new WeakMap(), s = function() {
    return I.get.call(this);
  }, n = function(P) {
    return I.set.call(this, P);
  }, o = /* @__PURE__ */ new WeakMap(), u = function() {
    return V.get.call(this);
  }, l = function(P) {
    return V.set.call(this, P);
  }, c = function() {
    return this.default || pM;
  }, h = function(P, B, O) {
    if (P == null && B === void 0 && O === void 0) this.fromDefault();
    else if (Array.isArray(P)) this.fromArray(P);
    else if (typeof P == "object" && P !== null) {
      if (P === this) return this;
      this.fromObject(P);
    } else typeof P == "string" && B === void 0 && O === void 0 ? this.fromString(P) : this.set(P, B, O);
    return this;
  }, p = function(P, B = ",") {
    const O = $f(P, B), R = [], D = O.length;
    return D > 0 && (R[0] = this.deserializeValue("x", O[0])), D > 1 && (R[1] = this.deserializeValue("y", O[1])), D > 2 && (R[2] = this.deserializeValue("z", O[2])), R;
  }, f = m, (() => {
    const P = typeof Symbol == "function" && Symbol.metadata ? Object.create(y[Symbol.metadata] ?? null) : void 0;
    E = [Li], _ = [Li], G = [Li], mo(m, b = { get: Va(function() {
      return A(this, i);
    }, "#x", "get"), set: Va(function(B) {
      ae(this, i, B);
    }, "#x", "set") }, E, { kind: "accessor", name: "#x", static: !1, private: !0, access: { has: (B) => Vr(e, B), get: (B) => A(B, e, t), set: (B, O) => {
      ae(B, e, O, r);
    } }, metadata: P }, S, T), mo(m, I = { get: Va(function() {
      return A(this, a);
    }, "#y", "get"), set: Va(function(B) {
      ae(this, a, B);
    }, "#y", "set") }, _, { kind: "accessor", name: "#y", static: !1, private: !0, access: { has: (B) => Vr(e, B), get: (B) => A(B, e, s), set: (B, O) => {
      ae(B, e, O, n);
    } }, metadata: P }, w, U), mo(m, V = { get: Va(function() {
      return A(this, o);
    }, "#z", "get"), set: Va(function(B) {
      ae(this, o, B);
    }, "#z", "set") }, G, { kind: "accessor", name: "#z", static: !1, private: !0, access: { has: (B) => Vr(e, B), get: (B) => A(B, e, u), set: (B, O) => {
      ae(B, e, O, l);
    } }, metadata: P }, j, F), mo(null, v = { value: f }, g, { kind: "class", name: f.name, metadata: P }, null, d), f = v.value, P && Object.defineProperty(f, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: P }), na(f, d);
  })(), f;
})();
function gc(i, e) {
  const t = pl(i, e);
  t && Object.defineProperty(t.owner, e, { ...t, enumerable: !0 });
}
gc(_n.prototype, "x"), gc(_n.prototype, "y"), gc(_n.prototype, "z");
class Si extends _n {
  get default() {
    return { x: 0, y: 0, z: 0 };
  }
  deserializeValue(e, t) {
    return Number(t);
  }
  checkValue(e, t) {
    if (!super.checkValue(e, t) || t === void 0) return !1;
    if (typeof t != "number" || isNaN(t) || !isFinite(t)) throw new TypeError(`Expected ${e} to be a finite number. Received: ${t}`);
    return !0;
  }
}
class fM extends _n {
  get default() {
    return { x: "", y: "", z: "" };
  }
  checkValue(e, t) {
    if (!super.checkValue(e, t) || t === void 0) return !1;
    if (typeof t != "string") throw new TypeError(`Expected ${e} to be a string. Received: ${t}`);
    return !0;
  }
}
class ep extends fM {
  get default() {
    return { x: "literal", y: "literal", z: "literal" };
  }
  get allowedValues() {
    return ["literal", "l", "proportional", "p"];
  }
  checkValue(e, t) {
    if (!super.checkValue(e, t)) return !1;
    if (!this.allowedValues.includes(t)) throw new TypeError(`Expected ${e} to be one of 'literal' ('l' for short) or 'proportional' ('p' for short). Received: '${t}'`);
    return !0;
  }
}
class tp extends Si {
  checkValue(e, t) {
    if (!super.checkValue(e, t)) return !1;
    if (t < 0) throw new TypeError(`Expected ${e} not to be negative. Received: ${t}`);
    return !0;
  }
}
const Zf = Symbol();
function Jf(i = Object) {
  var e, t, r, a, s, n, o, u, l;
  return l = class extends (t = i, e = Zf, t) {
    constructor() {
      super(...arguments), ne(this, s), J(this, e, !0), ne(this, r, null), ne(this, a, !1);
    }
    _setPropertyXYZ(c, h, p) {
      p !== h && (mM(p) ? ge(this, s, n).call(this, p, c, h) : (A(this, a) ? ae(this, a, !1) : ge(this, s, u).call(this, c), h.from(p)));
    }
    _setPropertySingle(c, h, p) {
      gM(p) ? ge(this, s, o).call(this, p, c) : (A(this, a) ? ae(this, a, !1) : ge(this, s, u).call(this, c), h(p));
    }
    removeAllPropertyFunctions() {
      if (A(this, r)) for (const [c] of A(this, r)) ge(this, s, u).call(this, c);
    }
    disconnectedCallback() {
      super.disconnectedCallback?.(), this.removeAllPropertyFunctions();
    }
  }, r = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakSet(), n = function(c, h, p) {
    A(this, r) || ae(this, r, /* @__PURE__ */ new Map());
    const m = A(this, r).get(h);
    m && Qt.removeRenderTask(m), A(this, r).set(h, Qt.addRenderTask((g, v) => {
      const d = c(p.x, p.y, p.z, g, v);
      if (d === !1) return A(this, r).delete(h), !1;
      ae(this, a, !0), p.from(d);
    }));
  }, o = function(c, h) {
    A(this, r) || ae(this, r, /* @__PURE__ */ new Map());
    const p = A(this, r).get(h);
    p && Qt.removeRenderTask(p), A(this, r).set(h, Qt.addRenderTask((m) => {
      const g = c(this[h], m);
      if (g === !1) return A(this, r).delete(h), !1;
      ae(this, a, !0), this[h] = g;
    }));
  }, u = function(c) {
    if (!A(this, r)) return;
    const h = A(this, r).get(c);
    h && (Qt.removeRenderTask(h), A(this, r).delete(c), A(this, r).size || ae(this, r, null));
  }, l;
}
Object.defineProperty(Jf, Symbol.hasInstance, { value(i) {
  return i ? !!i[Zf] : !1;
} });
function mM(i) {
  return typeof i == "function";
}
function gM(i) {
  return typeof i == "function";
}
const Kf = Symbol("isEventful");
function Qf(i = Object) {
  var e, t, r, a;
  return a = class extends (t = i, e = Kf, t) {
    constructor() {
      super(...arguments), J(this, e, !0), ne(this, r, null);
    }
    on(s, n, o) {
      let u = A(this, r);
      if (typeof n != "function") throw new Error("Expected a function in callback argument of Eventful#on.");
      u || (u = ae(this, r, /* @__PURE__ */ new Map()));
      let l = u.get(s);
      l || u.set(s, l = /* @__PURE__ */ new Set()), l.add([n, o]);
    }
    off(s, n, o) {
      const u = A(this, r);
      if (!u) return;
      const l = u.get(s);
      if (!l) return;
      const c = Array.from(l).find((h) => h[0] === n && h[1] === o);
      c && (l.delete(c), l.size === 0 && u.delete(s), u.size === 0 && ae(this, r, null));
    }
    emit(s, n) {
      const o = A(this, r);
      if (!o) return;
      const u = o.get(s);
      if (u) for (const [l, c] of new Set(u)) l.call(c, n);
    }
  }, r = /* @__PURE__ */ new WeakMap(), a;
}
Object.defineProperty(Qf, Symbol.hasInstance, { value(i) {
  return i ? !!i[Kf] : !1;
} });
class ll extends qh(Qf(gr)) {
  get parentLumeElement() {
    return this.parentElement instanceof ll ? this.parentElement : null;
  }
  get lumeChildren() {
    return Array.prototype.filter.call(this.children, (e) => e instanceof ll);
  }
  get lumeChildCount() {
    return this.lumeChildren.length;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopEffects();
  }
}
function em({ target: i, onConnect: e, onDisconnect: t, includeTextNodes: r = !1, weighted: a = !1 }) {
  const s = vM(e, t, r, a);
  return s.observe(i, { childList: !0 }), () => s.disconnect();
}
function vM(i, e, t = !1, r = !1) {
  return new MutationObserver((a) => {
    if (!r) {
      for (const n of a) {
        const { target: o, removedNodes: u, addedNodes: l } = n;
        for (let c = 0, h = u.length; c < h; c += 1) e.call(o, u[c]);
        for (let c = 0, h = l.length; c < h; c += 1) i.call(o, l[c]);
      }
      return;
    }
    const s = /* @__PURE__ */ new Map();
    for (let n = 0, o = a.length; n < o; n += 1) {
      const u = a[n];
      if (u.type != "childList") continue;
      let l = s.get(u.target);
      l || s.set(u.target, l = /* @__PURE__ */ new Map());
      const { addedNodes: c } = u;
      for (let p = c.length, m = 0; m < p; m += 1) {
        const g = c[m];
        l.set(g, (l.get(g) || 0) + 1);
      }
      const { removedNodes: h } = u;
      for (let p = h.length, m = 0; m < p; m += 1) {
        const g = h[m];
        l.set(g, (l.get(g) || 0) - 1);
      }
    }
    for (const [n, o] of Array.from(s)) for (const [u, l] of Array.from(o)) !t && (u instanceof Text || u instanceof Comment) || (l > 0 && typeof i == "function" ? i.call(n, u) : l < 0 && typeof e == "function" && e.call(n, u));
  });
}
const _M = (i) => !!i.isScene, vc = (i) => !!i.isElement3D, tm = () => !!globalThis.window?.document, dn = Symbol("triggerChildComposedCallback"), ls = Symbol("triggerChildUncomposedCallback");
function yM(i) {
  var e, t, r, a, s, n, o, u;
  return u = class extends i {
    constructor() {
      super(...arguments), ne(this, r), J(this, "isScene", !1), J(this, "isElement3D", !1), J(this, "skipShadowObservation", !1), J(this, "__composedParent", null), J(this, "exposedShadowRoot"), J(this, "isPossiblySlotted", !1), ne(this, e), J(this, "slottedParent", null), J(this, "shadowParent", null), J(this, "slottedChildren", null), ne(this, t, this), J(this, "__onChildSlotChange__"), ne(this, n, !1);
    }
    attachShadow(l) {
      const c = super.attachShadow(l);
      if (this.skipShadowObservation) return c;
      this.exposedShadowRoot = c, em({ target: c, onConnect: ge(this, r, a).bind(this), onDisconnect: ge(this, r, s).bind(this) });
      const h = Array.from(this.children);
      for (const p of h) p instanceof u && (p.isPossiblySlotted = !0, A(this, t)[ls](p, "actual"));
      return c;
    }
    get _hasShadowRoot() {
      return !!this.exposedShadowRoot;
    }
    get _isPossiblyDistributedToShadowRoot() {
      return this.isPossiblySlotted;
    }
    get _shadowRootParent() {
      return this.shadowParent;
    }
    get _shadowRootChildren() {
      return this.exposedShadowRoot ? Array.from(this.exposedShadowRoot.children).filter((l) => l instanceof u) : [];
    }
    get _distributedShadowRootChildren() {
      const l = [];
      for (const c of Array.from(this.exposedShadowRoot?.children || [])) if (c instanceof HTMLSlotElement && !c.assignedSlot) for (const h of c.assignedElements({ flatten: !0 })) h instanceof u && l.push(h);
      return l;
    }
    get _distributedParent() {
      return this.slottedParent;
    }
    get _distributedChildren() {
      return this.slottedChildren ? [...this.slottedChildren] : null;
    }
    get composedParent() {
      let l = this.__composedParent;
      return l || (l = this.__getComposedParent()), l;
    }
    get __isComposed() {
      return this.__composedParent;
    }
    get isComposed() {
      return this.composedParent;
    }
    __getComposedParent() {
      let l = this.parentElement;
      return l && _M(l) || (l = this.slottedParent || this.shadowParent, l) ? l : Oh(this);
    }
    get _composedChildren() {
      return this.exposedShadowRoot ? [...this._distributedShadowRootChildren, ...this._shadowRootChildren] : [...this.slottedChildren || [], ...Array.from(this.children).filter((l) => l instanceof u)];
    }
    get __previousSlotAssignedNodes() {
      return A(this, e) || ae(this, e, /* @__PURE__ */ new WeakMap()), A(this, e);
    }
    get __onChildSlotChange() {
      return this.__onChildSlotChange__ ? this.__onChildSlotChange__ : (this.__onChildSlotChange__ = (l) => {
        const c = l.currentTarget;
        this.__handleSlottedChildren(c);
      }, this.__onChildSlotChange__);
    }
    [dn](l, c) {
      if (A(l, n)) return;
      l.__composedParent = this;
      const h = () => {
        this.childComposedCallback?.(l, c), l.composedCallback?.(this, c);
      };
      l.matches(":defined") ? h() : customElements.whenDefined(l.tagName.toLowerCase()).then(h);
    }
    [ls](l, c) {
      A(l, n) || (l.__composedParent = null, this.childUncomposedCallback?.(l, c), l.uncomposedCallback?.(this, c));
    }
    __handleSlottedChildren(l) {
      const c = this.__getSlottedChildDifference(l), { removed: h } = c;
      for (let m = h.length, g = 0; g < m; g += 1) {
        const v = h[g];
        v instanceof u && (v.slottedParent = null, this.slottedChildren && (this.slottedChildren.delete(v), this.slottedChildren.size && (this.slottedChildren = null)), A(this, t)[ls](v, "slot"));
      }
      const { added: p } = c;
      for (let m = p.length, g = 0; g < m; g += 1) {
        const v = p[g];
        if (!(v instanceof u)) continue;
        const d = v.slottedParent;
        if (d) {
          const f = d.slottedChildren;
          f && (f.delete(v), f.size || (d.slottedChildren = null));
        }
        v.slottedParent = this, this.slottedChildren || (this.slottedChildren = /* @__PURE__ */ new Set()), this.slottedChildren.add(v), v.__composedParent && ae(v, n, !0), A(this, t)[dn](v, "slot");
      }
      queueMicrotask(() => {
        for (let m = p.length, g = 0; g < m; g += 1) {
          const v = p[g];
          v instanceof u && v.isConnected && A(v, n) && (ae(v, n, !1), A(this, t)[ls](v, "slot"), A(this, t)[dn](v, "slot"));
        }
      });
    }
    __getSlottedChildDifference(l) {
      {
        const c = this.__previousSlotAssignedNodes.get(l) ?? [], h = ge(this, r, o).call(this, l);
        return this.__previousSlotAssignedNodes.set(l, [...h]), { removed: c, added: h };
      }
    }
    traverseComposed(l, c = !1) {
      if (l(this), !c) {
        for (const p of this._composedChildren) p.traverseComposed(l, c);
        return;
      }
      let h = Promise.resolve();
      for (const p of this._composedChildren) p.matches(":defined") ? h = h.then(() => p.traverseComposed(l, c)) : h = h.then(() => customElements.whenDefined(p.tagName.toLowerCase())).then(() => p.traverseComposed(l, c));
      return h;
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakSet(), a = function(l) {
    l instanceof u ? (l.shadowParent = this, A(this, t)[dn](l, "root")) : l instanceof HTMLSlotElement && (l.addEventListener("slotchange", this.__onChildSlotChange), this.__handleSlottedChildren(l));
  }, s = function(l) {
    l instanceof u ? (l.shadowParent = null, A(this, t)[ls](l, "root")) : l instanceof HTMLSlotElement && (l.removeEventListener("slotchange", this.__onChildSlotChange, { capture: !0 }), this.__handleSlottedChildren(l), this.__previousSlotAssignedNodes.delete(l));
  }, n = /* @__PURE__ */ new WeakMap(), o = function(l) {
    return !this.isScene && l.assignedSlot ? [] : l.assignedElements({ flatten: !0 });
  }, u;
}
const im = /* @__PURE__ */ new WeakSet();
if (tm()) {
  const i = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function(...e) {
    const t = i.apply(this, e);
    return im.add(this), t;
  };
}
function SM(i) {
  return im.has(i);
}
function Oh(i) {
  const e = i.parentNode;
  if (e instanceof HTMLSlotElement) {
    let t = e;
    return t.assignedElements({ flatten: !0 }).length ? null : Oh(t);
  } else {
    const t = i.parentNode;
    if (!t) return null;
    if (t instanceof ShadowRoot) return t.host;
    if (SM(t)) {
      if (!i.assignedSlot) return null;
      for (; i.assignedSlot; ) i = i.assignedSlot;
      return Oh(i);
    }
    return t;
  }
}
var go = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, Wa = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, ip = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const vo = {}, ja = /* @__PURE__ */ new WeakMap(), Xa = /* @__PURE__ */ new WeakMap();
let xM = (() => {
  var i, e, t, r, a;
  let s = [Yt({ autoDefine: !1 })], n, o = [], u, l = Jf(yM(ll)), c = [], h, p = [], m = [], g, v, d, f, y;
  var E = (a = class extends l {
    constructor() {
      super(...arguments), ne(this, e), ne(this, i, (go(this, c), go(this, p, { x: 0, y: 0, z: 0 }))), go(this, m);
    }
    set sizeMode(S) {
      if (typeof S == "function") throw new TypeError("property functions are not allowed for sizeMode");
      ja.has(this) || ja.set(this, new ep("literal", "literal", "literal")), this._setPropertyXYZ("sizeMode", ja.get(this), S);
    }
    get sizeMode() {
      return ja.has(this) || ja.set(this, new ep("literal", "literal", "literal")), ja.get(this);
    }
    set size(S) {
      Xa.has(this) || Xa.set(this, new tp(0, 0, 0)), this._setPropertyXYZ("size", Xa.get(this), S);
    }
    get size() {
      return Xa.has(this) || Xa.set(this, new tp(0, 0, 0)), Xa.get(this);
    }
    get calculatedSize() {
      return { ...A(this, e, t) };
    }
    get composedLumeParent() {
      const S = this.composedParent;
      return S instanceof E ? S : null;
    }
    get composedLumeChildren() {
      return super._composedChildren;
    }
    get parentSize() {
      return this.composedLumeParent?.calculatedSize ?? { x: 0, y: 0, z: 0 };
    }
    _calcSize() {
      const S = A(this, e, t);
      Object.assign(vo, S);
      const T = this.size, b = this.sizeMode, { x: _, y: w, z: U } = b, I = this.parentSize;
      _ === "literal" || _ === "l" ? S.x = T.x : (_ === "proportional" || _ === "p") && (S.x = I.x * T.x), w === "literal" || w === "l" ? S.y = T.y : (w === "proportional" || w === "p") && (S.y = I.y * T.y), U === "literal" || U === "l" ? S.z = T.z : (U === "proportional" || U === "p") && (S.z = I.z * T.z), ae(this, e, S, r), (vo.x !== S.x || vo.y !== S.y || vo.z !== S.z) && this.emit("sizechange", { ...S });
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return g.get.call(this);
  }, r = function(S) {
    return g.set.call(this, S);
  }, u = a, (() => {
    const S = typeof Symbol == "function" && Symbol.metadata ? Object.create(l[Symbol.metadata] ?? null) : void 0;
    h = [Li], v = [tt, Kt], d = [tt, Kt], f = [tt, Kt], y = [tt, Kt], Wa(a, g = { get: ip(function() {
      return A(this, i);
    }, "#calculatedSize", "get"), set: ip(function(T) {
      ae(this, i, T);
    }, "#calculatedSize", "set") }, h, { kind: "accessor", name: "#calculatedSize", static: !1, private: !0, access: { has: (T) => Vr(e, T), get: (T) => A(T, e, t), set: (T, b) => {
      ae(T, e, b, r);
    } }, metadata: S }, p, m), Wa(a, null, v, { kind: "setter", name: "sizeMode", static: !1, private: !1, access: { has: (T) => "sizeMode" in T, set: (T, b) => {
      T.sizeMode = b;
    } }, metadata: S }, null, c), Wa(a, null, d, { kind: "getter", name: "sizeMode", static: !1, private: !1, access: { has: (T) => "sizeMode" in T, get: (T) => T.sizeMode }, metadata: S }, null, c), Wa(a, null, f, { kind: "setter", name: "size", static: !1, private: !1, access: { has: (T) => "size" in T, set: (T, b) => {
      T.size = b;
    } }, metadata: S }, null, c), Wa(a, null, y, { kind: "getter", name: "size", static: !1, private: !1, access: { has: (T) => "size" in T, get: (T) => T.size }, metadata: S }, null, c), Wa(null, n = { value: u }, s, { kind: "class", name: u.name, metadata: S }, null, o), E = u = n.value, S && Object.defineProperty(u, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: S }), go(u, o);
  })(), a);
  return E = u;
})();
var rp = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, vi = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
};
const qa = /* @__PURE__ */ new WeakMap(), Ya = /* @__PURE__ */ new WeakMap(), $a = /* @__PURE__ */ new WeakMap(), Za = /* @__PURE__ */ new WeakMap(), Ja = /* @__PURE__ */ new WeakMap(), Ka = /* @__PURE__ */ new WeakMap();
let MM = (() => {
  var i;
  let e = [Yt({ autoDefine: !1 })], t, r = [], a, s = xM, n = [], o, u, l, c, h, p, m, g, v, d, f, y;
  return i = class extends s {
    set position(E) {
      qa.has(this) || qa.set(this, new Si(0, 0, 0)), this._setPropertyXYZ("position", qa.get(this), E);
    }
    get position() {
      return qa.has(this) || qa.set(this, new Si(0, 0, 0)), qa.get(this);
    }
    set rotation(E) {
      Ya.has(this) || Ya.set(this, new Si(0, 0, 0)), this._setPropertyXYZ("rotation", Ya.get(this), E);
    }
    get rotation() {
      return Ya.has(this) || Ya.set(this, new Si(0, 0, 0)), Ya.get(this);
    }
    set scale(E) {
      $a.has(this) || $a.set(this, new Si(1, 1, 1)), this._setPropertyXYZ("scale", $a.get(this), E);
    }
    get scale() {
      return $a.has(this) || $a.set(this, new Si(1, 1, 1)), $a.get(this);
    }
    set origin(E) {
      Za.has(this) || Za.set(this, new Si(0.5, 0.5, 0.5)), this._setPropertyXYZ("origin", Za.get(this), E);
    }
    get origin() {
      return Za.has(this) || Za.set(this, new Si(0.5, 0.5, 0.5)), Za.get(this);
    }
    set alignPoint(E) {
      Ja.has(this) || Ja.set(this, new Si(0, 0, 0)), this._setPropertyXYZ("alignPoint", Ja.get(this), E);
    }
    get alignPoint() {
      return Ja.has(this) || Ja.set(this, new Si(0, 0, 0)), Ja.get(this);
    }
    set mountPoint(E) {
      Ka.has(this) || Ka.set(this, new Si(0, 0, 0)), this._setPropertyXYZ("mountPoint", Ka.get(this), E);
    }
    get mountPoint() {
      return Ka.has(this) || Ka.set(this, new Si(0, 0, 0)), Ka.get(this);
    }
    constructor() {
      super(...arguments), rp(this, n);
    }
  }, a = i, (() => {
    const E = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    o = [tt, Kt], u = [tt, Kt], l = [tt, Kt], c = [tt, Kt], h = [tt, Kt], p = [tt, Kt], m = [tt, Kt], g = [tt, Kt], v = [tt, Kt], d = [tt, Kt], f = [tt, Kt], y = [tt, Kt], vi(i, null, o, { kind: "setter", name: "position", static: !1, private: !1, access: { has: (S) => "position" in S, set: (S, T) => {
      S.position = T;
    } }, metadata: E }, null, n), vi(i, null, u, { kind: "getter", name: "position", static: !1, private: !1, access: { has: (S) => "position" in S, get: (S) => S.position }, metadata: E }, null, n), vi(i, null, l, { kind: "setter", name: "rotation", static: !1, private: !1, access: { has: (S) => "rotation" in S, set: (S, T) => {
      S.rotation = T;
    } }, metadata: E }, null, n), vi(i, null, c, { kind: "getter", name: "rotation", static: !1, private: !1, access: { has: (S) => "rotation" in S, get: (S) => S.rotation }, metadata: E }, null, n), vi(i, null, h, { kind: "setter", name: "scale", static: !1, private: !1, access: { has: (S) => "scale" in S, set: (S, T) => {
      S.scale = T;
    } }, metadata: E }, null, n), vi(i, null, p, { kind: "getter", name: "scale", static: !1, private: !1, access: { has: (S) => "scale" in S, get: (S) => S.scale }, metadata: E }, null, n), vi(i, null, m, { kind: "setter", name: "origin", static: !1, private: !1, access: { has: (S) => "origin" in S, set: (S, T) => {
      S.origin = T;
    } }, metadata: E }, null, n), vi(i, null, g, { kind: "getter", name: "origin", static: !1, private: !1, access: { has: (S) => "origin" in S, get: (S) => S.origin }, metadata: E }, null, n), vi(i, null, v, { kind: "setter", name: "alignPoint", static: !1, private: !1, access: { has: (S) => "alignPoint" in S, set: (S, T) => {
      S.alignPoint = T;
    } }, metadata: E }, null, n), vi(i, null, d, { kind: "getter", name: "alignPoint", static: !1, private: !1, access: { has: (S) => "alignPoint" in S, get: (S) => S.alignPoint }, metadata: E }, null, n), vi(i, null, f, { kind: "setter", name: "mountPoint", static: !1, private: !1, access: { has: (S) => "mountPoint" in S, set: (S, T) => {
      S.mountPoint = T;
    } }, metadata: E }, null, n), vi(i, null, y, { kind: "getter", name: "mountPoint", static: !1, private: !1, access: { has: (S) => "mountPoint" in S, get: (S) => S.mountPoint }, metadata: E }, null, n), vi(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: E }, null, r), a = t.value, E && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: E }), rp(a, r);
  })(), a;
})();
class bM {
  constructor(e) {
    ne(this, zr), ne(this, hs), ne(this, nn, !1), ae(this, hs, e);
  }
  applyProperties() {
    A(this, nn) && (ge(this, zr, Np).call(this), ge(this, zr, Lp).call(this));
  }
  set shouldRender(e) {
    ae(this, nn, e), requestAnimationFrame(() => {
      ge(this, zr, on).call(this, "display", e ? "block" : "none");
    });
  }
  get shouldRender() {
    return A(this, nn);
  }
}
hs = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap(), zr = /* @__PURE__ */ new WeakSet(), Lp = function() {
  const { x: i, y: e } = A(this, hs).calculatedSize;
  ge(this, zr, on).call(this, "width", `${i}px`), ge(this, zr, on).call(this, "height", `${e}px`);
}, Np = function() {
  ge(this, zr, on).call(this, "opacity", A(this, hs).opacity.toString());
}, on = function(i, e) {
  A(this, hs).style.setProperty(i, e);
};
const rm = Symbol();
function am(i = Object) {
  var e, t;
  return class extends (t = i, e = rm, t) {
    constructor() {
      super(...arguments), J(this, e, !0);
    }
    set(r) {
      return Object.assign(this, r), this;
    }
  };
}
Object.defineProperty(am, Symbol.hasInstance, { value(i) {
  return i ? !!i[rm] : !1;
} });
function ha(i) {
  return i / 180 * Math.PI;
}
function wM(i) {
  var e, t, r, a, s, n, o, u, l, c;
  return c = class extends i {
    constructor(...h) {
      super(...h), ne(this, t), J(this, "awaitChildrenDefined", !0), J(this, "syncChildCallbacks", !0), ne(this, e, /* @__PURE__ */ new Set()), ne(this, o, null), ge(this, t, u).call(this);
    }
    connectedCallback() {
      super.connectedCallback?.(), this.syncChildCallbacks && ge(this, t, r).call(this), ge(this, t, u).call(this);
    }
    disconnectedCallback() {
      super.disconnectedCallback?.(), this.syncChildCallbacks && ge(this, t, s).call(this), ge(this, t, l).call(this);
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), r = function() {
    for (let h = this.firstElementChild; h; h = h.nextElementSibling) ge(this, t, a).call(this, h);
  }, a = function(h) {
    h.matches(":defined") || !this.awaitChildrenDefined ? this.childConnectedCallback?.(h) : A(this, e).has(h) || (A(this, e).add(h), customElements.whenDefined(h.tagName.toLowerCase()).then(() => {
      A(this, e).delete(h), this.isConnected && this.childConnectedCallback?.(h);
    }));
  }, s = function() {
    for (let h = this.firstElementChild; h; h = h.nextElementSibling) ge(this, t, n).call(this, h);
  }, n = function(h) {
    A(this, e).has(h) || this.childDisconnectedCallback?.(h);
  }, o = /* @__PURE__ */ new WeakMap(), u = function() {
    A(this, o) || ae(this, o, em({ target: this, onConnect: (h) => {
      this.isConnected && this.childConnectedCallback && this.childConnectedCallback(h);
    }, onDisconnect: (h) => {
      this.isConnected && this.childDisconnectedCallback && this.childDisconnectedCallback(h);
    } }));
  }, l = function() {
    A(this, o) && (A(this, o).call(this), ae(this, o, null));
  }, c;
}
function TM(i) {
  var e, t, r;
  return r = class extends i {
    constructor(...a) {
      super(...a), ne(this, e), J(this, "initialBehaviors"), queueMicrotask(() => ge(this, e, t).call(this));
    }
  }, e = /* @__PURE__ */ new WeakSet(), t = function() {
    this.initialBehaviors && EM(this, this.initialBehaviors, !1);
  }, r;
}
function EM(i, e, t = !0) {
  let r = i.getAttribute("has") ?? "";
  const a = r.split(" ");
  for (const [s, n] of Object.entries(e)) t ? i.setAttribute("has", r = r.replace(Yf`/[a-z-]*-${s}/`, "") + ` ${n}-${s}`) : a.some((o) => o.endsWith("-" + s)) || i.setAttribute("has", r = r + ` ${n}-${s}`);
}
var Nr = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, Qa = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, ap = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const _i = [0, 0, 0], es = [0, 0, 0], ts = [0, 0, 0], Ei = [0, 0, 0], _c = /* @__PURE__ */ new WeakMap(), pn = /* @__PURE__ */ new WeakSet(), sp = (i) => pn.has(i), is = /* @__PURE__ */ new WeakMap();
let sm = (() => {
  var i, e, t, r, a, s, n, o, u, l, c, h, p, m, g;
  let v = [Yt({ autoDefine: !1 })], d, f = [], y, E = TM(wM(am(MM))), S = [], T, b, _, w = [], U = [], I, G = [], j = [], F, V, P = [], B = [];
  var O = (g = class extends E {
    constructor() {
      super(...arguments), ne(this, e), J(this, "isScene", (Nr(this, S), !1)), J(this, "isElement3D", !1), J(this, "debug", Nr(this, w, !1)), ne(this, i, (Nr(this, U), Nr(this, G, null))), ne(this, a, Nr(this, j)), ne(this, o), J(this, "version", Nr(this, P, 0)), ne(this, m, (Nr(this, B), this));
    }
    static define(R) {
      this.defineElement(R);
    }
    set opacity(R) {
      is.has(this) || is.set(this, 1), this._setPropertySingle("opacity", (D) => is.set(this, D), R);
    }
    get opacity() {
      return is.has(this) || is.set(this, 1), is.get(this);
    }
    get glLoaded() {
      return !0;
    }
    get cssLoaded() {
      return !0;
    }
    get scene() {
      return A(this, e, t);
    }
    get three() {
      return A(this, a) || ae(this, a, ge(this, e, s).call(this)), A(this, a);
    }
    recreateThree() {
      const R = A(this, a)?.children;
      ge(this, e, n).call(this), ge(this, e, h).call(this), R && R.length && this.three.add(...R);
    }
    get threeCSS() {
      return A(this, o) || ae(this, o, ge(this, e, u).call(this)), A(this, o);
    }
    recreateThreeCSS() {
      const R = A(this, o)?.children;
      ge(this, e, l).call(this), ge(this, e, p).call(this), R && R.length && this.threeCSS.add(...R);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        this.scene, this.sizeMode.asDependency(), this.size.asDependency(), Bt(() => {
          this._calcSize(), this.needsUpdate();
        });
      }), this.createEffect(() => {
        this.parentSize, Bt(() => {
          const { x: R, y: D, z: W } = this.sizeMode;
          (R === "proportional" || R === "p" || D === "proportional" || D === "p" || W === "proportional" || W === "p") && this._calcSize();
        }), this.needsUpdate();
      }), this.createEffect(() => {
        this.position.asDependency(), this.rotation.asDependency(), this.scale.asDependency(), this.origin.asDependency(), this.alignPoint.asDependency(), this.mountPoint.asDependency(), this.opacity, this.needsUpdate();
      });
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this.stopEffects(), ge(this, e, n).call(this), ge(this, e, l).call(this), ae(this, e, null, r);
    }
    composedCallback(R, D) {
      super.composedCallback?.(R, D), this.isScene && console.warn("Composing `<lume-scene>` elements directly into other `<lume-*>` elements is not currently supported. To nest a scene inside a scene, wrap it with a `<div>` inside of a `<lume-mixed-plane>`."), this.composedSceneGraphParent.three.add(this.three), this.composedSceneGraphParent.threeCSS.add(this.threeCSS), ae(this, e, this.composedSceneGraphParent.scene, r), A(this, e, t) && ge(this, e, c).call(this);
    }
    uncomposedCallback(R, D) {
      super.uncomposedCallback?.(R, D), this.three.parent?.remove(this.three), this.threeCSS.parent?.remove(this.threeCSS), ae(this, e, null, r), ge(this, e, c).call(this);
    }
    childComposedCallback(R, D) {
      R instanceof O && this.needsUpdate();
    }
    childUncomposedCallback(R, D) {
      R instanceof O && this.needsUpdate();
    }
    traverseSceneGraph(R, D = !1) {
      throw "Element3D and Scene implement this";
    }
    get parentLumeElement() {
      const R = super.parentLumeElement;
      if (R && !(R instanceof O)) throw new TypeError("Parent must be type SharedAPI.");
      return R;
    }
    needsUpdate() {
      Qt.needsUpdate(this);
    }
    get _elementOperations() {
      return _c.has(this) || _c.set(this, new bM(this)), _c.get(this);
    }
    get composedLumeChildren() {
      const R = [];
      for (const D of super.composedLumeChildren) vc(D) && R.push(D);
      return R;
    }
    makeThreeObject3d() {
      return new ci();
    }
    makeThreeCSSObject() {
      if (!(this instanceof HTMLElement)) throw "API available only in DOM environment.";
      return new mu(this);
    }
    get composedLumeParent() {
      const R = super.composedLumeParent;
      return R instanceof O ? R : null;
    }
    get composedSceneGraphParent() {
      const R = this.composedLumeParent;
      return this.parentLumeElement?.isScene ? this.parentLumeElement : R;
    }
    _calculateMatrix() {
      const R = this.alignPoint, D = this.mountPoint, W = this.position, re = this.origin, ee = this.calculatedSize;
      _i[0] = ee.x / 2, _i[1] = ee.y / 2, _i[2] = ee.z / 2;
      const ie = this.parentSize;
      _i[0] += -ie.x / 2, _i[1] += -ie.y / 2, _i[2] += -ie.z / 2, es[0] = ie.x * R.x, es[1] = ie.y * R.y, es[2] = ie.z * R.z, ts[0] = ee.x * D.x, ts[1] = ee.y * D.y, ts[2] = ee.z * D.z, Ei[0] = W.x + es[0] - ts[0], Ei[1] = W.y + es[1] - ts[1], Ei[2] = W.z + es[2] - ts[2], this.three.position.set(Ei[0] + _i[0], -(Ei[1] + _i[1]), Ei[2] + _i[2]), this.composedSceneGraphParent?.isScene ? this.threeCSS.position.set(Ei[0] + _i[0], -(Ei[1] + _i[1]), Ei[2] + _i[2]) : this.threeCSS.position.set(Ei[0], -Ei[1], Ei[2] + _i[2]), re.x !== 0.5 || re.y !== 0.5 || re.z !== 0.5 ? (this.three.pivot.set(re.x * ee.x - ee.x / 2, -(re.y * ee.y - ee.y / 2), re.z * ee.z - ee.z / 2), this.threeCSS.pivot.set(re.x * ee.x - ee.x / 2, -(re.y * ee.y - ee.y / 2), re.z * ee.z - ee.z / 2)) : (this.three.pivot.set(0, 0, 0), this.threeCSS.pivot.set(0, 0, 0)), this.three.updateMatrix(), this.threeCSS.updateMatrix();
    }
    _updateRotation() {
      const { x: R, y: D, z: W } = this.rotation;
      this.three.rotation.set(-ha(R), ha(D), -ha(W));
      const re = this.composedSceneGraphParent?.isScene;
      this.threeCSS.rotation.set((re ? -1 : 1) * ha(R), ha(D), (re ? -1 : 1) * ha(W));
    }
    _updateScale() {
      const { x: R, y: D, z: W } = this.scale;
      this.three.scale.set(R, D, W), this.threeCSS.scale.set(R, D, W);
    }
    updateWorldMatrices(R = !0) {
      this.three.updateWorldMatrix(!1, !1);
      for (const D of this.three.children) sp(D) || D.updateMatrixWorld(!0);
      this.threeCSS.updateWorldMatrix(!1, !1);
      for (const D of this.threeCSS.children) sp(D) || D.updateMatrixWorld(!0);
      R && this.traverseSceneGraph((D) => D !== this && D.updateWorldMatrices(!1), !1), Bt(() => this.version++);
    }
    update(R, D) {
      this._updateRotation(), this._updateScale(), this._calculateMatrix(), this._elementOperations.applyProperties();
    }
    on(R, D, W) {
      super.on(R, D, W);
    }
    emit(R, D) {
      super.emit(R, D);
    }
    childConnectedCallback(R) {
      vc(R) ? !this.isScene && this.exposedShadowRoot ? R.isPossiblySlotted = !0 : A(this, m)[dn](R, "actual") : R instanceof HTMLSlotElement && (R.addEventListener("slotchange", this.__onChildSlotChange), queueMicrotask(() => this.__handleSlottedChildren(R)));
    }
    childDisconnectedCallback(R) {
      vc(R) ? !this.isScene && this.exposedShadowRoot ? R.isPossiblySlotted = !1 : A(this, m)[ls](R, "actual") : R instanceof HTMLSlotElement && (R.removeEventListener("slotchange", this.__onChildSlotChange, { capture: !0 }), this.__handleSlottedChildren(R), this.__previousSlotAssignedNodes.delete(R));
    }
    setAttribute(R, D) {
      super.setAttribute(R, D);
    }
    get _composedChildren() {
      return !this.isScene && this.exposedShadowRoot ? [...this._distributedShadowRootChildren.filter((R) => R instanceof O), ...this._shadowRootChildren.filter((R) => R instanceof O)] : [...[...this.slottedChildren || []].filter((R) => R instanceof O), ...Array.from(this.children).filter((R) => R instanceof O)];
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return F.get.call(this);
  }, r = function(R) {
    return F.set.call(this, R);
  }, a = /* @__PURE__ */ new WeakMap(), s = function() {
    const R = this.makeThreeObject3d();
    return R.name = `${this.tagName}${this.id ? "#" + this.id : ""} (webgl, ${R.type})`, pn.add(R), R.matrixAutoUpdate = !1, R;
  }, n = function() {
    A(this, a) && ($d(A(this, a)), pn.delete(A(this, a)), ae(this, a, void 0));
  }, o = /* @__PURE__ */ new WeakMap(), u = function() {
    const R = this.makeThreeCSSObject();
    return R.name = `${this.tagName}${this.id ? "#" + this.id : ""} (css3d, ${R.type})`, pn.add(R), R.matrixAutoUpdate = !1, R;
  }, l = function() {
    A(this, o) && ($d(A(this, o)), pn.delete(A(this, o)), ae(this, o, void 0));
  }, c = function() {
    this.traverseSceneGraph((R) => {
      R !== this && A(R, e, t) !== A(this, e, t) && ae(R, e, A(this, e, t), r);
    });
  }, h = function() {
    this.composedSceneGraphParent?.three.add(this.three);
    for (const R of this.composedLumeChildren) this.three.add(R.three);
    this.needsUpdate();
  }, p = function() {
    this.composedSceneGraphParent?.threeCSS.add(this.threeCSS);
    for (const R of this.composedLumeChildren) this.threeCSS.add(R.threeCSS);
    this.needsUpdate();
  }, m = /* @__PURE__ */ new WeakMap(), y = g, (() => {
    const R = typeof Symbol == "function" && Symbol.metadata ? Object.create(E[Symbol.metadata] ?? null) : void 0;
    T = [Ve], b = [Ve], _ = [Ot], I = [Li], V = [Li], Qa(g, null, T, { kind: "setter", name: "opacity", static: !1, private: !1, access: { has: (D) => "opacity" in D, set: (D, W) => {
      D.opacity = W;
    } }, metadata: R }, null, S), Qa(g, null, b, { kind: "getter", name: "opacity", static: !1, private: !1, access: { has: (D) => "opacity" in D, get: (D) => D.opacity }, metadata: R }, null, S), Qa(g, F = { get: ap(function() {
      return A(this, i);
    }, "#scene", "get"), set: ap(function(D) {
      ae(this, i, D);
    }, "#scene", "set") }, I, { kind: "accessor", name: "#scene", static: !1, private: !0, access: { has: (D) => Vr(e, D), get: (D) => A(D, e, t), set: (D, W) => {
      ae(D, e, W, r);
    } }, metadata: R }, G, j), Qa(null, null, _, { kind: "field", name: "debug", static: !1, private: !1, access: { has: (D) => "debug" in D, get: (D) => D.debug, set: (D, W) => {
      D.debug = W;
    } }, metadata: R }, w, U), Qa(null, null, V, { kind: "field", name: "version", static: !1, private: !1, access: { has: (D) => "version" in D, get: (D) => D.version, set: (D, W) => {
      D.version = W;
    } }, metadata: R }, P, B), Qa(null, d = { value: y }, v, { kind: "class", name: y.name, metadata: R }, null, f), O = y = d.value, R && Object.defineProperty(y, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: R });
  })(), J(g, "css", `
		:host {
			/*
			 * All items of the scene graph are hidden until they are mounted in
			 * a scene (this changes to display:block). This gets toggled
			 * between "none" and "block" by SharedAPI depending on if CSS
			 * rendering is enabled.
			 */
			display: none;

			/*
			Layout of a node's CSS rectangle is never affected by anything
			outside of it. We don't contain paint because CSS content can
			overflow if desired, or size because eventually we'll add natural
			sizing to let the node be sized by its content.
			*/
			contain: layout;

			/* TODO see how content-visibility affects CSS performance with nodes that are off-screen. */
			/* content-visibility: auto; implies contain:strict */

			box-sizing: border-box;

			/*
			 * Defaults to [0.5,0.5,0.5] (the Z axis doesn't apply for DOM
			 * elements, but does for 3D objects in WebGL that have any size
			 * along Z.)
			 */
			transform-origin: 50% 50% 0; /* default */

			transform-style: preserve-3d;

			/*
			 * Force anti-aliasing of 3D element edges using an invisible shadow.
			 * https://stackoverflow.com/questions/6492027
			 * TODO allow to be configured with an antialiased attribute or similar.
			 */
			/*box-shadow: 0 0 1px rgba(255, 255, 255, 0); currently is very very slow, https://crbug.com/1405629*/
		}
	`), Nr(y, f), g);
  return O = y;
})();
tm() && globalThis.addEventListener("error", (i) => {
  const e = i.error;
  e && /Illegal constructor/i.test(e.message) && console.error(`
				One of the reasons the following error can happen is if a Custom
				Element is called with 'new' before being defined. Did you set
				window.$lume.autoDefineElements to false and then forget to call
				'LUME.defineElements()' or to call '.defineElement()' on
				individual Lume classes?  For other reasons, see:
				https://www.google.com/search?q=chrome%20illegal%20constructor
			`);
});
let Uh;
try {
  Uh = $lume ?? {};
} catch {
  Uh = {};
}
const Vi = Uh.autoDefineElements ?? !0, AM = 800;
var Be = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, ft = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, rs = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const RM = "0.3.0-alpha.46", nm = () => ` LUME ✨ v${RM} 👉 https://github.com/lume/lume `;
queueMicrotask(() => console.info(nm()));
const np = sm;
let om = (() => {
  var i, e, t, r, a, s, n, o, u, l, c, h, p, m, g, v, d, f, y, E, S;
  let T = [Yt("lume-scene", Vi)], b, _ = [], w, U = np, I = [], G, j = [], F = [], V, P = [], B = [], O, R = [], D = [], W, re = [], ee = [], ie, Z, pe, Re = [], Pe = [], ue, Ne = [], Qe = [], ze, Xe = [], Tt = [], xt, Ut = [], pt = [], Gt, ht = [], $t = [], Mt, Ft = [], Vt = [], Wt, N = [], Q = [], De, gt = [], ve = [], Et, ke = [], He = [], C, x = [], X = [], oe, te = [], ye = [], _e, H = [], se = [], we, Ie = [], L = [], ce, le = [], fe = [], Te, Se = [], de = [], Ce, $e = [], Fe = [], be, et = [], ut = [], On, Ls = [], Ea = [], Ns, Is, Ds = [], Wi = [], Zr, Os, Us = [], Jr = [], Fs, ks = [], Er = [], Bs;
  return c = class extends U {
    constructor() {
      super(), ne(this, e), J(this, "isScene", (Be(this, I), !0)), J(this, "skipShadowObservation", this.isScene), J(this, "enableCss", Be(this, j, !0)), J(this, "webgl", (Be(this, F), Be(this, P, !1))), J(this, "swapLayers", (Be(this, B), Be(this, R, !1))), J(this, "shadowMode", (Be(this, D), Be(this, re, "basic"))), J(this, "vr", (Be(this, ee), Be(this, Re, !1))), J(this, "backgroundColor", (Be(this, Pe), Be(this, Ne, new We("white")))), J(this, "backgroundOpacity", (Be(this, Qe), Be(this, Xe, 0))), J(this, "background", (Be(this, Tt), Be(this, Ut, null))), J(this, "backgroundIntensity", (Be(this, pt), Be(this, ht, 1))), J(this, "backgroundBlur", (Be(this, $t), Be(this, Ft, 0))), J(this, "equirectangularBackground", (Be(this, Vt), Be(this, N, !1))), J(this, "environment", (Be(this, Q), Be(this, gt, null))), J(this, "fogMode", (Be(this, ve), Be(this, ke, "none"))), J(this, "fogNear", (Be(this, He), Be(this, x, 0))), J(this, "fogFar", (Be(this, X), Be(this, te, 1e3))), J(this, "fogColor", (Be(this, ye), Be(this, H, "gray"))), J(this, "fogDensity", (Be(this, se), Be(this, Ie, 25e-4))), J(this, "physicallyCorrectLights", (Be(this, L), Be(this, le, !1))), J(this, "cameraNear", (Be(this, fe), Be(this, Se, 0.1))), J(this, "cameraFar", (Be(this, de), Be(this, $e, 1e4))), J(this, "perspective", (Be(this, Fe), Be(this, et, AM))), ne(this, i, (Be(this, ut), Be(this, Ls, null))), ne(this, a, Be(this, Ea)), ne(this, s, null), ne(this, n, null), ne(this, o, Be(this, Ds, null)), J(this, "localClipping", (Be(this, Wi), Be(this, Us, !1))), J(this, "_glLayer", (Be(this, Jr), null)), J(this, "_cssLayer", null), J(this, "_miscLayer", null), J(this, "glRendererEffect", () => {
        this.webgl && (ae(this, s, nM.singleton()), A(this, s).initialize(this), tr(() => {
          A(this, s).uninitialize(this), ae(this, s, null);
        }), It(() => {
          A(this, s).localClippingEnabled = this.localClipping, this.needsUpdate();
        }), It(() => {
          A(this, s).setClearColor(this, this.backgroundColor, this.backgroundOpacity), this.needsUpdate();
        }), It(() => {
          A(this, s).setClearAlpha(this, this.backgroundOpacity), this.needsUpdate();
        }), It(() => {
          A(this, s).setShadowMapType(this, this.shadowMode), this.needsUpdate();
        }), It(() => {
          A(this, s).setPhysicallyCorrectLights(this, this.physicallyCorrectLights), this.needsUpdate();
        }), It(() => {
          if (A(this, s).enableVR(this, this.vr), this.vr) {
            Qt.setFrameRequester((z) => (A(this, s).requestFrame(this, z), 0));
            const he = A(this, s).createDefaultVRButton(this);
            he.classList.add("vrButton"), this._miscLayer.appendChild(he);
          } else this.xr;
          this.needsUpdate();
        }), It(() => {
          !this.webgl || !this.background || (A(this, s).enableBackground(this, this.equirectangularBackground, this.backgroundBlur, (he) => {
            this.three.background = he || null, this.needsUpdate();
          }), tr(() => {
            A(this, s).disableBackground(this), this.needsUpdate();
          }));
        }), It(() => {
          this.three.backgroundIntensity = this.backgroundIntensity, this.needsUpdate();
        }), It(() => {
          !this.webgl || !this.environment || (this.environment.match(/\.(jpg|jpeg|png)$/) ? (A(this, s).enableEnvironment(this, (he) => {
            this.three.environment = he, this.needsUpdate();
          }), tr(() => {
            A(this, s).disableEnvironment(this), this.needsUpdate();
          })) : console.warn(`<${this.tagName.toLowerCase()}> environment attribute ignored, the given image type is not currently supported.`));
        }), It(() => {
          const { x: he, y: z } = this.calculatedSize;
          A(this, s).updateResolution(this, he, z);
        }));
      }), J(this, "fogEffect", () => {
        if (this.fogMode === "none") this.three.fog = null;
        else if (this.fogMode === "linear") {
          const he = this.three.fog = new au("deeppink");
          he.near = this.fogNear, he.far = this.fogFar, he.color.set(this.fogColor);
        } else if (this.fogMode === "expo2") {
          const he = this.three.fog = new su(new We("deeppink").getHex());
          he.color.set(this.fogColor), he.density = this.fogDensity;
        }
        this.needsUpdate();
      }), J(this, "cameraNearFarEffect", () => {
        const { cameraNear: he, cameraFar: z } = this;
        A(this, e, t) instanceof ai && (A(this, e, t).near = he, A(this, e, t).far = z, this.needsUpdate());
      }), J(this, "cameraEffect", () => {
        this._updateCameraAspect(), this._updateCameraPerspective(), this._updateCameraProjection(), this.needsUpdate();
      }), J(this, "parentSizeEffect", () => {
        if (!this.webgl && !this.enableCss) return;
        const { x: he, y: z } = this.sizeMode;
        (he === "proportional" || he === "p" || z === "proportional" || z === "p") && (ge(this, e, y).call(this), tr(() => {
          ge(this, e, E).call(this);
        }));
      }), J(this, "cssRendererEffect", () => {
        this.enableCss && (ae(this, n, gu.singleton()), A(this, n).initialize(this), tr(() => {
          A(this, n).uninitialize(this), ae(this, n, null);
        }), It(() => {
          const { x: he, y: z } = this.calculatedSize;
          A(this, n).updateResolution(this, he, z);
        }));
      }), ne(this, p), ne(this, g, Be(this, ks, { x: 0, y: 0, z: 0 })), ne(this, f, (Be(this, Er), null)), J(this, "template", () => {
        const he = document.createElement("div");
        he.className = "container";
        const z = document.createElement("div");
        z.className = "CSS3DLayer", this._cssLayer = z, It(() => {
          z.style.zIndex = this.swapLayers ? "1" : "";
        });
        const xe = document.createElement("div");
        xe.className = "WebGLLayer", this._glLayer = xe;
        const Zt = document.createElement("div");
        Zt.className = "MiscellaneousLayer", this._miscLayer = Zt;
        const or = document.createElement("slot");
        return or.name = "misc", Zt.appendChild(or), he.append(z, xe, Zt), he;
      }), this.sizeMode.set("proportional", "proportional", "literal"), this.size.set(1, 1, 0), this._elementOperations.shouldRender = !0, this._createDefaultCamera(), this._calcSize(), this.needsUpdate();
    }
    get shadowmapType() {
      return this.shadowMode;
    }
    set shadowmapType(he) {
      this.shadowMode = he;
    }
    get threeCamera() {
      return A(this, a);
    }
    get camera() {
      return A(this, e, u);
    }
    get glRenderer() {
      return A(this, s)?.sceneStates.get(this)?.renderer;
    }
    get cssRenderer() {
      return A(this, n)?.sceneStates.get(this)?.renderer;
    }
    get scene() {
      return this;
    }
    drawScene() {
      A(this, s)?.drawScene(this), A(this, n)?.drawScene(this);
    }
    connectedCallback() {
      super.connectedCallback(), this.three.autoUpdate = !1, this.three.matrixWorldAutoUpdate = !1, this.createEffect(this.glRendererEffect), this.createEffect(this.fogEffect), this.createEffect(this.cameraNearFarEffect), this.createEffect(this.cameraEffect), this.createEffect(this.cssRendererEffect), this.createEffect(this.parentSizeEffect), queueMicrotask(() => this.shadowRoot.prepend(new Comment(nm())));
    }
    attributeChangedCallback(he, z, xe) {
      super.attributeChangedCallback(he, z, xe), he === "slot" && queueMicrotask(() => {
        throw new Error(`Assigning a <lume-scene> to a slot (slot="${xe}") is not currently supported and may not work as expected. Instead, wrap the <lume-scene> in another element like a <div>, then assign the wrapper to the slot.`);
      });
    }
    makeThreeObject3d() {
      return new Ph();
    }
    makeThreeCSSObject() {
      return new Ph();
    }
    traverseSceneGraph(he, z = !1) {
      if (!z) {
        for (const Zt of this.composedLumeChildren) Zt.traverseSceneGraph(he, z);
        return;
      }
      let xe = Promise.resolve();
      for (const Zt of this.composedLumeChildren) Zt.matches(":defined") ? xe = xe.then(() => Zt.traverseSceneGraph(he, z)) : xe = xe.then(() => customElements.whenDefined(Zt.tagName.toLowerCase())).then(() => Zt.traverseSceneGraph(he, z));
      return xe;
    }
    _createDefaultCamera() {
      Bt(() => {
        const he = this.calculatedSize;
        ae(this, e, ae(this, a, new ai(A(this, e, h), he.x / he.y || 1, 0.1, 1e4)), r), A(this, a).name = `${this.tagName}${this.id ? "#" + this.id : ""} DEFAULT CAMERA (webgl, ${A(this, a).type})`, this.perspective = this.perspective;
      });
    }
    _updateCameraPerspective() {
      const he = this.perspective;
      A(this, e, t) instanceof ai && (A(this, e, t).fov = A(this, e, h), A(this, e, t).position.z = he);
    }
    _updateCameraAspect() {
      A(this, e, t) instanceof ai && (A(this, e, t).aspect = this.calculatedSize.x / this.calculatedSize.y || 1);
    }
    _updateCameraProjection() {
      A(this, e, t) instanceof ai && A(this, e, t).updateProjectionMatrix();
    }
    _addCamera(he) {
      A(this, p) || ae(this, p, /* @__PURE__ */ new Set()), A(this, p).add(he), ge(this, e, m).call(this, he);
    }
    _removeCamera(he) {
      A(this, p) && (A(this, p).delete(he), A(this, p).size ? (A(this, p).forEach((z) => he = z), ge(this, e, m).call(this, he)) : (ae(this, p, void 0), ge(this, e, m).call(this)));
    }
    get parentSize() {
      return this.composedLumeParent?.calculatedSize ?? A(this, e, v);
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return Ns.get.call(this);
  }, r = function(he) {
    return Ns.set.call(this, he);
  }, a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), u = function() {
    return Zr.get.call(this);
  }, l = function(he) {
    return Zr.set.call(this, he);
  }, h = function() {
    return 180 * (2 * Math.atan(this.calculatedSize.y / 2 / this.perspective)) / Math.PI;
  }, p = /* @__PURE__ */ new WeakMap(), m = function(he) {
    he ? (ae(this, e, null, r), ae(this, a, he.three), ae(this, e, he, l), this._updateCameraAspect(), this._updateCameraProjection(), this.needsUpdate()) : (this._createDefaultCamera(), ae(this, e, null, l));
  }, g = /* @__PURE__ */ new WeakMap(), v = function() {
    return Bs.get.call(this);
  }, d = function(he) {
    return Bs.set.call(this, he);
  }, f = /* @__PURE__ */ new WeakMap(), y = function() {
    const he = this.composedParent;
    if (!he) throw new Error("A Scene can only be child of HTMLElement or ShadowRoot (f.e. not an SVGElement).");
    ae(this, f, new ResizeObserver((z) => {
      for (const xe of z) if (xe.contentBoxSize) {
        const Zt = xe.contentBoxSize[0] || xe.contentBoxSize, { inlineSize: or, blockSize: zs } = Zt;
        getComputedStyle(he).writingMode.includes("horizontal") ? ge(this, e, S).call(this, or, zs) : ge(this, e, S).call(this, zs, or);
      } else {
        const { width: Zt, height: or } = xe.contentRect;
        ge(this, e, S).call(this, Zt, or);
      }
    })), A(this, f).observe(he);
  }, E = function() {
    A(this, f)?.disconnect(), ae(this, f, null);
  }, S = function(he, z) {
    const xe = A(this, e, v);
    (xe.x != he || xe.y != z) && (xe.x = he, xe.y = z, ae(this, e, xe, d));
  }, w = c, (() => {
    const he = typeof Symbol == "function" && Symbol.metadata ? Object.create(U[Symbol.metadata] ?? null) : void 0;
    G = [Ot], V = [Ot], O = [Ot], W = [tt], ie = [tt, Kt], Z = [tt], pe = [Ot], ue = [tt], ze = [Ve], xt = [tt], Gt = [Ve], Mt = [Ve], Wt = [Ot], De = [tt], Et = [Ct], C = [Ve], oe = [Ve], _e = [Ct], we = [Ve], ce = [Ot], Te = [Ve], Ce = [Ve], be = [Ve], On = [Li], Is = [Li], Os = [Li], Fs = [Li], ft(c, null, ie, { kind: "getter", name: "shadowmapType", static: !1, private: !1, access: { has: (z) => "shadowmapType" in z, get: (z) => z.shadowmapType }, metadata: he }, null, I), ft(c, null, Z, { kind: "setter", name: "shadowmapType", static: !1, private: !1, access: { has: (z) => "shadowmapType" in z, set: (z, xe) => {
      z.shadowmapType = xe;
    } }, metadata: he }, null, I), ft(c, Ns = { get: rs(function() {
      return A(this, i);
    }, "#defaultThreeCamera", "get"), set: rs(function(z) {
      ae(this, i, z);
    }, "#defaultThreeCamera", "set") }, On, { kind: "accessor", name: "#defaultThreeCamera", static: !1, private: !0, access: { has: (z) => Vr(e, z), get: (z) => A(z, e, t), set: (z, xe) => {
      ae(z, e, xe, r);
    } }, metadata: he }, Ls, Ea), ft(c, Zr = { get: rs(function() {
      return A(this, o);
    }, "#camera", "get"), set: rs(function(z) {
      ae(this, o, z);
    }, "#camera", "set") }, Is, { kind: "accessor", name: "#camera", static: !1, private: !0, access: { has: (z) => Vr(e, z), get: (z) => A(z, e, u), set: (z, xe) => {
      ae(z, e, xe, l);
    } }, metadata: he }, Ds, Wi), ft(c, Bs = { get: rs(function() {
      return A(this, g);
    }, "#elementParentSize", "get"), set: rs(function(z) {
      ae(this, g, z);
    }, "#elementParentSize", "set") }, Fs, { kind: "accessor", name: "#elementParentSize", static: !1, private: !0, access: { has: (z) => Vr(e, z), get: (z) => A(z, e, v), set: (z, xe) => {
      ae(z, e, xe, d);
    } }, metadata: he }, ks, Er), ft(null, null, G, { kind: "field", name: "enableCss", static: !1, private: !1, access: { has: (z) => "enableCss" in z, get: (z) => z.enableCss, set: (z, xe) => {
      z.enableCss = xe;
    } }, metadata: he }, j, F), ft(null, null, V, { kind: "field", name: "webgl", static: !1, private: !1, access: { has: (z) => "webgl" in z, get: (z) => z.webgl, set: (z, xe) => {
      z.webgl = xe;
    } }, metadata: he }, P, B), ft(null, null, O, { kind: "field", name: "swapLayers", static: !1, private: !1, access: { has: (z) => "swapLayers" in z, get: (z) => z.swapLayers, set: (z, xe) => {
      z.swapLayers = xe;
    } }, metadata: he }, R, D), ft(null, null, W, { kind: "field", name: "shadowMode", static: !1, private: !1, access: { has: (z) => "shadowMode" in z, get: (z) => z.shadowMode, set: (z, xe) => {
      z.shadowMode = xe;
    } }, metadata: he }, re, ee), ft(null, null, pe, { kind: "field", name: "vr", static: !1, private: !1, access: { has: (z) => "vr" in z, get: (z) => z.vr, set: (z, xe) => {
      z.vr = xe;
    } }, metadata: he }, Re, Pe), ft(null, null, ue, { kind: "field", name: "backgroundColor", static: !1, private: !1, access: { has: (z) => "backgroundColor" in z, get: (z) => z.backgroundColor, set: (z, xe) => {
      z.backgroundColor = xe;
    } }, metadata: he }, Ne, Qe), ft(null, null, ze, { kind: "field", name: "backgroundOpacity", static: !1, private: !1, access: { has: (z) => "backgroundOpacity" in z, get: (z) => z.backgroundOpacity, set: (z, xe) => {
      z.backgroundOpacity = xe;
    } }, metadata: he }, Xe, Tt), ft(null, null, xt, { kind: "field", name: "background", static: !1, private: !1, access: { has: (z) => "background" in z, get: (z) => z.background, set: (z, xe) => {
      z.background = xe;
    } }, metadata: he }, Ut, pt), ft(null, null, Gt, { kind: "field", name: "backgroundIntensity", static: !1, private: !1, access: { has: (z) => "backgroundIntensity" in z, get: (z) => z.backgroundIntensity, set: (z, xe) => {
      z.backgroundIntensity = xe;
    } }, metadata: he }, ht, $t), ft(null, null, Mt, { kind: "field", name: "backgroundBlur", static: !1, private: !1, access: { has: (z) => "backgroundBlur" in z, get: (z) => z.backgroundBlur, set: (z, xe) => {
      z.backgroundBlur = xe;
    } }, metadata: he }, Ft, Vt), ft(null, null, Wt, { kind: "field", name: "equirectangularBackground", static: !1, private: !1, access: { has: (z) => "equirectangularBackground" in z, get: (z) => z.equirectangularBackground, set: (z, xe) => {
      z.equirectangularBackground = xe;
    } }, metadata: he }, N, Q), ft(null, null, De, { kind: "field", name: "environment", static: !1, private: !1, access: { has: (z) => "environment" in z, get: (z) => z.environment, set: (z, xe) => {
      z.environment = xe;
    } }, metadata: he }, gt, ve), ft(null, null, Et, { kind: "field", name: "fogMode", static: !1, private: !1, access: { has: (z) => "fogMode" in z, get: (z) => z.fogMode, set: (z, xe) => {
      z.fogMode = xe;
    } }, metadata: he }, ke, He), ft(null, null, C, { kind: "field", name: "fogNear", static: !1, private: !1, access: { has: (z) => "fogNear" in z, get: (z) => z.fogNear, set: (z, xe) => {
      z.fogNear = xe;
    } }, metadata: he }, x, X), ft(null, null, oe, { kind: "field", name: "fogFar", static: !1, private: !1, access: { has: (z) => "fogFar" in z, get: (z) => z.fogFar, set: (z, xe) => {
      z.fogFar = xe;
    } }, metadata: he }, te, ye), ft(null, null, _e, { kind: "field", name: "fogColor", static: !1, private: !1, access: { has: (z) => "fogColor" in z, get: (z) => z.fogColor, set: (z, xe) => {
      z.fogColor = xe;
    } }, metadata: he }, H, se), ft(null, null, we, { kind: "field", name: "fogDensity", static: !1, private: !1, access: { has: (z) => "fogDensity" in z, get: (z) => z.fogDensity, set: (z, xe) => {
      z.fogDensity = xe;
    } }, metadata: he }, Ie, L), ft(null, null, ce, { kind: "field", name: "physicallyCorrectLights", static: !1, private: !1, access: { has: (z) => "physicallyCorrectLights" in z, get: (z) => z.physicallyCorrectLights, set: (z, xe) => {
      z.physicallyCorrectLights = xe;
    } }, metadata: he }, le, fe), ft(null, null, Te, { kind: "field", name: "cameraNear", static: !1, private: !1, access: { has: (z) => "cameraNear" in z, get: (z) => z.cameraNear, set: (z, xe) => {
      z.cameraNear = xe;
    } }, metadata: he }, Se, de), ft(null, null, Ce, { kind: "field", name: "cameraFar", static: !1, private: !1, access: { has: (z) => "cameraFar" in z, get: (z) => z.cameraFar, set: (z, xe) => {
      z.cameraFar = xe;
    } }, metadata: he }, $e, Fe), ft(null, null, be, { kind: "field", name: "perspective", static: !1, private: !1, access: { has: (z) => "perspective" in z, get: (z) => z.perspective, set: (z, xe) => {
      z.perspective = xe;
    } }, metadata: he }, et, ut), ft(null, null, Os, { kind: "field", name: "localClipping", static: !1, private: !1, access: { has: (z) => "localClipping" in z, get: (z) => z.localClipping, set: (z, xe) => {
      z.localClipping = xe;
    } }, metadata: he }, Us, Jr), ft(null, b = { value: w }, T, { kind: "class", name: w.name, metadata: he }, null, _), w = b.value, he && Object.defineProperty(w, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: he });
  })(), J(c, "observedAttributes", [...np.observedAttributes || [], "slot"]), J(c, "css", `
		${Reflect.get(U, "css", w)}

		:host {
			/*
			 * A Scene is strict: it does not leak content, its rendering is not
			 * affected by external layout, and its size is not affected by its
			 * content. It is an absolutely contained drawing area.
			 */
			contain: size layout paint; /*fallback, TODO remove once Safari is caught up*/
			contain: strict; /*override*/
			overflow: hidden;

			/* Prevent default browser behaviors like drag-and-drop to avoid pointercancel interfering with interaction features. */
			touch-action: none;
		}

		/* The purpose of this is to contain the position:absolute layers so they don't break out of the Scene layout. */
		.container {
			position: relative
		}

		.container,
		.CSS3DLayer,
		.MiscellaneousLayer,
		.WebGLLayer,
		.WebGLLayer > canvas  {
			margin: 0; padding: 0;
			width: 100%; height: 100%;
			display: block;
		}

		.CSS3DLayer,
		.MiscellaneousLayer,
		.WebGLLayer {
			/* make sure all layers are stacked on top of each other */
			position: absolute; top: 0; left: 0;
		}

		.CSS3DLayer {
			transform-style: preserve-3d;
		}

		.container {
			pointer-events: none;
		}

		.MiscellaneousLayer > * {
			/* Allow children of the Misc layer to have pointer events.	Needed for the WebXR button, for example */
			pointer-events: auto;
		}

		/*
		 * This trick is needed in Firefox to remove pointer events from the
		 * transparent cameraElement from interfering with pointer events on the
		 * scene objects. We do not wish to interact with this element anyway, as
		 * it serves only for positioning the view.
		 */
		.cameraElement > * {
			pointer-events: auto;
		}

		.vrButton {
			color: black;
			border-color: black;
		}
	`), Be(w, _), w;
})();
om.prototype.isScene = !0;
var op = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, yc = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let Ta = (() => {
  var i;
  let e = [Yt("lume-element3d", Vi)], t, r = [], a, s = sm, n, o = [], u = [];
  return i = class extends s {
    constructor() {
      super(), J(this, "hasShadow", !1), J(this, "isElement3D", !0), J(this, "visible", yc(this, o, !0)), yc(this, u), this.composedLumeParent && (this._calcSize(), queueMicrotask(() => this.needsUpdate()));
    }
    get parentSize() {
      const l = this.composedLumeParent;
      return this.scene && this.scene === this.parentElement ? this.scene.calculatedSize : l?.calculatedSize ?? { x: 0, y: 0, z: 0 };
    }
    traverseSceneGraph(l, c = !1) {
      if (l(this), !c) {
        for (const p of this.composedLumeChildren) p.traverseSceneGraph(l, c);
        return;
      }
      let h = Promise.resolve();
      for (const p of this.composedLumeChildren) p.matches(":defined") ? h = h.then(() => p.traverseSceneGraph(l, c)) : h = h.then(() => customElements.whenDefined(p.tagName.toLowerCase())).then(() => p.traverseSceneGraph(l, c));
      return h;
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        this._elementOperations.shouldRender = this.visible, this.three.visible = this.visible, this.needsUpdate();
      });
    }
  }, a = i, (() => {
    const l = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ot], op(null, null, n, { kind: "field", name: "visible", static: !1, private: !1, access: { has: (c) => "visible" in c, get: (c) => c.visible, set: (c, h) => {
      c.visible = h;
    } }, metadata: l }, o, u), op(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: l }, null, r), a = t.value, l && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: l });
  })(), J(i, "css", `
		${Reflect.get(s, "css", a)}

		:host {
			position: absolute;
			top: 0;
			left: 0;
		}
	`), yc(a, r), a;
})();
Ta.prototype.isElement3D = !0;
var Sc = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, Js = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let lm = (() => {
  var i;
  let e = [Yt({ autoDefine: !1 })], t, r = [], a, s = Ta, n, o = [], u = [], l, c = [], h = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "color", Js(this, o, "white")), J(this, "intensity", (Js(this, u), Js(this, c, 1))), Js(this, h);
    }
    makeThreeObject3d() {
      return new pu();
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        typeof this.color == "object" && (this.three.color = this.color), this.three.color = new We(this.color), this.needsUpdate();
      }), this.createEffect(() => {
        this.three.intensity = this.intensity, this.needsUpdate();
      });
    }
  }, a = i, (() => {
    const p = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [tt], l = [Ve], Sc(null, null, n, { kind: "field", name: "color", static: !1, private: !1, access: { has: (m) => "color" in m, get: (m) => m.color, set: (m, g) => {
      m.color = g;
    } }, metadata: p }, o, u), Sc(null, null, l, { kind: "field", name: "intensity", static: !1, private: !1, access: { has: (m) => "intensity" in m, get: (m) => m.intensity, set: (m, g) => {
      m.intensity = g;
    } }, metadata: p }, c, h), Sc(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: p }, null, r), a = t.value, p && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: p }), Js(a, r);
  })(), a;
})();
var lp = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, xc = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let CM = (() => {
  var i;
  let e = [Yt("lume-ambient-light", Vi)], t, r = [], a, s = lm, n, o = [], u = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "intensity", xc(this, o, 1)), xc(this, u);
    }
    makeThreeObject3d() {
      return new Kx();
    }
  }, a = i, (() => {
    const l = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ve], lp(null, null, n, { kind: "field", name: "intensity", static: !1, private: !1, access: { has: (c) => "intensity" in c, get: (c) => c.intensity, set: (c, h) => {
      c.intensity = h;
    } }, metadata: l }, o, u), lp(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: l }, null, r), a = t.value, l && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: l }), xc(a, r);
  })(), a;
})();
var fr = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, Jt = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let PM = (() => {
  var i;
  let e = [Yt({ autoDefine: !1 })], t, r = [], a, s = lm, n, o = [], u = [], l, c = [], h = [], p, m = [], g = [], v, d = [], f = [], y, E = [], S = [], T, b = [], _ = [], w, U = [], I = [], G, j = [], F = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "castShadow", Jt(this, o, !0)), J(this, "shadowMapWidth", (Jt(this, u), Jt(this, c, 512))), J(this, "shadowMapHeight", (Jt(this, h), Jt(this, m, 512))), J(this, "shadowRadius", (Jt(this, g), Jt(this, d, 3))), J(this, "shadowBias", (Jt(this, f), Jt(this, E, 0))), J(this, "shadowNormalBias", (Jt(this, S), Jt(this, b, 0))), J(this, "shadowCameraNear", (Jt(this, _), Jt(this, U, 1))), J(this, "shadowCameraFar", (Jt(this, I), Jt(this, j, 2e3))), Jt(this, F);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        const V = this.three;
        V.castShadow = this.castShadow;
        const P = this.three.shadow;
        P.mapSize.width = this.shadowMapWidth, P.mapSize.height = this.shadowMapHeight, P.radius = this.shadowRadius, P.bias = this.shadowBias, P.normalBias = this.shadowNormalBias;
        const B = P.camera;
        B.near = this.shadowCameraNear, B.far = this.shadowCameraFar, P.needsUpdate = !0, this.needsUpdate();
      });
    }
  }, a = i, (() => {
    const V = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ot], l = [Ve], p = [Ve], v = [Ve], y = [Ve], T = [Ve], w = [Ve], G = [Ve], fr(null, null, n, { kind: "field", name: "castShadow", static: !1, private: !1, access: { has: (P) => "castShadow" in P, get: (P) => P.castShadow, set: (P, B) => {
      P.castShadow = B;
    } }, metadata: V }, o, u), fr(null, null, l, { kind: "field", name: "shadowMapWidth", static: !1, private: !1, access: { has: (P) => "shadowMapWidth" in P, get: (P) => P.shadowMapWidth, set: (P, B) => {
      P.shadowMapWidth = B;
    } }, metadata: V }, c, h), fr(null, null, p, { kind: "field", name: "shadowMapHeight", static: !1, private: !1, access: { has: (P) => "shadowMapHeight" in P, get: (P) => P.shadowMapHeight, set: (P, B) => {
      P.shadowMapHeight = B;
    } }, metadata: V }, m, g), fr(null, null, v, { kind: "field", name: "shadowRadius", static: !1, private: !1, access: { has: (P) => "shadowRadius" in P, get: (P) => P.shadowRadius, set: (P, B) => {
      P.shadowRadius = B;
    } }, metadata: V }, d, f), fr(null, null, y, { kind: "field", name: "shadowBias", static: !1, private: !1, access: { has: (P) => "shadowBias" in P, get: (P) => P.shadowBias, set: (P, B) => {
      P.shadowBias = B;
    } }, metadata: V }, E, S), fr(null, null, T, { kind: "field", name: "shadowNormalBias", static: !1, private: !1, access: { has: (P) => "shadowNormalBias" in P, get: (P) => P.shadowNormalBias, set: (P, B) => {
      P.shadowNormalBias = B;
    } }, metadata: V }, b, _), fr(null, null, w, { kind: "field", name: "shadowCameraNear", static: !1, private: !1, access: { has: (P) => "shadowCameraNear" in P, get: (P) => P.shadowCameraNear, set: (P, B) => {
      P.shadowCameraNear = B;
    } }, metadata: V }, U, I), fr(null, null, G, { kind: "field", name: "shadowCameraFar", static: !1, private: !1, access: { has: (P) => "shadowCameraFar" in P, get: (P) => P.shadowCameraFar, set: (P, B) => {
      P.shadowCameraFar = B;
    } }, metadata: V }, j, F), fr(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: V }, null, r), a = t.value, V && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: V }), Jt(a, r);
  })(), a;
})();
var $i = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, oa = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
};
let LM = (() => {
  var i;
  let e = [Yt("lume-point-light", Vi)], t, r = [], a, s = PM, n = [], o, u = [], l = [], c, h = [], p = [], m, g = [], v = [], d, f = [], y = [], E, S;
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "intensity", ($i(this, n), $i(this, u, 1))), J(this, "shadowCameraFov", ($i(this, l), $i(this, h, 90))), J(this, "distance", ($i(this, p), $i(this, g, 0))), J(this, "decay", ($i(this, v), $i(this, f, 1))), $i(this, y);
    }
    get power() {
      return this.intensity * 4 * Math.PI;
    }
    set power(T) {
      this.intensity = T / (4 * Math.PI);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        const T = this.three;
        T.distance = this.distance, T.decay = this.decay, this.needsUpdate();
      }), this.createEffect(() => {
        if (!this.debug || !this.scene) return;
        const T = new Qx(this.three, this.calculatedSize.x || 100);
        this.scene.three.add(T);
        const b = Qt.addRenderTask(() => T.update());
        tr(() => {
          T.dispose(), this.scene.three.remove(T), Qt.removeRenderTask(b);
        });
      });
    }
    makeThreeObject3d() {
      return new Jx();
    }
  }, a = i, (() => {
    const T = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    o = [Ve], c = [Ve], m = [Ve], d = [Ve], E = [Ve], S = [Ve], oa(i, null, E, { kind: "getter", name: "power", static: !1, private: !1, access: { has: (b) => "power" in b, get: (b) => b.power }, metadata: T }, null, n), oa(i, null, S, { kind: "setter", name: "power", static: !1, private: !1, access: { has: (b) => "power" in b, set: (b, _) => {
      b.power = _;
    } }, metadata: T }, null, n), oa(null, null, o, { kind: "field", name: "intensity", static: !1, private: !1, access: { has: (b) => "intensity" in b, get: (b) => b.intensity, set: (b, _) => {
      b.intensity = _;
    } }, metadata: T }, u, l), oa(null, null, c, { kind: "field", name: "shadowCameraFov", static: !1, private: !1, access: { has: (b) => "shadowCameraFov" in b, get: (b) => b.shadowCameraFov, set: (b, _) => {
      b.shadowCameraFov = _;
    } }, metadata: T }, h, p), oa(null, null, m, { kind: "field", name: "distance", static: !1, private: !1, access: { has: (b) => "distance" in b, get: (b) => b.distance, set: (b, _) => {
      b.distance = _;
    } }, metadata: T }, g, v), oa(null, null, d, { kind: "field", name: "decay", static: !1, private: !1, access: { has: (b) => "decay" in b, get: (b) => b.decay, set: (b, _) => {
      b.decay = _;
    } }, metadata: T }, f, y), oa(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: T }, null, r), a = t.value, T && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: T }), $i(a, r);
  })(), a;
})();
var Mc = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, Ks = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let Dn = (() => {
  var i;
  let e = [Yt("lume-mesh", Vi)], t, r = [], a, s = Ta, n, o = [], u = [], l, c = [], h = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "castShadow", Ks(this, o, !0)), J(this, "receiveShadow", (Ks(this, u), Ks(this, c, !0))), Ks(this, h);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        this.three.castShadow = this.castShadow, this.needsUpdate();
      }), this.createEffect(() => {
        this.three.receiveShadow = this.receiveShadow, this.three.material.needsUpdate = !0, this.needsUpdate();
      });
    }
    makeThreeObject3d() {
      return new Ii();
    }
  }, a = i, (() => {
    const p = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ot], l = [Ot], Mc(null, null, n, { kind: "field", name: "castShadow", static: !1, private: !1, access: { has: (m) => "castShadow" in m, get: (m) => m.castShadow, set: (m, g) => {
      m.castShadow = g;
    } }, metadata: p }, o, u), Mc(null, null, l, { kind: "field", name: "receiveShadow", static: !1, private: !1, access: { has: (m) => "receiveShadow" in m, get: (m) => m.receiveShadow, set: (m, g) => {
      m.receiveShadow = g;
    } }, metadata: p }, c, h), Mc(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: p }, null, r), a = t.value, p && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: p }), Ks(a, r);
  })(), a;
})();
var NM = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, IM = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let DM = (() => {
  var i;
  let e = [Yt("lume-box", Vi)], t, r = [], a, s = Dn;
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "initialBehaviors", { geometry: "box", material: "physical" });
    }
  }, a = i, (() => {
    const n = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    NM(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: n }, null, r), a = t.value, n && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: n }), IM(a, r);
  })(), a;
})();
var OM = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, UM = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let FM = (() => {
  var i;
  let e = [Yt("lume-sphere", Vi)], t, r = [], a, s = Dn;
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "initialBehaviors", { geometry: "sphere", material: "physical" });
    }
  }, a = i, (() => {
    const n = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    OM(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: n }, null, r), a = t.value, n && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: n }), UM(a, r);
  })(), a;
})();
var kM = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, BM = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let zM = (() => {
  var i;
  let e = [Yt("lume-torus", Vi)], t, r = [], a, s = Dn;
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "initialBehaviors", { geometry: "torus", material: "physical" });
    }
  }, a = i, (() => {
    const n = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    kM(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: n }, null, r), a = t.value, n && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: n }), BM(a, r);
  })(), a;
})();
const Fh = Symbol("store-raw"), gs = Symbol("store-node"), vr = Symbol("store-has"), cm = Symbol("store-self");
function Ts(i) {
  let e;
  return i != null && typeof i == "object" && (i[wi] || !(e = Object.getPrototypeOf(i)) || e === Object.prototype || Array.isArray(i));
}
function Es(i, e = /* @__PURE__ */ new Set()) {
  let t, r, a, s;
  if (t = i != null && i[Fh]) return t;
  if (!Ts(i) || e.has(i)) return i;
  if (Array.isArray(i)) {
    Object.isFrozen(i) ? i = i.slice(0) : e.add(i);
    for (let n = 0, o = i.length; n < o; n++) a = i[n], (r = Es(a, e)) !== a && (i[n] = r);
  } else {
    Object.isFrozen(i) ? i = Object.assign({}, i) : e.add(i);
    const n = Object.keys(i), o = Object.getOwnPropertyDescriptors(i);
    for (let u = 0, l = n.length; u < l; u++) s = n[u], !o[s].get && (a = i[s], (r = Es(a, e)) !== a && (i[s] = r));
  }
  return i;
}
function cl(i, e) {
  let t = i[e];
  return t || Object.defineProperty(i, e, { value: t = /* @__PURE__ */ Object.create(null) }), t;
}
function Rn(i, e, t) {
  if (i[e]) return i[e];
  const [r, a] = Pn(t, { equals: !1, internal: !0 });
  return r.$ = a, i[e] = r;
}
function hm(i) {
  yn() && Rn(cl(i, gs), cm)();
}
function HM(i) {
  return hm(i), Reflect.ownKeys(i);
}
function Ki(i, e, t, r = !1) {
  if (e === "__proto__" || !r && i[e] === t) return;
  const a = i[e], s = i.length;
  t === void 0 ? (delete i[e], i[vr] && i[vr][e] && a !== void 0 && i[vr][e].$()) : (i[e] = t, i[vr] && i[vr][e] && a === void 0 && i[vr][e].$());
  let n = cl(i, gs), o;
  if ((o = Rn(n, e, a)) && o.$(() => t), Array.isArray(i) && i.length !== s) {
    for (let u = i.length; u < s; u++) (o = n[u]) && o.$();
    (o = Rn(n, "length", s)) && o.$(i.length);
  }
  (o = n[cm]) && o.$();
}
function GM(i, e) {
  const t = Reflect.getOwnPropertyDescriptor(i, e);
  return !t || t.get || t.set || !t.configurable || e === wi || e === gs || (delete t.value, delete t.writable, t.get = () => i[wi][e], t.set = (r) => i[wi][e] = r), t;
}
const VM = { get(i, e, t) {
  if (e === Fh) return i;
  if (e === wi) return t;
  if (e === pa) return hm(i), t;
  const r = cl(i, gs), a = r[e];
  let s = a ? a() : i[e];
  if (e === gs || e === vr || e === "__proto__") return s;
  if (!a) {
    const n = Object.getOwnPropertyDescriptor(i, e), o = typeof s == "function";
    if (yn() && (!o || Object.prototype.hasOwnProperty.call(i, e)) && !(n && n.get)) s = Rn(r, e, s)();
    else if (s != null && o && s === Array.prototype[e]) return (...u) => ga(() => Array.prototype[e].apply(t, u));
  }
  return Ts(s) ? um(s) : s;
}, has(i, e) {
  return e === Fh || e === wi || e === pa || e === gs || e === vr || e === "__proto__" ? !0 : (yn() && Rn(cl(i, vr), e)(), e in i);
}, set(i, e, t) {
  return ga(() => Ki(i, e, Es(t))), !0;
}, deleteProperty(i, e) {
  return ga(() => Ki(i, e, void 0, !0)), !0;
}, ownKeys: HM, getOwnPropertyDescriptor: GM };
function um(i) {
  let e = i[wi];
  if (!e) {
    Object.defineProperty(i, wi, { value: e = new Proxy(i, VM) });
    const t = Object.keys(i), r = Object.getOwnPropertyDescriptors(i), a = Object.getPrototypeOf(i), s = a !== null && i !== null && typeof i == "object" && !Array.isArray(i) && a !== Object.prototype;
    if (s) {
      let n = a;
      for (; n != null; ) {
        const o = Object.getOwnPropertyDescriptors(n);
        for (const u of Object.keys(o)) t.push(u), Object.prototype.hasOwnProperty.call(r, u) || (r[u] = o[u]);
        n = Object.getPrototypeOf(n);
      }
    }
    for (let n = 0, o = t.length; n < o; n++) {
      const u = t[n];
      if (!(s && u === "constructor")) {
        if (r[u].get) {
          const l = r[u].get.bind(e);
          Object.defineProperty(i, u, { get: l, configurable: !0 });
        }
        if (r[u].set) {
          const l = r[u].set;
          Object.defineProperty(i, u, { set: (c) => ga(() => l.call(e, c)), configurable: !0 });
        }
      }
    }
  }
  return e;
}
function WM(i, e) {
  const t = Es(i || {});
  return um(t);
}
function jM(i, e) {
  ga(() => e(Es(i)));
}
const kh = Symbol("store-root");
function cp(i) {
  return i === "__proto__" || i === "constructor" || i === "prototype";
}
function cs(i, e, t, r, a) {
  if (cp(t)) return;
  const s = e[t];
  if (i === s) return;
  const n = Array.isArray(i);
  if (t !== kh && (!Ts(i) || !Ts(s) || n !== Array.isArray(s) || a && i[a] !== s[a])) {
    Ki(e, t, i);
    return;
  }
  if (n) {
    if (i.length && s.length && (!r || a && i[0] && i[0][a] != null)) {
      let l, c, h, p, m, g, v, d;
      for (h = 0, p = Math.min(s.length, i.length); h < p && (s[h] === i[h] || a && s[h] && i[h] && s[h][a] && s[h][a] === i[h][a]); h++) cs(i[h], s, h, r, a);
      const f = new Array(i.length), y = /* @__PURE__ */ new Map();
      for (p = s.length - 1, m = i.length - 1; p >= h && m >= h && (s[p] === i[m] || a && s[p] && i[m] && s[p][a] && s[p][a] === i[m][a]); p--, m--) f[m] = s[p];
      if (h > m || h > p) {
        for (c = h; c <= m; c++) Ki(s, c, i[c]);
        for (; c < i.length; c++) Ki(s, c, f[c]), cs(i[c], s, c, r, a);
        s.length !== i.length && Ki(s, "length", i.length);
        return;
      }
      for (v = new Array(m + 1), c = m; c >= h; c--) g = i[c], d = a && g ? g[a] : g, l = y.get(d), v[c] = l === void 0 ? -1 : l, y.set(d, c);
      for (l = h; l <= p; l++) g = s[l], d = a && g ? g[a] : g, c = y.get(d), c !== void 0 && c !== -1 && (f[c] = s[l], c = v[c], y.set(d, c));
      for (c = h; c < i.length; c++) c in f ? (Ki(s, c, f[c]), cs(i[c], s, c, r, a)) : Ki(s, c, i[c]);
    } else for (let l = 0, c = i.length; l < c; l++) cs(i[l], s, l, r, a);
    s.length !== i.length && Ki(s, "length", i.length);
    return;
  }
  const o = Object.keys(i);
  for (let l = 0, c = o.length; l < c; l++) cp(o[l]) || cs(i[o[l]], s, o[l], r, a);
  const u = Object.keys(s);
  for (let l = 0, c = u.length; l < c; l++) i[u[l]] === void 0 && Ki(s, u[l], void 0);
}
function XM(i, e = {}) {
  const { merge: t, key: r = "id" } = e, a = Es(i);
  return (s) => {
    if (!Ts(s) || !Ts(a)) return a;
    const n = cs(a, { [kh]: s }, kh, t, r);
    return n === void 0 ? s : n;
  };
}
class qM extends Map {
  constructor() {
    super(...arguments), ne(this, Ci, WM({}));
  }
  find(e) {
    let t;
    for (const [r, a] of this) if (e(r, a)) {
      t = a;
      break;
    }
    return t;
  }
  get(e) {
    return A(this, Ci)[e], super.get(e);
  }
  set(e, t) {
    return queueMicrotask(() => {
      A(this, Ci)[e] = t;
    }), super.set(e, t), this;
  }
  delete(e) {
    return queueMicrotask(() => {
      delete A(this, Ci)[e];
    }), super.delete(e);
  }
  clear() {
    queueMicrotask(() => {
      jM(A(this, Ci), XM({}));
    }), super.clear();
  }
  has(e) {
    return A(this, Ci)[e], super.has(e);
  }
  entries() {
    return A(this, Ci)[pa], super.entries();
  }
  [Symbol.iterator]() {
    return A(this, Ci)[pa], super[Symbol.iterator]();
  }
  forEach(e, t) {
    A(this, Ci)[pa], super.forEach(e, t);
  }
  keys() {
    return A(this, Ci)[pa], super.keys();
  }
  get size() {
    return A(this, Ci)[pa], super.size;
  }
  set size(e) {
    super.size = e;
  }
}
Ci = /* @__PURE__ */ new WeakMap();
class YM {
  constructor() {
    ne(this, ns, /* @__PURE__ */ new Map()), ne(this, Ir, /* @__PURE__ */ new Map());
  }
  define(e, t) {
    if (!A(this, ns).has(e)) A(this, ns).set(e, t), A(this, Ir).has(e) && (A(this, Ir).get(e).resolve(), A(this, Ir).delete(e));
    else throw new Error(`Behavior ${e} is already defined.`);
  }
  get(e) {
    return A(this, ns).get(e);
  }
  has(e) {
    return A(this, ns).has(e);
  }
  whenDefined(e) {
    if (A(this, Ir).has(e)) return A(this, Ir).get(e).promise;
    if (this.has(e)) return Promise.resolve();
    let t;
    const r = new Promise((a) => t = a);
    return A(this, Ir).set(e, { promise: r, resolve: t }), r;
  }
}
ns = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ new WeakMap(), globalThis.window?.document && (globalThis.elementBehaviors = new YM());
const fn = Array.prototype.forEach;
class dm {
  constructor(e) {
    if (ne(this, xi), J(this, "ownerDocument"), ne(this, ds, /* @__PURE__ */ new Map()), ne(this, ma, /* @__PURE__ */ new WeakMap()), ne(this, Ro, new MutationObserver((t) => {
      fn.call(t, (r) => {
        r.type === "attributes" ? ge(this, xi, Go).call(this, r.attributeName) && ge(this, xi, Vo).call(this, r.attributeName, r.target, r.oldValue) : (fn.call(r.removedNodes, A(this, Dc)), fn.call(r.addedNodes, A(this, Ic)));
      });
    })), ne(this, Ic, (t) => {
      t.nodeType === 1 && (fn.call(t.attributes, (r) => {
        ge(this, xi, Go).call(this, r.name) && ge(this, xi, Vo).call(this, r.name, t, null);
      }), A(this, ds).forEach((r, a) => ge(this, xi, Nc).call(this, a, t)));
    }), ne(this, Dc, (t) => {
      const r = A(this, ma).get(t);
      r && (r.forEach((a) => a.disconnectedCallback?.(), this), A(this, ma).delete(t));
    }), this.ownerDocument = e, !e) throw new Error("Must be given a document");
  }
  define(e, t) {
    A(this, ds).set(e, t), ge(this, xi, Nc).call(this, e), ge(this, xi, Ip).call(this);
  }
  get(e, t) {
    const r = A(this, ma).get(e);
    if (r) return r.get(t);
  }
}
if (ds = /* @__PURE__ */ new WeakMap(), ma = /* @__PURE__ */ new WeakMap(), Ro = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakSet(), Go = function(i) {
  return A(this, ds).get(i);
}, Ru = function() {
  A(this, Ro).observe(this.ownerDocument, { childList: !0, subtree: !0, attributes: !0, attributeOldValue: !0, attributeFilter: Array.from(A(this, ds).keys()) });
}, Cu = function() {
  A(this, Ro).disconnect();
}, Ip = function() {
  ge(this, xi, Cu).call(this), ge(this, xi, Ru).call(this);
}, Nc = function(i, e = this.ownerDocument) {
  const t = e.querySelectorAll("[" + i + "]");
  fn.call(t, (r) => ge(this, xi, Vo).call(this, i, r, null));
}, Ic = /* @__PURE__ */ new WeakMap(), Dc = /* @__PURE__ */ new WeakMap(), Vo = function(i, e, t) {
  let r = A(this, ma).get(e);
  r || A(this, ma).set(e, r = /* @__PURE__ */ new Map());
  let a = r.get(i);
  const s = e.getAttribute(i);
  if (!a) {
    const n = ge(this, xi, Go).call(this, i);
    if (a = new n(), r.set(i, a), a.ownerElement = e, a.name = i, s == null) throw new Error("Not possible!");
    a.value = s, a.connectedCallback?.();
    return;
  }
  if (s == null) a.disconnectedCallback?.(), r.delete(i);
  else if (s !== a.value) {
    if (a.value = s, t == null) throw new Error("Not possible!");
    a.changedCallback?.(t, s);
  }
}, globalThis.window?.document) {
  const i = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function(e) {
    const t = i.call(this, e);
    return t.customAttributes || (t.customAttributes = new dm(t)), t;
  };
}
globalThis.window?.document && (globalThis.customAttributes = new dm(document));
function $M() {
  const i = /* @__PURE__ */ new WeakMap();
  return (e) => {
    let t = i.get(e);
    return t || i.set(e, t = {}), t;
  };
}
const _o = $M();
class pm extends Error {
}
class ZM extends Promise {
  constructor(e, t) {
    var r = (...n) => (super(...n), J(this, "canceled"), this);
    const a = t ? t.rejectOnCancel : !1;
    let s;
    if (e instanceof Promise) {
      const n = e;
      r((o, u) => {
        s = u, n.then((l) => {
          this.canceled || o(l);
        }).catch((l) => {
          this.canceled || u(l);
        });
      });
    } else r((n, o) => {
      s = o, e((u) => {
        this.canceled || n(u);
      }, (u) => {
        this.canceled || o(u);
      });
    });
    this.canceled = !1, _o(this).originalReject = s, _o(this).rejectOnCancel = a;
  }
  cancel() {
    this.canceled = !0, _o(this).rejectOnCancel && _o(this).originalReject(new pm("canceled"));
  }
}
class hp {
  constructor() {
    J(this, "observers", /* @__PURE__ */ new Map()), J(this, "elementDefinedPromises", /* @__PURE__ */ new Map()), J(this, "isConnected", !1), ne(this, ln, !1);
  }
  get behaviors() {
    return this.ownerElement.behaviors;
  }
  connectedCallback() {
    this.isConnected = !0, this.changedCallback("", this.value);
  }
  disconnectedCallback() {
    this.isConnected = !1, ae(this, ln, !0), this.changedCallback(this.value, ""), ae(this, ln, !1);
  }
  changedCallback(e, t) {
    if (!A(this, ln) && !this.isConnected) return;
    const r = this.getBehaviorNames(t), a = this.getBehaviorNames(e);
    if (r.length == 0 && a.length == 0) return;
    const { removed: s, added: n } = this.getDiff(a, r);
    this.handleDiff(s, n);
  }
  getBehaviorNames(e) {
    return e.trim() == "" ? [] : e.split(/\s+/);
  }
  getDiff(e, t) {
    const r = { removed: [], added: t };
    for (let a = 0, s = e.length; a < s; a += 1) {
      const n = e[a];
      r.added.includes(n) ? r.added.splice(r.added.indexOf(n), 1) : r.removed.push(n);
    }
    return r;
  }
  handleDiff(e, t) {
    for (const r of e) this.disconnectBehavior(r);
    for (const r of t) this.connectBehavior(r);
  }
  async connectBehavior(e) {
    let t = elementBehaviors.get(e);
    t || (await elementBehaviors.whenDefined(e), t = elementBehaviors.get(e));
    const r = t.observedAttributes, a = this.ownerElement.tagName;
    try {
      if (t.awaitElementDefined && a.includes("-") && !customElements.get(a.toLowerCase())) {
        const s = e + "_" + a;
        let n = this.elementDefinedPromises.get(s);
        n || (n = new ZM(customElements.whenDefined(a.toLowerCase()), { rejectOnCancel: !0 }), this.elementDefinedPromises.set(s, n)), await n, this.elementDefinedPromises.delete(s);
      }
      if (this.isConnected) {
        const s = new t(this.ownerElement);
        this.behaviors.set(e, s), s.connectedCallback?.(this.ownerElement), Array.isArray(r) && r.length && (this.fireInitialAttributeChangedCallbacks(s, r), this.createAttributeObserver(s));
      }
    } catch (s) {
      if (!(s instanceof pm)) throw s;
    }
  }
  disconnectBehavior(e) {
    const t = e + "_" + this.ownerElement.tagName, r = this.elementDefinedPromises.get(t);
    r && (r.cancel(), this.elementDefinedPromises.delete(t));
    const a = this.behaviors.get(e);
    a && (a.disconnectedCallback?.(this.ownerElement), this.destroyAttributeObserver(a), this.behaviors.delete(e));
  }
  destroyAttributeObserver(e) {
    const t = this.observers.get(e);
    t && (t.disconnect(), this.observers.delete(e));
  }
  createAttributeObserver(e) {
    const t = this.ownerElement, r = new MutationObserver((a) => {
      if (!e.attributeChangedCallback) return;
      let s = {}, n = "";
      for (const u of a) if (u.type === "attributes") {
        if (n = u.attributeName, s[n] === void 0) {
          s[n] = u.oldValue;
          continue;
        }
        e.attributeChangedCallback(n, s[n], u.oldValue, this.ownerElement), s[n] = u.oldValue;
      }
      let o;
      for (const u in s) o = t.attributes.getNamedItem(u), e.attributeChangedCallback(u, s[u], o === null ? null : o.value, this.ownerElement);
    });
    r.observe(t, { attributes: !0, attributeOldValue: !0, attributeFilter: e.constructor.observedAttributes }), this.observers.set(e, r);
  }
  fireInitialAttributeChangedCallbacks(e, t) {
    if (e.attributeChangedCallback) for (const r of t) this.ownerElement.hasAttribute(r) && e.attributeChangedCallback(r, null, this.ownerElement.attributes.getNamedItem(r).value, this.ownerElement);
  }
}
if (ln = /* @__PURE__ */ new WeakMap(), globalThis.window?.document) {
  const i = /* @__PURE__ */ new WeakMap();
  Object.defineProperty(Element.prototype, "behaviors", { get() {
    let t = null;
    return i.has(this) ? t = i.get(this) : i.set(this, t = new qM()), t;
  } });
  const e = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function(t) {
    const r = e.call(this, t);
    return r.customAttributes.define("has", hp), r;
  }, globalThis.customAttributes.define("has", hp);
}
const hl = /* @__PURE__ */ new WeakMap();
function JM(i, e, t, r = {}) {
  r.async = r.async || !1, r.inherited = r.inherited || !1;
  for (const a of e) {
    let s = hl.get(i);
    !s && hl.set(i, s = /* @__PURE__ */ new Map());
    let n = s.get(a);
    n || (s.set(a, n = []), QM(i, a, r)), n.includes(t) || n.push(t);
  }
}
function KM(i, e, t) {
  const r = hl.get(i);
  if (!r) {
    console.warn("the object is not observed, no need to unobserve:", i);
    return;
  }
  if (typeof e == "function" && (t = e, e = Array.from(r.keys())), !t) throw new TypeError("callback not supplied");
  for (const a of e) {
    const s = r.get(a);
    s.includes(t) && (s.splice(s.indexOf(t), 1), s.length || r.delete(a));
  }
}
const yo = /* @__PURE__ */ new WeakMap();
function QM(i, e, t) {
  let r;
  const a = t.inherited;
  if (!a) {
    if (r = yo.get(i), !r) yo.set(i, r = /* @__PURE__ */ new Set());
    else if (r.has(e)) return;
  }
  const s = pl(i, e) || { value: void 0, writable: !0, configurable: !0, enumerable: !0 }, n = t.inherited && s.owner || i;
  if (a) {
    if (r = yo.get(n), !r) yo.set(n, r = /* @__PURE__ */ new Set());
    else if (r.has(e)) return;
  }
  let o, u;
  if (s.get || s.set) {
    const l = s.get, c = s.set;
    o = l ? () => l.call(i) : void 0, u = c ? (h) => c.call(i, h) : void 0;
  } else {
    let l = s.value;
    if (!s.writable) throw console.error(`Can not observe readonly property "${String(e)}" with descriptor`, s, "of object:", i), new Error(`Can not observe readonly property "${String(e)}" of object: ${i} (see above)`);
    delete s.value, delete s.writable, o = () => l, u = (c) => l = c;
  }
  if (!u) throw new Error("Can not observe read-only property.");
  if (!o) throw new Error("Can not observe write-only property.");
  Object.defineProperty(n, e, { ...s, get: o, set(l) {
    u(l), eb(i, e, o());
  } }), r.add(e);
}
function eb(i, e, t) {
  const r = hl.get(i).get(e);
  if (r) for (const a of r) a(e, t);
}
const fm = Symbol();
function tb(i = Object) {
  var e, t, r, a, s, n;
  return r = class extends (t = i, e = fm, t) {
    constructor() {
      super(...arguments), ne(this, s), ne(this, a, (o, u) => {
        this[o] = u;
      }), J(this, "receivedProperties", []);
    }
    connectedCallback() {
      super.connectedCallback?.(), this.receiveProps();
    }
    disconnectedCallback() {
      super.disconnectedCallback?.(), this.unreceiveProps();
    }
    get observedObject() {
      throw new TypeError("implement 'observedObject' in subclass");
    }
    receiveProps() {
      this.receivedProperties && (this.receivedProperties = Array.from(new Set(this.receivedProperties))), this.receiveInitialValues(), JM(this.observedObject, ge(this, s, n).call(this), A(this, a), {});
    }
    unreceiveProps() {
      KM(this.observedObject, ge(this, s, n).call(this), A(this, a));
    }
    receiveInitialValues() {
      const o = this.observedObject;
      for (const u of ge(this, s, n).call(this)) if (u in o) {
        const l = o[u];
        A(this, a).call(this, u, l !== void 0 ? l : this[u]);
      }
    }
  }, a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakSet(), n = function() {
    const o = this.receivedProperties || [];
    if (!Array.isArray(o)) throw new TypeError("Expected receivedProperties to be an array.");
    return o;
  }, J(r, e, !0), r;
}
function up(i) {
  if (typeof i != "object") throw new Error("cannot use @receiver on class returning a non-object instance");
  return !0;
}
function Je(i, e) {
  const { kind: t, name: r } = e;
  if (t === "field") return function(a) {
    return up(this), dp(this, r), a;
  };
  if (t === "getter" || t === "setter" || t === "accessor") e.addInitializer(function() {
    up(this), dp(this, r);
  });
  else throw new TypeError("@receiver is for use only on class fields, getters/setters, and auto accessors. Also make sure your class extends from PropReceiver.");
}
function dp(i, e) {
  if (!i.constructor[fm]) throw new TypeError("@receiver must be used on a property of a class that extends PropReceiver");
  if (i.hasOwnProperty("receivedProperties") || (i.receivedProperties = [...i.receivedProperties || []]), !i.receivedProperties) debugger;
  i.receivedProperties.push(e);
}
function Ps(i, e) {
  if (typeof i == "string" && e == null) return (t, r) => elementBehaviors.define(i, Yt(t, r));
  if (e && e.kind === "class") return Yt(i, e);
  throw new TypeError("Invalid decorator usage. Call with a string, or as a plain decorator with, only on a class meant to be used as an element behavior.");
}
class mm extends tb() {
  constructor(e) {
    super(), ne(this, gn), J(this, "element"), ne(this, cn, null), ne(this, Co, !1), ne(this, Po, !1), ge(this, gn, Dp).call(this, e), this.element = e;
  }
  requiredElementType() {
    return [Element];
  }
  get observedObject() {
    return this.element;
  }
  receiveInitialValues() {
    super.receiveInitialValues(), ge(this, gn, Oc).call(this);
  }
}
cn = /* @__PURE__ */ new WeakMap(), Co = /* @__PURE__ */ new WeakMap(), Po = /* @__PURE__ */ new WeakMap(), gn = /* @__PURE__ */ new WeakSet(), Oc = function() {
  if (A(this, Po)) return;
  const i = this.observedObject;
  if (ib(i)) {
    ae(this, Po, !0);
    for (const e of this.receivedProperties ?? []) i._preUpgradeValues.get(e) !== void 0 && this[e];
  }
}, Dp = async function(i) {
  const e = this.requiredElementType();
  if (i.nodeName.includes("-")) {
    if (ae(this, cn, customElements.whenDefined(i.nodeName.toLowerCase())), A(this, cn).then(() => {
      ae(this, Co, e.some((t) => i instanceof t)), ge(this, gn, Oc).call(this);
    }), await Promise.race([A(this, cn), new Promise((t) => setTimeout(t, 1e3))]), !A(this, Co)) {
      const t = `
					Either the element you're using the behavior on
					(<${i.tagName.toLowerCase()}>) is not an instance of one
					of the allowed classes, or there was a 1-second timeout waiting
					for the element to be defined. Please make sure all elements
					you intend to use are defined. The allowed classes are:
				`;
      throw queueMicrotask(() => console.error(t, e)), new Error(`${t}

					${e}
				`);
    }
  } else {
    const t = `
				The element you're using the mesh behavior on (<${i.tagName.toLowerCase()}>)
				is not an instance of one of the following classes:
			`;
    throw queueMicrotask(() => console.error(t, e)), new Error(`${t}

				${e}
			`);
  }
}, J(mm, "awaitElementDefined", !0);
function ib(i) {
  return "_preUpgradeValues" in i;
}
class rb extends qh(mm) {
  requiredElementType() {
    return [Ta];
  }
  connectedCallback() {
    super.connectedCallback(), this.element.needsUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.element.needsUpdate();
  }
}
var ab = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, sb = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let nb = (() => {
  var i;
  let e = [Yt("lume-points", Vi)], t, r = [], a, s = Ta;
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "initialBehaviors", { geometry: "box", material: "points" });
    }
    makeThreeObject3d() {
      return new Xx();
    }
  }, a = i, (() => {
    const n = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    ab(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: n }, null, r), a = t.value, n && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: n }), sb(a, r);
  })(), a;
})();
function So(i, e) {
  typeof i == "string" && (i = $f(i).map((t) => parseFloat(t)));
  for (let t = 0, r = i.length; t < r; t += 1) if (isNaN(i[t])) throw new TypeError(`Array for property "${e}" should have numbers only.`);
  return i;
}
const bc = /* @__PURE__ */ new Set();
let wc = !1;
function xo(i) {
  bc.add(i), !wc && (wc = !0, queueMicrotask(() => {
    wc = !1;
    const e = [...bc];
    bc.clear();
    for (const t of e) t();
  }));
}
var Mo = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, Zi = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
};
const pp = new Sa(), fp = new $(), mp = new $(), ob = new $(), gp = new mt(), vp = new nr(), _p = new We(), as = [0, 0, 0];
let lb = (() => {
  var i, e, t, r, a, s, n, o, u, l, c, h, p, m, g, v;
  let d = [Yt("lume-instanced-mesh", Vi)], f, y = [], E, S = Dn, T = [], b, _ = [], w = [], U, I, G, j, F, V, P, B;
  return v = class extends S {
    constructor() {
      super(...arguments), ne(this, p), J(this, "count", (Mo(this, T), Mo(this, _, 10))), ne(this, i, (Mo(this, w), this.count)), ne(this, e, []), ne(this, t, []), ne(this, r, []), ne(this, a, []), J(this, "initialBehaviors", { geometry: "box", material: "physical" }), ne(this, s, !1), ne(this, n, !1), ne(this, o, !1), ne(this, u, () => {
        ae(this, o, !0), this.positions = this.positions;
      }), ne(this, l, () => {
        ae(this, o, !0), this.scales = this.scales;
      }), ne(this, c, () => {
        ae(this, o, !0), this.rotations = this.rotations;
      }), ne(this, h, () => {
        ae(this, o, !0), this.colors = this.colors;
      });
    }
    get rotations() {
      return A(this, e);
    }
    set rotations(O) {
      ae(this, e, So(O, "rotations"));
    }
    get positions() {
      return A(this, t);
    }
    set positions(O) {
      ae(this, t, So(O, "positions"));
    }
    get scales() {
      return A(this, r);
    }
    set scales(O) {
      ae(this, r, So(O, "scales"));
    }
    get colors() {
      return A(this, a);
    }
    set colors(O) {
      ae(this, a, So(O, "colors"));
    }
    makeThreeObject3d() {
      let O = null, R = null;
      for (const [re, ee] of this.behaviors) re.endsWith("-geometry") ? O = ee : re.endsWith("-material") && (R = ee);
      const D = new Gx(O?.meshComponent || new wa(), R?.meshComponent || new Yx(), A(this, i));
      D.instanceMatrix.setUsage(Gu);
      const W = D.setColorAt;
      return D.setColorAt = function(re, ee) {
        W.call(D, re, ee), D.instanceColor.setUsage(Gu);
      }, D;
    }
    setInstancePosition(O, R, D, W) {
      const re = O * 3;
      Bt(() => {
        this.positions[re] = R, this.positions[re + 1] = D, this.positions[re + 2] = W, ge(this, p, m).call(this, re), this.three.instanceMatrix.needsUpdate = !0;
      }), xo(A(this, u));
    }
    setInstanceScale(O, R, D, W) {
      const re = O * 3;
      Bt(() => {
        this.scales[re] = R, this.scales[re + 1] = D, this.scales[re + 2] = W, ge(this, p, m).call(this, re), this.three.instanceMatrix.needsUpdate = !0;
      }), xo(A(this, l));
    }
    setInstanceRotation(O, R, D, W) {
      const re = O * 3;
      Bt(() => {
        this.rotations[re] = R, this.rotations[re + 1] = D, this.rotations[re + 2] = W, ge(this, p, m).call(this, re), this.three.instanceMatrix.needsUpdate = !0;
      }), xo(A(this, c));
    }
    setInstanceColor(O, R, D, W) {
      const re = O * 3;
      Bt(() => {
        this.colors[re] = R, this.colors[re + 1] = D, this.colors[re + 2] = W;
      }), ge(this, p, g).call(this, O, R, D, W), this.three.instanceColor.needsUpdate = !0, xo(A(this, h));
    }
    updateAllMatrices() {
      for (let O = 0, R = this.count; O < R; O += 1) ge(this, p, m).call(this, O * 3);
      this.three.instanceMatrix.needsUpdate = !0;
    }
    updateAllColors() {
      for (let O = 0, R = this.count; O < R; O += 1) {
        const D = O * 3, W = this.colors[D + 0] ?? 1, re = this.colors[D + 1] ?? 1, ee = this.colors[D + 2] ?? 1;
        ge(this, p, g).call(this, O, W, re, ee);
      }
      this.three.instanceColor.needsUpdate = !0;
    }
    _calculateInstanceMatrix(O, R, D, W, re) {
      const ee = O, ie = new $(0.5, 0.5, 0.5), Z = this.calculatedSize;
      if (as[0] = ee.x, as[1] = ee.y, as[2] = ee.z, ee.set(as[0], -as[1], as[2]), ie.x !== 0.5 || ie.y !== 0.5 || ie.z !== 0.5 ? W.set(ie.x * Z.x - Z.x / 2, -(ie.y * Z.y - Z.y / 2), ie.z * Z.z - Z.z / 2) : W.set(0, 0, 0), re.compose(ee, R, D), W.x !== 0 || W.y !== 0 || W.z !== 0) {
        const pe = W.x, Re = W.y, Pe = W.z, ue = re.elements;
        ue[12] += pe - ue[0] * pe - ue[4] * Re - ue[8] * Pe, ue[13] += Re - ue[1] * pe - ue[5] * Re - ue[9] * Pe, ue[14] += Pe - ue[2] * pe - ue[6] * Re - ue[10] * Pe;
      }
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        this.count > A(this, i) && (ae(this, i, this.count), this.recreateThree(), Bt(() => {
          ga(() => {
            this.rotations = this.rotations, this.positions = this.positions, this.scales = this.scales, this.colors = this.colors;
          });
        })), Bt(() => this.three.count = this.count), this.needsUpdate();
      }), this.createEffect(() => {
        this.rotations, A(this, o) || ae(this, s, !0), ae(this, o, !1), this.needsUpdate();
      }), this.createEffect(() => {
        this.positions, A(this, o) || ae(this, s, !0), ae(this, o, !1), this.needsUpdate();
      }), this.createEffect(() => {
        this.scales, A(this, o) || ae(this, s, !0), ae(this, o, !1), this.needsUpdate();
      }), this.createEffect(() => {
        this.colors, A(this, o) || ae(this, n, !0), ae(this, o, !1), this.needsUpdate();
      });
    }
    update(O, R) {
      super.update(O, R), A(this, s) && (ae(this, s, !1), this.updateAllMatrices()), A(this, n) && (ae(this, n, !1), this.updateAllColors());
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new WeakSet(), m = function(O) {
    vp.set(this.rotations[O + 0] ?? 0, this.rotations[O + 1] ?? 0, this.rotations[O + 2] ?? 0), pp.setFromEuler(vp), fp.set(this.positions[O + 0] ?? 0, this.positions[O + 1] ?? 0, this.positions[O + 2] ?? 0), mp.set(this.scales[O + 0] ?? 1, this.scales[O + 1] ?? 1, this.scales[O + 2] ?? 1), this._calculateInstanceMatrix(fp, pp, mp, ob, gp), this.three.setMatrixAt(O / 3, gp);
  }, g = function(O, R, D, W) {
    _p.setRGB(R, D, W), this.three.setColorAt(O, _p);
  }, E = v, (() => {
    const O = typeof Symbol == "function" && Symbol.metadata ? Object.create(S[Symbol.metadata] ?? null) : void 0;
    b = [Ve], U = [Ct], I = [Ct], G = [Ct], j = [Ct], F = [Ct], V = [Ct], P = [Ct], B = [Ct], Zi(v, null, U, { kind: "getter", name: "rotations", static: !1, private: !1, access: { has: (R) => "rotations" in R, get: (R) => R.rotations }, metadata: O }, null, T), Zi(v, null, I, { kind: "setter", name: "rotations", static: !1, private: !1, access: { has: (R) => "rotations" in R, set: (R, D) => {
      R.rotations = D;
    } }, metadata: O }, null, T), Zi(v, null, G, { kind: "getter", name: "positions", static: !1, private: !1, access: { has: (R) => "positions" in R, get: (R) => R.positions }, metadata: O }, null, T), Zi(v, null, j, { kind: "setter", name: "positions", static: !1, private: !1, access: { has: (R) => "positions" in R, set: (R, D) => {
      R.positions = D;
    } }, metadata: O }, null, T), Zi(v, null, F, { kind: "getter", name: "scales", static: !1, private: !1, access: { has: (R) => "scales" in R, get: (R) => R.scales }, metadata: O }, null, T), Zi(v, null, V, { kind: "setter", name: "scales", static: !1, private: !1, access: { has: (R) => "scales" in R, set: (R, D) => {
      R.scales = D;
    } }, metadata: O }, null, T), Zi(v, null, P, { kind: "getter", name: "colors", static: !1, private: !1, access: { has: (R) => "colors" in R, get: (R) => R.colors }, metadata: O }, null, T), Zi(v, null, B, { kind: "setter", name: "colors", static: !1, private: !1, access: { has: (R) => "colors" in R, set: (R, D) => {
      R.colors = D;
    } }, metadata: O }, null, T), Zi(null, null, b, { kind: "field", name: "count", static: !1, private: !1, access: { has: (R) => "count" in R, get: (R) => R.count, set: (R, D) => {
      R.count = D;
    } }, metadata: O }, _, w), Zi(null, f = { value: E }, d, { kind: "class", name: E.name, metadata: O }, null, y), E = f.value, O && Object.defineProperty(E, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: O }), Mo(E, y);
  })(), E;
})();
var cb = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, hb = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let ub = (() => {
  var i;
  let e = [Yt("lume-line", Vi)], t, r = [], a, s = Ta;
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "initialBehaviors", { geometry: "line", material: "line" });
    }
    makeThreeObject3d() {
      return new Wx();
    }
  }, a = i, (() => {
    const n = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    cb(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: n }, null, r), a = t.value, n && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: n }), hb(a, r);
  })(), a;
})();
var yp = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, Tc = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let db = (() => {
  var i;
  let e = [Ps], t, r = [], a, s = rb, n, o = [], u = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "meshComponent", Tc(this, o, null)), Tc(this, u);
    }
    requiredElementType() {
      return [Dn, nb, lb, ub];
    }
    _createComponent() {
      throw new Error("`_createComponent()` is not implemented by subclass.");
    }
  }, a = i, (() => {
    const l = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Li], yp(null, null, n, { kind: "field", name: "meshComponent", static: !1, private: !1, access: { has: (c) => "meshComponent" in c, get: (c) => c.meshComponent, set: (c, h) => {
      c.meshComponent = h;
    } }, metadata: l }, o, u), yp(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: l }, null, r), a = t.value, l && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: l }), Tc(a, r);
  })(), a;
})();
class gm extends db {
  constructor() {
    super(...arguments), ne(this, Fc), ne(this, Uc, () => {
      this.meshComponent?.dispose(), this.meshComponent = null;
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.createEffect(() => this.resetMeshComponent());
  }
  resetMeshComponent() {
    ge(this, Fc, Op).call(this), this.element.needsUpdate(), tr(A(this, Uc));
  }
  _createComponent() {
    throw new Error("`_createComponent()` is not implemented by subclass.");
  }
}
Uc = /* @__PURE__ */ new WeakMap(), Fc = /* @__PURE__ */ new WeakSet(), Op = function() {
  const i = this._createComponent();
  Bt(() => {
    this.element.three[this.type] = i;
  }), this.meshComponent = i;
};
class vu extends gm {
  constructor() {
    super(...arguments), J(this, "type", "geometry");
  }
  get size() {
    return this.element.size;
  }
  set size(e) {
    this.element.size = e;
  }
  get sizeMode() {
    return this.element.sizeMode;
  }
  set sizeMode(e) {
    this.element.sizeMode = e;
  }
  get geometry() {
    return this.meshComponent;
  }
  _createComponent() {
    return new Di();
  }
}
class pb extends vu {
  _createComponent() {
    return new wa(this.element.calculatedSize.x, this.element.calculatedSize.y, this.element.calculatedSize.z);
  }
}
globalThis.window?.document && !elementBehaviors.has("box-geometry") && elementBehaviors.define("box-geometry", pb);
var Ec = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, Qs = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let fb = (() => {
  var i;
  let e = [Ps], t, r = [], a, s = vu, n, o = [], u = [], l, c = [], h = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "horizontalSegments", Qs(this, o, 32)), J(this, "verticalSegments", (Qs(this, u), Qs(this, c, 32))), Qs(this, h);
    }
    _createComponent() {
      return new gl(this.element.calculatedSize.x / 2, this.horizontalSegments, this.verticalSegments);
    }
  }, a = i, (() => {
    const p = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ve, Je], l = [Ve, Je], Ec(null, null, n, { kind: "field", name: "horizontalSegments", static: !1, private: !1, access: { has: (m) => "horizontalSegments" in m, get: (m) => m.horizontalSegments, set: (m, g) => {
      m.horizontalSegments = g;
    } }, metadata: p }, o, u), Ec(null, null, l, { kind: "field", name: "verticalSegments", static: !1, private: !1, access: { has: (m) => "verticalSegments" in m, get: (m) => m.verticalSegments, set: (m, g) => {
      m.verticalSegments = g;
    } }, metadata: p }, c, h), Ec(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: p }, null, r), a = t.value, p && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: p }), Qs(a, r);
  })(), a;
})();
globalThis.window?.document && !elementBehaviors.has("sphere-geometry") && elementBehaviors.define("sphere-geometry", fb);
var en = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, mr = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let mb = (() => {
  var i;
  let e = [Ps], t, r = [], a, s = vu, n, o = [], u = [], l, c = [], h = [], p, m = [], g = [], v, d = [], f = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "tubeThickness", mr(this, o, 0.1)), J(this, "radialSegments", (mr(this, u), mr(this, c, 16))), J(this, "tubularSegments", (mr(this, h), mr(this, m, 32))), J(this, "arc", (mr(this, g), mr(this, d, 360))), mr(this, f);
    }
    _createComponent() {
      const y = this.element.calculatedSize.x, E = y / 2, { tubeThickness: S, radialSegments: T, tubularSegments: b, arc: _ } = this, w = S * y, U = E - w / 2;
      return new du(U, w, T, b, ha(_));
    }
  }, a = i, (() => {
    const y = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ve, Je], l = [Ve, Je], p = [Ve, Je], v = [Ve, Je], en(null, null, n, { kind: "field", name: "tubeThickness", static: !1, private: !1, access: { has: (E) => "tubeThickness" in E, get: (E) => E.tubeThickness, set: (E, S) => {
      E.tubeThickness = S;
    } }, metadata: y }, o, u), en(null, null, l, { kind: "field", name: "radialSegments", static: !1, private: !1, access: { has: (E) => "radialSegments" in E, get: (E) => E.radialSegments, set: (E, S) => {
      E.radialSegments = S;
    } }, metadata: y }, c, h), en(null, null, p, { kind: "field", name: "tubularSegments", static: !1, private: !1, access: { has: (E) => "tubularSegments" in E, get: (E) => E.tubularSegments, set: (E, S) => {
      E.tubularSegments = S;
    } }, metadata: y }, m, g), en(null, null, v, { kind: "field", name: "arc", static: !1, private: !1, access: { has: (E) => "arc" in E, get: (E) => E.arc, set: (E, S) => {
      E.arc = S;
    } }, metadata: y }, d, f), en(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: y }, null, r), a = t.value, y && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: y }), mr(a, r);
  })(), a;
})();
globalThis.window?.document && !elementBehaviors.has("torus-geometry") && elementBehaviors.define("torus-geometry", mb);
var Nt = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
}, Ai = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
};
let gb = (() => {
  var i, e, t;
  let r = [Ps], a, s = [], n, o = gm, u = [], l, c = [], h = [], p, m = [], g = [], v, d = [], f = [], y, E = [], S = [], T, b = [], _ = [], w, U = [], I = [], G, j = [], F = [], V, P = [], B = [], O, R = [], D = [], W, re;
  return t = class extends o {
    constructor() {
      super(...arguments), J(this, "type", (Nt(this, u), "material")), J(this, "alphaTest", Nt(this, c, 0)), J(this, "colorWrite", (Nt(this, h), Nt(this, m, !0))), J(this, "depthTest", (Nt(this, g), Nt(this, d, !0))), J(this, "depthWrite", (Nt(this, f), Nt(this, E, !0))), J(this, "dithering", (Nt(this, S), Nt(this, b, !1))), J(this, "fog", (Nt(this, _), Nt(this, U, !0))), J(this, "wireframe", (Nt(this, I), Nt(this, j, !1))), J(this, "sidedness", (Nt(this, F), Nt(this, P, "front"))), J(this, "materialOpacity", (Nt(this, B), Nt(this, R, 1))), ne(this, i, (Nt(this, D), "white")), ne(this, e, km(() => this.element.opacity < 1 || this.materialOpacity < 1));
    }
    get color() {
      return A(this, i);
    }
    set color(ee) {
      typeof ee == "object" ? ae(this, i, ee.getStyle()) : ae(this, i, ee);
    }
    get transparent() {
      return A(this, e).call(this);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        const ee = this.meshComponent;
        ee && (ee.alphaTest = this.alphaTest, ee.colorWrite = this.colorWrite, ee.depthTest = this.depthTest, ee.depthWrite = this.depthWrite, ee.dithering = this.dithering, this.element.needsUpdate());
      }), this.createEffect(() => {
        const ee = this.meshComponent;
        ee && _b(ee) && (ee.wireframe = this.wireframe, this.element.needsUpdate());
      }), this.createEffect(() => {
        const ee = this.meshComponent;
        if (!(ee && "side" in ee)) return;
        let ie;
        switch (this.sidedness) {
          case "front":
            ie = Xr;
            break;
          case "back":
            ie = pi;
            break;
          case "double":
            ie = ir;
            break;
        }
        ee.side = ie, this.element.needsUpdate();
      }), this.createEffect(() => {
        const ee = this.meshComponent;
        ee && vb(ee) && (ee.color.set(this.color), this.element.needsUpdate());
      }), this.createEffect(() => {
        const ee = this.meshComponent;
        ee && (ee.opacity = this.element.opacity * this.materialOpacity, ee.transparent = this.transparent, this.element.needsUpdate());
      }), this.createEffect(() => {
        const ee = this.meshComponent;
        ee && (this.transparent, ee.needsUpdate = !0);
      });
    }
    _createComponent() {
      return new Tr();
    }
    _handleTexture(ee, ie, Z, pe, Re = !1) {
      this.createEffect(() => {
        const Pe = this.meshComponent;
        if (!Pe) return;
        const ue = ee();
        if (!ue) return;
        let Ne = !1;
        const Qe = new Nh().load(ue, () => {
          Ne || (Z(Pe) || (Pe.needsUpdate = !0), ie(Pe, Qe), this.element.needsUpdate(), pe?.(), this.element.dispatchEvent(new yb(ue)));
        });
        Re && (Qe.colorSpace = Mi), Pe.needsUpdate = !0, this.element.needsUpdate(), tr(() => {
          Ne = !0, Qe.dispose(), ie(Pe, null), Pe.needsUpdate = !0, this.element.needsUpdate();
        });
      });
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakMap(), n = t, (() => {
    const ee = typeof Symbol == "function" && Symbol.metadata ? Object.create(o[Symbol.metadata] ?? null) : void 0;
    l = [Ve, Je], p = [Ot, Je], v = [Ot, Je], y = [Ot, Je], T = [Ot, Je], w = [Ot, Je], G = [Ot, Je], V = [Ct, Je], O = [Ve, Je], W = [Ct, Je], re = [Ct], Ai(t, null, W, { kind: "getter", name: "color", static: !1, private: !1, access: { has: (ie) => "color" in ie, get: (ie) => ie.color }, metadata: ee }, null, u), Ai(t, null, re, { kind: "setter", name: "color", static: !1, private: !1, access: { has: (ie) => "color" in ie, set: (ie, Z) => {
      ie.color = Z;
    } }, metadata: ee }, null, u), Ai(null, null, l, { kind: "field", name: "alphaTest", static: !1, private: !1, access: { has: (ie) => "alphaTest" in ie, get: (ie) => ie.alphaTest, set: (ie, Z) => {
      ie.alphaTest = Z;
    } }, metadata: ee }, c, h), Ai(null, null, p, { kind: "field", name: "colorWrite", static: !1, private: !1, access: { has: (ie) => "colorWrite" in ie, get: (ie) => ie.colorWrite, set: (ie, Z) => {
      ie.colorWrite = Z;
    } }, metadata: ee }, m, g), Ai(null, null, v, { kind: "field", name: "depthTest", static: !1, private: !1, access: { has: (ie) => "depthTest" in ie, get: (ie) => ie.depthTest, set: (ie, Z) => {
      ie.depthTest = Z;
    } }, metadata: ee }, d, f), Ai(null, null, y, { kind: "field", name: "depthWrite", static: !1, private: !1, access: { has: (ie) => "depthWrite" in ie, get: (ie) => ie.depthWrite, set: (ie, Z) => {
      ie.depthWrite = Z;
    } }, metadata: ee }, E, S), Ai(null, null, T, { kind: "field", name: "dithering", static: !1, private: !1, access: { has: (ie) => "dithering" in ie, get: (ie) => ie.dithering, set: (ie, Z) => {
      ie.dithering = Z;
    } }, metadata: ee }, b, _), Ai(null, null, w, { kind: "field", name: "fog", static: !1, private: !1, access: { has: (ie) => "fog" in ie, get: (ie) => ie.fog, set: (ie, Z) => {
      ie.fog = Z;
    } }, metadata: ee }, U, I), Ai(null, null, G, { kind: "field", name: "wireframe", static: !1, private: !1, access: { has: (ie) => "wireframe" in ie, get: (ie) => ie.wireframe, set: (ie, Z) => {
      ie.wireframe = Z;
    } }, metadata: ee }, j, F), Ai(null, null, V, { kind: "field", name: "sidedness", static: !1, private: !1, access: { has: (ie) => "sidedness" in ie, get: (ie) => ie.sidedness, set: (ie, Z) => {
      ie.sidedness = Z;
    } }, metadata: ee }, P, B), Ai(null, null, O, { kind: "field", name: "materialOpacity", static: !1, private: !1, access: { has: (ie) => "materialOpacity" in ie, get: (ie) => ie.materialOpacity, set: (ie, Z) => {
      ie.materialOpacity = Z;
    } }, metadata: ee }, R, D), Ai(null, a = { value: n }, r, { kind: "class", name: n.name, metadata: ee }, null, s), n = a.value, ee && Object.defineProperty(n, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: ee }), Nt(n, s);
  })(), n;
})();
function vb(i) {
  return "color" in i;
}
function _b(i) {
  return "wireframe" in i;
}
class yb extends Event {
  constructor(e) {
    super("textureload", { bubbles: !0, composed: !0, cancelable: !0 }), J(this, "type", "textureload"), J(this, "src", ""), this.src = e;
  }
}
var kt = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, it = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let vm = (() => {
  var i;
  let e = [Ps], t, r = [], a, s = gb, n, o = [], u = [], l, c = [], h = [], p, m = [], g = [], v, d = [], f = [], y, E = [], S = [], T, b = [], _ = [], w, U = [], I = [], G, j = [], F = [], V, P = [], B = [], O, R = [], D = [], W, re = [], ee = [], ie, Z = [], pe = [], Re, Pe = [], ue = [], Ne, Qe = [], ze = [], Xe, Tt = [], xt = [], Ut, pt = [], Gt = [], ht, $t = [], Mt = [], Ft, Vt = [], Wt = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "alphaMap", it(this, o, "")), J(this, "aoMap", (it(this, u), it(this, c, ""))), J(this, "aoMapIntensity", (it(this, h), it(this, m, 1))), J(this, "bumpMap", (it(this, g), it(this, d, ""))), J(this, "bumpScale", (it(this, f), it(this, E, 1))), J(this, "displacementMap", (it(this, S), it(this, b, ""))), J(this, "displacementScale", (it(this, _), it(this, U, 1))), J(this, "displacementBias", (it(this, I), it(this, j, 0))), J(this, "texture", (it(this, F), it(this, P, ""))), J(this, "normalMap", (it(this, B), it(this, R, ""))), J(this, "normalScale", (it(this, D), it(this, re, 1))), J(this, "metalness", (it(this, ee), it(this, Z, 0))), J(this, "metalnessMap", (it(this, pe), it(this, Pe, ""))), J(this, "roughness", (it(this, ue), it(this, Qe, 1))), J(this, "roughnessMap", (it(this, ze), it(this, Tt, ""))), J(this, "vertexTangents", (it(this, xt), it(this, pt, !1))), J(this, "morphTargets", (it(this, Gt), it(this, $t, !1))), J(this, "morphNormals", (it(this, Mt), it(this, Vt, !1))), it(this, Wt);
    }
    _createComponent() {
      return new Vf();
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        const N = this.meshComponent;
        N && (N.aoMapIntensity = this.aoMapIntensity, N.bumpScale = this.bumpScale, N.displacementScale = this.displacementScale, N.displacementBias = this.displacementBias, N.normalScale.set(this.normalScale, this.normalScale), N.metalness = this.metalness, N.roughness = this.roughness, this.element.needsUpdate());
      }), this._handleTexture(() => this.alphaMap, (N, Q) => N.alphaMap = Q, (N) => !!N.alphaMap), this._handleTexture(() => this.aoMap, (N, Q) => N.aoMap = Q, (N) => !!N.aoMap), this._handleTexture(() => this.bumpMap, (N, Q) => N.bumpMap = Q, (N) => !!N.bumpMap), this._handleTexture(() => this.displacementMap, (N, Q) => N.displacementMap = Q, (N) => !!N.displacementMap), this._handleTexture(() => this.texture, (N, Q) => N.map = Q, (N) => !!N.map, () => {
      }, !0), this._handleTexture(() => this.normalMap, (N, Q) => N.normalMap = Q, (N) => !!N.normalMap), this._handleTexture(() => this.metalnessMap, (N, Q) => N.metalnessMap = Q, (N) => !!N.metalnessMap), this._handleTexture(() => this.roughnessMap, (N, Q) => N.roughnessMap = Q, (N) => !!N.roughnessMap);
    }
  }, a = i, (() => {
    const N = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ct, Je], l = [Ct, Je], p = [Ve, Je], v = [Ct, Je], y = [Ve, Je], T = [Ct, Je], w = [Ve, Je], G = [Ve, Je], V = [Ct, Je], O = [Ct, Je], W = [Ve, Je], ie = [Ve, Je], Re = [Ct, Je], Ne = [Ve, Je], Xe = [Ct, Je], Ut = [Ot, Je], ht = [Ot, Je], Ft = [Ot, Je], kt(null, null, n, { kind: "field", name: "alphaMap", static: !1, private: !1, access: { has: (Q) => "alphaMap" in Q, get: (Q) => Q.alphaMap, set: (Q, De) => {
      Q.alphaMap = De;
    } }, metadata: N }, o, u), kt(null, null, l, { kind: "field", name: "aoMap", static: !1, private: !1, access: { has: (Q) => "aoMap" in Q, get: (Q) => Q.aoMap, set: (Q, De) => {
      Q.aoMap = De;
    } }, metadata: N }, c, h), kt(null, null, p, { kind: "field", name: "aoMapIntensity", static: !1, private: !1, access: { has: (Q) => "aoMapIntensity" in Q, get: (Q) => Q.aoMapIntensity, set: (Q, De) => {
      Q.aoMapIntensity = De;
    } }, metadata: N }, m, g), kt(null, null, v, { kind: "field", name: "bumpMap", static: !1, private: !1, access: { has: (Q) => "bumpMap" in Q, get: (Q) => Q.bumpMap, set: (Q, De) => {
      Q.bumpMap = De;
    } }, metadata: N }, d, f), kt(null, null, y, { kind: "field", name: "bumpScale", static: !1, private: !1, access: { has: (Q) => "bumpScale" in Q, get: (Q) => Q.bumpScale, set: (Q, De) => {
      Q.bumpScale = De;
    } }, metadata: N }, E, S), kt(null, null, T, { kind: "field", name: "displacementMap", static: !1, private: !1, access: { has: (Q) => "displacementMap" in Q, get: (Q) => Q.displacementMap, set: (Q, De) => {
      Q.displacementMap = De;
    } }, metadata: N }, b, _), kt(null, null, w, { kind: "field", name: "displacementScale", static: !1, private: !1, access: { has: (Q) => "displacementScale" in Q, get: (Q) => Q.displacementScale, set: (Q, De) => {
      Q.displacementScale = De;
    } }, metadata: N }, U, I), kt(null, null, G, { kind: "field", name: "displacementBias", static: !1, private: !1, access: { has: (Q) => "displacementBias" in Q, get: (Q) => Q.displacementBias, set: (Q, De) => {
      Q.displacementBias = De;
    } }, metadata: N }, j, F), kt(null, null, V, { kind: "field", name: "texture", static: !1, private: !1, access: { has: (Q) => "texture" in Q, get: (Q) => Q.texture, set: (Q, De) => {
      Q.texture = De;
    } }, metadata: N }, P, B), kt(null, null, O, { kind: "field", name: "normalMap", static: !1, private: !1, access: { has: (Q) => "normalMap" in Q, get: (Q) => Q.normalMap, set: (Q, De) => {
      Q.normalMap = De;
    } }, metadata: N }, R, D), kt(null, null, W, { kind: "field", name: "normalScale", static: !1, private: !1, access: { has: (Q) => "normalScale" in Q, get: (Q) => Q.normalScale, set: (Q, De) => {
      Q.normalScale = De;
    } }, metadata: N }, re, ee), kt(null, null, ie, { kind: "field", name: "metalness", static: !1, private: !1, access: { has: (Q) => "metalness" in Q, get: (Q) => Q.metalness, set: (Q, De) => {
      Q.metalness = De;
    } }, metadata: N }, Z, pe), kt(null, null, Re, { kind: "field", name: "metalnessMap", static: !1, private: !1, access: { has: (Q) => "metalnessMap" in Q, get: (Q) => Q.metalnessMap, set: (Q, De) => {
      Q.metalnessMap = De;
    } }, metadata: N }, Pe, ue), kt(null, null, Ne, { kind: "field", name: "roughness", static: !1, private: !1, access: { has: (Q) => "roughness" in Q, get: (Q) => Q.roughness, set: (Q, De) => {
      Q.roughness = De;
    } }, metadata: N }, Qe, ze), kt(null, null, Xe, { kind: "field", name: "roughnessMap", static: !1, private: !1, access: { has: (Q) => "roughnessMap" in Q, get: (Q) => Q.roughnessMap, set: (Q, De) => {
      Q.roughnessMap = De;
    } }, metadata: N }, Tt, xt), kt(null, null, Ut, { kind: "field", name: "vertexTangents", static: !1, private: !1, access: { has: (Q) => "vertexTangents" in Q, get: (Q) => Q.vertexTangents, set: (Q, De) => {
      Q.vertexTangents = De;
    } }, metadata: N }, pt, Gt), kt(null, null, ht, { kind: "field", name: "morphTargets", static: !1, private: !1, access: { has: (Q) => "morphTargets" in Q, get: (Q) => Q.morphTargets, set: (Q, De) => {
      Q.morphTargets = De;
    } }, metadata: N }, $t, Mt), kt(null, null, Ft, { kind: "field", name: "morphNormals", static: !1, private: !1, access: { has: (Q) => "morphNormals" in Q, get: (Q) => Q.morphNormals, set: (Q, De) => {
      Q.morphNormals = De;
    } }, metadata: N }, Vt, Wt), kt(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: N }, null, r), a = t.value, N && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: N }), it(a, r);
  })(), a;
})();
globalThis.window?.document && !elementBehaviors.has("standard-material") && elementBehaviors.define("standard-material", vm);
var la = function(i, e, t, r, a, s) {
  function n(f) {
    if (f !== void 0 && typeof f != "function") throw new TypeError("Function expected");
    return f;
  }
  for (var o = r.kind, u = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, c = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), h, p = !1, m = t.length - 1; m >= 0; m--) {
    var g = {};
    for (var v in r) g[v] = v === "access" ? {} : r[v];
    for (var v in r.access) g.access[v] = r.access[v];
    g.addInitializer = function(f) {
      if (p) throw new TypeError("Cannot add initializers after decoration has completed");
      s.push(n(f || null));
    };
    var d = (0, t[m])(o === "accessor" ? { get: c.get, set: c.set } : c[u], g);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (h = n(d.get)) && (c.get = h), (h = n(d.set)) && (c.set = h), (h = n(d.init)) && a.unshift(h);
    } else (h = n(d)) && (o === "field" ? a.unshift(h) : c[u] = h);
  }
  l && Object.defineProperty(l, r.name, c), p = !0;
}, yi = function(i, e, t) {
  for (var r = arguments.length > 2, a = 0; a < e.length; a++) t = r ? e[a].call(i, t) : e[a].call(i);
  return r ? t : void 0;
};
let Sb = (() => {
  var i;
  let e = [Ps], t, r = [], a, s = vm, n, o = [], u = [], l, c = [], h = [], p, m = [], g = [], v, d = [], f = [], y, E = [], S = [], T, b = [], _ = [];
  return i = class extends s {
    constructor() {
      super(...arguments), J(this, "clearcoat", yi(this, o, 0)), J(this, "clearcoatRoughness", (yi(this, u), yi(this, c, 0))), J(this, "refractiveIndex", (yi(this, h), yi(this, m, 1.5))), J(this, "reflectivity", (yi(this, g), yi(this, d, 0.5))), J(this, "transmission", (yi(this, f), yi(this, E, 0))), J(this, "transmissionMap", (yi(this, S), yi(this, b, ""))), yi(this, _);
    }
    _createComponent() {
      return new qx({});
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        const w = this.meshComponent;
        w && (w.clearcoat = this.clearcoat, w.clearcoatRoughness = this.clearcoatRoughness, w.ior = this.refractiveIndex, w.reflectivity = this.reflectivity, w.transmission = this.transmission, this.element.needsUpdate());
      }), this._handleTexture(() => this.transmissionMap, (w, U) => w.transmissionMap = U, (w) => !!w.transmissionMap);
    }
  }, a = i, (() => {
    const w = typeof Symbol == "function" && Symbol.metadata ? Object.create(s[Symbol.metadata] ?? null) : void 0;
    n = [Ve, Je], l = [Ve, Je], p = [Ve, Je], v = [Ve, Je], y = [Ve, Je], T = [Ct, Je], la(null, null, n, { kind: "field", name: "clearcoat", static: !1, private: !1, access: { has: (U) => "clearcoat" in U, get: (U) => U.clearcoat, set: (U, I) => {
      U.clearcoat = I;
    } }, metadata: w }, o, u), la(null, null, l, { kind: "field", name: "clearcoatRoughness", static: !1, private: !1, access: { has: (U) => "clearcoatRoughness" in U, get: (U) => U.clearcoatRoughness, set: (U, I) => {
      U.clearcoatRoughness = I;
    } }, metadata: w }, c, h), la(null, null, p, { kind: "field", name: "refractiveIndex", static: !1, private: !1, access: { has: (U) => "refractiveIndex" in U, get: (U) => U.refractiveIndex, set: (U, I) => {
      U.refractiveIndex = I;
    } }, metadata: w }, m, g), la(null, null, v, { kind: "field", name: "reflectivity", static: !1, private: !1, access: { has: (U) => "reflectivity" in U, get: (U) => U.reflectivity, set: (U, I) => {
      U.reflectivity = I;
    } }, metadata: w }, d, f), la(null, null, y, { kind: "field", name: "transmission", static: !1, private: !1, access: { has: (U) => "transmission" in U, get: (U) => U.transmission, set: (U, I) => {
      U.transmission = I;
    } }, metadata: w }, E, S), la(null, null, T, { kind: "field", name: "transmissionMap", static: !1, private: !1, access: { has: (U) => "transmissionMap" in U, get: (U) => U.transmissionMap, set: (U, I) => {
      U.transmissionMap = I;
    } }, metadata: w }, b, _), la(null, t = { value: a }, e, { kind: "class", name: a.name, metadata: w }, null, r), a = t.value, w && Object.defineProperty(a, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: w }), yi(a, r);
  })(), a;
})();
globalThis.window?.document && !elementBehaviors.has("physical-material") && elementBehaviors.define("physical-material", Sb);
const xb = [om, Ta, CM, LM, DM, FM, zM], Sp = "http://www.w3.org/2000/svg", xp = 5.5, Mb = 6, bb = 280, wb = 0.14, Tb = 4, Eb = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }), Mp = Object.freeze({ "C#": "#178600", "C++": "#38bdf8", C: "#94a3b8", Java: "#b07219", JavaScript: "#f1e05a", TypeScript: "#3178c6", Dart: "#00b4ab", Python: "#3572a5", Shell: "#89e051", HTML: "#e34c26", CSS: "#563d7c", CMake: "#2dd4bf" }), _m = Object.freeze({ dark: { ambientColor: "#7dd3fc", ambientIntensity: 0.55, keyColor: "#2dd4bf", keyIntensity: 680, rimColor: "#38bdf8", rimIntensity: 380, coreSphereColor: "#14b8a6", coreSphereOpacity: 0.24, coreTorusColor: "#38bdf8", coreTorusOpacity: 0.34, heroTorusColor: "#0d9488", heroTorusOpacity: 0.42, heroTorusRoughness: 0.65, heroTorusMetalness: 0.22, heroBoxColor: "#38bdf8", heroBoxOpacity: 0.34, heroBoxRoughness: 0.72, heroBoxMetalness: 0.18 }, light: { ambientColor: "#e0f2fe", ambientIntensity: 0.95, keyColor: "#0d9488", keyIntensity: 480, rimColor: "#0284c7", rimIntensity: 260, coreSphereColor: "#0f766e", coreSphereOpacity: 0.18, coreTorusColor: "#0369a1", coreTorusOpacity: 0.26, heroTorusColor: "#0f766e", heroTorusOpacity: 0.26, heroTorusRoughness: 0.72, heroTorusMetalness: 0.15, heroBoxColor: "#0369a1", heroBoxOpacity: 0.22, heroBoxRoughness: 0.75, heroBoxMetalness: 0.12 } });
function ym(i, e) {
  try {
    const t = new URL(String(i));
    return t.protocol !== "https:" || t.username || t.password || t.port || e && t.hostname !== e ? null : t.href;
  } catch {
    return null;
  }
}
const Ab = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Rb(i) {
  const e = ym(i, "github.com");
  if (!e) return null;
  try {
    const t = new URL(e).pathname.split("/").filter(Boolean);
    if (t.length !== 2) return null;
    const r = t[1].replace(/\.git$/i, ""), a = r ? r.toLowerCase() : "";
    return !a || Ab.has(a) ? null : a;
  } catch {
    return null;
  }
}
function Cb(i) {
  if (!i || typeof i != "string") return null;
  const e = new Date(i);
  if (Number.isNaN(e.getTime())) return null;
  try {
    return `Updated ${Eb.format(e)}`;
  } catch {
    return null;
  }
}
function vl(i) {
  return i === "light" ? "light" : "dark";
}
function bp(i) {
  const e = String(i || "#000000").replace("#", ""), t = e.length === 3 ? e[0] + e[0] + e[1] + e[1] + e[2] + e[2] : e.padEnd(6, "0").slice(0, 6), r = parseInt(t, 16);
  return { r: r >> 16 & 255, g: r >> 8 & 255, b: r & 255 };
}
function Xt(i, e, t) {
  return i + (e - i) * t;
}
function ca(i, e, t) {
  const r = bp(i), a = bp(e), s = Math.round(Xt(r.r, a.r, t)), n = Math.round(Xt(r.g, a.g, t)), o = Math.round(Xt(r.b, a.b, t));
  return `#${((1 << 24) + (s << 16) + (n << 8) + o).toString(16).slice(1)}`;
}
function Pb(i) {
  return 1 - Math.pow(1 - i, 3);
}
function di(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function Sm() {
  try {
    if (typeof window > "u" || !window.WebGLRenderingContext) return !1;
    const i = document.createElement("canvas");
    return !!(i.getContext("webgl2") || i.getContext("webgl") || i.getContext("experimental-webgl"));
  } catch {
    return !1;
  }
}
function xm() {
  try {
    if (typeof customElements > "u") return !1;
    for (const i of xb) i?.elementName && !customElements.get(i.elementName) && i.defineElement();
    return !!customElements.get("lume-scene");
  } catch {
    return !1;
  }
}
function qt(i, e = {}) {
  const t = document.createElement(i);
  for (const [r, a] of Object.entries(e)) a != null && t.setAttribute(r, String(a));
  return t;
}
const Mm = 5;
function Lb(i) {
  try {
    i && (i.backgroundOpacity = 0);
    const e = i?.glRenderer;
    if (!e) return !1;
    const t = Math.min(window.devicePixelRatio || 1, 1.5);
    return typeof e.setPixelRatio == "function" && e.setPixelRatio(t), typeof e.setClearColor == "function" && e.setClearColor(0, 0), e.shadowMap && (e.shadowMap.enabled = !1, e.shadowMap.autoUpdate = !1), !0;
  } catch {
    return !1;
  }
}
function bm(i) {
  if (!i || i.disposed) return;
  let e = 0;
  const t = () => {
    i.rendererRaf = 0, !i.disposed && (Lb(i.scene) || (e += 1, e < Mm && typeof requestAnimationFrame == "function" && (i.rendererRaf = requestAnimationFrame(t))));
  };
  t();
}
function Nb(i, e) {
  const t = i.shadowRoot?.querySelector("canvas");
  if (!t) return null;
  t.style.pointerEvents = "none";
  const r = () => {
    e();
  };
  return t.addEventListener("webglcontextlost", r, { once: !0 }), { canvas: t, handler: r };
}
function wm(i, e) {
  if (!i || i.disposed) return;
  let t = 0;
  const r = () => {
    if (i.canvasRaf = 0, i.disposed) return;
    const a = Nb(i.scene, e);
    if (a) {
      i.canvasBinding = a;
      return;
    }
    t += 1, t < Mm && typeof requestAnimationFrame == "function" && (i.canvasRaf = requestAnimationFrame(r));
  };
  r();
}
function wp(i, e) {
  if (!i?.el) return;
  const t = i.parent?.isConnected ? i.parent : e;
  t && (i.nextSibling && i.nextSibling.parentNode === t ? t.insertBefore(i.el, i.nextSibling) : t.appendChild(i.el));
}
function Ib(i = 14) {
  const e = document.createElementNS(Sp, "svg");
  e.setAttribute("viewBox", "0 0 24 24"), e.setAttribute("width", String(i)), e.setAttribute("height", String(i)), e.setAttribute("fill", "none"), e.setAttribute("stroke", "currentColor"), e.setAttribute("stroke-width", "2.2"), e.setAttribute("stroke-linecap", "round"), e.setAttribute("stroke-linejoin", "round"), e.setAttribute("aria-hidden", "true");
  const t = document.createElementNS(Sp, "path");
  return t.setAttribute("d", "M7 17L17 7M7 7h10v10"), e.appendChild(t), e;
}
function Db(i, e) {
  if (!i || typeof i != "object") return null;
  const t = Rb(e);
  if (!t || !Object.prototype.hasOwnProperty.call(i, t)) return null;
  const r = i[t];
  return r && typeof r == "object" ? r : null;
}
function Tm(i, e, t) {
  i.replaceChildren();
  const r = Db(t, e.repoUrl);
  if (!r) return;
  if (r.language && typeof r.language == "string") {
    const n = document.createElement("span");
    n.className = "telemetry-item";
    const o = document.createElement("span");
    o.className = "telemetry-dot", o.setAttribute("aria-hidden", "true");
    const u = Object.prototype.hasOwnProperty.call(Mp, r.language) ? Mp[r.language] : null;
    u && (o.style.backgroundColor = u);
    const l = document.createElement("span");
    l.textContent = r.language, n.append(o, l), i.appendChild(n);
  }
  const a = Cb(r.pushedAt);
  if (a) {
    const n = document.createElement("span");
    n.className = "telemetry-item telemetry-updated", n.textContent = a, i.appendChild(n);
  }
  const s = Number(r.stars);
  if (Number.isFinite(s) && s > 0) {
    const n = document.createElement("span");
    n.className = "telemetry-item telemetry-stars", n.textContent = `★ ${Math.floor(s)}`, n.setAttribute("aria-label", `${Math.floor(s)} GitHub stars`), i.appendChild(n);
  }
}
function Em(i) {
  return { ..._m[vl(i)] };
}
function Ob(i, e, t) {
  return { ambientColor: ca(i.ambientColor, e.ambientColor, t), ambientIntensity: Xt(i.ambientIntensity, e.ambientIntensity, t), keyColor: ca(i.keyColor, e.keyColor, t), keyIntensity: Xt(i.keyIntensity, e.keyIntensity, t), rimColor: ca(i.rimColor, e.rimColor, t), rimIntensity: Xt(i.rimIntensity, e.rimIntensity, t), coreSphereColor: ca(i.coreSphereColor, e.coreSphereColor, t), coreSphereOpacity: Xt(i.coreSphereOpacity, e.coreSphereOpacity, t), coreTorusColor: ca(i.coreTorusColor, e.coreTorusColor, t), coreTorusOpacity: Xt(i.coreTorusOpacity, e.coreTorusOpacity, t), heroTorusColor: ca(i.heroTorusColor, e.heroTorusColor, t), heroTorusOpacity: Xt(i.heroTorusOpacity, e.heroTorusOpacity, t), heroTorusRoughness: Xt(i.heroTorusRoughness, e.heroTorusRoughness, t), heroTorusMetalness: Xt(i.heroTorusMetalness, e.heroTorusMetalness, t), heroBoxColor: ca(i.heroBoxColor, e.heroBoxColor, t), heroBoxOpacity: Xt(i.heroBoxOpacity, e.heroBoxOpacity, t), heroBoxRoughness: Xt(i.heroBoxRoughness, e.heroBoxRoughness, t), heroBoxMetalness: Xt(i.heroBoxMetalness, e.heroBoxMetalness, t) };
}
function ul(i, e, t, r, a) {
  if (i) {
    i.setAttribute("color", e), i.setAttribute("material-opacity", t.toFixed(3)), typeof r == "number" && i.setAttribute("roughness", r.toFixed(2)), typeof a == "number" && i.setAttribute("metalness", a.toFixed(2));
    try {
      i.color = e, i.materialOpacity = t, typeof r == "number" && (i.roughness = r), typeof a == "number" && (i.metalness = a);
    } catch {
    }
  }
}
function vs(i, e, t) {
  if (i) {
    i.setAttribute("color", e), i.setAttribute("intensity", String(Math.round(t)));
    try {
      i.color = e, i.intensity = t;
    } catch {
    }
  }
}
let jr = "dark", si = null, Dt = null;
function Ub(i, e) {
  !i || i.disposed || (vs(i.ambientLight, e.ambientColor, e.ambientIntensity), vs(i.keyLight, e.keyColor, e.keyIntensity), vs(i.rimLight, e.rimColor, e.rimIntensity), ul(i.torus, e.heroTorusColor, e.heroTorusOpacity, e.heroTorusRoughness, e.heroTorusMetalness), ul(i.box, e.heroBoxColor, e.heroBoxOpacity, e.heroBoxRoughness, e.heroBoxMetalness));
}
function Tp(i) {
  if (!i || i.disposed) return;
  const e = i.container.clientWidth || 420, t = di(e, 320, 440), r = Math.round(di(t * 0.72, 240, 316)), a = Math.round(di(t * 0.94, 300, 404));
  i.portraitNode.setAttribute("size", `${r} ${r} 0`), i.portraitNode.setAttribute("position", "0 -36 16"), i.codeNode.setAttribute("size", `${a} 170 0`), i.codeNode.setAttribute("position", "12 138 56"), i.torus.setAttribute("size", `${Math.round(r * 0.76)} ${Math.round(r * 0.76)} 24`), i.box.setAttribute("size", "60 60 60");
}
function _u(i) {
  if (i.motorTask) {
    try {
      Qt.removeRenderTask(i.motorTask);
    } catch {
    }
    i.motorTask = null;
  }
}
function Am(i) {
  !i || i.disposed || i.paused || i.motorTask || (i.motorTask = Qt.addRenderTask(() => i.disposed || i.paused ? (_u(i), !1) : (i.curRotX = Xt(i.curRotX, i.targetRotX, 0.1), i.curRotY = Xt(i.curRotY, i.targetRotY, 0.1), i.curLightX = Xt(i.curLightX, i.targetLightX, 0.12), i.curLightY = Xt(i.curLightY, i.targetLightY, 0.12), i.deskRig.setAttribute("rotation", `${i.curRotX.toFixed(2)} ${i.curRotY.toFixed(2)} 0`), i.keyLight.setAttribute("position", `${i.curLightX.toFixed(1)} ${i.curLightY.toFixed(1)} 280`), i.accentAngle = (i.accentAngle + 0.14) % 360, i.torus.setAttribute("rotation", `18 ${(i.accentAngle * 0.6).toFixed(2)} ${(i.accentAngle * 0.25).toFixed(2)}`), i.box.setAttribute("rotation", `${(22 + Math.sin(i.accentAngle * 0.02) * 8).toFixed(2)} ${(i.accentAngle * 0.8).toFixed(2)} 14`), !0)));
}
function qb(i = {}) {
  const { container: e, restoreParent: t, theme: r, onContextLost: a } = i;
  if (!e || !(e instanceof HTMLElement)) return { ok: !1, reason: "invalid-container" };
  if (si && !si.disposed && si.container === e) return r && Pm(r), { ok: !0 };
  if (si && Bh(), !Sm() || !xm()) return { ok: !1, reason: "webgl-unavailable" };
  const s = t || e.querySelector(".portrait-stage"), n = e.querySelector(".portrait-frame") || s?.querySelector(".portrait-frame"), o = e.querySelector(".code-card") || s?.querySelector(".code-card");
  if (!s || !n || !o) return { ok: !1, reason: "invalid-container" };
  jr = vl(r ?? jr);
  const u = Em(jr), l = { el: n, parent: n.parentNode, nextSibling: n.nextSibling, margin: n.style.margin }, c = { el: o, parent: o.parentNode, nextSibling: o.nextSibling, margin: o.style.margin, marginTop: o.style.marginTop, marginLeft: o.style.marginLeft, marginRight: o.style.marginRight }, h = qt("lume-scene", { webgl: "true", "shadowmap-type": "none", perspective: "1000", "swap-layers": "true", "background-opacity": "0" }), p = qt("lume-ambient-light", { color: u.ambientColor, intensity: String(u.ambientIntensity), "cast-shadow": "false", "aria-hidden": "true" }), m = qt("lume-point-light", { color: u.keyColor, intensity: String(Math.round(u.keyIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "120 -90 280", "aria-hidden": "true" }), g = qt("lume-point-light", { color: u.rimColor, intensity: String(Math.round(u.rimIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "-220 140 -60", "aria-hidden": "true" }), v = qt("lume-element3d", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 0 0", rotation: "0 0 0" }), d = qt("lume-torus", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "-115 -105 -125", rotation: "18 24 0", size: "216 216 24", "tube-thickness": "0.045", color: u.heroTorusColor, "material-opacity": u.heroTorusOpacity.toFixed(3), roughness: u.heroTorusRoughness.toFixed(2), metalness: u.heroTorusMetalness.toFixed(2), "cast-shadow": "false", "receive-shadow": "false", "aria-hidden": "true" }), f = qt("lume-box", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "138 22 -168", rotation: "22 -30 14", size: "60 60 60", color: u.heroBoxColor, "material-opacity": u.heroBoxOpacity.toFixed(3), roughness: u.heroBoxRoughness.toFixed(2), metalness: u.heroBoxMetalness.toFixed(2), "cast-shadow": "false", "receive-shadow": "false", "aria-hidden": "true" }), y = qt("lume-element3d", { class: "hero-portrait-mount", "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 -36 16", size: "300 300 0" }), E = qt("lume-element3d", { class: "hero-code-mount", "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "12 138 56", size: "390 170 0" });
  n.style.margin = "0", o.style.margin = "0", y.appendChild(n), E.appendChild(o), v.append(d, f, y, E), h.append(p, m, g, v), e.classList.add("is-lume-mounted"), e.appendChild(h);
  const S = { disposed: !1, paused: !1, container: e, originParent: s, scene: h, ambientLight: p, keyLight: m, rimLight: g, deskRig: v, torus: d, box: f, portraitNode: y, codeNode: E, savedPortrait: l, savedCodeCard: c, palette: u, themeRaf: 0, rendererRaf: 0, canvasRaf: 0, canvasBinding: null, motorTask: null, resizeObserver: null, pointerTarget: e.closest(".hero") || e, onPointerMove: null, onPointerLeave: null, onContextLost: typeof a == "function" ? a : null, curRotX: 0, curRotY: 0, targetRotX: 0, targetRotY: 0, curLightX: 120, curLightY: -90, targetLightX: 120, targetLightY: -90, accentAngle: 0 };
  return si = S, Tp(S), bm(S), wm(S, () => {
    if (S.disposed) return;
    const T = S.onContextLost;
    Bh(), T && T("hero");
  }), S.onPointerMove = (T) => {
    if (S.disposed || S.paused) return;
    const b = S.pointerTarget.getBoundingClientRect();
    if (!b.width || !b.height) return;
    const _ = di((T.clientX - b.left) / b.width, 0, 1) * 2 - 1, w = di((T.clientY - b.top) / b.height, 0, 1) * 2 - 1;
    S.targetRotY = _ * xp, S.targetRotX = -w * xp, S.targetLightX = _ * 240, S.targetLightY = w * 180;
  }, S.onPointerLeave = () => {
    S.disposed || (S.targetRotX = 0, S.targetRotY = 0, S.targetLightX = 120, S.targetLightY = -90);
  }, S.pointerTarget.addEventListener("pointermove", S.onPointerMove, { passive: !0 }), S.pointerTarget.addEventListener("pointerleave", S.onPointerLeave, { passive: !0 }), typeof ResizeObserver == "function" && (S.resizeObserver = new ResizeObserver(() => {
    Tp(S);
  }), S.resizeObserver.observe(e)), Am(S), { ok: !0 };
}
function Yb(i) {
  !si || si.disposed || (si.paused = !!i, si.paused ? _u(si) : Am(si));
}
function Bh() {
  const i = si;
  if (!i || i.disposed) return;
  i.disposed = !0, si = null, i.pointerTarget && i.onPointerMove && i.pointerTarget.removeEventListener("pointermove", i.onPointerMove), i.pointerTarget && i.onPointerLeave && i.pointerTarget.removeEventListener("pointerleave", i.onPointerLeave), i.canvasBinding && (i.canvasBinding.canvas.removeEventListener("webglcontextlost", i.canvasBinding.handler), i.canvasBinding = null), i.resizeObserver && (i.resizeObserver.disconnect(), i.resizeObserver = null), _u(i), i.themeRaf && cancelAnimationFrame(i.themeRaf), i.rendererRaf && cancelAnimationFrame(i.rendererRaf), i.canvasRaf && cancelAnimationFrame(i.canvasRaf);
  const { savedPortrait: e, savedCodeCard: t, originParent: r, container: a, scene: s } = i;
  t?.el && (t.el.style.margin = t.margin || "", t.el.style.marginTop = t.marginTop || "", t.el.style.marginLeft = t.marginLeft || "", t.el.style.marginRight = t.marginRight || "", wp(t, r)), e?.el && (e.el.style.margin = e.margin || "", wp(e, r)), a.classList.remove("is-lume-mounted");
  const n = s?.glRenderer;
  s?.remove();
  try {
    n?.dispose?.();
  } catch {
  }
}
function Fb(i, e) {
  !i || i.disposed || (vs(i.ambientLight, e.ambientColor, e.ambientIntensity), vs(i.keyLight, e.keyColor, e.keyIntensity), vs(i.rimLight, e.rimColor, e.rimIntensity), ul(i.coreSphere, e.coreSphereColor, e.coreSphereOpacity, 0.78, 0.1), ul(i.coreTorus, e.coreTorusColor, e.coreTorusOpacity, 0.7, 0.18));
}
function As(i) {
  const e = i ? i.projects.length : 0;
  if (!i || e === 0) return { activeIndex: -1, count: 0, project: null };
  const t = di(i.activeIndex, 0, e - 1);
  return { activeIndex: t, count: e, project: i.projects[t] || null };
}
function kb(i, e, t) {
  if (t <= 1) return 0;
  if (t === 2) return i === e ? 0 : 1;
  const r = Math.abs(i - e);
  return Math.min(r, t - r);
}
function _l(i) {
  const e = i.projects.length;
  return e <= 1 ? 0 : e === 2 ? i.activeIndex === 0 ? 30 : -30 : -i.activeIndex * (360 / e);
}
function Bb(i, e) {
  let t = (i - e + 540) % 360 - 180;
  return t < -180 && (t += 360), t;
}
function Rm(i) {
  if (!i || i.disposed) return;
  const e = i.container.clientWidth || 720, t = i.container.clientHeight || 460, r = Math.round(di(e * 0.68, 260, 390)), a = Math.round(di(t - 64, 340, 392)), s = i.projects.length;
  i.cardWidth = r, i.cardHeight = a, i.container.classList.toggle("is-single", s <= 1);
  const n = Math.round(Math.min(r * 0.42, 148)), o = Math.round(Math.min(r * 0.62, 214));
  if (i.coreSphere.setAttribute("size", `${n} ${n} ${n}`), i.coreTorus.setAttribute("size", `${o} ${o} 10`), s === 0) {
    i.coreGroup.setAttribute("visible", "false"), i.radius = 0;
    return;
  }
  if (i.coreGroup.setAttribute("visible", "true"), s === 1) {
    i.radius = 0, i.coreGroup.setAttribute("position", "0 0 -180");
    const h = i.items[0];
    h && (h.node.setAttribute("size", `${r} ${a} 0`), h.node.setAttribute("position", "0 0 90"), h.node.setAttribute("rotation", "0 0 0"));
    return;
  }
  if (s === 2) {
    const h = Math.round(di(r * 0.88, 250, 340));
    i.radius = h, i.coreGroup.setAttribute("position", "0 0 -150");
    const p = [-30, 30];
    i.items.forEach((m, g) => {
      const v = p[g], d = v * Math.PI / 180, f = Math.sin(d) * h, y = Math.cos(d) * h - h * 0.78;
      m.node.setAttribute("size", `${r} ${a} 0`), m.node.setAttribute("position", `${f.toFixed(1)} 0 ${y.toFixed(1)}`), m.node.setAttribute("rotation", `0 ${v} 0`);
    });
    return;
  }
  const u = (r + 44) / (2 * Math.sin(Math.PI / s)), l = Math.round(di(Math.max(r * 0.9, u), 260, 470));
  i.radius = l, i.coreGroup.setAttribute("position", `0 0 ${Math.round(-l * 0.25)}`);
  const c = 360 / s;
  i.items.forEach((h, p) => {
    const m = p * c, g = m * Math.PI / 180, v = Math.sin(g) * l, d = Math.cos(g) * l;
    h.node.setAttribute("size", `${r} ${a} 0`), h.node.setAttribute("position", `${v.toFixed(1)} 0 ${d.toFixed(1)}`), h.node.setAttribute("rotation", `0 ${m.toFixed(2)} 0`);
  }), i.ring.setAttribute("position", `0 0 ${Math.round(-l + 44)}`);
}
function yl(i) {
  const e = i.projects.length;
  i.items.forEach((t, r) => {
    const a = kb(r, i.activeIndex, e), s = t.card, n = a === 0, o = a === 1;
    s.classList.toggle("is-active", n), s.classList.toggle("is-flank", !n && o), s.classList.toggle("is-rear", !n && !o), n ? (s.removeAttribute("aria-hidden"), s.inert = !1, t.node.style.zIndex = "10") : (s.setAttribute("aria-hidden", "true"), s.inert = !0, t.node.style.zIndex = o ? "5" : "1");
  });
}
function yu(i) {
  if (i.ringRaf && (cancelAnimationFrame(i.ringRaf), i.ringRaf = 0), i.motorTask) {
    try {
      Qt.removeRenderTask(i.motorTask);
    } catch {
    }
    i.motorTask = null;
  }
}
function _s(i) {
  const e = i.projects.length;
  if (e <= 1) {
    i.ring.setAttribute("rotation", "0 0 0"), i.ring.setAttribute("position", "0 0 0");
    return;
  }
  if (e === 2) {
    i.ring.setAttribute("position", "0 0 20"), i.ring.setAttribute("rotation", `0 ${i.currentAngle.toFixed(2)} 0`);
    return;
  }
  i.ring.setAttribute("rotation", `0 ${i.currentAngle.toFixed(2)} 0`);
}
function Sl(i, e = !1) {
  if (!i || i.disposed) return;
  if (e || i.paused) {
    i.currentAngle = i.targetAngle, _s(i);
    return;
  }
  if (i.ringRaf) return;
  const t = () => {
    if (i.disposed || i.paused) {
      i.ringRaf = 0;
      return;
    }
    const r = i.projects.length >= 3 ? Bb(i.targetAngle, i.currentAngle) : i.targetAngle - i.currentAngle;
    if (Math.abs(r) < 0.08) {
      i.currentAngle = i.targetAngle, _s(i), i.ringRaf = 0;
      return;
    }
    i.currentAngle += r * wb, _s(i), i.ringRaf = requestAnimationFrame(t);
  };
  i.ringRaf = requestAnimationFrame(t);
}
function zh(i) {
  !i || i.disposed || i.paused || i.motorTask || (i.motorTask = Qt.addRenderTask(() => {
    if (i.disposed || i.paused) {
      if (i.motorTask) {
        try {
          Qt.removeRenderTask(i.motorTask);
        } catch {
        }
        i.motorTask = null;
      }
      return !1;
    }
    return i.coreAngle = (i.coreAngle + 0.12) % 360, i.coreSphere.setAttribute("rotation", `12 ${i.coreAngle.toFixed(2)} 0`), i.coreTorus.setAttribute("rotation", `66 ${(i.coreAngle * 0.45).toFixed(2)} ${(i.coreAngle * 0.7).toFixed(2)}`), !0;
  }));
}
function zb(i, e, t) {
  const r = document.createElement("article");
  r.className = "carousel-monolith", r.setAttribute("data-project-id", e.id);
  const a = document.createElement("div");
  a.className = "project-card-top";
  const s = document.createElement("span");
  if (s.className = "project-meta", s.textContent = e.categoryLabel, a.appendChild(s), e.featured) {
    const d = document.createElement("span");
    d.className = "project-featured-tag", d.textContent = "Featured", a.appendChild(d);
  }
  r.appendChild(a);
  const n = document.createElement("h3");
  n.className = "project-title", n.textContent = e.title, r.appendChild(n);
  const o = document.createElement("p");
  o.className = "project-desc", o.textContent = e.summary, r.appendChild(o);
  const u = document.createElement("div");
  u.className = "project-telemetry monolith-telemetry", u.setAttribute("data-telemetry-slot", e.id), Tm(u, e, t), r.appendChild(u);
  const l = document.createElement("div");
  l.className = "project-tags";
  const c = Array.isArray(e.tags) ? e.tags : [], h = c.slice(0, Tb);
  for (const d of h) {
    const f = document.createElement("span");
    f.className = "project-tag", f.textContent = d, l.appendChild(f);
  }
  const p = c.length - h.length;
  if (p > 0) {
    const d = document.createElement("span");
    d.className = "project-tag-more", d.textContent = `+${p} more`, l.appendChild(d);
  }
  r.appendChild(l);
  const m = document.createElement("div");
  m.className = "project-actions";
  const g = ym(e.repoUrl, "github.com");
  if (g) {
    const d = document.createElement("a");
    d.className = "project-link", d.href = g, d.target = "_blank", d.rel = "noopener noreferrer";
    const f = document.createElement("span");
    f.textContent = "Source", d.append(f, Ib(14)), m.appendChild(d);
  }
  const v = document.createElement("button");
  return v.type = "button", v.className = "details-btn", v.setAttribute("data-open-modal", e.id), v.textContent = "Details →", v.addEventListener("click", (d) => {
    if (i.suppressClick) {
      d.preventDefault(), d.stopPropagation();
      return;
    }
    i.onOpenModal && i.onOpenModal(e.id, v);
  }), m.appendChild(v), r.appendChild(m), { card: r, telemetrySlot: u };
}
function Hb(i, e, t) {
  i.projects = e.slice(), i.telemetryMap = t || null, i.items.forEach((r, a) => {
    Tm(r.telemetrySlot, i.projects[a], i.telemetryMap);
  });
}
function Cm(i, e, t, r = 0) {
  i.ring.replaceChildren(), i.items = [], i.projects = Array.isArray(e) ? e.slice() : [], i.telemetryMap = t || null;
  const a = i.projects.length;
  i.activeIndex = a > 0 ? di(r, 0, a - 1) : -1, i.projects.forEach((s) => {
    const n = qt("lume-element3d", { class: "carousel-monolith-node", "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5" }), { card: o, telemetrySlot: u } = zb(i, s, i.telemetryMap);
    n.appendChild(o), i.ring.appendChild(n), i.items.push({ id: s.id, node: n, card: o, telemetrySlot: u });
  }), Rm(i), yl(i), i.targetAngle = _l(i), i.currentAngle = i.targetAngle, _s(i);
}
function Cn(i) {
  !i || i.disposed || !i.onActiveChange || i.onActiveChange(As(i));
}
function $b(i = {}) {
  const { container: e, projects: t = [], telemetryMap: r = null, theme: a, initialIndex: s = 0, onActiveChange: n, onOpenModal: o, onContextLost: u } = i;
  if (!e || !(e instanceof HTMLElement)) return { ok: !1, reason: "invalid-container" };
  if (Dt && !Dt.disposed && Dt.container === e) return a && Pm(a), Gb(t, r), { ok: !0 };
  if (Dt && Hh(), !Sm() || !xm()) return { ok: !1, reason: "webgl-unavailable" };
  jr = vl(a ?? jr);
  const l = Em(jr), c = qt("lume-scene", { webgl: "true", "shadowmap-type": "none", perspective: "1100", "swap-layers": "true", "background-opacity": "0" });
  c.style.touchAction = "pan-y";
  const h = qt("lume-ambient-light", { color: l.ambientColor, intensity: String(l.ambientIntensity), "cast-shadow": "false", "aria-hidden": "true" }), p = qt("lume-point-light", { color: l.keyColor, intensity: String(Math.round(l.keyIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "180 -140 340", "aria-hidden": "true" }), m = qt("lume-point-light", { color: l.rimColor, intensity: String(Math.round(l.rimIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "-240 120 -80", "aria-hidden": "true" }), g = qt("lume-element3d", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 0 -100", "aria-hidden": "true" }), v = qt("lume-sphere", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", size: "140 140 140", wireframe: "true", color: l.coreSphereColor, "material-opacity": l.coreSphereOpacity.toFixed(3), roughness: "0.78", metalness: "0.10", "cast-shadow": "false", "receive-shadow": "false" }), d = qt("lume-torus", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", size: "204 204 10", "tube-thickness": "0.02", rotation: "66 0 0", color: l.coreTorusColor, "material-opacity": l.coreTorusOpacity.toFixed(3), roughness: "0.70", metalness: "0.18", "cast-shadow": "false", "receive-shadow": "false" });
  g.append(v, d);
  const f = qt("lume-element3d", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 0 0", rotation: "0 0 0" });
  c.append(h, p, m, g, f), e.replaceChildren(c);
  const y = { disposed: !1, paused: !1, container: e, scene: c, ambientLight: h, keyLight: p, rimLight: m, coreGroup: g, coreSphere: v, coreTorus: d, ring: f, projects: [], items: [], telemetryMap: r, activeIndex: 0, radius: 360, cardWidth: 340, cardHeight: 370, currentAngle: 0, targetAngle: 0, coreAngle: 0, palette: l, themeRaf: 0, ringRaf: 0, rendererRaf: 0, canvasRaf: 0, canvasBinding: null, motorTask: null, resizeObserver: null, onActiveChange: typeof n == "function" ? n : null, onOpenModal: typeof o == "function" ? o : null, onContextLost: typeof u == "function" ? u : null, pointerId: null, dragStartX: 0, dragStartY: 0, dragStartAngle: 0, dragging: !1, suppressClick: !1, clickResetTimer: 0, onPointerDown: null, onPointerMove: null, onPointerUp: null, onPointerCancel: null };
  Dt = y, Cm(y, t, r, s), bm(y), wm(y, () => {
    if (y.disposed) return;
    const S = y.onContextLost;
    Hh(), S && S("carousel");
  }), y.onPointerDown = (S) => {
    y.disposed || y.paused || y.projects.length <= 1 || S.button !== void 0 && S.button !== 0 || (y.pointerId = S.pointerId, y.dragStartX = S.clientX, y.dragStartY = S.clientY, y.dragStartAngle = y.currentAngle, y.dragging = !1, y.suppressClick = !1);
  }, y.onPointerMove = (S) => {
    if (y.disposed || y.paused || y.pointerId !== S.pointerId) return;
    const T = S.clientX - y.dragStartX, b = S.clientY - y.dragStartY;
    if (!y.dragging) {
      if (Math.abs(T) < Mb) return;
      if (Math.abs(b) > Math.abs(T)) {
        y.pointerId = null;
        return;
      }
      y.dragging = !0, y.suppressClick = !0, e.classList.add("is-dragging"), yu(y);
      try {
        e.setPointerCapture(S.pointerId);
      } catch {
      }
    }
    const _ = 120 / Math.max(e.clientWidth || 360, 260);
    y.projects.length === 2 ? y.currentAngle = di(y.dragStartAngle + T * _, -48, 48) : y.currentAngle = y.dragStartAngle + T * _, _s(y);
  };
  const E = (S) => {
    if (y.pointerId !== S.pointerId) return;
    const T = y.dragging, b = S.clientX - y.dragStartX;
    y.pointerId = null, y.dragging = !1, e.classList.remove("is-dragging");
    try {
      e.hasPointerCapture?.(S.pointerId) && e.releasePointerCapture(S.pointerId);
    } catch {
    }
    if (!T) return;
    const _ = y.projects.length;
    if (_ === 2) b < -36 ? y.activeIndex = 1 : b > 36 && (y.activeIndex = 0);
    else if (_ >= 3) {
      const w = 360 / _, U = Math.round(-y.currentAngle / w);
      y.activeIndex = (U % _ + _) % _;
    }
    y.targetAngle = _l(y), yl(y), Sl(y), zh(y), Cn(y), y.clickResetTimer && clearTimeout(y.clickResetTimer), y.clickResetTimer = setTimeout(() => {
      y.clickResetTimer = 0, y.disposed || (y.suppressClick = !1);
    }, 0);
  };
  return y.onPointerUp = E, y.onPointerCancel = E, e.addEventListener("pointerdown", y.onPointerDown), e.addEventListener("pointermove", y.onPointerMove), e.addEventListener("pointerup", y.onPointerUp), e.addEventListener("pointercancel", y.onPointerCancel), typeof ResizeObserver == "function" && (y.resizeObserver = new ResizeObserver(() => {
    Rm(y), _s(y);
  }), y.resizeObserver.observe(e)), zh(y), Cn(y), { ok: !0 };
}
function Gb(i = [], e = null) {
  const t = Dt;
  if (!t || t.disposed) return { activeIndex: -1, count: 0, project: null };
  const r = Array.isArray(i) ? i : [];
  if (r.length === t.projects.length && r.every((s, n) => s && t.projects[n] && s.id === t.projects[n].id)) return Hb(t, r, e), As(t);
  Cm(t, r, e, 0);
  const a = As(t);
  return Cn(t), a;
}
function Zb(i = 0) {
  const e = Dt;
  if (!e || e.disposed || e.projects.length === 0) return { activeIndex: -1, count: 0, project: null };
  const t = e.projects.length, r = Number(i) || 0;
  if (t === 1 || r === 0) return As(e);
  t === 2 ? e.activeIndex = di(e.activeIndex + r, 0, 1) : e.activeIndex = ((e.activeIndex + r) % t + t) % t, e.targetAngle = _l(e), yl(e), Sl(e);
  const a = As(e);
  return Cn(e), a;
}
function Jb(i = 0) {
  const e = Dt;
  if (!e || e.disposed || e.projects.length === 0) return { activeIndex: -1, count: 0, project: null };
  e.activeIndex = di(Math.floor(Number(i) || 0), 0, e.projects.length - 1), e.targetAngle = _l(e), yl(e), Sl(e);
  const t = As(e);
  return Cn(e), t;
}
function Kb(i) {
  !Dt || Dt.disposed || (Dt.paused = !!i, Dt.paused ? yu(Dt) : (Sl(Dt), zh(Dt)));
}
function Hh() {
  const i = Dt;
  if (!i || i.disposed) return;
  i.disposed = !0, Dt = null;
  const { container: e, scene: t } = i;
  e && (i.onPointerDown && e.removeEventListener("pointerdown", i.onPointerDown), i.onPointerMove && e.removeEventListener("pointermove", i.onPointerMove), i.onPointerUp && e.removeEventListener("pointerup", i.onPointerUp), i.onPointerCancel && e.removeEventListener("pointercancel", i.onPointerCancel), e.classList.remove("is-dragging", "is-single")), i.canvasBinding && (i.canvasBinding.canvas.removeEventListener("webglcontextlost", i.canvasBinding.handler), i.canvasBinding = null), i.resizeObserver && (i.resizeObserver.disconnect(), i.resizeObserver = null), yu(i), i.themeRaf && cancelAnimationFrame(i.themeRaf), i.rendererRaf && cancelAnimationFrame(i.rendererRaf), i.canvasRaf && cancelAnimationFrame(i.canvasRaf), i.clickResetTimer && (clearTimeout(i.clickResetTimer), i.clickResetTimer = 0);
  const r = t?.glRenderer;
  t?.remove();
  try {
    r?.dispose?.();
  } catch {
  }
}
function Ep(i, e, t) {
  if (!i || i.disposed) return;
  i.themeRaf && (cancelAnimationFrame(i.themeRaf), i.themeRaf = 0);
  const r = { ...i.palette };
  if (i.paused) {
    i.palette = { ...e }, t(i, i.palette);
    return;
  }
  const a = performance.now(), s = (n) => {
    if (i.disposed) {
      i.themeRaf = 0;
      return;
    }
    const o = di((n - a) / bb, 0, 1), u = Pb(o);
    i.palette = Ob(r, e, u), t(i, i.palette), o < 1 ? i.themeRaf = requestAnimationFrame(s) : i.themeRaf = 0;
  };
  i.themeRaf = requestAnimationFrame(s);
}
function Pm(i) {
  jr = vl(i);
  const e = _m[jr];
  si && !si.disposed && Ep(si, e, Ub), Dt && !Dt.disposed && Ep(Dt, e, Fb);
}
function Qb() {
  Bh(), Hh();
}
export {
  Qb as destroy,
  Hh as destroyCarousel,
  Bh as destroyHero,
  Jb as goToProject,
  $b as initCarouselScene,
  qb as initHeroScene,
  Kb as setCarouselPaused,
  Yb as setHeroPaused,
  Zb as stepCarousel,
  Gb as updateProjects,
  Pm as updateTheme
};
