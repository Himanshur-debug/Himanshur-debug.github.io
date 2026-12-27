var Ap = Object.defineProperty, fc = (i) => {
  throw TypeError(i);
}, Cp = (i, e, t) => e in i ? Ap(i, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : i[e] = t, ae = (i, e, t) => Cp(i, typeof e != "symbol" ? e + "" : e, t), mc = (i, e, t) => e.has(i) || fc("Cannot " + t), wr = (i, e) => Object(e) !== e ? fc('Cannot use the "in" operator on this value') : i.has(e), P = (i, e, t) => (mc(i, e, "read from private field"), t ? t.call(i) : e.get(i)), we = (i, e, t) => e.has(i) ? fc("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(i) : e.set(i, t), le = (i, e, t, r) => (mc(i, e, "write to private field"), r ? r.call(i, t) : e.set(i, t), t), Pe = (i, e, t) => (mc(i, e, "access private method"), t), Pp = (i, e, t, r) => ({ set _(n) {
  le(i, e, n, t);
}, get _() {
  return P(i, e, r);
} }), Ta, Hr, Ii, Wr, mr, Ki, ga, va, Is, Vr, hl, Vc, jc, Xc, qc, Yc, _a, Uu, Iu, Ms, oa, fi, ys, ul, dl, Ui, Ou, Fu, co, ho, $c, Kc, pl, wi, gr, bs, ws, Es, xa, Ln, Os, fl, Un, Sa, Mr, zu, Bu, Ma;
class Lp {
  constructor() {
    we(this, Vr), we(this, Ta, /* @__PURE__ */ new Set()), we(this, Hr, !1), we(this, Ii, 0), we(this, Wr, 0), we(this, mr, []), we(this, Ki, /* @__PURE__ */ new Set()), we(this, ga, /* @__PURE__ */ new Set()), we(this, va, /* @__PURE__ */ new Set()), we(this, Is, globalThis.requestAnimationFrame?.bind(globalThis));
  }
  addRenderTask(e) {
    if (typeof e != "function") throw new Error("Render task must be a function.");
    return P(this, mr).includes(e) || (P(this, mr).push(e), le(this, Wr, P(this, Wr) + 1), P(this, Hr) || Pe(this, Vr, hl).call(this)), e;
  }
  removeRenderTask(e) {
    const t = P(this, mr).indexOf(e);
    t != -1 && (P(this, mr).splice(t, 1), le(this, Wr, P(this, Wr) - 1), t <= P(this, Ii) && le(this, Ii, P(this, Ii) - 1));
  }
  once(e, t = !0) {
    if (!(!t && P(this, Ta).has(e))) return P(this, Ta).add(e), this.addRenderTask((r, n) => (e(r, n), !1));
  }
  needsUpdate(e) {
    P(this, Ki).has(e) && P(this, Ki).delete(e), P(this, Ki).add(e), Pe(this, Vr, hl).call(this);
  }
  willUpdate(e) {
    return P(this, Ki).has(e);
  }
  setFrameRequester(e) {
    le(this, Is, e);
  }
}
Ta = /* @__PURE__ */ new WeakMap(), Hr = /* @__PURE__ */ new WeakMap(), Ii = /* @__PURE__ */ new WeakMap(), Wr = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), ga = /* @__PURE__ */ new WeakMap(), va = /* @__PURE__ */ new WeakMap(), Is = /* @__PURE__ */ new WeakMap(), Vr = /* @__PURE__ */ new WeakSet(), hl = async function() {
  if (document.readyState === "loading" && await new Promise((e) => setTimeout(e)), P(this, Hr)) return;
  le(this, Hr, !0);
  let i = performance.now();
  for (; P(this, Hr); ) {
    const e = await Pe(this, Vr, Vc).call(this), t = e - i;
    Pe(this, Vr, jc).call(this, e, t), P(this, Ta).clear(), await null, Pe(this, Vr, Xc).call(this, e, t), P(this, mr).length || le(this, Hr, !1), i = e;
  }
}, Vc = function() {
  return new Promise((i) => P(this, Is).call(this, i));
}, jc = function(i, e) {
  for (le(this, Ii, 0); P(this, Ii) < P(this, Wr); le(this, Ii, P(this, Ii) + 1)) {
    const t = P(this, mr)[P(this, Ii)];
    t(i, e) === !1 && this.removeRenderTask(t);
  }
}, Xc = function(i, e) {
  if (P(this, Ki).size !== 0) {
    for (const t of P(this, Ki)) t.update(i, e), Dp(t) || P(this, va).add(t), t.scene && P(this, ga).add(t.scene);
    P(this, Ki).clear();
    for (const t of P(this, va)) t.updateWorldMatrices();
    P(this, va).clear();
    for (const t of P(this, ga)) t.drawScene();
    P(this, ga).clear();
  }
};
const ti = new Lp();
function Dp(i) {
  let e = i.composedSceneGraphParent;
  for (; e; ) {
    if (ti.willUpdate(e)) return !0;
    e = e.composedSceneGraphParent;
  }
  return !1;
}
const Np = (i, e) => i === e, Ba = Symbol("solid-proxy"), Jc = { equals: Np };
let ku = qu;
const Ar = 1, Fs = 2, Gu = { owned: null, cleanups: null, context: null, owner: null };
var _t = null;
let uo = null;
let vt = null, Xt = null, tr = null, eo = 0;
function gc(i, e) {
  const t = vt, r = _t, n = i.length === 0, a = e === void 0 ? r : e, s = n ? Gu : { owned: null, cleanups: null, context: a ? a.context : null, owner: a }, o = n ? i : () => i(Up(s));
  _t = s, vt = null;
  try {
    return Kr(o, !0);
  } finally {
    vt = t, _t = r;
  }
}
function Up(i) {
  return () => gi(() => Ca(i));
}
function to(i, e) {
  e = e ? Object.assign({}, Jc, e) : Jc;
  const t = { value: i, observers: null, observerSlots: null, comparator: e.equals || void 0 }, r = (n) => (typeof n == "function" && (n = n(t.value)), ju(t, n));
  return [Op.bind(t), r];
}
function ml(i, e, t) {
  const r = Xu(i, e, !1, Ar);
  io(r);
}
function At(i, e, t) {
  ku = Bp;
  const r = Xu(i, e, !1, Ar);
  r.user = !0, tr ? tr.push(r) : io(r);
}
function Ip(i) {
  return Kr(i, !1);
}
function gi(i) {
  if (vt === null) return i();
  const e = vt;
  vt = null;
  try {
    return i();
  } finally {
    vt = e;
  }
}
function vr(i) {
  return _t === null || (_t.cleanups === null ? _t.cleanups = [i] : _t.cleanups.push(i)), i;
}
function Hu() {
  return vt;
}
function zs() {
  return _t;
}
function Wu(i, e) {
  const t = _t, r = vt;
  _t = i, vt = null;
  try {
    return Kr(e, !0);
  } catch (n) {
    vc(n);
  } finally {
    _t = t, vt = r;
  }
}
function Vu(i) {
  i.observerSlots = i.observers.map((e, t) => {
    const r = e.sources;
    if (!r) return -1;
    for (let n = r.length - 1; n >= 0; n--) if (r[n] === i && e.sourceSlots && e.sourceSlots[n] === t) return n;
    return r.lastIndexOf(i);
  });
}
function Op() {
  if (this.sources && this.state) if (this.state === Ar) io(this);
  else {
    const i = Xt;
    Xt = null, Kr(() => ks(this), !1), Xt = i;
  }
  if (vt) {
    const i = this.observers;
    if (!i || i[i.length - 1] !== vt) {
      const e = i ? i.length : 0;
      if (vt.sources) vt.sources.push(this), vt.sourceSlots.push(e);
      else {
        const t = [this], r = [e];
        vt.sources = t, vt.sourceSlots = r;
      }
      if (i) (!this.observerSlots || this.observerSlots.length !== i.length) && Vu(this), i.push(vt), this.observerSlots.push(vt.sources.length - 1);
      else {
        const t = [vt], r = [vt.sources.length - 1];
        this.observers = t, this.observerSlots = r;
      }
    }
  }
  return this.value;
}
function ju(i, e, t) {
  let r = i.value;
  return (!i.comparator || !i.comparator(r, e)) && (i.value = e, i.observers && i.observers.length && Kr(() => {
    for (let n = 0; n < i.observers.length; n += 1) {
      const a = i.observers[n], s = uo && uo.running;
      s && uo.disposed.has(a), (s ? !a.tState : !a.state) && (a.pure ? Xt.push(a) : tr.push(a), a.observers && Yu(a)), s || (a.state = Ar);
    }
    if (Xt.length > 1e6) throw Xt = [], new Error();
  }, !1)), e;
}
function io(i) {
  if (!i.fn) return;
  Ca(i, !0);
  const e = eo;
  Fp(i, i.value, e);
}
function Fp(i, e, t) {
  let r;
  const n = _t, a = vt;
  vt = _t = i;
  try {
    r = i.fn(e);
  } catch (s) {
    return i.pure && (i.state = Ar, i.owned && i.owned.forEach((o) => Ca(o)), i.owned = null), i.updatedAt = t + 1, vc(s);
  } finally {
    vt = a, _t = n;
  }
  (!i.updatedAt || i.updatedAt <= t) && (i.updatedAt != null && "observers" in i ? ju(i, r) : i.value = r, i.updatedAt = t);
}
function Xu(i, e, t, r = Ar, n) {
  const a = { fn: i, state: r, updatedAt: null, owned: null, sources: null, sourceSlots: null, cleanups: null, value: e, owner: _t, context: _t ? _t.context : null, pure: t };
  return _t === null || _t !== Gu && (_t.owned ? _t.owned.push(a) : _t.owned = [a]), a;
}
function Bs(i) {
  if (i.state === 0) return;
  if (i.state === Fs) return ks(i);
  if (i.suspense && gi(i.suspense.inFallback)) return i.suspense.effects.push(i);
  const e = [i];
  for (; (i = i.owner) && (!i.updatedAt || i.updatedAt < eo); ) i.state && e.push(i);
  for (let t = e.length - 1; t >= 0; t--) if (i = e[t], i.state === Ar) io(i);
  else if (i.state === Fs) {
    const r = Xt;
    Xt = null, Kr(() => ks(i, e[0]), !1), Xt = r;
  }
}
function Kr(i, e) {
  if (Xt) return i();
  let t = !1;
  e || (Xt = []), tr ? t = !0 : tr = [], eo++;
  try {
    const r = i();
    return zp(t), r;
  } catch (r) {
    t || (tr = null), Xt = null, vc(r);
  }
}
function zp(i) {
  if (Xt && (qu(Xt), Xt = null), i) return;
  const e = tr;
  tr = null, e.length && Kr(() => ku(e), !1);
}
function qu(i) {
  for (let e = 0; e < i.length; e++) Bs(i[e]);
}
function Bp(i) {
  let e, t = 0;
  for (e = 0; e < i.length; e++) {
    const r = i[e];
    r.user ? i[t++] = r : Bs(r);
  }
  for (e = 0; e < t; e++) Bs(i[e]);
}
function ks(i, e) {
  i.state = 0;
  for (let t = 0; t < i.sources.length; t += 1) {
    const r = i.sources[t];
    if (r.sources) {
      const n = r.state;
      n === Ar ? r !== e && (!r.updatedAt || r.updatedAt < eo) && Bs(r) : n === Fs && ks(r, e);
    }
  }
}
function Yu(i) {
  for (let e = 0; e < i.observers.length; e += 1) {
    const t = i.observers[e];
    t.state || (t.state = Fs, t.pure ? Xt.push(t) : tr.push(t), t.observers && Yu(t));
  }
}
function Ca(i, e) {
  let t;
  if (i.sources) for (; i.sources.length; ) {
    const r = i.sources.pop(), n = i.sourceSlots.pop(), a = r.observers;
    if (a && a.length) {
      (!r.observerSlots || r.observerSlots.length !== a.length) && Vu(r);
      const s = a.pop(), o = r.observerSlots.pop();
      n < a.length && (s.sourceSlots[o] = n, a[n] = s, r.observerSlots[n] = o);
    }
    !e && (!a || a.length);
  }
  if (i.tOwned) {
    for (t = i.tOwned.length - 1; t >= 0; t--) Ca(i.tOwned[t]);
    delete i.tOwned;
  }
  if (i.owned) {
    for (t = i.owned.length - 1; t >= 0; t--) Ca(i.owned[t]);
    i.owned = null;
  }
  if (i.cleanups) {
    for (t = i.cleanups.length - 1; t >= 0; t--) i.cleanups[t]();
    i.cleanups = null;
  }
  i.state = 0;
}
function kp(i) {
  return i instanceof Error ? i : new Error(typeof i == "string" ? i : "Unknown error", { cause: i });
}
function vc(i, e = _t) {
  throw kp(i);
}
function _c(i, e) {
  let t = i, r;
  for (; t; ) {
    if (r = Object.getOwnPropertyDescriptor(t, e), r) return r.owner = t, r;
    t = t.__proto__;
  }
}
function Gp(i, e) {
  const [t, r] = to(i, e);
  return function(n) {
    return arguments.length === 0 ? t() : r(n);
  };
}
const po = /* @__PURE__ */ new WeakMap();
function Gs(i, e) {
  po.has(i) || po.set(i, /* @__PURE__ */ new Set()), po.get(i).add(e);
}
const Hs = /* @__PURE__ */ new WeakSet();
function $u(i, e, t) {
  let r = _c(i, e), n, a;
  const s = !!(r?.get || r?.set);
  if (r) {
    if (n = r.get, a = r.set, n && Hs.has(n)) return;
    if (s && !(n && a)) return Hp(e);
    if (!s) {
      if (!r.writable) return Wp(e);
      t = r.value;
    }
  }
  const o = /* @__PURE__ */ new WeakMap(), c = { configurable: !0, enumerable: r?.enumerable, get: s ? function() {
    return yr(this, o, t)(), n.call(this);
  } : function() {
    return yr(this, o, t)();
  }, set: s ? function(l) {
    a.call(this, l), Gs(this, e), yr(this, o, t)(typeof l == "function" ? () => l : l);
  } : function(l) {
    Gs(this, e), yr(this, o, t)(typeof l == "function" ? () => l : l);
  } };
  Hs.add(c.get), Object.defineProperty(i, e, c);
}
function yr(i, e, t) {
  let r = e.get(i);
  return r || e.set(i, r = Gp(t, { equals: !1 })), r;
}
function Hp(i) {
  console.warn(`Cannot signalify property named "${String(i)}" which had a getter or a setter, but not both. Reactivity on accessors works only when accessors have both get and set. Skipped.`);
}
function Wp(i) {
  console.warn(`The \`@signal\` decorator was used on a property named "${String(i)}" that is not writable. Reactivity is not enabled for non-writable properties.`);
}
let Pa = /* @__PURE__ */ new Map();
function Vp() {
  Pa = /* @__PURE__ */ new Map();
}
const jp = Symbol();
function Ti(i, e) {
  const { kind: t, name: r, metadata: n } = e, a = Pa;
  if (e.static) throw new Error("@signal is not supported on static fields yet.");
  if (Xp(a), t === "field") {
    if (e.private && r !== "#finalize") throw new Error("@signal is not supported on private fields yet.");
    return r === "#finalize" ? Pa = /* @__PURE__ */ new Map() : a.set(r, { initialValue: void 0, kind: t }), function(s) {
      if (r === "#finalize") {
        if (this[Ba]) return this;
        for (const [o, c] of a) {
          let l = c.initialValue;
          if (!Object.hasOwn(this, o)) throw new qp(o);
          $u(this, o, l);
        }
        return;
      }
      return a.get(r).initialValue = s, s;
    };
  } else if (t === "accessor") {
    const { get: s, set: o } = i, c = /* @__PURE__ */ new WeakMap();
    let l;
    const h = { init: function(u) {
      return l = u, u;
    }, get: function() {
      return yr(this, c, l)(), s.call(this);
    }, set: function(u) {
      o.call(this, u), Gs(this, r), yr(this, c, l)(typeof u == "function" ? () => u : u);
    } };
    return Hs.add(h.get), h;
  } else if (t === "getter" || t === "setter") {
    const s = i, o = jp;
    Object.hasOwn(n, "signalStoragesPerProp") || (n.signalStoragesPerProp = {});
    const c = n.signalStoragesPerProp;
    let l = c[r];
    l || (c[r] = l = /* @__PURE__ */ new WeakMap()), Object.hasOwn(n, "getterSetterPairs") || (n.getterSetterPairs = {});
    const h = n.getterSetterPairs;
    if (queueMicrotask(() => {
      if (h[r] !== 2) throw new Yp(r);
    }), t === "getter") {
      h[r] ?? (h[r] = 0), h[r]++;
      const u = function() {
        return yr(this, l, o)(), s.call(this);
      };
      return Hs.add(u), u;
    } else return h[r] ?? (h[r] = 0), h[r]++, function(u) {
      s.call(this, u), Gs(this, r), yr(this, l, o)(typeof u == "function" ? () => u : u);
    };
  } else throw new $p();
}
let fo = !1;
function Xp(i) {
  fo || (fo = !0, queueMicrotask(() => {
    if (fo = !1, i === Pa) throw new Error(`Stray @signal-decorated properties detected: ${Array.from(i.keys()).join(", ")}. Did you forget to use the \`@reactive\` decorator on a class that has properties decorated with \`@signal\`?`);
  }));
}
let qp = class extends Error {
  constructor(i) {
    super(`Property "${String(i)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(i)}" property decorated with \`@signal\`?`);
  }
}, Yp = class extends Error {
  constructor(i) {
    super(`Missing @signal decorator on setter or getter for property "${String(i)}". The @signal decorator will only work on a getter/setter pair with *both* getter and setter decorated with @signal.`);
  }
}, $p = class extends Error {
  constructor() {
    super("The @signal decorator is only for use on fields, getters, setters, and auto accessors.");
  }
};
const Zc = Object.prototype.hasOwnProperty;
function Ku(i, e) {
  if (typeof i != "function" || e && e.kind !== "class") throw new TypeError("The @reactive decorator is only for use on classes.");
  const t = i, r = Pa;
  Vp();
  class n extends t {
    constructor(...s) {
      let o;
      if (Hu() ? gi(() => o = Reflect.construct(t, s, new.target)) : (super(...s), o = this), o[Ba]) return o;
      for (const [c, l] of r) {
        let h = l.initialValue;
        if (!(Zc.call(o, c) || Zc.call(t.prototype, c))) throw new Kp(c);
        $u(o, c, h);
      }
      return o;
    }
  }
  return n;
}
let Kp = class extends Error {
  constructor(i) {
    super(`Property "${String(i)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(i)}" property decorated with \`@signal\`?`);
  }
};
function Jp(i) {
  const [e, t] = to(!0);
  return At(() => e() && i()), { stop: () => t(!1), resume: () => t(!0) };
}
function Ju(i) {
  var e, t, r, n, a, s, o, c, l;
  return l = class extends i {
    constructor() {
      super(...arguments), we(this, t), we(this, e, /* @__PURE__ */ new Set()), we(this, a, null), we(this, s, null);
    }
    createEffect(h) {
      Pe(this, t, o).call(this, h);
    }
    stopEffects() {
      Pe(this, t, c).call(this);
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), r = function(h) {
    let u = null;
    u = Jp(() => {
      u && P(this, e).add(u), At(h), vr(() => P(this, e).delete(u));
    }), P(this, e).add(u);
  }, n = function() {
    for (const h of P(this, e)) h.stop();
  }, a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), o = function(h) {
    if (!P(this, a)) gc((u) => {
      le(this, a, zs()), le(this, s, u), Pe(this, t, o).call(this, h);
    });
    else {
      let u = zs();
      for (; u && u !== P(this, a); ) u = u?.owner ?? null;
      if (u === P(this, a)) return At(h);
      Wu(P(this, a), () => At(h));
    }
  }, c = function() {
    var h;
    (h = P(this, s)) == null || h.call(this);
  }, l;
}
class Zp extends Ju(class {
}) {
}
function Qp(i, e, t) {
  let r = t.length, n = e.length, a = r, s = 0, o = 0, c = e[n - 1].nextSibling, l = null;
  for (; s < n || o < a; ) {
    if (e[s] === t[o]) {
      s++, o++;
      continue;
    }
    for (; e[n - 1] === t[a - 1]; ) n--, a--;
    if (n === s) {
      const h = a < r ? o ? t[o - 1].nextSibling : t[a - o] : c;
      for (; o < a; ) i.insertBefore(t[o++], h);
    } else if (a === o) for (; s < n; ) (!l || !l.has(e[s])) && e[s].remove(), s++;
    else if (e[s] === t[a - 1] && t[o] === e[n - 1]) {
      const h = e[--n].nextSibling;
      i.insertBefore(t[o++], e[s++].nextSibling), i.insertBefore(t[--a], h), e[n] = t[a];
    } else {
      if (!l) {
        l = /* @__PURE__ */ new Map();
        let u = o;
        for (; u < a; ) l.set(t[u], u++);
      }
      const h = l.get(e[s]);
      if (h != null) if (o < h && h < a) {
        let u = s, f = 1, v;
        for (; ++u < n && u < a && !((v = l.get(e[u])) == null || v !== h + f); ) f++;
        if (f > h - o) {
          const m = e[s];
          for (; o < h; ) i.insertBefore(t[o++], m);
        } else i.replaceChild(t[o++], e[s++]);
      } else s++;
      else e[s++].remove();
    }
  }
}
function ef(i, e, t, r = {}) {
  let n;
  return gc((a) => {
    n = a, e === document ? i() : tf(e, i(), e.firstChild ? null : void 0, t);
  }, r.owner), () => {
    n(), e.textContent = "";
  };
}
function tf(i, e, t, r) {
  if (t !== void 0 && !r && (r = []), typeof e != "function") return Ws(i, e, r, t);
  ml((n) => Ws(i, e(), n, t), r);
}
function Ws(i, e, t, r, n) {
  for (; typeof t == "function"; ) t = t();
  if (e === t) return t;
  const a = typeof e, s = r !== void 0;
  if (i = s && t[0] && t[0].parentNode || i, a === "string" || a === "number") {
    if (a === "number" && (e = e.toString(), e === t)) return t;
    if (s) {
      let o = t[0];
      o && o.nodeType === 3 ? o.data !== e && (o.data = e) : o = document.createTextNode(e), t = Qr(i, t, r, o);
    } else t !== "" && typeof t == "string" ? t = i.firstChild.data = e : t = i.textContent = e;
  } else if (e == null || a === "boolean") t = Qr(i, t, r);
  else {
    if (a === "function") return ml(() => {
      let o = e();
      for (; typeof o == "function"; ) o = o();
      t = Ws(i, o, t, r);
    }), () => t;
    if (Array.isArray(e)) {
      const o = [], c = t && Array.isArray(t);
      if (gl(o, e, t, n)) return ml(() => t = Ws(i, o, t, r, !0)), () => t;
      if (o.length === 0) {
        if (t = Qr(i, t, r), s) return t;
      } else c ? t.length === 0 ? Qc(i, o, r) : Qp(i, t, o) : (t && Qr(i), Qc(i, o));
      t = o;
    } else if (e.nodeType) {
      if (Array.isArray(t)) {
        if (s) return t = Qr(i, t, r, e);
        Qr(i, t, null, e);
      } else t == null || t === "" || !i.firstChild ? i.appendChild(e) : i.replaceChild(e, i.firstChild);
      t = e;
    }
  }
  return t;
}
function gl(i, e, t, r) {
  let n = !1;
  for (let a = 0, s = e.length; a < s; a++) {
    let o = e[a], c = t && t[i.length], l;
    if (!(o == null || o === !0 || o === !1)) if ((l = typeof o) == "object" && o.nodeType) i.push(o);
    else if (Array.isArray(o)) n = gl(i, o, c) || n;
    else if (l === "function") if (r) {
      for (; typeof o == "function"; ) o = o();
      n = gl(i, Array.isArray(o) ? o : [o], Array.isArray(c) ? c : [c]) || n;
    } else i.push(o), n = !0;
    else {
      const h = String(o);
      c && c.nodeType === 3 && c.data === h ? i.push(c) : i.push(document.createTextNode(h));
    }
  }
  return n;
}
function Qc(i, e, t = null) {
  for (let r = 0, n = e.length; r < n; r++) i.insertBefore(e[r], t);
}
function Qr(i, e, t, r) {
  if (t === void 0) return i.textContent = "";
  const n = r || document.createTextNode("");
  if (e.length) {
    let a = !1;
    for (let s = e.length - 1; s >= 0; s--) {
      const o = e[s];
      if (n !== o) {
        const c = o.parentNode === i;
        !a && !s ? c ? i.replaceChild(n, o) : i.insertBefore(n, t) : c && o.remove();
      } else a = !0;
    }
  } else i.insertBefore(n, t);
  return [n];
}
function rf(i, e) {
  const [t, r] = to(i, e);
  return function(n) {
    return arguments.length === 0 ? t() : r(n);
  };
}
function nf(i, ...e) {
  if (i[Ba]) return i;
  const t = e.length ? e : Object.keys(i).concat(Object.getOwnPropertySymbols(i));
  for (const r of t) {
    const n = Array.isArray(r), a = n ? r[0] : r, s = n ? r[1] : gi(() => i[a]);
    xc(i, a, s);
  }
  return i;
}
const Ts = /* @__PURE__ */ new WeakMap();
function af(i, e) {
  return !!Ts.get(i)?.has(e);
}
function Vs(i, e) {
  Ts.has(i) || Ts.set(i, /* @__PURE__ */ new Set()), Ts.get(i).add(e);
}
const js = /* @__PURE__ */ new WeakSet();
function xc(i, e, t) {
  let r = _c(i, e), n, a;
  const s = !!(r?.get || r?.set);
  if (r) {
    if (n = r.get, a = r.set, n && js.has(n)) return;
    if (s && !(n && a)) return sf(e);
    if (!s) {
      if (!r.writable) return of(e);
      t = r.value;
    }
  }
  const o = /* @__PURE__ */ new WeakMap(), c = { configurable: !0, enumerable: r?.enumerable, get: s ? function() {
    return br(this, o, t)(), n.call(this);
  } : function() {
    return br(this, o, t)();
  }, set: s ? function(l) {
    a.call(this, l), Vs(this, e), br(this, o, t)(typeof l == "function" ? () => l : l);
  } : function(l) {
    Vs(this, e), br(this, o, t)(typeof l == "function" ? () => l : l);
  } };
  js.add(c.get), Object.defineProperty(i, e, c);
}
function br(i, e, t) {
  let r = e.get(i);
  return r || e.set(i, r = rf(t, { equals: !1 })), r;
}
function sf(i) {
  console.warn(`Cannot signalify property named "${String(i)}" which had a getter or a setter, but not both. Reactivity on accessors works only when accessors have both get and set. Skipped.`);
}
function of(i) {
  console.warn(`The \`@signal\` decorator was used on a property named "${String(i)}" that is not writable. Reactivity is not enabled for non-writable properties.`);
}
let La = /* @__PURE__ */ new Map();
function lf() {
  La = /* @__PURE__ */ new Map();
}
const cf = Symbol();
function mo(i, e) {
  const { kind: t, name: r, metadata: n } = e, a = La;
  if (e.static) throw new Error("@signal is not supported on static fields yet.");
  if (hf(a), t === "field") {
    if (e.private && r !== "#finalize") throw new Error("@signal is not supported on private fields yet.");
    return r === "#finalize" ? La = /* @__PURE__ */ new Map() : a.set(r, { initialValue: void 0, kind: t }), function(s) {
      if (r === "#finalize") {
        if (this[Ba]) return this;
        for (const [o, c] of a) {
          let l = c.initialValue;
          if (!Object.hasOwn(this, o)) throw new uf(o);
          xc(this, o, l);
        }
        return;
      }
      return a.get(r).initialValue = s, s;
    };
  } else if (t === "accessor") {
    const { get: s, set: o } = i, c = /* @__PURE__ */ new WeakMap();
    let l;
    const h = { init: function(u) {
      return l = u, u;
    }, get: function() {
      return br(this, c, l)(), s.call(this);
    }, set: function(u) {
      o.call(this, u), Vs(this, r), br(this, c, l)(typeof u == "function" ? () => u : u);
    } };
    return js.add(h.get), h;
  } else if (t === "getter" || t === "setter") {
    const s = i, o = cf;
    Object.hasOwn(n, "signalStoragesPerProp") || (n.signalStoragesPerProp = {});
    const c = n.signalStoragesPerProp;
    let l = c[r];
    l || (c[r] = l = /* @__PURE__ */ new WeakMap()), Object.hasOwn(n, "getterSetterPairs") || (n.getterSetterPairs = {});
    const h = n.getterSetterPairs;
    if (queueMicrotask(() => {
      if (h[r] !== 2) throw new df(r);
    }), t === "getter") {
      h[r] ?? (h[r] = 0), h[r]++;
      const u = function() {
        return br(this, l, o)(), s.call(this);
      };
      return js.add(u), u;
    } else return h[r] ?? (h[r] = 0), h[r]++, function(u) {
      s.call(this, u), Vs(this, r), br(this, l, o)(typeof u == "function" ? () => u : u);
    };
  } else throw new pf();
}
let go = !1;
function hf(i) {
  go || (go = !0, queueMicrotask(() => {
    if (go = !1, i === La) throw new Error(`Stray @signal-decorated properties detected: ${Array.from(i.keys()).join(", ")}. Did you forget to use the \`@reactive\` decorator on a class that has properties decorated with \`@signal\`?`);
  }));
}
let uf = class extends Error {
  constructor(i) {
    super(`Property "${String(i)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(i)}" property decorated with \`@signal\`?`);
  }
};
class df extends Error {
  constructor(e) {
    super(`Missing @signal decorator on setter or getter for property "${String(e)}". The @signal decorator will only work on a getter/setter pair with *both* getter and setter decorated with @signal.`);
  }
}
class pf extends Error {
  constructor() {
    super("The @signal decorator is only for use on fields, getters, setters, and auto accessors.");
  }
}
const eh = Object.prototype.hasOwnProperty;
function ff(i, e) {
  if (typeof i != "function" || e && e.kind !== "class") throw new TypeError("The @reactive decorator is only for use on classes.");
  const t = i, r = La;
  lf();
  class n extends t {
    constructor(...s) {
      let o;
      if (Hu() ? gi(() => o = Reflect.construct(t, s, new.target)) : (super(...s), o = this), o[Ba]) return o;
      for (const [c, l] of r) {
        let h = l.initialValue;
        if (!(eh.call(o, c) || eh.call(t.prototype, c))) throw new mf(c);
        xc(o, c, h);
      }
      return o;
    }
  }
  return n;
}
class mf extends Error {
  constructor(e) {
    super(`Property "${String(e)}" not found on instance of class decorated with \`@reactive\`. Did you forget to use the \`@reactive\` decorator on one of your classes that has a "${String(e)}" property decorated with \`@signal\`?`);
  }
}
function gf(i) {
  const [e, t] = to(!0);
  return At(() => e() && i()), { stop: () => t(!1), resume: () => t(!0) };
}
function vf(i) {
  var e, t, r, n, a, s, o, c, l;
  return l = class extends i {
    constructor() {
      super(...arguments), we(this, t), we(this, e, /* @__PURE__ */ new Set()), we(this, a, null), we(this, s, null);
    }
    createEffect(h) {
      Pe(this, t, o).call(this, h);
    }
    stopEffects() {
      Pe(this, t, c).call(this);
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), r = function(h) {
    let u = null;
    u = gf(() => {
      u && P(this, e).add(u), At(h), vr(() => P(this, e).delete(u));
    }), P(this, e).add(u);
  }, n = function() {
    for (const h of P(this, e)) h.stop();
  }, a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), o = function(h) {
    if (!P(this, a)) gc((u) => {
      le(this, a, zs()), le(this, s, u), Pe(this, t, o).call(this, h);
    });
    else {
      let u = zs();
      for (; u && u !== P(this, a); ) u = u?.owner ?? null;
      if (u === P(this, a)) return At(h);
      Wu(P(this, a), () => At(h));
    }
  }, c = function() {
    var h;
    (h = P(this, s)) == null || h.call(this);
  }, l;
}
const vo = /* @__PURE__ */ new WeakMap();
function _o(i, e) {
  let t = i === document.head ? document : i;
  if (typeof CSSStyleSheet < "u" && t && "adoptedStyleSheets" in t) {
    let r = new CSSStyleSheet();
    r.replaceSync(e), t.adoptedStyleSheets = [...t.adoptedStyleSheets, r];
    let n = !1;
    return { remove() {
      n || (n = !0, t && r && (t.adoptedStyleSheets = t.adoptedStyleSheets.filter((a) => a !== r)), t = null, r = null);
    } };
  }
  return { remove() {
  } };
}
var In;
const _f = globalThis.HTMLElement ?? class {
  constructor() {
    throw new Error("@lume/element needs a DOM to operate with! If this code is running during server-side rendering, it means your app is trying to instantiate elements when it shouldn't be, and should be refactored to avoid doing that when no DOM is present.");
  }
}, Gi = Symbol("root");
class Yi extends (Yc = vf(_f), qc = Gi, Yc) {
  constructor() {
    super(...arguments), we(this, _a), we(this, Iu, Pe(this, _a, Uu).call(this)), ae(this, "hasShadow", !0), ae(this, "shadowOptions"), ae(this, qc, null), we(this, Ms), we(this, fi, null), we(this, ys, (e) => `${e} {
		display: block;
	}`), we(this, dl, Pp(In, ul)._++), we(this, Ui, null);
  }
  static defineElement(e = this.elementName, t = customElements) {
    const r = typeof e == "string" ? e : this.elementName;
    if (t = typeof e == "string" ? customElements : e, this === In) throw new TypeError("defineElement() can only be called on a subclass of LumeElement.");
    if (!r) throw new TypeError("defineElement(): Element name cannot be empty.");
    if (t.get(r)) throw new TypeError(`defineElement(): registry has an existing definition for "${r}".`);
    const n = t.getName(this) ? class extends this {
    } : this;
    return n.elementName = r, t.define(r, n), n;
  }
  get templateRoot() {
    return this.hasShadow ? this[Gi] ? this[Gi] : this.shadowRoot ? this[Gi] = this.shadowRoot : this[Gi] = this.attachShadow({ mode: "open", ...this.shadowOptions }) : this;
  }
  set templateRoot(e) {
    if (!this.hasShadow) throw new Error("Can not set root, element.hasShadow is false.");
    if (this[Gi] || this.shadowRoot) throw new Error("Element root can only be set once if there is no ShadowRoot.");
    this[Gi] = e;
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
    return this[Gi] && console.warn("Element already has a root defined."), this[Gi] = super.attachShadow(e);
  }
  connectedCallback() {
    const e = this.template;
    e && le(this, Ms, ef(typeof e == "function" ? e.bind(this) : () => e, this.templateRoot)), Pe(this, _a, Ou).call(this);
  }
  disconnectedCallback() {
    var e;
    this.stopEffects(), (e = P(this, Ms)) == null || e.call(this), Pe(this, _a, Fu).call(this);
  }
  adoptedCallback() {
  }
}
_a = /* @__PURE__ */ new WeakSet(), Uu = function() {
  const i = Object.keys(this);
  this._preUpgradeValues = /* @__PURE__ */ new Map();
  for (const e of i) {
    const t = Object.getOwnPropertyDescriptor(this, e);
    "value" in t && (delete this[e], this._preUpgradeValues.set(e, t.value), queueMicrotask(() => {
      af(this, e) || e in this.__proto__ && (this[e] = t.value);
    }));
  }
}, Iu = /* @__PURE__ */ new WeakMap(), Ms = /* @__PURE__ */ new WeakMap(), oa = /* @__PURE__ */ new WeakMap(), fi = /* @__PURE__ */ new WeakMap(), ys = /* @__PURE__ */ new WeakMap(), ul = /* @__PURE__ */ new WeakMap(), dl = /* @__PURE__ */ new WeakMap(), Ui = /* @__PURE__ */ new WeakMap(), Ou = function() {
  const i = this.constructor, e = typeof i.css == "function" ? i.css = i.css() : i.css || "", t = typeof this.css == "function" ? this.css() : this.css || "";
  if (this.hasShadow) {
    const r = `${P(this, ys).call(this, ":host")}
${e}
${t}`;
    P(this, Ui) && P(this, Ui).remove(), le(this, Ui, _o(this.styleRoot, r));
  } else {
    const r = this.getRootNode();
    le(this, fi, r === document ? document.head : r);
    let n = P(In, oa).get(P(this, fi));
    n || P(In, oa).set(P(this, fi), n = {});
    const a = n[this.tagName] || 0;
    if (n[this.tagName] = a + 1, a === 0) {
      const s = this.tagName.toLowerCase(), o = `${P(this, ys).call(this, s)}
${e && e.replaceAll(":host", s)}`;
      let c = vo.get(P(this, fi));
      c || vo.set(P(this, fi), c = /* @__PURE__ */ new Map());
      const l = c.get(this.tagName);
      l && l.remove(), c.set(this.tagName, _o(P(this, fi), o));
    }
    if (t) {
      const s = this.tagName.toLowerCase() + "-" + P(this, dl);
      this.setAttribute(s, "");
      const o = this.getRootNode();
      le(this, fi, o === document ? document.head : o), P(this, Ui) && P(this, Ui).remove(), le(this, Ui, _o(P(this, fi), t.replaceAll(":host", `[${s}]`)));
    }
  }
}, Fu = function() {
  do {
    if (this.hasShadow) break;
    const i = P(In, oa).get(P(this, fi));
    if (!i) break;
    let e = i[this.tagName];
    if (e === void 0) break;
    if (i[this.tagName] = --e, e === 0) {
      delete i[this.tagName];
      const t = vo.get(P(this, fi)), r = t?.get(this.tagName);
      r && (r.remove(), t.delete(this.tagName));
    }
  } while (!1);
  P(this, Ui) && P(this, Ui).remove();
}, ae(Yi, "elementName", ""), ae(Yi, "autoDefine", !0), ae(Yi, "observedAttributes"), ae(Yi, "observedAttributeHandlers"), we(Yi, oa, /* @__PURE__ */ new WeakMap()), we(Yi, ul, 0), In = Yi, Symbol.metadata ?? (Symbol.metadata = Symbol.for("Symbol.metadata"));
function Rs(i) {
  return i.replace(/([a-zA-Z])(?=[A-Z])/g, "$1-").toLowerCase();
}
function xf(i, e, t) {
  Object.defineProperty(i, e, { value: t, writable: !0, configurable: !0, enumerable: !0 });
}
const vl = [];
function $e(i, e) {
  if (arguments.length === 2) return th(i, e, void 0);
  const t = i;
  return (r, n) => th(r, n, t);
}
const Ft = (i, e) => {
  Object.hasOwn(e.metadata, "noSignal") || (e.metadata.noSignal = /* @__PURE__ */ new Set()), e.metadata.noSignal.add(e.name);
};
function th(i, e, t = {}) {
  const { kind: r, name: n, private: a, static: s, metadata: o } = e, c = !(Object.hasOwn(o, "noSignal") && o.noSignal || void 0)?.has(n);
  if (typeof n == "symbol") throw new Error("@attribute is not supported on symbol fields yet.");
  if (a) throw new Error("@attribute is not supported on private fields yet.");
  if (s) throw new Error("@attribute is not supported on static fields.");
  const l = (t.name ?? (t.dashcase === !1 ? n : Rs(n))).toLowerCase();
  if (vl.push((h) => _l(h, l, n, t)), r === "field") {
    const h = c ? mo(i, e) : (u) => u;
    return function(u) {
      u = h(u);
      const f = this[_r][l];
      return f.default = "default" in t ? t.default : u, u;
    };
  } else if (r === "getter" || r === "setter") {
    if (c) return mo(i, e);
  } else if (r === "accessor") {
    if (e.addInitializer(function() {
      const h = this[n], u = this[_r][l];
      u.default = "default" in t ? t.default : h;
    }), c) return mo(i, e);
  } else throw new Error("@attribute is only for use on fields, getters/setters, and auto accessors.");
}
function _l(i, e, t, r) {
  if (!i.observedAttributes || !i.hasOwnProperty("observedAttributes")) {
    const n = i.__proto__.observedAttributes;
    if (n && !Array.isArray(n)) throw new TypeError("observedAttributes is in the wrong format. Did you forget to decorate your custom element class with the `@element` decorator?");
    xf(i, "observedAttributes", [...n || []]);
  }
  if (!Array.isArray(i.observedAttributes)) throw new TypeError("observedAttributes is in the wrong format. Maybe you forgot to decorate your custom element class with the `@element` decorator.");
  !r.noWarn && !r.name && r.dashcase === !1 && e !== t && i.observedAttributes.includes(e) && console.warn(`The attribute name "${e}" is already used by another property that might have a different letter casing. If you know what you're doing, such as overriding a property in a subclass, disable this warning by setting the attribute option 'noWarn' to 'true'. If you don't know why you're seeing this warning, then it means you've caused an attribute name clash on your custom element from two different properties with possibly varying name case such as "fooBar" and "foobar" along with the attribute option 'dashcase' set to 'false', and you should either set 'dashcase' to 'true' to avoid name collisions, manually set a different attribute 'name', or change the property name to have different letters case insensitively.`), !r.noWarn && r.name && i.observedAttributes.includes(e) && console.warn(`The attribute name "${e}" is already used by another property with the same attribute name. If you know what you're doing, such as overriding a property in a subclass, disable this warning by setting the attribute option 'noWarn' to 'true'. If you don't know why you're seeing this warning, then it means you've caused an attribute name clash on your custom element from two different properties with the same attribute name, and you should either pick a different attribute 'name' value, or unset the attribute 'name' option (without setting the 'dashcase' option) to avoid name collisions.`), i.observedAttributes.includes(e) || i.observedAttributes.push(e), Sf(i.prototype, e, t, r);
}
const ih = Symbol("hasAttributeChangedCallback"), _r = Symbol("attributesToProps");
function Sf(i, e, t, r) {
  if (!i[ih]) {
    i[ih] = !0;
    const n = i.attributeChangedCallback;
    i.attributeChangedCallback = function(a, s, o) {
      n ? n.call(this, a, s, o) : i.__proto__?.attributeChangedCallback?.call(this, a, s, o);
      const c = this[_r][a];
      this[c.name] = o;
    };
  }
  Object.hasOwn(i, _r) || (i[_r] = { __proto__: i[_r] || Object.prototype }), i[_r][e] = { name: t, attributeHandler: r };
}
$e.string = { from: (i) => i };
const rh = $e($e.string);
$e.number = { from: (i) => +i };
const mt = $e($e.number);
$e.boolean = { from: (i) => i !== "false" };
const $i = $e($e.boolean), Mf = { from: () => {
  throw new Error("eventAttribute disabled under strict CSP");
}, dashcase: !1, sideEffect(i, e, t) {
  if (t && typeof t != "function") throw new Error("Event handlers must be functions.");
  const r = i[e], n = e.replace(/^on/, "");
  r && i.removeEventListener(n, r), t && i.addEventListener(n, t);
} };
$e.event = Mf, $e($e.event), $e.json = { from: (i) => JSON.parse(i) }, $e($e.json);
const xo = Symbol("isAttributeHandler");
function sr(i = {}, e) {
  if (typeof i == "string") {
    const t = i, r = !!(e ?? !0);
    return (n, a) => So(n, a, { elementName: t, autoDefine: r });
  }
  return typeof i == "object" ? (t, r) => So(t, r, i) : So(i, e);
}
function So(i, e, t = {}) {
  if (typeof i != "function" || e && e.kind !== "class") throw new Error("@element is only for use on classes.");
  const r = !!e, { metadata: n = {} } = e ?? {}, a = Object.hasOwn(n, "noSignal") && n.noSignal || void 0, s = i.observedAttributes;
  if (!Array.isArray(s) && s && typeof s == "object") {
    i.observedAttributes = void 0;
    const f = new Error().stack;
    console.warn(`Defining the static observedAttributes property as a map of attribute names to attribute handlers is now deprecated, please use the static observedAttributeHandlers property to define the map instead.
` + f);
    const v = s;
    for (const m in v) {
      const g = v[m], d = (g.name ?? (g.dashcase === !1 ? m : Rs(m))).toLowerCase();
      _l(i, d, m, g);
    }
  }
  const o = Object.hasOwn(i, "observedAttributeHandlers") ? i.observedAttributeHandlers : void 0;
  if (o) for (const [f, v] of Object.entries(o)) {
    const m = (v.name ?? (v.dashcase === !1 ? f : Rs(f))).toLowerCase();
    _l(i, m, f, o[f]);
  }
  queueMicrotask(() => {
    const f = Object.hasOwn(i, "observedAttributeHandlers") ? i.observedAttributeHandlers : void 0;
    r && !o && f && console.warn("When using 'static observedAttributeHandlers' do not use the 'element' function as a decorator, instead call it as a plain function, otherwise 'static observedAttributeHandlers' will not handled because class static fields are initialized after class decorators.");
  });
  const c = ff(i, e);
  class l extends c {
    constructor(...v) {
      super(...v), gi(() => {
        yf(this);
        const m = l.prototype[_r] ?? {}, g = Object.values(m);
        for (const d of g) {
          const p = d.name;
          if (a?.has(p)) continue;
          const y = Object.getOwnPropertyDescriptor(this, p), R = Object.getOwnPropertyDescriptor(i.prototype, p), M = !!y;
          let E = y ?? R;
          E || ah(p);
          const { get: b, set: _ } = E, w = E && (b || _) && b ? b.call(this) : this[p];
          nf(M ? this : i.prototype, [p, w]);
        }
        for (const d of g) {
          const p = d.name, y = d.attributeHandler;
          if (!y) continue;
          const R = Object.getOwnPropertyDescriptor(this, p), M = Object.getOwnPropertyDescriptor(i.prototype, p), E = !!R;
          let b = R ?? M;
          b || ah(p);
          const { get: _, set: w, writable: k } = b, L = !!(_ || w);
          if (!L && !E) throw new Error(`Cannot map attribute to prototype value property "${String(p)}". Only prototype getters/setters are supported. Either make the property a class field, or make two separate properties: one for the attribute as a class field, one for the prototype value property.`);
          if (L && !w || !L && !k) throw new Error(`An attribute decorator cannot be used on readonly property "${String(p)}".`);
          const G = L && _ ? _.call(this) : this[p];
          "default" in d || (d.default = "default" in y ? y.default : G), y.sideEffect?.(this, p, G);
          let q;
          if (L) {
            if (w?.[xo]) continue;
          } else q = Symbol("attributeHandlerStorage:" + String(p)), this[q] = this[p];
          const I = E ? this : i.prototype, W = L ? _ : function() {
            return this[q];
          }, A = L ? function(z) {
            (typeof z == "string" || z === null) && (z = nh(z, y, d)), gi(() => y.sideEffect?.(this, p, z)), w.call(this, z);
          } : function(z) {
            (typeof z == "string" || z === null) && (z = nh(z, y, d)), gi(() => y.sideEffect?.(this, p, z)), this[q] = z;
          };
          W && (W[xo] = !0), A[xo] = !0, Object.defineProperty(I, p, { enumerable: b.enumerable, configurable: b.configurable, get: W, set: A });
        }
      });
    }
  }
  const h = [...vl];
  vl.length = 0;
  function u() {
    t.elementName || (t.elementName = i.elementName || Rs(i.name)), t.autoDefine ?? (t.autoDefine = i.autoDefine), Object.assign(i, t);
    for (const f of h) f(l);
    t.elementName && t.autoDefine && globalThis.window?.customElements?.define(t.elementName, l);
  }
  return e?.addInitializer ? e.addInitializer(u) : u(), l;
}
function yf(i) {
  if (i instanceof Yi) for (const [e, t] of i._preUpgradeValues) {
    if (!(e in i)) continue;
    i._preUpgradeValues.delete(e);
    const r = Object.getOwnPropertyDescriptor(i, e);
    r && "value" in r && delete i[e], i[e] = t;
  }
}
function nh(i, e, t) {
  return e ? i === null ? t.default : e.from ? e.from(i) : i : i;
}
function ah(i) {
  throw new TypeError(`Missing descriptor for property "${String(i)}" while mapping attributes to properties. Make sure the @element decorator is the first decorator on your element class, and if you're using 'static observedAttributes' or 'static observedAttributeHandlers' make sure you also define the respective class fields for the initial values. If a pre-existing class is already decoratored with other decorators, extend from it, then use @element directly on the subclass.`);
}
const bf = "188", wf = 0, sh = 1, Ef = 2, Tf = 0, On = 1, xl = 2, ya = 3, Xr = 0, ri = 1, Ji = 2, Fn = 0, Ra = 1, oh = 2, lh = 3, ch = 4, Rf = 5, Dn = 100, Af = 101, Cf = 102, Pf = 103, Lf = 104, Df = 200, Nf = 201, Uf = 202, If = 203, Zu = 204, Qu = 205, Of = 206, Ff = 207, zf = 208, Bf = 209, kf = 210, Gf = 211, Hf = 212, Wf = 213, Vf = 214, Sl = 0, Ml = 1, yl = 2, Da = 3, bl = 4, wl = 5, El = 6, Tl = 7, ed = 0, jf = 1, Xf = 2, ir = 0, td = 1, id = 2, rd = 3, nd = 4, ad = 5, sd = 6, od = 7, ld = 300, Tr = 301, qr = 302, As = 303, Cs = 304, Rl = 1e3, Qi = 1001, Al = 1002, bt = 1003, Mo = 1004, hh = 1005, ii = 1006, qf = 1007, Gn = 1008, ui = 1009, cd = 1010, hd = 1011, Na = 1012, Sc = 1013, zi = 1014, Ei = 1015, Bi = 1016, Mc = 1017, yc = 1018, Hn = 1020, ud = 35902, dd = 35899, pd = 1021, fd = 1022, Fi = 1023, nr = 1026, Zi = 1027, md = 1028, bc = 1029, Yr = 1030, wc = 1031, Ec = 1033, Ps = 33776, Ls = 33777, Ds = 33778, Ns = 33779, Cl = 35840, Pl = 35841, Ll = 35842, Dl = 35843, Nl = 36196, Ul = 37492, Il = 37496, Ol = 37488, Fl = 37489, Xs = 37490, zl = 37491, Bl = 37808, kl = 37809, Gl = 37810, Hl = 37811, Wl = 37812, Vl = 37813, jl = 37814, Xl = 37815, ql = 37816, Yl = 37817, $l = 37818, Kl = 37819, Jl = 37820, Zl = 37821, Ql = 36492, ec = 36494, tc = 36495, ic = 36283, rc = 36284, qs = 36285, nc = 36286, Yf = 3200, uh = 0, $f = 1, xr = "", mi = "srgb", Ys = "srgb-linear", $s = "linear", ot = "srgb", yo = 7680, Kf = 519, Jf = 512, Zf = 513, Qf = 514, gd = 515, em = 516, tm = 517, vd = 518, _d = 519, im = 35044, dh = "300 es", Ri = 2e3, Ua = 2001;
function rm(i) {
  for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return !0;
  return !1;
}
function Ia(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function nm() {
  const i = Ia("canvas");
  return i.style.display = "block", i;
}
const ph = {};
function fh(...i) {
  const e = "THREE." + i.shift();
  console.log(e, ...i);
}
function xd(i) {
  const e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = i[1];
    t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i;
}
function He(...i) {
  i = xd(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function at(...i) {
  i = xd(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
  }
}
function er(...i) {
  const e = i.join(" ");
  e in ph || (ph[e] = !0, He(...i));
}
function am(i, e, t) {
  return new Promise(function(r, n) {
    function a() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          n();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(a, t);
          break;
        default:
          r();
      }
    }
    setTimeout(a, t);
  });
}
const sm = { [Sl]: Sl, [yl]: El, [bl]: bl, [Da]: wl, [Ml]: Ml, [El]: yl, [Tl]: Tl, [wl]: Da }, Ht = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], bo = Math.PI / 180, ac = 180 / Math.PI;
function ka() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, r = Math.random() * 4294967295 | 0;
  return (Ht[i & 255] + Ht[i >> 8 & 255] + Ht[i >> 16 & 255] + Ht[i >> 24 & 255] + "-" + Ht[e & 255] + Ht[e >> 8 & 255] + "-" + Ht[e >> 16 & 15 | 64] + Ht[e >> 24 & 255] + "-" + Ht[t & 63 | 128] + Ht[t >> 8 & 255] + "-" + Ht[t >> 16 & 255] + Ht[t >> 24 & 255] + Ht[r & 255] + Ht[r >> 8 & 255] + Ht[r >> 16 & 255] + Ht[r >> 24 & 255]).toLowerCase();
}
function Je(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function om(i, e) {
  return (i % e + e) % e;
}
function wo(i, e, t) {
  return (1 - t) * i + t * e;
}
function sc(i) {
  return Math.pow(2, Math.floor(Math.log2(i)));
}
function Tc(i) {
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
function lm(i, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return i;
  const t = Tc(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(i / t, -1);
}
function cm(i, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return i;
  const t = Tc(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(i * t);
}
class Yn {
  constructor(e = 0, t = 0, r = 0, n = 1) {
    this.isQuaternion = !0, this._x = e, this._y = t, this._z = r, this._w = n;
  }
  static slerpFlat(e, t, r, n, a, s, o) {
    let c = r[n + 0], l = r[n + 1], h = r[n + 2], u = r[n + 3], f = a[s + 0], v = a[s + 1], m = a[s + 2], g = a[s + 3];
    if (u !== g || c !== f || l !== v || h !== m) {
      let d = c * f + l * v + h * m + u * g;
      d < 0 && (f = -f, v = -v, m = -m, g = -g, d = -d);
      let p = 1 - o;
      if (d < 0.9995) {
        const y = Math.acos(d), R = Math.sin(y);
        p = Math.sin(p * y) / R, o = Math.sin(o * y) / R, c = c * p + f * o, l = l * p + v * o, h = h * p + m * o, u = u * p + g * o;
      } else {
        c = c * p + f * o, l = l * p + v * o, h = h * p + m * o, u = u * p + g * o;
        const y = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
        c *= y, l *= y, h *= y, u *= y;
      }
    }
    e[t] = c, e[t + 1] = l, e[t + 2] = h, e[t + 3] = u;
  }
  static multiplyQuaternionsFlat(e, t, r, n, a, s) {
    const o = r[n], c = r[n + 1], l = r[n + 2], h = r[n + 3], u = a[s], f = a[s + 1], v = a[s + 2], m = a[s + 3];
    return e[t] = o * m + h * u + c * v - l * f, e[t + 1] = c * m + h * f + l * u - o * v, e[t + 2] = l * m + h * v + o * f - c * u, e[t + 3] = h * m - o * u - c * f - l * v, e;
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
  set(e, t, r, n) {
    return this._x = e, this._y = t, this._z = r, this._w = n, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = !0) {
    const r = e._x, n = e._y, a = e._z, s = e._order, o = Math.cos, c = Math.sin, l = o(r / 2), h = o(n / 2), u = o(a / 2), f = c(r / 2), v = c(n / 2), m = c(a / 2);
    switch (s) {
      case "XYZ":
        this._x = f * h * u + l * v * m, this._y = l * v * u - f * h * m, this._z = l * h * m + f * v * u, this._w = l * h * u - f * v * m;
        break;
      case "YXZ":
        this._x = f * h * u + l * v * m, this._y = l * v * u - f * h * m, this._z = l * h * m - f * v * u, this._w = l * h * u + f * v * m;
        break;
      case "ZXY":
        this._x = f * h * u - l * v * m, this._y = l * v * u + f * h * m, this._z = l * h * m + f * v * u, this._w = l * h * u - f * v * m;
        break;
      case "ZYX":
        this._x = f * h * u - l * v * m, this._y = l * v * u + f * h * m, this._z = l * h * m - f * v * u, this._w = l * h * u + f * v * m;
        break;
      case "YZX":
        this._x = f * h * u + l * v * m, this._y = l * v * u + f * h * m, this._z = l * h * m - f * v * u, this._w = l * h * u - f * v * m;
        break;
      case "XZY":
        this._x = f * h * u - l * v * m, this._y = l * v * u - f * h * m, this._z = l * h * m + f * v * u, this._w = l * h * u + f * v * m;
        break;
      default:
        He("Quaternion: .setFromEuler() encountered an unknown order: " + s);
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const r = t / 2, n = Math.sin(r);
    return this._x = e.x * n, this._y = e.y * n, this._z = e.z * n, this._w = Math.cos(r), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, r = t[0], n = t[4], a = t[8], s = t[1], o = t[5], c = t[9], l = t[2], h = t[6], u = t[10], f = r + o + u;
    if (f > 0) {
      const v = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / v, this._x = (h - c) * v, this._y = (a - l) * v, this._z = (s - n) * v;
    } else if (r > o && r > u) {
      const v = 2 * Math.sqrt(1 + r - o - u);
      this._w = (h - c) / v, this._x = 0.25 * v, this._y = (n + s) / v, this._z = (a + l) / v;
    } else if (o > u) {
      const v = 2 * Math.sqrt(1 + o - r - u);
      this._w = (a - l) / v, this._x = (n + s) / v, this._y = 0.25 * v, this._z = (c + h) / v;
    } else {
      const v = 2 * Math.sqrt(1 + u - r - o);
      this._w = (s - n) / v, this._x = (a + l) / v, this._y = (c + h) / v, this._z = 0.25 * v;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let r = e.dot(t) + 1;
    return r < 1e-8 ? (r = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = r) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = r)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = r), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Je(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const r = this.angleTo(e);
    if (r === 0) return this;
    const n = Math.min(1, t / r);
    return this.slerp(e, n), this;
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
    const r = e._x, n = e._y, a = e._z, s = e._w, o = t._x, c = t._y, l = t._z, h = t._w;
    return this._x = r * h + s * o + n * l - a * c, this._y = n * h + s * c + a * o - r * l, this._z = a * h + s * l + r * c - n * o, this._w = s * h - r * o - n * c - a * l, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let r = e._x, n = e._y, a = e._z, s = e._w, o = this.dot(e);
    o < 0 && (r = -r, n = -n, a = -a, s = -s, o = -o);
    let c = 1 - t;
    if (o < 0.9995) {
      const l = Math.acos(o), h = Math.sin(l);
      c = Math.sin(c * l) / h, t = Math.sin(t * l) / h, this._x = this._x * c + r * t, this._y = this._y * c + n * t, this._z = this._z * c + a * t, this._w = this._w * c + s * t, this._onChangeCallback();
    } else this._x = this._x * c + r * t, this._y = this._y * c + n * t, this._z = this._z * c + a * t, this._w = this._w * c + s * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, r) {
    return this.copy(e).slerp(t, r);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), r = Math.random(), n = Math.sqrt(1 - r), a = Math.sqrt(r);
    return this.set(n * Math.sin(e), n * Math.cos(e), a * Math.sin(t), a * Math.cos(t));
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
const Sd = class {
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
    return this.applyQuaternion(mh.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(mh.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, r = this.y, n = this.z, a = e.elements;
    return this.x = a[0] * t + a[3] * r + a[6] * n, this.y = a[1] * t + a[4] * r + a[7] * n, this.z = a[2] * t + a[5] * r + a[8] * n, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, r = this.y, n = this.z, a = e.elements, s = 1 / (a[3] * t + a[7] * r + a[11] * n + a[15]);
    return this.x = (a[0] * t + a[4] * r + a[8] * n + a[12]) * s, this.y = (a[1] * t + a[5] * r + a[9] * n + a[13]) * s, this.z = (a[2] * t + a[6] * r + a[10] * n + a[14]) * s, this;
  }
  applyQuaternion(e) {
    const t = this.x, r = this.y, n = this.z, a = e.x, s = e.y, o = e.z, c = e.w, l = 2 * (s * n - o * r), h = 2 * (o * t - a * n), u = 2 * (a * r - s * t);
    return this.x = t + c * l + s * u - o * h, this.y = r + c * h + o * l - a * u, this.z = n + c * u + a * h - s * l, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, r = this.y, n = this.z, a = e.elements;
    return this.x = a[0] * t + a[4] * r + a[8] * n, this.y = a[1] * t + a[5] * r + a[9] * n, this.z = a[2] * t + a[6] * r + a[10] * n, this.normalize();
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
    return this.x = Je(this.x, e.x, t.x), this.y = Je(this.y, e.y, t.y), this.z = Je(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Je(this.x, e, t), this.y = Je(this.y, e, t), this.z = Je(this.z, e, t), this;
  }
  clampLength(e, t) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(Je(r, e, t));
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
    const r = e.x, n = e.y, a = e.z, s = t.x, o = t.y, c = t.z;
    return this.x = n * c - a * o, this.y = a * s - r * c, this.z = r * o - n * s, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const r = e.dot(this) / t;
    return this.copy(e).multiplyScalar(r);
  }
  projectOnPlane(e) {
    return Eo.copy(this).projectOnVector(e), this.sub(Eo);
  }
  reflect(e) {
    return this.sub(Eo.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const r = this.dot(e) / t;
    return Math.acos(Je(r, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, r = this.y - e.y, n = this.z - e.z;
    return t * t + r * r + n * n;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, r) {
    const n = Math.sin(t) * e;
    return this.x = n * Math.sin(r), this.y = Math.cos(t) * e, this.z = n * Math.cos(r), this;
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
    const t = this.setFromMatrixColumn(e, 0).length(), r = this.setFromMatrixColumn(e, 1).length(), n = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = r, this.z = n, this;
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
Sd.prototype.isVector3 = !0;
let $ = Sd;
const Eo = new $(), mh = new Yn(), Md = class yd {
  constructor(e, t, r, n, a, s, o, c, l, h, u, f, v, m, g, d) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, r, n, a, s, o, c, l, h, u, f, v, m, g, d);
  }
  set(e, t, r, n, a, s, o, c, l, h, u, f, v, m, g, d) {
    const p = this.elements;
    return p[0] = e, p[4] = t, p[8] = r, p[12] = n, p[1] = a, p[5] = s, p[9] = o, p[13] = c, p[2] = l, p[6] = h, p[10] = u, p[14] = f, p[3] = v, p[7] = m, p[11] = g, p[15] = d, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new yd().fromArray(this.elements);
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
    const t = this.elements, r = e.elements, n = 1 / en.setFromMatrixColumn(e, 0).length(), a = 1 / en.setFromMatrixColumn(e, 1).length(), s = 1 / en.setFromMatrixColumn(e, 2).length();
    return t[0] = r[0] * n, t[1] = r[1] * n, t[2] = r[2] * n, t[3] = 0, t[4] = r[4] * a, t[5] = r[5] * a, t[6] = r[6] * a, t[7] = 0, t[8] = r[8] * s, t[9] = r[9] * s, t[10] = r[10] * s, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, r = e.x, n = e.y, a = e.z, s = Math.cos(r), o = Math.sin(r), c = Math.cos(n), l = Math.sin(n), h = Math.cos(a), u = Math.sin(a);
    if (e.order === "XYZ") {
      const f = s * h, v = s * u, m = o * h, g = o * u;
      t[0] = c * h, t[4] = -c * u, t[8] = l, t[1] = v + m * l, t[5] = f - g * l, t[9] = -o * c, t[2] = g - f * l, t[6] = m + v * l, t[10] = s * c;
    } else if (e.order === "YXZ") {
      const f = c * h, v = c * u, m = l * h, g = l * u;
      t[0] = f + g * o, t[4] = m * o - v, t[8] = s * l, t[1] = s * u, t[5] = s * h, t[9] = -o, t[2] = v * o - m, t[6] = g + f * o, t[10] = s * c;
    } else if (e.order === "ZXY") {
      const f = c * h, v = c * u, m = l * h, g = l * u;
      t[0] = f - g * o, t[4] = -s * u, t[8] = m + v * o, t[1] = v + m * o, t[5] = s * h, t[9] = g - f * o, t[2] = -s * l, t[6] = o, t[10] = s * c;
    } else if (e.order === "ZYX") {
      const f = s * h, v = s * u, m = o * h, g = o * u;
      t[0] = c * h, t[4] = m * l - v, t[8] = f * l + g, t[1] = c * u, t[5] = g * l + f, t[9] = v * l - m, t[2] = -l, t[6] = o * c, t[10] = s * c;
    } else if (e.order === "YZX") {
      const f = s * c, v = s * l, m = o * c, g = o * l;
      t[0] = c * h, t[4] = g - f * u, t[8] = m * u + v, t[1] = u, t[5] = s * h, t[9] = -o * h, t[2] = -l * h, t[6] = v * u + m, t[10] = f - g * u;
    } else if (e.order === "XZY") {
      const f = s * c, v = s * l, m = o * c, g = o * l;
      t[0] = c * h, t[4] = -u, t[8] = l * h, t[1] = f * u + g, t[5] = s * h, t[9] = v * u - m, t[2] = m * u - v, t[6] = o * h, t[10] = g * u + f;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(hm, e, um);
  }
  lookAt(e, t, r) {
    const n = this.elements;
    return ai.subVectors(e, t), ai.lengthSq() === 0 && (ai.z = 1), ai.normalize(), cr.crossVectors(r, ai), cr.lengthSq() === 0 && (Math.abs(r.z) === 1 ? ai.x += 1e-4 : ai.z += 1e-4, ai.normalize(), cr.crossVectors(r, ai)), cr.normalize(), Xa.crossVectors(ai, cr), n[0] = cr.x, n[4] = Xa.x, n[8] = ai.x, n[1] = cr.y, n[5] = Xa.y, n[9] = ai.y, n[2] = cr.z, n[6] = Xa.z, n[10] = ai.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const r = e.elements, n = t.elements, a = this.elements, s = r[0], o = r[4], c = r[8], l = r[12], h = r[1], u = r[5], f = r[9], v = r[13], m = r[2], g = r[6], d = r[10], p = r[14], y = r[3], R = r[7], M = r[11], E = r[15], b = n[0], _ = n[4], w = n[8], k = n[12], L = n[1], G = n[5], q = n[9], I = n[13], W = n[2], A = n[6], z = n[10], H = n[14], D = n[3], N = n[7], K = n[11], he = n[15];
    return a[0] = s * b + o * L + c * W + l * D, a[4] = s * _ + o * G + c * A + l * N, a[8] = s * w + o * q + c * z + l * K, a[12] = s * k + o * I + c * H + l * he, a[1] = h * b + u * L + f * W + v * D, a[5] = h * _ + u * G + f * A + v * N, a[9] = h * w + u * q + f * z + v * K, a[13] = h * k + u * I + f * H + v * he, a[2] = m * b + g * L + d * W + p * D, a[6] = m * _ + g * G + d * A + p * N, a[10] = m * w + g * q + d * z + p * K, a[14] = m * k + g * I + d * H + p * he, a[3] = y * b + R * L + M * W + E * D, a[7] = y * _ + R * G + M * A + E * N, a[11] = y * w + R * q + M * z + E * K, a[15] = y * k + R * I + M * H + E * he, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], r = e[4], n = e[8], a = e[12], s = e[1], o = e[5], c = e[9], l = e[13], h = e[2], u = e[6], f = e[10], v = e[14], m = e[3], g = e[7], d = e[11], p = e[15], y = c * v - l * f, R = o * v - l * u, M = o * f - c * u, E = s * v - l * h, b = s * f - c * h, _ = s * u - o * h;
    return t * (g * y - d * R + p * M) - r * (m * y - d * E + p * b) + n * (m * R - g * E + p * _) - a * (m * M - g * b + d * _);
  }
  determinantAffine() {
    const e = this.elements, t = e[0], r = e[4], n = e[8], a = e[1], s = e[5], o = e[9], c = e[2], l = e[6], h = e[10];
    return t * (s * h - o * l) - r * (a * h - o * c) + n * (a * l - s * c);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, r) {
    const n = this.elements;
    return e.isVector3 ? (n[12] = e.x, n[13] = e.y, n[14] = e.z) : (n[12] = e, n[13] = t, n[14] = r), this;
  }
  invert() {
    const e = this.elements, t = e[0], r = e[1], n = e[2], a = e[3], s = e[4], o = e[5], c = e[6], l = e[7], h = e[8], u = e[9], f = e[10], v = e[11], m = e[12], g = e[13], d = e[14], p = e[15], y = t * o - r * s, R = t * c - n * s, M = t * l - a * s, E = r * c - n * o, b = r * l - a * o, _ = n * l - a * c, w = h * g - u * m, k = h * d - f * m, L = h * p - v * m, G = u * d - f * g, q = u * p - v * g, I = f * p - v * d, W = y * I - R * q + M * G + E * L - b * k + _ * w;
    if (W === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const A = 1 / W;
    return e[0] = (o * I - c * q + l * G) * A, e[1] = (n * q - r * I - a * G) * A, e[2] = (g * _ - d * b + p * E) * A, e[3] = (f * b - u * _ - v * E) * A, e[4] = (c * L - s * I - l * k) * A, e[5] = (t * I - n * L + a * k) * A, e[6] = (d * M - m * _ - p * R) * A, e[7] = (h * _ - f * M + v * R) * A, e[8] = (s * q - o * L + l * w) * A, e[9] = (r * L - t * q - a * w) * A, e[10] = (m * b - g * M + p * y) * A, e[11] = (u * M - h * b - v * y) * A, e[12] = (o * k - s * G - c * w) * A, e[13] = (t * G - r * k + n * w) * A, e[14] = (g * R - m * E - d * y) * A, e[15] = (h * E - u * R + f * y) * A, this;
  }
  scale(e) {
    const t = this.elements, r = e.x, n = e.y, a = e.z;
    return t[0] *= r, t[4] *= n, t[8] *= a, t[1] *= r, t[5] *= n, t[9] *= a, t[2] *= r, t[6] *= n, t[10] *= a, t[3] *= r, t[7] *= n, t[11] *= a, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], r = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], n = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, r, n));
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
    const r = Math.cos(t), n = Math.sin(t), a = 1 - r, s = e.x, o = e.y, c = e.z, l = a * s, h = a * o;
    return this.set(l * s + r, l * o - n * c, l * c + n * o, 0, l * o + n * c, h * o + r, h * c - n * s, 0, l * c - n * o, h * c + n * s, a * c * c + r, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, r) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, r, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, r, n, a, s) {
    return this.set(1, r, a, 0, e, 1, s, 0, t, n, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, r) {
    const n = this.elements, a = t._x, s = t._y, o = t._z, c = t._w, l = a + a, h = s + s, u = o + o, f = a * l, v = a * h, m = a * u, g = s * h, d = s * u, p = o * u, y = c * l, R = c * h, M = c * u, E = r.x, b = r.y, _ = r.z;
    return n[0] = (1 - (g + p)) * E, n[1] = (v + M) * E, n[2] = (m - R) * E, n[3] = 0, n[4] = (v - M) * b, n[5] = (1 - (f + p)) * b, n[6] = (d + y) * b, n[7] = 0, n[8] = (m + R) * _, n[9] = (d - y) * _, n[10] = (1 - (f + g)) * _, n[11] = 0, n[12] = e.x, n[13] = e.y, n[14] = e.z, n[15] = 1, this;
  }
  decompose(e, t, r) {
    const n = this.elements;
    e.x = n[12], e.y = n[13], e.z = n[14];
    const a = this.determinantAffine();
    if (a === 0) return r.set(1, 1, 1), t.identity(), this;
    let s = en.set(n[0], n[1], n[2]).length();
    const o = en.set(n[4], n[5], n[6]).length(), c = en.set(n[8], n[9], n[10]).length();
    a < 0 && (s = -s), Si.copy(this);
    const l = 1 / s, h = 1 / o, u = 1 / c;
    return Si.elements[0] *= l, Si.elements[1] *= l, Si.elements[2] *= l, Si.elements[4] *= h, Si.elements[5] *= h, Si.elements[6] *= h, Si.elements[8] *= u, Si.elements[9] *= u, Si.elements[10] *= u, t.setFromRotationMatrix(Si), r.x = s, r.y = o, r.z = c, this;
  }
  makePerspective(e, t, r, n, a, s, o = Ri, c = !1) {
    const l = this.elements, h = 2 * a / (t - e), u = 2 * a / (r - n), f = (t + e) / (t - e), v = (r + n) / (r - n);
    let m, g;
    if (c) m = a / (s - a), g = s * a / (s - a);
    else if (o === Ri) m = -(s + a) / (s - a), g = -2 * s * a / (s - a);
    else if (o === Ua) m = -s / (s - a), g = -s * a / (s - a);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = h, l[4] = 0, l[8] = f, l[12] = 0, l[1] = 0, l[5] = u, l[9] = v, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = m, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, r, n, a, s, o = Ri, c = !1) {
    const l = this.elements, h = 2 / (t - e), u = 2 / (r - n), f = -(t + e) / (t - e), v = -(r + n) / (r - n);
    let m, g;
    if (c) m = 1 / (s - a), g = s / (s - a);
    else if (o === Ri) m = -2 / (s - a), g = -(s + a) / (s - a);
    else if (o === Ua) m = -1 / (s - a), g = -a / (s - a);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = h, l[4] = 0, l[8] = 0, l[12] = f, l[1] = 0, l[5] = u, l[9] = 0, l[13] = v, l[2] = 0, l[6] = 0, l[10] = m, l[14] = g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, r = e.elements;
    for (let n = 0; n < 16; n++) if (t[n] !== r[n]) return !1;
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
Md.prototype.isMatrix4 = !0;
let wt = Md;
const en = new $(), Si = new wt(), hm = new $(0, 0, 0), um = new $(1, 1, 1), cr = new $(), Xa = new $(), ai = new $();
class Jr {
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
    const n = r[e];
    if (n !== void 0) {
      const a = n.indexOf(t);
      a !== -1 && n.splice(a, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const r = t[e.type];
    if (r !== void 0) {
      e.target = this;
      const n = r.slice(0);
      for (let a = 0, s = n.length; a < s; a++) n[a].call(this, e);
      e.target = null;
    }
  }
}
const gh = new wt(), vh = new Yn();
class $r {
  constructor(e = 0, t = 0, r = 0, n = $r.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = t, this._z = r, this._order = n;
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
  set(e, t, r, n = this._order) {
    return this._x = e, this._y = t, this._z = r, this._order = n, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, r = !0) {
    const n = e.elements, a = n[0], s = n[4], o = n[8], c = n[1], l = n[5], h = n[9], u = n[2], f = n[6], v = n[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Je(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, v), this._z = Math.atan2(-s, a)) : (this._x = Math.atan2(f, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Je(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, v), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-u, a), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Je(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, v), this._z = Math.atan2(-s, l)) : (this._y = 0, this._z = Math.atan2(c, a));
        break;
      case "ZYX":
        this._y = Math.asin(-Je(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, v), this._z = Math.atan2(c, a)) : (this._x = 0, this._z = Math.atan2(-s, l));
        break;
      case "YZX":
        this._z = Math.asin(Je(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-u, a)) : (this._x = 0, this._y = Math.atan2(o, v));
        break;
      case "XZY":
        this._z = Math.asin(-Je(s, -1, 1)), Math.abs(s) < 0.9999999 ? (this._x = Math.atan2(f, l), this._y = Math.atan2(o, a)) : (this._x = Math.atan2(-h, v), this._y = 0);
        break;
      default:
        He("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, r === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, r) {
    return gh.makeRotationFromQuaternion(e), this.setFromRotationMatrix(gh, t, r);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return vh.setFromEuler(this), this.setFromQuaternion(vh, e);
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
$r.DEFAULT_ORDER = "XYZ";
class bd {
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
let We = (co = class {
  constructor(i, e, t, r, n, a, s, o, c) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], i !== void 0 && this.set(i, e, t, r, n, a, s, o, c);
  }
  set(i, e, t, r, n, a, s, o, c) {
    const l = this.elements;
    return l[0] = i, l[1] = r, l[2] = s, l[3] = e, l[4] = n, l[5] = o, l[6] = t, l[7] = a, l[8] = c, this;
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
    const t = i.elements, r = e.elements, n = this.elements, a = t[0], s = t[3], o = t[6], c = t[1], l = t[4], h = t[7], u = t[2], f = t[5], v = t[8], m = r[0], g = r[3], d = r[6], p = r[1], y = r[4], R = r[7], M = r[2], E = r[5], b = r[8];
    return n[0] = a * m + s * p + o * M, n[3] = a * g + s * y + o * E, n[6] = a * d + s * R + o * b, n[1] = c * m + l * p + h * M, n[4] = c * g + l * y + h * E, n[7] = c * d + l * R + h * b, n[2] = u * m + f * p + v * M, n[5] = u * g + f * y + v * E, n[8] = u * d + f * R + v * b, this;
  }
  multiplyScalar(i) {
    const e = this.elements;
    return e[0] *= i, e[3] *= i, e[6] *= i, e[1] *= i, e[4] *= i, e[7] *= i, e[2] *= i, e[5] *= i, e[8] *= i, this;
  }
  determinant() {
    const i = this.elements, e = i[0], t = i[1], r = i[2], n = i[3], a = i[4], s = i[5], o = i[6], c = i[7], l = i[8];
    return e * a * l - e * s * c - t * n * l + t * s * o + r * n * c - r * a * o;
  }
  invert() {
    const i = this.elements, e = i[0], t = i[1], r = i[2], n = i[3], a = i[4], s = i[5], o = i[6], c = i[7], l = i[8], h = l * a - s * c, u = s * o - l * n, f = c * n - a * o, v = e * h + t * u + r * f;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const m = 1 / v;
    return i[0] = h * m, i[1] = (r * c - l * t) * m, i[2] = (s * t - r * a) * m, i[3] = u * m, i[4] = (l * e - r * o) * m, i[5] = (r * n - s * e) * m, i[6] = f * m, i[7] = (t * o - c * e) * m, i[8] = (a * e - t * n) * m, this;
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
  setUvTransform(i, e, t, r, n, a, s) {
    const o = Math.cos(n), c = Math.sin(n);
    return this.set(t * o, t * c, -t * (o * a + c * s) + a + i, -r * c, r * o, -r * (-c * a + o * s) + s + e, 0, 0, 1), this;
  }
  scale(i, e) {
    return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(To.makeScale(i, e)), this;
  }
  rotate(i) {
    return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(To.makeRotation(-i)), this;
  }
  translate(i, e) {
    return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(To.makeTranslation(i, e)), this;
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
}, co.prototype.isMatrix3 = !0, co);
const To = new We();
let dm = 0;
const _h = new $(), tn = new Yn(), Hi = new wt(), qa = new $(), la = new $(), pm = new $(), fm = new Yn(), xh = new $(1, 0, 0), Sh = new $(0, 1, 0), Mh = new $(0, 0, 1), yh = { type: "added" }, mm = { type: "removed" }, rn = { type: "childadded", child: null }, Ro = { type: "childremoved", child: null };
let Ao = !0, Co = !0;
class ni extends Jr {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: dm++ }), this.uuid = ka(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = ni.DEFAULT_UP.clone();
    const e = new $(), t = new $r(), r = new Yn(), n = new $(1, 1, 1);
    function a() {
      r.setFromEuler(t, !1);
    }
    function s() {
      t.setFromQuaternion(r, void 0, !1);
    }
    t._onChange(a), r._onChange(s), Object.defineProperties(this, { position: { configurable: !0, enumerable: !0, value: e }, rotation: { configurable: !0, enumerable: !0, value: t }, quaternion: { configurable: !0, enumerable: !0, value: r }, scale: { configurable: !0, enumerable: !0, value: n }, modelViewMatrix: { value: new wt() }, normalMatrix: { value: new We() } }), this.matrix = new wt(), this.matrixWorld = new wt(), this.matrixAutoUpdate = Ao, this.matrixWorldAutoUpdate = Co, this.matrixWorldNeedsUpdate = !1, this.layers = new bd(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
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
    return tn.setFromAxisAngle(e, t), this.quaternion.multiply(tn), this;
  }
  rotateOnWorldAxis(e, t) {
    return tn.setFromAxisAngle(e, t), this.quaternion.premultiply(tn), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(xh, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Sh, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Mh, e);
  }
  translateOnAxis(e, t) {
    return _h.copy(e).applyQuaternion(this.quaternion), this.position.add(_h.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(xh, e);
  }
  translateY(e) {
    return this.translateOnAxis(Sh, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Mh, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Hi.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, r) {
    e.isVector3 ? qa.copy(e) : qa.set(e, t, r);
    const n = this.parent;
    this.updateWorldMatrix(!0, !1), la.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Hi.lookAt(la, qa, this.up) : Hi.lookAt(qa, la, this.up), this.quaternion.setFromRotationMatrix(Hi), n && (Hi.extractRotation(n.matrixWorld), tn.setFromRotationMatrix(Hi), this.quaternion.premultiply(tn.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (at("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(yh), rn.child = e, this.dispatchEvent(rn), rn.child = null) : at("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let r = 0; r < arguments.length; r++) this.remove(arguments[r]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(mm), Ro.child = e, this.dispatchEvent(Ro), Ro.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), Hi.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Hi.multiply(e.parent.matrixWorld)), e.applyMatrix4(Hi), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(yh), rn.child = e, this.dispatchEvent(rn), rn.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let r = 0, n = this.children.length; r < n; r++) {
      const a = this.children[r].getObjectByProperty(e, t);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(e, t, r = []) {
    this[e] === t && r.push(this);
    const n = this.children;
    for (let a = 0, s = n.length; a < s; a++) n[a].getObjectsByProperty(e, t, r);
    return r;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(la, e, pm), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(la, fm, e), e;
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
    for (let r = 0, n = t.length; r < n; r++) t[r].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let r = 0, n = t.length; r < n; r++) t[r].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, r = e.y, n = e.z, a = this.matrix.elements;
      a[12] += t - a[0] * t - a[4] * r - a[8] * n, a[13] += r - a[1] * t - a[5] * r - a[9] * n, a[14] += n - a[2] * t - a[6] * r - a[10] * n;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
    const t = this.children;
    for (let r = 0, n = t.length; r < n; r++) t[r].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, r = !1) {
    const n = this.parent;
    if (e === !0 && n !== null && n.updateWorldMatrix(!0, !1) === !0 && (r = !0), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || r) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, r = !0), t === !0) {
      const a = this.children;
      for (let s = 0, o = a.length; s < o; s++) a[s].updateWorldMatrix(!1, !0, r);
    }
    return r;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", r = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, r.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    const n = {};
    n.uuid = this.uuid, n.type = this.type, n.name = this.name, n.castShadow = this.castShadow, n.receiveShadow = this.receiveShadow, n.visible = this.visible, n.frustumCulled = this.frustumCulled, n.renderOrder = this.renderOrder, n.static = this.static, n.matrixAutoUpdate = this.matrixAutoUpdate, n.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate, Object.keys(this.userData).length > 0 && (n.userData = this.userData), n.layers = this.layers.mask, n.matrix = this.matrix.toArray(), n.up = this.up.toArray(), this.pivot !== null && (n.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (n.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (n.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isMesh && (n.count = this.count), this.isInstancedMesh && (n.type = "InstancedMesh", n.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (n.instanceColor = this.instanceColor.toJSON()), this.morphTexture !== null && (n.morphTexture = this.morphTexture.toJSON(e))), this.isBatchedMesh && (n.type = "BatchedMesh", n.perObjectFrustumCulled = this.perObjectFrustumCulled, n.sortObjects = this.sortObjects, n.drawRanges = this._drawRanges, n.reservedRanges = this._reservedRanges, n.geometryInfo = this._geometryInfo.map((o) => ({ ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })), n.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), n.availableInstanceIds = this._availableInstanceIds.slice(), n.availableGeometryIds = this._availableGeometryIds.slice(), n.nextIndexStart = this._nextIndexStart, n.nextVertexStart = this._nextVertexStart, n.geometryCount = this._geometryCount, n.maxInstanceCount = this._maxInstanceCount, n.maxVertexCount = this._maxVertexCount, n.maxIndexCount = this._maxIndexCount, n.geometryInitialized = this._geometryInitialized, n.matricesTexture = this._matricesTexture.toJSON(e), n.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (n.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (n.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (n.boundingBox = this.boundingBox.toJSON()));
    function a(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(e)), c.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? n.background = this.background.toJSON() : this.background.isTexture && (n.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (n.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      n.geometry = a(e.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const c = o.shapes;
        if (Array.isArray(c)) for (let l = 0, h = c.length; l < h; l++) {
          const u = c[l];
          a(e.shapes, u);
        }
        else a(e.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (n.bindMode = this.bindMode, n.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (a(e.skeletons, this.skeleton), n.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      const o = [];
      for (let c = 0, l = this.material.length; c < l; c++) o.push(a(e.materials, this.material[c]));
      n.material = o;
    } else n.material = a(e.materials, this.material);
    if (this.children.length > 0) {
      n.children = [];
      for (let o = 0; o < this.children.length; o++) n.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      n.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const c = this.animations[o];
        n.animations.push(a(e.animations, c));
      }
    }
    if (t) {
      const o = s(e.geometries), c = s(e.materials), l = s(e.textures), h = s(e.images), u = s(e.shapes), f = s(e.skeletons), v = s(e.animations), m = s(e.nodes);
      o.length > 0 && (r.geometries = o), c.length > 0 && (r.materials = c), l.length > 0 && (r.textures = l), h.length > 0 && (r.images = h), u.length > 0 && (r.shapes = u), f.length > 0 && (r.skeletons = f), v.length > 0 && (r.animations = v), m.length > 0 && (r.nodes = m);
    }
    return r.object = n, r;
    function s(o) {
      const c = [];
      for (const l in o) {
        const h = o[l];
        delete h.metadata, c.push(h);
      }
      return c;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0) for (let r = 0; r < e.children.length; r++) {
      const n = e.children[r];
      this.add(n.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  static get DEFAULT_MATRIX_AUTO_UPDATE() {
    return er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), Ao;
  }
  static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
    er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), Ao = e;
  }
  static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
    return er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), Co;
  }
  static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
    er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), Co = e;
  }
}
ni.DEFAULT_UP = new $(0, 1, 0);
let oc = class extends ni {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new $r(), this.environmentIntensity = 1, this.environmentRotation = new $r(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(i, e) {
    return super.copy(i, e), this.background = i.background !== null ? i.background.clone() : null, this.environment = i.environment !== null ? i.environment.clone() : null, this.fog = i.fog !== null ? i.fog.clone() : null, this.backgroundBlurriness = i.backgroundBlurriness, this.backgroundIntensity = i.backgroundIntensity, this.backgroundRotation.copy(i.backgroundRotation), this.environmentIntensity = i.environmentIntensity, this.environmentRotation.copy(i.environmentRotation), this.overrideMaterial = i.overrideMaterial !== null ? i.overrideMaterial.clone() : null, this.matrixAutoUpdate = i.matrixAutoUpdate, this;
  }
  toJSON(i) {
    const e = super.toJSON(i);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), e.object.backgroundBlurriness = this.backgroundBlurriness, e.object.backgroundIntensity = this.backgroundIntensity, e.object.backgroundRotation = this.backgroundRotation.toArray(), e.object.environmentIntensity = this.environmentIntensity, e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
};
const Ya = new $(), $a = new Yn(), Pi = new $();
class wd extends ni {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new wt(), this.projectionMatrix = new wt(), this.projectionMatrixInverse = new wt(), this.coordinateSystem = Ri, this._reversedDepth = !1;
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
    super.updateMatrixWorld(e), this.matrixWorld.decompose(Ya, $a, Pi), Pi.x === 1 && Pi.y === 1 && Pi.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Ya, $a, Pi.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, r = !1) {
    const n = super.updateWorldMatrix(e, t, r);
    return this.matrixWorld.decompose(Ya, $a, Pi), Pi.x === 1 && Pi.y === 1 && Pi.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Ya, $a, Pi.set(1, 1, 1)).invert(), n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
let Ke = (ho = class {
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
    return this.x = Je(this.x, i.x, e.x), this.y = Je(this.y, i.y, e.y), this;
  }
  clampScalar(i, e) {
    return this.x = Je(this.x, i, e), this.y = Je(this.y, i, e), this;
  }
  clampLength(i, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(Je(t, i, e));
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
    return Math.acos(Je(t, -1, 1));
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
    const t = Math.cos(e), r = Math.sin(e), n = this.x - i.x, a = this.y - i.y;
    return this.x = n * t - a * r + i.x, this.y = n * r + a * t + i.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, ho.prototype.isVector2 = !0, ho);
const hr = new $(), bh = new Ke(), wh = new Ke();
class Vt extends wd {
  constructor(e = 50, t = 1, r = 0.1, n = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = r, this.far = n, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = ac * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const e = Math.tan(bo * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return ac * 2 * Math.atan(Math.tan(bo * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, r) {
    hr.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(hr.x, hr.y).multiplyScalar(-e / hr.z), hr.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), r.set(hr.x, hr.y).multiplyScalar(-e / hr.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, bh, wh), t.subVectors(wh, bh);
  }
  setViewOffset(e, t, r, n, a, s) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = r, this.view.offsetY = n, this.view.width = a, this.view.height = s, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(bo * 0.5 * this.fov) / this.zoom, r = 2 * t, n = this.aspect * r, a = -0.5 * n;
    const s = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = s.fullWidth, l = s.fullHeight;
      a += s.offsetX * n / c, t -= s.offsetY * r / l, n *= s.width / c, r *= s.height / l;
    }
    const o = this.filmOffset;
    o !== 0 && (a += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(a, a + n, t, t - r, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
const Eh = new We().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), Th = new We().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function gm() {
  const i = { enabled: !0, workingColorSpace: Ys, spaces: {}, convert: function(n, a, s) {
    return this.enabled === !1 || a === s || !a || !s || (this.spaces[a].transfer === ot && (n.r = rr(n.r), n.g = rr(n.g), n.b = rr(n.b)), this.spaces[a].primaries !== this.spaces[s].primaries && (n.applyMatrix3(this.spaces[a].toXYZ), n.applyMatrix3(this.spaces[s].fromXYZ)), this.spaces[s].transfer === ot && (n.r = zn(n.r), n.g = zn(n.g), n.b = zn(n.b))), n;
  }, workingToColorSpace: function(n, a) {
    return this.convert(n, this.workingColorSpace, a);
  }, colorSpaceToWorking: function(n, a) {
    return this.convert(n, a, this.workingColorSpace);
  }, getPrimaries: function(n) {
    return this.spaces[n].primaries;
  }, getTransfer: function(n) {
    return n === xr ? $s : this.spaces[n].transfer;
  }, getToneMappingMode: function(n) {
    return this.spaces[n].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(n, a = this.workingColorSpace) {
    return n.fromArray(this.spaces[a].luminanceCoefficients);
  }, define: function(n) {
    Object.assign(this.spaces, n);
  }, _getMatrix: function(n, a, s) {
    return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ);
  }, _getDrawingBufferColorSpace: function(n) {
    return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(n = this.workingColorSpace) {
    return this.spaces[n].workingColorSpaceConfig.unpackColorSpace;
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], r = [0.3127, 0.329];
  return i.define({ [Ys]: { primaries: e, whitePoint: r, transfer: $s, toXYZ: Eh, fromXYZ: Th, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: mi }, outputColorSpaceConfig: { drawingBufferColorSpace: mi } }, [mi]: { primaries: e, whitePoint: r, transfer: ot, toXYZ: Eh, fromXYZ: Th, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: mi } } }), i;
}
const Qe = gm();
function rr(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function zn(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const Ed = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Mi = { h: 0, s: 0, l: 0 }, Ir = { h: 0, s: 0, l: 0 };
function Po(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class Ze {
  constructor(e, t, r) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, r);
  }
  set(e, t, r) {
    if (t === void 0 && r === void 0) {
      const n = e;
      n && n.isColor ? this.copy(n) : typeof n == "number" ? this.setHex(n) : typeof n == "string" && this.setStyle(n);
    } else this.setRGB(e, t, r);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = mi) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Qe.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, r, n = Qe.workingColorSpace) {
    return this.r = e, this.g = t, this.b = r, Qe.colorSpaceToWorking(this, n), this;
  }
  setHSL(e, t, r, n = Qe.workingColorSpace) {
    if (e = om(e, 1), t = Je(t, 0, 1), r = Je(r, 0, 1), t === 0) this.r = this.g = this.b = r;
    else {
      const a = r <= 0.5 ? r * (1 + t) : r + t - r * t, s = 2 * r - a;
      this.r = Po(s, a, e + 1 / 3), this.g = Po(s, a, e), this.b = Po(s, a, e - 1 / 3);
    }
    return Qe.colorSpaceToWorking(this, n), this;
  }
  setStyle(e, t = mi) {
    function r(a) {
      a !== void 0 && parseFloat(a) < 1 && He("Color: Alpha component of " + e + " will be ignored.");
    }
    let n;
    if (n = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let a;
      const s = n[1], o = n[2];
      switch (s) {
        case "rgb":
        case "rgba":
          if (a = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return r(a[4]), this.setRGB(Math.min(255, parseInt(a[1], 10)) / 255, Math.min(255, parseInt(a[2], 10)) / 255, Math.min(255, parseInt(a[3], 10)) / 255, t);
          if (a = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return r(a[4]), this.setRGB(Math.min(100, parseFloat(a[1])) / 100, Math.min(100, parseFloat(a[2])) / 100, Math.min(100, parseFloat(a[3])) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (a = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return r(a[4]), this.setHSL(parseFloat(a[1]) / 360, parseFloat(a[2]) / 100, parseFloat(a[3]) / 100, t);
          break;
        default:
          He("Color: Unknown color model " + e);
      }
    } else if (n = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const a = n[1], s = a.length;
      if (s === 3) return this.setRGB(parseInt(a.charAt(0), 16) / 15, parseInt(a.charAt(1), 16) / 15, parseInt(a.charAt(2), 16) / 15, t);
      if (s === 6) return this.setHex(parseInt(a, 16), t);
      He("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = mi) {
    const r = Ed[e.toLowerCase()];
    return r !== void 0 ? this.setHex(r, t) : He("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = rr(e.r), this.g = rr(e.g), this.b = rr(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = zn(e.r), this.g = zn(e.g), this.b = zn(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = mi) {
    return Qe.workingToColorSpace(Wt.copy(this), e), Math.round(Je(Wt.r * 255, 0, 255)) * 65536 + Math.round(Je(Wt.g * 255, 0, 255)) * 256 + Math.round(Je(Wt.b * 255, 0, 255));
  }
  getHexString(e = mi) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = Qe.workingColorSpace) {
    Qe.workingToColorSpace(Wt.copy(this), t);
    const r = Wt.r, n = Wt.g, a = Wt.b, s = Math.max(r, n, a), o = Math.min(r, n, a);
    let c, l;
    const h = (o + s) / 2;
    if (o === s) c = 0, l = 0;
    else {
      const u = s - o;
      switch (l = h <= 0.5 ? u / (s + o) : u / (2 - s - o), s) {
        case r:
          c = (n - a) / u + (n < a ? 6 : 0);
          break;
        case n:
          c = (a - r) / u + 2;
          break;
        case a:
          c = (r - n) / u + 4;
          break;
      }
      c /= 6;
    }
    return e.h = c, e.s = l, e.l = h, e;
  }
  getRGB(e, t = Qe.workingColorSpace) {
    return Qe.workingToColorSpace(Wt.copy(this), t), e.r = Wt.r, e.g = Wt.g, e.b = Wt.b, e;
  }
  getStyle(e = mi) {
    Qe.workingToColorSpace(Wt.copy(this), e);
    const t = Wt.r, r = Wt.g, n = Wt.b;
    return e !== mi ? `color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(r * 255)},${Math.round(n * 255)})`;
  }
  offsetHSL(e, t, r) {
    return this.getHSL(Mi), this.setHSL(Mi.h + e, Mi.s + t, Mi.l + r);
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
    this.getHSL(Mi), e.getHSL(Ir), Mi.s === 0 && (Mi.h = Ir.h), Ir.s === 0 && (Ir.h = Mi.h);
    const r = wo(Mi.h, Ir.h, t), n = wo(Mi.s, Ir.s, t), a = wo(Mi.l, Ir.l, t);
    return this.setHSL(r, n, a), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, r = this.g, n = this.b, a = e.elements;
    return this.r = a[0] * t + a[3] * r + a[6] * n, this.g = a[1] * t + a[4] * r + a[7] * n, this.b = a[2] * t + a[5] * r + a[8] * n, this;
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
const Wt = new Ze();
Ze.NAMES = Ed;
class Rc {
  constructor(e, t = 1, r = 1e3) {
    this.isFog = !0, this.name = "", this.color = new Ze(e), this.near = t, this.far = r;
  }
  clone() {
    return new Rc(this.color, this.near, this.far);
  }
  toJSON() {
    return { type: "Fog", name: this.name, color: this.color.getHex(), near: this.near, far: this.far };
  }
}
class Ac {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new Ze(e), this.density = t;
  }
  clone() {
    return new Ac(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
}
class Ga {
  constructor(e = new $(1 / 0, 1 / 0, 1 / 0), t = new $(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, r = e.length; t < r; t += 3) this.expandByPoint(yi.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, r = e.count; t < r; t++) this.expandByPoint(yi.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, r = e.length; t < r; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const r = yi.copy(t).multiplyScalar(0.5);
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
      const a = r.getAttribute("position");
      if (t === !0 && a !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0) for (let s = 0, o = a.count; s < o; s++) e.isMesh === !0 ? e.getVertexPosition(s, yi) : yi.fromBufferAttribute(a, s), yi.applyMatrix4(e.matrixWorld), this.expandByPoint(yi);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Ka.copy(e.boundingBox)) : (r.boundingBox === null && r.computeBoundingBox(), Ka.copy(r.boundingBox)), Ka.applyMatrix4(e.matrixWorld), this.union(Ka);
    }
    const n = e.children;
    for (let a = 0, s = n.length; a < s; a++) this.expandByObject(n[a], t);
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
    return e.isEmpty() ? !1 : (this.clampPoint(e.center, yi), yi.distanceToSquared(e.center) <= e.radius * e.radius);
  }
  intersectsPlane(e) {
    let t, r;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, r = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, r = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, r += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, r += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, r += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, r += e.normal.z * this.min.z), t <= -e.constant && r >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty() || (this.getCenter(ca), Ja.subVectors(this.max, ca), nn.subVectors(e.a, ca), an.subVectors(e.b, ca), sn.subVectors(e.c, ca), !Lo(vm, nn, an, sn, Ja))) return !1;
    ur.subVectors(an, nn), dr.subVectors(sn, an), Or.subVectors(nn, sn);
    let t = [0, -ur.z, ur.y, 0, -dr.z, dr.y, 0, -Or.z, Or.y, ur.z, 0, -ur.x, dr.z, 0, -dr.x, Or.z, 0, -Or.x, -ur.y, ur.x, 0, -dr.y, dr.x, 0, -Or.y, Or.x, 0];
    return Lo(t, nn, an, sn, Ja) ? (Za.crossVectors(ur, dr), t = [Za.x, Za.y, Za.z], Lo(t, nn, an, sn, Ja)) : !1;
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, yi).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(yi).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Wi[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Wi[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Wi[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Wi[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Wi[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Wi[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Wi[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Wi[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Wi), this);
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
const Wi = [new $(), new $(), new $(), new $(), new $(), new $(), new $(), new $()], yi = new $(), Ka = new Ga(), nn = new $(), an = new $(), sn = new $(), ur = new $(), dr = new $(), Or = new $(), ca = new $(), Ja = new $(), Za = new $(), Fr = new $(), vm = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function Lo(i, e, t, r, n) {
  for (let a = 0, s = i.length - 3; a <= s; a += 3) {
    Fr.fromArray(i, a);
    const o = n.x * Math.abs(Fr.x) + n.y * Math.abs(Fr.y) + n.z * Math.abs(Fr.z), c = e.dot(Fr), l = t.dot(Fr), h = r.dot(Fr);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o) return !1;
  }
  return !0;
}
const _m = new Ga(), ha = new $(), Do = new $();
class Cc {
  constructor(e = new $(), t = -1) {
    this.isSphere = !0, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const r = this.center;
    t !== void 0 ? r.copy(t) : _m.setFromPoints(e).getCenter(r);
    let n = 0;
    for (let a = 0, s = e.length; a < s; a++) n = Math.max(n, r.distanceToSquared(e[a]));
    return this.radius = Math.sqrt(n), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return this.radius >= 0 && e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    if (this.isEmpty() || e.isEmpty()) return !1;
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    const r = this.center.distanceToSquared(e);
    return t.copy(e), r > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    ha.subVectors(e, this.center);
    const t = ha.lengthSq();
    if (t > this.radius * this.radius) {
      const r = Math.sqrt(t), n = (r - this.radius) * 0.5;
      this.center.addScaledVector(ha, n / r), this.radius += n;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Do.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(ha.copy(e.center).add(Do)), this.expandByPoint(ha.copy(e.center).sub(Do))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
const No = new $(), xm = new $(), Sm = new We();
class fr {
  constructor(e = new $(1, 0, 0), t = 0) {
    this.isPlane = !0, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, r, n) {
    return this.normal.set(e, t, r), this.constant = n, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, r) {
    const n = No.subVectors(r, t).cross(xm.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(n, e), this;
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
    const n = e.delta(No), a = this.normal.dot(n);
    if (a === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const s = -(e.start.dot(this.normal) + this.constant) / a;
    return r === !0 && (s < 0 || s > 1) ? null : t.copy(e.start).addScaledVector(n, s);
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
    const r = t || Sm.getNormalMatrix(e), n = this.coplanarPoint(No).applyMatrix4(e), a = this.normal.applyMatrix3(r).normalize();
    return this.constant = -n.dot(a), this;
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
const zr = new Cc(), Mm = new Ke(0.5, 0.5), Qa = new $();
class Oa {
  constructor(e = new fr(), t = new fr(), r = new fr(), n = new fr(), a = new fr(), s = new fr()) {
    this.planes = [e, t, r, n, a, s];
  }
  set(e, t, r, n, a, s) {
    const o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(r), o[3].copy(n), o[4].copy(a), o[5].copy(s), this;
  }
  copy(e) {
    const t = this.planes;
    for (let r = 0; r < 6; r++) t[r].copy(e.planes[r]);
    return this;
  }
  setFromProjectionMatrix(e, t = Ri, r = !1) {
    const n = this.planes, a = e.elements, s = a[0], o = a[1], c = a[2], l = a[3], h = a[4], u = a[5], f = a[6], v = a[7], m = a[8], g = a[9], d = a[10], p = a[11], y = a[12], R = a[13], M = a[14], E = a[15];
    if (n[0].setComponents(l - s, v - h, p - m, E - y).normalize(), n[1].setComponents(l + s, v + h, p + m, E + y).normalize(), n[2].setComponents(l + o, v + u, p + g, E + R).normalize(), n[3].setComponents(l - o, v - u, p - g, E - R).normalize(), r) n[4].setComponents(c, f, d, M).normalize(), n[5].setComponents(l - c, v - f, p - d, E - M).normalize();
    else if (n[4].setComponents(l - c, v - f, p - d, E - M).normalize(), t === Ri) n[5].setComponents(l + c, v + f, p + d, E + M).normalize();
    else if (t === Ua) n[5].setComponents(c, f, d, M).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(zr);
  }
  intersectsSprite(e) {
    zr.center.set(0, 0, 0);
    const t = Mm.distanceTo(e.center);
    return zr.radius = 0.7071067811865476 + t, zr.applyMatrix4(e.matrixWorld), this.intersectsSphere(zr);
  }
  intersectsSphere(e) {
    const t = this.planes, r = e.center, n = -e.radius;
    for (let a = 0; a < 6; a++) if (t[a].distanceToPoint(r) < n) return !1;
    return !0;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let r = 0; r < 6; r++) {
      const n = t[r];
      if (Qa.x = n.normal.x > 0 ? e.max.x : e.min.x, Qa.y = n.normal.y > 0 ? e.max.y : e.min.y, Qa.z = n.normal.z > 0 ? e.max.z : e.min.z, n.distanceToPoint(Qa) < 0) return !1;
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
const Rh = new wt();
class Pc {
  constructor() {
    this.coordinateSystem = Ri, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e) {
    const t = e.cameras, r = this._frustums;
    for (let n = 0; n < t.length; n++) {
      const a = t[n];
      Rh.multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse), r[n] === void 0 && (r[n] = new Oa()), r[n].setFromProjectionMatrix(Rh, a.coordinateSystem, a.reversedDepth);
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
    for (let n = 0; n < e._count; n++) t[n] === void 0 && (t[n] = new Oa()), t[n].copy(r[n]);
    return this._count = e._count, this;
  }
  clone() {
    return new Pc().copy(this);
  }
}
const Td = class {
  constructor(e = 0, t = 0, r = 0, n = 1) {
    this.x = e, this.y = t, this.z = r, this.w = n;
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
  set(e, t, r, n) {
    return this.x = e, this.y = t, this.z = r, this.w = n, this;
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
    const t = this.x, r = this.y, n = this.z, a = this.w, s = e.elements;
    return this.x = s[0] * t + s[4] * r + s[8] * n + s[12] * a, this.y = s[1] * t + s[5] * r + s[9] * n + s[13] * a, this.z = s[2] * t + s[6] * r + s[10] * n + s[14] * a, this.w = s[3] * t + s[7] * r + s[11] * n + s[15] * a, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    const t = Je(e.w, -1, 1);
    this.w = 2 * Math.acos(t);
    const r = Math.sqrt(1 - t * t);
    return r < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / r, this.y = e.y / r, this.z = e.z / r), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, r, n, a;
    const s = e.elements, o = s[0], c = s[4], l = s[8], h = s[1], u = s[5], f = s[9], v = s[2], m = s[6], g = s[10];
    if (Math.abs(c - h) < 0.01 && Math.abs(l - v) < 0.01 && Math.abs(f - m) < 0.01) {
      if (Math.abs(c + h) < 0.1 && Math.abs(l + v) < 0.1 && Math.abs(f + m) < 0.1 && Math.abs(o + u + g - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const p = (o + 1) / 2, y = (u + 1) / 2, R = (g + 1) / 2, M = (c + h) / 4, E = (l + v) / 4, b = (f + m) / 4;
      return p > y && p > R ? p < 0.01 ? (r = 0, n = 0.707106781, a = 0.707106781) : (r = Math.sqrt(p), n = M / r, a = E / r) : y > R ? y < 0.01 ? (r = 0.707106781, n = 0, a = 0.707106781) : (n = Math.sqrt(y), r = M / n, a = b / n) : R < 0.01 ? (r = 0.707106781, n = 0.707106781, a = 0) : (a = Math.sqrt(R), r = E / a, n = b / a), this.set(r, n, a, t), this;
    }
    let d = Math.sqrt((m - f) * (m - f) + (l - v) * (l - v) + (h - c) * (h - c));
    return Math.abs(d) < 1e-3 && (d = 1), this.x = (m - f) / d, this.y = (l - v) / d, this.z = (h - c) / d, this.w = Math.acos((o + u + g - 1) / 2), this;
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
    return this.x = Je(this.x, e.x, t.x), this.y = Je(this.y, e.y, t.y), this.z = Je(this.z, e.z, t.z), this.w = Je(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Je(this.x, e, t), this.y = Je(this.y, e, t), this.z = Je(this.z, e, t), this.w = Je(this.w, e, t), this;
  }
  clampLength(e, t) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(Je(r, e, t));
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
Td.prototype.isVector4 = !0;
let xt = Td;
function Rd() {
  let i = null, e = !1, t = null, r = null;
  function n(a, s) {
    r = i.requestAnimationFrame(n), t(a, s);
  }
  return { start: function() {
    e !== !0 && t !== null && i !== null && (r = i.requestAnimationFrame(n), e = !0);
  }, stop: function() {
    i !== null && i.cancelAnimationFrame(r), e = !1;
  }, setAnimationLoop: function(a) {
    t = a;
  }, setContext: function(a) {
    i = a;
  } };
}
function ym(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(c, l) {
    const h = c.array, u = c.usage, f = h.byteLength, v = i.createBuffer();
    i.bindBuffer(l, v), i.bufferData(l, h, u), c.onUploadCallback();
    let m;
    if (h instanceof Float32Array) m = i.FLOAT;
    else if (typeof Float16Array < "u" && h instanceof Float16Array) m = i.HALF_FLOAT;
    else if (h instanceof Uint16Array) m = i.UNSIGNED_SHORT;
    else if (h instanceof Int16Array) m = i.SHORT;
    else if (h instanceof Uint32Array) m = i.UNSIGNED_INT;
    else if (h instanceof Int32Array) m = i.INT;
    else if (h instanceof Int8Array) m = i.BYTE;
    else if (h instanceof Uint8Array) m = i.UNSIGNED_BYTE;
    else if (h instanceof Uint8ClampedArray) m = i.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + h);
    return { buffer: v, type: m, bytesPerElement: h.BYTES_PER_ELEMENT, version: c.version, size: f };
  }
  function r(c, l, h) {
    const u = l.array, f = l.updateRanges;
    if (i.bindBuffer(h, c), f.length === 0) i.bufferSubData(h, 0, u);
    else {
      f.sort(n);
      let v = 0;
      for (let m = 1; m < f.length; m++) {
        const g = f[v], d = f[m];
        d.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, d.start + d.count - g.start) : (++v, f[v] = d);
      }
      f.length = v + 1;
      for (let m = 0, g = f.length; m < g; m++) {
        const d = f[m];
        i.bufferSubData(h, d.start * u.BYTES_PER_ELEMENT, u, d.start, d.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function n(c, l) {
    return c.start - l.start;
  }
  function a(c) {
    return c.isInterleavedBufferAttribute && (c = c.data), e.get(c);
  }
  function s(c) {
    c.isInterleavedBufferAttribute && (c = c.data);
    const l = e.get(c);
    l && (i.deleteBuffer(l.buffer), e.delete(c));
  }
  function o(c, l) {
    if (c.isInterleavedBufferAttribute && (c = c.data), c.isGLBufferAttribute) {
      const u = e.get(c);
      (!u || u.version < c.version) && e.set(c, { buffer: c.buffer, type: c.type, bytesPerElement: c.elementSize, version: c.version });
      return;
    }
    const h = e.get(c);
    if (h === void 0) e.set(c, t(c, l));
    else if (h.version < c.version) {
      if (h.size !== c.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      r(h.buffer, c, l), h.version = c.version;
    }
  }
  return { get: a, remove: s, update: o };
}
const Vi = new $(), Uo = new $(), es = new $(), ts = new $();
class bm {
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
    return this.origin.copy(this.at(e, Vi)), this;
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
    const t = Vi.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Vi.copy(this.origin).addScaledVector(this.direction, t), Vi.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, r, n) {
    Uo.copy(e).add(t).multiplyScalar(0.5), es.copy(t).sub(e).normalize(), ts.copy(this.origin).sub(Uo);
    const a = e.distanceTo(t) * 0.5, s = -this.direction.dot(es), o = ts.dot(this.direction), c = -ts.dot(es), l = ts.lengthSq(), h = Math.abs(1 - s * s);
    let u, f, v, m;
    if (h > 0) if (u = s * c - o, f = s * o - c, m = a * h, u >= 0) if (f >= -m) if (f <= m) {
      const g = 1 / h;
      u *= g, f *= g, v = u * (u + s * f + 2 * o) + f * (s * u + f + 2 * c) + l;
    } else f = a, u = Math.max(0, -(s * f + o)), v = -u * u + f * (f + 2 * c) + l;
    else f = -a, u = Math.max(0, -(s * f + o)), v = -u * u + f * (f + 2 * c) + l;
    else f <= -m ? (u = Math.max(0, -(-s * a + o)), f = u > 0 ? -a : Math.min(Math.max(-a, -c), a), v = -u * u + f * (f + 2 * c) + l) : f <= m ? (u = 0, f = Math.min(Math.max(-a, -c), a), v = f * (f + 2 * c) + l) : (u = Math.max(0, -(s * a + o)), f = u > 0 ? a : Math.min(Math.max(-a, -c), a), v = -u * u + f * (f + 2 * c) + l);
    else f = s > 0 ? -a : a, u = Math.max(0, -(s * f + o)), v = -u * u + f * (f + 2 * c) + l;
    return r && r.copy(this.origin).addScaledVector(this.direction, u), n && n.copy(Uo).addScaledVector(es, f), v;
  }
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    Vi.subVectors(e.center, this.origin);
    const r = Vi.dot(this.direction), n = Vi.dot(Vi) - r * r, a = e.radius * e.radius;
    if (n > a) return null;
    const s = Math.sqrt(a - n), o = r - s, c = r + s;
    return c < 0 ? null : o < 0 ? this.at(c, t) : this.at(o, t);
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
    let r, n, a, s, o, c;
    const l = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return l >= 0 ? (r = (e.min.x - f.x) * l, n = (e.max.x - f.x) * l) : (r = (e.max.x - f.x) * l, n = (e.min.x - f.x) * l), h >= 0 ? (a = (e.min.y - f.y) * h, s = (e.max.y - f.y) * h) : (a = (e.max.y - f.y) * h, s = (e.min.y - f.y) * h), r > s || a > n || ((a > r || isNaN(r)) && (r = a), (s < n || isNaN(n)) && (n = s), u >= 0 ? (o = (e.min.z - f.z) * u, c = (e.max.z - f.z) * u) : (o = (e.max.z - f.z) * u, c = (e.min.z - f.z) * u), r > c || o > n) || ((o > r || r !== r) && (r = o), (c < n || n !== n) && (n = c), n < 0) ? null : this.at(r >= 0 ? r : n, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Vi) !== null;
  }
  intersectTriangle(e, t, r, n, a) {
    const s = this.origin, o = this.direction, c = o.x, l = o.y, h = o.z, u = e.x - s.x, f = e.y - s.y, v = e.z - s.z, m = t.x - s.x, g = t.y - s.y, d = t.z - s.z, p = r.x - s.x, y = r.y - s.y, R = r.z - s.z, M = Math.abs(c), E = Math.abs(l), b = Math.abs(h);
    let _, w, k, L, G, q, I, W, A, z, H, D;
    if (M >= E && M >= b ? (k = c, q = u, A = m, D = p, c >= 0 ? (_ = l, w = h, L = f, G = v, I = g, W = d, z = y, H = R) : (_ = h, w = l, L = v, G = f, I = d, W = g, z = R, H = y)) : E >= b ? (k = l, q = f, A = g, D = y, l >= 0 ? (_ = h, w = c, L = v, G = u, I = d, W = m, z = R, H = p) : (_ = c, w = h, L = u, G = v, I = m, W = d, z = p, H = R)) : (k = h, q = v, A = d, D = R, h >= 0 ? (_ = c, w = l, L = u, G = f, I = m, W = g, z = p, H = y) : (_ = l, w = c, L = f, G = u, I = g, W = m, z = y, H = p)), k === 0) return null;
    const N = _ / k, K = w / k, he = 1 / k, xe = L - N * q, ke = G - K * q, Z = I - N * A, ue = W - K * A, Ae = z - N * D, Ie = H - K * D, ve = Ae * ue - Ie * Z, Ce = xe * Ie - ke * Ae, rt = Z * ke - ue * xe;
    if (n) {
      if (ve < 0 || Ce < 0 || rt < 0) return null;
    } else if ((ve < 0 || Ce < 0 || rt < 0) && (ve > 0 || Ce > 0 || rt > 0)) return null;
    const Ge = ve + Ce + rt;
    if (Ge === 0) return null;
    const je = he * (ve * q + Ce * A + rt * D);
    return (Ge > 0 ? je < 0 : je > 0) ? null : this.at(je / Ge, a);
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
const bi = new $(), ji = new $(), Io = new $(), Xi = new $(), on = new $(), ln = new $(), Ah = new $(), Oo = new $(), Fo = new $(), zo = new $(), Bo = new xt(), ko = new xt(), Go = new xt();
class Sr {
  constructor(e = new $(), t = new $(), r = new $()) {
    this.a = e, this.b = t, this.c = r;
  }
  static getNormal(e, t, r, n) {
    n.subVectors(r, t), bi.subVectors(e, t), n.cross(bi);
    const a = n.lengthSq();
    return a > 0 ? n.multiplyScalar(1 / Math.sqrt(a)) : n.set(0, 0, 0);
  }
  static getBarycoord(e, t, r, n, a) {
    bi.subVectors(n, t), ji.subVectors(r, t), Io.subVectors(e, t);
    const s = bi.dot(bi), o = bi.dot(ji), c = bi.dot(Io), l = ji.dot(ji), h = ji.dot(Io), u = s * l - o * o;
    if (u === 0) return a.set(0, 0, 0), null;
    const f = 1 / u, v = (l * c - o * h) * f, m = (s * h - o * c) * f;
    return a.set(1 - v - m, m, v);
  }
  static containsPoint(e, t, r, n) {
    return this.getBarycoord(e, t, r, n, Xi) === null ? !1 : Xi.x >= 0 && Xi.y >= 0 && Xi.x + Xi.y <= 1;
  }
  static getInterpolation(e, t, r, n, a, s, o, c) {
    return this.getBarycoord(e, t, r, n, Xi) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(a, Xi.x), c.addScaledVector(s, Xi.y), c.addScaledVector(o, Xi.z), c);
  }
  static getInterpolatedAttribute(e, t, r, n, a, s) {
    return Bo.setScalar(0), ko.setScalar(0), Go.setScalar(0), Bo.fromBufferAttribute(e, t), ko.fromBufferAttribute(e, r), Go.fromBufferAttribute(e, n), s.setScalar(0), s.addScaledVector(Bo, a.x), s.addScaledVector(ko, a.y), s.addScaledVector(Go, a.z), s;
  }
  static isFrontFacing(e, t, r, n) {
    return bi.subVectors(r, t), ji.subVectors(e, t), bi.cross(ji).dot(n) < 0;
  }
  set(e, t, r) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(r), this;
  }
  setFromPointsAndIndices(e, t, r, n) {
    return this.a.copy(e[t]), this.b.copy(e[r]), this.c.copy(e[n]), this;
  }
  setFromAttributeAndIndices(e, t, r, n) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, r), this.c.fromBufferAttribute(e, n), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return bi.subVectors(this.c, this.b), ji.subVectors(this.a, this.b), bi.cross(ji).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Sr.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return Sr.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, r, n, a) {
    return Sr.getInterpolation(e, this.a, this.b, this.c, t, r, n, a);
  }
  containsPoint(e) {
    return Sr.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Sr.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const r = this.a, n = this.b, a = this.c;
    let s, o;
    on.subVectors(n, r), ln.subVectors(a, r), Oo.subVectors(e, r);
    const c = on.dot(Oo), l = ln.dot(Oo);
    if (c <= 0 && l <= 0) return t.copy(r);
    Fo.subVectors(e, n);
    const h = on.dot(Fo), u = ln.dot(Fo);
    if (h >= 0 && u <= h) return t.copy(n);
    const f = c * u - h * l;
    if (f <= 0 && c >= 0 && h <= 0 && c - h > 0) return s = c / (c - h), t.copy(r).addScaledVector(on, s);
    zo.subVectors(e, a);
    const v = on.dot(zo), m = ln.dot(zo);
    if (m >= 0 && v <= m) return t.copy(a);
    const g = v * l - c * m;
    if (g <= 0 && l >= 0 && m <= 0) return o = l / (l - m), t.copy(r).addScaledVector(ln, o);
    const d = h * m - v * u;
    if (d <= 0 && u - h >= 0 && v - m >= 0) return Ah.subVectors(a, n), o = (u - h) / (u - h + (v - m)), t.copy(n).addScaledVector(Ah, o);
    const p = 1 / (d + g + f);
    return s = g * p, o = f * p, t.copy(r).addScaledVector(on, s).addScaledVector(ln, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
let wm = 0;
class ro extends Jr {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: wm++ }), this.uuid = ka(), this.name = "", this.type = "Material", this.blending = Ra, this.side = Xr, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Zu, this.blendDst = Qu, this.blendEquation = Dn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Ze(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Da, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Kf, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = yo, this.stencilZFail = yo, this.stencilZPass = yo, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
        He(`Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      const n = this[t];
      if (n === void 0) {
        He(`Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      n && n.isColor ? n.set(r) : n && n.isVector2 && r && r.isVector2 || n && n.isEuler && r && r.isEuler || n && n.isVector3 && r && r.isVector3 ? n.copy(r) : this[t] = r;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const r = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    r.uuid = this.uuid, r.type = this.type, r.blending = this.blending, r.side = this.side, r.shadowSide = this.shadowSide, r.vertexColors = this.vertexColors, r.opacity = this.opacity, r.transparent = this.transparent, r.blendSrc = this.blendSrc, r.blendDst = this.blendDst, r.blendEquation = this.blendEquation, r.blendSrcAlpha = this.blendSrcAlpha, r.blendDstAlpha = this.blendDstAlpha, r.blendEquationAlpha = this.blendEquationAlpha, r.blendColor = this.blendColor.getHex(), r.blendAlpha = this.blendAlpha, r.depthFunc = this.depthFunc, r.depthTest = this.depthTest, r.depthWrite = this.depthWrite, r.colorWrite = this.colorWrite, r.clipIntersection = this.clipIntersection, r.clipShadows = this.clipShadows, r.stencilWriteMask = this.stencilWriteMask, r.stencilFunc = this.stencilFunc, r.stencilRef = this.stencilRef, r.stencilFuncMask = this.stencilFuncMask, r.stencilFail = this.stencilFail, r.stencilZFail = this.stencilZFail, r.stencilZPass = this.stencilZPass, r.stencilWrite = this.stencilWrite, r.polygonOffset = this.polygonOffset, r.polygonOffsetFactor = this.polygonOffsetFactor, r.polygonOffsetUnits = this.polygonOffsetUnits, r.dithering = this.dithering, r.alphaTest = this.alphaTest, r.alphaHash = this.alphaHash, r.alphaToCoverage = this.alphaToCoverage, r.premultipliedAlpha = this.premultipliedAlpha, r.forceSinglePass = this.forceSinglePass, r.allowOverride = this.allowOverride, r.visible = this.visible, r.toneMapped = this.toneMapped, r.name = this.name, this.color && this.color.isColor && (r.color = this.color.getHex()), this.roughness !== void 0 && (r.roughness = this.roughness), this.metalness !== void 0 && (r.metalness = this.metalness), this.sheen !== void 0 && (r.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (r.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (r.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (r.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (r.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (r.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (r.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (r.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (r.shininess = this.shininess), this.clearcoat !== void 0 && (r.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (r.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (r.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (r.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (r.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (r.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (r.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, r.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (r.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (r.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (r.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (r.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (r.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (r.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (r.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (r.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (r.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (r.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (r.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (r.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (r.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (r.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (r.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (r.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (r.lightMap = this.lightMap.toJSON(e).uuid, r.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (r.aoMap = this.aoMap.toJSON(e).uuid, r.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (r.bumpMap = this.bumpMap.toJSON(e).uuid, r.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (r.normalMap = this.normalMap.toJSON(e).uuid, r.normalMapType = this.normalMapType, r.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (r.displacementMap = this.displacementMap.toJSON(e).uuid, r.displacementScale = this.displacementScale, r.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (r.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (r.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (r.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (r.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (r.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (r.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (r.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (r.combine = this.combine)), this.envMapRotation !== void 0 && (r.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (r.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (r.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (r.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (r.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (r.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (r.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (r.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (r.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (r.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (r.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (r.size = this.size), this.sizeAttenuation !== void 0 && (r.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (r.clippingPlanes = this.clippingPlanes.map((a) => a.toJSON())), this.rotation !== void 0 && (r.rotation = this.rotation), this.depthPacking !== void 0 && (r.depthPacking = this.depthPacking), this.linewidth !== void 0 && (r.linewidth = this.linewidth), this.linecap !== void 0 && (r.linecap = this.linecap), this.linejoin !== void 0 && (r.linejoin = this.linejoin), this.dashSize !== void 0 && (r.dashSize = this.dashSize), this.gapSize !== void 0 && (r.gapSize = this.gapSize), this.scale !== void 0 && (r.scale = this.scale), this.wireframe !== void 0 && (r.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (r.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (r.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (r.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (r.flatShading = this.flatShading), this.fog !== void 0 && (r.fog = this.fog), Object.keys(this.userData).length > 0 && (r.userData = this.userData);
    function n(a) {
      const s = [];
      for (const o in a) {
        const c = a[o];
        delete c.metadata, s.push(c);
      }
      return s;
    }
    if (t) {
      const a = n(e.textures), s = n(e.images);
      a.length > 0 && (r.textures = a), s.length > 0 && (r.images = s);
    }
    return r;
  }
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new Ze().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance === null ? 1 / 0 : e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((r) => new fr().fromJSON(r))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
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
      const n = t.length;
      r = new Array(n);
      for (let a = 0; a !== n; ++a) r[a] = t[a].clone();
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
class Ad extends ro {
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Ze(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new $r(), this.combine = ed, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const Rt = new $(), is = new Ke();
let Em = 0;
class jr extends Jr {
  constructor(e, t, r = !1) {
    if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Em++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = r, this.usage = im, this.updateRanges = [], this.gpuType = Ei, this.version = 0, this._normalizationScale = e !== void 0 ? Tc(e) : void 0;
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
    for (let n = 0, a = this.itemSize; n < a; n++) this.array[e + n] = t.array[r + n];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, r = this.count; t < r; t++) is.fromBufferAttribute(this, t), is.applyMatrix3(e), this.setXY(t, is.x, is.y);
    else if (this.itemSize === 3) for (let t = 0, r = this.count; t < r; t++) Rt.fromBufferAttribute(this, t), Rt.applyMatrix3(e), this.setXYZ(t, Rt.x, Rt.y, Rt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, r = this.count; t < r; t++) Rt.fromBufferAttribute(this, t), Rt.applyMatrix4(e), this.setXYZ(t, Rt.x, Rt.y, Rt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, r = this.count; t < r; t++) Rt.fromBufferAttribute(this, t), Rt.applyNormalMatrix(e), this.setXYZ(t, Rt.x, Rt.y, Rt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, r = this.count; t < r; t++) Rt.fromBufferAttribute(this, t), Rt.transformDirection(e), this.setXYZ(t, Rt.x, Rt.y, Rt.z);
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
  setXYZ(e, t, r, n) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), r = this._normalize(r), n = this._normalize(n)), this.array[e + 0] = t, this.array[e + 1] = r, this.array[e + 2] = n, this;
  }
  setXYZW(e, t, r, n, a) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), r = this._normalize(r), n = this._normalize(n), a = this._normalize(a)), this.array[e + 0] = t, this.array[e + 1] = r, this.array[e + 2] = n, this.array[e + 3] = a, this;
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
    return t !== void 0 ? Math.max(e / t, -1) : lm(e, this.array);
  }
  _normalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : cm(e, this.array);
  }
}
class Cd extends jr {
  constructor(e, t, r) {
    super(new Uint16Array(e), t, r);
  }
}
class Pd extends jr {
  constructor(e, t, r) {
    super(new Uint32Array(e), t, r);
  }
}
class vi extends jr {
  constructor(e, t, r) {
    super(new Float32Array(e), t, r);
  }
}
let Tm = 0;
const di = new wt(), Ho = new ni(), cn = new $(), si = new Ga(), ua = new Ga(), Li = new $(), rs = new $(), ns = new $();
class Cr extends Jr {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Tm++ }), this.uuid = ka(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = !1;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (rm(e) ? Pd : Cd)(e, 1) : this.index = e, this;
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
      const a = new We().getNormalMatrix(e);
      r.applyNormalMatrix(a), r.needsUpdate = !0;
    }
    const n = this.attributes.tangent;
    return n !== void 0 && (n.transformDirection(e), n.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
  }
  applyQuaternion(e) {
    return di.makeRotationFromQuaternion(e), this.applyMatrix4(di), this;
  }
  rotateX(e) {
    return di.makeRotationX(e), this.applyMatrix4(di), this;
  }
  rotateY(e) {
    return di.makeRotationY(e), this.applyMatrix4(di), this;
  }
  rotateZ(e) {
    return di.makeRotationZ(e), this.applyMatrix4(di), this;
  }
  translate(e, t, r) {
    return di.makeTranslation(e, t, r), this.applyMatrix4(di), this;
  }
  scale(e, t, r) {
    return di.makeScale(e, t, r), this.applyMatrix4(di), this;
  }
  lookAt(e) {
    return Ho.lookAt(e), Ho.updateMatrix(), this.applyMatrix4(Ho.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(cn).negate(), this.translate(cn.x, cn.y, cn.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const r = [];
      for (let n = 0, a = e.length; n < a; n++) {
        const s = e[n];
        r.push(s.x, s.y, s.z || 0);
      }
      this.setAttribute("position", new vi(r, 3));
    } else {
      const r = Math.min(e.length, t.count);
      for (let n = 0; n < r; n++) {
        const a = e[n];
        t.setXYZ(n, a.x, a.y, a.z || 0);
      }
      e.length > t.count && He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ga());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new $(-1 / 0, -1 / 0, -1 / 0), new $(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let r = 0, n = t.length; r < n; r++) {
        const a = t[r];
        si.setFromBufferAttribute(a), this.morphTargetsRelative ? (rs.addVectors(this.boundingBox.min, si.min), ns.addVectors(this.boundingBox.max, si.max), this.boundingBox.expandByPoint(rs), this.boundingBox.expandByPoint(ns)) : (this.boundingBox.expandByPoint(si.min), this.boundingBox.expandByPoint(si.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Cc());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new $(), 1 / 0);
      return;
    }
    if (e) {
      const r = this.boundingSphere.center;
      if (si.setFromBufferAttribute(e), t) for (let a = 0, s = t.length; a < s; a++) {
        const o = t[a];
        ua.setFromBufferAttribute(o), this.morphTargetsRelative ? (rs.addVectors(si.min, ua.min), ns.addVectors(si.max, ua.max), si.expandByPoint(rs), si.expandByPoint(ns)) : (si.expandByPoint(ua.min), si.expandByPoint(ua.max));
      }
      si.getCenter(r);
      let n = 0;
      for (let a = 0, s = e.count; a < s; a++) Li.fromBufferAttribute(e, a), n = Math.max(n, r.distanceToSquared(Li));
      if (t) for (let a = 0, s = t.length; a < s; a++) {
        const o = t[a], c = this.morphTargetsRelative;
        for (let l = 0, h = o.count; l < h; l++) Li.fromBufferAttribute(o, l), c && (cn.fromBufferAttribute(e, l), Li.add(cn)), n = Math.max(n, r.distanceToSquared(Li));
      }
      this.boundingSphere.radius = Math.sqrt(n), isNaN(this.boundingSphere.radius) && at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const r = t.position, n = t.normal, a = t.uv;
    let s = this.getAttribute("tangent");
    (s === void 0 || s.count !== r.count) && (s = new jr(new Float32Array(4 * r.count), 4), this.setAttribute("tangent", s));
    const o = [], c = [], l = new Uint8Array(r.count);
    for (let k = 0; k < r.count; k++) o[k] = new $(), c[k] = new $();
    const h = new $(), u = new $(), f = new $(), v = new Ke(), m = new Ke(), g = new Ke(), d = new $(), p = new $();
    function y(k, L, G) {
      l[k] = l[L] = l[G] = 1, h.fromBufferAttribute(r, k), u.fromBufferAttribute(r, L), f.fromBufferAttribute(r, G), v.fromBufferAttribute(a, k), m.fromBufferAttribute(a, L), g.fromBufferAttribute(a, G), u.sub(h), f.sub(h), m.sub(v), g.sub(v);
      const q = 1 / (m.x * g.y - g.x * m.y);
      isFinite(q) && (d.copy(u).multiplyScalar(g.y).addScaledVector(f, -m.y).multiplyScalar(q), p.copy(f).multiplyScalar(m.x).addScaledVector(u, -g.x).multiplyScalar(q), o[k].add(d), o[L].add(d), o[G].add(d), c[k].add(p), c[L].add(p), c[G].add(p));
    }
    let R = this.groups;
    R.length === 0 && (R = [{ start: 0, count: e.count }]);
    for (let k = 0, L = R.length; k < L; ++k) {
      const G = R[k], q = G.start, I = G.count;
      for (let W = q, A = Math.min(e.count, q + I); W < A; W += 3) y(e.getX(W + 0), e.getX(W + 1), e.getX(W + 2));
    }
    const M = new $(), E = new $(), b = new $(), _ = new $();
    function w(k) {
      b.fromBufferAttribute(n, k), _.copy(b);
      const L = o[k];
      M.copy(L), M.sub(b.multiplyScalar(b.dot(L))).normalize(), M.lengthSq() === 0 && (Math.abs(_.x) < 0.9 ? M.set(1, 0, 0) : M.set(0, 1, 0), M.crossVectors(_, M).normalize()), E.crossVectors(_, L);
      const G = E.dot(c[k]) < 0 ? -1 : 1;
      s.setXYZW(k, M.x, M.y, M.z, G);
    }
    for (let k = 0, L = r.count; k < L; ++k) l[k] && w(k);
    this._transformed = !0;
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let r = this.getAttribute("normal");
      if (r === void 0 || r.count !== t.count) r = new jr(new Float32Array(t.count * 3), 3), this.setAttribute("normal", r);
      else for (let f = 0, v = r.count; f < v; f++) r.setXYZ(f, 0, 0, 0);
      const n = new $(), a = new $(), s = new $(), o = new $(), c = new $(), l = new $(), h = new $(), u = new $();
      if (e) for (let f = 0, v = e.count; f < v; f += 3) {
        const m = e.getX(f + 0), g = e.getX(f + 1), d = e.getX(f + 2);
        n.fromBufferAttribute(t, m), a.fromBufferAttribute(t, g), s.fromBufferAttribute(t, d), h.subVectors(s, a), u.subVectors(n, a), h.cross(u), o.fromBufferAttribute(r, m), c.fromBufferAttribute(r, g), l.fromBufferAttribute(r, d), o.add(h), c.add(h), l.add(h), r.setXYZ(m, o.x, o.y, o.z), r.setXYZ(g, c.x, c.y, c.z), r.setXYZ(d, l.x, l.y, l.z);
      }
      else for (let f = 0, v = t.count; f < v; f += 3) n.fromBufferAttribute(t, f + 0), a.fromBufferAttribute(t, f + 1), s.fromBufferAttribute(t, f + 2), h.subVectors(s, a), u.subVectors(n, a), h.cross(u), r.setXYZ(f + 0, h.x, h.y, h.z), r.setXYZ(f + 1, h.x, h.y, h.z), r.setXYZ(f + 2, h.x, h.y, h.z);
      this.normalizeNormals(), r.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, r = e.count; t < r; t++) Li.fromBufferAttribute(e, t), Li.normalize(), e.setXYZ(t, Li.x, Li.y, Li.z);
  }
  toNonIndexed() {
    function e(o, c) {
      const l = o.array, h = o.itemSize, u = o.normalized, f = new l.constructor(c.length * h);
      let v = 0, m = 0;
      for (let g = 0, d = c.length; g < d; g++) {
        o.isInterleavedBufferAttribute ? v = c[g] * o.data.stride + o.offset : v = c[g] * h;
        for (let p = 0; p < h; p++) f[m++] = l[v++];
      }
      return new jr(f, h, u);
    }
    if (this.index === null) return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new Cr(), r = this.index.array, n = this.attributes;
    for (const o in n) {
      const c = n[o], l = e(c, r);
      t.setAttribute(o, l);
    }
    const a = this.morphAttributes;
    for (const o in a) {
      const c = [], l = a[o];
      for (let h = 0, u = l.length; h < u; h++) {
        const f = l[h], v = e(f, r);
        c.push(v);
      }
      t.morphAttributes[o] = c;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const s = this.groups;
    for (let o = 0, c = s.length; o < c; o++) {
      const l = s[o];
      t.addGroup(l.start, l.count, l.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
      const c = this.parameters;
      for (const l in c) c[l] !== void 0 && (e[l] = c[l]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    const r = this.attributes;
    for (const c in r) {
      const l = r[c];
      e.data.attributes[c] = l.toJSON(e.data);
    }
    const n = {};
    let a = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], h = [];
      for (let u = 0, f = l.length; u < f; u++) {
        const v = l[u];
        h.push(v.toJSON(e.data));
      }
      h.length > 0 && (n[c] = h, a = !0);
    }
    a && (e.data.morphAttributes = n, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const s = this.groups;
    s.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(s)));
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
    const n = e.attributes;
    for (const l in n) {
      const h = n[l];
      this.setAttribute(l, h.clone(t));
    }
    const a = e.morphAttributes;
    for (const l in a) {
      const h = [], u = a[l];
      for (let f = 0, v = u.length; f < v; f++) h.push(u[f].clone(t));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const s = e.groups;
    for (let l = 0, h = s.length; l < h; l++) {
      const u = s[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const c = e.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const Ch = new wt(), Br = new bm(), as = new Cc(), Ph = new $(), ss = new $(), os = new $(), ls = new $(), Lh = new $(), Dh = new $(), Nh = new $(), cs = new Ke(), hs = new Ke(), us = new Ke(), Wo = new xt(), ds = new xt(), Uh = new $(), ps = new $();
class ar extends ni {
  constructor(e = new Cr(), t = new Ad()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this.count = e.count, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, t = Object.keys(e);
    if (t.length > 0) {
      const r = e[t[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let n = 0, a = r.length; n < a; n++) {
          const s = r[n].name || String(n);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[s] = n;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    return this.getVertexAttribute("position", e, t);
  }
  getVertexAttribute(e, t, r) {
    const n = this.geometry, a = n.attributes[e], s = n.morphAttributes[e], o = n.morphTargetsRelative;
    r.fromBufferAttribute(a, t);
    const c = this.morphTargetInfluences;
    if (s && c) {
      ds.setScalar(0);
      for (let l = 0, h = s.length; l < h; l++) {
        const u = c[l];
        u !== 0 && (Wo.fromBufferAttribute(s[l], t), o ? ds.addScaledVector(Wo, u) : ds.addScaledVector(Wo.sub(r), u));
      }
      r.add(ds);
    }
    return r;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    const r = this.geometry, n = this.material, a = this.matrixWorld;
    n !== void 0 && (r.boundingSphere === null && r.computeBoundingSphere(), as.copy(r.boundingSphere), as.applyMatrix4(a), Br.copy(e.ray).recast(e.near), !(as.containsPoint(Br.origin) === !1 && (Br.intersectSphere(as, Ph) === null || Br.origin.distanceToSquared(Ph) > (e.far - e.near) ** 2)) && (Ch.copy(a).invert(), Br.copy(e.ray).applyMatrix4(Ch), !(r.boundingBox !== null && Br.intersectsBox(r.boundingBox) === !1) && this._computeIntersections(e, t, Br)));
  }
  _computeIntersections(e, t, r) {
    let n;
    const a = this.geometry, s = this.material, o = a.index, c = a.attributes.position, l = a.attributes.uv, h = a.attributes.uv1, u = a.attributes.normal, f = a.groups, v = a.drawRange;
    if (o !== null) if (Array.isArray(s)) for (let m = 0, g = f.length; m < g; m++) {
      const d = f[m], p = s[d.materialIndex], y = Math.max(d.start, v.start), R = Math.min(o.count, Math.min(d.start + d.count, v.start + v.count));
      for (let M = y, E = R; M < E; M += 3) {
        const b = o.getX(M), _ = o.getX(M + 1), w = o.getX(M + 2);
        n = fs(this, p, e, r, l, h, u, b, _, w), n && (n.faceIndex = Math.floor(M / 3), n.face.materialIndex = d.materialIndex, t.push(n));
      }
    }
    else {
      const m = Math.max(0, v.start), g = Math.min(o.count, v.start + v.count);
      for (let d = m, p = g; d < p; d += 3) {
        const y = o.getX(d), R = o.getX(d + 1), M = o.getX(d + 2);
        n = fs(this, s, e, r, l, h, u, y, R, M), n && (n.faceIndex = Math.floor(d / 3), t.push(n));
      }
    }
    else if (c !== void 0) if (Array.isArray(s)) for (let m = 0, g = f.length; m < g; m++) {
      const d = f[m], p = s[d.materialIndex], y = Math.max(d.start, v.start), R = Math.min(c.count, Math.min(d.start + d.count, v.start + v.count));
      for (let M = y, E = R; M < E; M += 3) {
        const b = M, _ = M + 1, w = M + 2;
        n = fs(this, p, e, r, l, h, u, b, _, w), n && (n.faceIndex = Math.floor(M / 3), n.face.materialIndex = d.materialIndex, t.push(n));
      }
    }
    else {
      const m = Math.max(0, v.start), g = Math.min(c.count, v.start + v.count);
      for (let d = m, p = g; d < p; d += 3) {
        const y = d, R = d + 1, M = d + 2;
        n = fs(this, s, e, r, l, h, u, y, R, M), n && (n.faceIndex = Math.floor(d / 3), t.push(n));
      }
    }
  }
}
function Rm(i, e, t, r, n, a, s, o) {
  let c;
  if (e.side === ri ? c = r.intersectTriangle(s, a, n, !0, o) : c = r.intersectTriangle(n, a, s, e.side === Xr, o), c === null) return null;
  ps.copy(o), ps.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(ps);
  return l < t.near || l > t.far ? null : { distance: l, point: ps.clone(), object: i };
}
function fs(i, e, t, r, n, a, s, o, c, l) {
  i.getVertexAttribute("position", o, ss), i.getVertexAttribute("position", c, os), i.getVertexAttribute("position", l, ls);
  const h = Rm(i, e, t, r, ss, os, ls, Uh);
  if (h) {
    const u = new $();
    Sr.getBarycoord(Uh, ss, os, ls, u), n && (i.getVertexAttribute("uv", o, cs), i.getVertexAttribute("uv", c, hs), i.getVertexAttribute("uv", l, us), h.uv = new Ke().addScaledVector(cs, u.x).addScaledVector(hs, u.y).addScaledVector(us, u.z)), a && (i.getVertexAttribute("uv1", o, cs), i.getVertexAttribute("uv1", c, hs), i.getVertexAttribute("uv1", l, us), h.uv1 = new Ke().addScaledVector(cs, u.x).addScaledVector(hs, u.y).addScaledVector(us, u.z)), s && (i.getVertexAttribute("normal", o, Lh), i.getVertexAttribute("normal", c, Dh), i.getVertexAttribute("normal", l, Nh), h.normal = new $().addScaledVector(Lh, u.x).addScaledVector(Dh, u.y).addScaledVector(Nh, u.z), h.normal.dot(r.direction) > 0 && h.normal.multiplyScalar(-1));
    const f = { a: o, b: c, c: l, normal: new $(), materialIndex: 0 };
    Sr.getNormal(ss, os, ls, f.normal), h.face = f, h.barycoord = u;
  }
  return h;
}
class Ha extends Cr {
  constructor(e = 1, t = 1, r = 1, n = 1, a = 1, s = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: r, widthSegments: n, heightSegments: a, depthSegments: s };
    const o = this;
    n = Math.floor(n), a = Math.floor(a), s = Math.floor(s);
    const c = [], l = [], h = [], u = [];
    let f = 0, v = 0;
    m("z", "y", "x", -1, -1, r, t, e, s, a, 0), m("z", "y", "x", 1, -1, r, t, -e, s, a, 1), m("x", "z", "y", 1, 1, e, r, t, n, s, 2), m("x", "z", "y", 1, -1, e, r, -t, n, s, 3), m("x", "y", "z", 1, -1, e, t, r, n, a, 4), m("x", "y", "z", -1, -1, e, t, -r, n, a, 5), this.setIndex(c), this.setAttribute("position", new vi(l, 3)), this.setAttribute("normal", new vi(h, 3)), this.setAttribute("uv", new vi(u, 2));
    function m(g, d, p, y, R, M, E, b, _, w, k) {
      const L = M / _, G = E / w, q = M / 2, I = E / 2, W = b / 2, A = _ + 1, z = w + 1;
      let H = 0, D = 0;
      const N = new $();
      for (let K = 0; K < z; K++) {
        const he = K * G - I;
        for (let xe = 0; xe < A; xe++) {
          const ke = xe * L - q;
          N[g] = ke * y, N[d] = he * R, N[p] = W, l.push(N.x, N.y, N.z), N[g] = 0, N[d] = 0, N[p] = b > 0 ? 1 : -1, h.push(N.x, N.y, N.z), u.push(xe / _), u.push(1 - K / w), H += 1;
        }
      }
      for (let K = 0; K < w; K++) for (let he = 0; he < _; he++) {
        const xe = f + he + A * K, ke = f + he + A * (K + 1), Z = f + (he + 1) + A * (K + 1), ue = f + (he + 1) + A * K;
        c.push(xe, ke, ue), c.push(ke, Z, ue), D += 6;
      }
      o.addGroup(v, D, k), v += D, f += H;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Ha(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
const hn = -90, un = 1;
class Lc extends ni {
  constructor(e, t, r) {
    super(), this.type = "CubeCamera", this.renderTarget = r, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const n = new Vt(hn, un, e, t);
    n.layers = this.layers, this.add(n);
    const a = new Vt(hn, un, e, t);
    a.layers = this.layers, this.add(a);
    const s = new Vt(hn, un, e, t);
    s.layers = this.layers, this.add(s);
    const o = new Vt(hn, un, e, t);
    o.layers = this.layers, this.add(o);
    const c = new Vt(hn, un, e, t);
    c.layers = this.layers, this.add(c);
    const l = new Vt(hn, un, e, t);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [r, n, a, s, o, c] = t;
    for (const l of t) this.remove(l);
    if (e === Ri) r.up.set(0, 1, 0), r.lookAt(1, 0, 0), n.up.set(0, 1, 0), n.lookAt(-1, 0, 0), a.up.set(0, 0, -1), a.lookAt(0, 1, 0), s.up.set(0, 0, 1), s.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (e === Ua) r.up.set(0, -1, 0), r.lookAt(-1, 0, 0), n.up.set(0, -1, 0), n.lookAt(1, 0, 0), a.up.set(0, 0, 1), a.lookAt(0, 1, 0), s.up.set(0, 0, -1), s.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const l of t) this.add(l), l.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: r, activeMipmapLevel: n } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [a, s, o, c, l, h] = this.children, u = e.getRenderTarget(), f = e.getActiveCubeFace(), v = e.getActiveMipmapLevel(), m = e.xr.enabled;
    e.xr.enabled = !1;
    const g = r.texture.mipmapsAutoUpdate;
    r.texture.mipmapsAutoUpdate = !1;
    let d = !1;
    e.isWebGLRenderer === !0 ? d = e.state.buffers.depth.getReversed() : d = e.reversedDepthBuffer, e.setRenderTarget(r, 0, n), d && e.autoClear === !1 && e.clearDepth(), e.render(t, a), e.setRenderTarget(r, 1, n), d && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(r, 2, n), d && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(r, 3, n), d && e.autoClear === !1 && e.clearDepth(), e.render(t, c), e.setRenderTarget(r, 4, n), d && e.autoClear === !1 && e.clearDepth(), e.render(t, l), r.texture.mipmapsAutoUpdate = g, e.setRenderTarget(r, 5, n), d && e.autoClear === !1 && e.clearDepth(), e.render(t, h), e.setRenderTarget(u, f, v), e.xr.enabled = m, r.texture.needsPMREMUpdate = !0;
  }
}
function Wn(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const r in i[t]) {
      const n = i[t][r];
      if (Ih(n)) n.isRenderTargetTexture ? (He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][r] = null) : e[t][r] = n.clone();
      else if (Array.isArray(n)) if (Ih(n[0])) {
        const a = [];
        for (let s = 0, o = n.length; s < o; s++) a[s] = n[s].clone();
        e[t][r] = a;
      } else e[t][r] = n.slice();
      else e[t][r] = n;
    }
  }
  return e;
}
function Qt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const r = Wn(i[t]);
    for (const n in r) e[n] = r[n];
  }
  return e;
}
function Ih(i) {
  return i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion);
}
function Am(i) {
  const e = [];
  for (let t = 0; t < i.length; t++) e.push(i[t].clone());
  return e;
}
function Ld(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : Qe.workingColorSpace;
}
const Dd = { clone: Wn, merge: Qt }, Cm = `
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`, Pm = `
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;
class Rr extends ro {
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Cm, this.fragmentShader = Pm, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = { clipCullDistance: !1, multiDraw: !1 }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Wn(e.uniforms), this.uniformsGroups = Am(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.linewidth = e.linewidth, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const n in this.uniforms) {
      const a = this.uniforms[n].value;
      a && a.isTexture ? t.uniforms[n] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[n] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[n] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[n] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[n] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[n] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[n] = { type: "m4", value: a.toArray() } : t.uniforms[n] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const r = {};
    for (const n in this.extensions) this.extensions[n] === !0 && (r[n] = !0);
    return Object.keys(r).length > 0 && (t.extensions = r), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0) for (const r in e.uniforms) {
      const n = e.uniforms[r];
      switch (this.uniforms[r] = {}, n.type) {
        case "t":
          this.uniforms[r].value = t[n.value] || null;
          break;
        case "c":
          this.uniforms[r].value = new Ze().setHex(n.value);
          break;
        case "v2":
          this.uniforms[r].value = new Ke().fromArray(n.value);
          break;
        case "v3":
          this.uniforms[r].value = new $().fromArray(n.value);
          break;
        case "v4":
          this.uniforms[r].value = new xt().fromArray(n.value);
          break;
        case "m3":
          this.uniforms[r].value = new We().fromArray(n.value);
          break;
        case "m4":
          this.uniforms[r].value = new wt().fromArray(n.value);
          break;
        default:
          this.uniforms[r].value = n.value;
      }
    }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (const r in e.extensions) this.extensions[r] = e.extensions[r];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
}
const Lm = `
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`, Dm = `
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
`, Nm = `
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`, Um = `
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`, Im = `
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`, Om = `
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`, Fm = `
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
`, zm = `
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`, Bm = `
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
`, km = `
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`, Gm = `
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`, Hm = `
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`, Wm = `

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

`, Vm = `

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

`, jm = `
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
`, Xm = `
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
`, qm = `
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`, Ym = `
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`, $m = `
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`, Km = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`, Jm = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`, Zm = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`, Qm = `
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
`, eg = `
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
`, tg = `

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
`, ig = `
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`, rg = `
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`, ng = `
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`, ag = `
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`, sg = `
gl_FragColor = linearToOutputTexel( gl_FragColor );
`, og = `

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`, lg = `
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
`, cg = `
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
`, hg = `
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
`, ug = `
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
`, dg = `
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
`, pg = `
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`, fg = `
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`, mg = `
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`, gg = `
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
`, vg = `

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
`, _g = `
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`, xg = `
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`, Sg = `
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
`, Mg = `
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
`, yg = `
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
`, bg = `
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`, wg = `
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
`, Eg = `
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`, Tg = `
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
`, Rg = `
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
`, Ag = `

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
`, Cg = `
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
`, Pg = `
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
`, Lg = `
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`, Dg = `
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
`, Ng = `
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`, Ug = `
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`, Ig = `
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`, Og = `
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`, Fg = `
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`, zg = `
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`, Bg = `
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
`, kg = `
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
`, Gg = `
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`, Hg = `
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`, Wg = `
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`, Vg = `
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
`, jg = `
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`, Xg = `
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
`, qg = `
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`, Yg = `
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

`, $g = `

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
`, Kg = `
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`, Jg = `
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`, Zg = `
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
`, Qg = `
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
`, ev = `
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`, tv = `
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`, iv = `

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
`, rv = `

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`, nv = `
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`, av = `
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
`, sv = `
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`, ov = `
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`, lv = `
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`, cv = `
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
`, hv = `
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`, uv = `
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`, dv = `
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
`, pv = `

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
`, fv = `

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


`, mv = `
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
`, gv = `
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`, vv = `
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
`, _v = `
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`, xv = `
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
`, Sv = `
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`, Mv = `
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`, yv = `
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`, bv = `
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
`, wv = `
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
`, Ev = `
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
`, Tv = `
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
`, Rv = `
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
`, Av = `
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
`, Cv = `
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
`, Pv = `
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`, Lv = `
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
`, Dv = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`, Nv = `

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
`, Uv = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`, Iv = `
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
`, Ov = `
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
`, Fv = `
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
`, zv = `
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
`, Bv = `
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
`, kv = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`, Gv = `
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
`, Hv = `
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
`, Wv = `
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
`, Vv = `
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
`, jv = `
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
`, Xv = `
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
`, qv = `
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
`, Yv = `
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
`, $v = `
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
`, Kv = `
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
`, Jv = `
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
`, Zv = `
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
`, Qv = `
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
`, e0 = `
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
`, t0 = `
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
`, i0 = `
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
`, r0 = `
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
`, n0 = `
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
`, a0 = `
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
`, s0 = `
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
`, o0 = `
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
`, l0 = `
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
`, c0 = `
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
`, qe = { alphahash_fragment: Lm, alphahash_pars_fragment: Dm, alphamap_fragment: Nm, alphamap_pars_fragment: Um, alphatest_fragment: Im, alphatest_pars_fragment: Om, aomap_fragment: Fm, aomap_pars_fragment: zm, batching_pars_vertex: Bm, batching_vertex: km, begin_vertex: Gm, beginnormal_vertex: Hm, bsdfs: Wm, iridescence_fragment: Vm, bumpmap_pars_fragment: jm, clipping_planes_fragment: Xm, clipping_planes_pars_fragment: qm, clipping_planes_pars_vertex: Ym, clipping_planes_vertex: $m, color_fragment: Km, color_pars_fragment: Jm, color_pars_vertex: Zm, color_vertex: Qm, common: eg, defaultnormal_vertex: tg, displacementmap_pars_vertex: ig, displacementmap_vertex: rg, emissivemap_fragment: ng, emissivemap_pars_fragment: ag, colorspace_fragment: sg, colorspace_pars_fragment: og, envmap_fragment: lg, envmap_common_pars_fragment: cg, envmap_pars_fragment: hg, envmap_pars_vertex: ug, envmap_physical_pars_fragment: yg, envmap_vertex: dg, fog_vertex: pg, fog_pars_vertex: fg, fog_fragment: mg, fog_pars_fragment: gg, gradientmap_pars_fragment: vg, lightmap_pars_fragment: _g, lights_lambert_fragment: xg, lights_lambert_pars_fragment: Sg, lights_pars_begin: Mg, lights_toon_fragment: bg, lights_toon_pars_fragment: wg, lights_phong_fragment: Eg, lights_phong_pars_fragment: Tg, lights_physical_fragment: Rg, lights_physical_pars_fragment: Ag, lights_fragment_begin: Cg, lights_fragment_maps: Pg, lights_fragment_end: Lg, lightprobes_pars_fragment: Dg, logdepthbuf_fragment: Ng, logdepthbuf_pars_fragment: Ug, logdepthbuf_pars_vertex: Ig, logdepthbuf_vertex: Og, map_fragment: Fg, map_pars_fragment: zg, map_particle_fragment: Bg, map_particle_pars_fragment: kg, metalnessmap_fragment: Gg, metalnessmap_pars_fragment: Hg, morphinstance_vertex: Wg, morphcolor_vertex: Vg, morphnormal_vertex: jg, morphtarget_pars_vertex: Xg, morphtarget_vertex: qg, normal_fragment_begin: Yg, normal_fragment_maps: $g, normal_pars_fragment: Kg, normal_pars_vertex: Jg, normal_vertex: Zg, normalmap_pars_fragment: Qg, clearcoat_normal_fragment_begin: ev, clearcoat_normal_fragment_maps: tv, clearcoat_pars_fragment: iv, iridescence_pars_fragment: rv, opaque_fragment: nv, packing: av, premultiplied_alpha_fragment: sv, project_vertex: ov, dithering_fragment: lv, dithering_pars_fragment: cv, roughnessmap_fragment: hv, roughnessmap_pars_fragment: uv, shadowmap_pars_fragment: dv, shadowmap_pars_vertex: pv, shadowmap_vertex: fv, shadowmask_pars_fragment: mv, skinbase_vertex: gv, skinning_pars_vertex: vv, skinning_vertex: _v, skinnormal_vertex: xv, specularmap_fragment: Sv, specularmap_pars_fragment: Mv, tonemapping_fragment: yv, tonemapping_pars_fragment: bv, transmission_fragment: wv, transmission_pars_fragment: Ev, uv_pars_fragment: Tv, uv_pars_vertex: Rv, uv_vertex: Av, worldpos_vertex: Cv, background_vert: Pv, background_frag: Lv, backgroundCube_vert: Dv, backgroundCube_frag: Nv, cube_vert: Uv, cube_frag: Iv, depth_vert: Ov, depth_frag: Fv, distance_vert: zv, distance_frag: Bv, equirect_vert: kv, equirect_frag: Gv, linedashed_vert: Hv, linedashed_frag: Wv, meshbasic_vert: Vv, meshbasic_frag: jv, meshlambert_vert: Xv, meshlambert_frag: qv, meshmatcap_vert: Yv, meshmatcap_frag: $v, meshnormal_vert: Kv, meshnormal_frag: Jv, meshphong_vert: Zv, meshphong_frag: Qv, meshphysical_vert: e0, meshphysical_frag: t0, meshtoon_vert: i0, meshtoon_frag: r0, points_vert: n0, points_frag: a0, shadow_vert: s0, shadow_frag: o0, sprite_vert: l0, sprite_frag: c0 };
let dn;
class h0 {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let r;
    if (e instanceof HTMLCanvasElement) r = e;
    else {
      dn === void 0 && (dn = Ia("canvas")), dn.width = e.width, dn.height = e.height;
      const n = dn.getContext("2d");
      e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), r = dn;
    }
    return r.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = Ia("canvas");
      t.width = e.width, t.height = e.height;
      const r = t.getContext("2d");
      r.drawImage(e, 0, 0, e.width, e.height);
      const n = r.getImageData(0, 0, e.width, e.height), a = n.data;
      for (let s = 0; s < a.length; s++) a[s] = rr(a[s] / 255) * 255;
      return r.putImageData(n, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let r = 0; r < t.length; r++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[r] = Math.floor(rr(t[r] / 255) * 255) : t[r] = rr(t[r]);
      return { data: t, width: e.width, height: e.height };
    } else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let u0 = 0;
class Dc {
  constructor(e = null) {
    this.isTextureSource = !0, Object.defineProperty(this, "id", { value: u0++ }), this.uuid = ka(), this.data = e, this.dataReady = !0, this.version = 0;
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
    const r = { uuid: this.uuid, url: "" }, n = this.data;
    if (n !== null) {
      let a;
      if (Array.isArray(n)) {
        a = [];
        for (let s = 0, o = n.length; s < o; s++) n[s].isDataTexture ? a.push(Vo(n[s].image)) : a.push(Vo(n[s]));
      } else a = Vo(n);
      r.url = a;
    }
    return t || (e.images[this.uuid] = r), r;
  }
}
function Vo(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? h0.getDataURL(i) : i.data ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name } : (He("Texture: Unable to serialize Texture."), {});
}
let d0 = 0;
const jo = new $();
class qt extends Jr {
  constructor(e = qt.DEFAULT_IMAGE, t = qt.DEFAULT_MAPPING, r = Qi, n = Qi, a = ii, s = Gn, o = Fi, c = ui, l = qt.DEFAULT_ANISOTROPY, h = xr) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: d0++ }), this.uuid = ka(), this.name = "", this.source = new Dc(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = r, this.wrapT = n, this.magFilter = a, this.minFilter = s, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = c, this.offset = new Ke(0, 0), this.repeat = new Ke(1, 1), this.center = new Ke(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new We(), this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1;
  }
  get width() {
    return this.source.getSize(jo).x;
  }
  get height() {
    return this.source.getSize(jo).y;
  }
  get depth() {
    return this.source.getSize(jo).z;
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
        He(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const n = this[t];
      if (n === void 0) {
        He(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      n && r && n.isVector2 && r.isVector2 || n && r && n.isVector3 && r.isVector3 || n && r && n.isMatrix3 && r.isMatrix3 ? n.copy(r) : this[t] = r;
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
    if (this.mapping !== ld) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Rl:
        e.x = e.x - Math.floor(e.x);
        break;
      case Qi:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case Al:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Rl:
        e.y = e.y - Math.floor(e.y);
        break;
      case Qi:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case Al:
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
qt.DEFAULT_IMAGE = null, qt.DEFAULT_MAPPING = ld, qt.DEFAULT_ANISOTROPY = 1;
class p0 extends Jr {
  constructor(e = 1, t = 1, r = {}) {
    super(), r = Object.assign({ generateMipmaps: !1, internalFormat: null, minFilter: ii, depthBuffer: !0, stencilBuffer: !1, resolveColorBuffer: !0, resolveDepthBuffer: !0, resolveStencilBuffer: !0, storeMultisampledColorBuffer: !0, storeMultisampledDepthBuffer: !0, storeMultisampledStencilBuffer: !0, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: !1, useArrayDepthTexture: !1 }, r), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = r.depth, this.scissor = new xt(0, 0, e, t), this.scissorTest = !1, this.viewport = new xt(0, 0, e, t), this.textures = [];
    const n = r.count;
    for (let a = 0; a < n; a++) this.textures[a] = new qt({ width: e, height: t, depth: r.depth }), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
    this._setTextureOptions(r), this.depthBuffer = r.depthBuffer, this.stencilBuffer = r.stencilBuffer, this.resolveColorBuffer = r.resolveColorBuffer, this.resolveDepthBuffer = r.resolveDepthBuffer, this.resolveStencilBuffer = r.resolveStencilBuffer, this.storeMultisampledColorBuffer = r.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = r.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = r.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = r.depthTexture, this.samples = r.samples, this.multiview = r.multiview, this.useArrayDepthTexture = r.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    const t = { minFilter: ii, generateMipmaps: !1, flipY: !1, internalFormat: null };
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
      for (let a = 0, s = this.textures.length; a < s; a++) {
        const o = this.textures[a], c = o.images ? o.images[0] : o.image;
        c.width = e, c.height = t, c.depth = r, o.isData3DTexture !== !0 && (o.isArrayTexture = c.depth > 1);
      }
      const n = this._depthTexture;
      this.textures.length === 0 && n !== null && n.renderTarget === this && (n.image.width = e, n.image.height = t, n.image.depth = r), this.dispose();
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
      const n = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new Dc(n);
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
class _i extends p0 {
  constructor(e = 1, t = 1, r = {}) {
    super(e, t, r), this.isWebGLRenderTarget = !0;
  }
}
class Nd extends qt {
  constructor(e = [], t = Tr, r, n, a, s, o, c, l, h) {
    super(e, t, r, n, a, s, o, c, l, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Nc extends _i {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = !0;
    const r = { width: e, height: e, depth: 1 }, n = [r, r, r, r, r, r];
    this.texture = new Nd(n), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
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
			` }, n = new Ha(5, 5, 5), a = new Rr({ name: "CubemapFromEquirect", uniforms: Wn(r.uniforms), vertexShader: r.vertexShader, fragmentShader: r.fragmentShader, side: ri, blending: Fn });
    a.uniforms.tEquirect.value = t;
    const s = new ar(n, a), o = t.minFilter;
    return t.minFilter === Gn && (t.minFilter = ii), new Lc(1, 10, this).update(e, s), t.minFilter = o, s.geometry.dispose(), s.material.dispose(), this;
  }
  clear(e, t = !0, r = !0, n = !0) {
    const a = e.getRenderTarget();
    for (let s = 0; s < 6; s++) e.setRenderTarget(this, s), e.clear(t, r, n);
    e.setRenderTarget(a);
  }
}
class Ud {
  constructor(e, t) {
    this._renderer = e, this._name = t, this._cubeCamera = new Lc(1, 10, null), this._boxMesh = new ar(new Ha(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null;
  }
  fromTexture(e, t) {
    let r;
    return e.mapping === Tr || e.mapping === qr ? (this._cubemapMaterial === null && (this._cubemapMaterial = Fh(this._name)), r = this._cubemapMaterial, r.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = Oh(this._name)), r = this._equirectMaterial), r.uniforms.envMap.value = e, this.render(t, 0, r), t;
  }
  render(e, t, r) {
    const n = this._boxMesh, a = this._cubeCamera;
    n.material = r, a.renderTarget = e, a.activeMipmapLevel = t;
    const s = e.width >> t;
    e.viewport.set(0, 0, s, s), a.update(this._renderer, n), e.viewport.set(0, 0, e.width, e.height);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Fh(this._name), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Oh(this._name), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  _compileMaterial(e) {
    this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
}
function Ks(i, e, t) {
  return new Nc(i, { minFilter: Gn, generateMipmaps: e, type: Bi, colorSpace: Ys, depthBuffer: t });
}
function $n(i, e, t) {
  return new Rr({ name: i, uniforms: e, vertexShader: qe.cube_vert, fragmentShader: t, side: ri, blending: Fn, depthTest: !1, depthWrite: !1 });
}
function Oh(i) {
  return $n(i + "EquirectangularToCubemap", { envMap: { value: null } }, `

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
function Fh(i) {
  return $n(i + "CubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`);
}
const f0 = 256, zh = 256, m0 = 512;
class g0 {
  constructor(e) {
    this._cubeMapGenerator = new Ud(e, "BackgroundBlur"), this._sourceTarget = null, this._blurMaterial = null;
  }
  fromTexture(e, t, r = null) {
    const n = t * 9 - 1, a = (n < 0 ? Math.max(n + 1, 0) : Math.pow(2, n)) / 64, s = Math.min(Math.max(sc(6 / a), 16), f0), o = Math.min(2 * s, zh), c = 2 / o, l = 2 / s, h = Math.max(Math.sqrt(Math.max(a * a - l * l / 3 - c * c / 6, 0)), 0.25 * l);
    r !== null && r.width !== s && (r.dispose(), r = null), r === null && (r = Ks(s, !1, !1), r.texture.minFilter = ii);
    const u = this._getSourceTarget(e);
    this._blurMaterial === null && (this._blurMaterial = v0());
    const f = this._blurMaterial.uniforms;
    return f.envMap.value = u.texture, f.falloff.value = -0.5 / (h * h), f.level.value = Math.log2(u.width / o), f.sourceSize.value = o, f.radius.value = s > 16 ? Math.ceil(4 * h / c) : 0, this._cubeMapGenerator.render(r, 0, this._blurMaterial), r;
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._cubeMapGenerator.dispose();
  }
  _getSourceTarget(e) {
    const t = e.image, r = e.mapping === Tr || e.mapping === qr ? t[0].width || t[0].image.width : t.width / 8, n = Math.min(Math.max(sc(r), zh), m0);
    return this._sourceTarget !== null && this._sourceTarget.width !== n && (this._sourceTarget.dispose(), this._sourceTarget = null), this._sourceTarget === null && (this._sourceTarget = Ks(n, !0, !1)), this._cubeMapGenerator.fromTexture(e, this._sourceTarget), this._sourceTarget;
  }
}
function v0() {
  return $n("BackgroundBlur", { envMap: { value: null }, falloff: { value: 0 }, level: { value: 0 }, sourceSize: { value: 0 }, radius: { value: 0 } }, `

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
class Wa extends Cr {
  constructor(e = 1, t = 1, r = 1, n = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: r, heightSegments: n };
    const a = e / 2, s = t / 2, o = Math.floor(r), c = Math.floor(n), l = o + 1, h = c + 1, u = e / o, f = t / c, v = [], m = [], g = [], d = [];
    for (let p = 0; p < h; p++) {
      const y = p * f - s;
      for (let R = 0; R < l; R++) {
        const M = R * u - a;
        m.push(M, -y, 0), g.push(0, 0, 1), d.push(R / o), d.push(1 - p / c);
      }
    }
    for (let p = 0; p < c; p++) for (let y = 0; y < o; y++) {
      const R = y + l * p, M = y + l * (p + 1), E = y + 1 + l * (p + 1), b = y + 1 + l * p;
      v.push(R, M, b), v.push(M, E, b);
    }
    this.setIndex(v), this.setAttribute("position", new vi(m, 3)), this.setAttribute("normal", new vi(g, 3)), this.setAttribute("uv", new vi(d, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Wa(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
const be = { common: { diffuse: { value: new Ze(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new We() }, alphaMap: { value: null }, alphaMapTransform: { value: new We() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new We() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new We() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new We() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new We() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new We() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new We() }, normalScale: { value: new Ke(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new We() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new We() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new We() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new We() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Ze(16777215) } }, lights: { ambientLightColor: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] }, probesIntensity: { value: [] } }, points: { diffuse: { value: new Ze(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new We() }, alphaTest: { value: 0 }, uvTransform: { value: new We() } }, sprite: { diffuse: { value: new Ze(16777215) }, opacity: { value: 1 }, center: { value: new Ke(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new We() }, alphaMap: { value: null }, alphaMapTransform: { value: new We() }, alphaTest: { value: 0 } } }, Oi = { basic: { uniforms: Qt([be.common, be.specularmap, be.envmap, be.aomap, be.lightmap, be.fog]), vertexShader: qe.meshbasic_vert, fragmentShader: qe.meshbasic_frag }, lambert: { uniforms: Qt([be.common, be.specularmap, be.envmap, be.aomap, be.lightmap, be.emissivemap, be.bumpmap, be.normalmap, be.displacementmap, be.fog, be.lights, { emissive: { value: new Ze(0) }, envMapIntensity: { value: 1 } }]), vertexShader: qe.meshlambert_vert, fragmentShader: qe.meshlambert_frag }, phong: { uniforms: Qt([be.common, be.specularmap, be.envmap, be.aomap, be.lightmap, be.emissivemap, be.bumpmap, be.normalmap, be.displacementmap, be.fog, be.lights, { emissive: { value: new Ze(0) }, specular: { value: new Ze(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: qe.meshphong_vert, fragmentShader: qe.meshphong_frag }, standard: { uniforms: Qt([be.common, be.envmap, be.aomap, be.lightmap, be.emissivemap, be.bumpmap, be.normalmap, be.displacementmap, be.roughnessmap, be.metalnessmap, be.fog, be.lights, { emissive: { value: new Ze(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: qe.meshphysical_vert, fragmentShader: qe.meshphysical_frag }, toon: { uniforms: Qt([be.common, be.aomap, be.lightmap, be.emissivemap, be.bumpmap, be.normalmap, be.displacementmap, be.gradientmap, be.fog, be.lights, { emissive: { value: new Ze(0) } }]), vertexShader: qe.meshtoon_vert, fragmentShader: qe.meshtoon_frag }, matcap: { uniforms: Qt([be.common, be.bumpmap, be.normalmap, be.displacementmap, be.fog, { matcap: { value: null } }]), vertexShader: qe.meshmatcap_vert, fragmentShader: qe.meshmatcap_frag }, points: { uniforms: Qt([be.points, be.fog]), vertexShader: qe.points_vert, fragmentShader: qe.points_frag }, dashed: { uniforms: Qt([be.common, be.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: qe.linedashed_vert, fragmentShader: qe.linedashed_frag }, depth: { uniforms: Qt([be.common, be.displacementmap]), vertexShader: qe.depth_vert, fragmentShader: qe.depth_frag }, normal: { uniforms: Qt([be.common, be.bumpmap, be.normalmap, be.displacementmap, { opacity: { value: 1 } }]), vertexShader: qe.meshnormal_vert, fragmentShader: qe.meshnormal_frag }, sprite: { uniforms: Qt([be.sprite, be.fog]), vertexShader: qe.sprite_vert, fragmentShader: qe.sprite_frag }, background: { uniforms: { uvTransform: { value: new We() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: qe.background_vert, fragmentShader: qe.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new We() } }, vertexShader: qe.backgroundCube_vert, fragmentShader: qe.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: qe.cube_vert, fragmentShader: qe.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: qe.equirect_vert, fragmentShader: qe.equirect_frag }, distance: { uniforms: Qt([be.common, be.displacementmap, { referencePosition: { value: new $() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: qe.distance_vert, fragmentShader: qe.distance_frag }, shadow: { uniforms: Qt([be.lights, be.fog, { color: { value: new Ze(0) }, opacity: { value: 1 } }]), vertexShader: qe.shadow_vert, fragmentShader: qe.shadow_frag } };
Oi.physical = { uniforms: Qt([Oi.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new We() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new We() }, clearcoatNormalScale: { value: new Ke(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new We() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new We() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new We() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new We() }, sheen: { value: 0 }, sheenColor: { value: new Ze(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new We() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new We() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new We() }, transmissionSamplerSize: { value: new Ke() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new We() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Ze(0) }, specularColor: { value: new Ze(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new We() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new We() }, anisotropyVector: { value: new Ke() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new We() } }]), vertexShader: qe.meshphysical_vert, fragmentShader: qe.meshphysical_frag };
const ms = { r: 0, b: 0, g: 0 }, _0 = new wt(), Id = new We();
Id.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function x0(i, e, t, r, n, a) {
  const s = new Ze(0);
  let o = n === !0 ? 0 : 1, c, l, h = null, u = 0, f = null, v = /* @__PURE__ */ new WeakMap(), m = null;
  function g(E) {
    let b = E.isScene === !0 ? E.background : null;
    if (b && b.isTexture) {
      const _ = b.mapping;
      (_ === Tr || _ === qr || _ === As || _ === Cs) && E.backgroundBlurriness > 0 && b.isPMREMTexture === !1 ? b = d(E) : b = e.get(b);
    }
    return b;
  }
  function d(E) {
    const b = E.background;
    let _ = v.get(E);
    _ === void 0 && (_ = { texture: null, version: 0, blurriness: 0, renderTarget: null, onTextureDispose: function() {
      _.texture.removeEventListener("dispose", _.onTextureDispose), _.texture = null, _.renderTarget.dispose(), _.renderTarget = null;
    } }, v.set(E, _));
    const w = E.backgroundBlurriness;
    if (_.texture !== b || _.version !== b.pmremVersion || _.blurriness !== w) {
      const k = b.image;
      if (!(k && (b.isCubeTexture === !0 ? k.length === 6 && k.includes(void 0) === !1 : k.height > 0))) return null;
      m === null && (m = new g0(i)), _.renderTarget = m.fromTexture(b, w, _.renderTarget), _.texture !== b && (_.texture !== null && _.texture.removeEventListener("dispose", _.onTextureDispose), b.addEventListener("dispose", _.onTextureDispose), _.texture = b), _.version = b.pmremVersion, _.blurriness = w;
    }
    return _.renderTarget.texture;
  }
  function p(E) {
    let b = !1;
    const _ = g(E);
    _ === null ? R(s, o) : _ && _.isColor && (R(_, 1), b = !0);
    const w = i.xr.getEnvironmentBlendMode();
    w === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, a) : w === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, a), (i.autoClear || b) && (t.buffers.depth.setTest(!0), t.buffers.depth.setMask(!0), t.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function y(E, b) {
    const _ = g(b);
    _ && _.isCubeTexture ? (l === void 0 && (l = new ar(new Ha(1, 1, 1), new Rr({ name: "BackgroundCubeMaterial", uniforms: Wn(Oi.backgroundCube.uniforms), vertexShader: Oi.backgroundCube.vertexShader, fragmentShader: Oi.backgroundCube.fragmentShader, side: ri, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(w, k, L) {
      this.matrixWorld.copyPosition(L.matrixWorld);
    }, Object.defineProperty(l.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), r.update(l)), l.material.uniforms.envMap.value = _, l.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(b.backgroundRotation)).transpose(), _.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(Id), l.material.toneMapped = Qe.getTransfer(_.colorSpace) !== ot, (h !== _ || u !== _.version || f !== i.toneMapping) && (l.material.needsUpdate = !0, h = _, u = _.version, f = i.toneMapping), l.layers.enableAll(), E.unshift(l, l.geometry, l.material, 0, 0, null)) : _ && _.isTexture && (c === void 0 && (c = new ar(new Wa(2, 2), new Rr({ name: "BackgroundMaterial", uniforms: Wn(Oi.background.uniforms), vertexShader: Oi.background.vertexShader, fragmentShader: Oi.background.fragmentShader, side: Xr, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), r.update(c)), c.material.uniforms.t2D.value = _, c.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, c.material.toneMapped = Qe.getTransfer(_.colorSpace) !== ot, _.matrixAutoUpdate === !0 && _.updateMatrix(), c.material.uniforms.uvTransform.value.copy(_.matrix), (h !== _ || u !== _.version || f !== i.toneMapping) && (c.material.needsUpdate = !0, h = _, u = _.version, f = i.toneMapping), c.layers.enableAll(), E.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function R(E, b) {
    E.getRGB(ms, Ld(i)), t.buffers.color.setClear(ms.r, ms.g, ms.b, b, a);
  }
  function M() {
    l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), v = /* @__PURE__ */ new WeakMap(), m !== null && (m.dispose(), m = null);
  }
  return { getClearColor: function() {
    return s;
  }, setClearColor: function(E, b = 1) {
    s.set(E), o = b, R(s, o);
  }, getClearAlpha: function() {
    return o;
  }, setClearAlpha: function(E) {
    o = E, R(s, o);
  }, render: p, addToRenderList: y, dispose: M };
}
function S0(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), r = {}, n = f(null);
  let a = n, s = !1;
  function o(G, q, I, W, A) {
    let z = !1;
    const H = u(G, W, I, q);
    a !== H && (a = H, l(a.object)), z = v(G, W, I, A), z && m(G, W, I, A), A !== null && e.update(A, i.ELEMENT_ARRAY_BUFFER), (z || s) && (s = !1, M(G, q, I, W), A !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(A).buffer));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(G) {
    return i.bindVertexArray(G);
  }
  function h(G) {
    return i.deleteVertexArray(G);
  }
  function u(G, q, I, W) {
    const A = W.wireframe === !0;
    let z = r[q.id];
    z === void 0 && (z = {}, r[q.id] = z);
    const H = G.isInstancedMesh === !0 ? G.id : 0;
    let D = z[H];
    D === void 0 && (D = {}, z[H] = D);
    let N = D[I.id];
    N === void 0 && (N = {}, D[I.id] = N);
    let K = N[A];
    return K === void 0 && (K = f(c()), N[A] = K), K;
  }
  function f(G) {
    const q = [], I = [], W = [];
    for (let A = 0; A < t; A++) q[A] = 0, I[A] = 0, W[A] = 0;
    return { geometry: null, program: null, wireframe: !1, newAttributes: q, enabledAttributes: I, attributeDivisors: W, object: G, attributes: {}, index: null };
  }
  function v(G, q, I, W) {
    const A = a.attributes, z = q.attributes;
    let H = 0;
    const D = I.getAttributes();
    for (const N in D) if (D[N].location >= 0) {
      const K = A[N];
      let he = z[N];
      if (he === void 0 && (N === "instanceMatrix" && G.instanceMatrix && (he = G.instanceMatrix), N === "instanceColor" && G.instanceColor && (he = G.instanceColor)), K === void 0 || K.attribute !== he || he && K.data !== he.data) return !0;
      H++;
    }
    return a.attributesNum !== H || a.index !== W;
  }
  function m(G, q, I, W) {
    const A = {}, z = q.attributes;
    let H = 0;
    const D = I.getAttributes();
    for (const N in D) if (D[N].location >= 0) {
      let K = z[N];
      K === void 0 && (N === "instanceMatrix" && G.instanceMatrix && (K = G.instanceMatrix), N === "instanceColor" && G.instanceColor && (K = G.instanceColor));
      const he = {};
      he.attribute = K, K && K.data && (he.data = K.data), A[N] = he, H++;
    }
    a.attributes = A, a.attributesNum = H, a.index = W;
  }
  function g() {
    const G = a.newAttributes;
    for (let q = 0, I = G.length; q < I; q++) G[q] = 0;
  }
  function d(G) {
    p(G, 0);
  }
  function p(G, q) {
    const I = a.newAttributes, W = a.enabledAttributes, A = a.attributeDivisors;
    I[G] = 1, W[G] === 0 && (i.enableVertexAttribArray(G), W[G] = 1), A[G] !== q && (i.vertexAttribDivisor(G, q), A[G] = q);
  }
  function y() {
    const G = a.newAttributes, q = a.enabledAttributes;
    for (let I = 0, W = q.length; I < W; I++) q[I] !== G[I] && (i.disableVertexAttribArray(I), q[I] = 0);
  }
  function R(G, q, I, W, A, z, H) {
    H === !0 ? i.vertexAttribIPointer(G, q, I, A, z) : i.vertexAttribPointer(G, q, I, W, A, z);
  }
  function M(G, q, I, W) {
    g();
    const A = W.attributes, z = I.getAttributes(), H = q.defaultAttributeValues;
    for (const D in z) {
      const N = z[D];
      if (N.location >= 0) {
        let K = A[D];
        if (K === void 0 && (D === "instanceMatrix" && G.instanceMatrix && (K = G.instanceMatrix), D === "instanceColor" && G.instanceColor && (K = G.instanceColor)), K !== void 0) {
          const he = K.normalized, xe = K.itemSize, ke = e.get(K);
          if (ke === void 0) continue;
          const Z = ke.buffer, ue = ke.type, Ae = ke.bytesPerElement, Ie = ue === i.INT || ue === i.UNSIGNED_INT || K.gpuType === Sc;
          if (K.isInterleavedBufferAttribute) {
            const ve = K.data, Ce = ve.isInterleavedBuffer === !0 ? ve.stride : ve.itemSize, rt = K.offset;
            if (ve.isInstancedInterleavedBuffer || ve.isInstancedBufferAttribute) {
              for (let Ge = 0; Ge < N.locationSize; Ge++) p(N.location + Ge, ve.meshPerAttribute);
              G.isInstancedMesh !== !0 && W._maxInstanceCount === void 0 && (W._maxInstanceCount = ve.meshPerAttribute * ve.count);
            } else for (let Ge = 0; Ge < N.locationSize; Ge++) d(N.location + Ge);
            i.bindBuffer(i.ARRAY_BUFFER, Z);
            for (let Ge = 0; Ge < N.locationSize; Ge++) R(N.location + Ge, xe / N.locationSize, ue, he, Ce * Ae, (rt + xe / N.locationSize * Ge) * Ae, Ie);
          } else {
            if (K.isInstancedBufferAttribute) {
              for (let ve = 0; ve < N.locationSize; ve++) p(N.location + ve, K.meshPerAttribute);
              G.isInstancedMesh !== !0 && W._maxInstanceCount === void 0 && (W._maxInstanceCount = K.meshPerAttribute * K.count);
            } else for (let ve = 0; ve < N.locationSize; ve++) d(N.location + ve);
            i.bindBuffer(i.ARRAY_BUFFER, Z);
            for (let ve = 0; ve < N.locationSize; ve++) R(N.location + ve, xe / N.locationSize, ue, he, xe * Ae, xe / N.locationSize * ve * Ae, Ie);
          }
        } else if (H !== void 0) {
          const he = H[D];
          if (he !== void 0) switch (he.length) {
            case 2:
              i.vertexAttrib2fv(N.location, he);
              break;
            case 3:
              i.vertexAttrib3fv(N.location, he);
              break;
            case 4:
              i.vertexAttrib4fv(N.location, he);
              break;
            default:
              i.vertexAttrib1fv(N.location, he);
          }
        }
      }
    }
    y();
  }
  function E() {
    k();
    for (const G in r) {
      const q = r[G];
      for (const I in q) {
        const W = q[I];
        for (const A in W) {
          const z = W[A];
          for (const H in z) h(z[H].object), delete z[H];
          delete W[A];
        }
      }
      delete r[G];
    }
  }
  function b(G) {
    if (r[G.id] === void 0) return;
    const q = r[G.id];
    for (const I in q) {
      const W = q[I];
      for (const A in W) {
        const z = W[A];
        for (const H in z) h(z[H].object), delete z[H];
        delete W[A];
      }
    }
    delete r[G.id];
  }
  function _(G) {
    for (const q in r) {
      const I = r[q];
      for (const W in I) {
        const A = I[W];
        if (A[G.id] === void 0) continue;
        const z = A[G.id];
        for (const H in z) h(z[H].object), delete z[H];
        delete A[G.id];
      }
    }
  }
  function w(G) {
    for (const q in r) {
      const I = r[q], W = G.isInstancedMesh === !0 ? G.id : 0, A = I[W];
      if (A !== void 0) {
        for (const z in A) {
          const H = A[z];
          for (const D in H) h(H[D].object), delete H[D];
          delete A[z];
        }
        delete I[W], Object.keys(I).length === 0 && delete r[q];
      }
    }
  }
  function k() {
    L(), s = !0, a !== n && (a = n, l(a.object));
  }
  function L() {
    n.geometry = null, n.program = null, n.wireframe = !1;
  }
  return { setup: o, reset: k, resetDefaultState: L, dispose: E, releaseStatesOfGeometry: b, releaseStatesOfObject: w, releaseStatesOfProgram: _, initAttributes: g, enableAttribute: d, disableUnusedAttributes: y };
}
function M0(i, e, t) {
  let r;
  function n(c) {
    r = c;
  }
  function a(c, l) {
    i.drawArrays(r, c, l), t.update(l, r, 1);
  }
  function s(c, l, h) {
    h !== 0 && (i.drawArraysInstanced(r, c, l, h), t.update(l, r, h));
  }
  function o(c, l, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, c, 0, l, 0, h);
    let u = 0;
    for (let f = 0; f < h; f++) u += l[f];
    t.update(u, r, 1);
  }
  this.setMode = n, this.render = a, this.renderInstances = s, this.renderMultiDraw = o;
}
function y0(i, e, t, r) {
  let n;
  function a() {
    if (n !== void 0) return n;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const _ = e.get("EXT_texture_filter_anisotropic");
      n = i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else n = 0;
    return n;
  }
  function s(_) {
    return !(_ !== Fi && r.convert(_) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(_) {
    const w = _ === Bi && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(_ !== ui && _ !== Ei && !w && r.convert(_) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function c(_) {
    if (_ === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0) return "highp";
      _ = "mediump";
    }
    return _ === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = t.precision !== void 0 ? t.precision : "highp";
  const h = c(l);
  h !== l && (He("WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
  const u = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control"), f = t.logarithmicDepthBuffer === !0 && u === !1;
  t.reversedDepthBuffer === !0 && u === !1 && He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === !0 && u === !0 && He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
  const v = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), m = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_TEXTURE_SIZE), d = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), p = i.getParameter(i.MAX_VERTEX_ATTRIBS), y = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), R = i.getParameter(i.MAX_VARYING_VECTORS), M = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), E = i.getParameter(i.MAX_SAMPLES), b = i.getParameter(i.SAMPLES);
  return { isWebGL2: !0, getMaxAnisotropy: a, getMaxPrecision: c, textureFormatReadable: s, textureTypeReadable: o, precision: l, logarithmicDepthBuffer: f, reversedDepthBuffer: u, maxTextures: v, maxVertexTextures: m, maxTextureSize: g, maxCubemapSize: d, maxAttributes: p, maxVertexUniforms: y, maxVaryings: R, maxFragmentUniforms: M, maxSamples: E, samples: b };
}
function b0(i) {
  const e = this;
  let t = null, r = 0, n = !1, a = !1;
  const s = new fr(), o = new We(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    const v = u.length !== 0 || f || r !== 0 || n;
    return n = f, r = u.length, v;
  }, this.beginShadows = function() {
    a = !0, h(null);
  }, this.endShadows = function() {
    a = !1;
  }, this.setGlobalState = function(u, f) {
    t = h(u, f, 0);
  }, this.setState = function(u, f, v) {
    const m = u.clippingPlanes, g = u.clipIntersection, d = u.clipShadows, p = i.get(u);
    if (!n || m === null || m.length === 0 || a && !d) a ? h(null) : l();
    else {
      const y = a ? 0 : r, R = y * 4;
      let M = p.clippingState || null;
      c.value = M, M = h(m, f, R, v);
      for (let E = 0; E !== R; ++E) M[E] = t[E];
      p.clippingState = M, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += y;
    }
  };
  function l() {
    c.value !== t && (c.value = t, c.needsUpdate = r > 0), e.numPlanes = r, e.numIntersection = 0;
  }
  function h(u, f, v, m) {
    const g = u !== null ? u.length : 0;
    let d = null;
    if (g !== 0) {
      if (d = c.value, m !== !0 || d === null) {
        const p = v + g * 4, y = f.matrixWorldInverse;
        o.getNormalMatrix(y), (d === null || d.length < p) && (d = new Float32Array(p));
        for (let R = 0, M = v; R !== g; ++R, M += 4) s.copy(u[R]).applyMatrix4(y, o), s.normal.toArray(d, M), d[M + 3] = s.constant;
      }
      c.value = d, c.needsUpdate = !0;
    }
    return e.numPlanes = g, e.numIntersection = 0, d;
  }
}
const Bh = 256, w0 = 3, E0 = 20, Od = 256, Fd = 16, T0 = 3, R0 = new $(), A0 = new Ze();
class Vn {
  constructor(e) {
    this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeMapGenerator = new Ud(e, "PMREM"), this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(e, t = 0, r = 0.1, n = 100, a = {}) {
    const { size: s = 256, position: o = R0 } = a, c = this._renderer;
    this._setSize(s);
    const l = this._allocateTarget(), h = this._getSourceTarget(!0);
    t > 0 && (h.texture.mipmapsAutoUpdate = !1);
    const u = c.autoClear, f = c.autoClearColor, v = c.autoClearDepth, m = c.autoClearStencil, g = e.background;
    c.autoClear = !0, c.autoClearColor = !0, c.autoClearDepth = !0, c.autoClearStencil = !0, g === null && (e.background = c.getClearColor(A0));
    const d = new Lc(r, n, h);
    return d.position.copy(o), d.update(c, e), c.autoClear = u, c.autoClearColor = f, c.autoClearDepth = v, c.autoClearStencil = m, e.background = g, t > 0 && (h.texture.mipmapsAutoUpdate = !0, this._blur(l, t)), this._applyPMREM(l), l;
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
    this._cubeSize = Math.max(Bh, sc(e));
  }
  _fromTexture(e, t) {
    e.mapping === Tr || e.mapping === qr ? this._setSize(e.image.length === 0 ? Bh : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
    const r = t || this._allocateTarget();
    return this._cubeMapGenerator.fromTexture(e, this._getSourceTarget()), this._applyPMREM(r), r;
  }
  _allocateTarget() {
    const e = this._cubeSize, t = Ks(e, !1, !1), r = Math.log2(e) - w0;
    for (let n = 0; n <= r; n++) t.texture.mipmaps.push({ width: e >> n, height: e >> n });
    return t.texture.name = "PMREM", t.texture.isPMREMTexture = !0, t;
  }
  _getSourceTarget(e = !1) {
    const t = this._cubeSize, r = this._sourceTarget;
    return (r === null || r.width !== t || e && r.depthBuffer === !1) && (r !== null && r.dispose(), this._sourceTarget = Ks(t, !0, e)), this._sourceTarget;
  }
  _applyPMREM(e) {
    this._ggxMaterial === null && (this._ggxMaterial = C0(), this._integrationMaterial = P0());
    const t = this._cubeSize, r = e.texture.mipmaps.length - 1, n = this._ggxMaterial.uniforms;
    n.envMap.value = this._sourceTarget.texture;
    const a = this._integrationMaterial.uniforms;
    a.envMap.value = this._sourceTarget.texture, a.sourceLod.value = Math.log2(t / Fd);
    for (let s = 0; s <= r; s++) {
      const o = Vn.lodToRoughness(s, r);
      if (s > r - T0) a.roughness.value = o, this._cubeMapGenerator.render(e, s, this._integrationMaterial);
      else {
        const c = o > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Od * Math.pow(o, 4))) + 0.5 : 0;
        n.roughness.value = o, n.lodBias.value = c, this._cubeMapGenerator.render(e, s, this._ggxMaterial);
      }
    }
  }
  _blur(e, t) {
    this._blurMaterial === null && (this._blurMaterial = L0());
    const r = this._blurMaterial, n = r.uniforms, a = this._sourceTarget;
    n.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, n.envMap.value = a.texture, this._cubeMapGenerator.render(e, 0, r), n.envMap.value = e.texture, this._cubeMapGenerator.render(a, 0, r);
  }
}
function C0() {
  return $n("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${Od}u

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
function P0() {
  return $n("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Fd } }, `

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
function L0() {
  return $n("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${E0}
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
function D0(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), r = null;
  function n(f, v = !1) {
    return f == null ? null : v ? s(f) : a(f);
  }
  function a(f) {
    if (f && f.isTexture) {
      const v = f.mapping;
      if (v === As || v === Cs) if (e.has(f)) {
        const m = e.get(f).texture;
        return o(m, f.mapping);
      } else {
        const m = f.image;
        if (m && m.height > 0) {
          const g = new Nc(m.height);
          return g.fromEquirectangularTexture(i, f), e.set(f, g), f.addEventListener("dispose", l), o(g.texture, f.mapping);
        } else return null;
      }
    }
    return f;
  }
  function s(f) {
    if (f && f.isTexture && f.isPMREMTexture !== !0) {
      const v = f.mapping, m = v === As || v === Cs, g = v === Tr || v === qr;
      if (m || g) {
        let d = t.get(f);
        const p = d !== void 0 ? d.texture.pmremVersion : 0;
        if (f.isRenderTargetTexture && f.pmremVersion !== p) return r === null && (r = new Vn(i)), d = m ? r.fromEquirectangular(f, d) : r.fromCubemap(f, d), d.texture.pmremVersion = f.pmremVersion, t.set(f, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          const y = f.image;
          return m && y && y.height > 0 || g && y && c(y) ? (r === null && (r = new Vn(i)), d = m ? r.fromEquirectangular(f) : r.fromCubemap(f), d.texture.pmremVersion = f.pmremVersion, t.set(f, d), f.addEventListener("dispose", h), d.texture) : null;
        }
      }
    }
    return f;
  }
  function o(f, v) {
    return v === As ? f.mapping = Tr : v === Cs && (f.mapping = qr), f;
  }
  function c(f) {
    let v = 0;
    const m = 6;
    for (let g = 0; g < m; g++) f[g] !== void 0 && v++;
    return v === m;
  }
  function l(f) {
    const v = f.target;
    v.removeEventListener("dispose", l);
    const m = e.get(v);
    m !== void 0 && (e.delete(v), m.dispose());
  }
  function h(f) {
    const v = f.target;
    v.removeEventListener("dispose", h);
    const m = t.get(v);
    m !== void 0 && (t.delete(v), m.dispose());
  }
  function u() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), r !== null && (r.dispose(), r = null);
  }
  return { get: n, dispose: u };
}
function N0(i) {
  const e = {};
  function t(r) {
    if (e[r] !== void 0) return e[r];
    const n = i.getExtension(r);
    return e[r] = n, n;
  }
  return { has: function(r) {
    return t(r) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(r) {
    const n = t(r);
    return n === null && er("WebGLRenderer: " + r + " extension not supported."), n;
  } };
}
function U0(i, e, t, r) {
  const n = {}, a = /* @__PURE__ */ new WeakMap(), s = new FinalizationRegistry((m) => delete n[m]);
  function o(m) {
    c(m.target);
  }
  function c(m) {
    m.index !== null && e.remove(m.index);
    for (const d in m.attributes) e.remove(m.attributes[d]);
    m.removeEventListener("dispose", o), delete n[m.id], s.unregister(m);
    const g = a.get(m);
    g && (e.remove(g), a.delete(m)), r.releaseStatesOfGeometry(m), m.isInstancedBufferGeometry === !0 && delete m._maxInstanceCount, t.memory.geometries--;
  }
  function l(m, g) {
    return n[g.id] !== void 0 || (g.addEventListener("dispose", o), n[g.id] = new WeakRef(g), s.register(g, g.id, g), t.memory.geometries++), g;
  }
  function h(m) {
    const g = m.attributes;
    for (const d in g) e.update(g[d], i.ARRAY_BUFFER);
  }
  function u(m) {
    const g = m.index, d = m.attributes.position;
    let p = 0;
    if (d === void 0) return;
    const y = g !== null ? g.count : d.count - 1, R = d.count >= 65535 ? Pd : Cd, M = new R(Math.ceil(y / 3) * 6, 1), E = M.array;
    if (g !== null) {
      const _ = g.array;
      p = g.version;
      for (let w = 0, k = 0; w < y; w += 3) {
        const L = _[w + 0], G = _[w + 1], q = _[w + 2];
        E[k++] = L, E[k++] = G, E[k++] = G, E[k++] = q, E[k++] = q, E[k++] = L;
      }
    } else {
      p = d.version;
      for (let _ = 0, w = 0; _ < y; _ += 3) {
        const k = _ + 0, L = _ + 1, G = _ + 2;
        E[w++] = k, E[w++] = L, E[w++] = L, E[w++] = G, E[w++] = G, E[w++] = k;
      }
    }
    M.version = p;
    const b = a.get(m);
    b && e.remove(b), a.set(m, M);
  }
  function f(m) {
    const g = a.get(m);
    if (g) {
      const d = m.index;
      d !== null && g.version < d.version && u(m);
    } else u(m);
    return a.get(m);
  }
  function v() {
    for (const m in n) {
      const g = n[m].deref();
      g !== void 0 && c(g);
    }
  }
  return { get: l, update: h, getWireframeAttribute: f, dispose: v };
}
function I0(i, e, t) {
  let r;
  function n(u) {
    r = u;
  }
  let a, s;
  function o(u) {
    a = u.type, s = u.bytesPerElement;
  }
  function c(u, f) {
    i.drawElements(r, f, a, u * s), t.update(f, r, 1);
  }
  function l(u, f, v) {
    v !== 0 && (i.drawElementsInstanced(r, f, a, u * s, v), t.update(f, r, v));
  }
  function h(u, f, v) {
    if (v === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, f, 0, a, u, 0, v);
    let m = 0;
    for (let g = 0; g < v; g++) m += f[g];
    t.update(m, r, 1);
  }
  this.setMode = n, this.setIndex = o, this.render = c, this.renderInstances = l, this.renderMultiDraw = h;
}
function O0(i) {
  const e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function r(a, s, o) {
    switch (t.calls++, s) {
      case i.TRIANGLES:
        t.triangles += o * (a / 3);
        break;
      case i.LINES:
        t.lines += o * (a / 2);
        break;
      case i.LINE_STRIP:
        t.lines += o * (a - 1);
        break;
      case i.LINE_LOOP:
        t.lines += o * a;
        break;
      case i.POINTS:
        t.points += o * a;
        break;
      default:
        at("WebGLInfo: Unknown draw mode:", s);
        break;
    }
  }
  function n() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: !0, reset: n, update: r };
}
class zd extends qt {
  constructor(e = null, t = 1, r = 1, n = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: t, height: r, depth: n }, this.magFilter = bt, this.minFilter = bt, this.wrapR = Qi, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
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
function F0(i, e, t) {
  const r = /* @__PURE__ */ new WeakMap(), n = new xt();
  function a(s, o, c) {
    const l = s.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let f = r.get(o);
    if (f === void 0 || f.count !== u) {
      let v = function() {
        w.dispose(), r.delete(o), o.removeEventListener("dispose", v);
      };
      f !== void 0 && f.texture.dispose();
      const m = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, d = o.morphAttributes.color !== void 0, p = o.morphAttributes.position || [], y = o.morphAttributes.normal || [], R = o.morphAttributes.color || [];
      let M = 0;
      m === !0 && (M = 1), g === !0 && (M = 2), d === !0 && (M = 3);
      let E = o.attributes.position.count * M, b = 1;
      E > e.maxTextureSize && (b = Math.ceil(E / e.maxTextureSize), E = e.maxTextureSize);
      const _ = new Float32Array(E * b * 4 * u), w = new zd(_, E, b, u);
      w.type = Ei, w.needsUpdate = !0;
      const k = M * 4;
      for (let L = 0; L < u; L++) {
        const G = p[L], q = y[L], I = R[L], W = E * b * 4 * L;
        for (let A = 0; A < G.count; A++) {
          const z = A * k;
          m === !0 && (n.fromBufferAttribute(G, A), _[W + z + 0] = n.x, _[W + z + 1] = n.y, _[W + z + 2] = n.z, _[W + z + 3] = 0), g === !0 && (n.fromBufferAttribute(q, A), _[W + z + 4] = n.x, _[W + z + 5] = n.y, _[W + z + 6] = n.z, _[W + z + 7] = 0), d === !0 && (n.fromBufferAttribute(I, A), _[W + z + 8] = n.x, _[W + z + 9] = n.y, _[W + z + 10] = n.z, _[W + z + 11] = I.itemSize === 4 ? n.w : 1);
        }
      }
      f = { count: u, texture: w, size: new Ke(E, b) }, r.set(o, f), o.addEventListener("dispose", v);
    }
    if (s.isInstancedMesh === !0 && s.morphTexture !== null) c.getUniforms().setValue(i, "morphTexture", s.morphTexture, t);
    else {
      let v = 0;
      for (let g = 0; g < l.length; g++) v += l[g];
      const m = o.morphTargetsRelative ? 1 : 1 - v;
      c.getUniforms().setValue(i, "morphTargetBaseInfluence", m), c.getUniforms().setValue(i, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i, "morphTargetsTexture", f.texture, t), c.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return { update: a };
}
function z0(i, e, t, r, n) {
  let a = /* @__PURE__ */ new WeakMap();
  function s(l) {
    const h = n.render.frame, u = l.geometry, f = e.get(l, u);
    if (a.get(f) !== h && (e.update(f), a.set(f, h)), l.isInstancedMesh && (l.hasEventListener("dispose", c) === !1 && l.addEventListener("dispose", c), a.get(l) !== h && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), a.set(l, h))), l.isSkinnedMesh) {
      const v = l.skeleton;
      a.get(v) !== h && (v.update(), a.set(v, h));
    }
    return f;
  }
  function o() {
    a = /* @__PURE__ */ new WeakMap();
  }
  function c(l) {
    const h = l.target;
    h.removeEventListener("dispose", c), r.releaseStatesOfObject(h), t.remove(h.instanceMatrix), h.instanceColor !== null && t.remove(h.instanceColor);
  }
  return { update: s, dispose: o };
}
class B0 extends Rr {
  constructor(e) {
    super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
  }
}
class Bd extends wd {
  constructor(e = -1, t = 1, r = 1, n = -1, a = 0.1, s = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = r, this.bottom = n, this.near = a, this.far = s, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, r, n, a, s) {
    this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = r, this.view.offsetY = n, this.view.width = a, this.view.height = s, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), r = (this.right + this.left) / 2, n = (this.top + this.bottom) / 2;
    let a = r - e, s = r + e, o = n + t, c = n - t;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      a += l * this.view.offsetX, s = a + l * this.view.width, o -= h * this.view.offsetY, c = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(a, s, o, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
class jn extends qt {
  constructor(e, t, r = zi, n, a, s, o = bt, c = bt, l, h = nr, u = 1) {
    if (h !== nr && h !== Zi) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const f = { width: e, height: t, depth: u };
    super(f, n, a, s, o, c, h, r, l), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new Dc(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.compareFunction = this.compareFunction, t;
  }
}
const k0 = { [td]: "LINEAR_TONE_MAPPING", [id]: "REINHARD_TONE_MAPPING", [rd]: "CINEON_TONE_MAPPING", [nd]: "ACES_FILMIC_TONE_MAPPING", [sd]: "AGX_TONE_MAPPING", [od]: "NEUTRAL_TONE_MAPPING", [ad]: "CUSTOM_TONE_MAPPING" };
function G0(i, e, t, r, n, a) {
  const s = new _i(e, t, { type: i, depthBuffer: n, stencilBuffer: a, samples: r ? 4 : 0, storeMultisampledDepthBuffer: !1, storeMultisampledStencilBuffer: !1, resolveDepthBuffer: !1, resolveStencilBuffer: !1 });
  let o = null, c = null, l = null;
  const h = new Cr();
  h.setAttribute("position", new vi([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), h.setAttribute("uv", new vi([0, 2, 0, 0, 2, 0], 2));
  const u = new B0({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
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
			}`, depthTest: !1, depthWrite: !1 }), f = new ar(h, u), v = new Bd(-1, 1, 1, -1, 0, 1);
  let m = null, g = null, d = !1, p, y = null, R = [], M = !1, E = performance.now();
  this.setSize = function(b, _) {
    s.setSize(b, _), o !== null && o.setSize(b, _), c !== null && c.setSize(b, _);
    for (let w = 0; w < R.length; w++) {
      const k = R[w];
      k.setSize && k.setSize(b, _);
    }
  }, this.setEffects = function(b) {
    R = b, M = R.length > 0 && R[0].isRenderPass === !0;
    const _ = s.width, w = s.height;
    R.length > 0 && o === null && (o = new _i(_, w, { type: Bi, depthBuffer: !1, stencilBuffer: !1 }), c = new _i(_, w, { type: Bi, depthBuffer: !1, stencilBuffer: !1 }));
    const k = n === !0 && R.some((L) => L.needsDepthTexture === !0);
    k !== (s.depthTexture !== null) && (k === !0 && l === null && (l = new jn(_, w), a === !0 && (l.format = Zi, l.type = Hn)), s.dispose(), s.depthTexture = k ? l : null, s.resolveDepthBuffer = k, s.storeMultisampledDepthBuffer = k);
    for (let L = 0; L < R.length; L++) {
      const G = R[L];
      G.setSize && G.setSize(_, w), k && G.needsDepthTexture === !0 && G.setDepthTexture && G.setDepthTexture(l);
    }
  }, this.begin = function(b, _) {
    if (d || b.toneMapping === ir && R.length === 0) return !1;
    if (y = _, _ !== null) {
      const w = _.width, k = _.height;
      (s.width !== w || s.height !== k) && this.setSize(w, k);
    }
    return M === !1 && b.setRenderTarget(s), p = b.toneMapping, b.toneMapping = ir, !0;
  }, this.hasRenderPass = function() {
    return M;
  }, this.end = function(b) {
    b.toneMapping = p, d = !0;
    const _ = performance.now(), w = (_ - E) / 1e3;
    E = _;
    let k = s, L = o;
    for (let G = 0; G < R.length; G++) {
      const q = R[G];
      q.enabled !== !1 && (q.render(b, L, k, w), q.needsSwap !== !1 && (k = L, L = L === o ? c : o));
    }
    if (m !== b.outputColorSpace || g !== b.toneMapping) {
      m = b.outputColorSpace, g = b.toneMapping, u.defines = {}, Qe.getTransfer(m) === ot && (u.defines.SRGB_TRANSFER = "");
      const G = k0[g];
      G && (u.defines[G] = ""), u.needsUpdate = !0;
    }
    u.uniforms.tDiffuse.value = k.texture, b.setRenderTarget(y), b.render(f, v), y = null, d = !1;
  }, this.isCompositing = function() {
    return d;
  }, this.dispose = function() {
    s.dispose(), o !== null && o.dispose(), c !== null && c.dispose(), l !== null && l.dispose(), h.dispose(), u.dispose();
  };
}
class H0 extends qt {
  constructor(e = null, t = 1, r = 1, n = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: t, height: r, depth: n }, this.magFilter = bt, this.minFilter = bt, this.wrapR = Qi, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
}
class kd extends jn {
  constructor(e, t = zi, r = Tr, n, a, s = bt, o = bt, c, l = nr) {
    const h = { width: e, height: e, depth: 1 }, u = [h, h, h, h, h, h];
    super(e, e, t, r, n, a, s, o, c, l), this.image = u, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
const Gd = new qt(), Hd = new jn(1, 1), Wd = new kd(1), Vd = new zd(), jd = new H0(), Xd = new Nd(), kh = [], Gh = [], Hh = new Float32Array(16), Wh = new Float32Array(9), Vh = new Float32Array(4);
function Kn(i, e, t) {
  const r = i[0];
  if (r <= 0 || r > 0) return i;
  const n = e * t;
  let a = kh[n];
  if (a === void 0 && (a = new Float32Array(n), kh[n] = a), e !== 0) {
    r.toArray(a, 0);
    for (let s = 1, o = 0; s !== e; ++s) o += t, i[s].toArray(a, o);
  }
  return a;
}
function Dt(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, r = i.length; t < r; t++) if (i[t] !== e[t]) return !1;
  return !0;
}
function Nt(i, e) {
  for (let t = 0, r = e.length; t < r; t++) i[t] = e[t];
}
function no(i, e) {
  let t = Gh[e];
  t === void 0 && (t = new Int32Array(e), Gh[e] = t);
  for (let r = 0; r !== e; ++r) t[r] = i.allocateTextureUnit();
  return t;
}
function W0(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function V0(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Dt(t, e)) return;
    i.uniform2fv(this.addr, e), Nt(t, e);
  }
}
function j0(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (Dt(t, e)) return;
    i.uniform3fv(this.addr, e), Nt(t, e);
  }
}
function X0(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Dt(t, e)) return;
    i.uniform4fv(this.addr, e), Nt(t, e);
  }
}
function q0(i, e) {
  const t = this.cache, r = e.elements;
  if (r === void 0) {
    if (Dt(t, e)) return;
    i.uniformMatrix2fv(this.addr, !1, e), Nt(t, e);
  } else {
    if (Dt(t, r)) return;
    Vh.set(r), i.uniformMatrix2fv(this.addr, !1, Vh), Nt(t, r);
  }
}
function Y0(i, e) {
  const t = this.cache, r = e.elements;
  if (r === void 0) {
    if (Dt(t, e)) return;
    i.uniformMatrix3fv(this.addr, !1, e), Nt(t, e);
  } else {
    if (Dt(t, r)) return;
    Wh.set(r), i.uniformMatrix3fv(this.addr, !1, Wh), Nt(t, r);
  }
}
function $0(i, e) {
  const t = this.cache, r = e.elements;
  if (r === void 0) {
    if (Dt(t, e)) return;
    i.uniformMatrix4fv(this.addr, !1, e), Nt(t, e);
  } else {
    if (Dt(t, r)) return;
    Hh.set(r), i.uniformMatrix4fv(this.addr, !1, Hh), Nt(t, r);
  }
}
function K0(i, e) {
  const t = this.cache;
  e = Number(e), t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function J0(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Dt(t, e)) return;
    i.uniform2iv(this.addr, e), Nt(t, e);
  }
}
function Z0(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Dt(t, e)) return;
    i.uniform3iv(this.addr, e), Nt(t, e);
  }
}
function Q0(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Dt(t, e)) return;
    i.uniform4iv(this.addr, e), Nt(t, e);
  }
}
function e_(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function t_(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Dt(t, e)) return;
    i.uniform2uiv(this.addr, e), Nt(t, e);
  }
}
function i_(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Dt(t, e)) return;
    i.uniform3uiv(this.addr, e), Nt(t, e);
  }
}
function r_(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Dt(t, e)) return;
    i.uniform4uiv(this.addr, e), Nt(t, e);
  }
}
function ao(i) {
  return i.version === 0 && (i.compareFunction = _d, i.needsUpdate = !0), i;
}
function n_(i, e, t) {
  const r = this.cache, n = t.allocateTextureUnit();
  r[0] !== n && (i.uniform1i(this.addr, n), r[0] = n);
  let a;
  this.type === i.SAMPLER_2D_SHADOW ? a = ao(Hd) : a = Gd, t.setTexture2D(e || a, n);
}
function a_(i, e, t) {
  const r = this.cache, n = t.allocateTextureUnit();
  r[0] !== n && (i.uniform1i(this.addr, n), r[0] = n), t.setTexture3D(e || jd, n);
}
function s_(i, e, t) {
  const r = this.cache, n = t.allocateTextureUnit();
  r[0] !== n && (i.uniform1i(this.addr, n), r[0] = n);
  let a;
  this.type === i.SAMPLER_CUBE_SHADOW ? a = ao(Wd) : a = Xd, t.setTextureCube(e || a, n);
}
function o_(i, e, t) {
  const r = this.cache, n = t.allocateTextureUnit();
  r[0] !== n && (i.uniform1i(this.addr, n), r[0] = n), t.setTexture2DArray(e || Vd, n);
}
function l_(i) {
  switch (i) {
    case 5126:
      return W0;
    case 35664:
      return V0;
    case 35665:
      return j0;
    case 35666:
      return X0;
    case 35674:
      return q0;
    case 35675:
      return Y0;
    case 35676:
      return $0;
    case 5124:
    case 35670:
      return K0;
    case 35667:
    case 35671:
      return J0;
    case 35668:
    case 35672:
      return Z0;
    case 35669:
    case 35673:
      return Q0;
    case 5125:
      return e_;
    case 36294:
      return t_;
    case 36295:
      return i_;
    case 36296:
      return r_;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return n_;
    case 35679:
    case 36299:
    case 36307:
      return a_;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return s_;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return o_;
  }
}
function c_(i, e) {
  i.uniform1fv(this.addr, e);
}
function h_(i, e) {
  const t = Kn(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function u_(i, e) {
  const t = Kn(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function d_(i, e) {
  const t = Kn(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function p_(i, e) {
  const t = Kn(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}
function f_(i, e) {
  const t = Kn(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}
function m_(i, e) {
  const t = Kn(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}
function g_(i, e) {
  i.uniform1iv(this.addr, e);
}
function v_(i, e) {
  i.uniform2iv(this.addr, e);
}
function __(i, e) {
  i.uniform3iv(this.addr, e);
}
function x_(i, e) {
  i.uniform4iv(this.addr, e);
}
function S_(i, e) {
  i.uniform1uiv(this.addr, e);
}
function M_(i, e) {
  i.uniform2uiv(this.addr, e);
}
function y_(i, e) {
  i.uniform3uiv(this.addr, e);
}
function b_(i, e) {
  i.uniform4uiv(this.addr, e);
}
function w_(i, e, t) {
  const r = this.cache, n = e.length, a = no(t, n);
  Dt(r, a) || (i.uniform1iv(this.addr, a), Nt(r, a));
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? s = ao(Hd) : s = Gd;
  for (let o = 0; o !== n; ++o) t.setTexture2D(e[o] || s, a[o]);
}
function E_(i, e, t) {
  const r = this.cache, n = e.length, a = no(t, n);
  Dt(r, a) || (i.uniform1iv(this.addr, a), Nt(r, a));
  for (let s = 0; s !== n; ++s) t.setTexture3D(e[s] || jd, a[s]);
}
function T_(i, e, t) {
  const r = this.cache, n = e.length, a = no(t, n);
  Dt(r, a) || (i.uniform1iv(this.addr, a), Nt(r, a));
  let s;
  this.type === i.SAMPLER_CUBE_SHADOW ? s = ao(Wd) : s = Xd;
  for (let o = 0; o !== n; ++o) t.setTextureCube(e[o] || s, a[o]);
}
function R_(i, e, t) {
  const r = this.cache, n = e.length, a = no(t, n);
  Dt(r, a) || (i.uniform1iv(this.addr, a), Nt(r, a));
  for (let s = 0; s !== n; ++s) t.setTexture2DArray(e[s] || Vd, a[s]);
}
function A_(i) {
  switch (i) {
    case 5126:
      return c_;
    case 35664:
      return h_;
    case 35665:
      return u_;
    case 35666:
      return d_;
    case 35674:
      return p_;
    case 35675:
      return f_;
    case 35676:
      return m_;
    case 5124:
    case 35670:
      return g_;
    case 35667:
    case 35671:
      return v_;
    case 35668:
    case 35672:
      return __;
    case 35669:
    case 35673:
      return x_;
    case 5125:
      return S_;
    case 36294:
      return M_;
    case 36295:
      return y_;
    case 36296:
      return b_;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return w_;
    case 35679:
    case 36299:
    case 36307:
      return E_;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return T_;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return R_;
  }
}
class C_ {
  constructor(e, t, r) {
    this.id = e, this.addr = r, this.cache = [], this.type = t.type, this.setValue = l_(t.type);
  }
}
class P_ {
  constructor(e, t, r) {
    this.id = e, this.addr = r, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = A_(t.type);
  }
}
class L_ {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, r) {
    const n = this.seq;
    for (let a = 0, s = n.length; a !== s; ++a) {
      const o = n[a];
      o.setValue(e, t[o.id], r);
    }
  }
}
const Xo = /(\w+)(\])?(\[|\.)?/g;
function jh(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function D_(i, e, t) {
  const r = i.name, n = r.length;
  for (Xo.lastIndex = 0; ; ) {
    const a = Xo.exec(r), s = Xo.lastIndex;
    let o = a[1];
    const c = a[2] === "]", l = a[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && s + 2 === n) {
      jh(t, l === void 0 ? new C_(o, i, e) : new P_(o, i, e));
      break;
    } else {
      let h = t.map[o];
      h === void 0 && (h = new L_(o), jh(t, h)), t = h;
    }
  }
}
class Us {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const r = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let s = 0; s < r; ++s) {
      const o = e.getActiveUniform(t, s), c = e.getUniformLocation(t, o.name);
      D_(o, c, this);
    }
    const n = [], a = [];
    for (const s of this.seq) s.type === e.SAMPLER_2D_SHADOW || s.type === e.SAMPLER_CUBE_SHADOW || s.type === e.SAMPLER_2D_ARRAY_SHADOW ? n.push(s) : a.push(s);
    n.length > 0 && (this.seq = n.concat(a));
  }
  setValue(e, t, r, n) {
    const a = this.map[t];
    a !== void 0 && a.setValue(e, r, n);
  }
  setOptional(e, t, r) {
    const n = t[r];
    n !== void 0 && this.setValue(e, r, n);
  }
  static upload(e, t, r, n) {
    for (let a = 0, s = t.length; a !== s; ++a) {
      const o = t[a], c = r[o.id];
      c.needsUpdate !== !1 && o.setValue(e, c.value, n);
    }
  }
  static seqWithValue(e, t) {
    const r = [];
    for (let n = 0, a = e.length; n !== a; ++n) {
      const s = e[n];
      s.id in t && r.push(s);
    }
    return r;
  }
}
function Xh(i, e, t) {
  const r = i.createShader(e);
  return i.shaderSource(r, t), i.compileShader(r), r;
}
const N_ = 37297;
let U_ = 0;
function I_(i, e) {
  const t = i.split(`
`), r = [], n = Math.max(e - 6, 0), a = Math.min(e + 6, t.length);
  for (let s = n; s < a; s++) {
    const o = s + 1;
    r.push(`${o === e ? ">" : " "} ${o}: ${t[s]}`);
  }
  return r.join(`
`);
}
const qh = new We();
function O_(i) {
  Qe._getMatrix(qh, Qe.workingColorSpace, i);
  const e = `mat3( ${qh.elements.map((t) => t.toFixed(4))} )`;
  switch (Qe.getTransfer(i)) {
    case $s:
      return [e, "LinearTransferOETF"];
    case ot:
      return [e, "sRGBTransferOETF"];
    default:
      return He("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function Yh(i, e, t) {
  const r = i.getShaderParameter(e, i.COMPILE_STATUS), n = (i.getShaderInfoLog(e) || "").trim();
  if (r && n === "") return "";
  const a = /ERROR: 0:(\d+)/.exec(n);
  if (a) {
    const s = parseInt(a[1]);
    return t.toUpperCase() + `

` + n + `

` + I_(i.getShaderSource(e), s);
  } else return n;
}
function F_(i, e) {
  const t = O_(e);
  return [`vec4 ${i}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
const z_ = { [td]: "Linear", [id]: "Reinhard", [rd]: "Cineon", [nd]: "ACESFilmic", [sd]: "AgX", [od]: "Neutral", [ad]: "Custom" };
function B_(i, e) {
  const t = z_[e];
  return t === void 0 ? (He("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const gs = new $();
function k_() {
  Qe.getLuminanceCoefficients(gs);
  const i = gs.x.toFixed(4), e = gs.y.toFixed(4), t = gs.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function G_(i) {
  return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(ba).join(`
`);
}
function H_(i) {
  const e = [];
  for (const t in i) {
    const r = i[t];
    r !== !1 && e.push("#define " + t + " " + r);
  }
  return e.join(`
`);
}
function W_(i, e) {
  const t = {}, r = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let n = 0; n < r; n++) {
    const a = i.getActiveAttrib(e, n), s = a.name;
    let o = 1;
    a.type === i.FLOAT_MAT2 && (o = 2), a.type === i.FLOAT_MAT3 && (o = 3), a.type === i.FLOAT_MAT4 && (o = 4), t[s] = { type: a.type, location: i.getAttribLocation(e, s), locationSize: o };
  }
  return t;
}
function ba(i) {
  return i !== "";
}
function $h(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
}
function Kh(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const V_ = /^[ \t]*#include +<([\w\d./]+)>/gm;
function lc(i) {
  return i.replace(V_, j_);
}
function j_(i, e) {
  const t = qe[e];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  return lc(t);
}
const X_ = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Jh(i) {
  return i.replace(X_, q_);
}
function q_(i, e, t, r) {
  let n = "";
  for (let a = parseInt(e); a < parseInt(t); a++) n += r.replace(/\[\s*i\s*\]/g, "[ " + a + " ]").replace(/UNROLLED_LOOP_INDEX/g, a);
  return n;
}
function Zh(i) {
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
const Y_ = { [On]: "SHADOWMAP_TYPE_PCF", [ya]: "SHADOWMAP_TYPE_VSM" };
function $_(i) {
  return Y_[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const K_ = { [qr]: "ENVMAP_MODE_REFRACTION" };
function J_(i) {
  return i.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : K_[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const Z_ = { [ed]: "ENVMAP_BLENDING_MULTIPLY", [jf]: "ENVMAP_BLENDING_MIX", [Xf]: "ENVMAP_BLENDING_ADD" };
function Q_(i) {
  return i.envMap === !1 ? "ENVMAP_BLENDING_NONE" : Z_[i.combine] || "ENVMAP_BLENDING_NONE";
}
function ex(i, e, t, r) {
  const n = i.getContext(), a = t.defines;
  let s = t.vertexShader, o = t.fragmentShader;
  const c = $_(t), l = t.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", h = J_(t), u = Q_(t), f = G_(t), v = H_(a), m = n.createProgram();
  let g, d, p = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (g = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v].filter(ba).join(`
`), g.length > 0 && (g += `
`), d = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v].filter(ba).join(`
`), d.length > 0 && (d += `
`)) : (g = [Zh(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(ba).join(`
`), d = [Zh(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, v, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + l : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + u : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== ir ? "#define TONE_MAPPING" : "", t.toneMapping !== ir ? qe.tonemapping_pars_fragment : "", t.toneMapping !== ir ? B_("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", qe.colorspace_pars_fragment, F_("linearToOutputTexel", t.outputColorSpace), k_(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(ba).join(`
`)), s = lc(s), s = $h(s, t), s = Kh(s, t), o = lc(o), o = $h(o, t), o = Kh(o, t), s = Jh(s), o = Jh(o), t.isRawShaderMaterial !== !0 && (p = `#version 300 es
`, g = [f, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + g, d = ["#define varying in", t.glslVersion === dh ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === dh ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + d);
  const y = p + g + s, R = p + d + o, M = Xh(n, n.VERTEX_SHADER, y), E = Xh(n, n.FRAGMENT_SHADER, R);
  n.attachShader(m, M), n.attachShader(m, E), t.index0AttributeName !== void 0 ? n.bindAttribLocation(m, 0, t.index0AttributeName) : t.hasPositionAttribute === !0 && n.bindAttribLocation(m, 0, "position"), n.linkProgram(m);
  function b(L) {
    if (i.debug.checkShaderErrors) {
      const G = n.getProgramInfoLog(m) || "", q = n.getShaderInfoLog(M) || "", I = n.getShaderInfoLog(E) || "", W = G.trim(), A = q.trim(), z = I.trim();
      let H = !0, D = !0;
      if (n.getProgramParameter(m, n.LINK_STATUS) === !1) if (H = !1, typeof i.debug.onShaderError == "function") i.debug.onShaderError(n, m, M, E);
      else {
        const N = Yh(n, M, "vertex"), K = Yh(n, E, "fragment");
        at("WebGLProgram: Shader Error " + n.getError() + " - VALIDATE_STATUS " + n.getProgramParameter(m, n.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + W + `
` + N + `
` + K);
      }
      else W !== "" ? He("WebGLProgram: Program Info Log:", W) : (A === "" || z === "") && (D = !1);
      D && (L.diagnostics = { runnable: H, programLog: W, vertexShader: { log: A, prefix: g }, fragmentShader: { log: z, prefix: d } });
    }
    n.deleteShader(M), n.deleteShader(E), _ = new Us(n, m), w = W_(n, m);
  }
  let _;
  this.getUniforms = function() {
    return _ === void 0 && b(this), _;
  };
  let w;
  this.getAttributes = function() {
    return w === void 0 && b(this), w;
  };
  let k = t.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return k === !1 && (k = n.getProgramParameter(m, N_)), k;
  }, this.destroy = function() {
    r.releaseStatesOfProgram(this), n.deleteProgram(m), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = U_++, this.cacheKey = e, this.usedTimes = 1, this.program = m, this.vertexShader = M, this.fragmentShader = E, this;
}
let tx = 0;
class ix {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, r) {
    const n = this._getShaderCacheForMaterial(e);
    return n.has(t) === !1 && (n.add(t), t.usedTimes++), n.has(r) === !1 && (n.add(r), r.usedTimes++), this;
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
function nx(i) {
  return i === Yr || i === Xs || i === qs;
}
function ax(i, e, t, r, n, a) {
  const s = new bd(), o = new ix(), c = /* @__PURE__ */ new Set(), l = [], h = /* @__PURE__ */ new Map(), u = r.logarithmicDepthBuffer, f = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function v(_) {
    return c.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function m(_, w, k, L, G, q) {
    const I = L.fog, W = G.geometry, A = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? L.environment : null, z = _.isMeshStandardMaterial || _.isMeshLambertMaterial && !_.envMap || _.isMeshPhongMaterial && !_.envMap, H = e.get(_.envMap || A, z), D = f[_.type];
    let N = r.precision;
    _.precision !== null && (N = r.getMaxPrecision(_.precision), N !== _.precision && He("WebGLProgram.getParameters:", _.precision, "not supported, using", N, "instead."));
    const K = W.morphAttributes.position || W.morphAttributes.normal || W.morphAttributes.color, he = K !== void 0 ? K.length : 0;
    let xe = 0;
    W.morphAttributes.position !== void 0 && (xe = 1), W.morphAttributes.normal !== void 0 && (xe = 2), W.morphAttributes.color !== void 0 && (xe = 3);
    let ke, Z, ue, Ae;
    if (D) {
      const _e = Oi[D];
      ke = _e.vertexShader, Z = _e.fragmentShader;
    } else {
      ke = _.vertexShader, Z = _.fragmentShader;
      const _e = o.getVertexShaderStage(_), Ye = o.getFragmentShaderStage(_);
      o.update(_, _e, Ye), ue = _e.id, Ae = Ye.id;
    }
    const Ie = i.getRenderTarget(), ve = i.state.buffers.depth.getReversed(), Ce = G.isInstancedMesh === !0, rt = G.isBatchedMesh === !0, Ge = !!_.map, je = !!_.matcap, Ct = !!H, Et = Ct && H.isPMREMTexture === !0, zt = !!_.aoMap, gt = !!_.lightMap, Yt = !!_.bumpMap && _.wireframe === !1, ct = !!_.normalMap, ei = !!_.displacementMap, Tt = !!_.emissiveMap, Bt = !!_.metalnessMap, $t = !!_.roughnessMap, Kt = _.anisotropy > 0, F = _.clearcoat > 0, Jt = _.diffuseRoughness > 0, ht = _.dispersion > 0, ut = _.retroreflectivity > 0, ce = _.iridescence > 0, St = _.sheen > 0, Oe = _.transmission > 0, ze = Kt && !!_.anisotropyMap, T = F && !!_.clearcoatMap, x = F && !!_.clearcoatNormalMap, V = F && !!_.clearcoatRoughnessMap, ee = Jt && !!_.diffuseRoughnessMap, J = ce && !!_.iridescenceMap, pe = ce && !!_.iridescenceThicknessMap, de = St && !!_.sheenColorMap, B = St && !!_.sheenRoughnessMap, Q = !!_.specularMap, Se = !!_.specularColorMap, Re = !!_.specularIntensityMap, C = Oe && !!_.transmissionMap, ie = Oe && !!_.thicknessMap, te = !!_.gradientMap, se = !!_.alphaMap, Me = _.alphaTest > 0, fe = !!_.alphaHash, ne = !!_.extensions;
    let Ee = ir;
    _.toneMapped && (Ie === null || Ie.isXRRenderTarget === !0) && (Ee = i.toneMapping);
    const Xe = Et ? H.isCompressedCubeTexture ? H.image[0].mipmaps : H.mipmaps : null, Ne = { shaderID: D, shaderType: _.type, shaderName: _.name, vertexShader: ke, fragmentShader: Z, defines: _.defines, customVertexShaderID: ue, customFragmentShaderID: Ae, isRawShaderMaterial: _.isRawShaderMaterial === !0, glslVersion: _.glslVersion, precision: N, batching: rt, batchingColor: rt && G._colorsTexture !== null, instancing: Ce, instancingColor: Ce && G.instanceColor !== null, instancingMorph: Ce && G.morphTexture !== null, outputColorSpace: Ie === null ? i.outputColorSpace : Ie.isXRRenderTarget === !0 ? Ie.texture.colorSpace : Qe.workingColorSpace, alphaToCoverage: !!_.alphaToCoverage, map: Ge, matcap: je, envMap: Ct, envMapMode: Ct && H.mapping, envMapPMREM: Et, envMapMaxLod: Et ? Xe.length - 1 : null, envMapSize: Et ? Xe[0].width : null, aoMap: zt, lightMap: gt, bumpMap: Yt, normalMap: ct, displacementMap: ei, emissiveMap: Tt, normalMapObjectSpace: ct && _.normalMapType === $f, normalMapTangentSpace: ct && _.normalMapType === uh, packedNormalMap: ct && _.normalMapType === uh && nx(_.normalMap.format), metalnessMap: Bt, roughnessMap: $t, anisotropy: Kt, anisotropyMap: ze, clearcoat: F, clearcoatMap: T, clearcoatNormalMap: x, clearcoatRoughnessMap: V, diffuseRoughness: Jt, diffuseRoughnessMap: ee, dispersion: ht, retroreflection: ut, iridescence: ce, iridescenceMap: J, iridescenceThicknessMap: pe, sheen: St, sheenColorMap: de, sheenRoughnessMap: B, specularMap: Q, specularColorMap: Se, specularIntensityMap: Re, transmission: Oe, transmissionMap: C, thicknessMap: ie, gradientMap: te, opaque: _.transparent === !1 && _.blending === Ra && _.alphaToCoverage === !1, alphaMap: se, alphaTest: Me, alphaHash: fe, combine: _.combine, mapUv: Ge && v(_.map.channel), aoMapUv: zt && v(_.aoMap.channel), lightMapUv: gt && v(_.lightMap.channel), bumpMapUv: Yt && v(_.bumpMap.channel), normalMapUv: ct && v(_.normalMap.channel), displacementMapUv: ei && v(_.displacementMap.channel), emissiveMapUv: Tt && v(_.emissiveMap.channel), metalnessMapUv: Bt && v(_.metalnessMap.channel), roughnessMapUv: $t && v(_.roughnessMap.channel), anisotropyMapUv: ze && v(_.anisotropyMap.channel), clearcoatMapUv: T && v(_.clearcoatMap.channel), clearcoatNormalMapUv: x && v(_.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: V && v(_.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: ee && v(_.diffuseRoughnessMap.channel), iridescenceMapUv: J && v(_.iridescenceMap.channel), iridescenceThicknessMapUv: pe && v(_.iridescenceThicknessMap.channel), sheenColorMapUv: de && v(_.sheenColorMap.channel), sheenRoughnessMapUv: B && v(_.sheenRoughnessMap.channel), specularMapUv: Q && v(_.specularMap.channel), specularColorMapUv: Se && v(_.specularColorMap.channel), specularIntensityMapUv: Re && v(_.specularIntensityMap.channel), transmissionMapUv: C && v(_.transmissionMap.channel), thicknessMapUv: ie && v(_.thicknessMap.channel), alphaMapUv: se && v(_.alphaMap.channel), vertexTangents: !!W.attributes.tangent && (ct || Kt), vertexNormals: !!W.attributes.normal, vertexColors: _.vertexColors, vertexAlphas: _.vertexColors === !0 && !!W.attributes.color && W.attributes.color.itemSize === 4, pointsUvs: G.isPoints === !0 && !!W.attributes.uv && (Ge || se), fog: !!I, useFog: _.fog === !0, fogExp2: !!I && I.isFogExp2, flatShading: _.wireframe === !1 && (_.flatShading === !0 || W.attributes.normal === void 0 && ct === !1 && (_.isMeshLambertMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isMeshPhysicalMaterial)), sizeAttenuation: _.sizeAttenuation === !0, logarithmicDepthBuffer: u, reversedDepthBuffer: ve, skinning: G.isSkinnedMesh === !0, hasPositionAttribute: W.attributes.position !== void 0, morphTargets: W.morphAttributes.position !== void 0, morphNormals: W.morphAttributes.normal !== void 0, morphColors: W.morphAttributes.color !== void 0, morphTargetsCount: he, morphTextureStride: xe, numSunLights: w.sun.length, numDirLights: w.directional.length, numPointLights: w.point.length, numSpotLights: w.spot.length, numSpotLightMaps: w.spotLightMap.length, numRectAreaLights: w.rectArea.length, numHemiLights: w.hemi.length, numSunLightShadows: w.sunShadowMap.length, numDirLightShadows: w.directionalShadowMap.length, numPointLightShadows: w.pointShadowMap.length, numSpotLightShadows: w.spotShadowMap.length, numSpotLightShadowsWithMaps: w.numSpotLightShadowsWithMaps, numLightProbeGrids: q.filter((_e) => _e.texture !== null).length, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection, dithering: _.dithering, shadowMapEnabled: i.shadowMap.enabled && k.length > 0, shadowMapType: i.shadowMap.type, toneMapping: Ee, decodeVideoTexture: Ge && _.map.isVideoTexture === !0 && Qe.getTransfer(_.map.colorSpace) === ot, decodeVideoTextureEmissive: Tt && _.emissiveMap.isVideoTexture === !0 && Qe.getTransfer(_.emissiveMap.colorSpace) === ot, premultipliedAlpha: _.premultipliedAlpha, doubleSided: _.side === Ji, flipSided: _.side === ri, useDepthPacking: _.depthPacking >= 0, depthPacking: _.depthPacking || 0, index0AttributeName: _.index0AttributeName, extensionClipCullDistance: ne && _.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (ne && _.extensions.multiDraw === !0 || rt) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: _.customProgramCacheKey() };
    return Ne.vertexUv1s = c.has(1), Ne.vertexUv2s = c.has(2), Ne.vertexUv3s = c.has(3), c.clear(), Ne;
  }
  function g(_) {
    const w = [];
    if (_.shaderID ? w.push(_.shaderID) : (w.push(_.customVertexShaderID), w.push(_.customFragmentShaderID)), _.defines !== void 0) for (const k in _.defines) w.push(k), w.push(_.defines[k]);
    return _.isRawShaderMaterial === !1 && (d(w, _), p(w, _)), w.push(_.customProgramCacheKey), w.join();
  }
  function d(_, w) {
    _.push(w.precision), _.push(w.outputColorSpace), _.push(w.envMapMode), _.push(w.envMapPMREM), _.push(w.envMapMaxLod), _.push(w.envMapSize), _.push(w.mapUv), _.push(w.alphaMapUv), _.push(w.lightMapUv), _.push(w.aoMapUv), _.push(w.bumpMapUv), _.push(w.normalMapUv), _.push(w.displacementMapUv), _.push(w.emissiveMapUv), _.push(w.metalnessMapUv), _.push(w.roughnessMapUv), _.push(w.anisotropyMapUv), _.push(w.clearcoatMapUv), _.push(w.clearcoatNormalMapUv), _.push(w.clearcoatRoughnessMapUv), _.push(w.diffuseRoughnessMapUv), _.push(w.iridescenceMapUv), _.push(w.iridescenceThicknessMapUv), _.push(w.sheenColorMapUv), _.push(w.sheenRoughnessMapUv), _.push(w.specularMapUv), _.push(w.specularColorMapUv), _.push(w.specularIntensityMapUv), _.push(w.transmissionMapUv), _.push(w.thicknessMapUv), _.push(w.combine), _.push(w.fogExp2), _.push(w.sizeAttenuation), _.push(w.morphTargetsCount), _.push(w.numSunLights), _.push(w.numDirLights), _.push(w.numPointLights), _.push(w.numSpotLights), _.push(w.numSpotLightMaps), _.push(w.numHemiLights), _.push(w.numRectAreaLights), _.push(w.numSunLightShadows), _.push(w.numDirLightShadows), _.push(w.numPointLightShadows), _.push(w.numSpotLightShadows), _.push(w.numSpotLightShadowsWithMaps), _.push(w.numLightProbeGrids), _.push(w.shadowMapType), _.push(w.toneMapping), _.push(w.numClippingPlanes), _.push(w.numClipIntersection), _.push(w.depthPacking);
  }
  function p(_, w) {
    s.disableAll(), w.instancing && s.enable(0), w.instancingColor && s.enable(1), w.instancingMorph && s.enable(2), w.matcap && s.enable(3), w.envMap && s.enable(4), w.normalMapObjectSpace && s.enable(5), w.normalMapTangentSpace && s.enable(6), w.clearcoat && s.enable(7), w.iridescence && s.enable(8), w.alphaTest && s.enable(9), w.vertexColors && s.enable(10), w.vertexAlphas && s.enable(11), w.vertexUv1s && s.enable(12), w.vertexUv2s && s.enable(13), w.vertexUv3s && s.enable(14), w.vertexTangents && s.enable(15), w.anisotropy && s.enable(16), w.alphaHash && s.enable(17), w.batching && s.enable(18), w.dispersion && s.enable(19), w.retroreflection && s.enable(24), w.diffuseRoughness && s.enable(25), w.batchingColor && s.enable(20), w.gradientMap && s.enable(21), w.packedNormalMap && s.enable(22), w.vertexNormals && s.enable(23), _.push(s.mask), s.disableAll(), w.fog && s.enable(0), w.useFog && s.enable(1), w.flatShading && s.enable(2), w.logarithmicDepthBuffer && s.enable(3), w.reversedDepthBuffer && s.enable(4), w.skinning && s.enable(5), w.morphTargets && s.enable(6), w.morphNormals && s.enable(7), w.morphColors && s.enable(8), w.premultipliedAlpha && s.enable(9), w.shadowMapEnabled && s.enable(10), w.doubleSided && s.enable(11), w.flipSided && s.enable(12), w.useDepthPacking && s.enable(13), w.dithering && s.enable(14), w.transmission && s.enable(15), w.sheen && s.enable(16), w.opaque && s.enable(17), w.pointsUvs && s.enable(18), w.decodeVideoTexture && s.enable(19), w.decodeVideoTextureEmissive && s.enable(20), w.alphaToCoverage && s.enable(21), w.numLightProbeGrids > 0 && s.enable(22), w.hasPositionAttribute && s.enable(23), _.push(s.mask);
  }
  function y(_) {
    const w = f[_.type];
    let k;
    if (w) {
      const L = Oi[w];
      k = Dd.clone(L.uniforms);
    } else k = _.uniforms;
    return k;
  }
  function R(_, w) {
    let k = h.get(w);
    return k !== void 0 ? ++k.usedTimes : (k = new ex(i, w, _, n), l.push(k), h.set(w, k)), k;
  }
  function M(_) {
    if (--_.usedTimes === 0) {
      const w = l.indexOf(_);
      l[w] = l[l.length - 1], l.pop(), h.delete(_.cacheKey), _.destroy();
    }
  }
  function E(_) {
    o.remove(_);
  }
  function b() {
    o.dispose();
  }
  return { getParameters: m, getProgramCacheKey: g, getUniforms: y, acquireProgram: R, releaseProgram: M, releaseShaderCache: E, programs: l, dispose: b };
}
function sx() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(s) {
    return i.has(s);
  }
  function t(s) {
    let o = i.get(s);
    return o === void 0 && (o = {}, i.set(s, o)), o;
  }
  function r(s) {
    i.delete(s);
  }
  function n(s, o, c) {
    i.get(s)[o] = c;
  }
  function a() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: r, update: n, dispose: a };
}
function ox(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.materialVariant !== e.materialVariant ? i.materialVariant - e.materialVariant : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function Qh(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function eu() {
  const i = [];
  let e = 0;
  const t = [], r = [], n = [];
  function a() {
    e = 0, t.length = 0, r.length = 0, n.length = 0;
  }
  function s(f) {
    let v = 0;
    return f.isInstancedMesh && (v += 2), f.isSkinnedMesh && (v += 1), v;
  }
  function o(f, v, m, g, d, p) {
    let y = i[e];
    return y === void 0 ? (y = { id: f.id, object: f, geometry: v, material: m, materialVariant: s(f), groupOrder: g, renderOrder: f.renderOrder, z: d, group: p }, i[e] = y) : (y.id = f.id, y.object = f, y.geometry = v, y.material = m, y.materialVariant = s(f), y.groupOrder = g, y.renderOrder = f.renderOrder, y.z = d, y.group = p), e++, y;
  }
  function c(f, v, m, g, d, p, y) {
    y.reversedDepth === !0 && (d = -d);
    const R = o(f, v, m, g, d, p);
    m.transmission > 0 ? r.push(R) : m.transparent === !0 ? n.push(R) : t.push(R);
  }
  function l(f, v, m, g, d, p) {
    const y = o(f, v, m, g, d, p);
    m.transmission > 0 ? r.unshift(y) : m.transparent === !0 ? n.unshift(y) : t.unshift(y);
  }
  function h(f, v) {
    t.length > 1 && t.sort(f || ox), r.length > 1 && r.sort(v || Qh), n.length > 1 && n.sort(v || Qh);
  }
  function u() {
    for (let f = e, v = i.length; f < v; f++) {
      const m = i[f];
      if (m.id === null) break;
      m.id = null, m.object = null, m.geometry = null, m.material = null, m.group = null;
    }
  }
  return { opaque: t, transmissive: r, transparent: n, init: a, push: c, unshift: l, finish: u, sort: h };
}
function lx() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(r, n) {
    const a = i.get(r);
    let s;
    return a === void 0 ? (s = new eu(), i.set(r, [s])) : n >= a.length ? (s = new eu(), a.push(s)) : s = a[n], s;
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
        t = { direction: new $(), color: new Ze() };
        break;
      case "SpotLight":
        t = { position: new $(), direction: new $(), color: new Ze(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new $(), color: new Ze(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new $(), skyColor: new Ze(), groundColor: new Ze() };
        break;
      case "RectAreaLight":
        t = { color: new Ze(), position: new $(), halfWidth: new $(), halfHeight: new $() };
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
  const e = new cx(), t = hx(), r = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1 }, ambient: [0, 0, 0], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0 }, n = new $(), a = new wt(), s = new wt();
  function o(l) {
    let h = 0, u = 0, f = 0, v = 0, m = 0, g = 0, d = 0, p = 0, y = 0, R = 0, M = 0, E = 0, b = 0, _ = 0, w = 0, k = 0;
    l.sort(dx);
    for (let G = 0, q = l.length; G < q; G++) {
      const I = l[G], W = I.color, A = I.intensity, z = I.distance;
      let H = null;
      if (I.shadow && I.shadow.map && (I.shadow.map.texture.format === Yr ? H = I.shadow.map.texture : H = I.shadow.map.depthTexture || I.shadow.map.texture), I.isAmbientLight) h += W.r * A, u += W.g * A, f += W.b * A;
      else if (I.isSunLight) {
        const D = e.get(I);
        if (D.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          const N = I.shadow, K = t.get(I);
          K.shadowIntensity = N.intensity, K.shadowBias = N.bias, K.shadowNormalBias = N.normalBias, K.shadowRadius = N.radius, K.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()), r.sunShadow[m] = K, r.sunShadowMap[m] = H;
          const he = N.getViewportCount();
          for (let xe = 0; xe < he; xe++) r.sunShadowMatrix[g + xe] = N.getMatrix(xe), r.sunShadowCascade[g + xe] = N._cascadeData[xe];
          g += he, m++;
        }
        r.sun[v] = D, v++;
      } else if (I.isDirectionalLight) {
        const D = e.get(I);
        if (D.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          const N = I.shadow, K = t.get(I);
          K.shadowIntensity = N.intensity, K.shadowBias = N.bias, K.shadowNormalBias = N.normalBias, K.shadowRadius = N.radius, K.shadowMapSize = N.mapSize, r.directionalShadow[d] = K, r.directionalShadowMap[d] = H, r.directionalShadowMatrix[d] = I.shadow.matrix, E++;
        }
        r.directional[d] = D, d++;
      } else if (I.isSpotLight) {
        const D = e.get(I);
        D.position.setFromMatrixPosition(I.matrixWorld), D.color.copy(W).multiplyScalar(A), D.distance = z, D.coneCos = Math.cos(I.angle), D.penumbraCos = Math.cos(I.angle * (1 - I.penumbra)), D.decay = I.decay, r.spot[y] = D;
        const N = I.shadow;
        if (I.map && (r.spotLightMap[w] = I.map, w++, N.updateMatrices(I), I.castShadow && k++), r.spotLightMatrix[y] = N.matrix, I.castShadow) {
          const K = t.get(I);
          K.shadowIntensity = N.intensity, K.shadowBias = N.bias, K.shadowNormalBias = N.normalBias, K.shadowRadius = N.radius, K.shadowMapSize = N.mapSize, r.spotShadow[y] = K, r.spotShadowMap[y] = H, _++;
        }
        y++;
      } else if (I.isRectAreaLight) {
        const D = e.get(I);
        D.color.copy(W).multiplyScalar(A), D.halfWidth.set(I.width * 0.5, 0, 0), D.halfHeight.set(0, I.height * 0.5, 0), r.rectArea[R] = D, R++;
      } else if (I.isPointLight) {
        const D = e.get(I);
        if (D.color.copy(I.color).multiplyScalar(I.intensity), D.distance = I.distance, D.decay = I.decay, I.castShadow) {
          const N = I.shadow, K = t.get(I);
          K.shadowIntensity = N.intensity, K.shadowBias = N.bias, K.shadowNormalBias = N.normalBias, K.shadowRadius = N.radius, K.shadowMapSize = N.mapSize, K.shadowCameraNear = N.camera.near, K.shadowCameraFar = N.camera.far, r.pointShadow[p] = K, r.pointShadowMap[p] = H, r.pointShadowMatrix[p] = I.shadow.matrix, b++;
        }
        r.point[p] = D, p++;
      } else if (I.isHemisphereLight) {
        const D = e.get(I);
        D.skyColor.copy(I.color).multiplyScalar(A), D.groundColor.copy(I.groundColor).multiplyScalar(A), r.hemi[M] = D, M++;
      }
    }
    R > 0 && (i.has("OES_texture_float_linear") === !0 ? (r.rectAreaLTC1 = be.LTC_FLOAT_1, r.rectAreaLTC2 = be.LTC_FLOAT_2) : (r.rectAreaLTC1 = be.LTC_HALF_1, r.rectAreaLTC2 = be.LTC_HALF_2)), r.ambient[0] = h, r.ambient[1] = u, r.ambient[2] = f;
    const L = r.hash;
    (L.sunLength !== v || L.directionalLength !== d || L.pointLength !== p || L.spotLength !== y || L.rectAreaLength !== R || L.hemiLength !== M || L.numSunShadows !== m || L.numDirectionalShadows !== E || L.numPointShadows !== b || L.numSpotShadows !== _ || L.numSpotMaps !== w) && (r.sun.length = v, r.directional.length = d, r.spot.length = y, r.rectArea.length = R, r.point.length = p, r.hemi.length = M, r.sunShadow.length = m, r.sunShadowMap.length = m, r.sunShadowMatrix.length = g, r.sunShadowCascade.length = g, r.directionalShadow.length = E, r.directionalShadowMap.length = E, r.directionalShadowMatrix.length = E, r.pointShadow.length = b, r.pointShadowMap.length = b, r.pointShadowMatrix.length = b, r.spotShadow.length = _, r.spotShadowMap.length = _, r.spotLightMatrix.length = _ + w - k, r.spotLightMap.length = w, r.numSpotLightShadowsWithMaps = k, L.sunLength = v, L.directionalLength = d, L.pointLength = p, L.spotLength = y, L.rectAreaLength = R, L.hemiLength = M, L.numSunShadows = m, L.numDirectionalShadows = E, L.numPointShadows = b, L.numSpotShadows = _, L.numSpotMaps = w, r.version = ux++);
  }
  function c(l, h) {
    let u = 0, f = 0, v = 0, m = 0, g = 0, d = 0;
    const p = h.matrixWorldInverse;
    for (let y = 0, R = l.length; y < R; y++) {
      const M = l[y];
      if (M.isSunLight) {
        const E = r.sun[u];
        E.direction.setFromMatrixPosition(M.matrixWorld), E.direction.transformDirection(p), u++;
      } else if (M.isDirectionalLight) {
        const E = r.directional[f];
        E.direction.setFromMatrixPosition(M.matrixWorld), n.setFromMatrixPosition(M.target.matrixWorld), E.direction.sub(n), E.direction.transformDirection(p), f++;
      } else if (M.isSpotLight) {
        const E = r.spot[m];
        E.position.setFromMatrixPosition(M.matrixWorld), E.position.applyMatrix4(p), E.direction.setFromMatrixPosition(M.matrixWorld), n.setFromMatrixPosition(M.target.matrixWorld), E.direction.sub(n), E.direction.transformDirection(p), m++;
      } else if (M.isRectAreaLight) {
        const E = r.rectArea[g];
        E.position.setFromMatrixPosition(M.matrixWorld), E.position.applyMatrix4(p), s.identity(), a.copy(M.matrixWorld), a.premultiply(p), s.extractRotation(a), E.halfWidth.set(M.width * 0.5, 0, 0), E.halfHeight.set(0, M.height * 0.5, 0), E.halfWidth.applyMatrix4(s), E.halfHeight.applyMatrix4(s), g++;
      } else if (M.isPointLight) {
        const E = r.point[v];
        E.position.setFromMatrixPosition(M.matrixWorld), E.position.applyMatrix4(p), v++;
      } else if (M.isHemisphereLight) {
        const E = r.hemi[d];
        E.direction.setFromMatrixPosition(M.matrixWorld), E.direction.transformDirection(p), d++;
      }
    }
  }
  return { setup: o, setupView: c, state: r };
}
function tu(i) {
  const e = new px(i), t = [], r = [], n = [];
  function a(u) {
    h.camera = u, t.length = 0, r.length = 0, n.length = 0;
  }
  function s(u) {
    u.isLightProbeGrid ? n.push(u) : t.push(u);
  }
  function o(u) {
    r.push(u);
  }
  function c() {
    e.setup(t), n.sort((u, f) => u.priority - f.priority || u.id - f.id);
  }
  function l(u) {
    e.setupView(t, u);
  }
  const h = { lightsArray: t, shadowsArray: r, lightProbeGridArray: n, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: a, state: h, setupLights: c, setupLightsView: l, pushLight: s, pushShadow: o };
}
function fx(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(n, a = 0) {
    const s = e.get(n);
    let o;
    return s === void 0 ? (o = new tu(i), e.set(n, [o])) : a >= s.length ? (o = new tu(i), s.push(o)) : o = s[a], o;
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: r };
}
class mx extends ro {
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Yf, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class gx extends ro {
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
`, xx = [new $(1, 0, 0), new $(-1, 0, 0), new $(0, 1, 0), new $(0, -1, 0), new $(0, 0, 1), new $(0, 0, -1)], Sx = [new $(0, -1, 0), new $(0, -1, 0), new $(0, 0, 1), new $(0, 0, -1), new $(0, -1, 0), new $(0, -1, 0)], iu = new wt(), da = new $(), qo = new $();
function Mx(i, e, t) {
  let r = new Oa();
  const n = new Ke(), a = new Ke(), s = new xt(), o = new mx(), c = new gx(), l = {}, h = t.maxTextureSize, u = { [Xr]: ri, [ri]: Xr, [Ji]: Ji }, f = new Rr({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Ke() }, radius: { value: 4 } }, vertexShader: vx, fragmentShader: _x }), v = f.clone();
  v.defines.HORIZONTAL_PASS = 1;
  const m = new Cr();
  m.setAttribute("position", new jr(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const g = new ar(m, f), d = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = On;
  let p = this.type;
  this.render = function(b, _, w) {
    if (d.enabled === !1 || d.autoUpdate === !1 && d.needsUpdate === !1 || b.length === 0) return;
    this.type === xl && (He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = On);
    const k = i.getRenderTarget(), L = i.getActiveCubeFace(), G = i.getActiveMipmapLevel(), q = i.state;
    q.setBlending(Fn), q.buffers.depth.getReversed() === !0 ? q.buffers.color.setClear(0, 0, 0, 0) : q.buffers.color.setClear(1, 1, 1, 1), q.buffers.depth.setTest(!0), q.setScissorTest(!1);
    const I = p !== this.type;
    I && _.traverse(function(W) {
      W.material && (Array.isArray(W.material) ? W.material.forEach((A) => A.needsUpdate = !0) : W.material.needsUpdate = !0);
    });
    for (let W = 0, A = b.length; W < A; W++) {
      const z = b[W], H = z.shadow;
      if (H === void 0) {
        He("WebGLShadowMap:", z, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === !1 && H.needsUpdate === !1) continue;
      n.copy(H.mapSize);
      const D = H.getFrameExtents();
      n.multiply(D), a.copy(H.mapSize), (n.x > h || n.y > h) && (n.x > h && (a.x = Math.floor(h / D.x), n.x = a.x * D.x, H.mapSize.x = a.x), n.y > h && (a.y = Math.floor(h / D.y), n.y = a.y * D.y, H.mapSize.y = a.y));
      const N = i.state.buffers.depth.getReversed();
      if (H.camera._reversedDepth = N, H.map === null || I === !0) {
        if (H.map !== null && (H.map.depthTexture !== null && (H.map.depthTexture.dispose(), H.map.depthTexture = null), H.map.dispose()), this.type === ya) {
          if (z.isPointLight) {
            He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          H.map = new _i(n.x, n.y, { format: Yr, type: Bi, minFilter: ii, magFilter: ii, generateMipmaps: !1 }), H.map.texture.name = z.name + ".shadowMap", H.map.depthTexture = new jn(n.x, n.y, Ei), H.map.depthTexture.name = z.name + ".shadowMapDepth", H.map.depthTexture.format = nr, H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = bt, H.map.depthTexture.magFilter = bt;
        } else z.isPointLight ? (H.map = new Nc(n.x), H.map.depthTexture = new kd(n.x, zi)) : (H.map = new _i(n.x, n.y), H.map.depthTexture = new jn(n.x, n.y, zi)), H.map.depthTexture.name = z.name + ".shadowMap", H.map.depthTexture.format = nr, this.type === On ? (H.map.depthTexture.compareFunction = N ? vd : gd, H.map.depthTexture.minFilter = ii, H.map.depthTexture.magFilter = ii) : (H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = bt, H.map.depthTexture.magFilter = bt);
        H.camera.updateProjectionMatrix();
      }
      H.map.isWebGLCubeRenderTarget !== !0 && (H.map.width !== n.x || H.map.height !== n.y) && H.map.setSize(n.x, n.y);
      const K = H.map.isWebGLCubeRenderTarget ? 6 : H.getViewportCount();
      z.isPointLight !== !0 && H.updateMatrices(z, w);
      const he = (H.camera.layers.mask & 4294967294) !== 0 ? H.camera.layers : w.layers;
      for (let xe = 0; xe < K; xe++) {
        const ke = H.getCamera(xe);
        if (z.isPointLight) {
          const Z = H.camera, ue = H.matrix, Ae = z.distance || Z.far;
          Ae !== Z.far && (Z.far = Ae, Z.updateProjectionMatrix()), da.setFromMatrixPosition(z.matrixWorld), Z.position.copy(da), qo.copy(Z.position), qo.add(xx[xe]), Z.up.copy(Sx[xe]), Z.lookAt(qo), Z.updateMatrixWorld(), ue.makeTranslation(-da.x, -da.y, -da.z), iu.multiplyMatrices(Z.projectionMatrix, Z.matrixWorldInverse), H._frustum.setFromProjectionMatrix(iu, Z.coordinateSystem, Z.reversedDepth);
        }
        if (H.map.isWebGLCubeRenderTarget) i.setRenderTarget(H.map, xe), i.clear();
        else {
          xe === 0 && (i.setRenderTarget(H.map), i.clear());
          const Z = H.getViewport(xe);
          s.set(a.x * Z.x, a.y * Z.y, a.x * Z.z, a.y * Z.w), q.viewport(s);
        }
        r = H.getFrustum(xe), M(_, w, ke, z, he, this.type);
      }
      H.isPointLightShadow !== !0 && this.type === ya && y(H, w), H.needsUpdate = !1;
    }
    p = this.type, d.needsUpdate = !1, i.setRenderTarget(k, L, G);
  };
  function y(b, _) {
    const w = e.update(g);
    f.defines.VSM_SAMPLES !== b.blurSamples && (f.defines.VSM_SAMPLES = b.blurSamples, v.defines.VSM_SAMPLES = b.blurSamples, f.needsUpdate = !0, v.needsUpdate = !0), b.mapPass === null ? b.mapPass = new _i(n.x, n.y, { format: Yr, type: Bi }) : (b.mapPass.width !== b.map.width || b.mapPass.height !== b.map.height) && b.mapPass.setSize(b.map.width, b.map.height), f.uniforms.shadow_pass.value = b.map.depthTexture, f.uniforms.resolution.value.set(b.map.width, b.map.height), f.uniforms.radius.value = b.radius, i.setRenderTarget(b.mapPass), i.clear(), i.renderBufferDirect(_, null, w, f, g, null), v.uniforms.shadow_pass.value = b.mapPass.texture, v.uniforms.resolution.value.set(b.map.width, b.map.height), v.uniforms.radius.value = b.radius, i.setRenderTarget(b.map), i.clear(), i.renderBufferDirect(_, null, w, v, g, null);
  }
  function R(b, _, w, k) {
    let L = null;
    const G = w.isPointLight === !0 ? b.customDistanceMaterial : b.customDepthMaterial;
    if (G !== void 0) L = G;
    else if (L = w.isPointLight === !0 ? c : o, i.localClippingEnabled && _.clipShadows === !0 && Array.isArray(_.clippingPlanes) && _.clippingPlanes.length !== 0 || _.displacementMap && _.displacementScale !== 0 || _.alphaMap && _.alphaTest > 0 || _.map && _.alphaTest > 0 || _.alphaToCoverage === !0) {
      const q = L.uuid, I = _.uuid;
      let W = l[q];
      W === void 0 && (W = {}, l[q] = W);
      let A = W[I];
      A === void 0 && (A = L.clone(), W[I] = A, _.addEventListener("dispose", E)), L = A;
    }
    if (L.visible = _.visible, L.wireframe = _.wireframe, k === ya ? L.side = _.shadowSide !== null ? _.shadowSide : _.side : L.side = _.shadowSide !== null ? _.shadowSide : u[_.side], L.alphaMap = _.alphaMap, L.alphaTest = _.alphaToCoverage === !0 ? 0.5 : _.alphaTest, L.map = _.map, L.clipShadows = _.clipShadows, L.clippingPlanes = _.clippingPlanes, L.clipIntersection = _.clipIntersection, L.displacementMap = _.displacementMap, L.displacementScale = _.displacementScale, L.displacementBias = _.displacementBias, L.wireframeLinewidth = _.wireframeLinewidth, L.linewidth = _.linewidth, w.isPointLight === !0 && L.isMeshDistanceMaterial === !0) {
      const q = i.properties.get(L);
      q.light = w;
    }
    return L;
  }
  function M(b, _, w, k, L, G) {
    if (b.visible === !1) return;
    if (b.layers.test(L) && (b.isMesh || b.isLine || b.isPoints) && (b.castShadow || b.receiveShadow && G === ya) && (!b.frustumCulled || b.intersectsFrustum(r))) {
      b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse, b.matrixWorld);
      const I = e.update(b), W = b.material;
      if (Array.isArray(W)) {
        const A = I.groups;
        for (let z = 0, H = A.length; z < H; z++) {
          const D = A[z], N = W[D.materialIndex];
          if (N && N.visible) {
            const K = R(b, N, k, G);
            b.onBeforeShadow(i, b, _, w, I, K, D), i.renderBufferDirect(w, null, I, K, b, D), b.onAfterShadow(i, b, _, w, I, K, D);
          }
        }
      } else if (W.visible) {
        const A = R(b, W, k, G);
        b.onBeforeShadow(i, b, _, w, I, A, null), i.renderBufferDirect(w, null, I, A, b, null), b.onAfterShadow(i, b, _, w, I, A, null);
      }
    }
    const q = b.children;
    for (let I = 0, W = q.length; I < W; I++) M(q[I], _, w, k, L, G);
  }
  function E(b) {
    b.target.removeEventListener("dispose", E);
    for (const _ in l) {
      const w = l[_], k = b.target.uuid;
      k in w && (w[k].dispose(), delete w[k]);
    }
  }
}
function yx(i, e) {
  function t() {
    let C = !1;
    const ie = new xt();
    let te = null;
    const se = new xt(0, 0, 0, 0);
    return { setMask: function(Me) {
      te !== Me && !C && (i.colorMask(Me, Me, Me, Me), te = Me);
    }, setLocked: function(Me) {
      C = Me;
    }, setClear: function(Me, fe, ne, Ee, Xe) {
      Xe === !0 && (Me *= Ee, fe *= Ee, ne *= Ee), ie.set(Me, fe, ne, Ee), se.equals(ie) === !1 && (i.clearColor(Me, fe, ne, Ee), se.copy(ie));
    }, reset: function() {
      C = !1, te = null, se.set(-1, 0, 0, 0);
    } };
  }
  function r() {
    let C = !1, ie = !1, te = null, se = null, Me = null;
    return { setReversed: function(fe) {
      if (ie !== fe) {
        const ne = e.get("EXT_clip_control");
        fe ? ne.clipControlEXT(ne.LOWER_LEFT_EXT, ne.ZERO_TO_ONE_EXT) : ne.clipControlEXT(ne.LOWER_LEFT_EXT, ne.NEGATIVE_ONE_TO_ONE_EXT), ie = fe;
        const Ee = Me;
        Me = null, this.setClear(Ee);
      }
    }, getReversed: function() {
      return ie;
    }, setTest: function(fe) {
      fe ? ve(i.DEPTH_TEST) : Ce(i.DEPTH_TEST);
    }, setMask: function(fe) {
      te !== fe && !C && (i.depthMask(fe), te = fe);
    }, setFunc: function(fe) {
      if (ie && (fe = sm[fe]), se !== fe) {
        switch (fe) {
          case Sl:
            i.depthFunc(i.NEVER);
            break;
          case Ml:
            i.depthFunc(i.ALWAYS);
            break;
          case yl:
            i.depthFunc(i.LESS);
            break;
          case Da:
            i.depthFunc(i.LEQUAL);
            break;
          case bl:
            i.depthFunc(i.EQUAL);
            break;
          case wl:
            i.depthFunc(i.GEQUAL);
            break;
          case El:
            i.depthFunc(i.GREATER);
            break;
          case Tl:
            i.depthFunc(i.NOTEQUAL);
            break;
          default:
            i.depthFunc(i.LEQUAL);
        }
        se = fe;
      }
    }, setLocked: function(fe) {
      C = fe;
    }, setClear: function(fe) {
      Me !== fe && (Me = fe, ie && (fe = 1 - fe), i.clearDepth(fe));
    }, reset: function() {
      C = !1, te = null, se = null, Me = null, ie = !1;
    } };
  }
  function n() {
    let C = !1, ie = null, te = null, se = null, Me = null, fe = null, ne = null, Ee = null, Xe = null;
    return { setTest: function(Ne) {
      C || (Ne ? ve(i.STENCIL_TEST) : Ce(i.STENCIL_TEST));
    }, setMask: function(Ne) {
      ie !== Ne && !C && (i.stencilMask(Ne), ie = Ne);
    }, setFunc: function(Ne, _e, Ye) {
      (te !== Ne || se !== _e || Me !== Ye) && (i.stencilFunc(Ne, _e, Ye), te = Ne, se = _e, Me = Ye);
    }, setOp: function(Ne, _e, Ye) {
      (fe !== Ne || ne !== _e || Ee !== Ye) && (i.stencilOp(Ne, _e, Ye), fe = Ne, ne = _e, Ee = Ye);
    }, setLocked: function(Ne) {
      C = Ne;
    }, setClear: function(Ne) {
      Xe !== Ne && (i.clearStencil(Ne), Xe = Ne);
    }, reset: function() {
      C = !1, ie = null, te = null, se = null, Me = null, fe = null, ne = null, Ee = null, Xe = null;
    } };
  }
  const a = new t(), s = new r(), o = new n();
  let c = {};
  const l = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, f = {}, v = /* @__PURE__ */ new WeakMap(), m = [], g = null, d = !1, p = null, y = null, R = null, M = null, E = null, b = null, _ = null, w = new Ze(0, 0, 0), k = 0, L = !1, G = null, q = null, I = null, W = null, A = null;
  const z = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let H = !1, D = 0;
  const N = i.getParameter(i.VERSION);
  N.indexOf("WebGL") !== -1 ? (D = parseFloat(/^WebGL (\d)/.exec(N)[1]), H = D >= 1) : N.indexOf("OpenGL ES") !== -1 && (D = parseFloat(/^OpenGL ES (\d)/.exec(N)[1]), H = D >= 2);
  let K = null, he = {};
  const xe = i.getParameter(i.SCISSOR_BOX), ke = i.getParameter(i.VIEWPORT), Z = new xt().fromArray(xe), ue = new xt().fromArray(ke);
  function Ae(C, ie, te, se) {
    const Me = new Uint8Array(4), fe = i.createTexture();
    i.bindTexture(C, fe), i.texParameteri(C, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(C, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let ne = 0; ne < te; ne++) C === i.TEXTURE_3D || C === i.TEXTURE_2D_ARRAY ? i.texImage3D(ie, 0, i.RGBA, 1, 1, se, 0, i.RGBA, i.UNSIGNED_BYTE, Me) : i.texImage2D(ie + ne, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, Me);
    return fe;
  }
  const Ie = {};
  Ie[i.TEXTURE_2D] = Ae(i.TEXTURE_2D, i.TEXTURE_2D, 1), Ie[i.TEXTURE_CUBE_MAP] = Ae(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Ie[i.TEXTURE_2D_ARRAY] = Ae(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Ie[i.TEXTURE_3D] = Ae(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), a.setClear(0, 0, 0, 1), s.setClear(1), o.setClear(0), ve(i.DEPTH_TEST), s.setFunc(Da), ct(!1), ei(sh), ve(i.CULL_FACE), gt(Fn);
  function ve(C) {
    h[C] !== !0 && (i.enable(C), h[C] = !0);
  }
  function Ce(C) {
    h[C] !== !1 && (i.disable(C), h[C] = !1);
  }
  function rt(C, ie) {
    return C === i.FRAMEBUFFER ? f[i.DRAW_FRAMEBUFFER] === ie && f[i.READ_FRAMEBUFFER] === ie ? !1 : (i.bindFramebuffer(i.FRAMEBUFFER, ie), f[i.DRAW_FRAMEBUFFER] = ie, f[i.READ_FRAMEBUFFER] = ie, !0) : f[C] === ie ? !1 : (i.bindFramebuffer(C, ie), f[C] = ie, !0);
  }
  function Ge(C) {
    return C === i.FRAMEBUFFER && (C = i.DRAW_FRAMEBUFFER), f[C] || null;
  }
  function je(C, ie) {
    let te = m, se = !1;
    if (C) {
      te = v.get(ie), te === void 0 && (te = [], v.set(ie, te));
      const Me = C.textures;
      if (te.length !== Me.length || te[0] !== i.COLOR_ATTACHMENT0) {
        for (let fe = 0, ne = Me.length; fe < ne; fe++) te[fe] = i.COLOR_ATTACHMENT0 + fe;
        te.length = Me.length, se = !0;
      }
    } else te[0] !== i.BACK && (te[0] = i.BACK, se = !0);
    se && i.drawBuffers(te);
  }
  function Ct(C) {
    return g !== C ? (i.useProgram(C), g = C, !0) : !1;
  }
  const Et = { [Dn]: i.FUNC_ADD, [Af]: i.FUNC_SUBTRACT, [Cf]: i.FUNC_REVERSE_SUBTRACT };
  Et[Pf] = i.MIN, Et[Lf] = i.MAX;
  const zt = { [Df]: i.ZERO, [Nf]: i.ONE, [Uf]: i.SRC_COLOR, [Zu]: i.SRC_ALPHA, [kf]: i.SRC_ALPHA_SATURATE, [zf]: i.DST_COLOR, [Of]: i.DST_ALPHA, [If]: i.ONE_MINUS_SRC_COLOR, [Qu]: i.ONE_MINUS_SRC_ALPHA, [Bf]: i.ONE_MINUS_DST_COLOR, [Ff]: i.ONE_MINUS_DST_ALPHA, [Gf]: i.CONSTANT_COLOR, [Hf]: i.ONE_MINUS_CONSTANT_COLOR, [Wf]: i.CONSTANT_ALPHA, [Vf]: i.ONE_MINUS_CONSTANT_ALPHA };
  function gt(C, ie, te, se, Me, fe, ne, Ee, Xe, Ne) {
    if (C === Fn) {
      d === !0 && (Ce(i.BLEND), d = !1);
      return;
    }
    if (d === !1 && (ve(i.BLEND), d = !0), C !== Rf) {
      if (C !== p || Ne !== L) {
        if ((y !== Dn || E !== Dn) && (i.blendEquation(i.FUNC_ADD), y = Dn, E = Dn), Ne) switch (C) {
          case Ra:
            i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
            break;
          case oh:
            i.blendFunc(i.ONE, i.ONE);
            break;
          case lh:
            i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
            break;
          case ch:
            i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
            break;
          default:
            at("WebGLState: Invalid blending: ", C);
            break;
        }
        else switch (C) {
          case Ra:
            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
            break;
          case oh:
            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
            break;
          case lh:
            at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case ch:
            at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            at("WebGLState: Invalid blending: ", C);
            break;
        }
        R = null, M = null, b = null, _ = null, w.set(0, 0, 0), k = 0, p = C, L = Ne;
      }
      return;
    }
    Me = Me || ie, fe = fe || te, ne = ne || se, (ie !== y || Me !== E) && (i.blendEquationSeparate(Et[ie], Et[Me]), y = ie, E = Me), (te !== R || se !== M || fe !== b || ne !== _) && (i.blendFuncSeparate(zt[te], zt[se], zt[fe], zt[ne]), R = te, M = se, b = fe, _ = ne), (Ee.equals(w) === !1 || Xe !== k) && (i.blendColor(Ee.r, Ee.g, Ee.b, Xe), w.copy(Ee), k = Xe), p = C, L = !1;
  }
  function Yt(C, ie) {
    C.side === Ji ? Ce(i.CULL_FACE) : ve(i.CULL_FACE);
    let te = C.side === ri;
    ie && (te = !te), ct(te), C.blending === Ra && C.transparent === !1 ? gt(Fn) : gt(C.blending, C.blendEquation, C.blendSrc, C.blendDst, C.blendEquationAlpha, C.blendSrcAlpha, C.blendDstAlpha, C.blendColor, C.blendAlpha, C.premultipliedAlpha), s.setFunc(C.depthFunc), s.setTest(C.depthTest), s.setMask(C.depthWrite), a.setMask(C.colorWrite);
    const se = C.stencilWrite;
    o.setTest(se), se && (o.setMask(C.stencilWriteMask), o.setFunc(C.stencilFunc, C.stencilRef, C.stencilFuncMask), o.setOp(C.stencilFail, C.stencilZFail, C.stencilZPass)), Bt(C.polygonOffset, C.polygonOffsetFactor, C.polygonOffsetUnits), C.alphaToCoverage === !0 ? ve(i.SAMPLE_ALPHA_TO_COVERAGE) : Ce(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function ct(C) {
    G !== C && (C ? i.frontFace(i.CW) : i.frontFace(i.CCW), G = C);
  }
  function ei(C) {
    C !== wf ? (ve(i.CULL_FACE), C !== q && (C === sh ? i.cullFace(i.BACK) : C === Ef ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Ce(i.CULL_FACE), q = C;
  }
  function Tt(C) {
    C !== I && (H && i.lineWidth(C), I = C);
  }
  function Bt(C, ie, te) {
    C ? (ve(i.POLYGON_OFFSET_FILL), (W !== ie || A !== te) && (W = ie, A = te, s.getReversed() && (ie = -ie, te = -te), i.polygonOffset(ie, te))) : Ce(i.POLYGON_OFFSET_FILL);
  }
  function $t(C) {
    C ? ve(i.SCISSOR_TEST) : Ce(i.SCISSOR_TEST);
  }
  function Kt(C) {
    C === void 0 && (C = i.TEXTURE0 + z - 1), K !== C && (i.activeTexture(C), K = C);
  }
  function F(C, ie, te) {
    te === void 0 && (K === null ? te = i.TEXTURE0 + z - 1 : te = K);
    let se = he[te];
    se === void 0 && (se = { type: void 0, texture: void 0 }, he[te] = se), (se.type !== C || se.texture !== ie) && (K !== te && (i.activeTexture(te), K = te), i.bindTexture(C, ie || Ie[C]), se.type = C, se.texture = ie);
  }
  function Jt() {
    const C = he[K];
    C !== void 0 && C.type !== void 0 && (i.bindTexture(C.type, null), C.type = void 0, C.texture = void 0);
  }
  function ht() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function ut() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function ce() {
    try {
      i.texSubImage2D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function St() {
    try {
      i.texSubImage3D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function Oe() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function ze() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function T() {
    try {
      i.texStorage2D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function x() {
    try {
      i.texStorage3D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function V() {
    try {
      i.texImage2D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function ee() {
    try {
      i.texImage3D(...arguments);
    } catch (C) {
      at("WebGLState:", C);
    }
  }
  function J(C) {
    return u[C] !== void 0 ? u[C] : i.getParameter(C);
  }
  function pe(C, ie) {
    u[C] !== ie && (i.pixelStorei(C, ie), u[C] = ie);
  }
  function de(C) {
    Z.equals(C) === !1 && (i.scissor(C.x, C.y, C.z, C.w), Z.copy(C));
  }
  function B(C) {
    ue.equals(C) === !1 && (i.viewport(C.x, C.y, C.z, C.w), ue.copy(C));
  }
  function Q(C, ie) {
    let te = l.get(ie);
    te === void 0 && (te = /* @__PURE__ */ new WeakMap(), l.set(ie, te));
    let se = te.get(C);
    se === void 0 && (se = i.getUniformBlockIndex(ie, C.name), i.uniformBlockBinding(ie, se, se), te.set(C, se));
  }
  function Se(C, ie, te) {
    const se = l.get(ie).get(C);
    c[se] !== te && (i.bindBufferBase(i.UNIFORM_BUFFER, se, te), c[se] = te);
  }
  function Re() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), s.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), i.pixelStorei(i.PACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL), i.pixelStorei(i.PACK_ROW_LENGTH, 0), i.pixelStorei(i.PACK_SKIP_PIXELS, 0), i.pixelStorei(i.PACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_ROW_LENGTH, 0), i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0), i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0), i.pixelStorei(i.UNPACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0), h = {}, u = {}, K = null, he = {}, f = {}, c = {}, v = /* @__PURE__ */ new WeakMap(), m = [], g = null, d = !1, p = null, y = null, R = null, M = null, E = null, b = null, _ = null, w = new Ze(0, 0, 0), k = 0, L = !1, G = null, q = null, I = null, W = null, A = null, Z.set(0, 0, i.canvas.width, i.canvas.height), ue.set(0, 0, i.canvas.width, i.canvas.height), a.reset(), s.reset(), o.reset();
  }
  return { buffers: { color: a, depth: s, stencil: o }, enable: ve, disable: Ce, bindFramebuffer: rt, getBoundFramebuffer: Ge, drawBuffers: je, useProgram: Ct, setBlending: gt, setMaterial: Yt, setFlipSided: ct, setCullFace: ei, setLineWidth: Tt, setPolygonOffset: Bt, setScissorTest: $t, activeTexture: Kt, bindTexture: F, unbindTexture: Jt, compressedTexImage2D: ht, compressedTexImage3D: ut, texImage2D: V, texImage3D: ee, pixelStorei: pe, getParameter: J, updateUBOMapping: Q, uniformBlockBinding: Se, texStorage2D: T, texStorage3D: x, texSubImage2D: ce, texSubImage3D: St, compressedTexSubImage2D: Oe, compressedTexSubImage3D: ze, scissor: de, viewport: B, reset: Re };
}
function ru(i, e, t, r) {
  const n = bx(r);
  switch (t) {
    case pd:
      return i * e;
    case md:
      return i * e / n.components * n.byteLength;
    case bc:
      return i * e / n.components * n.byteLength;
    case Yr:
      return i * e * 2 / n.components * n.byteLength;
    case wc:
      return i * e * 2 / n.components * n.byteLength;
    case fd:
      return i * e * 3 / n.components * n.byteLength;
    case Fi:
      return i * e * 4 / n.components * n.byteLength;
    case Ec:
      return i * e * 4 / n.components * n.byteLength;
    case Ps:
    case Ls:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Ds:
    case Ns:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Pl:
    case Dl:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case Cl:
    case Ll:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    case Nl:
    case Ul:
    case Ol:
    case Fl:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Il:
    case Xs:
    case zl:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Bl:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case kl:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Gl:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Hl:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Wl:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Vl:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case jl:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Xl:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case ql:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Yl:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case $l:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Kl:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Jl:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Zl:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Ql:
    case ec:
    case tc:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    case ic:
    case rc:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case qs:
    case nc:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function bx(i) {
  switch (i) {
    case ui:
    case cd:
      return { byteLength: 1, components: 1 };
    case Na:
    case hd:
    case Bi:
      return { byteLength: 2, components: 1 };
    case Mc:
    case yc:
      return { byteLength: 2, components: 4 };
    case zi:
    case Sc:
    case Ei:
      return { byteLength: 4, components: 1 };
    case ud:
    case dd:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
}
function wx(i, e, t, r, n, a, s) {
  const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new Ke(), h = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new Set();
  let f;
  const v = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new Set(), g = new FinalizationRegistry((T) => m.delete(T));
  let d = !1;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function p(T, x) {
    return d ? new OffscreenCanvas(T, x) : Ia("canvas");
  }
  function y(T, x, V) {
    let ee = 1;
    const J = ze(T);
    if ((J.width > V || J.height > V) && (ee = V / Math.max(J.width, J.height)), ee < 1) if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {
      const pe = Math.floor(ee * J.width), de = Math.floor(ee * J.height);
      f === void 0 && (f = p(pe, de));
      const B = x ? p(pe, de) : f;
      return B.width = pe, B.height = de, B.getContext("2d").drawImage(T, 0, 0, pe, de), He("WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + pe + "x" + de + ")."), B;
    } else return "data" in T && He("WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), T;
    return T;
  }
  function R(T) {
    return T.type === Ei && (e.has("OES_texture_float_linear") === !1 || e.has("EXT_color_buffer_float") === !1) ? !1 : T.generateMipmaps;
  }
  function M(T) {
    i.generateMipmap(T);
  }
  function E(T) {
    return T.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? i.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function b(T, x, V, ee, J, pe = !1) {
    if (T !== null) {
      if (i[T] !== void 0) return i[T];
      He("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
    }
    let de;
    ee && (de = e.get("EXT_texture_norm16"), de || He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let B = x;
    if (x === i.RED && (V === i.FLOAT && (B = i.R32F), V === i.HALF_FLOAT && (B = i.R16F), V === i.UNSIGNED_BYTE && (B = i.R8), V === i.UNSIGNED_SHORT && de && (B = de.R16_EXT), V === i.SHORT && de && (B = de.R16_SNORM_EXT)), x === i.RED_INTEGER && (V === i.UNSIGNED_BYTE && (B = i.R8UI), V === i.UNSIGNED_SHORT && (B = i.R16UI), V === i.UNSIGNED_INT && (B = i.R32UI), V === i.BYTE && (B = i.R8I), V === i.SHORT && (B = i.R16I), V === i.INT && (B = i.R32I)), x === i.RG && (V === i.FLOAT && (B = i.RG32F), V === i.HALF_FLOAT && (B = i.RG16F), V === i.UNSIGNED_BYTE && (B = i.RG8), V === i.UNSIGNED_SHORT && de && (B = de.RG16_EXT), V === i.SHORT && de && (B = de.RG16_SNORM_EXT)), x === i.RG_INTEGER && (V === i.UNSIGNED_BYTE && (B = i.RG8UI), V === i.UNSIGNED_SHORT && (B = i.RG16UI), V === i.UNSIGNED_INT && (B = i.RG32UI), V === i.BYTE && (B = i.RG8I), V === i.SHORT && (B = i.RG16I), V === i.INT && (B = i.RG32I)), x === i.RGB_INTEGER && (V === i.UNSIGNED_BYTE && (B = i.RGB8UI), V === i.UNSIGNED_SHORT && (B = i.RGB16UI), V === i.UNSIGNED_INT && (B = i.RGB32UI), V === i.BYTE && (B = i.RGB8I), V === i.SHORT && (B = i.RGB16I), V === i.INT && (B = i.RGB32I)), x === i.RGBA_INTEGER && (V === i.UNSIGNED_BYTE && (B = i.RGBA8UI), V === i.UNSIGNED_SHORT && (B = i.RGBA16UI), V === i.UNSIGNED_INT && (B = i.RGBA32UI), V === i.BYTE && (B = i.RGBA8I), V === i.SHORT && (B = i.RGBA16I), V === i.INT && (B = i.RGBA32I)), x === i.RGB && (V === i.UNSIGNED_SHORT && de && (B = de.RGB16_EXT), V === i.SHORT && de && (B = de.RGB16_SNORM_EXT), V === i.UNSIGNED_INT_5_9_9_9_REV && (B = i.RGB9_E5), V === i.UNSIGNED_INT_10F_11F_11F_REV && (B = i.R11F_G11F_B10F)), x === i.RGBA) {
      const Q = pe ? $s : Qe.getTransfer(J);
      V === i.FLOAT && (B = i.RGBA32F), V === i.HALF_FLOAT && (B = i.RGBA16F), V === i.UNSIGNED_BYTE && (B = Q === ot ? i.SRGB8_ALPHA8 : i.RGBA8), V === i.UNSIGNED_SHORT && de && (B = de.RGBA16_EXT), V === i.SHORT && de && (B = de.RGBA16_SNORM_EXT), V === i.UNSIGNED_SHORT_4_4_4_4 && (B = i.RGBA4), V === i.UNSIGNED_SHORT_5_5_5_1 && (B = i.RGB5_A1);
    }
    return (B === i.R16F || B === i.R32F || B === i.RG16F || B === i.RG32F || B === i.RGBA16F || B === i.RGBA32F) && e.get("EXT_color_buffer_float"), B;
  }
  function _(T, x) {
    let V;
    return T ? x === null || x === zi || x === Hn ? V = i.DEPTH24_STENCIL8 : x === Ei ? V = i.DEPTH32F_STENCIL8 : x === Na && (V = i.DEPTH24_STENCIL8, He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === zi || x === Hn ? V = i.DEPTH_COMPONENT24 : x === Ei ? V = i.DEPTH_COMPONENT32F : x === Na && (V = i.DEPTH_COMPONENT16), V;
  }
  function w(T, x) {
    return R(T) === !0 || T.isFramebufferTexture && T.minFilter !== bt && T.minFilter !== ii ? Math.log2(Math.max(x.width, x.height)) + 1 : T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? x.mipmaps.length : 1;
  }
  function k(T) {
    const x = new WeakRef(T);
    r.get(T).__ref = x, m.add(x), g.register(T, x, x);
  }
  function L(T) {
    const x = r.get(T).__ref;
    x !== void 0 && (m.delete(x), g.unregister(x));
  }
  function G(T) {
    I(T.target);
  }
  function q(T) {
    W(T.target);
  }
  function I(T) {
    T.removeEventListener("dispose", G), L(T), z(T), T.isVideoTexture && h.delete(T), T.isHTMLTexture && u.delete(T);
  }
  function W(T) {
    T.removeEventListener("dispose", q), L(T), D(T);
  }
  function A() {
    for (const T of m) {
      const x = T.deref();
      x !== void 0 && (x.isRenderTarget === !0 ? W(x) : I(x));
    }
    m.clear(), u.clear();
  }
  function z(T) {
    const x = r.get(T);
    if (x.__webglInit === void 0) return;
    const V = T.source, ee = v.get(V);
    if (ee) {
      const J = ee[x.__cacheKey];
      J.usedTimes--, J.usedTimes === 0 && H(T), Object.keys(ee).length === 0 && v.delete(V);
    }
    r.remove(T);
  }
  function H(T) {
    const x = r.get(T);
    i.deleteTexture(x.__webglTexture);
    const V = T.source, ee = v.get(V);
    delete ee[x.__cacheKey], s.memory.textures--;
  }
  function D(T) {
    const x = r.get(T);
    x.__depthDisposeCallback && x.__depthDisposeCallback();
    const V = T.depthTexture;
    if (V && V.renderTarget === T && I(V), T.isWebGLCubeRenderTarget) for (let J = 0; J < 6; J++) {
      if (Array.isArray(x.__webglFramebuffer[J])) for (let pe = 0; pe < x.__webglFramebuffer[J].length; pe++) i.deleteFramebuffer(x.__webglFramebuffer[J][pe]);
      else i.deleteFramebuffer(x.__webglFramebuffer[J]);
      x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[J]);
    }
    else {
      if (Array.isArray(x.__webglFramebuffer)) for (let J = 0; J < x.__webglFramebuffer.length; J++) i.deleteFramebuffer(x.__webglFramebuffer[J]);
      else i.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && i.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer) for (let J = 0; J < x.__webglColorRenderbuffer.length; J++) x.__webglColorRenderbuffer[J] && i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);
      x.__webglDepthRenderbuffer && i.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    const ee = T.textures;
    for (let J = 0, pe = ee.length; J < pe; J++) {
      const de = r.get(ee[J]);
      de.__webglTexture && (i.deleteTexture(de.__webglTexture), s.memory.textures--), r.remove(ee[J]);
    }
    r.remove(T);
  }
  let N = 0;
  function K() {
    N = 0;
  }
  function he() {
    return N;
  }
  function xe(T) {
    N = T;
  }
  function ke() {
    const T = N;
    return T >= n.maxTextures && He("WebGLTextures: Trying to use " + (T + 1) + " texture units while this GPU supports only " + n.maxTextures), N += 1, T;
  }
  function Z(T) {
    const x = [];
    return x.push(T.wrapS), x.push(T.wrapT), x.push(T.wrapR || 0), x.push(T.magFilter), x.push(T.minFilter), x.push(T.anisotropy), x.push(T.internalFormat), x.push(T.format), x.push(T.type), x.push(T.generateMipmaps), x.push(T.mipmapsAutoUpdate), x.push(T.premultiplyAlpha), x.push(T.flipY), x.push(T.unpackAlignment), x.push(T.colorSpace), x.join();
  }
  function ue(T, x) {
    const V = r.get(T);
    if (T.isVideoTexture && St(T), T.isRenderTargetTexture === !1 && T.isExternalTexture !== !0 && T.version > 0 && V.__version !== T.version) {
      const ee = T.image;
      if (ee === null) He("WebGLRenderer: Texture marked for update but no image data found.");
      else if (ee.complete === !1) He("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        gt(V, T, x);
        return;
      }
    } else T.isExternalTexture && (V.__webglTexture = T.sourceTexture ? T.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, V.__webglTexture, i.TEXTURE0 + x);
  }
  function Ae(T, x) {
    const V = r.get(T);
    if (T.isRenderTargetTexture === !1 && T.version > 0 && V.__version !== T.version) {
      gt(V, T, x);
      return;
    } else T.isExternalTexture && (V.__webglTexture = T.sourceTexture ? T.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D_ARRAY, V.__webglTexture, i.TEXTURE0 + x);
  }
  function Ie(T, x) {
    const V = r.get(T);
    if (T.isRenderTargetTexture === !1 && T.version > 0 && V.__version !== T.version) {
      gt(V, T, x);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, V.__webglTexture, i.TEXTURE0 + x);
  }
  function ve(T, x) {
    const V = r.get(T);
    if (T.version > 0 && V.__version !== T.version) {
      Yt(V, T, x);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, V.__webglTexture, i.TEXTURE0 + x);
  }
  const Ce = { [Rl]: i.REPEAT, [Qi]: i.CLAMP_TO_EDGE, [Al]: i.MIRRORED_REPEAT }, rt = { [bt]: i.NEAREST, [Mo]: i.NEAREST_MIPMAP_NEAREST, [hh]: i.NEAREST_MIPMAP_LINEAR, [ii]: i.LINEAR, [qf]: i.LINEAR_MIPMAP_NEAREST, [Gn]: i.LINEAR_MIPMAP_LINEAR }, Ge = { [Jf]: i.NEVER, [_d]: i.ALWAYS, [Zf]: i.LESS, [gd]: i.LEQUAL, [Qf]: i.EQUAL, [vd]: i.GEQUAL, [em]: i.GREATER, [tm]: i.NOTEQUAL };
  function je(T, x) {
    let V = x.magFilter, ee = x.minFilter;
    if (x.type === Ei && x.format !== nr && x.format !== Zi && e.has("OES_texture_float_linear") === !1 && ((V !== bt || ee !== bt && ee !== Mo) && er("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."), V = bt, ee = ee !== bt && ee !== ii && x.mipmaps.length > 0 ? Mo : bt), i.texParameteri(T, i.TEXTURE_WRAP_S, Ce[x.wrapS]), i.texParameteri(T, i.TEXTURE_WRAP_T, Ce[x.wrapT]), (T === i.TEXTURE_3D || T === i.TEXTURE_2D_ARRAY) && i.texParameteri(T, i.TEXTURE_WRAP_R, Ce[x.wrapR]), i.texParameteri(T, i.TEXTURE_MAG_FILTER, rt[V]), i.texParameteri(T, i.TEXTURE_MIN_FILTER, rt[ee]), x.compareFunction && (i.texParameteri(T, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(T, i.TEXTURE_COMPARE_FUNC, Ge[x.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      if (x.magFilter === bt || x.minFilter !== hh && x.minFilter !== Gn || x.type === Ei && e.has("OES_texture_float_linear") === !1) return;
      if (x.anisotropy > 1 || r.get(x).__currentAnisotropy) {
        const J = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(T, J.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, n.getMaxAnisotropy())), r.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function Ct(T, x) {
    let V = !1;
    T.__webglInit === void 0 && (T.__webglInit = !0, x.addEventListener("dispose", G), k(x));
    const ee = x.source;
    let J = v.get(ee);
    J === void 0 && (J = {}, v.set(ee, J));
    const pe = Z(x);
    if (pe !== T.__cacheKey) {
      J[pe] === void 0 && (J[pe] = { texture: i.createTexture(), usedTimes: 0 }, s.memory.textures++, V = !0), J[pe].usedTimes++;
      const de = J[T.__cacheKey];
      de !== void 0 && (J[T.__cacheKey].usedTimes--, de.usedTimes === 0 && H(x)), T.__cacheKey = pe, T.__webglTexture = J[pe].texture;
    }
    return V;
  }
  function Et(T, x, V) {
    return Math.floor(Math.floor(T / V) / x);
  }
  function zt(T, x, V, ee) {
    const J = T.updateRanges;
    if (J.length === 0) t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, x.width, x.height, V, ee, x.data);
    else {
      J.sort((Se, Re) => Se.start - Re.start);
      let pe = 0;
      for (let Se = 1; Se < J.length; Se++) {
        const Re = J[pe], C = J[Se], ie = Re.start + Re.count, te = Et(C.start, x.width, 4), se = Et(Re.start, x.width, 4);
        C.start <= ie + 1 && te === se && Et(C.start + C.count - 1, x.width, 4) === te ? Re.count = Math.max(Re.count, C.start + C.count - Re.start) : (++pe, J[pe] = C);
      }
      J.length = pe + 1;
      const de = t.getParameter(i.UNPACK_ROW_LENGTH), B = t.getParameter(i.UNPACK_SKIP_PIXELS), Q = t.getParameter(i.UNPACK_SKIP_ROWS);
      t.pixelStorei(i.UNPACK_ROW_LENGTH, x.width);
      for (let Se = 0, Re = J.length; Se < Re; Se++) {
        const C = J[Se], ie = Math.floor(C.start / 4), te = Math.ceil(C.count / 4), se = ie % x.width, Me = Math.floor(ie / x.width), fe = te;
        t.pixelStorei(i.UNPACK_SKIP_PIXELS, se), t.pixelStorei(i.UNPACK_SKIP_ROWS, Me), t.texSubImage2D(i.TEXTURE_2D, 0, se, Me, fe, 1, V, ee, x.data);
      }
      T.clearUpdateRanges(), t.pixelStorei(i.UNPACK_ROW_LENGTH, de), t.pixelStorei(i.UNPACK_SKIP_PIXELS, B), t.pixelStorei(i.UNPACK_SKIP_ROWS, Q);
    }
  }
  function gt(T, x, V) {
    let ee = i.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (ee = i.TEXTURE_2D_ARRAY), x.isData3DTexture && (ee = i.TEXTURE_3D);
    const J = Ct(T, x), pe = x.source;
    t.bindTexture(ee, T.__webglTexture, i.TEXTURE0 + V);
    const de = r.get(pe);
    if (pe.version !== de.__version || J === !0) {
      if (t.activeTexture(i.TEXTURE0 + V), !(typeof ImageBitmap < "u" && x.image instanceof ImageBitmap)) {
        const ne = Qe.getPrimaries(Qe.workingColorSpace), Ee = x.colorSpace === xr ? null : Qe.getPrimaries(x.colorSpace), Xe = x.colorSpace === xr || ne === Ee ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Xe);
      }
      t.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment);
      let B = y(x.image, !1, n.maxTextureSize);
      B = Oe(x, B);
      const Q = a.convert(x.format, x.colorSpace), Se = a.convert(x.type);
      let Re = b(x.internalFormat, Q, Se, x.normalized, x.colorSpace, x.isVideoTexture);
      je(ee, x);
      let C;
      const ie = x.mipmaps, te = x.isVideoTexture !== !0, se = de.__version === void 0 || J === !0, Me = pe.dataReady, fe = w(x, B);
      if (x.isDepthTexture) Re = _(x.format === Zi, x.type), se && (te ? t.texStorage2D(i.TEXTURE_2D, 1, Re, B.width, B.height) : t.texImage2D(i.TEXTURE_2D, 0, Re, B.width, B.height, 0, Q, Se, null));
      else if (x.isDataTexture) if (ie.length > 0) {
        te && se && t.texStorage2D(i.TEXTURE_2D, fe, Re, ie[0].width, ie[0].height);
        for (let ne = 0, Ee = ie.length; ne < Ee; ne++) C = ie[ne], te ? Me && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, C.width, C.height, Q, Se, C.data) : t.texImage2D(i.TEXTURE_2D, ne, Re, C.width, C.height, 0, Q, Se, C.data);
        x.generateMipmaps = !1;
      } else te ? (se && t.texStorage2D(i.TEXTURE_2D, fe, Re, B.width, B.height), Me && zt(x, B, Q, Se)) : t.texImage2D(i.TEXTURE_2D, 0, Re, B.width, B.height, 0, Q, Se, B.data);
      else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) {
        te && se && t.texStorage3D(i.TEXTURE_2D_ARRAY, fe, Re, ie[0].width, ie[0].height, B.depth);
        for (let ne = 0, Ee = ie.length; ne < Ee; ne++) if (C = ie[ne], x.format !== Fi) if (Q !== null) if (te) {
          if (Me) if (x.layerUpdates.size > 0) {
            const Xe = ru(C.width, C.height, x.format, x.type);
            for (const Ne of x.layerUpdates) {
              const _e = C.data.subarray(Ne * Xe / C.data.BYTES_PER_ELEMENT, (Ne + 1) * Xe / C.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, Ne, C.width, C.height, 1, Q, _e);
            }
          } else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, 0, C.width, C.height, B.depth, Q, C.data);
        } else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, ne, Re, C.width, C.height, B.depth, 0, C.data, 0, 0);
        else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else te ? Me && t.texSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, 0, C.width, C.height, B.depth, Q, Se, C.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, ne, Re, C.width, C.height, B.depth, 0, Q, Se, C.data);
        x.layerUpdates.size > 0 && x.clearLayerUpdates();
      } else {
        te && se && t.texStorage2D(i.TEXTURE_2D, fe, Re, ie[0].width, ie[0].height);
        for (let ne = 0, Ee = ie.length; ne < Ee; ne++) C = ie[ne], x.format !== Fi ? Q !== null ? te ? Me && t.compressedTexSubImage2D(i.TEXTURE_2D, ne, 0, 0, C.width, C.height, Q, C.data) : t.compressedTexImage2D(i.TEXTURE_2D, ne, Re, C.width, C.height, 0, C.data) : He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : te ? Me && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, C.width, C.height, Q, Se, C.data) : t.texImage2D(i.TEXTURE_2D, ne, Re, C.width, C.height, 0, Q, Se, C.data);
      }
      else if (x.isDataArrayTexture) if (te) {
        if (se && t.texStorage3D(i.TEXTURE_2D_ARRAY, fe, Re, B.width, B.height, B.depth), Me) if (x.layerUpdates.size > 0) {
          const ne = ru(B.width, B.height, x.format, x.type);
          for (const Ee of x.layerUpdates) {
            const Xe = B.data.subarray(Ee * ne / B.data.BYTES_PER_ELEMENT, (Ee + 1) * ne / B.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Ee, B.width, B.height, 1, Q, Se, Xe);
          }
          x.clearLayerUpdates();
        } else t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, B.width, B.height, B.depth, Q, Se, B.data);
      } else t.texImage3D(i.TEXTURE_2D_ARRAY, 0, Re, B.width, B.height, B.depth, 0, Q, Se, B.data);
      else if (x.isData3DTexture) te ? (se && t.texStorage3D(i.TEXTURE_3D, fe, Re, B.width, B.height, B.depth), Me && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, B.width, B.height, B.depth, Q, Se, B.data)) : t.texImage3D(i.TEXTURE_3D, 0, Re, B.width, B.height, B.depth, 0, Q, Se, B.data);
      else if (x.isFramebufferTexture) {
        if (se) if (te) t.texStorage2D(i.TEXTURE_2D, fe, Re, B.width, B.height);
        else {
          let ne = B.width, Ee = B.height;
          for (let Xe = 0; Xe < fe; Xe++) t.texImage2D(i.TEXTURE_2D, Xe, Re, ne, Ee, 0, Q, Se, null), ne >>= 1, Ee >>= 1;
        }
      } else if (x.isHTMLTexture) {
        if (typeof i.texElementSubImage2D == "function") {
          const ne = i.canvas;
          if (ne.getAttribute("content") !== "drawable" && ne.setAttribute("content", "drawable"), B.hasAttribute("drawable") || B.setAttribute("drawable", ""), B.parentNode !== ne) {
            ne.appendChild(B), u.add(x), ne.onpaint = (_e) => {
              const Ye = _e.changedElements;
              for (const st of u) Ye.includes(st.image) && (st.needsUpdate = !0);
            }, ne.requestPaint();
            return;
          }
          let Ee;
          try {
            Ee = ne.getElementImageDefaultSize(B);
          } catch (_e) {
            if (_e.name !== "InvalidStateError") throw _e;
            ne.requestPaint();
            return;
          }
          const Xe = Math.ceil(Ee.width), Ne = Math.ceil(Ee.height);
          if (Xe === 0 || Ne === 0) return;
          (se || T.__width !== Xe || T.__height !== Ne) && (t.texImage2D(i.TEXTURE_2D, 0, i.RGBA8, Xe, Ne, 0, i.RGBA, i.UNSIGNED_BYTE, null), T.__width = Xe, T.__height = Ne), i.texElementSubImage2D(i.TEXTURE_2D, 0, 0, 0, B, { width: Xe, height: Ne }), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
        }
      } else if (ie.length > 0) {
        if (te && se) {
          const ne = ze(ie[0]);
          t.texStorage2D(i.TEXTURE_2D, fe, Re, ne.width, ne.height);
        }
        for (let ne = 0, Ee = ie.length; ne < Ee; ne++) C = ie[ne], te ? Me && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, Q, Se, C) : t.texImage2D(i.TEXTURE_2D, ne, Re, Q, Se, C);
        x.generateMipmaps = !1;
      } else if (te) {
        if (se) {
          const ne = ze(B);
          t.texStorage2D(i.TEXTURE_2D, fe, Re, ne.width, ne.height);
        }
        Me && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, Q, Se, B);
      } else t.texImage2D(i.TEXTURE_2D, 0, Re, Q, Se, B);
      R(x) && x.mipmapsAutoUpdate === !0 && M(ee), de.__version = pe.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function Yt(T, x, V) {
    if (x.image.length !== 6) return;
    const ee = Ct(T, x), J = x.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, T.__webglTexture, i.TEXTURE0 + V);
    const pe = r.get(J);
    if (J.version !== pe.__version || ee === !0) {
      t.activeTexture(i.TEXTURE0 + V);
      const de = Qe.getPrimaries(Qe.workingColorSpace), B = x.colorSpace === xr ? null : Qe.getPrimaries(x.colorSpace), Q = x.colorSpace === xr || de === B ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Q);
      const Se = x.isCompressedTexture || x.image[0].isCompressedTexture, Re = x.image[0] && x.image[0].isDataTexture, C = [];
      for (let _e = 0; _e < 6; _e++) !Se && !Re ? C[_e] = y(x.image[_e], !0, n.maxCubemapSize) : C[_e] = Re ? x.image[_e].image : x.image[_e], C[_e] = Oe(x, C[_e]);
      const ie = C[0], te = a.convert(x.format, x.colorSpace), se = a.convert(x.type);
      let Me = b(x.internalFormat, te, se, x.normalized, x.colorSpace);
      const fe = x.isVideoTexture !== !0, ne = pe.__version === void 0 || ee === !0, Ee = J.dataReady;
      let Xe = w(x, ie);
      je(i.TEXTURE_CUBE_MAP, x);
      let Ne;
      if (x.isDepthTexture) {
        if (Me = _(x.format === Zi, x.type), ne) if (fe) t.texStorage2D(i.TEXTURE_CUBE_MAP, 1, Me, ie.width, ie.height);
        else for (let _e = 0; _e < 6; _e++) t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, Me, ie.width, ie.height, 0, te, se, null);
      } else if (Se) {
        fe && ne && t.texStorage2D(i.TEXTURE_CUBE_MAP, Xe, Me, ie.width, ie.height);
        for (let _e = 0; _e < 6; _e++) {
          Ne = C[_e].mipmaps;
          for (let Ye = 0; Ye < Ne.length; Ye++) {
            const st = Ne[Ye];
            x.format !== Fi ? te !== null ? fe ? Ee && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye, 0, 0, st.width, st.height, te, st.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye, Me, st.width, st.height, 0, st.data) : He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : fe ? Ee && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye, 0, 0, st.width, st.height, te, se, st.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye, Me, st.width, st.height, 0, te, se, st.data);
          }
        }
      } else {
        if (Ne = x.mipmaps, fe && ne) {
          Ne.length > 0 && Xe++;
          const _e = ze(C[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, Xe, Me, _e.width, _e.height);
        }
        for (let _e = 0; _e < 6; _e++) if (Re) {
          fe ? Ee && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, 0, 0, C[_e].width, C[_e].height, te, se, C[_e].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, Me, C[_e].width, C[_e].height, 0, te, se, C[_e].data);
          for (let Ye = 0; Ye < Ne.length; Ye++) {
            const st = Ne[Ye].image[_e].image;
            fe ? Ee && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye + 1, 0, 0, st.width, st.height, te, se, st.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye + 1, Me, st.width, st.height, 0, te, se, st.data);
          }
        } else {
          fe ? Ee && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, 0, 0, te, se, C[_e]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, Me, te, se, C[_e]);
          for (let Ye = 0; Ye < Ne.length; Ye++) {
            const st = Ne[Ye];
            fe ? Ee && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye + 1, 0, 0, te, se, st.image[_e]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + _e, Ye + 1, Me, te, se, st.image[_e]);
          }
        }
      }
      R(x) && x.mipmapsAutoUpdate === !0 && M(i.TEXTURE_CUBE_MAP), pe.__version = J.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function ct(T, x, V, ee, J, pe) {
    const de = a.convert(V.format, V.colorSpace), B = a.convert(V.type), Q = b(V.internalFormat, de, B, V.normalized, V.colorSpace), Se = r.get(x), Re = r.get(V);
    if (Re.__renderTarget = x, !Se.__hasExternalTextures) {
      const C = Math.max(1, x.width >> pe), ie = Math.max(1, x.height >> pe);
      J === i.TEXTURE_3D || J === i.TEXTURE_2D_ARRAY ? t.texImage3D(J, pe, Q, C, ie, x.depth, 0, de, B, null) : t.texImage2D(J, pe, Q, C, ie, 0, de, B, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, T), ce(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, ee, J, Re.__webglTexture, 0, ut(x)) : (J === i.TEXTURE_2D || J >= i.TEXTURE_CUBE_MAP_POSITIVE_X && J <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, ee, J, Re.__webglTexture, pe), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function ei(T, x, V) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, T), x.depthBuffer) {
      const ee = x.depthTexture, J = ee && ee.isDepthTexture ? ee.type : null, pe = _(x.stencilBuffer, J), de = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      ce(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ut(x), pe, x.width, x.height) : V ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ut(x), pe, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, pe, x.width, x.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, de, i.RENDERBUFFER, T);
    } else {
      const ee = x.textures;
      for (let J = 0; J < ee.length; J++) {
        const pe = ee[J], de = a.convert(pe.format, pe.colorSpace), B = a.convert(pe.type), Q = b(pe.internalFormat, de, B, pe.normalized, pe.colorSpace);
        ce(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ut(x), Q, x.width, x.height) : V ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ut(x), Q, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, Q, x.width, x.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Tt(T, x, V) {
    const ee = x.isWebGLCubeRenderTarget === !0;
    if (t.bindFramebuffer(i.FRAMEBUFFER, T), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const J = r.get(x.depthTexture);
    J.__renderTarget = x;
    const pe = ee ? x.depthTexture.image[0] : x.depthTexture.image;
    (!J.__webglTexture || pe.width !== x.width || pe.height !== x.height) && (pe.width = x.width, pe.height = x.height, x.depthTexture.needsUpdate = !0), ee ? ve(x.depthTexture, 0) : ue(x.depthTexture, 0);
    const de = J.__webglTexture, B = ut(x), Q = ee ? i.TEXTURE_CUBE_MAP_POSITIVE_X + V : i.TEXTURE_2D, Se = x.depthTexture.format === Zi ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
    if (x.depthTexture.format === nr) ce(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Se, Q, de, 0, B) : i.framebufferTexture2D(i.FRAMEBUFFER, Se, Q, de, 0);
    else if (x.depthTexture.format === Zi) ce(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Se, Q, de, 0, B) : i.framebufferTexture2D(i.FRAMEBUFFER, Se, Q, de, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Bt(T) {
    const x = r.get(T), V = T.isWebGLCubeRenderTarget === !0;
    if (x.__boundDepthTexture !== T.depthTexture) {
      const ee = T.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), ee) {
        const J = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, ee.removeEventListener("dispose", J);
        };
        ee.addEventListener("dispose", J), x.__depthDisposeCallback = J;
      }
      x.__boundDepthTexture = ee;
    }
    if (T.depthTexture && !x.__autoAllocateDepthBuffer) if (V) for (let ee = 0; ee < 6; ee++) Tt(x.__webglFramebuffer[ee], T, ee);
    else T.texture.mipmaps.length > 0 ? Tt(x.__webglFramebuffer[0], T, 0) : Tt(x.__webglFramebuffer, T, 0);
    else if (V) {
      x.__webglDepthbuffer = [];
      for (let ee = 0; ee < 6; ee++) if (t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[ee]), x.__webglDepthbuffer[ee] === void 0) x.__webglDepthbuffer[ee] = i.createRenderbuffer(), ei(x.__webglDepthbuffer[ee], T, !1);
      else {
        const J = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, pe = x.__webglDepthbuffer[ee];
        i.bindRenderbuffer(i.RENDERBUFFER, pe), i.framebufferRenderbuffer(i.FRAMEBUFFER, J, i.RENDERBUFFER, pe);
      }
    } else if (T.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = i.createRenderbuffer(), ei(x.__webglDepthbuffer, T, !1);
    else {
      const ee = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, J = x.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, J), i.framebufferRenderbuffer(i.FRAMEBUFFER, ee, i.RENDERBUFFER, J);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function $t(T, x, V) {
    const ee = r.get(T);
    x !== void 0 && ct(ee.__webglFramebuffer, T, T.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), V !== void 0 && Bt(T);
  }
  function Kt(T) {
    const x = T.texture, V = r.get(T), ee = r.get(x);
    T.addEventListener("dispose", q), k(T);
    const J = T.textures, pe = T.isWebGLCubeRenderTarget === !0, de = J.length > 1;
    if (de || (ee.__webglTexture === void 0 && (ee.__webglTexture = i.createTexture()), ee.__version = x.version, s.memory.textures++), pe) {
      V.__webglFramebuffer = [];
      for (let B = 0; B < 6; B++) if (x.mipmaps.length > 0) {
        V.__webglFramebuffer[B] = [];
        for (let Q = 0; Q < x.mipmaps.length; Q++) V.__webglFramebuffer[B][Q] = i.createFramebuffer();
      } else V.__webglFramebuffer[B] = i.createFramebuffer();
    } else {
      if (x.mipmaps.length > 0) {
        V.__webglFramebuffer = [];
        for (let B = 0; B < x.mipmaps.length; B++) V.__webglFramebuffer[B] = i.createFramebuffer();
      } else V.__webglFramebuffer = i.createFramebuffer();
      if (de) for (let B = 0, Q = J.length; B < Q; B++) {
        const Se = r.get(J[B]);
        Se.__webglTexture === void 0 && (Se.__webglTexture = i.createTexture(), s.memory.textures++);
      }
      if (T.samples > 0 && ce(T) === !1) {
        V.__webglMultisampledFramebuffer = i.createFramebuffer(), V.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, V.__webglMultisampledFramebuffer);
        for (let B = 0; B < J.length; B++) {
          const Q = J[B];
          V.__webglColorRenderbuffer[B] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, V.__webglColorRenderbuffer[B]);
          const Se = a.convert(Q.format, Q.colorSpace), Re = a.convert(Q.type), C = b(Q.internalFormat, Se, Re, Q.normalized, Q.colorSpace, T.isXRRenderTarget === !0), ie = ut(T);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, ie, C, T.width, T.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + B, i.RENDERBUFFER, V.__webglColorRenderbuffer[B]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), T.depthBuffer && (V.__webglDepthRenderbuffer = i.createRenderbuffer(), ei(V.__webglDepthRenderbuffer, T, !0)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (pe) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, ee.__webglTexture), je(i.TEXTURE_CUBE_MAP, x);
      for (let B = 0; B < 6; B++) if (x.mipmaps.length > 0) for (let Q = 0; Q < x.mipmaps.length; Q++) ct(V.__webglFramebuffer[B][Q], T, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + B, Q);
      else ct(V.__webglFramebuffer[B], T, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + B, 0);
      R(x) ? M(i.TEXTURE_CUBE_MAP) : x.mipmaps.length > 0 && i.texParameteri(i.TEXTURE_CUBE_MAP, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
    } else if (de) {
      for (let B = 0, Q = J.length; B < Q; B++) {
        const Se = J[B], Re = r.get(Se);
        let C = i.TEXTURE_2D;
        (T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (C = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(C, Re.__webglTexture), je(C, Se), ct(V.__webglFramebuffer, T, Se, i.COLOR_ATTACHMENT0 + B, C, 0), R(Se) && M(C);
      }
      t.unbindTexture();
    } else {
      let B = i.TEXTURE_2D;
      if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (B = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(B, ee.__webglTexture), je(B, x), x.mipmaps.length > 0) for (let Q = 0; Q < x.mipmaps.length; Q++) ct(V.__webglFramebuffer[Q], T, x, i.COLOR_ATTACHMENT0, B, Q);
      else ct(V.__webglFramebuffer, T, x, i.COLOR_ATTACHMENT0, B, 0);
      R(x) ? M(B) : x.mipmaps.length > 0 && i.texParameteri(B, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
    }
    T.depthBuffer && Bt(T);
  }
  function F(T) {
    const x = T.textures;
    for (let V = 0, ee = x.length; V < ee; V++) {
      const J = x[V];
      if (R(J) && J.mipmapsAutoUpdate === !0) {
        const pe = E(T), de = r.get(J).__webglTexture;
        t.bindTexture(pe, de), M(pe), t.unbindTexture();
      }
    }
  }
  const Jt = [];
  function ht(T) {
    if (T.samples > 0) {
      if (ce(T) === !1) {
        const x = T.textures, V = T.width, ee = T.height;
        let J = i.COLOR_BUFFER_BIT;
        const pe = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, de = r.get(T), B = x.length > 1;
        if (B) for (let Q = 0; Q < x.length; Q++) t.bindFramebuffer(i.FRAMEBUFFER, de.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Q, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, de.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Q, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, de.__webglMultisampledFramebuffer), T.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, de.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, de.__webglFramebuffer);
        for (let Q = 0; Q < x.length; Q++) {
          if (T.resolveDepthBuffer && (T.depthBuffer && (J |= i.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (J |= i.STENCIL_BUFFER_BIT)), B) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, de.__webglColorRenderbuffer[Q]);
            const Se = r.get(x[Q]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Se, 0);
          }
          i.blitFramebuffer(0, 0, V, ee, 0, 0, V, ee, J, i.NEAREST), c === !0 && (Jt.length = 0, Jt.push(i.COLOR_ATTACHMENT0 + Q), T.depthBuffer && T.storeMultisampledDepthBuffer === !1 && Jt.push(pe), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, Jt));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), B) for (let Q = 0; Q < x.length; Q++) {
          t.bindFramebuffer(i.FRAMEBUFFER, de.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Q, i.RENDERBUFFER, de.__webglColorRenderbuffer[Q]);
          const Se = r.get(x[Q]).__webglTexture;
          t.bindFramebuffer(i.FRAMEBUFFER, de.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Q, i.TEXTURE_2D, Se, 0);
        }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, de.__webglMultisampledFramebuffer);
      } else if (T.depthBuffer && T.storeMultisampledDepthBuffer === !1 && c) {
        const x = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function ut(T) {
    return Math.min(n.maxSamples, T.samples);
  }
  function ce(T) {
    const x = r.get(T);
    return T.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && x.__useRenderToTexture !== !1;
  }
  function St(T) {
    const x = s.render.frame;
    h.get(T) !== x && (h.set(T, x), T.update());
  }
  function Oe(T, x) {
    const V = T.colorSpace, ee = T.format, J = T.type;
    return T.isCompressedTexture === !0 || T.isVideoTexture === !0 || V !== Ys && V !== xr && (Qe.getTransfer(V) === ot ? (ee !== Fi || J !== ui) && He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : at("WebGLTextures: Unsupported texture color space:", V)), x;
  }
  function ze(T) {
    return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (l.width = T.naturalWidth || T.width, l.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (l.width = T.displayWidth, l.height = T.displayHeight) : (l.width = T.width, l.height = T.height), l;
  }
  this.allocateTextureUnit = ke, this.resetTextureUnits = K, this.getTextureUnits = he, this.setTextureUnits = xe, this.setTexture2D = ue, this.setTexture2DArray = Ae, this.setTexture3D = Ie, this.setTextureCube = ve, this.rebindTextures = $t, this.setupRenderTarget = Kt, this.updateRenderTargetMipmap = F, this.updateMultisampleRenderTarget = ht, this.setupDepthRenderbuffer = Bt, this.setupFrameBufferTexture = ct, this.useMultisampledRTT = ce, this.dispose = A;
}
function Ex(i, e) {
  function t(r, n = xr) {
    let a;
    const s = Qe.getTransfer(n);
    if (r === ui) return i.UNSIGNED_BYTE;
    if (r === Mc) return i.UNSIGNED_SHORT_4_4_4_4;
    if (r === yc) return i.UNSIGNED_SHORT_5_5_5_1;
    if (r === ud) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (r === dd) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (r === cd) return i.BYTE;
    if (r === hd) return i.SHORT;
    if (r === Na) return i.UNSIGNED_SHORT;
    if (r === Sc) return i.INT;
    if (r === zi) return i.UNSIGNED_INT;
    if (r === Ei) return i.FLOAT;
    if (r === Bi) return i.HALF_FLOAT;
    if (r === pd) return i.ALPHA;
    if (r === fd) return i.RGB;
    if (r === Fi) return i.RGBA;
    if (r === nr) return i.DEPTH_COMPONENT;
    if (r === Zi) return i.DEPTH_STENCIL;
    if (r === md) return i.RED;
    if (r === bc) return i.RED_INTEGER;
    if (r === Yr) return i.RG;
    if (r === wc) return i.RG_INTEGER;
    if (r === Ec) return i.RGBA_INTEGER;
    if (r === Ps || r === Ls || r === Ds || r === Ns) if (s === ot) if (a = e.get("WEBGL_compressed_texture_s3tc_srgb"), a !== null) {
      if (r === Ps) return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (r === Ls) return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (r === Ds) return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (r === Ns) return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (a = e.get("WEBGL_compressed_texture_s3tc"), a !== null) {
      if (r === Ps) return a.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (r === Ls) return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (r === Ds) return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (r === Ns) return a.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (r === Cl || r === Pl || r === Ll || r === Dl) if (a = e.get("WEBGL_compressed_texture_pvrtc"), a !== null) {
      if (r === Cl) return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (r === Pl) return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (r === Ll) return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (r === Dl) return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (r === Nl || r === Ul || r === Il || r === Ol || r === Fl || r === Xs || r === zl) if (a = e.get("WEBGL_compressed_texture_etc"), a !== null) {
      if (r === Nl || r === Ul) return s === ot ? a.COMPRESSED_SRGB8_ETC2 : a.COMPRESSED_RGB8_ETC2;
      if (r === Il) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : a.COMPRESSED_RGBA8_ETC2_EAC;
      if (r === Ol) return a.COMPRESSED_R11_EAC;
      if (r === Fl) return a.COMPRESSED_SIGNED_R11_EAC;
      if (r === Xs) return a.COMPRESSED_RG11_EAC;
      if (r === zl) return a.COMPRESSED_SIGNED_RG11_EAC;
    } else return null;
    if (r === Bl || r === kl || r === Gl || r === Hl || r === Wl || r === Vl || r === jl || r === Xl || r === ql || r === Yl || r === $l || r === Kl || r === Jl || r === Zl) if (a = e.get("WEBGL_compressed_texture_astc"), a !== null) {
      if (r === Bl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : a.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (r === kl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : a.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (r === Gl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : a.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (r === Hl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : a.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (r === Wl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : a.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (r === Vl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : a.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (r === jl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : a.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (r === Xl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : a.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (r === ql) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : a.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (r === Yl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : a.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (r === $l) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : a.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (r === Kl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : a.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (r === Jl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : a.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (r === Zl) return s === ot ? a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : a.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (r === Ql || r === ec || r === tc) if (a = e.get("EXT_texture_compression_bptc"), a !== null) {
      if (r === Ql) return s === ot ? a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : a.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (r === ec) return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (r === tc) return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (r === ic || r === rc || r === qs || r === nc) if (a = e.get("EXT_texture_compression_rgtc"), a !== null) {
      if (r === ic) return a.COMPRESSED_RED_RGTC1_EXT;
      if (r === rc) return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (r === qs) return a.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (r === nc) return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return r === Hn ? i.UNSIGNED_INT_24_8 : i[r] !== void 0 ? i[r] : null;
  }
  return { convert: t };
}
class Tx extends Vt {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e, this.perCameraFrustumCulled = !1;
  }
}
class vs extends ni {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Rx = { type: "move" };
class Yo {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new vs(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new vs(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new $(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new $()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new vs(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new $(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new $(), this._grip.eventsEnabled = !1), this._grip;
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
    let n = null, a = null, s = null;
    const o = this._targetRay, c = this._grip, l = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (l && e.hand) {
        s = !0;
        for (const g of e.hand.values()) {
          const d = t.getJointPose(g, r), p = this._getHandJoint(l, g);
          d !== null && (p.matrix.fromArray(d.transform.matrix), p.matrix.decompose(p.position, p.quaternion, p.scale), p.matrixWorldNeedsUpdate = !0, p.jointRadius = d.radius), p.visible = d !== null;
        }
        const h = l.joints["index-finger-tip"], u = l.joints["thumb-tip"], f = h.position.distanceTo(u.position), v = 0.02, m = 5e-3;
        l.inputState.pinching && f > v + m ? (l.inputState.pinching = !1, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !l.inputState.pinching && f <= v - m && (l.inputState.pinching = !0, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else c !== null && e.gripSpace && (a = t.getPose(e.gripSpace, r), a !== null && (c.matrix.fromArray(a.transform.matrix), c.matrix.decompose(c.position, c.quaternion, c.scale), c.matrixWorldNeedsUpdate = !0, a.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(a.linearVelocity)) : c.hasLinearVelocity = !1, a.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(a.angularVelocity)) : c.hasAngularVelocity = !1, c.eventsEnabled && c.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      o !== null && (n = t.getPose(e.targetRaySpace, r), n === null && a !== null && (n = a), n !== null && (o.matrix.fromArray(n.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = !0, n.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(n.linearVelocity)) : o.hasLinearVelocity = !1, n.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(n.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Rx)));
    }
    return o !== null && (o.visible = n !== null), c !== null && (c.visible = a !== null), l !== null && (l.visible = s !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const r = new vs();
      r.matrixAutoUpdate = !1, r.visible = !1, e.joints[t.jointName] = r, e.add(r);
    }
    return e.joints[t.jointName];
  }
}
class qd extends qt {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = !0;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
const Ax = `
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
      const r = new qd(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = r;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, r = new Rr({ vertexShader: Ax, fragmentShader: Cx, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new ar(new Wa(20, 20), r);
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
class Lx extends Jr {
  constructor(e, t) {
    super();
    const r = this;
    let n = null, a = 1, s = null, o = "local-floor", c = 1, l = null, h = null, u = null, f = null, v = null, m = null;
    const g = typeof XRWebGLBinding < "u", d = new Px(), p = {}, y = t.getContextAttributes();
    let R = null, M = null;
    const E = [], b = [], _ = new Ke();
    let w = null, k = null;
    const L = new Vt();
    L.viewport = new xt();
    const G = new Vt();
    G.viewport = new xt();
    const q = [L, G], I = new Tx();
    let W = null, A = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Z) {
      let ue = E[Z];
      return ue === void 0 && (ue = new Yo(), E[Z] = ue), ue.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let ue = E[Z];
      return ue === void 0 && (ue = new Yo(), E[Z] = ue), ue.getGripSpace();
    }, this.getHand = function(Z) {
      let ue = E[Z];
      return ue === void 0 && (ue = new Yo(), E[Z] = ue), ue.getHandSpace();
    };
    function z(Z) {
      const ue = b.indexOf(Z.inputSource);
      if (ue === -1) return;
      const Ae = E[ue];
      Ae !== void 0 && (Ae.update(Z.inputSource, Z.frame, l || s), Ae.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function H() {
      n.removeEventListener("select", z), n.removeEventListener("selectstart", z), n.removeEventListener("selectend", z), n.removeEventListener("squeeze", z), n.removeEventListener("squeezestart", z), n.removeEventListener("squeezeend", z), n.removeEventListener("end", H), n.removeEventListener("inputsourceschange", D);
      for (let Z = 0; Z < E.length; Z++) {
        const ue = b[Z];
        ue !== null && (b[Z] = null, E[Z].disconnect(ue));
      }
      W = null, A = null, d.reset();
      for (const Z in p) delete p[Z];
      if (e.setRenderTarget(R), v = null, f = null, u = null, n = null, M = null, ke.stop(), r.isPresenting = !1, e.setPixelRatio(w), e.setSize(_.width, _.height, !1), k !== null) {
        const Z = k.camera;
        Z.fov = k.fov, Z.zoom = k.zoom, Z.updateProjectionMatrix(), k = null;
      }
      r.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      a = Z, r.isPresenting === !0 && He("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      o = Z, r.isPresenting === !0 && He("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || s;
    }, this.setReferenceSpace = function(Z) {
      l = Z;
    }, this.getBaseLayer = function() {
      return f !== null ? f : v;
    }, this.getBinding = function() {
      return u === null && g && (u = new XRWebGLBinding(n, t)), u;
    }, this.getFrame = function() {
      return m;
    }, this.getSession = function() {
      return n;
    }, this.setSession = async function(Z) {
      if (n = Z, n !== null) {
        if (R = e.getRenderTarget(), n.addEventListener("select", z), n.addEventListener("selectstart", z), n.addEventListener("selectend", z), n.addEventListener("squeeze", z), n.addEventListener("squeezestart", z), n.addEventListener("squeezeend", z), n.addEventListener("end", H), n.addEventListener("inputsourceschange", D), y.xrCompatible !== !0 && await t.makeXRCompatible(), w = e.getPixelRatio(), e.getSize(_), g && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let ue = null, Ae = null, Ie = null;
          y.depth && (Ie = y.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ue = y.stencil ? Zi : nr, Ae = y.stencil ? Hn : zi);
          const ve = { colorFormat: t.RGBA8, depthFormat: Ie, scaleFactor: a };
          u = this.getBinding(), f = u.createProjectionLayer(ve), n.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth, f.textureHeight, !1), M = new _i(f.textureWidth, f.textureHeight, { format: Fi, type: ui, depthTexture: new jn(f.textureWidth, f.textureHeight, Ae, void 0, void 0, void 0, void 0, void 0, void 0, ue), stencilBuffer: y.stencil, colorSpace: e.outputColorSpace, samples: y.antialias ? 4 : 0, resolveDepthBuffer: f.ignoreDepthValues === !1, resolveStencilBuffer: f.ignoreDepthValues === !1, storeMultisampledDepthBuffer: f.ignoreDepthValues === !1, storeMultisampledStencilBuffer: f.ignoreDepthValues === !1 });
        } else {
          const ue = { antialias: y.antialias, alpha: !0, depth: y.depth, stencil: y.stencil, framebufferScaleFactor: a };
          v = new XRWebGLLayer(n, t, ue), n.updateRenderState({ baseLayer: v }), e.setPixelRatio(1), e.setSize(v.framebufferWidth, v.framebufferHeight, !1), M = new _i(v.framebufferWidth, v.framebufferHeight, { format: Fi, type: ui, colorSpace: e.outputColorSpace, stencilBuffer: y.stencil, resolveDepthBuffer: v.ignoreDepthValues === !1, resolveStencilBuffer: v.ignoreDepthValues === !1, storeMultisampledDepthBuffer: v.ignoreDepthValues === !1, storeMultisampledStencilBuffer: v.ignoreDepthValues === !1 });
        }
        M.isXRRenderTarget = !0, this.setFoveation(c), l = null, s = await n.requestReferenceSpace(o), ke.setContext(n), ke.start(), r.isPresenting = !0, r.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (n !== null) return n.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return d.getDepthTexture();
    };
    function D(Z) {
      for (let ue = 0; ue < Z.removed.length; ue++) {
        const Ae = Z.removed[ue], Ie = b.indexOf(Ae);
        Ie >= 0 && (b[Ie] = null, E[Ie].disconnect(Ae));
      }
      for (let ue = 0; ue < Z.added.length; ue++) {
        const Ae = Z.added[ue];
        let Ie = b.indexOf(Ae);
        if (Ie === -1) {
          for (let Ce = 0; Ce < E.length; Ce++) if (Ce >= b.length) {
            b.push(Ae), Ie = Ce;
            break;
          } else if (b[Ce] === null) {
            b[Ce] = Ae, Ie = Ce;
            break;
          }
          if (Ie === -1) break;
        }
        const ve = E[Ie];
        ve && ve.connect(Ae);
      }
    }
    function N(Z, ue) {
      ue === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(ue.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (n === null) return;
      let ue = Z.near, Ae = Z.far;
      d.texture !== null && (d.depthNear > 0 && (ue = d.depthNear), d.depthFar > 0 && (Ae = d.depthFar)), I.near = G.near = L.near = ue, I.far = G.far = L.far = Ae, (W !== I.near || A !== I.far) && (n.updateRenderState({ depthNear: I.near, depthFar: I.far }), W = I.near, A = I.far), I.layers.mask = Z.layers.mask | 6, L.layers.mask = I.layers.mask & -5, G.layers.mask = I.layers.mask & -3;
      const Ie = Z.parent, ve = I.cameras;
      N(I, Ie);
      for (let Ce = 0; Ce < ve.length; Ce++) N(ve[Ce], Ie);
      I.projectionMatrix.copy(L.projectionMatrix), I.projectionMatrixInverse.copy(L.projectionMatrixInverse), k === null && Z.isPerspectiveCamera && (k = { camera: Z, fov: Z.fov, zoom: Z.zoom }), K(Z, I, Ie);
    };
    function K(Z, ue, Ae) {
      Ae === null ? Z.matrix.copy(ue.matrixWorld) : (Z.matrix.copy(Ae.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(ue.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(ue.projectionMatrix), Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = ac * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return I;
    }, this.getFoveation = function() {
      if (!(f === null && v === null)) return c;
    }, this.setFoveation = function(Z) {
      c = Z, f !== null && (f.fixedFoveation = Z), v !== null && v.fixedFoveation !== void 0 && (v.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return d.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return d.getMesh(I);
    }, this.getCameraTexture = function(Z) {
      return p[Z];
    };
    let he = null;
    function xe(Z, ue) {
      if (h = ue.getViewerPose(l || s), m = ue, h !== null) {
        const Ae = h.views;
        v !== null && (e.setRenderTargetFramebuffer(M, v.framebuffer), e.setRenderTarget(M));
        let Ie = !1;
        Ae.length !== I.cameras.length && (I.cameras.length = 0, Ie = !0);
        for (let Ce = 0; Ce < Ae.length; Ce++) {
          const rt = Ae[Ce];
          let Ge = null;
          if (v !== null) Ge = v.getViewport(rt);
          else {
            const Ct = u.getViewSubImage(f, rt);
            Ge = Ct.viewport, Ce === 0 && (e.setRenderTargetTextures(M, Ct.colorTexture, Ct.depthStencilTexture), e.setRenderTarget(M));
          }
          let je = q[Ce];
          je === void 0 && (je = new Vt(), je.layers.enable(Ce), je.viewport = new xt(), q[Ce] = je), je.matrix.fromArray(rt.transform.matrix), je.matrix.decompose(je.position, je.quaternion, je.scale), je.projectionMatrix.fromArray(rt.projectionMatrix), je.projectionMatrixInverse.copy(je.projectionMatrix).invert(), je.viewport.set(Ge.x, Ge.y, Ge.width, Ge.height), Ce === 0 && (I.matrix.copy(je.matrix), I.matrix.decompose(I.position, I.quaternion, I.scale)), Ie === !0 && I.cameras.push(je);
        }
        const ve = n.enabledFeatures;
        if (ve && ve.includes("depth-sensing") && n.depthUsage == "gpu-optimized" && g) {
          u = r.getBinding();
          const Ce = u.getDepthInformation(Ae[0]);
          Ce && Ce.isValid && Ce.texture && d.init(Ce, n.renderState);
        }
        if (ve && ve.includes("camera-access") && g) {
          e.state.unbindTexture(), u = r.getBinding();
          for (let Ce = 0; Ce < Ae.length; Ce++) {
            const rt = Ae[Ce].camera;
            if (rt) {
              let Ge = p[rt];
              Ge || (Ge = new qd(), p[rt] = Ge);
              const je = u.getCameraImage(rt);
              Ge.sourceTexture = je;
            }
          }
        }
      }
      for (let Ae = 0; Ae < E.length; Ae++) {
        const Ie = b[Ae], ve = E[Ae];
        Ie !== null && ve !== void 0 && ve.update(Ie, ue, l || s);
      }
      he && he(Z, ue), ue.detectedPlanes && r.dispatchEvent({ type: "planesdetected", data: ue }), m = null;
    }
    const ke = new Rd();
    ke.setAnimationLoop(xe), this.setAnimationLoop = function(Z) {
      he = Z;
    }, this.dispose = function() {
    };
  }
}
const Dx = new wt(), Yd = new We();
Yd.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Nx(i, e) {
  function t(d, p) {
    d.matrixAutoUpdate === !0 && d.updateMatrix(), p.value.copy(d.matrix);
  }
  function r(d, p) {
    p.color.getRGB(d.fogColor.value, Ld(i)), p.isFog ? (d.fogNear.value = p.near, d.fogFar.value = p.far) : p.isFogExp2 && (d.fogDensity.value = p.density);
  }
  function n(d, p, y, R, M) {
    p.isNodeMaterial ? p.uniformsNeedUpdate = !1 : p.isMeshBasicMaterial ? a(d, p) : p.isMeshLambertMaterial ? (a(d, p), p.envMap && (d.envMapIntensity.value = p.envMapIntensity)) : p.isMeshToonMaterial ? (a(d, p), u(d, p)) : p.isMeshPhongMaterial ? (a(d, p), h(d, p), p.envMap && (d.envMapIntensity.value = p.envMapIntensity)) : p.isMeshStandardMaterial ? (a(d, p), f(d, p), p.isMeshPhysicalMaterial && v(d, p, M)) : p.isMeshMatcapMaterial ? (a(d, p), m(d, p)) : p.isMeshDepthMaterial ? a(d, p) : p.isMeshDistanceMaterial ? (a(d, p), g(d, p)) : p.isMeshNormalMaterial ? a(d, p) : p.isLineBasicMaterial ? (s(d, p), p.isLineDashedMaterial && o(d, p)) : p.isPointsMaterial ? c(d, p, y, R) : p.isSpriteMaterial ? l(d, p) : p.isShadowMaterial ? (d.color.value.copy(p.color), d.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1);
  }
  function a(d, p) {
    d.opacity.value = p.opacity, p.color && d.diffuse.value.copy(p.color), p.emissive && d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (d.map.value = p.map, t(p.map, d.mapTransform)), p.alphaMap && (d.alphaMap.value = p.alphaMap, t(p.alphaMap, d.alphaMapTransform)), p.bumpMap && (d.bumpMap.value = p.bumpMap, t(p.bumpMap, d.bumpMapTransform), d.bumpScale.value = p.bumpScale, p.side === ri && (d.bumpScale.value *= -1)), p.normalMap && (d.normalMap.value = p.normalMap, t(p.normalMap, d.normalMapTransform), d.normalScale.value.copy(p.normalScale), p.side === ri && d.normalScale.value.negate()), p.displacementMap && (d.displacementMap.value = p.displacementMap, t(p.displacementMap, d.displacementMapTransform), d.displacementScale.value = p.displacementScale, d.displacementBias.value = p.displacementBias), p.emissiveMap && (d.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, d.emissiveMapTransform)), p.specularMap && (d.specularMap.value = p.specularMap, t(p.specularMap, d.specularMapTransform)), p.alphaTest > 0 && (d.alphaTest.value = p.alphaTest);
    const y = e.get(p), R = y.envMap, M = y.envMapRotation;
    R && (d.envMap.value = R, d.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(M)).transpose(), R.isCubeTexture && R.isRenderTargetTexture === !1 && d.envMapRotation.value.premultiply(Yd), d.reflectivity.value = p.reflectivity, d.ior.value = p.ior, d.refractionRatio.value = p.refractionRatio), p.lightMap && (d.lightMap.value = p.lightMap, d.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, d.lightMapTransform)), p.aoMap && (d.aoMap.value = p.aoMap, d.aoMapIntensity.value = p.aoMapIntensity, t(p.aoMap, d.aoMapTransform));
  }
  function s(d, p) {
    d.diffuse.value.copy(p.color), d.opacity.value = p.opacity, p.map && (d.map.value = p.map, t(p.map, d.mapTransform));
  }
  function o(d, p) {
    d.dashSize.value = p.dashSize, d.totalSize.value = p.dashSize + p.gapSize, d.scale.value = p.scale;
  }
  function c(d, p, y, R) {
    d.diffuse.value.copy(p.color), d.opacity.value = p.opacity, d.size.value = p.size * y, d.scale.value = R * 0.5, p.map && (d.map.value = p.map, t(p.map, d.uvTransform)), p.alphaMap && (d.alphaMap.value = p.alphaMap, t(p.alphaMap, d.alphaMapTransform)), p.alphaTest > 0 && (d.alphaTest.value = p.alphaTest);
  }
  function l(d, p) {
    d.diffuse.value.copy(p.color), d.opacity.value = p.opacity, d.rotation.value = p.rotation, p.map && (d.map.value = p.map, t(p.map, d.mapTransform)), p.alphaMap && (d.alphaMap.value = p.alphaMap, t(p.alphaMap, d.alphaMapTransform)), p.alphaTest > 0 && (d.alphaTest.value = p.alphaTest);
  }
  function h(d, p) {
    d.specular.value.copy(p.specular), d.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(d, p) {
    p.gradientMap && (d.gradientMap.value = p.gradientMap);
  }
  function f(d, p) {
    d.metalness.value = p.metalness, p.metalnessMap && (d.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, d.metalnessMapTransform)), d.roughness.value = p.roughness, p.roughnessMap && (d.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, d.roughnessMapTransform)), p.envMap && (d.envMapIntensity.value = p.envMapIntensity);
  }
  function v(d, p, y) {
    d.ior.value = p.ior, p.diffuseRoughness > 0 && (d.diffuseRoughness.value = p.diffuseRoughness, p.diffuseRoughnessMap && (d.diffuseRoughnessMap.value = p.diffuseRoughnessMap, t(p.diffuseRoughnessMap, d.diffuseRoughnessMapTransform))), p.sheen > 0 && (d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), d.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (d.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, d.sheenColorMapTransform)), p.sheenRoughnessMap && (d.sheenRoughnessMap.value = p.sheenRoughnessMap, t(p.sheenRoughnessMap, d.sheenRoughnessMapTransform))), p.clearcoat > 0 && (d.clearcoat.value = p.clearcoat, d.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (d.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, d.clearcoatMapTransform)), p.clearcoatRoughnessMap && (d.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, t(p.clearcoatRoughnessMap, d.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (d.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap, d.clearcoatNormalMapTransform), d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === ri && d.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (d.dispersion.value = p.dispersion), p.retroreflectivity > 0 && (d.retroreflectivity.value = p.retroreflectivity), p.iridescence > 0 && (d.iridescence.value = p.iridescence, d.iridescenceIOR.value = p.iridescenceIOR, d.iridescenceThicknessMinimum.value = p.iridescenceThicknessMinimum, d.iridescenceThicknessMaximum.value = p.iridescenceThicknessMaximum, p.iridescenceMap && (d.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, d.iridescenceMapTransform)), p.iridescenceThicknessMap && (d.iridescenceThicknessMap.value = p.iridescenceThicknessMap, t(p.iridescenceThicknessMap, d.iridescenceThicknessMapTransform))), p.transmission > 0 && (d.transmission.value = p.transmission, d.transmissionSamplerMap.value = y.texture, d.transmissionSamplerSize.value.set(y.width, y.height), p.transmissionMap && (d.transmissionMap.value = p.transmissionMap, t(p.transmissionMap, d.transmissionMapTransform)), d.thickness.value = p.thickness, p.thicknessMap && (d.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, d.thicknessMapTransform)), d.attenuationDistance.value = p.attenuationDistance, d.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (d.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (d.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, d.anisotropyMapTransform))), d.specularIntensity.value = p.specularIntensity, d.specularColor.value.copy(p.specularColor), p.specularColorMap && (d.specularColorMap.value = p.specularColorMap, t(p.specularColorMap, d.specularColorMapTransform)), p.specularIntensityMap && (d.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap, d.specularIntensityMapTransform));
  }
  function m(d, p) {
    p.matcap && (d.matcap.value = p.matcap);
  }
  function g(d, p) {
    const y = e.get(p).light;
    d.referencePosition.value.setFromMatrixPosition(y.matrixWorld), d.nearDistance.value = y.shadow.camera.near, d.farDistance.value = y.shadow.camera.far;
  }
  return { refreshFogUniforms: r, refreshMaterialUniforms: n };
}
function Ux(i, e, t, r) {
  let n = {}, a = {};
  function s(y, R) {
    const M = R.program;
    r.uniformBlockBinding(y, M, n[y.id]);
  }
  function o(y, R) {
    let M = n[y.id];
    M === void 0 && (m(y), M = c(y), n[y.id] = M, y.addEventListener("dispose", d));
    const E = R.program;
    r.updateUBOMapping(y, E);
    const b = e.render.frame;
    a[y.id] !== b && (l(y), a[y.id] = b);
  }
  function c(y) {
    const R = i.createBuffer(), M = y.__size, E = y.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, R), i.bufferData(i.UNIFORM_BUFFER, M, E), i.bindBuffer(i.UNIFORM_BUFFER, null), R;
  }
  function l(y) {
    const R = n[y.id], M = y.uniforms, E = y.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, R);
    for (let b = 0, _ = M.length; b < _; b++) {
      const w = M[b];
      if (Array.isArray(w)) for (let k = 0, L = w.length; k < L; k++) h(w[k], b, k, E);
      else h(w, b, 0, E);
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function h(y, R, M, E) {
    if (f(y, R, M, E) === !0) {
      const b = y.__offset, _ = y.value;
      if (Array.isArray(_)) {
        let w = 0;
        for (let k = 0; k < _.length; k++) {
          const L = _[k], G = g(L, !0);
          u(L, y.__data, w), w += G.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else u(_, y.__data, 0);
      i.bufferSubData(i.UNIFORM_BUFFER, b, y.__data);
    }
  }
  function u(y, R, M) {
    typeof y == "number" || typeof y == "boolean" ? R[M] = y : y.isMatrix3 ? (R[M] = y.elements[0], R[M + 1] = y.elements[1], R[M + 2] = y.elements[2], R[M + 3] = 0, R[M + 4] = y.elements[3], R[M + 5] = y.elements[4], R[M + 6] = y.elements[5], R[M + 7] = 0, R[M + 8] = y.elements[6], R[M + 9] = y.elements[7], R[M + 10] = y.elements[8], R[M + 11] = 0) : ArrayBuffer.isView(y) ? R.set(y.subarray(0, R.length - M), M) : y.toArray(R, M);
  }
  function f(y, R, M, E) {
    const b = y.value, _ = R + "_" + M;
    if (Array.isArray(b)) {
      E[_] === void 0 && (E[_] = []);
      const w = E[_];
      let k = !1;
      for (let L = 0; L < b.length; L++) v(b[L], w, L) === !0 && (k = !0);
      return k;
    }
    return v(b, E, _);
  }
  function v(y, R, M) {
    if (R[M] === void 0) return typeof y == "number" || typeof y == "boolean" ? R[M] = y : ArrayBuffer.isView(y) ? R[M] = y.slice() : R[M] = y.clone(), !0;
    {
      const E = R[M];
      if (typeof y == "number" || typeof y == "boolean") {
        if (E !== y) return R[M] = y, !0;
      } else {
        if (ArrayBuffer.isView(y)) return !0;
        if (E.equals(y) === !1) return E.copy(y), !0;
      }
    }
    return !1;
  }
  function m(y) {
    const R = y.uniforms;
    let M = 0;
    const E = 16;
    for (let _ = 0, w = R.length; _ < w; _++) {
      const k = Array.isArray(R[_]) ? R[_] : [R[_]];
      for (let L = 0, G = k.length; L < G; L++) {
        const q = k[L], I = Array.isArray(q.value) ? q.value : [q.value], W = Array.isArray(R[_]) || Array.isArray(q.value);
        let A = M;
        for (let H = 0, D = I.length; H < D; H++) {
          const N = I[H], K = g(N, W), he = M % E, xe = he % K.boundary, ke = he + xe;
          M += xe, ke !== 0 && E - ke < K.storage && (M += E - ke), H === 0 && (A = M), M += K.storage;
        }
        const z = q.type === "int" ? Int32Array : q.type === "uint" ? Uint32Array : Float32Array;
        q.__data = new z((M - A) / Float32Array.BYTES_PER_ELEMENT), q.__offset = A;
      }
    }
    const b = M % E;
    return b > 0 && (M += E - b), y.__size = M, y.__cache = {}, this;
  }
  function g(y, R) {
    const M = { boundary: 0, storage: 0 };
    return typeof y == "number" || typeof y == "boolean" ? (M.boundary = 4, M.storage = 4) : y.isVector2 ? (M.boundary = 8, M.storage = 8) : y.isVector3 || y.isColor ? (M.boundary = 16, M.storage = 12) : y.isVector4 ? (M.boundary = 16, M.storage = 16) : y.isMatrix3 ? (M.boundary = 16, M.storage = 48) : y.isMatrix4 ? (M.boundary = 16, M.storage = 64) : y.isTexture ? He("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(y) ? (M.boundary = 16, M.storage = y.byteLength) : He("WebGLRenderer: Unsupported uniform value type.", y), R === !0 && (M.boundary = 16, M.storage = Math.ceil(M.storage / 16) * 16), M;
  }
  function d(y) {
    const R = y.target;
    R.removeEventListener("dispose", d), i.deleteBuffer(n[R.id]), delete n[R.id], delete a[R.id];
  }
  function p() {
    for (const y in n) i.deleteBuffer(n[y]);
    n = {}, a = {};
  }
  return { bind: s, update: o, dispose: p };
}
class Ix extends qt {
  constructor(e = null, t = 1, r = 1, n, a, s, o, c, l = bt, h = bt, u, f) {
    super(null, s, o, c, l, h, n, a, u, f), this.isDataTexture = !0, this.image = { data: e, width: t, height: r }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
const Ox = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
let Di = null;
function Fx() {
  return Di === null && (Di = new Ix(Ox, 16, 16, Yr, Bi), Di.name = "DFG_LUT", Di.minFilter = ii, Di.magFilter = ii, Di.wrapS = Qi, Di.wrapT = Qi, Di.generateMipmaps = !1, Di.needsUpdate = !0), Di;
}
class zx {
  constructor(e = {}) {
    const { canvas: t = nm(), context: r = null, depth: n = !0, stencil: a = !1, alpha: s = !1, antialias: o = !1, premultipliedAlpha: c = !0, preserveDrawingBuffer: l = !1, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = !1, reversedDepthBuffer: f = !1, outputBufferType: v = ui } = e;
    this.isWebGLRenderer = !0;
    let m;
    if (r !== null) {
      if (typeof WebGLRenderingContext < "u" && r instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      m = r.getContextAttributes().alpha;
    } else m = s;
    const g = v, d = /* @__PURE__ */ new Set([Ec, wc, bc]), p = /* @__PURE__ */ new Set([ui, zi, Na, Hn, Mc, yc]), y = new Uint32Array(4), R = new Int32Array(4), M = { textures: [], min: [], max: [], resolution: [], intensity: [] };
    let E = null, b = null;
    const _ = [], w = [];
    let k = null;
    this.domElement = t, this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = ir, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const L = this;
    let G = !1, q = null, I = null, W = null, A = null;
    this._outputColorSpace = mi;
    let z = 0, H = 0, D = null, N = -1, K = null;
    const he = new xt(), xe = new xt();
    let ke = null;
    const Z = new Ze(0);
    let ue = 0, Ae = t.width, Ie = t.height, ve = 1, Ce = null, rt = null;
    const Ge = new xt(0, 0, Ae, Ie), je = new xt(0, 0, Ae, Ie);
    let Ct = !1;
    const Et = new Oa(), zt = new Pc();
    let gt = !1, Yt = !1;
    const ct = new wt(), ei = new $(), Tt = new xt(), Bt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let $t = !1;
    function Kt() {
      return D === null ? ve : 1;
    }
    let F = r;
    function Jt(S, U) {
      return t.getContext(S, U);
    }
    let ht, ut, ce, St, Oe, ze, T, x, V, ee, J, pe, de, B, Q, Se, Re, C, ie, te, se, Me, fe;
    try {
      const S = { alpha: !0, depth: n, stencil: a, antialias: o, premultipliedAlpha: c, preserveDrawingBuffer: l, powerPreference: h, failIfMajorPerformanceCaveat: u };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${bf}`), t.addEventListener("webglcontextlost", Xe, !1), t.addEventListener("webglcontextrestored", Ne, !1), t.addEventListener("webglcontextcreationerror", _e, !1), F === null) {
        const U = "webgl2";
        if (F = Jt(U, S), F === null) throw Jt(U) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      ne();
    } catch (S) {
      throw t.removeEventListener("webglcontextlost", Xe, !1), t.removeEventListener("webglcontextrestored", Ne, !1), t.removeEventListener("webglcontextcreationerror", _e, !1), at("WebGLRenderer: " + S.message), S;
    }
    function ne() {
      ht = new N0(F), ht.init(), se = new Ex(F, ht), ut = new y0(F, ht, e, se), ce = new yx(F, ht), ut.reversedDepthBuffer && f && ce.buffers.depth.setReversed(!0), I = F.createFramebuffer(), W = F.createFramebuffer(), A = F.createFramebuffer(), St = new O0(F), Oe = new sx(), ze = new wx(F, ht, ce, Oe, ut, se, St), T = new D0(L), x = new ym(F), Me = new S0(F, x), V = new U0(F, x, St, Me), ee = new z0(F, V, x, Me, St), C = new F0(F, ut, ze), Q = new b0(Oe), J = new ax(L, T, ht, ut, Me, Q), pe = new Nx(L, Oe), de = new lx(), B = new fx(ht), Re = new x0(L, T, ce, ee, m, c), Se = new Mx(L, ee, ut), fe = new Ux(F, St, ut, ce), ie = new M0(F, ht, St), te = new I0(F, ht, St), St.programs = J.programs, L.capabilities = ut, L.extensions = ht, L.properties = Oe, L.renderLists = de, L.shadowMap = Se, L.state = ce, L.info = St;
    }
    g !== ui && (k = new G0(g, t.width, t.height, o, n, a));
    const Ee = new Lx(L, F);
    this.xr = Ee, this.getContext = function() {
      return F;
    }, this.getContextAttributes = function() {
      return F.getContextAttributes();
    }, this.forceContextLoss = function() {
      const S = ht.get("WEBGL_lose_context");
      S && S.loseContext();
    }, this.forceContextRestore = function() {
      const S = ht.get("WEBGL_lose_context");
      S && S.restoreContext();
    }, this.getPixelRatio = function() {
      return ve;
    }, this.setPixelRatio = function(S) {
      S === void 0 || S === ve || (ve = S, this.setSize(Ae, Ie, !1));
    }, this.getSize = function(S) {
      return S.set(Ae, Ie);
    }, this.setSize = function(S, U, Y = !0) {
      if (Ee.isPresenting) {
        He("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Ae = S, Ie = U, t.width = Math.floor(S * ve), t.height = Math.floor(U * ve), Y === !0 && (t.style.width = S + "px", t.style.height = U + "px"), k !== null && k.setSize(t.width, t.height), this.setViewport(0, 0, S, U);
    }, this.getDrawingBufferSize = function(S) {
      return S.set(Ae * ve, Ie * ve).floor();
    }, this.setDrawingBufferSize = function(S, U, Y) {
      Ae = S, Ie = U, ve = Y, t.width = Math.floor(S * Y), t.height = Math.floor(U * Y), k !== null && k.setSize(t.width, t.height), this.setViewport(0, 0, S, U);
    }, this.setEffects = function(S) {
      if (g === ui) {
        at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (S) {
        for (let U = 0; U < S.length; U++) if (S[U].isOutputPass === !0) {
          He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      k.setEffects(S || []);
    }, this.getCurrentViewport = function(S) {
      return S.copy(he);
    }, this.getViewport = function(S) {
      return S.copy(Ge);
    }, this.setViewport = function(S, U, Y, X) {
      S.isVector4 ? Ge.set(S.x, S.y, S.z, S.w) : Ge.set(S, U, Y, X), ce.viewport(he.copy(Ge).multiplyScalar(Kt()).round());
    }, this.getScissor = function(S) {
      return S.copy(je);
    }, this.setScissor = function(S, U, Y, X) {
      S.isVector4 ? je.set(S.x, S.y, S.z, S.w) : je.set(S, U, Y, X), ce.scissor(xe.copy(je).multiplyScalar(Kt()).round());
    }, this.getScissorTest = function() {
      return Ct;
    }, this.setScissorTest = function(S) {
      ce.setScissorTest(Ct = S);
    }, this.setOpaqueSort = function(S) {
      Ce = S;
    }, this.setTransparentSort = function(S) {
      rt = S;
    }, this.getClearColor = function(S) {
      return S.copy(Re.getClearColor());
    }, this.setClearColor = function() {
      Re.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Re.getClearAlpha();
    }, this.setClearAlpha = function() {
      Re.setClearAlpha(...arguments);
    }, this.clear = function(S = !0, U = !0, Y = !0) {
      let X = 0;
      if (S) {
        let j = !1;
        if (D !== null) {
          const oe = D.texture.format;
          j = d.has(oe);
        }
        if (j) {
          const oe = D.texture.type, ye = p.has(oe), ge = Re.getClearColor(), Te = Re.getClearAlpha(), Be = ge.r, Ve = ge.g, tt = ge.b;
          ye ? (y[0] = Be, y[1] = Ve, y[2] = tt, y[3] = Te, F.clearBufferuiv(F.COLOR, 0, y)) : (R[0] = Be, R[1] = Ve, R[2] = tt, R[3] = Te, F.clearBufferiv(F.COLOR, 0, R));
        } else X |= F.COLOR_BUFFER_BIT;
      }
      U && (X |= F.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), Y && (X |= F.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), X !== 0 && F.clear(X);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.setNodesHandler = function(S) {
      S.setRenderer(this), q = S;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", Xe, !1), t.removeEventListener("webglcontextrestored", Ne, !1), t.removeEventListener("webglcontextcreationerror", _e, !1), k !== null && k.dispose(), Re.dispose(), de.dispose(), B.dispose(), ze.dispose(), Oe.dispose(), T.dispose(), ee.dispose(), V.dispose(), Me.dispose(), fe.dispose(), J.dispose(), Ee.dispose(), Ee.removeEventListener("sessionstart", Qn), Ee.removeEventListener("sessionend", ea), Ai.stop();
    };
    function Xe(S) {
      S.preventDefault(), fh("WebGLRenderer: Context Lost."), G = !0;
    }
    function Ne() {
      fh("WebGLRenderer: Context Restored."), G = !1;
      const S = St.autoReset, U = Se.enabled, Y = Se.autoUpdate, X = Se.needsUpdate, j = Se.type;
      ne(), St.autoReset = S, Se.enabled = U, Se.autoUpdate = Y, Se.needsUpdate = X, Se.type = j;
    }
    function _e(S) {
      at("WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
    }
    function Ye(S) {
      const U = S.target;
      U.removeEventListener("dispose", Ye), st(U);
    }
    function st(S) {
      Va(S), Oe.remove(S);
    }
    function Va(S) {
      const U = Oe.get(S).programs;
      U !== void 0 && (U.forEach(function(Y) {
        J.releaseProgram(Y);
      }), (S.isShaderMaterial || S.isNodeMaterial) && J.releaseShaderCache(S));
    }
    this.renderBufferDirect = function(S, U, Y, X, j, oe) {
      U === null && (U = Bt);
      const ye = j.isMesh && j.matrixWorld.determinantAffine() < 0, ge = me(S, U, Y, X, j);
      ce.setMaterial(X, ye);
      let Te = Y.index, Be = 1;
      if (X.wireframe === !0) {
        if (Te = V.getWireframeAttribute(Y), Te === void 0) return;
        Be = 2;
      }
      const Ve = Y.drawRange, tt = Y.attributes.position;
      let Le = Ve.start * Be, nt = (Ve.start + Ve.count) * Be;
      oe !== null && (Le = Math.max(Le, oe.start * Be), nt = Math.min(nt, (oe.start + oe.count) * Be)), Te !== null ? (Le = Math.max(Le, 0), nt = Math.min(nt, Te.count)) : tt != null && (Le = Math.max(Le, 0), nt = Math.min(nt, tt.count));
      const Mt = nt - Le;
      if (Mt < 0 || Mt === 1 / 0) return;
      Me.setup(j, X, ge, Y, Te);
      let dt, ft = ie;
      if (Te !== null && (dt = x.get(Te), ft = te, ft.setIndex(dt)), j.isMesh) X.wireframe === !0 ? (ce.setLineWidth(X.wireframeLinewidth * Kt()), ft.setMode(F.LINES)) : ft.setMode(F.TRIANGLES);
      else if (j.isLine) {
        let yt = X.linewidth;
        yt === void 0 && (yt = 1), ce.setLineWidth(yt * Kt()), j.isLineSegments ? ft.setMode(F.LINES) : j.isLineLoop ? ft.setMode(F.LINE_LOOP) : ft.setMode(F.LINE_STRIP);
      } else j.isPoints ? ft.setMode(F.POINTS) : j.isSprite && ft.setMode(F.TRIANGLES);
      if (j.isBatchedMesh) if (ht.get("WEBGL_multi_draw")) ft.renderMultiDraw(j._multiDrawStarts, j._multiDrawCounts, j._multiDrawCount);
      else {
        const yt = j._multiDrawStarts, De = j._multiDrawCounts, Zt = j._multiDrawCount, Dr = Te ? x.get(Te).bytesPerElement : 1, Nr = Oe.get(X).currentProgram.getUniforms();
        for (let kt = 0; kt < Zt; kt++) Nr.setValue(F, "_gl_DrawID", kt), ft.render(yt[kt] / Dr, De[kt]);
      }
      else if (j.isInstancedMesh) ft.renderInstances(Le, Mt, j.count);
      else if (Y.isInstancedBufferGeometry) {
        const yt = Y._maxInstanceCount !== void 0 ? Y._maxInstanceCount : 1 / 0, De = Math.min(Y.instanceCount, yt);
        ft.renderInstances(Le, Mt, De);
      } else ft.render(Le, Mt);
    };
    function Jn(S, U, Y, X) {
      q !== null && S.isNodeMaterial && q.setObject(X, S), gt === !0 && Q.setState(S, Y, !1), S.transparent === !0 && S.side === Ji && S.forceSinglePass === !1 ? (S.side = ri, S.needsUpdate = !0, or(S, U, X), S.side = Xr, S.needsUpdate = !0, or(S, U, X), S.side = Ji) : or(S, U, X);
    }
    this.compile = function(S, U, Y = null) {
      Y === null && (Y = S), q !== null && q.renderStart(S, U, Y), b = B.get(Y), b.init(U), w.push(b), Y.traverseVisible(function(j) {
        j.isLight && j.layers.test(U.layers) && (b.pushLight(j), j.castShadow && b.pushShadow(j));
      }), S !== Y && S.traverseVisible(function(j) {
        j.isLight && j.layers.test(U.layers) && (b.pushLight(j), j.castShadow && b.pushShadow(j));
      }), b.setupLights(), q !== null && q.updateLights(b.state.lightsArray), Yt = this.localClippingEnabled, gt = Q.init(this.clippingPlanes, Yt), gt === !0 && Q.setGlobalState(this.clippingPlanes, U), q !== null && Se.render(b.state.shadowsArray, Y, U);
      const X = /* @__PURE__ */ new Set();
      return S.traverse(function(j) {
        if (!(j.isMesh || j.isPoints || j.isLine || j.isSprite)) return;
        const oe = j.material;
        if (oe) if (Array.isArray(oe)) for (let ye = 0; ye < oe.length; ye++) {
          const ge = oe[ye];
          Jn(ge, Y, U, j), X.add(ge);
        }
        else Jn(oe, Y, U, j), X.add(oe);
      }), b = w.pop(), q !== null && q.renderEnd(), X;
    }, this.compileAsync = function(S, U, Y = null) {
      const X = this.compile(S, U, Y);
      return new Promise((j) => {
        function oe() {
          if (X.forEach(function(ye) {
            const ge = Oe.get(ye).currentProgram;
            (ge === void 0 || ge.isReady()) && X.delete(ye);
          }), X.size === 0) {
            j(S);
            return;
          }
          setTimeout(oe, 10);
        }
        ht.get("KHR_parallel_shader_compile") !== null ? oe() : setTimeout(oe, 10);
      });
    };
    let Zr = null;
    function Zn(S) {
      Zr && Zr(S);
    }
    function Qn() {
      Ai.stop();
    }
    function ea() {
      Ai.start();
    }
    const Ai = new Rd();
    Ai.setAnimationLoop(Zn), typeof self < "u" && Ai.setContext(self), this.setAnimationLoop = function(S) {
      Zr = S, Ee.setAnimationLoop(S), S === null ? Ai.stop() : Ai.start();
    }, Ee.addEventListener("sessionstart", Qn), Ee.addEventListener("sessionend", ea), this.render = function(S, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (G === !0) return;
      q !== null && q.renderStart(S, U);
      const Y = Ee.enabled === !0 && Ee.isPresenting === !0, X = k !== null && (D === null || Y) && k.begin(L, D);
      if (S.matrixWorldAutoUpdate === !0 && S.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), Ee.enabled === !0 && Ee.isPresenting === !0 && (k === null || k.isCompositing() === !1) && (Ee.cameraAutoUpdate === !0 && Ee.updateCamera(U), U = Ee.getCamera()), S.isScene === !0 && S.onBeforeRender(L, S, U, D), b = B.get(S, w.length), b.init(U), b.state.textureUnits = ze.getTextureUnits(), w.push(b), ct.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), U.isArrayCamera ? zt.setFromArrayCamera(U) : Et.setFromProjectionMatrix(ct, Ri, U.reversedDepth), Yt = this.localClippingEnabled, gt = Q.init(this.clippingPlanes, Yt), E = de.get(S, _.length), E.init(), _.push(E), this.info.render.frame++, Ee.enabled === !0 && Ee.isPresenting === !0) {
        const oe = L.xr.getDepthSensingMesh();
        oe !== null && Pr(oe, U, -1 / 0, L.sortObjects);
      }
      Pr(S, U, 0, L.sortObjects), E.finish(), q !== null && q.updateLights(b.state.lightsArray), L.sortObjects === !0 && E.sort(Ce, rt), $t = Ee.enabled === !1 || Ee.isPresenting === !1 || Ee.hasDepthSensing() === !1, $t && Re.addToRenderList(E, S), this.info.autoReset === !0 && this.info.reset(), gt === !0 && Q.beginShadows();
      const j = b.state.shadowsArray;
      if (Se.render(j, S, U), gt === !0 && Q.endShadows(), (X && k.hasRenderPass()) === !1) {
        const oe = E.opaque, ye = E.transmissive;
        if (b.setupLights(), U.isArrayCamera) {
          const ge = U.cameras;
          if (ye.length > 0) for (let Te = 0, Be = ge.length; Te < Be; Te++) {
            const Ve = ge[Te];
            ia(oe, ye, S, Ve);
          }
          $t && Re.render(S);
          for (let Te = 0, Be = ge.length; Te < Be; Te++) {
            const Ve = ge[Te];
            ta(E, S, Ve, Ve.viewport);
          }
        } else ye.length > 0 && ia(oe, ye, S, U), $t && Re.render(S), ta(E, S, U);
      }
      D !== null && H === 0 && (ze.updateMultisampleRenderTarget(D), ze.updateRenderTargetMipmap(D)), X && k.end(L), S.isScene === !0 && S.onAfterRender(L, S, U), Me.resetDefaultState(), N = -1, K = null, w.pop(), w.length > 0 ? (b = w[w.length - 1], ze.setTextureUnits(b.state.textureUnits), gt === !0 && Q.setGlobalState(L.clippingPlanes, b.state.camera)) : b = null, _.pop(), _.length > 0 ? E = _[_.length - 1] : E = null, q !== null && q.renderEnd();
    };
    function Pr(S, U, Y, X) {
      if (S.visible === !1) return;
      if (S.layers.test(U.layers)) {
        if (S.isGroup) Y = S.renderOrder;
        else if (S.isLOD) S.autoUpdate === !0 && S.update(U);
        else if (S.isLight) b.pushLight(S), S.castShadow && b.pushShadow(S);
        else if (S.isSprite) {
          const oe = U.isArrayCamera ? zt : Et;
          if (!S.frustumCulled || S.intersectsFrustum(oe)) {
            X && Tt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ct);
            const ye = ee.update(S), ge = S.material;
            ge.visible && E.push(S, ye, ge, Y, Tt.z, null, U);
          }
        } else if (S.isMesh || S.isLine || S.isPoints) {
          const oe = U.isArrayCamera ? zt : Et;
          if (!S.frustumCulled || S.intersectsFrustum(oe)) {
            const ye = ee.update(S), ge = S.material;
            if (X && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), Tt.copy(S.boundingSphere.center)) : (ye.boundingSphere === null && ye.computeBoundingSphere(), Tt.copy(ye.boundingSphere.center)), Tt.applyMatrix4(S.matrixWorld).applyMatrix4(ct)), Array.isArray(ge)) {
              const Te = ye.groups;
              for (let Be = 0, Ve = Te.length; Be < Ve; Be++) {
                const tt = Te[Be], Le = ge[tt.materialIndex];
                Le && Le.visible && E.push(S, ye, Le, Y, Tt.z, tt, U);
              }
            } else ge.visible && E.push(S, ye, ge, Y, Tt.z, null, U);
          }
        }
      }
      const j = S.children;
      for (let oe = 0, ye = j.length; oe < ye; oe++) Pr(j[oe], U, Y, X);
    }
    function ta(S, U, Y, X) {
      const { opaque: j, transmissive: oe, transparent: ye } = S;
      b.setupLightsView(Y), gt === !0 && Q.setGlobalState(L.clippingPlanes, Y), X && ce.viewport(he.copy(X)), j.length > 0 && Lr(j, U, Y), oe.length > 0 && Lr(oe, U, Y), ye.length > 0 && Lr(ye, U, Y), ce.buffers.depth.setTest(!0), ce.buffers.depth.setMask(!0), ce.buffers.color.setMask(!0), ce.setPolygonOffset(!1);
    }
    function ia(S, U, Y, X) {
      if ((Y.isScene === !0 ? Y.overrideMaterial : null) !== null) return;
      if (b.state.transmissionRenderTarget[X.id] === void 0) {
        const tt = ht.has("EXT_color_buffer_half_float") || ht.has("EXT_color_buffer_float");
        b.state.transmissionRenderTarget[X.id] = new _i(1, 1, { generateMipmaps: !0, type: tt ? Bi : ui, minFilter: Gn, samples: Math.max(4, ut.samples), stencilBuffer: a, resolveDepthBuffer: !1, resolveStencilBuffer: !1, storeMultisampledDepthBuffer: !1, storeMultisampledStencilBuffer: !1, colorSpace: Qe.workingColorSpace });
      }
      const j = b.state.transmissionRenderTarget[X.id], oe = X.viewport || he;
      j.setSize(oe.z * L.transmissionResolutionScale, oe.w * L.transmissionResolutionScale);
      const ye = L.getRenderTarget(), ge = L.getActiveCubeFace(), Te = L.getActiveMipmapLevel();
      L.setRenderTarget(j), L.getClearColor(Z), ue = L.getClearAlpha(), ue < 1 && L.setClearColor(16777215, 0.5), L.clear(), $t && Re.render(Y);
      const Be = L.toneMapping;
      L.toneMapping = ir;
      const Ve = X.viewport;
      if (X.viewport !== void 0 && (X.viewport = void 0), b.setupLightsView(X), gt === !0 && Q.setGlobalState(L.clippingPlanes, X), Lr(S, Y, X), ze.updateMultisampleRenderTarget(j), ze.updateRenderTargetMipmap(j), ht.has("WEBGL_multisampled_render_to_texture") === !1) {
        let tt = !1;
        for (let Le = 0, nt = U.length; Le < nt; Le++) {
          const Mt = U[Le], { object: dt, geometry: ft, material: yt, group: De } = Mt;
          if (yt.side === Ji && dt.layers.test(X.layers)) {
            const Zt = yt.side;
            yt.side = ri, yt.needsUpdate = !0, ra(dt, Y, X, ft, yt, De), yt.side = Zt, yt.needsUpdate = !0, tt = !0;
          }
        }
        tt === !0 && (ze.updateMultisampleRenderTarget(j), ze.updateRenderTargetMipmap(j));
      }
      L.setRenderTarget(ye, ge, Te), L.setClearColor(Z, ue), Ve !== void 0 && (X.viewport = Ve), L.toneMapping = Be;
    }
    function Lr(S, U, Y) {
      const X = U.isScene === !0 ? U.overrideMaterial : null;
      for (let j = 0, oe = S.length; j < oe; j++) {
        const ye = S[j], { object: ge, geometry: Te, group: Be } = ye;
        let Ve = ye.material;
        Ve.allowOverride === !0 && X !== null && (Ve = X), ge.layers.test(Y.layers) && ra(ge, U, Y, Te, Ve, Be);
      }
    }
    function ra(S, U, Y, X, j, oe) {
      q !== null && j.isNodeMaterial && q.setObject(S, j), S.onBeforeRender(L, U, Y, X, j, oe), S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix), j.onBeforeRender(L, U, Y, X, S, oe), j.transparent === !0 && j.side === Ji && j.forceSinglePass === !1 ? (j.side = ri, j.needsUpdate = !0, L.renderBufferDirect(Y, U, X, j, S, oe), j.side = Xr, j.needsUpdate = !0, L.renderBufferDirect(Y, U, X, j, S, oe), j.side = Ji) : L.renderBufferDirect(Y, U, X, j, S, oe), S.onAfterRender(L, U, Y, X, j, oe);
    }
    function na(S) {
      let U = 0;
      for (const Y of S) Y.texture !== null && U++;
      return U;
    }
    function or(S, U, Y) {
      U.isScene !== !0 && (U = Bt);
      const X = Oe.get(S), j = b.state.lights, oe = b.state.shadowsArray, ye = j.state.version, ge = J.getParameters(S, j.state, oe, U, Y, b.state.lightProbeGridArray), Te = J.getProgramCacheKey(ge);
      let Be = X.programs;
      X.environment = S.isMeshStandardMaterial || S.isMeshLambertMaterial || S.isMeshPhongMaterial ? U.environment : null, X.fog = U.fog;
      const Ve = S.isMeshStandardMaterial || S.isMeshLambertMaterial && !S.envMap || S.isMeshPhongMaterial && !S.envMap;
      X.envMap = T.get(S.envMap || X.environment, Ve), X.envMapRotation = X.environment !== null && S.envMap === null ? U.environmentRotation : S.envMapRotation, Be === void 0 && (S.addEventListener("dispose", Ye), Be = /* @__PURE__ */ new Map(), X.programs = Be, X.programVariants = /* @__PURE__ */ new Map());
      let tt = Be.get(Te);
      if (tt !== void 0) {
        if (X.currentProgram === tt && X.lightsStateVersion === ye) return O(S, ge), tt;
      } else ge.uniforms = J.getUniforms(S), q !== null && S.isNodeMaterial && q.build(S, Y, ge), S.onBeforeCompile(ge, L), tt = J.acquireProgram(ge, Te), Be.set(Te, tt), X.uniforms = ge.uniforms;
      const Le = X.uniforms;
      return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === !0) && (Le.clippingPlanes = Q.uniform), O(S, ge), X.needsLights = ki(S), X.lightsStateVersion = ye, X.needsLights && (Le.ambientLightColor.value = j.state.ambient, Le.sunLights.value = j.state.sun, Le.sunLightShadows.value = j.state.sunShadow, Le.directionalLights.value = j.state.directional, Le.directionalLightShadows.value = j.state.directionalShadow, Le.spotLights.value = j.state.spot, Le.spotLightShadows.value = j.state.spotShadow, Le.rectAreaLights.value = j.state.rectArea, Le.ltc_1.value = j.state.rectAreaLTC1, Le.ltc_2.value = j.state.rectAreaLTC2, Le.pointLights.value = j.state.point, Le.pointLightShadows.value = j.state.pointShadow, Le.hemisphereLights.value = j.state.hemi, Le.sunShadowMatrix.value = j.state.sunShadowMatrix, Le.sunShadowCascade.value = j.state.sunShadowCascade, Le.directionalShadowMatrix.value = j.state.directionalShadowMatrix, Le.spotLightMatrix.value = j.state.spotLightMatrix, Le.spotLightMap.value = j.state.spotLightMap, Le.pointShadowMatrix.value = j.state.pointShadowMatrix), X.numLightProbeGrids = na(b.state.lightProbeGridArray), X.currentProgram = tt, X.uniformsList = null, tt;
    }
    function aa(S, U, Y, X, j) {
      const oe = Oe.get(S), ye = oe.currentProgram.id + "," + X + "," + j;
      let ge = oe.programVariants.get(ye);
      return ge === void 0 ? (ge = or(S, U, Y), oe.programVariants.set(ye, ge)) : (oe.currentProgram = ge, oe.uniformsList = null, oe.outputColorSpace = X, oe.toneMapping = j), ge;
    }
    function re(S) {
      if (S.uniformsList === null) {
        const U = S.currentProgram.getUniforms();
        S.uniformsList = Us.seqWithValue(U.seq, S.uniforms);
      }
      return S.uniformsList;
    }
    function O(S, U) {
      const Y = Oe.get(S);
      Y.outputColorSpace = U.outputColorSpace, Y.batching = U.batching, Y.batchingColor = U.batchingColor, Y.instancing = U.instancing, Y.instancingColor = U.instancingColor, Y.instancingMorph = U.instancingMorph, Y.skinning = U.skinning, Y.morphTargets = U.morphTargets, Y.morphNormals = U.morphNormals, Y.morphColors = U.morphColors, Y.morphTargetsCount = U.morphTargetsCount, Y.numClippingPlanes = U.numClippingPlanes, Y.numIntersection = U.numClipIntersection, Y.vertexAlphas = U.vertexAlphas, Y.vertexTangents = U.vertexTangents, Y.toneMapping = U.toneMapping;
    }
    function me(S, U, Y, X, j) {
      U.isScene !== !0 && (U = Bt), ze.resetTextureUnits();
      const oe = U.fog, ye = X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial ? U.environment : null, ge = D === null ? L.outputColorSpace : D.isXRRenderTarget === !0 ? D.texture.colorSpace : Qe.workingColorSpace, Te = X.isMeshStandardMaterial || X.isMeshLambertMaterial && !X.envMap || X.isMeshPhongMaterial && !X.envMap, Be = T.get(X.envMap || ye, Te), Ve = X.vertexColors === !0 && !!Y.attributes.color && Y.attributes.color.itemSize === 4, tt = !!Y.attributes.tangent && (!!X.normalMap || X.anisotropy > 0), Le = !!Y.morphAttributes.position, nt = !!Y.morphAttributes.normal, Mt = !!Y.morphAttributes.color;
      let dt = ir;
      X.toneMapped && (D === null || D.isXRRenderTarget === !0) && (dt = L.toneMapping);
      const ft = Y.morphAttributes.position || Y.morphAttributes.normal || Y.morphAttributes.color, yt = ft !== void 0 ? ft.length : 0, De = Oe.get(X), Zt = b.state.lights;
      if (gt === !0 && (Yt === !0 || S !== K)) {
        const pt = S === K && X.id === N;
        Q.setState(X, S, pt);
      }
      let Dr = !1, Nr = !1;
      X.version === De.__version ? De.needsLights && De.lightsStateVersion !== Zt.state.version || j.isBatchedMesh && De.batching === !1 || !j.isBatchedMesh && De.batching === !0 || j.isBatchedMesh && De.batchingColor === !0 && j._colorsTexture === null || j.isBatchedMesh && De.batchingColor === !1 && j._colorsTexture !== null || j.isInstancedMesh && De.instancing === !1 || !j.isInstancedMesh && De.instancing === !0 || j.isSkinnedMesh && De.skinning === !1 || !j.isSkinnedMesh && De.skinning === !0 || j.isInstancedMesh && De.instancingColor === !0 && j.instanceColor === null || j.isInstancedMesh && De.instancingColor === !1 && j.instanceColor !== null || j.isInstancedMesh && De.instancingMorph === !0 && j.morphTexture === null || j.isInstancedMesh && De.instancingMorph === !1 && j.morphTexture !== null || De.envMap !== Be || X.fog === !0 && De.fog !== oe || De.numClippingPlanes !== void 0 && (De.numClippingPlanes !== Q.numPlanes || De.numIntersection !== Q.numIntersection) || De.vertexAlphas !== Ve || De.vertexTangents !== tt || De.morphTargets !== Le || De.morphNormals !== nt || De.morphColors !== Mt || De.morphTargetsCount !== yt || De.numLightProbeGrids !== na(b.state.lightProbeGridArray) ? Dr = !0 : (De.outputColorSpace !== ge || De.toneMapping !== dt) && (Nr = !0) : (Dr = !0, De.__version = X.version);
      let kt = De.currentProgram;
      (Dr === !0 || Nr === !0) && (kt = Nr === !0 ? aa(X, U, j, ge, dt) : or(X, U, j), q && X.isNodeMaterial && q.onUpdateProgram(X, kt, De));
      let ja = !1, lr = !1, Ur = !1;
      const it = kt.getUniforms(), Ut = De.uniforms;
      if (ce.useProgram(kt.program) && (ja = !0, lr = !0, Ur = !0), X.id !== N && (N = X.id, lr = !0), ja || K !== S) {
        ce.buffers.depth.getReversed() && S.reversedDepth !== !0 && (S._reversedDepth = !0, S.updateProjectionMatrix()), it.setValue(F, "projectionMatrix", S.projectionMatrix), it.setValue(F, "viewMatrix", S.matrixWorldInverse);
        const pt = it.map.cameraPosition;
        pt !== void 0 && pt.setValue(F, ei.setFromMatrixPosition(S.matrixWorld)), ut.logarithmicDepthBuffer && it.setValue(F, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)), (X.isMeshPhongMaterial || X.isMeshToonMaterial || X.isMeshLambertMaterial || X.isMeshBasicMaterial || X.isMeshStandardMaterial || X.isShaderMaterial) && it.setValue(F, "isOrthographic", S.isOrthographicCamera === !0), K !== S && (K = S, lr = !0, Ur = !0);
      }
      if (De.needsLights && (Zt.state.sunShadowMap.length > 0 && it.setValue(F, "sunShadowMap", Zt.state.sunShadowMap, ze), Zt.state.directionalShadowMap.length > 0 && it.setValue(F, "directionalShadowMap", Zt.state.directionalShadowMap, ze), Zt.state.spotShadowMap.length > 0 && it.setValue(F, "spotShadowMap", Zt.state.spotShadowMap, ze), Zt.state.pointShadowMap.length > 0 && it.setValue(F, "pointShadowMap", Zt.state.pointShadowMap, ze)), j.isSkinnedMesh) {
        it.setOptional(F, j, "bindMatrix"), it.setOptional(F, j, "bindMatrixInverse");
        const pt = j.skeleton;
        pt && (pt.boneTexture === null && pt.computeBoneTexture(), it.setValue(F, "boneTexture", pt.boneTexture, ze));
      }
      j.isBatchedMesh && (it.setOptional(F, j, "batchingTexture"), it.setValue(F, "batchingTexture", j._matricesTexture, ze), it.setOptional(F, j, "batchingIdTexture"), it.setValue(F, "batchingIdTexture", j._indirectTexture, ze), it.setOptional(F, j, "batchingColorTexture"), j._colorsTexture !== null && it.setValue(F, "batchingColorTexture", j._colorsTexture, ze));
      const xi = Y.morphAttributes;
      if ((xi.position !== void 0 || xi.normal !== void 0 || xi.color !== void 0) && C.update(j, Y, kt), (lr || De.receiveShadow !== j.receiveShadow) && (De.receiveShadow = j.receiveShadow, it.setValue(F, "receiveShadow", j.receiveShadow)), (X.isMeshStandardMaterial || X.isMeshLambertMaterial || X.isMeshPhongMaterial) && X.envMap === null && U.environment !== null && (Ut.envMapIntensity.value = U.environmentIntensity), Ut.dfgLUT !== void 0 && (Ut.dfgLUT.value = Fx()), lr) {
        if (it.setValue(F, "toneMappingExposure", L.toneMappingExposure), De.needsLights && It(Ut, Ur), oe && X.fog === !0 && pe.refreshFogUniforms(Ut, oe), pe.refreshMaterialUniforms(Ut, X, ve, Ie, b.state.transmissionRenderTarget[S.id]), De.needsLights && De.numLightProbeGrids > 0) {
          const pt = M;
          let Gt = 0;
          for (const Ci of b.state.lightProbeGridArray) Ci.texture !== null && (pt.textures[Gt] = Ci.texture, pt.min[Gt] = Ci.boundingBox.min, pt.max[Gt] = Ci.boundingBox.max, pt.resolution[Gt] = Ci.resolution, pt.intensity[Gt] = Ci.intensity, Gt++);
          for (const Ci in pt) pt[Ci].length = Gt;
          Ut.probesSH.value = pt.textures, Ut.probesMin.value = pt.min, Ut.probesMax.value = pt.max, Ut.probesResolution.value = pt.resolution, Ut.probesIntensity.value = pt.intensity;
        }
        Us.upload(F, re(De), Ut, ze);
      }
      if (X.isShaderMaterial && X.uniformsNeedUpdate === !0 && (Us.upload(F, re(De), Ut, ze), X.uniformsNeedUpdate = !1), X.isSpriteMaterial && it.setValue(F, "center", j.center), it.setValue(F, "modelViewMatrix", j.modelViewMatrix), it.setValue(F, "normalMatrix", j.normalMatrix), it.setValue(F, "modelMatrix", j.matrixWorld), X.uniformsGroups !== void 0) {
        const pt = X.uniformsGroups;
        for (let Gt = 0, Ci = pt.length; Gt < Ci; Gt++) {
          const Wc = pt[Gt];
          fe.update(Wc, kt), fe.bind(Wc, kt);
        }
      }
      return kt;
    }
    function It(S, U) {
      S.ambientLightColor.needsUpdate = U, S.sunLights.needsUpdate = U, S.sunLightShadows.needsUpdate = U, S.directionalLights.needsUpdate = U, S.directionalLightShadows.needsUpdate = U, S.pointLights.needsUpdate = U, S.pointLightShadows.needsUpdate = U, S.spotLights.needsUpdate = U, S.spotLightShadows.needsUpdate = U, S.rectAreaLights.needsUpdate = U, S.hemisphereLights.needsUpdate = U;
    }
    function ki(S) {
      return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return z;
    }, this.getActiveMipmapLevel = function() {
      return H;
    }, this.getRenderTarget = function() {
      return D;
    }, this.setRenderTargetTextures = function(S, U, Y) {
      const X = Oe.get(S);
      X.__autoAllocateDepthBuffer = S.resolveDepthBuffer === !1, X.__autoAllocateDepthBuffer === !1 && (X.__useRenderToTexture = !1), Oe.get(S.texture).__webglTexture = U, Oe.get(S.depthTexture).__webglTexture = X.__autoAllocateDepthBuffer ? void 0 : Y, X.__hasExternalTextures = !0;
    }, this.setRenderTargetFramebuffer = function(S, U) {
      const Y = Oe.get(S);
      Y.__webglFramebuffer = U, Y.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(S, U = 0, Y = 0) {
      D = S, z = U, H = Y;
      let X = null, j = !1, oe = !1;
      if (S) {
        const ye = Oe.get(S);
        if (ye.__useDefaultFramebuffer !== void 0) {
          ce.bindFramebuffer(F.FRAMEBUFFER, ye.__webglFramebuffer), he.copy(S.viewport), xe.copy(S.scissor), ke = S.scissorTest, ce.viewport(he), ce.scissor(xe), ce.setScissorTest(ke), N = -1;
          return;
        } else if (ye.__webglFramebuffer === void 0) ze.setupRenderTarget(S);
        else if (ye.__hasExternalTextures) ze.rebindTextures(S, Oe.get(S.texture).__webglTexture, Oe.get(S.depthTexture).__webglTexture);
        else if (S.depthBuffer) {
          const Be = S.depthTexture;
          if (ye.__boundDepthTexture !== Be) {
            if (Be !== null && Oe.has(Be) && (S.width !== Be.image.width || S.height !== Be.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            ze.setupDepthRenderbuffer(S);
          }
        }
        const ge = S.texture;
        (ge.isData3DTexture || ge.isDataArrayTexture || ge.isCompressedArrayTexture) && (oe = !0);
        const Te = Oe.get(S).__webglFramebuffer;
        S.isWebGLCubeRenderTarget ? (Array.isArray(Te[U]) ? X = Te[U][Y] : X = Te[U], j = !0) : S.samples > 0 && ze.useMultisampledRTT(S) === !1 ? X = Oe.get(S).__webglMultisampledFramebuffer : Array.isArray(Te) ? X = Te[Y] : X = Te, he.copy(S.viewport), xe.copy(S.scissor), ke = S.scissorTest;
      } else he.copy(Ge).multiplyScalar(ve).round(), xe.copy(je).multiplyScalar(ve).round(), ke = Ct;
      if (Y !== 0 && (X = I), ce.bindFramebuffer(F.FRAMEBUFFER, X) && ce.drawBuffers(S, X), ce.viewport(he), ce.scissor(xe), ce.setScissorTest(ke), j) {
        const ye = Oe.get(S.texture);
        F.framebufferTexture2D(F.FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_CUBE_MAP_POSITIVE_X + U, ye.__webglTexture, Y);
      } else if (oe) {
        const ye = U;
        for (let ge = 0; ge < S.textures.length; ge++) {
          const Te = Oe.get(S.textures[ge]);
          F.framebufferTextureLayer(F.FRAMEBUFFER, F.COLOR_ATTACHMENT0 + ge, Te.__webglTexture, Y, ye);
        }
      } else if (S !== null && Y !== 0) {
        const ye = Oe.get(S.texture);
        F.framebufferTexture2D(F.FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_2D, ye.__webglTexture, Y);
      }
      N = -1;
    };
    function sa(S) {
      const U = Oe.get(S);
      return (U.__readFormat !== S.format || U.__readType !== S.type) && (U.__readFormat = S.format, U.__readType = S.type, U.__formatReadable = ut.textureFormatReadable(S.format), U.__typeReadable = ut.textureTypeReadable(S.type)), U;
    }
    this.readRenderTargetPixels = function(S, U, Y, X, j, oe, ye, ge = 0) {
      if (!(S && S.isWebGLRenderTarget)) {
        at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Te = Oe.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && ye !== void 0 && (Te = Te[ye]), Array.isArray(Te) && (Te = Te[0]), Te) {
        const Be = ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);
        ce.bindFramebuffer(F.READ_FRAMEBUFFER, Te);
        try {
          const Ve = S.textures[ge], tt = Ve.format, Le = Ve.type;
          S.textures.length > 1 && F.readBuffer(F.COLOR_ATTACHMENT0 + ge);
          const nt = sa(Ve);
          if (nt.__formatReadable === !1) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (nt.__typeReadable === !1) {
            at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= S.width - X && Y >= 0 && Y <= S.height - j && F.readPixels(U, Y, X, j, se.convert(tt), se.convert(Le), oe);
        } finally {
          ce.bindFramebuffer(F.READ_FRAMEBUFFER, Be);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(S, U, Y, X, j, oe, ye, ge = 0) {
      if (!(S && S.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Te = Oe.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && ye !== void 0 && (Te = Te[ye]), Array.isArray(Te) && (Te = Te[0]), Te) if (U >= 0 && U <= S.width - X && Y >= 0 && Y <= S.height - j) {
        const Be = ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);
        ce.bindFramebuffer(F.READ_FRAMEBUFFER, Te);
        const Ve = S.textures[ge], tt = Ve.format, Le = Ve.type;
        S.textures.length > 1 && F.readBuffer(F.COLOR_ATTACHMENT0 + ge);
        const nt = sa(Ve);
        if (nt.__formatReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (nt.__typeReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        const Mt = F.createBuffer();
        F.bindBuffer(F.PIXEL_PACK_BUFFER, Mt), F.bufferData(F.PIXEL_PACK_BUFFER, oe.byteLength, F.STREAM_READ), F.readPixels(U, Y, X, j, se.convert(tt), se.convert(Le), 0), F.bindBuffer(F.PIXEL_PACK_BUFFER, null), ce.bindFramebuffer(F.READ_FRAMEBUFFER, Be);
        const dt = F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return F.flush(), await am(F, dt, 4), F.bindBuffer(F.PIXEL_PACK_BUFFER, Mt), F.getBufferSubData(F.PIXEL_PACK_BUFFER, 0, oe), F.bindBuffer(F.PIXEL_PACK_BUFFER, null), F.deleteBuffer(Mt), F.deleteSync(dt), oe;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(S, U = null, Y = 0) {
      const X = Math.pow(2, -Y), j = Math.floor(S.image.width * X), oe = Math.floor(S.image.height * X), ye = U !== null ? U.x : 0, ge = U !== null ? U.y : 0;
      ze.setTexture2D(S, 0), ce.activeTexture(F.TEXTURE0), F.copyTexSubImage2D(F.TEXTURE_2D, Y, 0, 0, ye, ge, j, oe), ce.unbindTexture();
    }, this.copyTextureToTexture = function(S, U, Y = null, X = null, j = 0, oe = 0) {
      let ye, ge, Te, Be, Ve, tt, Le, nt, Mt;
      const dt = S.isCompressedTexture ? S.mipmaps[oe] : S.image;
      if (Y !== null) ye = Y.max.x - Y.min.x, ge = Y.max.y - Y.min.y, Te = Y.isBox3 ? Y.max.z - Y.min.z : 1, Be = Y.min.x, Ve = Y.min.y, tt = Y.isBox3 ? Y.min.z : 0;
      else {
        const it = Math.pow(2, -j);
        ye = Math.floor(S.width * it), ge = Math.floor(S.height * it), S.isDataArrayTexture ? Te = dt.depth : S.isData3DTexture ? Te = Math.floor(dt.depth * it) : Te = 1, Be = 0, Ve = 0, tt = 0;
      }
      X !== null ? (Le = X.x, nt = X.y, Mt = X.z) : (Le = 0, nt = 0, Mt = 0);
      const ft = se.convert(U.format), yt = se.convert(U.type);
      let De;
      U.isData3DTexture ? (ze.setTexture3D(U, 0), De = F.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (ze.setTexture2DArray(U, 0), De = F.TEXTURE_2D_ARRAY) : (ze.setTexture2D(U, 0), De = F.TEXTURE_2D), ce.activeTexture(F.TEXTURE0), ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL, U.flipY), ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), ce.pixelStorei(F.UNPACK_ALIGNMENT, U.unpackAlignment);
      const Zt = ce.getParameter(F.UNPACK_ROW_LENGTH), Dr = ce.getParameter(F.UNPACK_IMAGE_HEIGHT), Nr = ce.getParameter(F.UNPACK_SKIP_PIXELS), kt = ce.getParameter(F.UNPACK_SKIP_ROWS), ja = ce.getParameter(F.UNPACK_SKIP_IMAGES);
      ce.pixelStorei(F.UNPACK_ROW_LENGTH, dt.width), ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT, dt.height), ce.pixelStorei(F.UNPACK_SKIP_PIXELS, Be), ce.pixelStorei(F.UNPACK_SKIP_ROWS, Ve), ce.pixelStorei(F.UNPACK_SKIP_IMAGES, tt);
      const lr = S.isDataArrayTexture || S.isData3DTexture, Ur = U.isDataArrayTexture || U.isData3DTexture;
      if (S.isDepthTexture) {
        const it = Oe.get(S), Ut = Oe.get(U), xi = Oe.get(it.__renderTarget), pt = Oe.get(Ut.__renderTarget);
        ce.bindFramebuffer(F.READ_FRAMEBUFFER, xi.__webglFramebuffer), ce.bindFramebuffer(F.DRAW_FRAMEBUFFER, pt.__webglFramebuffer);
        for (let Gt = 0; Gt < Te; Gt++) lr && (F.framebufferTextureLayer(F.READ_FRAMEBUFFER, F.COLOR_ATTACHMENT0, Oe.get(S).__webglTexture, j, tt + Gt), F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER, F.COLOR_ATTACHMENT0, Oe.get(U).__webglTexture, oe, Mt + Gt)), F.blitFramebuffer(Be, Ve, Be + ye, Ve + ge, Le, nt, Le + ye, nt + ge, F.DEPTH_BUFFER_BIT, F.NEAREST);
        ce.bindFramebuffer(F.READ_FRAMEBUFFER, null), ce.bindFramebuffer(F.DRAW_FRAMEBUFFER, null);
      } else if (j !== 0 || S.isRenderTargetTexture || Oe.has(S)) {
        const it = Oe.get(S), Ut = Oe.get(U);
        ce.bindFramebuffer(F.READ_FRAMEBUFFER, W), ce.bindFramebuffer(F.DRAW_FRAMEBUFFER, A);
        for (let xi = 0; xi < Te; xi++) lr ? F.framebufferTextureLayer(F.READ_FRAMEBUFFER, F.COLOR_ATTACHMENT0, it.__webglTexture, j, tt + xi) : F.framebufferTexture2D(F.READ_FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_2D, it.__webglTexture, j), Ur ? F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER, F.COLOR_ATTACHMENT0, Ut.__webglTexture, oe, Mt + xi) : F.framebufferTexture2D(F.DRAW_FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_2D, Ut.__webglTexture, oe), j !== 0 ? F.blitFramebuffer(Be, Ve, Be + ye, Ve + ge, Le, nt, Le + ye, nt + ge, F.COLOR_BUFFER_BIT, F.NEAREST) : Ur ? F.copyTexSubImage3D(De, oe, Le, nt, Mt + xi, Be, Ve, ye, ge) : F.copyTexSubImage2D(De, oe, Le, nt, Be, Ve, ye, ge);
        ce.bindFramebuffer(F.READ_FRAMEBUFFER, null), ce.bindFramebuffer(F.DRAW_FRAMEBUFFER, null);
      } else Ur ? S.isDataTexture || S.isData3DTexture ? F.texSubImage3D(De, oe, Le, nt, Mt, ye, ge, Te, ft, yt, dt.data) : U.isCompressedArrayTexture ? F.compressedTexSubImage3D(De, oe, Le, nt, Mt, dt.width, dt.height, Te, ft, dt.data) : F.texSubImage3D(De, oe, Le, nt, Mt, ye, ge, Te, ft, yt, dt) : S.isDataTexture ? F.texSubImage2D(F.TEXTURE_2D, oe, Le, nt, ye, ge, ft, yt, dt.data) : S.isCompressedTexture ? F.compressedTexSubImage2D(F.TEXTURE_2D, oe, Le, nt, dt.width, dt.height, ft, dt.data) : F.texSubImage2D(F.TEXTURE_2D, oe, Le, nt, ye, ge, ft, yt, dt);
      ce.pixelStorei(F.UNPACK_ROW_LENGTH, Zt), ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT, Dr), ce.pixelStorei(F.UNPACK_SKIP_PIXELS, Nr), ce.pixelStorei(F.UNPACK_SKIP_ROWS, kt), ce.pixelStorei(F.UNPACK_SKIP_IMAGES, ja), oe === 0 && U.generateMipmaps === !0 && U.mipmapsAutoUpdate === !0 && F.generateMipmap(De), ce.unbindTexture();
    }, this.initRenderTarget = function(S) {
      Oe.get(S).__webglFramebuffer === void 0 && ze.setupRenderTarget(S);
    }, this.initTexture = function(S) {
      S.isCubeTexture ? ze.setTextureCube(S, 0) : S.isData3DTexture ? ze.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? ze.setTexture2DArray(S, 0) : ze.setTexture2D(S, 0), ce.unbindTexture();
    }, this.resetState = function() {
      z = 0, H = 0, D = null, ce.reset(), Me.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return Ri;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = Qe._getDrawingBufferColorSpace(e), t.unpackColorSpace = Qe._getUnpackColorSpace();
  }
}
const $o = { enabled: !1, files: {}, add: function(i, e) {
  this.enabled !== !1 && (nu(i) || (this.files[i] = e));
}, get: function(i) {
  if (this.enabled !== !1 && !nu(i)) return this.files[i];
}, remove: function(i) {
  delete this.files[i];
}, clear: function() {
  this.files = {};
} };
function nu(i) {
  try {
    const e = i.slice(i.indexOf(":") + 1);
    return new URL(e).protocol === "blob:";
  } catch {
    return !1;
  }
}
class Bx {
  constructor(e, t, r) {
    const n = this;
    let a = !1, s = 0, o = 0, c;
    const l = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = r, this._abortController = null, this.itemStart = function(h) {
      o++, a === !1 && n.onStart !== void 0 && n.onStart(h, s, o), a = !0;
    }, this.itemEnd = function(h) {
      s++, n.onProgress !== void 0 && n.onProgress(h, s, o), s === o && (a = !1, n.onLoad !== void 0 && n.onLoad());
    }, this.itemError = function(h) {
      n.onError !== void 0 && n.onError(h);
    }, this.resolveURL = function(h) {
      return h = h.normalize("NFC"), c ? c(h) : h;
    }, this.setURLModifier = function(h) {
      return c = h, this;
    }, this.addHandler = function(h, u) {
      return l.push(h, u), this;
    }, this.removeHandler = function(h) {
      const u = l.indexOf(h);
      return u !== -1 && l.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, f = l.length; u < f; u += 2) {
        const v = l[u], m = l[u + 1];
        if (v.global && (v.lastIndex = 0), v.test(h)) return m;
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
const kx = new Bx();
class Uc {
  constructor(e) {
    this.manager = e !== void 0 ? e : kx, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {}, this.priority = "auto", this.cache = "default", typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  load() {
  }
  loadAsync(e, t) {
    const r = this;
    return new Promise(function(n, a) {
      r.load(e, n, t, a);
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
Uc.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const pn = /* @__PURE__ */ new WeakMap();
class Gx extends Uc {
  constructor(e) {
    super(e);
  }
  load(e, t, r, n) {
    this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const a = this, s = $o.get(`image:${e}`);
    if (s !== void 0) {
      if (s.complete === !0) a.manager.itemStart(e), setTimeout(function() {
        t && t(s), a.manager.itemEnd(e);
      }, 0);
      else {
        let u = pn.get(s);
        u === void 0 && (u = [], pn.set(s, u)), u.push({ onLoad: t, onError: n });
      }
      return s;
    }
    const o = Ia("img");
    function c() {
      h(), t && t(this);
      const u = pn.get(this) || [];
      for (let f = 0; f < u.length; f++) {
        const v = u[f];
        v.onLoad && v.onLoad(this);
      }
      pn.delete(this), a.manager.itemEnd(e);
    }
    function l(u) {
      h(), n && n(u), $o.remove(`image:${e}`);
      const f = pn.get(this) || [];
      for (let v = 0; v < f.length; v++) {
        const m = f[v];
        m.onError && m.onError(u);
      }
      pn.delete(this), a.manager.itemError(e), a.manager.itemEnd(e);
    }
    function h() {
      o.removeEventListener("load", c, !1), o.removeEventListener("error", l, !1);
    }
    return o.addEventListener("load", c, !1), o.addEventListener("error", l, !1), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), $o.add(`image:${e}`, o), a.manager.itemStart(e), o.fetchPriority = this.priority, o.src = e, o;
  }
}
class au extends Uc {
  constructor(e) {
    super(e);
  }
  load(e, t, r, n) {
    const a = new qt(), s = new Gx(this.manager);
    return s.setPriority(this.priority), s.setCache(this.cache), s.setCrossOrigin(this.crossOrigin), s.setPath(this.path), s.load(e, function(o) {
      a.image = o, a.needsUpdate = !0, t !== void 0 && t(a);
    }, r, n), a;
  }
}
class Ic extends Cr {
  constructor(e = 1, t = 32, r = 16, n = 0, a = Math.PI * 2, s = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: r, phiStart: n, phiLength: a, thetaStart: s, thetaLength: o }, t = Math.max(3, Math.floor(t)), r = Math.max(2, Math.floor(r));
    const c = Math.min(s + o, Math.PI);
    let l = 0;
    const h = [], u = new $(), f = new $(), v = [], m = [], g = [], d = [];
    for (let p = 0; p <= r; p++) {
      const y = [], R = p / r, M = s + R * o, E = e * Math.cos(M), b = Math.sqrt(e * e - E * E);
      let _ = 0;
      p === 0 && s === 0 ? _ = 0.5 / t : p === r && c === Math.PI && (_ = -0.5 / t);
      for (let w = 0; w <= t; w++) {
        const k = w / t, L = n + k * a;
        u.x = -b * Math.cos(L), u.y = E, u.z = b * Math.sin(L), m.push(u.x, u.y, u.z), f.copy(u).normalize(), g.push(f.x, f.y, f.z), d.push(k + _, 1 - R), y.push(l++);
      }
      h.push(y);
    }
    for (let p = 0; p < r; p++) for (let y = 0; y < t; y++) {
      const R = h[p][y + 1], M = h[p][y], E = h[p + 1][y], b = h[p + 1][y + 1];
      (p !== 0 || s > 0) && v.push(R, M, b), (p !== r - 1 || c < Math.PI) && v.push(M, E, b);
    }
    this.setIndex(v), this.setAttribute("position", new vi(m, 3)), this.setAttribute("normal", new vi(g, 3)), this.setAttribute("uv", new vi(d, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Ic(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
}
let Oc = class extends ni {
  static registerNode(i) {
    this.prototype._lightNode = i;
  }
  constructor(i, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Ze(i), this.intensity = e;
  }
  copy(i, e) {
    return super.copy(i, e), this.color.copy(i.color), this.intensity = i.intensity, this;
  }
  toJSON(i) {
    const e = super.toJSON(i);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, e;
  }
};
const Ko = new wt(), su = new $(), ou = new $();
class Hx {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.filterNode = null, this.shadowNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Ke(512, 512), this.mapType = ui, this.map = null, this.mapPass = null, this.matrix = new wt(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Oa(), this._frameExtents = new Ke(1, 1), this._viewportCount = 1, this._viewports = [new xt(0, 0, 1, 1)];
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
    su.setFromMatrixPosition(e.matrixWorld), t.position.copy(su), ou.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(ou), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
  }
  _updateMatrix(e, t, r, n) {
    Ko.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), r.setFromProjectionMatrix(Ko, e.coordinateSystem, e.reversedDepth);
    const a = this._frameExtents, s = n ? n.z / a.x : 1, o = n ? n.w / a.y : 1, c = n ? n.x / a.x : 0, l = n ? n.y / a.y : 0;
    e.coordinateSystem === Ua || e.reversedDepth ? t.set(0.5 * s, 0, 0, 0.5 * s + c, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(0.5 * s, 0, 0, 0.5 * s + c, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t.multiply(Ko);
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
class Wx extends Hx {
  constructor() {
    super(new Vt(90, 1, 0.5, 500)), this.isPointLightShadow = !0;
  }
}
let Vx = class extends Oc {
  constructor(i, e, t = 0, r = 2) {
    super(i, e), this.isPointLight = !0, this.type = "PointLight", this.distance = t, this.decay = r, this.shadow = new Wx();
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
}, jx = class extends Oc {
  constructor(i, e) {
    super(i, e), this.isAmbientLight = !0, this.type = "AmbientLight";
  }
};
class Xx extends ar {
  constructor(e, t, r) {
    const n = new Ic(t, 4, 2), a = new Ad({ wireframe: !0, fog: !1, toneMapped: !1 });
    super(n, a), this.light = e, this.color = r, this.type = "PointLightHelper", this.matrix = this.light.matrixWorld, this.matrixAutoUpdate = !1, this.update();
  }
  dispose() {
    super.dispose(), this.geometry.dispose(), this.material.dispose();
  }
  update() {
    this.matrixWorldNeedsUpdate = !0, this.light.updateWorldMatrix(!0, !1), this.color !== void 0 ? this.material.color.set(this.color) : this.material.color.copy(this.light.color);
  }
}
const lu = "188", cu = {};
function qx(i) {
  const e = i[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = i[1];
    t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i;
}
function $d(...i) {
  i = qx(i);
  const e = "THREE." + i.shift();
  {
    const t = i[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
  }
}
function Jo(...i) {
  const e = i.join(" ");
  e in cu || (cu[e] = !0, $d(...i));
}
function fn(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
const Kd = class {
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
    const t = this.x, r = this.y, n = e.elements;
    return this.x = n[0] * t + n[3] * r + n[6], this.y = n[1] * t + n[4] * r + n[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = fn(this.x, e.x, t.x), this.y = fn(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = fn(this.x, e, t), this.y = fn(this.y, e, t), this;
  }
  clampLength(e, t) {
    const r = this.length();
    return this.divideScalar(r || 1).multiplyScalar(fn(r, e, t));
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
    return Math.acos(fn(r, -1, 1));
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
    const r = Math.cos(t), n = Math.sin(t), a = this.x - e.x, s = this.y - e.y;
    return this.x = a * r - s * n + e.x, this.y = a * n + s * r + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
Kd.prototype.isVector2 = !0;
let Yx = Kd;
const Jd = class {
  constructor(e, t, r, n, a, s, o, c, l) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, r, n, a, s, o, c, l);
  }
  set(e, t, r, n, a, s, o, c, l) {
    const h = this.elements;
    return h[0] = e, h[1] = n, h[2] = o, h[3] = t, h[4] = a, h[5] = c, h[6] = r, h[7] = s, h[8] = l, this;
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
    const r = e.elements, n = t.elements, a = this.elements, s = r[0], o = r[3], c = r[6], l = r[1], h = r[4], u = r[7], f = r[2], v = r[5], m = r[8], g = n[0], d = n[3], p = n[6], y = n[1], R = n[4], M = n[7], E = n[2], b = n[5], _ = n[8];
    return a[0] = s * g + o * y + c * E, a[3] = s * d + o * R + c * b, a[6] = s * p + o * M + c * _, a[1] = l * g + h * y + u * E, a[4] = l * d + h * R + u * b, a[7] = l * p + h * M + u * _, a[2] = f * g + v * y + m * E, a[5] = f * d + v * R + m * b, a[8] = f * p + v * M + m * _, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], r = e[1], n = e[2], a = e[3], s = e[4], o = e[5], c = e[6], l = e[7], h = e[8];
    return t * s * h - t * o * l - r * a * h + r * o * c + n * a * l - n * s * c;
  }
  invert() {
    const e = this.elements, t = e[0], r = e[1], n = e[2], a = e[3], s = e[4], o = e[5], c = e[6], l = e[7], h = e[8], u = h * s - o * l, f = o * c - h * a, v = l * a - s * c, m = t * u + r * f + n * v;
    if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const g = 1 / m;
    return e[0] = u * g, e[1] = (n * l - h * r) * g, e[2] = (o * r - n * s) * g, e[3] = f * g, e[4] = (h * t - n * c) * g, e[5] = (n * a - o * t) * g, e[6] = v * g, e[7] = (r * c - l * t) * g, e[8] = (s * t - r * a) * g, this;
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
  setUvTransform(e, t, r, n, a, s, o) {
    const c = Math.cos(a), l = Math.sin(a);
    return this.set(r * c, r * l, -r * (c * s + l * o) + s + e, -n * l, n * c, -n * (-l * s + c * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return Jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Zo.makeScale(e, t)), this;
  }
  rotate(e) {
    return Jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Zo.makeRotation(-e)), this;
  }
  translate(e, t) {
    return Jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Zo.makeTranslation(e, t)), this;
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
    for (let n = 0; n < 9; n++) if (t[n] !== r[n]) return !1;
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
Jd.prototype.isMatrix3 = !0;
let Fc = Jd;
const Zo = new Fc();
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: lu } })), typeof window < "u" && (window.__THREE__ ? $d("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = lu);
const $x = new Fc();
$x.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
const Kx = new Fc();
Kx.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
const hu = { name: "TriangleBlurShader", uniforms: { tDiffuse: { value: null }, delta: { value: new Yx(1, 1) } }, vertexShader: `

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
function Jx(i, e, t = 0.1, r = 1, n = 10) {
  const a = e.image.width, s = e.image.height, o = new Bd(-1, 1, 1, -1, 0, 1), c = new oc(), l = new _i(a, s), h = new _i(a, s), u = Zx(n), f = new Rr({ vertexShader: u.vertexShader, fragmentShader: u.fragmentShader, uniforms: Dd.clone(u.uniforms) });
  f.uniforms.delta.value = new Ke(1, 1);
  const v = new Wa(2, 2), m = new ar(v, f);
  c.add(m);
  let g = e;
  for (; r--; ) f.uniforms.blurTexture.value = g, f.uniforms.delta.value = new Ke(t, 0), i.setRenderTarget(l), i.render(c, o), i.setRenderTarget(null), g = l.texture, f.uniforms.blurTexture.value = g, f.uniforms.delta.value = new Ke(0, t), i.setRenderTarget(h), i.render(c, o), i.setRenderTarget(null), g = h.texture;
  return g;
}
function Zx(i = 10) {
  const { texture: e, ...t } = hu.uniforms, r = { ...hu, name: "TriangleBlurShader2", uniforms: { ...t, blurTexture: { value: null } } };
  return r.fragmentShader = r.fragmentShader.replace("uniform sampler2D texture;", "uniform sampler2D blurTexture;"), r.fragmentShader = r.fragmentShader.replace("texture2D( texture", "texture2D( blurTexture"), r.fragmentShader = r.fragmentShader.replace("#define ITERATIONS 10.0", "#define ITERATIONS " + i + ".0"), r;
}
globalThis.navigator || (globalThis.navigator = {});
class Xn {
  static createButton(e, t = {}) {
    const r = document.createElement("button");
    function n() {
      let l = null;
      async function h(v) {
        v.addEventListener("end", u), l = v;
        try {
          await e.xr.setSession(v), r.textContent = "EXIT VR";
        } catch (m) {
          console.error("VRButton: Unable to set the XR session.", m), v.end();
        }
      }
      function u() {
        l.removeEventListener("end", u), r.textContent = "ENTER VR", l = null;
      }
      r.style.display = "", r.style.cursor = "pointer", r.style.left = "calc(50% - 50px)", r.style.width = "100px", r.textContent = "ENTER VR";
      const f = { ...t, optionalFeatures: ["local-floor", "bounded-floor", "layers", ...t.optionalFeatures || []] };
      r.onmouseenter = function() {
        r.style.opacity = "1.0";
      }, r.onmouseleave = function() {
        r.style.opacity = "0.5";
      }, r.onclick = function() {
        l === null ? navigator.xr.requestSession("immersive-vr", f).then(h).catch((v) => {
          console.error("VRButton: Unable to start the XR session.", v);
        }) : (l.end(), navigator.xr.offerSession !== void 0 && navigator.xr.offerSession("immersive-vr", f).then(h).catch((v) => {
          console.warn(v);
        }));
      }, navigator.xr.offerSession !== void 0 && navigator.xr.offerSession("immersive-vr", f).then(h).catch((v) => {
        console.warn(v);
      });
    }
    function a() {
      r.style.display = "", r.style.cursor = "auto", r.style.left = "calc(50% - 75px)", r.style.width = "150px", r.onmouseenter = null, r.onmouseleave = null, r.onclick = null;
    }
    function s() {
      a(), r.textContent = "VR NOT SUPPORTED";
    }
    function o(l) {
      a(), console.warn("Exception when trying to call xr.isSessionSupported", l), r.textContent = "VR NOT ALLOWED";
    }
    function c(l) {
      l.style.position = "absolute", l.style.bottom = "20px", l.style.padding = "12px 6px", l.style.border = "1px solid #fff", l.style.borderRadius = "4px", l.style.background = "rgba(0,0,0,0.1)", l.style.color = "#fff", l.style.font = "normal 13px sans-serif", l.style.textAlign = "center", l.style.opacity = "0.5", l.style.outline = "none", l.style.zIndex = "999";
    }
    if ("xr" in navigator) return r.id = "VRButton", r.style.display = "none", c(r), navigator.xr.isSessionSupported("immersive-vr").then(function(l) {
      l ? n() : s(), l && Xn.xrSessionIsGranted && r.click();
    }).catch(o), r;
    {
      const l = document.createElement("a");
      return window.isSecureContext === !1 ? (l.href = document.location.href.replace(/^http:/, "https:"), l.innerHTML = "WEBXR NEEDS HTTPS") : (l.href = "https://immersiveweb.dev/", l.innerHTML = "WEBXR NOT AVAILABLE"), l.style.left = "calc(50% - 90px)", l.style.width = "180px", l.style.textDecoration = "none", c(l), l;
    }
  }
  static registerSessionGrantedListener() {
    if (typeof navigator < "u" && "xr" in navigator) {
      if (/WebXRViewer\//i.test(navigator.userAgent)) return;
      navigator.xr.addEventListener("sessiongranted", () => {
        Xn.xrSessionIsGranted = !0;
      });
    }
  }
}
Xn.xrSessionIsGranted = !1, Xn.registerSessionGrantedListener();
var uu = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, Qo = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
};
let el = null, tl = !1, Qx = (() => {
  var i, e, t, r, n, a;
  let s = [Ku], o, c = [], l, h, u = [], f = [];
  var v = (a = class {
    constructor() {
      if (we(this, e), ae(this, "sceneStates", /* @__PURE__ */ new WeakMap()), ae(this, "localClippingEnabled", Qo(this, u, !1)), we(this, i, (Qo(this, f), 0)), we(this, r, 0), !tl) throw new Error("class is a singleton, use the static .singleton() method to get an instance");
    }
    static singleton() {
      if (el) return el;
      try {
        return tl = !0, el = new v();
      } catch (m) {
        throw m;
      } finally {
        tl = !1;
      }
    }
    initialized(m) {
      return this.sceneStates.has(m);
    }
    initialize(m) {
      let g = this.sceneStates.get(m);
      if (g) return;
      const d = new zx({ alpha: !0, premultipliedAlpha: !0, antialias: !0 }), p = new Zp();
      p.createEffect(() => {
        d.localClippingEnabled = this.localClippingEnabled;
      }), d.xr.enabled = !0, d.setPixelRatio(globalThis.devicePixelRatio), d.shadowMap.enabled = !0, d.shadowMap.type = xl, this.sceneStates.set(m, g = { renderer: d, effects: p }), m._glLayer.appendChild(d.domElement);
    }
    uninitialize(m) {
      const g = this.sceneStates.get(m);
      g && (m._glLayer?.removeChild(g.renderer.domElement), g.renderer.dispose(), g.pmremgen?.dispose(), g.effects.stopEffects(), this.sceneStates.delete(m));
    }
    drawScene(m) {
      const g = this.sceneStates.get(m);
      if (!g) throw new ReferenceError("Can not draw scene. Scene state should be initialized first.");
      const { renderer: d } = g;
      d.render(m.three, m.threeCamera);
    }
    updateResolution(m, g, d) {
      ti.once(() => {
        this.initialized(m) && this.sceneStates.get(m).renderer.setSize(g, d);
      }, !1);
    }
    setClearColor(m, g, d) {
      const p = this.sceneStates.get(m);
      if (!p) throw new ReferenceError("Unable to set clear color. Scene state should be initialized first.");
      p.renderer.setClearColor(g, d);
    }
    setClearAlpha(m, g) {
      const d = this.sceneStates.get(m);
      if (!d) throw new ReferenceError("Unable to set clear alpha. Scene state should be initialized first.");
      d.renderer.setClearAlpha(g);
    }
    setShadowMapType(m, g) {
      const d = this.sceneStates.get(m);
      if (!d) throw new ReferenceError("Unable to set clear alpha. Scene state should be initialized first.");
      if (!g) {
        d.renderer.shadowMap.type = On;
        return;
      }
      g = g.toLowerCase(), g == "pcf" ? d.renderer.shadowMap.type = On : g == "pcfsoft" ? d.renderer.shadowMap.type = xl : g == "basic" && (d.renderer.shadowMap.type = Tf);
    }
    setPhysicallyCorrectLights(m, g) {
      const d = this.sceneStates.get(m);
      if (!d) throw new ReferenceError("Unable to set value. Scene state should be initialized first.");
      d.renderer.physicallyCorrectLights = g, d.renderer.useLegacyLights = !g;
    }
    enableBackground(m, g, d, p) {
      const y = this.sceneStates.get(m);
      if (!y) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      le(this, i, P(this, i) + 1), y.bgIsEquirectangular = g, g && (y.pmremgen || (y.pmremgen = new Vn(y.renderer), y.pmremgen.compileCubemapShader())), y.hasBg = !0, Pe(this, e, t).call(this, m, d, p);
    }
    disableBackground(m) {
      const g = this.sceneStates.get(m);
      if (!g) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      le(this, i, P(this, i) + 1), !g.hasBg && !g.hasEnv && (g.pmremgen?.dispose(), g.pmremgen = void 0), g.bgTexture?.dispose(), g.hasBg = !1;
    }
    enableEnvironment(m, g) {
      const d = this.sceneStates.get(m);
      if (!d) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      le(this, r, P(this, r) + 1), d.pmremgen || (d.pmremgen = new Vn(d.renderer), d.pmremgen.compileCubemapShader()), d.hasEnv = !0, Pe(this, e, n).call(this, m, g);
    }
    disableEnvironment(m) {
      const g = this.sceneStates.get(m);
      if (!g) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
      le(this, r, P(this, r) + 1), !g.hasBg && !g.hasEnv && (g.pmremgen?.dispose(), g.pmremgen = void 0), g.envTexture?.dispose(), g.hasEnv = !1;
    }
    requestFrame(m, g) {
      const d = this.sceneStates.get(m);
      if (!d) throw new ReferenceError("Unable to request frame. Scene state should be initialized first.");
      const { renderer: p } = d;
      p.setAnimationLoop ? p.setAnimationLoop(g) : p.animate && p.animate(g);
    }
    enableVR(m, g) {
      const d = this.sceneStates.get(m);
      if (!d) throw new ReferenceError("Unable to enable VR. Scene state should be initialized first.");
      const { renderer: p } = d;
      p.xr.enabled = g;
    }
    createDefaultVRButton(m) {
      const g = this.sceneStates.get(m);
      if (!g) throw new ReferenceError("Unable to create VR button. Scene state should be initialized first.");
      const { renderer: d } = g;
      return Xn.createButton(d);
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function(m, g, d) {
    const p = this.sceneStates.get(m);
    if (!p) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
    const y = P(this, i);
    new au().load(m.background ?? "", (R) => {
      y === P(this, i) && (g > 0 && (p.bgTexture = Jx(p.renderer, R, g, 2), R.dispose(), R = p.bgTexture), p.bgIsEquirectangular ? (p.bgTexture = p.pmremgen.fromEquirectangular(R).texture, R.dispose()) : p.bgTexture = R, d(p.bgTexture));
    });
  }, r = /* @__PURE__ */ new WeakMap(), n = function(m, g) {
    const d = this.sceneStates.get(m);
    if (!d) throw new ReferenceError("Internal error: Scene not registered with WebGLRendererThree.");
    const p = P(this, r);
    new au().load(m.environment ?? "", (y) => {
      p === P(this, r) && (d.envTexture = d.pmremgen.fromEquirectangular(y).texture, y.dispose(), g(d.envTexture));
    });
  }, l = a, (() => {
    const m = typeof Symbol == "function" && Symbol.metadata ? /* @__PURE__ */ Object.create(null) : void 0;
    h = [Ti], uu(null, null, h, { kind: "field", name: "localClippingEnabled", static: !1, private: !1, access: { has: (g) => "localClippingEnabled" in g, get: (g) => g.localClippingEnabled, set: (g, d) => {
      g.localClippingEnabled = d;
    } }, metadata: m }, u, f), uu(null, o = { value: l }, s, { kind: "class", name: l.name, metadata: m }, null, c), v = l = o.value, m && Object.defineProperty(l, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: m }), Qo(l, c);
  })(), a);
  return v = l;
})();
const pa = Symbol("pivot");
class cc extends (Kc = ni, $c = pa, Kc) {
  constructor() {
    super(...arguments), ae(this, "type", "Object3DWithPivot"), ae(this, $c);
  }
  get pivot() {
    return this[pa] || (this[pa] = new $()), this[pa];
  }
  set pivot(e) {
    this[pa] = e;
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e.x !== 0 || e.y !== 0 || e.z !== 0) {
      const t = e.x, r = e.y, n = e.z, a = this.matrix.elements;
      a[12] += t - a[0] * t - a[4] * r - a[8] * n, a[13] += r - a[1] * t - a[5] * r - a[9] * n, a[14] += n - a[2] * t - a[6] * r - a[10] * n;
    }
    this.matrixWorldNeedsUpdate = !0;
  }
}
ni.prototype.updateMatrix = cc.prototype.updateMatrix, Object.defineProperty(ni.prototype, "pivot", Object.getOwnPropertyDescriptor(cc.prototype, "pivot"));
function Zd(i) {
  return "geometry" in i && "material" in i;
}
function eS(i) {
  if (!Zd(i)) return;
  const e = [].concat(i.material);
  for (const t of e) t.dispose();
}
function du(i, e = !0, t = !0, r = !0) {
  i && (Zd(i) && (i.geometry && t && i.geometry.dispose(), r && eS(i)), e && queueMicrotask(() => {
    i.parent && i.parent.remove(i);
  }));
}
function tS(i) {
  return !!i.isPerspectiveCamera;
}
function pu(i) {
  return !!i.isOrthographicCamera;
}
class zc extends cc {
  constructor(e) {
    super(), ae(this, "element"), ae(this, "type", "CSS3DObjectNested"), we(this, pl, requestAnimationFrame(() => {
      this.element.style.position = "absolute";
    })), this.element = e;
  }
  dispose() {
    cancelAnimationFrame(P(this, pl));
  }
}
pl = /* @__PURE__ */ new WeakMap();
class iS extends zc {
}
class rS {
  constructor() {
    we(this, Os), ae(this, "domElement"), we(this, wi, new wt()), we(this, gr, { camera: { fov: 0, style: "" }, objects: /* @__PURE__ */ new WeakMap() }), we(this, bs, 0), we(this, ws, 0), we(this, Es, 0), we(this, xa, 0), we(this, Ln);
    const e = document.createElement("div");
    e.classList.add("CSS3DRendererNested"), e.style.overflow = "hidden", this.domElement = e;
    const t = document.createElement("div");
    t.classList.add("cameraElement"), t.appendChild(document.createElement("slot")), t.style.transformStyle = "preserve-3d", e.appendChild(t), le(this, Ln, t);
  }
  getSize() {
    return { width: P(this, bs), height: P(this, ws) };
  }
  setSize(e, t) {
    le(this, bs, e), le(this, ws, t), le(this, Es, e / 2), le(this, xa, t / 2), this.domElement.style.width = e + "px", this.domElement.style.height = t + "px", P(this, Ln).style.width = e + "px", P(this, Ln).style.height = t + "px";
  }
  render(e, t) {
    const r = t.projectionMatrix.elements[5] * P(this, xa);
    P(this, gr).camera.fov !== r && (tS(t) && (this.domElement.style.perspective = r + "px"), P(this, gr).camera.fov = r), e.updateMatrixWorld(), t.parent === null && t.updateMatrixWorld(void 0);
    let n = 0, a = 0;
    pu(t) && (n = -(t.right + t.left) / 2, a = (t.top + t.bottom) / 2);
    const s = (pu(t) ? "scale(" + r + ")translate(" + et(n) + "px," + et(a) + "px)" + fu(t.matrixWorldInverse) : "translateZ(" + r + "px)" + fu(t.matrixWorldInverse)) + "translate(" + P(this, Es) + "px," + P(this, xa) + "px)";
    P(this, gr).camera.style !== s && (P(this, Ln).style.transform = s, P(this, gr).camera.style = s), Pe(this, Os, fl).call(this, e, t);
  }
}
wi = /* @__PURE__ */ new WeakMap(), gr = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), ws = /* @__PURE__ */ new WeakMap(), Es = /* @__PURE__ */ new WeakMap(), xa = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), Os = /* @__PURE__ */ new WeakSet(), fl = function(i, e) {
  if (i instanceof zc) {
    let t = "";
    i instanceof iS ? (P(this, wi).copy(e.matrixWorldInverse), P(this, wi).transpose(), P(this, wi).copyPosition(i.matrixWorld), P(this, wi).scale(i.scale), P(this, wi).elements[3] = 0, P(this, wi).elements[7] = 0, P(this, wi).elements[11] = 0, P(this, wi).elements[15] = 1, t = mu(i, P(this, wi))) : t = mu(i, i.matrix);
    const r = i.element, n = P(this, gr).objects.get(i);
    if (n === void 0 || n.style !== t) {
      r.style.transform = t;
      const a = { style: t };
      P(this, gr).objects.set(i, a);
    }
  }
  for (let t = 0, r = i.children.length; t < r; t++) Pe(this, Os, fl).call(this, i.children[t], e);
};
function fu(i) {
  const e = i.elements;
  return "matrix3d(" + et(e[0]) + "," + et(-e[1]) + "," + et(e[2]) + "," + et(e[3]) + "," + et(e[4]) + "," + et(-e[5]) + "," + et(e[6]) + "," + et(e[7]) + "," + et(e[8]) + "," + et(-e[9]) + "," + et(e[10]) + "," + et(e[11]) + "," + et(e[12]) + "," + et(-e[13]) + "," + et(e[14]) + "," + et(e[15]) + ")";
}
function mu(i, e) {
  const t = i.parent, r = t && t.type === "Scene", n = e.elements, a = "matrix3d(" + et(n[0]) + "," + et(n[1]) + "," + et(n[2]) + "," + et(n[3]) + "," + et((r ? -1 : 1) * n[4]) + "," + et((r ? -1 : 1) * n[5]) + "," + et((r ? -1 : 1) * n[6]) + "," + et((r ? -1 : 1) * n[7]) + "," + et(n[8]) + "," + et(n[9]) + "," + et(n[10]) + "," + et(n[11]) + "," + et(n[12]) + "," + et((r ? 1 : -1) * n[13]) + "," + et(n[14]) + "," + et(n[15]) + ")";
  return `${r ? "translate(-50%, -50%)" : ""} ${a}`;
}
function et(i) {
  return Math.abs(i) < 1e-10 ? 0 : i;
}
let il = null, rl = !1;
class Bc {
  constructor() {
    if (ae(this, "sceneStates", /* @__PURE__ */ new WeakMap()), !rl) throw new Error("class is a singleton, use the static .singleton() method to get an instance");
  }
  static singleton() {
    if (il) return il;
    try {
      return rl = !0, il = new Bc();
    } catch (e) {
      throw e;
    } finally {
      rl = !1;
    }
  }
  initialized(e) {
    return this.sceneStates.has(e);
  }
  initialize(e) {
    let t = this.sceneStates.get(e);
    if (t) return;
    this.sceneStates.set(e, t = { renderer: new rS() });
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
    ti.once(() => {
      this.initialized(e) && this.sceneStates.get(e).renderer.setSize(t, r);
    });
  }
  requestFrame(e, t) {
    requestAnimationFrame(t);
  }
}
function nS(i, ...e) {
  let t = "", r = "";
  const n = [...i.raw], a = n.length - 1, s = n[a].match(/\/[gimuy]*$/);
  let o = !1;
  n[0].match(/^\//) ? s ? (n[0] = n[0].replace("/", ""), r = s[0].replace("/", ""), n[a] = n[a].replace(/\/[gimuy]*$/, "")) : o = !0 : s && (o = !0);
  for (let c = 0, l = e.length; c < l; c += 1) {
    const h = e[c];
    t += n[c], t += h instanceof RegExp ? h.source : String(h);
  }
  if (t += n[a], o) throw new TypeError(`regex has unmatched slashes, f.e. r\`/foo\` or r\`foo/\` instead of r\`/foo/\`. Input was: ${t}.`);
  return new RegExp(t, r);
}
const Qd = nS, aS = (i) => i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), gu = {};
function sS(i, e = ",") {
  e = e || ",";
  let t = gu[e];
  return t || (t = Qd`/(?:\s*${aS(e)}\s*)|(?:\s+)/g`, gu[e] = t), i.trim().split(t);
}
var _s = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, kr = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
}, mn = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const oS = { x: void 0, y: void 0, z: void 0 };
let Aa = (() => {
  var i, e, t, r, n, a, s, o, c, l, h, u, f, v;
  let m = [Ku], g, d = [], p, y = Object, R, M = [], E = [], b, _, w = [], k = [], L, G, q = [], I = [], W;
  return v = class extends y {
    constructor(A, z, H) {
      super(), we(this, e), we(this, i, kr(this, M, void 0)), we(this, n, (kr(this, E), kr(this, w, void 0))), we(this, o, (kr(this, k), kr(this, q, void 0))), ae(this, "asDependency", (kr(this, I), () => (this.x, this.y, this.z, this))), Pe(this, e, u).call(this, A, z, H);
    }
    set x(A) {
      typeof A == "string" && (A = this.deserializeValue("x", A)), this.checkValue("x", A) && le(this, e, A, r);
    }
    get x() {
      return P(this, e, t);
    }
    set y(A) {
      typeof A == "string" && (A = this.deserializeValue("y", A)), this.checkValue("y", A) && le(this, e, A, s);
    }
    get y() {
      return P(this, e, a);
    }
    set z(A) {
      typeof A == "string" && (A = this.deserializeValue("z", A)), this.checkValue("z", A) && le(this, e, A, l);
    }
    get z() {
      return P(this, e, c);
    }
    fromDefault() {
      return this.from(P(this, e, h)), this;
    }
    from(A, z, H) {
      return Pe(this, e, u).call(this, A, z, H);
    }
    set(A, z, H) {
      return Ip(() => {
        this.x = A, this.y = z, this.z = H;
      }), this;
    }
    fromArray(A) {
      return this.set(A[0], A[1], A[2]), this;
    }
    toArray() {
      return [this.x, this.y, this.z];
    }
    fromObject(A) {
      return this.set(A.x, A.y, A.z), this;
    }
    toObject() {
      return { x: this.x, y: this.y, z: this.z };
    }
    fromString(A, z = ",") {
      return this.fromArray(Pe(this, e, f).call(this, A, z)), this;
    }
    toString(A = "") {
      return A ? `${this.x}${A} ${this.y}${A} ${this.z}` : `${this.x} ${this.y} ${this.z}`;
    }
    deserializeValue(A, z) {
      return z;
    }
    checkValue(A, z) {
      return !0;
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return b.get.call(this);
  }, r = function(A) {
    return b.set.call(this, A);
  }, n = /* @__PURE__ */ new WeakMap(), a = function() {
    return L.get.call(this);
  }, s = function(A) {
    return L.set.call(this, A);
  }, o = /* @__PURE__ */ new WeakMap(), c = function() {
    return W.get.call(this);
  }, l = function(A) {
    return W.set.call(this, A);
  }, h = function() {
    return this.default || oS;
  }, u = function(A, z, H) {
    if (A == null && z === void 0 && H === void 0) this.fromDefault();
    else if (Array.isArray(A)) this.fromArray(A);
    else if (typeof A == "object" && A !== null) {
      if (A === this) return this;
      this.fromObject(A);
    } else typeof A == "string" && z === void 0 && H === void 0 ? this.fromString(A) : this.set(A, z, H);
    return this;
  }, f = function(A, z = ",") {
    const H = sS(A, z), D = [], N = H.length;
    return N > 0 && (D[0] = this.deserializeValue("x", H[0])), N > 1 && (D[1] = this.deserializeValue("y", H[1])), N > 2 && (D[2] = this.deserializeValue("z", H[2])), D;
  }, p = v, (() => {
    const A = typeof Symbol == "function" && Symbol.metadata ? Object.create(y[Symbol.metadata] ?? null) : void 0;
    R = [Ti], _ = [Ti], G = [Ti], _s(v, b = { get: mn(function() {
      return P(this, i);
    }, "#x", "get"), set: mn(function(z) {
      le(this, i, z);
    }, "#x", "set") }, R, { kind: "accessor", name: "#x", static: !1, private: !0, access: { has: (z) => wr(e, z), get: (z) => P(z, e, t), set: (z, H) => {
      le(z, e, H, r);
    } }, metadata: A }, M, E), _s(v, L = { get: mn(function() {
      return P(this, n);
    }, "#y", "get"), set: mn(function(z) {
      le(this, n, z);
    }, "#y", "set") }, _, { kind: "accessor", name: "#y", static: !1, private: !0, access: { has: (z) => wr(e, z), get: (z) => P(z, e, a), set: (z, H) => {
      le(z, e, H, s);
    } }, metadata: A }, w, k), _s(v, W = { get: mn(function() {
      return P(this, o);
    }, "#z", "get"), set: mn(function(z) {
      le(this, o, z);
    }, "#z", "set") }, G, { kind: "accessor", name: "#z", static: !1, private: !0, access: { has: (z) => wr(e, z), get: (z) => P(z, e, c), set: (z, H) => {
      le(z, e, H, l);
    } }, metadata: A }, q, I), _s(null, g = { value: p }, m, { kind: "class", name: p.name, metadata: A }, null, d), p = g.value, A && Object.defineProperty(p, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: A }), kr(p, d);
  })(), p;
})();
function nl(i, e) {
  const t = _c(i, e);
  t && Object.defineProperty(t.owner, e, { ...t, enumerable: !0 });
}
nl(Aa.prototype, "x"), nl(Aa.prototype, "y"), nl(Aa.prototype, "z");
class ci extends Aa {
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
class lS extends Aa {
  get default() {
    return { x: "", y: "", z: "" };
  }
  checkValue(e, t) {
    if (!super.checkValue(e, t) || t === void 0) return !1;
    if (typeof t != "string") throw new TypeError(`Expected ${e} to be a string. Received: ${t}`);
    return !0;
  }
}
class vu extends lS {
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
class _u extends ci {
  checkValue(e, t) {
    if (!super.checkValue(e, t)) return !1;
    if (t < 0) throw new TypeError(`Expected ${e} not to be negative. Received: ${t}`);
    return !0;
  }
}
const ep = Symbol();
function tp(i = Object) {
  var e, t, r, n, a, s, o, c, l;
  return l = class extends (t = i, e = ep, t) {
    constructor() {
      super(...arguments), we(this, a), ae(this, e, !0), we(this, r, null), we(this, n, !1);
    }
    _setPropertyXYZ(h, u, f) {
      f !== u && (cS(f) ? Pe(this, a, s).call(this, f, h, u) : (P(this, n) ? le(this, n, !1) : Pe(this, a, c).call(this, h), u.from(f)));
    }
    _setPropertySingle(h, u, f) {
      hS(f) ? Pe(this, a, o).call(this, f, h) : (P(this, n) ? le(this, n, !1) : Pe(this, a, c).call(this, h), u(f));
    }
    removeAllPropertyFunctions() {
      if (P(this, r)) for (const [h] of P(this, r)) Pe(this, a, c).call(this, h);
    }
    disconnectedCallback() {
      super.disconnectedCallback?.(), this.removeAllPropertyFunctions();
    }
  }, r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakSet(), s = function(h, u, f) {
    P(this, r) || le(this, r, /* @__PURE__ */ new Map());
    const v = P(this, r).get(u);
    v && ti.removeRenderTask(v), P(this, r).set(u, ti.addRenderTask((m, g) => {
      const d = h(f.x, f.y, f.z, m, g);
      if (d === !1) return P(this, r).delete(u), !1;
      le(this, n, !0), f.from(d);
    }));
  }, o = function(h, u) {
    P(this, r) || le(this, r, /* @__PURE__ */ new Map());
    const f = P(this, r).get(u);
    f && ti.removeRenderTask(f), P(this, r).set(u, ti.addRenderTask((v) => {
      const m = h(this[u], v);
      if (m === !1) return P(this, r).delete(u), !1;
      le(this, n, !0), this[u] = m;
    }));
  }, c = function(h) {
    if (!P(this, r)) return;
    const u = P(this, r).get(h);
    u && (ti.removeRenderTask(u), P(this, r).delete(h), P(this, r).size || le(this, r, null));
  }, l;
}
Object.defineProperty(tp, Symbol.hasInstance, { value(i) {
  return i ? !!i[ep] : !1;
} });
function cS(i) {
  return typeof i == "function";
}
function hS(i) {
  return typeof i == "function";
}
const ip = Symbol("isEventful");
function rp(i = Object) {
  var e, t, r, n;
  return n = class extends (t = i, e = ip, t) {
    constructor() {
      super(...arguments), ae(this, e, !0), we(this, r, null);
    }
    on(a, s, o) {
      let c = P(this, r);
      if (typeof s != "function") throw new Error("Expected a function in callback argument of Eventful#on.");
      c || (c = le(this, r, /* @__PURE__ */ new Map()));
      let l = c.get(a);
      l || c.set(a, l = /* @__PURE__ */ new Set()), l.add([s, o]);
    }
    off(a, s, o) {
      const c = P(this, r);
      if (!c) return;
      const l = c.get(a);
      if (!l) return;
      const h = Array.from(l).find((u) => u[0] === s && u[1] === o);
      h && (l.delete(h), l.size === 0 && c.delete(a), c.size === 0 && le(this, r, null));
    }
    emit(a, s) {
      const o = P(this, r);
      if (!o) return;
      const c = o.get(a);
      if (c) for (const [l, h] of new Set(c)) l.call(h, s);
    }
  }, r = /* @__PURE__ */ new WeakMap(), n;
}
Object.defineProperty(rp, Symbol.hasInstance, { value(i) {
  return i ? !!i[ip] : !1;
} });
class Js extends Ju(rp(Yi)) {
  get parentLumeElement() {
    return this.parentElement instanceof Js ? this.parentElement : null;
  }
  get lumeChildren() {
    return Array.prototype.filter.call(this.children, (e) => e instanceof Js);
  }
  get lumeChildCount() {
    return this.lumeChildren.length;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopEffects();
  }
}
function np({ target: i, onConnect: e, onDisconnect: t, includeTextNodes: r = !1, weighted: n = !1 }) {
  const a = uS(e, t, r, n);
  return a.observe(i, { childList: !0 }), () => a.disconnect();
}
function uS(i, e, t = !1, r = !1) {
  return new MutationObserver((n) => {
    if (!r) {
      for (const s of n) {
        const { target: o, removedNodes: c, addedNodes: l } = s;
        for (let h = 0, u = c.length; h < u; h += 1) e.call(o, c[h]);
        for (let h = 0, u = l.length; h < u; h += 1) i.call(o, l[h]);
      }
      return;
    }
    const a = /* @__PURE__ */ new Map();
    for (let s = 0, o = n.length; s < o; s += 1) {
      const c = n[s];
      if (c.type != "childList") continue;
      let l = a.get(c.target);
      l || a.set(c.target, l = /* @__PURE__ */ new Map());
      const { addedNodes: h } = c;
      for (let f = h.length, v = 0; v < f; v += 1) {
        const m = h[v];
        l.set(m, (l.get(m) || 0) + 1);
      }
      const { removedNodes: u } = c;
      for (let f = u.length, v = 0; v < f; v += 1) {
        const m = u[v];
        l.set(m, (l.get(m) || 0) - 1);
      }
    }
    for (const [s, o] of Array.from(a)) for (const [c, l] of Array.from(o)) !t && (c instanceof Text || c instanceof Comment) || (l > 0 && typeof i == "function" ? i.call(s, c) : l < 0 && typeof e == "function" && e.call(s, c));
  });
}
const dS = (i) => !!i.isScene, al = (i) => !!i.isElement3D, ap = () => !!globalThis.window?.document, wa = Symbol("triggerChildComposedCallback"), Nn = Symbol("triggerChildUncomposedCallback");
function pS(i) {
  var e, t, r, n, a, s, o, c;
  return c = class extends i {
    constructor() {
      super(...arguments), we(this, r), ae(this, "isScene", !1), ae(this, "isElement3D", !1), ae(this, "skipShadowObservation", !1), ae(this, "__composedParent", null), ae(this, "exposedShadowRoot"), ae(this, "isPossiblySlotted", !1), we(this, e), ae(this, "slottedParent", null), ae(this, "shadowParent", null), ae(this, "slottedChildren", null), we(this, t, this), ae(this, "__onChildSlotChange__"), we(this, s, !1);
    }
    attachShadow(l) {
      const h = super.attachShadow(l);
      if (this.skipShadowObservation) return h;
      this.exposedShadowRoot = h, np({ target: h, onConnect: Pe(this, r, n).bind(this), onDisconnect: Pe(this, r, a).bind(this) });
      const u = Array.from(this.children);
      for (const f of u) f instanceof c && (f.isPossiblySlotted = !0, P(this, t)[Nn](f, "actual"));
      return h;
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
      return this.exposedShadowRoot ? Array.from(this.exposedShadowRoot.children).filter((l) => l instanceof c) : [];
    }
    get _distributedShadowRootChildren() {
      const l = [];
      for (const h of Array.from(this.exposedShadowRoot?.children || [])) if (h instanceof HTMLSlotElement && !h.assignedSlot) for (const u of h.assignedElements({ flatten: !0 })) u instanceof c && l.push(u);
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
      return l && dS(l) || (l = this.slottedParent || this.shadowParent, l) ? l : hc(this);
    }
    get _composedChildren() {
      return this.exposedShadowRoot ? [...this._distributedShadowRootChildren, ...this._shadowRootChildren] : [...this.slottedChildren || [], ...Array.from(this.children).filter((l) => l instanceof c)];
    }
    get __previousSlotAssignedNodes() {
      return P(this, e) || le(this, e, /* @__PURE__ */ new WeakMap()), P(this, e);
    }
    get __onChildSlotChange() {
      return this.__onChildSlotChange__ ? this.__onChildSlotChange__ : (this.__onChildSlotChange__ = (l) => {
        const h = l.currentTarget;
        this.__handleSlottedChildren(h);
      }, this.__onChildSlotChange__);
    }
    [wa](l, h) {
      if (P(l, s)) return;
      l.__composedParent = this;
      const u = () => {
        this.childComposedCallback?.(l, h), l.composedCallback?.(this, h);
      };
      l.matches(":defined") ? u() : customElements.whenDefined(l.tagName.toLowerCase()).then(u);
    }
    [Nn](l, h) {
      P(l, s) || (l.__composedParent = null, this.childUncomposedCallback?.(l, h), l.uncomposedCallback?.(this, h));
    }
    __handleSlottedChildren(l) {
      const h = this.__getSlottedChildDifference(l), { removed: u } = h;
      for (let v = u.length, m = 0; m < v; m += 1) {
        const g = u[m];
        g instanceof c && (g.slottedParent = null, this.slottedChildren && (this.slottedChildren.delete(g), this.slottedChildren.size && (this.slottedChildren = null)), P(this, t)[Nn](g, "slot"));
      }
      const { added: f } = h;
      for (let v = f.length, m = 0; m < v; m += 1) {
        const g = f[m];
        if (!(g instanceof c)) continue;
        const d = g.slottedParent;
        if (d) {
          const p = d.slottedChildren;
          p && (p.delete(g), p.size || (d.slottedChildren = null));
        }
        g.slottedParent = this, this.slottedChildren || (this.slottedChildren = /* @__PURE__ */ new Set()), this.slottedChildren.add(g), g.__composedParent && le(g, s, !0), P(this, t)[wa](g, "slot");
      }
      queueMicrotask(() => {
        for (let v = f.length, m = 0; m < v; m += 1) {
          const g = f[m];
          g instanceof c && g.isConnected && P(g, s) && (le(g, s, !1), P(this, t)[Nn](g, "slot"), P(this, t)[wa](g, "slot"));
        }
      });
    }
    __getSlottedChildDifference(l) {
      {
        const h = this.__previousSlotAssignedNodes.get(l) ?? [], u = Pe(this, r, o).call(this, l);
        return this.__previousSlotAssignedNodes.set(l, [...u]), { removed: h, added: u };
      }
    }
    traverseComposed(l, h = !1) {
      if (l(this), !h) {
        for (const f of this._composedChildren) f.traverseComposed(l, h);
        return;
      }
      let u = Promise.resolve();
      for (const f of this._composedChildren) f.matches(":defined") ? u = u.then(() => f.traverseComposed(l, h)) : u = u.then(() => customElements.whenDefined(f.tagName.toLowerCase())).then(() => f.traverseComposed(l, h));
      return u;
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakSet(), n = function(l) {
    l instanceof c ? (l.shadowParent = this, P(this, t)[wa](l, "root")) : l instanceof HTMLSlotElement && (l.addEventListener("slotchange", this.__onChildSlotChange), this.__handleSlottedChildren(l));
  }, a = function(l) {
    l instanceof c ? (l.shadowParent = null, P(this, t)[Nn](l, "root")) : l instanceof HTMLSlotElement && (l.removeEventListener("slotchange", this.__onChildSlotChange, { capture: !0 }), this.__handleSlottedChildren(l), this.__previousSlotAssignedNodes.delete(l));
  }, s = /* @__PURE__ */ new WeakMap(), o = function(l) {
    return !this.isScene && l.assignedSlot ? [] : l.assignedElements({ flatten: !0 });
  }, c;
}
const sp = /* @__PURE__ */ new WeakSet();
if (ap()) {
  const i = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function(...e) {
    const t = i.apply(this, e);
    return sp.add(this), t;
  };
}
function fS(i) {
  return sp.has(i);
}
function hc(i) {
  const e = i.parentNode;
  if (e instanceof HTMLSlotElement) {
    let t = e;
    return t.assignedElements({ flatten: !0 }).length ? null : hc(t);
  } else {
    const t = i.parentNode;
    if (!t) return null;
    if (t instanceof ShadowRoot) return t.host;
    if (fS(t)) {
      if (!i.assignedSlot) return null;
      for (; i.assignedSlot; ) i = i.assignedSlot;
      return hc(i);
    }
    return t;
  }
}
var xs = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
}, gn = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, xu = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const Ss = {}, vn = /* @__PURE__ */ new WeakMap(), _n = /* @__PURE__ */ new WeakMap();
let mS = (() => {
  var i, e, t, r, n;
  let a = [sr({ autoDefine: !1 })], s, o = [], c, l = tp(pS(Js)), h = [], u, f = [], v = [], m, g, d, p, y;
  var R = (n = class extends l {
    constructor() {
      super(...arguments), we(this, e), we(this, i, (xs(this, h), xs(this, f, { x: 0, y: 0, z: 0 }))), xs(this, v);
    }
    set sizeMode(M) {
      if (typeof M == "function") throw new TypeError("property functions are not allowed for sizeMode");
      vn.has(this) || vn.set(this, new vu("literal", "literal", "literal")), this._setPropertyXYZ("sizeMode", vn.get(this), M);
    }
    get sizeMode() {
      return vn.has(this) || vn.set(this, new vu("literal", "literal", "literal")), vn.get(this);
    }
    set size(M) {
      _n.has(this) || _n.set(this, new _u(0, 0, 0)), this._setPropertyXYZ("size", _n.get(this), M);
    }
    get size() {
      return _n.has(this) || _n.set(this, new _u(0, 0, 0)), _n.get(this);
    }
    get calculatedSize() {
      return { ...P(this, e, t) };
    }
    get composedLumeParent() {
      const M = this.composedParent;
      return M instanceof R ? M : null;
    }
    get composedLumeChildren() {
      return super._composedChildren;
    }
    get parentSize() {
      return this.composedLumeParent?.calculatedSize ?? { x: 0, y: 0, z: 0 };
    }
    _calcSize() {
      const M = P(this, e, t);
      Object.assign(Ss, M);
      const E = this.size, b = this.sizeMode, { x: _, y: w, z: k } = b, L = this.parentSize;
      _ === "literal" || _ === "l" ? M.x = E.x : (_ === "proportional" || _ === "p") && (M.x = L.x * E.x), w === "literal" || w === "l" ? M.y = E.y : (w === "proportional" || w === "p") && (M.y = L.y * E.y), k === "literal" || k === "l" ? M.z = E.z : (k === "proportional" || k === "p") && (M.z = L.z * E.z), le(this, e, M, r), (Ss.x !== M.x || Ss.y !== M.y || Ss.z !== M.z) && this.emit("sizechange", { ...M });
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return m.get.call(this);
  }, r = function(M) {
    return m.set.call(this, M);
  }, c = n, (() => {
    const M = typeof Symbol == "function" && Symbol.metadata ? Object.create(l[Symbol.metadata] ?? null) : void 0;
    u = [Ti], g = [$e, Ft], d = [$e, Ft], p = [$e, Ft], y = [$e, Ft], gn(n, m = { get: xu(function() {
      return P(this, i);
    }, "#calculatedSize", "get"), set: xu(function(E) {
      le(this, i, E);
    }, "#calculatedSize", "set") }, u, { kind: "accessor", name: "#calculatedSize", static: !1, private: !0, access: { has: (E) => wr(e, E), get: (E) => P(E, e, t), set: (E, b) => {
      le(E, e, b, r);
    } }, metadata: M }, f, v), gn(n, null, g, { kind: "setter", name: "sizeMode", static: !1, private: !1, access: { has: (E) => "sizeMode" in E, set: (E, b) => {
      E.sizeMode = b;
    } }, metadata: M }, null, h), gn(n, null, d, { kind: "getter", name: "sizeMode", static: !1, private: !1, access: { has: (E) => "sizeMode" in E, get: (E) => E.sizeMode }, metadata: M }, null, h), gn(n, null, p, { kind: "setter", name: "size", static: !1, private: !1, access: { has: (E) => "size" in E, set: (E, b) => {
      E.size = b;
    } }, metadata: M }, null, h), gn(n, null, y, { kind: "getter", name: "size", static: !1, private: !1, access: { has: (E) => "size" in E, get: (E) => E.size }, metadata: M }, null, h), gn(null, s = { value: c }, a, { kind: "class", name: c.name, metadata: M }, null, o), R = c = s.value, M && Object.defineProperty(c, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: M }), xs(c, o);
  })(), n);
  return R = c;
})();
var Su = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
}, oi = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
};
const xn = /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), yn = /* @__PURE__ */ new WeakMap(), bn = /* @__PURE__ */ new WeakMap(), wn = /* @__PURE__ */ new WeakMap();
let gS = (() => {
  var i;
  let e = [sr({ autoDefine: !1 })], t, r = [], n, a = mS, s = [], o, c, l, h, u, f, v, m, g, d, p, y;
  return i = class extends a {
    set position(R) {
      xn.has(this) || xn.set(this, new ci(0, 0, 0)), this._setPropertyXYZ("position", xn.get(this), R);
    }
    get position() {
      return xn.has(this) || xn.set(this, new ci(0, 0, 0)), xn.get(this);
    }
    set rotation(R) {
      Sn.has(this) || Sn.set(this, new ci(0, 0, 0)), this._setPropertyXYZ("rotation", Sn.get(this), R);
    }
    get rotation() {
      return Sn.has(this) || Sn.set(this, new ci(0, 0, 0)), Sn.get(this);
    }
    set scale(R) {
      Mn.has(this) || Mn.set(this, new ci(1, 1, 1)), this._setPropertyXYZ("scale", Mn.get(this), R);
    }
    get scale() {
      return Mn.has(this) || Mn.set(this, new ci(1, 1, 1)), Mn.get(this);
    }
    set origin(R) {
      yn.has(this) || yn.set(this, new ci(0.5, 0.5, 0.5)), this._setPropertyXYZ("origin", yn.get(this), R);
    }
    get origin() {
      return yn.has(this) || yn.set(this, new ci(0.5, 0.5, 0.5)), yn.get(this);
    }
    set alignPoint(R) {
      bn.has(this) || bn.set(this, new ci(0, 0, 0)), this._setPropertyXYZ("alignPoint", bn.get(this), R);
    }
    get alignPoint() {
      return bn.has(this) || bn.set(this, new ci(0, 0, 0)), bn.get(this);
    }
    set mountPoint(R) {
      wn.has(this) || wn.set(this, new ci(0, 0, 0)), this._setPropertyXYZ("mountPoint", wn.get(this), R);
    }
    get mountPoint() {
      return wn.has(this) || wn.set(this, new ci(0, 0, 0)), wn.get(this);
    }
    constructor() {
      super(...arguments), Su(this, s);
    }
  }, n = i, (() => {
    const R = typeof Symbol == "function" && Symbol.metadata ? Object.create(a[Symbol.metadata] ?? null) : void 0;
    o = [$e, Ft], c = [$e, Ft], l = [$e, Ft], h = [$e, Ft], u = [$e, Ft], f = [$e, Ft], v = [$e, Ft], m = [$e, Ft], g = [$e, Ft], d = [$e, Ft], p = [$e, Ft], y = [$e, Ft], oi(i, null, o, { kind: "setter", name: "position", static: !1, private: !1, access: { has: (M) => "position" in M, set: (M, E) => {
      M.position = E;
    } }, metadata: R }, null, s), oi(i, null, c, { kind: "getter", name: "position", static: !1, private: !1, access: { has: (M) => "position" in M, get: (M) => M.position }, metadata: R }, null, s), oi(i, null, l, { kind: "setter", name: "rotation", static: !1, private: !1, access: { has: (M) => "rotation" in M, set: (M, E) => {
      M.rotation = E;
    } }, metadata: R }, null, s), oi(i, null, h, { kind: "getter", name: "rotation", static: !1, private: !1, access: { has: (M) => "rotation" in M, get: (M) => M.rotation }, metadata: R }, null, s), oi(i, null, u, { kind: "setter", name: "scale", static: !1, private: !1, access: { has: (M) => "scale" in M, set: (M, E) => {
      M.scale = E;
    } }, metadata: R }, null, s), oi(i, null, f, { kind: "getter", name: "scale", static: !1, private: !1, access: { has: (M) => "scale" in M, get: (M) => M.scale }, metadata: R }, null, s), oi(i, null, v, { kind: "setter", name: "origin", static: !1, private: !1, access: { has: (M) => "origin" in M, set: (M, E) => {
      M.origin = E;
    } }, metadata: R }, null, s), oi(i, null, m, { kind: "getter", name: "origin", static: !1, private: !1, access: { has: (M) => "origin" in M, get: (M) => M.origin }, metadata: R }, null, s), oi(i, null, g, { kind: "setter", name: "alignPoint", static: !1, private: !1, access: { has: (M) => "alignPoint" in M, set: (M, E) => {
      M.alignPoint = E;
    } }, metadata: R }, null, s), oi(i, null, d, { kind: "getter", name: "alignPoint", static: !1, private: !1, access: { has: (M) => "alignPoint" in M, get: (M) => M.alignPoint }, metadata: R }, null, s), oi(i, null, p, { kind: "setter", name: "mountPoint", static: !1, private: !1, access: { has: (M) => "mountPoint" in M, set: (M, E) => {
      M.mountPoint = E;
    } }, metadata: R }, null, s), oi(i, null, y, { kind: "getter", name: "mountPoint", static: !1, private: !1, access: { has: (M) => "mountPoint" in M, get: (M) => M.mountPoint }, metadata: R }, null, s), oi(null, t = { value: n }, e, { kind: "class", name: n.name, metadata: R }, null, r), n = t.value, R && Object.defineProperty(n, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: R }), Su(n, r);
  })(), n;
})();
class vS {
  constructor(e) {
    we(this, Mr), we(this, Un), we(this, Sa, !1), le(this, Un, e);
  }
  applyProperties() {
    P(this, Sa) && (Pe(this, Mr, Bu).call(this), Pe(this, Mr, zu).call(this));
  }
  set shouldRender(e) {
    le(this, Sa, e), requestAnimationFrame(() => {
      Pe(this, Mr, Ma).call(this, "display", e ? "block" : "none");
    });
  }
  get shouldRender() {
    return P(this, Sa);
  }
}
Un = /* @__PURE__ */ new WeakMap(), Sa = /* @__PURE__ */ new WeakMap(), Mr = /* @__PURE__ */ new WeakSet(), zu = function() {
  const { x: i, y: e } = P(this, Un).calculatedSize;
  Pe(this, Mr, Ma).call(this, "width", `${i}px`), Pe(this, Mr, Ma).call(this, "height", `${e}px`);
}, Bu = function() {
  Pe(this, Mr, Ma).call(this, "opacity", P(this, Un).opacity.toString());
}, Ma = function(i, e) {
  P(this, Un).style.setProperty(i, e);
};
const op = Symbol();
function lp(i = Object) {
  var e, t;
  return class extends (t = i, e = op, t) {
    constructor() {
      super(...arguments), ae(this, e, !0);
    }
    set(r) {
      return Object.assign(this, r), this;
    }
  };
}
Object.defineProperty(lp, Symbol.hasInstance, { value(i) {
  return i ? !!i[op] : !1;
} });
function En(i) {
  return i / 180 * Math.PI;
}
function _S(i) {
  var e, t, r, n, a, s, o, c, l, h;
  return h = class extends i {
    constructor(...u) {
      super(...u), we(this, t), ae(this, "awaitChildrenDefined", !0), ae(this, "syncChildCallbacks", !0), we(this, e, /* @__PURE__ */ new Set()), we(this, o, null), Pe(this, t, c).call(this);
    }
    connectedCallback() {
      super.connectedCallback?.(), this.syncChildCallbacks && Pe(this, t, r).call(this), Pe(this, t, c).call(this);
    }
    disconnectedCallback() {
      super.disconnectedCallback?.(), this.syncChildCallbacks && Pe(this, t, a).call(this), Pe(this, t, l).call(this);
    }
  }, e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), r = function() {
    for (let u = this.firstElementChild; u; u = u.nextElementSibling) Pe(this, t, n).call(this, u);
  }, n = function(u) {
    u.matches(":defined") || !this.awaitChildrenDefined ? this.childConnectedCallback?.(u) : P(this, e).has(u) || (P(this, e).add(u), customElements.whenDefined(u.tagName.toLowerCase()).then(() => {
      P(this, e).delete(u), this.isConnected && this.childConnectedCallback?.(u);
    }));
  }, a = function() {
    for (let u = this.firstElementChild; u; u = u.nextElementSibling) Pe(this, t, s).call(this, u);
  }, s = function(u) {
    P(this, e).has(u) || this.childDisconnectedCallback?.(u);
  }, o = /* @__PURE__ */ new WeakMap(), c = function() {
    P(this, o) || le(this, o, np({ target: this, onConnect: (u) => {
      this.isConnected && this.childConnectedCallback && this.childConnectedCallback(u);
    }, onDisconnect: (u) => {
      this.isConnected && this.childDisconnectedCallback && this.childDisconnectedCallback(u);
    } }));
  }, l = function() {
    P(this, o) && (P(this, o).call(this), le(this, o, null));
  }, h;
}
function xS(i) {
  var e, t, r;
  return r = class extends i {
    constructor(...n) {
      super(...n), we(this, e), ae(this, "initialBehaviors"), queueMicrotask(() => Pe(this, e, t).call(this));
    }
  }, e = /* @__PURE__ */ new WeakSet(), t = function() {
    this.initialBehaviors && SS(this, this.initialBehaviors, !1);
  }, r;
}
function SS(i, e, t = !0) {
  let r = i.getAttribute("has") ?? "";
  const n = r.split(" ");
  for (const [a, s] of Object.entries(e)) t ? i.setAttribute("has", r = r.replace(Qd`/[a-z-]*-${a}/`, "") + ` ${s}-${a}`) : n.some((o) => o.endsWith("-" + a)) || i.setAttribute("has", r = r + ` ${s}-${a}`);
}
var pr = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
}, Tn = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, Mu = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const li = [0, 0, 0], Rn = [0, 0, 0], An = [0, 0, 0], pi = [0, 0, 0], sl = /* @__PURE__ */ new WeakMap(), Ea = /* @__PURE__ */ new WeakSet(), yu = (i) => Ea.has(i), Cn = /* @__PURE__ */ new WeakMap();
let cp = (() => {
  var i, e, t, r, n, a, s, o, c, l, h, u, f, v, m;
  let g = [sr({ autoDefine: !1 })], d, p = [], y, R = xS(_S(lp(gS))), M = [], E, b, _, w = [], k = [], L, G = [], q = [], I, W, A = [], z = [];
  var H = (m = class extends R {
    constructor() {
      super(...arguments), we(this, e), ae(this, "isScene", (pr(this, M), !1)), ae(this, "isElement3D", !1), ae(this, "debug", pr(this, w, !1)), we(this, i, (pr(this, k), pr(this, G, null))), we(this, n, pr(this, q)), we(this, o), ae(this, "version", pr(this, A, 0)), we(this, v, (pr(this, z), this));
    }
    static define(D) {
      this.defineElement(D);
    }
    set opacity(D) {
      Cn.has(this) || Cn.set(this, 1), this._setPropertySingle("opacity", (N) => Cn.set(this, N), D);
    }
    get opacity() {
      return Cn.has(this) || Cn.set(this, 1), Cn.get(this);
    }
    get glLoaded() {
      return !0;
    }
    get cssLoaded() {
      return !0;
    }
    get scene() {
      return P(this, e, t);
    }
    get three() {
      return P(this, n) || le(this, n, Pe(this, e, a).call(this)), P(this, n);
    }
    recreateThree() {
      const D = P(this, n)?.children;
      Pe(this, e, s).call(this), Pe(this, e, u).call(this), D && D.length && this.three.add(...D);
    }
    get threeCSS() {
      return P(this, o) || le(this, o, Pe(this, e, c).call(this)), P(this, o);
    }
    recreateThreeCSS() {
      const D = P(this, o)?.children;
      Pe(this, e, l).call(this), Pe(this, e, f).call(this), D && D.length && this.threeCSS.add(...D);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        this.scene, this.sizeMode.asDependency(), this.size.asDependency(), gi(() => {
          this._calcSize(), this.needsUpdate();
        });
      }), this.createEffect(() => {
        this.parentSize, gi(() => {
          const { x: D, y: N, z: K } = this.sizeMode;
          (D === "proportional" || D === "p" || N === "proportional" || N === "p" || K === "proportional" || K === "p") && this._calcSize();
        }), this.needsUpdate();
      }), this.createEffect(() => {
        this.position.asDependency(), this.rotation.asDependency(), this.scale.asDependency(), this.origin.asDependency(), this.alignPoint.asDependency(), this.mountPoint.asDependency(), this.opacity, this.needsUpdate();
      });
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this.stopEffects(), Pe(this, e, s).call(this), Pe(this, e, l).call(this), le(this, e, null, r);
    }
    composedCallback(D, N) {
      super.composedCallback?.(D, N), this.isScene && console.warn("Composing `<lume-scene>` elements directly into other `<lume-*>` elements is not currently supported. To nest a scene inside a scene, wrap it with a `<div>` inside of a `<lume-mixed-plane>`."), this.composedSceneGraphParent.three.add(this.three), this.composedSceneGraphParent.threeCSS.add(this.threeCSS), le(this, e, this.composedSceneGraphParent.scene, r), P(this, e, t) && Pe(this, e, h).call(this);
    }
    uncomposedCallback(D, N) {
      super.uncomposedCallback?.(D, N), this.three.parent?.remove(this.three), this.threeCSS.parent?.remove(this.threeCSS), le(this, e, null, r), Pe(this, e, h).call(this);
    }
    childComposedCallback(D, N) {
      D instanceof H && this.needsUpdate();
    }
    childUncomposedCallback(D, N) {
      D instanceof H && this.needsUpdate();
    }
    traverseSceneGraph(D, N = !1) {
      throw "Element3D and Scene implement this";
    }
    get parentLumeElement() {
      const D = super.parentLumeElement;
      if (D && !(D instanceof H)) throw new TypeError("Parent must be type SharedAPI.");
      return D;
    }
    needsUpdate() {
      ti.needsUpdate(this);
    }
    get _elementOperations() {
      return sl.has(this) || sl.set(this, new vS(this)), sl.get(this);
    }
    get composedLumeChildren() {
      const D = [];
      for (const N of super.composedLumeChildren) al(N) && D.push(N);
      return D;
    }
    makeThreeObject3d() {
      return new ni();
    }
    makeThreeCSSObject() {
      if (!(this instanceof HTMLElement)) throw "API available only in DOM environment.";
      return new zc(this);
    }
    get composedLumeParent() {
      const D = super.composedLumeParent;
      return D instanceof H ? D : null;
    }
    get composedSceneGraphParent() {
      const D = this.composedLumeParent;
      return this.parentLumeElement?.isScene ? this.parentLumeElement : D;
    }
    _calculateMatrix() {
      const D = this.alignPoint, N = this.mountPoint, K = this.position, he = this.origin, xe = this.calculatedSize;
      li[0] = xe.x / 2, li[1] = xe.y / 2, li[2] = xe.z / 2;
      const ke = this.parentSize;
      li[0] += -ke.x / 2, li[1] += -ke.y / 2, li[2] += -ke.z / 2, Rn[0] = ke.x * D.x, Rn[1] = ke.y * D.y, Rn[2] = ke.z * D.z, An[0] = xe.x * N.x, An[1] = xe.y * N.y, An[2] = xe.z * N.z, pi[0] = K.x + Rn[0] - An[0], pi[1] = K.y + Rn[1] - An[1], pi[2] = K.z + Rn[2] - An[2], this.three.position.set(pi[0] + li[0], -(pi[1] + li[1]), pi[2] + li[2]), this.composedSceneGraphParent?.isScene ? this.threeCSS.position.set(pi[0] + li[0], -(pi[1] + li[1]), pi[2] + li[2]) : this.threeCSS.position.set(pi[0], -pi[1], pi[2] + li[2]), he.x !== 0.5 || he.y !== 0.5 || he.z !== 0.5 ? (this.three.pivot.set(he.x * xe.x - xe.x / 2, -(he.y * xe.y - xe.y / 2), he.z * xe.z - xe.z / 2), this.threeCSS.pivot.set(he.x * xe.x - xe.x / 2, -(he.y * xe.y - xe.y / 2), he.z * xe.z - xe.z / 2)) : (this.three.pivot.set(0, 0, 0), this.threeCSS.pivot.set(0, 0, 0)), this.three.updateMatrix(), this.threeCSS.updateMatrix();
    }
    _updateRotation() {
      const { x: D, y: N, z: K } = this.rotation;
      this.three.rotation.set(-En(D), En(N), -En(K));
      const he = this.composedSceneGraphParent?.isScene;
      this.threeCSS.rotation.set((he ? -1 : 1) * En(D), En(N), (he ? -1 : 1) * En(K));
    }
    _updateScale() {
      const { x: D, y: N, z: K } = this.scale;
      this.three.scale.set(D, N, K), this.threeCSS.scale.set(D, N, K);
    }
    updateWorldMatrices(D = !0) {
      this.three.updateWorldMatrix(!1, !1);
      for (const N of this.three.children) yu(N) || N.updateMatrixWorld(!0);
      this.threeCSS.updateWorldMatrix(!1, !1);
      for (const N of this.threeCSS.children) yu(N) || N.updateMatrixWorld(!0);
      D && this.traverseSceneGraph((N) => N !== this && N.updateWorldMatrices(!1), !1), gi(() => this.version++);
    }
    update(D, N) {
      this._updateRotation(), this._updateScale(), this._calculateMatrix(), this._elementOperations.applyProperties();
    }
    on(D, N, K) {
      super.on(D, N, K);
    }
    emit(D, N) {
      super.emit(D, N);
    }
    childConnectedCallback(D) {
      al(D) ? !this.isScene && this.exposedShadowRoot ? D.isPossiblySlotted = !0 : P(this, v)[wa](D, "actual") : D instanceof HTMLSlotElement && (D.addEventListener("slotchange", this.__onChildSlotChange), queueMicrotask(() => this.__handleSlottedChildren(D)));
    }
    childDisconnectedCallback(D) {
      al(D) ? !this.isScene && this.exposedShadowRoot ? D.isPossiblySlotted = !1 : P(this, v)[Nn](D, "actual") : D instanceof HTMLSlotElement && (D.removeEventListener("slotchange", this.__onChildSlotChange, { capture: !0 }), this.__handleSlottedChildren(D), this.__previousSlotAssignedNodes.delete(D));
    }
    setAttribute(D, N) {
      super.setAttribute(D, N);
    }
    get _composedChildren() {
      return !this.isScene && this.exposedShadowRoot ? [...this._distributedShadowRootChildren.filter((D) => D instanceof H), ...this._shadowRootChildren.filter((D) => D instanceof H)] : [...[...this.slottedChildren || []].filter((D) => D instanceof H), ...Array.from(this.children).filter((D) => D instanceof H)];
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return I.get.call(this);
  }, r = function(D) {
    return I.set.call(this, D);
  }, n = /* @__PURE__ */ new WeakMap(), a = function() {
    const D = this.makeThreeObject3d();
    return D.name = `${this.tagName}${this.id ? "#" + this.id : ""} (webgl, ${D.type})`, Ea.add(D), D.matrixAutoUpdate = !1, D;
  }, s = function() {
    P(this, n) && (du(P(this, n)), Ea.delete(P(this, n)), le(this, n, void 0));
  }, o = /* @__PURE__ */ new WeakMap(), c = function() {
    const D = this.makeThreeCSSObject();
    return D.name = `${this.tagName}${this.id ? "#" + this.id : ""} (css3d, ${D.type})`, Ea.add(D), D.matrixAutoUpdate = !1, D;
  }, l = function() {
    P(this, o) && (du(P(this, o)), Ea.delete(P(this, o)), le(this, o, void 0));
  }, h = function() {
    this.traverseSceneGraph((D) => {
      D !== this && P(D, e, t) !== P(this, e, t) && le(D, e, P(this, e, t), r);
    });
  }, u = function() {
    this.composedSceneGraphParent?.three.add(this.three);
    for (const D of this.composedLumeChildren) this.three.add(D.three);
    this.needsUpdate();
  }, f = function() {
    this.composedSceneGraphParent?.threeCSS.add(this.threeCSS);
    for (const D of this.composedLumeChildren) this.threeCSS.add(D.threeCSS);
    this.needsUpdate();
  }, v = /* @__PURE__ */ new WeakMap(), y = m, (() => {
    const D = typeof Symbol == "function" && Symbol.metadata ? Object.create(R[Symbol.metadata] ?? null) : void 0;
    E = [mt], b = [mt], _ = [$i], L = [Ti], W = [Ti], Tn(m, null, E, { kind: "setter", name: "opacity", static: !1, private: !1, access: { has: (N) => "opacity" in N, set: (N, K) => {
      N.opacity = K;
    } }, metadata: D }, null, M), Tn(m, null, b, { kind: "getter", name: "opacity", static: !1, private: !1, access: { has: (N) => "opacity" in N, get: (N) => N.opacity }, metadata: D }, null, M), Tn(m, I = { get: Mu(function() {
      return P(this, i);
    }, "#scene", "get"), set: Mu(function(N) {
      le(this, i, N);
    }, "#scene", "set") }, L, { kind: "accessor", name: "#scene", static: !1, private: !0, access: { has: (N) => wr(e, N), get: (N) => P(N, e, t), set: (N, K) => {
      le(N, e, K, r);
    } }, metadata: D }, G, q), Tn(null, null, _, { kind: "field", name: "debug", static: !1, private: !1, access: { has: (N) => "debug" in N, get: (N) => N.debug, set: (N, K) => {
      N.debug = K;
    } }, metadata: D }, w, k), Tn(null, null, W, { kind: "field", name: "version", static: !1, private: !1, access: { has: (N) => "version" in N, get: (N) => N.version, set: (N, K) => {
      N.version = K;
    } }, metadata: D }, A, z), Tn(null, d = { value: y }, g, { kind: "class", name: y.name, metadata: D }, null, p), H = y = d.value, D && Object.defineProperty(y, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: D });
  })(), ae(m, "css", `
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
	`), pr(y, p), m);
  return H = y;
})();
ap() && globalThis.addEventListener("error", (i) => {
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
let uc;
try {
  uc = $lume ?? {};
} catch {
  uc = {};
}
const so = uc.autoDefineElements ?? !0, MS = 800;
var Fe = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
}, lt = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, Pn = function(i, e, t) {
  return typeof e == "symbol" && (e = e.description ? "[".concat(e.description, "]") : ""), Object.defineProperty(i, "name", { configurable: !0, value: t ? "".concat(t, " ", e) : e });
};
const yS = "0.3.0-alpha.46", hp = () => ` LUME ✨ v${yS} 👉 https://github.com/lume/lume `;
queueMicrotask(() => console.info(hp()));
const bu = cp;
let up = (() => {
  var i, e, t, r, n, a, s, o, c, l, h, u, f, v, m, g, d, p, y, R, M;
  let E = [sr("lume-scene", so)], b, _ = [], w, k = bu, L = [], G, q = [], I = [], W, A = [], z = [], H, D = [], N = [], K, he = [], xe = [], ke, Z, ue, Ae = [], Ie = [], ve, Ce = [], rt = [], Ge, je = [], Ct = [], Et, zt = [], gt = [], Yt, ct = [], ei = [], Tt, Bt = [], $t = [], Kt, F = [], Jt = [], ht, ut = [], ce = [], St, Oe = [], ze = [], T, x = [], V = [], ee, J = [], pe = [], de, B = [], Q = [], Se, Re = [], C = [], ie, te = [], se = [], Me, fe = [], ne = [], Ee, Xe = [], Ne = [], _e, Ye = [], st = [], Va, Jn = [], Zr = [], Zn, Qn, ea = [], Ai = [], Pr, ta, ia = [], Lr = [], ra, na = [], or = [], aa;
  return h = class extends k {
    constructor() {
      super(), we(this, e), ae(this, "isScene", (Fe(this, L), !0)), ae(this, "skipShadowObservation", this.isScene), ae(this, "enableCss", Fe(this, q, !0)), ae(this, "webgl", (Fe(this, I), Fe(this, A, !1))), ae(this, "swapLayers", (Fe(this, z), Fe(this, D, !1))), ae(this, "shadowMode", (Fe(this, N), Fe(this, he, "basic"))), ae(this, "vr", (Fe(this, xe), Fe(this, Ae, !1))), ae(this, "backgroundColor", (Fe(this, Ie), Fe(this, Ce, new Ze("white")))), ae(this, "backgroundOpacity", (Fe(this, rt), Fe(this, je, 0))), ae(this, "background", (Fe(this, Ct), Fe(this, zt, null))), ae(this, "backgroundIntensity", (Fe(this, gt), Fe(this, ct, 1))), ae(this, "backgroundBlur", (Fe(this, ei), Fe(this, Bt, 0))), ae(this, "equirectangularBackground", (Fe(this, $t), Fe(this, F, !1))), ae(this, "environment", (Fe(this, Jt), Fe(this, ut, null))), ae(this, "fogMode", (Fe(this, ce), Fe(this, Oe, "none"))), ae(this, "fogNear", (Fe(this, ze), Fe(this, x, 0))), ae(this, "fogFar", (Fe(this, V), Fe(this, J, 1e3))), ae(this, "fogColor", (Fe(this, pe), Fe(this, B, "gray"))), ae(this, "fogDensity", (Fe(this, Q), Fe(this, Re, 25e-4))), ae(this, "physicallyCorrectLights", (Fe(this, C), Fe(this, te, !1))), ae(this, "cameraNear", (Fe(this, se), Fe(this, fe, 0.1))), ae(this, "cameraFar", (Fe(this, ne), Fe(this, Xe, 1e4))), ae(this, "perspective", (Fe(this, Ne), Fe(this, Ye, MS))), we(this, i, (Fe(this, st), Fe(this, Jn, null))), we(this, n, Fe(this, Zr)), we(this, a, null), we(this, s, null), we(this, o, Fe(this, ea, null)), ae(this, "localClipping", (Fe(this, Ai), Fe(this, ia, !1))), ae(this, "_glLayer", (Fe(this, Lr), null)), ae(this, "_cssLayer", null), ae(this, "_miscLayer", null), ae(this, "glRendererEffect", () => {
        this.webgl && (le(this, a, Qx.singleton()), P(this, a).initialize(this), vr(() => {
          P(this, a).uninitialize(this), le(this, a, null);
        }), At(() => {
          P(this, a).localClippingEnabled = this.localClipping, this.needsUpdate();
        }), At(() => {
          P(this, a).setClearColor(this, this.backgroundColor, this.backgroundOpacity), this.needsUpdate();
        }), At(() => {
          P(this, a).setClearAlpha(this, this.backgroundOpacity), this.needsUpdate();
        }), At(() => {
          P(this, a).setShadowMapType(this, this.shadowMode), this.needsUpdate();
        }), At(() => {
          P(this, a).setPhysicallyCorrectLights(this, this.physicallyCorrectLights), this.needsUpdate();
        }), At(() => {
          if (P(this, a).enableVR(this, this.vr), this.vr) {
            ti.setFrameRequester((O) => (P(this, a).requestFrame(this, O), 0));
            const re = P(this, a).createDefaultVRButton(this);
            re.classList.add("vrButton"), this._miscLayer.appendChild(re);
          } else this.xr;
          this.needsUpdate();
        }), At(() => {
          !this.webgl || !this.background || (P(this, a).enableBackground(this, this.equirectangularBackground, this.backgroundBlur, (re) => {
            this.three.background = re || null, this.needsUpdate();
          }), vr(() => {
            P(this, a).disableBackground(this), this.needsUpdate();
          }));
        }), At(() => {
          this.three.backgroundIntensity = this.backgroundIntensity, this.needsUpdate();
        }), At(() => {
          !this.webgl || !this.environment || (this.environment.match(/\.(jpg|jpeg|png)$/) ? (P(this, a).enableEnvironment(this, (re) => {
            this.three.environment = re, this.needsUpdate();
          }), vr(() => {
            P(this, a).disableEnvironment(this), this.needsUpdate();
          })) : console.warn(`<${this.tagName.toLowerCase()}> environment attribute ignored, the given image type is not currently supported.`));
        }), At(() => {
          const { x: re, y: O } = this.calculatedSize;
          P(this, a).updateResolution(this, re, O);
        }));
      }), ae(this, "fogEffect", () => {
        if (this.fogMode === "none") this.three.fog = null;
        else if (this.fogMode === "linear") {
          const re = this.three.fog = new Rc("deeppink");
          re.near = this.fogNear, re.far = this.fogFar, re.color.set(this.fogColor);
        } else if (this.fogMode === "expo2") {
          const re = this.three.fog = new Ac(new Ze("deeppink").getHex());
          re.color.set(this.fogColor), re.density = this.fogDensity;
        }
        this.needsUpdate();
      }), ae(this, "cameraNearFarEffect", () => {
        const { cameraNear: re, cameraFar: O } = this;
        P(this, e, t) instanceof Vt && (P(this, e, t).near = re, P(this, e, t).far = O, this.needsUpdate());
      }), ae(this, "cameraEffect", () => {
        this._updateCameraAspect(), this._updateCameraPerspective(), this._updateCameraProjection(), this.needsUpdate();
      }), ae(this, "parentSizeEffect", () => {
        if (!this.webgl && !this.enableCss) return;
        const { x: re, y: O } = this.sizeMode;
        (re === "proportional" || re === "p" || O === "proportional" || O === "p") && (Pe(this, e, y).call(this), vr(() => {
          Pe(this, e, R).call(this);
        }));
      }), ae(this, "cssRendererEffect", () => {
        this.enableCss && (le(this, s, Bc.singleton()), P(this, s).initialize(this), vr(() => {
          P(this, s).uninitialize(this), le(this, s, null);
        }), At(() => {
          const { x: re, y: O } = this.calculatedSize;
          P(this, s).updateResolution(this, re, O);
        }));
      }), we(this, f), we(this, m, Fe(this, na, { x: 0, y: 0, z: 0 })), we(this, p, (Fe(this, or), null)), ae(this, "template", () => {
        const re = document.createElement("div");
        re.className = "container";
        const O = document.createElement("div");
        O.className = "CSS3DLayer", this._cssLayer = O, At(() => {
          O.style.zIndex = this.swapLayers ? "1" : "";
        });
        const me = document.createElement("div");
        me.className = "WebGLLayer", this._glLayer = me;
        const It = document.createElement("div");
        It.className = "MiscellaneousLayer", this._miscLayer = It;
        const ki = document.createElement("slot");
        return ki.name = "misc", It.appendChild(ki), re.append(O, me, It), re;
      }), this.sizeMode.set("proportional", "proportional", "literal"), this.size.set(1, 1, 0), this._elementOperations.shouldRender = !0, this._createDefaultCamera(), this._calcSize(), this.needsUpdate();
    }
    get shadowmapType() {
      return this.shadowMode;
    }
    set shadowmapType(re) {
      this.shadowMode = re;
    }
    get threeCamera() {
      return P(this, n);
    }
    get camera() {
      return P(this, e, c);
    }
    get glRenderer() {
      return P(this, a)?.sceneStates.get(this)?.renderer;
    }
    get cssRenderer() {
      return P(this, s)?.sceneStates.get(this)?.renderer;
    }
    get scene() {
      return this;
    }
    drawScene() {
      P(this, a)?.drawScene(this), P(this, s)?.drawScene(this);
    }
    connectedCallback() {
      super.connectedCallback(), this.three.autoUpdate = !1, this.three.matrixWorldAutoUpdate = !1, this.createEffect(this.glRendererEffect), this.createEffect(this.fogEffect), this.createEffect(this.cameraNearFarEffect), this.createEffect(this.cameraEffect), this.createEffect(this.cssRendererEffect), this.createEffect(this.parentSizeEffect), queueMicrotask(() => this.shadowRoot.prepend(new Comment(hp())));
    }
    attributeChangedCallback(re, O, me) {
      super.attributeChangedCallback(re, O, me), re === "slot" && queueMicrotask(() => {
        throw new Error(`Assigning a <lume-scene> to a slot (slot="${me}") is not currently supported and may not work as expected. Instead, wrap the <lume-scene> in another element like a <div>, then assign the wrapper to the slot.`);
      });
    }
    makeThreeObject3d() {
      return new oc();
    }
    makeThreeCSSObject() {
      return new oc();
    }
    traverseSceneGraph(re, O = !1) {
      if (!O) {
        for (const It of this.composedLumeChildren) It.traverseSceneGraph(re, O);
        return;
      }
      let me = Promise.resolve();
      for (const It of this.composedLumeChildren) It.matches(":defined") ? me = me.then(() => It.traverseSceneGraph(re, O)) : me = me.then(() => customElements.whenDefined(It.tagName.toLowerCase())).then(() => It.traverseSceneGraph(re, O));
      return me;
    }
    _createDefaultCamera() {
      gi(() => {
        const re = this.calculatedSize;
        le(this, e, le(this, n, new Vt(P(this, e, u), re.x / re.y || 1, 0.1, 1e4)), r), P(this, n).name = `${this.tagName}${this.id ? "#" + this.id : ""} DEFAULT CAMERA (webgl, ${P(this, n).type})`, this.perspective = this.perspective;
      });
    }
    _updateCameraPerspective() {
      const re = this.perspective;
      P(this, e, t) instanceof Vt && (P(this, e, t).fov = P(this, e, u), P(this, e, t).position.z = re);
    }
    _updateCameraAspect() {
      P(this, e, t) instanceof Vt && (P(this, e, t).aspect = this.calculatedSize.x / this.calculatedSize.y || 1);
    }
    _updateCameraProjection() {
      P(this, e, t) instanceof Vt && P(this, e, t).updateProjectionMatrix();
    }
    _addCamera(re) {
      P(this, f) || le(this, f, /* @__PURE__ */ new Set()), P(this, f).add(re), Pe(this, e, v).call(this, re);
    }
    _removeCamera(re) {
      P(this, f) && (P(this, f).delete(re), P(this, f).size ? (P(this, f).forEach((O) => re = O), Pe(this, e, v).call(this, re)) : (le(this, f, void 0), Pe(this, e, v).call(this)));
    }
    get parentSize() {
      return this.composedLumeParent?.calculatedSize ?? P(this, e, g);
    }
  }, i = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakSet(), t = function() {
    return Zn.get.call(this);
  }, r = function(re) {
    return Zn.set.call(this, re);
  }, n = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), c = function() {
    return Pr.get.call(this);
  }, l = function(re) {
    return Pr.set.call(this, re);
  }, u = function() {
    return 180 * (2 * Math.atan(this.calculatedSize.y / 2 / this.perspective)) / Math.PI;
  }, f = /* @__PURE__ */ new WeakMap(), v = function(re) {
    re ? (le(this, e, null, r), le(this, n, re.three), le(this, e, re, l), this._updateCameraAspect(), this._updateCameraProjection(), this.needsUpdate()) : (this._createDefaultCamera(), le(this, e, null, l));
  }, m = /* @__PURE__ */ new WeakMap(), g = function() {
    return aa.get.call(this);
  }, d = function(re) {
    return aa.set.call(this, re);
  }, p = /* @__PURE__ */ new WeakMap(), y = function() {
    const re = this.composedParent;
    if (!re) throw new Error("A Scene can only be child of HTMLElement or ShadowRoot (f.e. not an SVGElement).");
    le(this, p, new ResizeObserver((O) => {
      for (const me of O) if (me.contentBoxSize) {
        const It = me.contentBoxSize[0] || me.contentBoxSize, { inlineSize: ki, blockSize: sa } = It;
        getComputedStyle(re).writingMode.includes("horizontal") ? Pe(this, e, M).call(this, ki, sa) : Pe(this, e, M).call(this, sa, ki);
      } else {
        const { width: It, height: ki } = me.contentRect;
        Pe(this, e, M).call(this, It, ki);
      }
    })), P(this, p).observe(re);
  }, R = function() {
    P(this, p)?.disconnect(), le(this, p, null);
  }, M = function(re, O) {
    const me = P(this, e, g);
    (me.x != re || me.y != O) && (me.x = re, me.y = O, le(this, e, me, d));
  }, w = h, (() => {
    const re = typeof Symbol == "function" && Symbol.metadata ? Object.create(k[Symbol.metadata] ?? null) : void 0;
    G = [$i], W = [$i], H = [$i], K = [$e], ke = [$e, Ft], Z = [$e], ue = [$i], ve = [$e], Ge = [mt], Et = [$e], Yt = [mt], Tt = [mt], Kt = [$i], ht = [$e], St = [rh], T = [mt], ee = [mt], de = [rh], Se = [mt], ie = [$i], Me = [mt], Ee = [mt], _e = [mt], Va = [Ti], Qn = [Ti], ta = [Ti], ra = [Ti], lt(h, null, ke, { kind: "getter", name: "shadowmapType", static: !1, private: !1, access: { has: (O) => "shadowmapType" in O, get: (O) => O.shadowmapType }, metadata: re }, null, L), lt(h, null, Z, { kind: "setter", name: "shadowmapType", static: !1, private: !1, access: { has: (O) => "shadowmapType" in O, set: (O, me) => {
      O.shadowmapType = me;
    } }, metadata: re }, null, L), lt(h, Zn = { get: Pn(function() {
      return P(this, i);
    }, "#defaultThreeCamera", "get"), set: Pn(function(O) {
      le(this, i, O);
    }, "#defaultThreeCamera", "set") }, Va, { kind: "accessor", name: "#defaultThreeCamera", static: !1, private: !0, access: { has: (O) => wr(e, O), get: (O) => P(O, e, t), set: (O, me) => {
      le(O, e, me, r);
    } }, metadata: re }, Jn, Zr), lt(h, Pr = { get: Pn(function() {
      return P(this, o);
    }, "#camera", "get"), set: Pn(function(O) {
      le(this, o, O);
    }, "#camera", "set") }, Qn, { kind: "accessor", name: "#camera", static: !1, private: !0, access: { has: (O) => wr(e, O), get: (O) => P(O, e, c), set: (O, me) => {
      le(O, e, me, l);
    } }, metadata: re }, ea, Ai), lt(h, aa = { get: Pn(function() {
      return P(this, m);
    }, "#elementParentSize", "get"), set: Pn(function(O) {
      le(this, m, O);
    }, "#elementParentSize", "set") }, ra, { kind: "accessor", name: "#elementParentSize", static: !1, private: !0, access: { has: (O) => wr(e, O), get: (O) => P(O, e, g), set: (O, me) => {
      le(O, e, me, d);
    } }, metadata: re }, na, or), lt(null, null, G, { kind: "field", name: "enableCss", static: !1, private: !1, access: { has: (O) => "enableCss" in O, get: (O) => O.enableCss, set: (O, me) => {
      O.enableCss = me;
    } }, metadata: re }, q, I), lt(null, null, W, { kind: "field", name: "webgl", static: !1, private: !1, access: { has: (O) => "webgl" in O, get: (O) => O.webgl, set: (O, me) => {
      O.webgl = me;
    } }, metadata: re }, A, z), lt(null, null, H, { kind: "field", name: "swapLayers", static: !1, private: !1, access: { has: (O) => "swapLayers" in O, get: (O) => O.swapLayers, set: (O, me) => {
      O.swapLayers = me;
    } }, metadata: re }, D, N), lt(null, null, K, { kind: "field", name: "shadowMode", static: !1, private: !1, access: { has: (O) => "shadowMode" in O, get: (O) => O.shadowMode, set: (O, me) => {
      O.shadowMode = me;
    } }, metadata: re }, he, xe), lt(null, null, ue, { kind: "field", name: "vr", static: !1, private: !1, access: { has: (O) => "vr" in O, get: (O) => O.vr, set: (O, me) => {
      O.vr = me;
    } }, metadata: re }, Ae, Ie), lt(null, null, ve, { kind: "field", name: "backgroundColor", static: !1, private: !1, access: { has: (O) => "backgroundColor" in O, get: (O) => O.backgroundColor, set: (O, me) => {
      O.backgroundColor = me;
    } }, metadata: re }, Ce, rt), lt(null, null, Ge, { kind: "field", name: "backgroundOpacity", static: !1, private: !1, access: { has: (O) => "backgroundOpacity" in O, get: (O) => O.backgroundOpacity, set: (O, me) => {
      O.backgroundOpacity = me;
    } }, metadata: re }, je, Ct), lt(null, null, Et, { kind: "field", name: "background", static: !1, private: !1, access: { has: (O) => "background" in O, get: (O) => O.background, set: (O, me) => {
      O.background = me;
    } }, metadata: re }, zt, gt), lt(null, null, Yt, { kind: "field", name: "backgroundIntensity", static: !1, private: !1, access: { has: (O) => "backgroundIntensity" in O, get: (O) => O.backgroundIntensity, set: (O, me) => {
      O.backgroundIntensity = me;
    } }, metadata: re }, ct, ei), lt(null, null, Tt, { kind: "field", name: "backgroundBlur", static: !1, private: !1, access: { has: (O) => "backgroundBlur" in O, get: (O) => O.backgroundBlur, set: (O, me) => {
      O.backgroundBlur = me;
    } }, metadata: re }, Bt, $t), lt(null, null, Kt, { kind: "field", name: "equirectangularBackground", static: !1, private: !1, access: { has: (O) => "equirectangularBackground" in O, get: (O) => O.equirectangularBackground, set: (O, me) => {
      O.equirectangularBackground = me;
    } }, metadata: re }, F, Jt), lt(null, null, ht, { kind: "field", name: "environment", static: !1, private: !1, access: { has: (O) => "environment" in O, get: (O) => O.environment, set: (O, me) => {
      O.environment = me;
    } }, metadata: re }, ut, ce), lt(null, null, St, { kind: "field", name: "fogMode", static: !1, private: !1, access: { has: (O) => "fogMode" in O, get: (O) => O.fogMode, set: (O, me) => {
      O.fogMode = me;
    } }, metadata: re }, Oe, ze), lt(null, null, T, { kind: "field", name: "fogNear", static: !1, private: !1, access: { has: (O) => "fogNear" in O, get: (O) => O.fogNear, set: (O, me) => {
      O.fogNear = me;
    } }, metadata: re }, x, V), lt(null, null, ee, { kind: "field", name: "fogFar", static: !1, private: !1, access: { has: (O) => "fogFar" in O, get: (O) => O.fogFar, set: (O, me) => {
      O.fogFar = me;
    } }, metadata: re }, J, pe), lt(null, null, de, { kind: "field", name: "fogColor", static: !1, private: !1, access: { has: (O) => "fogColor" in O, get: (O) => O.fogColor, set: (O, me) => {
      O.fogColor = me;
    } }, metadata: re }, B, Q), lt(null, null, Se, { kind: "field", name: "fogDensity", static: !1, private: !1, access: { has: (O) => "fogDensity" in O, get: (O) => O.fogDensity, set: (O, me) => {
      O.fogDensity = me;
    } }, metadata: re }, Re, C), lt(null, null, ie, { kind: "field", name: "physicallyCorrectLights", static: !1, private: !1, access: { has: (O) => "physicallyCorrectLights" in O, get: (O) => O.physicallyCorrectLights, set: (O, me) => {
      O.physicallyCorrectLights = me;
    } }, metadata: re }, te, se), lt(null, null, Me, { kind: "field", name: "cameraNear", static: !1, private: !1, access: { has: (O) => "cameraNear" in O, get: (O) => O.cameraNear, set: (O, me) => {
      O.cameraNear = me;
    } }, metadata: re }, fe, ne), lt(null, null, Ee, { kind: "field", name: "cameraFar", static: !1, private: !1, access: { has: (O) => "cameraFar" in O, get: (O) => O.cameraFar, set: (O, me) => {
      O.cameraFar = me;
    } }, metadata: re }, Xe, Ne), lt(null, null, _e, { kind: "field", name: "perspective", static: !1, private: !1, access: { has: (O) => "perspective" in O, get: (O) => O.perspective, set: (O, me) => {
      O.perspective = me;
    } }, metadata: re }, Ye, st), lt(null, null, ta, { kind: "field", name: "localClipping", static: !1, private: !1, access: { has: (O) => "localClipping" in O, get: (O) => O.localClipping, set: (O, me) => {
      O.localClipping = me;
    } }, metadata: re }, ia, Lr), lt(null, b = { value: w }, E, { kind: "class", name: w.name, metadata: re }, null, _), w = b.value, re && Object.defineProperty(w, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: re });
  })(), ae(h, "observedAttributes", [...bu.observedAttributes || [], "slot"]), ae(h, "css", `
		${Reflect.get(k, "css", w)}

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
	`), Fe(w, _), w;
})();
up.prototype.isScene = !0;
var wu = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, ol = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
};
let kc = (() => {
  var i;
  let e = [sr("lume-element3d", so)], t, r = [], n, a = cp, s, o = [], c = [];
  return i = class extends a {
    constructor() {
      super(), ae(this, "hasShadow", !1), ae(this, "isElement3D", !0), ae(this, "visible", ol(this, o, !0)), ol(this, c), this.composedLumeParent && (this._calcSize(), queueMicrotask(() => this.needsUpdate()));
    }
    get parentSize() {
      const l = this.composedLumeParent;
      return this.scene && this.scene === this.parentElement ? this.scene.calculatedSize : l?.calculatedSize ?? { x: 0, y: 0, z: 0 };
    }
    traverseSceneGraph(l, h = !1) {
      if (l(this), !h) {
        for (const f of this.composedLumeChildren) f.traverseSceneGraph(l, h);
        return;
      }
      let u = Promise.resolve();
      for (const f of this.composedLumeChildren) f.matches(":defined") ? u = u.then(() => f.traverseSceneGraph(l, h)) : u = u.then(() => customElements.whenDefined(f.tagName.toLowerCase())).then(() => f.traverseSceneGraph(l, h));
      return u;
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        this._elementOperations.shouldRender = this.visible, this.three.visible = this.visible, this.needsUpdate();
      });
    }
  }, n = i, (() => {
    const l = typeof Symbol == "function" && Symbol.metadata ? Object.create(a[Symbol.metadata] ?? null) : void 0;
    s = [$i], wu(null, null, s, { kind: "field", name: "visible", static: !1, private: !1, access: { has: (h) => "visible" in h, get: (h) => h.visible, set: (h, u) => {
      h.visible = u;
    } }, metadata: l }, o, c), wu(null, t = { value: n }, e, { kind: "class", name: n.name, metadata: l }, null, r), n = t.value, l && Object.defineProperty(n, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: l });
  })(), ae(i, "css", `
		${Reflect.get(a, "css", n)}

		:host {
			position: absolute;
			top: 0;
			left: 0;
		}
	`), ol(n, r), n;
})();
kc.prototype.isElement3D = !0;
var ll = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, fa = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
};
let dp = (() => {
  var i;
  let e = [sr({ autoDefine: !1 })], t, r = [], n, a = kc, s, o = [], c = [], l, h = [], u = [];
  return i = class extends a {
    constructor() {
      super(...arguments), ae(this, "color", fa(this, o, "white")), ae(this, "intensity", (fa(this, c), fa(this, h, 1))), fa(this, u);
    }
    makeThreeObject3d() {
      return new Oc();
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        typeof this.color == "object" && (this.three.color = this.color), this.three.color = new Ze(this.color), this.needsUpdate();
      }), this.createEffect(() => {
        this.three.intensity = this.intensity, this.needsUpdate();
      });
    }
  }, n = i, (() => {
    const f = typeof Symbol == "function" && Symbol.metadata ? Object.create(a[Symbol.metadata] ?? null) : void 0;
    s = [$e], l = [mt], ll(null, null, s, { kind: "field", name: "color", static: !1, private: !1, access: { has: (v) => "color" in v, get: (v) => v.color, set: (v, m) => {
      v.color = m;
    } }, metadata: f }, o, c), ll(null, null, l, { kind: "field", name: "intensity", static: !1, private: !1, access: { has: (v) => "intensity" in v, get: (v) => v.intensity, set: (v, m) => {
      v.intensity = m;
    } }, metadata: f }, h, u), ll(null, t = { value: n }, e, { kind: "class", name: n.name, metadata: f }, null, r), n = t.value, f && Object.defineProperty(n, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: f }), fa(n, r);
  })(), n;
})();
var Eu = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, cl = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
};
let bS = (() => {
  var i;
  let e = [sr("lume-ambient-light", so)], t, r = [], n, a = dp, s, o = [], c = [];
  return i = class extends a {
    constructor() {
      super(...arguments), ae(this, "intensity", cl(this, o, 1)), cl(this, c);
    }
    makeThreeObject3d() {
      return new jx();
    }
  }, n = i, (() => {
    const l = typeof Symbol == "function" && Symbol.metadata ? Object.create(a[Symbol.metadata] ?? null) : void 0;
    s = [mt], Eu(null, null, s, { kind: "field", name: "intensity", static: !1, private: !1, access: { has: (h) => "intensity" in h, get: (h) => h.intensity, set: (h, u) => {
      h.intensity = u;
    } }, metadata: l }, o, c), Eu(null, t = { value: n }, e, { kind: "class", name: n.name, metadata: l }, null, r), n = t.value, l && Object.defineProperty(n, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: l }), cl(n, r);
  })(), n;
})();
var qi = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
}, Ot = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
};
let wS = (() => {
  var i;
  let e = [sr({ autoDefine: !1 })], t, r = [], n, a = dp, s, o = [], c = [], l, h = [], u = [], f, v = [], m = [], g, d = [], p = [], y, R = [], M = [], E, b = [], _ = [], w, k = [], L = [], G, q = [], I = [];
  return i = class extends a {
    constructor() {
      super(...arguments), ae(this, "castShadow", Ot(this, o, !0)), ae(this, "shadowMapWidth", (Ot(this, c), Ot(this, h, 512))), ae(this, "shadowMapHeight", (Ot(this, u), Ot(this, v, 512))), ae(this, "shadowRadius", (Ot(this, m), Ot(this, d, 3))), ae(this, "shadowBias", (Ot(this, p), Ot(this, R, 0))), ae(this, "shadowNormalBias", (Ot(this, M), Ot(this, b, 0))), ae(this, "shadowCameraNear", (Ot(this, _), Ot(this, k, 1))), ae(this, "shadowCameraFar", (Ot(this, L), Ot(this, q, 2e3))), Ot(this, I);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        const W = this.three;
        W.castShadow = this.castShadow;
        const A = this.three.shadow;
        A.mapSize.width = this.shadowMapWidth, A.mapSize.height = this.shadowMapHeight, A.radius = this.shadowRadius, A.bias = this.shadowBias, A.normalBias = this.shadowNormalBias;
        const z = A.camera;
        z.near = this.shadowCameraNear, z.far = this.shadowCameraFar, A.needsUpdate = !0, this.needsUpdate();
      });
    }
  }, n = i, (() => {
    const W = typeof Symbol == "function" && Symbol.metadata ? Object.create(a[Symbol.metadata] ?? null) : void 0;
    s = [$i], l = [mt], f = [mt], g = [mt], y = [mt], E = [mt], w = [mt], G = [mt], qi(null, null, s, { kind: "field", name: "castShadow", static: !1, private: !1, access: { has: (A) => "castShadow" in A, get: (A) => A.castShadow, set: (A, z) => {
      A.castShadow = z;
    } }, metadata: W }, o, c), qi(null, null, l, { kind: "field", name: "shadowMapWidth", static: !1, private: !1, access: { has: (A) => "shadowMapWidth" in A, get: (A) => A.shadowMapWidth, set: (A, z) => {
      A.shadowMapWidth = z;
    } }, metadata: W }, h, u), qi(null, null, f, { kind: "field", name: "shadowMapHeight", static: !1, private: !1, access: { has: (A) => "shadowMapHeight" in A, get: (A) => A.shadowMapHeight, set: (A, z) => {
      A.shadowMapHeight = z;
    } }, metadata: W }, v, m), qi(null, null, g, { kind: "field", name: "shadowRadius", static: !1, private: !1, access: { has: (A) => "shadowRadius" in A, get: (A) => A.shadowRadius, set: (A, z) => {
      A.shadowRadius = z;
    } }, metadata: W }, d, p), qi(null, null, y, { kind: "field", name: "shadowBias", static: !1, private: !1, access: { has: (A) => "shadowBias" in A, get: (A) => A.shadowBias, set: (A, z) => {
      A.shadowBias = z;
    } }, metadata: W }, R, M), qi(null, null, E, { kind: "field", name: "shadowNormalBias", static: !1, private: !1, access: { has: (A) => "shadowNormalBias" in A, get: (A) => A.shadowNormalBias, set: (A, z) => {
      A.shadowNormalBias = z;
    } }, metadata: W }, b, _), qi(null, null, w, { kind: "field", name: "shadowCameraNear", static: !1, private: !1, access: { has: (A) => "shadowCameraNear" in A, get: (A) => A.shadowCameraNear, set: (A, z) => {
      A.shadowCameraNear = z;
    } }, metadata: W }, k, L), qi(null, null, G, { kind: "field", name: "shadowCameraFar", static: !1, private: !1, access: { has: (A) => "shadowCameraFar" in A, get: (A) => A.shadowCameraFar, set: (A, z) => {
      A.shadowCameraFar = z;
    } }, metadata: W }, q, I), qi(null, t = { value: n }, e, { kind: "class", name: n.name, metadata: W }, null, r), n = t.value, W && Object.defineProperty(n, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: W }), Ot(n, r);
  })(), n;
})();
var Ni = function(i, e, t) {
  for (var r = arguments.length > 2, n = 0; n < e.length; n++) t = r ? e[n].call(i, t) : e[n].call(i);
  return r ? t : void 0;
}, Gr = function(i, e, t, r, n, a) {
  function s(p) {
    if (p !== void 0 && typeof p != "function") throw new TypeError("Function expected");
    return p;
  }
  for (var o = r.kind, c = o === "getter" ? "get" : o === "setter" ? "set" : "value", l = !e && i ? r.static ? i : i.prototype : null, h = e || (l ? Object.getOwnPropertyDescriptor(l, r.name) : {}), u, f = !1, v = t.length - 1; v >= 0; v--) {
    var m = {};
    for (var g in r) m[g] = g === "access" ? {} : r[g];
    for (var g in r.access) m.access[g] = r.access[g];
    m.addInitializer = function(p) {
      if (f) throw new TypeError("Cannot add initializers after decoration has completed");
      a.push(s(p || null));
    };
    var d = (0, t[v])(o === "accessor" ? { get: h.get, set: h.set } : h[c], m);
    if (o === "accessor") {
      if (d === void 0) continue;
      if (d === null || typeof d != "object") throw new TypeError("Object expected");
      (u = s(d.get)) && (h.get = u), (u = s(d.set)) && (h.set = u), (u = s(d.init)) && n.unshift(u);
    } else (u = s(d)) && (o === "field" ? n.unshift(u) : h[c] = u);
  }
  l && Object.defineProperty(l, r.name, h), f = !0;
};
let ES = (() => {
  var i;
  let e = [sr("lume-point-light", so)], t, r = [], n, a = wS, s = [], o, c = [], l = [], h, u = [], f = [], v, m = [], g = [], d, p = [], y = [], R, M;
  return i = class extends a {
    constructor() {
      super(...arguments), ae(this, "intensity", (Ni(this, s), Ni(this, c, 1))), ae(this, "shadowCameraFov", (Ni(this, l), Ni(this, u, 90))), ae(this, "distance", (Ni(this, f), Ni(this, m, 0))), ae(this, "decay", (Ni(this, g), Ni(this, p, 1))), Ni(this, y);
    }
    get power() {
      return this.intensity * 4 * Math.PI;
    }
    set power(E) {
      this.intensity = E / (4 * Math.PI);
    }
    connectedCallback() {
      super.connectedCallback(), this.createEffect(() => {
        const E = this.three;
        E.distance = this.distance, E.decay = this.decay, this.needsUpdate();
      }), this.createEffect(() => {
        if (!this.debug || !this.scene) return;
        const E = new Xx(this.three, this.calculatedSize.x || 100);
        this.scene.three.add(E);
        const b = ti.addRenderTask(() => E.update());
        vr(() => {
          E.dispose(), this.scene.three.remove(E), ti.removeRenderTask(b);
        });
      });
    }
    makeThreeObject3d() {
      return new Vx();
    }
  }, n = i, (() => {
    const E = typeof Symbol == "function" && Symbol.metadata ? Object.create(a[Symbol.metadata] ?? null) : void 0;
    o = [mt], h = [mt], v = [mt], d = [mt], R = [mt], M = [mt], Gr(i, null, R, { kind: "getter", name: "power", static: !1, private: !1, access: { has: (b) => "power" in b, get: (b) => b.power }, metadata: E }, null, s), Gr(i, null, M, { kind: "setter", name: "power", static: !1, private: !1, access: { has: (b) => "power" in b, set: (b, _) => {
      b.power = _;
    } }, metadata: E }, null, s), Gr(null, null, o, { kind: "field", name: "intensity", static: !1, private: !1, access: { has: (b) => "intensity" in b, get: (b) => b.intensity, set: (b, _) => {
      b.intensity = _;
    } }, metadata: E }, c, l), Gr(null, null, h, { kind: "field", name: "shadowCameraFov", static: !1, private: !1, access: { has: (b) => "shadowCameraFov" in b, get: (b) => b.shadowCameraFov, set: (b, _) => {
      b.shadowCameraFov = _;
    } }, metadata: E }, u, f), Gr(null, null, v, { kind: "field", name: "distance", static: !1, private: !1, access: { has: (b) => "distance" in b, get: (b) => b.distance, set: (b, _) => {
      b.distance = _;
    } }, metadata: E }, m, g), Gr(null, null, d, { kind: "field", name: "decay", static: !1, private: !1, access: { has: (b) => "decay" in b, get: (b) => b.decay, set: (b, _) => {
      b.decay = _;
    } }, metadata: E }, p, y), Gr(null, t = { value: n }, e, { kind: "class", name: n.name, metadata: E }, null, r), n = t.value, E && Object.defineProperty(n, Symbol.metadata, { enumerable: !0, configurable: !0, writable: !0, value: E }), Ni(n, r);
  })(), n;
})();
const TS = [up, kc, bS, ES], Tu = "http://www.w3.org/2000/svg", Ru = 5.5, RS = 6, AS = 280, Au = 0.14, CS = 3, PS = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }), Cu = Object.freeze({ "C#": "#178600", "C++": "#38bdf8", C: "#94a3b8", Java: "#b07219", JavaScript: "#f1e05a", TypeScript: "#3178c6", Dart: "#00b4ab", Python: "#3572a5", Shell: "#89e051", HTML: "#e34c26", CSS: "#563d7c", CMake: "#2dd4bf" }), pp = Object.freeze({ dark: { ambientColor: "#7dd3fc", ambientIntensity: 0.55, keyColor: "#2dd4bf", keyIntensity: 680, rimColor: "#38bdf8", rimIntensity: 380, heroTorusColor: "#0d9488", heroTorusOpacity: 0.42, heroTorusRoughness: 0.65, heroTorusMetalness: 0.22, heroBoxColor: "#38bdf8", heroBoxOpacity: 0.34, heroBoxRoughness: 0.72, heroBoxMetalness: 0.18 }, light: { ambientColor: "#e0f2fe", ambientIntensity: 0.95, keyColor: "#0d9488", keyIntensity: 480, rimColor: "#0284c7", rimIntensity: 260, heroTorusColor: "#0f766e", heroTorusOpacity: 0.26, heroTorusRoughness: 0.72, heroTorusMetalness: 0.15, heroBoxColor: "#0369a1", heroBoxOpacity: 0.22, heroBoxRoughness: 0.75, heroBoxMetalness: 0.12 } });
function fp(i, e) {
  try {
    const t = new URL(String(i));
    return t.protocol !== "https:" || t.username || t.password || t.port || e && t.hostname !== e ? null : t.href;
  } catch {
    return null;
  }
}
const LS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function DS(i) {
  const e = fp(i, "github.com");
  if (!e) return null;
  try {
    const t = new URL(e).pathname.split("/").filter(Boolean);
    if (t.length !== 2) return null;
    const r = t[1].replace(/\.git$/i, ""), n = r ? r.toLowerCase() : "";
    return !n || LS.has(n) ? null : n;
  } catch {
    return null;
  }
}
function NS(i) {
  if (!i || typeof i != "string") return null;
  const e = new Date(i);
  if (Number.isNaN(e.getTime())) return null;
  try {
    return `Updated ${PS.format(e)}`;
  } catch {
    return null;
  }
}
function oo(i) {
  return i === "light" ? "light" : "dark";
}
function Pu(i) {
  const e = String(i || "#000000").replace("#", ""), t = e.length === 3 ? e[0] + e[0] + e[1] + e[1] + e[2] + e[2] : e.padEnd(6, "0").slice(0, 6), r = parseInt(t, 16);
  return { r: r >> 16 & 255, g: r >> 8 & 255, b: r & 255 };
}
function Ue(i, e, t) {
  return i + (e - i) * t;
}
function ma(i, e, t) {
  const r = Pu(i), n = Pu(e), a = Math.round(Ue(r.r, n.r, t)), s = Math.round(Ue(r.g, n.g, t)), o = Math.round(Ue(r.b, n.b, t));
  return `#${((1 << 24) + (a << 16) + (s << 8) + o).toString(16).slice(1)}`;
}
function US(i) {
  return 1 - Math.pow(1 - i, 3);
}
function Lt(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function mp() {
  try {
    if (typeof window > "u" || !window.WebGLRenderingContext) return !1;
    const i = document.createElement("canvas");
    return !!(i.getContext("webgl2") || i.getContext("webgl") || i.getContext("experimental-webgl"));
  } catch {
    return !1;
  }
}
function gp() {
  try {
    if (typeof customElements > "u") return !1;
    for (const i of TS) i?.elementName && !customElements.get(i.elementName) && i.defineElement();
    return !!customElements.get("lume-scene");
  } catch {
    return !1;
  }
}
function hi(i, e = {}) {
  const t = document.createElement(i);
  for (const [r, n] of Object.entries(e)) n != null && t.setAttribute(r, String(n));
  return t;
}
const vp = 5;
function IS(i) {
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
function _p(i) {
  if (!i || i.disposed) return;
  let e = 0;
  const t = () => {
    i.rendererRaf = 0, !i.disposed && (IS(i.scene) || (e += 1, e < vp && typeof requestAnimationFrame == "function" && (i.rendererRaf = requestAnimationFrame(t))));
  };
  t();
}
function OS(i, e) {
  const t = i.shadowRoot?.querySelector("canvas");
  if (!t) return null;
  t.style.pointerEvents = "none";
  const r = () => {
    e();
  };
  return t.addEventListener("webglcontextlost", r, { once: !0 }), { canvas: t, handler: r };
}
function xp(i, e) {
  if (!i || i.disposed) return;
  let t = 0;
  const r = () => {
    if (i.canvasRaf = 0, i.disposed) return;
    const n = OS(i.scene, e);
    if (n) {
      i.canvasBinding = n;
      return;
    }
    t += 1, t < vp && typeof requestAnimationFrame == "function" && (i.canvasRaf = requestAnimationFrame(r));
  };
  r();
}
function Lu(i, e) {
  if (!i?.el) return;
  const t = i.parent?.isConnected ? i.parent : e;
  t && (i.nextSibling && i.nextSibling.parentNode === t ? t.insertBefore(i.el, i.nextSibling) : t.appendChild(i.el));
}
function FS(i = 14) {
  const e = document.createElementNS(Tu, "svg");
  e.setAttribute("viewBox", "0 0 24 24"), e.setAttribute("width", String(i)), e.setAttribute("height", String(i)), e.setAttribute("fill", "none"), e.setAttribute("stroke", "currentColor"), e.setAttribute("stroke-width", "2.2"), e.setAttribute("stroke-linecap", "round"), e.setAttribute("stroke-linejoin", "round"), e.setAttribute("aria-hidden", "true");
  const t = document.createElementNS(Tu, "path");
  return t.setAttribute("d", "M7 17L17 7M7 7h10v10"), e.appendChild(t), e;
}
function zS(i, e) {
  if (!i || typeof i != "object") return null;
  const t = DS(e);
  if (!t || !Object.prototype.hasOwnProperty.call(i, t)) return null;
  const r = i[t];
  return r && typeof r == "object" ? r : null;
}
function Sp(i, e, t) {
  i.replaceChildren();
  const r = zS(t, e.repoUrl);
  if (!r) return;
  if (r.language && typeof r.language == "string") {
    const s = document.createElement("span");
    s.className = "telemetry-item";
    const o = document.createElement("span");
    o.className = "telemetry-dot", o.setAttribute("aria-hidden", "true");
    const c = Object.prototype.hasOwnProperty.call(Cu, r.language) ? Cu[r.language] : null;
    c && (o.style.backgroundColor = c);
    const l = document.createElement("span");
    l.textContent = r.language, s.append(o, l), i.appendChild(s);
  }
  const n = NS(r.pushedAt);
  if (n) {
    const s = document.createElement("span");
    s.className = "telemetry-item telemetry-updated", s.textContent = n, i.appendChild(s);
  }
  const a = Number(r.stars);
  if (Number.isFinite(a) && a > 0) {
    const s = document.createElement("span");
    s.className = "telemetry-item telemetry-stars", s.textContent = `★ ${Math.floor(a)}`, s.setAttribute("aria-label", `${Math.floor(a)} GitHub stars`), i.appendChild(s);
  }
}
function Mp(i) {
  return { ...pp[oo(i)] };
}
function BS(i, e, t) {
  return { ambientColor: ma(i.ambientColor, e.ambientColor, t), ambientIntensity: Ue(i.ambientIntensity, e.ambientIntensity, t), keyColor: ma(i.keyColor, e.keyColor, t), keyIntensity: Ue(i.keyIntensity, e.keyIntensity, t), rimColor: ma(i.rimColor, e.rimColor, t), rimIntensity: Ue(i.rimIntensity, e.rimIntensity, t), heroTorusColor: ma(i.heroTorusColor, e.heroTorusColor, t), heroTorusOpacity: Ue(i.heroTorusOpacity, e.heroTorusOpacity, t), heroTorusRoughness: Ue(i.heroTorusRoughness, e.heroTorusRoughness, t), heroTorusMetalness: Ue(i.heroTorusMetalness, e.heroTorusMetalness, t), heroBoxColor: ma(i.heroBoxColor, e.heroBoxColor, t), heroBoxOpacity: Ue(i.heroBoxOpacity, e.heroBoxOpacity, t), heroBoxRoughness: Ue(i.heroBoxRoughness, e.heroBoxRoughness, t), heroBoxMetalness: Ue(i.heroBoxMetalness, e.heroBoxMetalness, t) };
}
function Bn(i, e, t) {
  if (i) {
    i.setAttribute("color", e), i.setAttribute("intensity", String(Math.round(t)));
    try {
      i.color = e, i.intensity = t;
    } catch {
    }
  }
}
let Er = "dark", jt = null, Pt = null;
function kS(i, e) {
  !i || i.disposed || (Bn(i.ambientLight, e.ambientColor, e.ambientIntensity), Bn(i.keyLight, e.keyColor, e.keyIntensity), Bn(i.rimLight, e.rimColor, e.rimIntensity));
}
function Zs(i) {
  return Math.floor(i / 2) * 2;
}
function Du(i) {
  if (!i || i.disposed) return;
  const e = i.container.clientWidth || 420, t = Math.max(280, e - 20), r = Zs(Lt(e * 0.7, 240, 312)), n = Zs(Lt(Math.min(t, 408), 280, 408));
  i.portraitNode.setAttribute("size", `${r} ${r} 0`), i.portraitNode.setAttribute("position", "0 -48 -24"), i.codeNode.setAttribute("size", `${n} 176 0`), i.codeNode.setAttribute("position", "0 132 0");
}
function Gc(i) {
  if (i.motorTask) {
    try {
      ti.removeRenderTask(i.motorTask);
    } catch {
    }
    i.motorTask = null;
  }
}
function yp(i) {
  !i || i.disposed || i.paused || i.motorTask || (i.motorTask = ti.addRenderTask(() => {
    if (i.disposed || i.paused) return Gc(i), !1;
    i.curRotX = Ue(i.curRotX, i.targetRotX, 0.1), i.curRotY = Ue(i.curRotY, i.targetRotY, 0.1), i.curLightX = Ue(i.curLightX, i.targetLightX, 0.12), i.curLightY = Ue(i.curLightY, i.targetLightY, 0.12);
    const e = Math.abs(i.curRotX) < 0.03 && i.targetRotX === 0 ? 0 : i.curRotX, t = Math.abs(i.curRotY) < 0.03 && i.targetRotY === 0 ? 0 : i.curRotY;
    return i.deskRig.setAttribute("rotation", `${e.toFixed(2)} ${t.toFixed(2)} 0`), i.keyLight.setAttribute("position", `${i.curLightX.toFixed(1)} ${i.curLightY.toFixed(1)} 280`), !0;
  }));
}
function QS(i = {}) {
  const { container: e, restoreParent: t, theme: r, onContextLost: n } = i;
  if (!e || !(e instanceof HTMLElement)) return { ok: !1, reason: "invalid-container" };
  if (jt && !jt.disposed && jt.container === e) return r && Rp(r), { ok: !0 };
  if (jt && dc(), !mp() || !gp()) return { ok: !1, reason: "webgl-unavailable" };
  const a = t || e.querySelector(".portrait-stage"), s = e.querySelector(".portrait-frame") || a?.querySelector(".portrait-frame"), o = e.querySelector(".code-card") || a?.querySelector(".code-card");
  if (!a || !s || !o) return { ok: !1, reason: "invalid-container" };
  Er = oo(r ?? Er);
  const c = Mp(Er), l = { el: s, parent: s.parentNode, nextSibling: s.nextSibling, margin: s.style.margin }, h = { el: o, parent: o.parentNode, nextSibling: o.nextSibling, margin: o.style.margin, marginTop: o.style.marginTop, marginLeft: o.style.marginLeft, marginRight: o.style.marginRight }, u = hi("lume-scene", { webgl: "true", "shadowmap-type": "none", perspective: "1000", "swap-layers": "true", "background-opacity": "0" }), f = hi("lume-ambient-light", { color: c.ambientColor, intensity: String(c.ambientIntensity), "cast-shadow": "false", "aria-hidden": "true" }), v = hi("lume-point-light", { color: c.keyColor, intensity: String(Math.round(c.keyIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "120 -90 280", "aria-hidden": "true" }), m = hi("lume-point-light", { color: c.rimColor, intensity: String(Math.round(c.rimIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "-220 140 -60", "aria-hidden": "true" }), g = hi("lume-element3d", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 0 0", rotation: "0 0 0" }), d = hi("lume-element3d", { class: "hero-portrait-mount", "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 -48 -24", size: "300 300 0" }), p = hi("lume-element3d", { class: "hero-code-mount", "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 132 0", size: "384 176 0" });
  s.style.margin = "0", o.style.margin = "0", d.appendChild(s), p.appendChild(o), g.append(d, p), u.append(f, v, m, g), e.classList.add("is-lume-mounted"), e.appendChild(u);
  const y = { disposed: !1, paused: !1, container: e, originParent: a, scene: u, ambientLight: f, keyLight: v, rimLight: m, deskRig: g, portraitNode: d, codeNode: p, savedPortrait: l, savedCodeCard: h, palette: c, themeRaf: 0, rendererRaf: 0, canvasRaf: 0, canvasBinding: null, motorTask: null, resizeObserver: null, pointerTarget: e.closest(".hero") || e, onPointerMove: null, onPointerLeave: null, onContextLost: typeof n == "function" ? n : null, curRotX: 0, curRotY: 0, targetRotX: 0, targetRotY: 0, curLightX: 120, curLightY: -90, targetLightX: 120, targetLightY: -90 };
  return jt = y, Du(y), _p(y), xp(y, () => {
    if (y.disposed) return;
    const R = y.onContextLost;
    dc(), R && R("hero");
  }), y.onPointerMove = (R) => {
    if (y.disposed || y.paused) return;
    const M = y.pointerTarget.getBoundingClientRect();
    if (!M.width || !M.height) return;
    const E = Lt((R.clientX - M.left) / M.width, 0, 1) * 2 - 1, b = Lt((R.clientY - M.top) / M.height, 0, 1) * 2 - 1;
    y.targetRotY = E * Ru, y.targetRotX = -b * Ru, y.targetLightX = E * 240, y.targetLightY = b * 180;
  }, y.onPointerLeave = () => {
    y.disposed || (y.targetRotX = 0, y.targetRotY = 0, y.targetLightX = 120, y.targetLightY = -90);
  }, y.pointerTarget.addEventListener("pointermove", y.onPointerMove, { passive: !0 }), y.pointerTarget.addEventListener("pointerleave", y.onPointerLeave, { passive: !0 }), typeof ResizeObserver == "function" && (y.resizeObserver = new ResizeObserver(() => {
    Du(y);
  }), y.resizeObserver.observe(e)), yp(y), { ok: !0 };
}
function eM(i) {
  !jt || jt.disposed || (jt.paused = !!i, jt.paused ? Gc(jt) : yp(jt));
}
function dc() {
  const i = jt;
  if (!i || i.disposed) return;
  i.disposed = !0, jt = null, i.pointerTarget && i.onPointerMove && i.pointerTarget.removeEventListener("pointermove", i.onPointerMove), i.pointerTarget && i.onPointerLeave && i.pointerTarget.removeEventListener("pointerleave", i.onPointerLeave), i.canvasBinding && (i.canvasBinding.canvas.removeEventListener("webglcontextlost", i.canvasBinding.handler), i.canvasBinding = null), i.resizeObserver && (i.resizeObserver.disconnect(), i.resizeObserver = null), Gc(i), i.themeRaf && cancelAnimationFrame(i.themeRaf), i.rendererRaf && cancelAnimationFrame(i.rendererRaf), i.canvasRaf && cancelAnimationFrame(i.canvasRaf);
  const { savedPortrait: e, savedCodeCard: t, originParent: r, container: n, scene: a } = i;
  t?.el && (t.el.style.margin = t.margin || "", t.el.style.marginTop = t.marginTop || "", t.el.style.marginLeft = t.marginLeft || "", t.el.style.marginRight = t.marginRight || "", Lu(t, r)), e?.el && (e.el.style.margin = e.margin || "", Lu(e, r)), n.classList.remove("is-lume-mounted");
  const s = a?.glRenderer;
  a?.remove();
  try {
    s?.dispose?.();
  } catch {
  }
}
function GS(i, e) {
  !i || i.disposed || (Bn(i.ambientLight, e.ambientColor, e.ambientIntensity), Bn(i.keyLight, e.keyColor, e.keyIntensity), Bn(i.rimLight, e.rimColor, e.rimIntensity));
}
function qn(i) {
  const e = i ? i.projects.length : 0;
  if (!i || e === 0) return { activeIndex: -1, count: 0, project: null };
  const t = Lt(i.activeIndex, 0, e - 1);
  return { activeIndex: t, count: e, project: i.projects[t] || null };
}
function Qs(i, e) {
  return e <= 0 ? 0 : (i % e + e) % e;
}
function bp(i, e, t) {
  if (t <= 1) return 0;
  if (t === 2) return i === e ? 0 : 1;
  const r = Math.abs(i - e);
  return Math.min(r, t - r);
}
function HS(i, e, t) {
  if (t <= 1) return 0;
  if (t === 2) return i - e;
  let r = ((i - e) % t + t) % t;
  return r > t / 2 && (r -= t), r;
}
function WS(i, e, t) {
  if (t <= 1) return 0;
  let r = ((i - e) % t + t) % t;
  return r > t / 2 && (r -= t), r;
}
function wp(i) {
  return i >= 960 ? 2 : i >= 640 ? 1 : 0;
}
function VS(i, e) {
  const t = Math.abs(i) < 5e-4 ? 0 : i, r = Math.abs(t), n = t === 0 ? 0 : Math.sign(t);
  if (r === 0) return { x: 0, z: 0, rotY: 0, opacity: 1, scrim: 0, scale: 1, zIndex: 30, visible: !0 };
  if (e >= 960) {
    if (r <= 1) {
      const c = r;
      return { x: n * Ue(0, e * 0.215, c), z: Ue(0, -95, c), rotY: -n * Ue(0, 24, c), opacity: 1, scrim: Ue(0, 0.26, c), scale: Ue(1, 0.88, c), zIndex: Math.round(Ue(30, 20, c)), visible: !0 };
    }
    if (r <= 2) {
      const c = r - 1;
      return { x: n * Ue(e * 0.215, e * 0.372, c), z: Ue(-95, -205, c), rotY: -n * Ue(24, 38, c), opacity: 1, scrim: Ue(0.26, 0.5, c), scale: Ue(0.88, 0.76, c), zIndex: Math.round(Ue(20, 10, c)), visible: !0 };
    }
    const s = Lt((r - 2) / 0.45, 0, 1), o = Lt(r - 2, 0, 1);
    return { x: n * Ue(e * 0.372, e * 0.28, s), z: Ue(-205, -340, o), rotY: -n * Ue(38, 48, s), opacity: Ue(1, 0, s), scrim: Ue(0.5, 0.62, s), scale: Ue(0.76, 0.66, s), zIndex: Math.max(1, Math.round(Ue(10, 1, s))), visible: s < 0.99 };
  }
  if (e >= 640) {
    if (r <= 1) {
      const o = r;
      return { x: n * Ue(0, e * 0.29, o), z: Ue(0, -100, o), rotY: -n * Ue(0, 24, o), opacity: 1, scrim: Ue(0, 0.26, o), scale: Ue(1, 0.88, o), zIndex: Math.round(Ue(30, 20, o)), visible: !0 };
    }
    const s = Lt((r - 1) / 0.85, 0, 1);
    return { x: n * Ue(e * 0.29, e * 0.22, s), z: Ue(-100, -260, s), rotY: -n * Ue(24, 42, s), opacity: Ue(1, 0, s), scrim: Ue(0.26, 0.58, s), scale: Ue(0.88, 0.66, s), zIndex: Math.max(1, Math.round(Ue(20, 1, s))), visible: s < 0.99 };
  }
  const a = Lt(r / 0.95, 0, 1);
  return { x: n * Ue(0, e * 0.72, a), z: Ue(0, -160, a), rotY: -n * Ue(0, 22, a), opacity: Ue(1, 0, a), scrim: Ue(0, 0.36, a), scale: Ue(1, 0.86, a), zIndex: Math.max(1, Math.round(Ue(30, 1, a))), visible: a < 0.99 };
}
function Ep(i) {
  if (!i || i.disposed) return;
  const e = i.container.clientWidth || 720, t = i.container.clientHeight || 460, r = e >= 960 ? Lt(e * 0.33, 300, 356) : e >= 640 ? Lt(e * 0.46, 280, 360) : Lt(e * 0.84, 250, 340), n = Zs(r), a = Zs(Lt(t - 48, 396, 436)), s = i.projects.length;
  i.stageWidth = e, i.cardWidth = n, i.cardHeight = a, i.container.classList.toggle("is-single", s <= 1), i.ring.setAttribute("position", "0 0 0"), i.ring.setAttribute("rotation", "0 0 0"), s !== 0 && i.items.forEach((o) => {
    o.node.setAttribute("size", `${n} ${a} 0`);
  });
}
function kn(i) {
  if (!i || i.disposed) return;
  const e = i.projects.length, t = i.stageWidth || i.container.clientWidth || 720;
  i.ring.setAttribute("position", "0 0 0"), i.ring.setAttribute("rotation", "0 0 0"), e !== 0 && i.items.forEach((r, n) => {
    const a = e === 1 ? 0 : HS(n, i.currentPos, e), s = VS(a, t), o = s.x === 0 && s.z === 0 ? "0 0 0" : `${s.x.toFixed(1)} 0 ${s.z.toFixed(1)}`, c = s.rotY === 0 ? "0 0 0" : `0 ${s.rotY.toFixed(2)} 0`, l = s.scale === 1 ? "1 1 1" : `${s.scale.toFixed(3)} ${s.scale.toFixed(3)} 1`, h = s.visible ? "visible" : "hidden";
    r.node.setAttribute("position", o), r.node.setAttribute("rotation", c), r.node.setAttribute("scale", l), r.node.style.zIndex = String(s.zIndex), r.node.style.visibility = h, r.node.style.pointerEvents = s.visible ? "auto" : "none", r.card.style.opacity = s.opacity === 1 ? "1" : s.opacity === 0 ? "0" : s.opacity.toFixed(3), r.card.style.setProperty("--monolith-scrim", s.scrim === 0 ? "0" : s.scrim.toFixed(3)), r.card.style.visibility = h, r.card.style.transform = "none";
  });
}
function Fa(i) {
  const e = i.projects.length, t = i.stageWidth || i.container.clientWidth || 720, r = wp(t);
  i.items.forEach((n, a) => {
    const s = bp(a, i.activeIndex, e), o = n.card, c = n.node, l = s === 0, h = !l && s === 1 && r >= 1, u = !l && s === 2 && r >= 2, f = !l && !h && !u;
    o.classList.toggle("is-active", l), o.classList.toggle("is-flank", h), o.classList.toggle("is-outer", u), o.classList.toggle("is-rear", f), c.classList.toggle("is-active-node", l), c.classList.toggle("is-flank-node", h), c.classList.toggle("is-outer-node", u), c.classList.toggle("is-rear-node", f), l ? (o.removeAttribute("aria-hidden"), o.inert = !1) : (o.setAttribute("aria-hidden", "true"), o.inert = !0);
  });
}
function Hc(i) {
  i.ringRaf && (cancelAnimationFrame(i.ringRaf), i.ringRaf = 0);
}
function lo(i, e = !1) {
  if (!i || i.disposed) return;
  if (e || i.paused) {
    i.currentPos = i.targetPos, kn(i);
    return;
  }
  if (i.ringRaf) return;
  const t = () => {
    if (i.disposed || i.paused) {
      i.ringRaf = 0;
      return;
    }
    const r = i.projects.length, n = r >= 3 ? WS(i.targetPos, i.currentPos, r) : i.targetPos - i.currentPos;
    if (Math.abs(n) < 4e-3) {
      i.currentPos = i.targetPos, kn(i), i.ringRaf = 0;
      return;
    }
    i.currentPos = r >= 3 ? Qs(i.currentPos + n * Au, r) : i.currentPos + n * Au, kn(i), i.ringRaf = requestAnimationFrame(t);
  };
  i.ringRaf = requestAnimationFrame(t);
}
function jS(i, e, t) {
  const r = document.createElement("article");
  r.className = "carousel-monolith", r.setAttribute("data-project-id", e.id);
  const n = document.createElement("div");
  n.className = "project-card-top";
  const a = document.createElement("span");
  if (a.className = "project-meta", a.textContent = e.categoryLabel, n.appendChild(a), e.featured) {
    const d = document.createElement("span");
    d.className = "project-featured-tag", d.textContent = "Featured", n.appendChild(d);
  }
  r.appendChild(n);
  const s = document.createElement("h3");
  s.className = "project-title", s.textContent = e.title, r.appendChild(s);
  const o = document.createElement("p");
  o.className = "project-desc", o.textContent = e.summary, r.appendChild(o);
  const c = document.createElement("div");
  c.className = "project-telemetry monolith-telemetry", c.setAttribute("data-telemetry-slot", e.id), Sp(c, e, t), r.appendChild(c);
  const l = document.createElement("div");
  l.className = "project-tags";
  const h = Array.isArray(e.tags) ? e.tags : [], u = h.slice(0, CS);
  for (const d of u) {
    const p = document.createElement("span");
    p.className = "project-tag", p.textContent = d, l.appendChild(p);
  }
  const f = h.length - u.length;
  if (f > 0) {
    const d = document.createElement("span");
    d.className = "project-tag-more", d.textContent = `+${f} more`, l.appendChild(d);
  }
  r.appendChild(l);
  const v = document.createElement("div");
  v.className = "project-actions";
  const m = fp(e.repoUrl, "github.com");
  if (m) {
    const d = document.createElement("a");
    d.className = "project-link", d.href = m, d.target = "_blank", d.rel = "noopener noreferrer";
    const p = document.createElement("span");
    p.textContent = "Source", d.append(p, FS(14)), v.appendChild(d);
  }
  const g = document.createElement("button");
  return g.type = "button", g.className = "details-btn", g.setAttribute("data-open-modal", e.id), g.textContent = "Details →", g.addEventListener("click", (d) => {
    if (i.suppressClick) {
      d.preventDefault(), d.stopPropagation();
      return;
    }
    i.onOpenModal && i.onOpenModal(e.id, g);
  }), v.appendChild(g), r.appendChild(v), { card: r, telemetrySlot: c };
}
function XS(i, e, t) {
  i.projects = e.slice(), i.telemetryMap = t || null, i.items.forEach((r, n) => {
    Sp(r.telemetrySlot, i.projects[n], i.telemetryMap);
  });
}
function Tp(i, e, t, r = 0) {
  i.ring.replaceChildren(), i.items = [], i.projects = Array.isArray(e) ? e.slice() : [], i.telemetryMap = t || null;
  const n = i.projects.length;
  i.activeIndex = n > 0 ? Lt(r, 0, n - 1) : -1, i.targetPos = i.activeIndex >= 0 ? i.activeIndex : 0, i.currentPos = i.targetPos, i.projects.forEach((a) => {
    const s = hi("lume-element3d", { class: "carousel-monolith-node", "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5" }), { card: o, telemetrySlot: c } = jS(i, a, i.telemetryMap);
    s.addEventListener("click", () => {
      if (i.disposed || i.paused || i.suppressClick || i.projects.length <= 1) return;
      const l = i.items.findIndex((v) => v.node === s);
      if (l === -1 || l === i.activeIndex) return;
      const h = i.stageWidth || i.container.clientWidth || 720, u = wp(h), f = bp(l, i.activeIndex, i.projects.length);
      f >= 1 && f <= u && YS(l);
    }), s.appendChild(o), i.ring.appendChild(s), i.items.push({ id: a.id, node: s, card: o, telemetrySlot: c });
  }), Ep(i), Fa(i), kn(i);
}
function za(i) {
  !i || i.disposed || !i.onActiveChange || i.onActiveChange(qn(i));
}
function tM(i = {}) {
  const { container: e, projects: t = [], telemetryMap: r = null, theme: n, initialIndex: a = 0, onActiveChange: s, onOpenModal: o, onContextLost: c } = i;
  if (!e || !(e instanceof HTMLElement)) return { ok: !1, reason: "invalid-container" };
  if (Pt && !Pt.disposed && Pt.container === e) return n && Rp(n), qS(t, r), { ok: !0 };
  if (Pt && pc(), !mp() || !gp()) return { ok: !1, reason: "webgl-unavailable" };
  Er = oo(n ?? Er);
  const l = Mp(Er), h = hi("lume-scene", { webgl: "true", "shadowmap-type": "none", perspective: "1100", "swap-layers": "true", "background-opacity": "0" });
  h.style.touchAction = "pan-y";
  const u = hi("lume-ambient-light", { color: l.ambientColor, intensity: String(l.ambientIntensity), "cast-shadow": "false", "aria-hidden": "true" }), f = hi("lume-point-light", { color: l.keyColor, intensity: String(Math.round(l.keyIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "180 -140 340", "aria-hidden": "true" }), v = hi("lume-point-light", { color: l.rimColor, intensity: String(Math.round(l.rimIntensity)), "cast-shadow": "false", "align-point": "0.5 0.5 0.5", position: "-240 120 -80", "aria-hidden": "true" }), m = hi("lume-element3d", { "align-point": "0.5 0.5 0.5", "mount-point": "0.5 0.5 0.5", position: "0 0 0", rotation: "0 0 0" });
  h.append(u, f, v, m), e.replaceChildren(h);
  const g = { disposed: !1, paused: !1, container: e, scene: h, ambientLight: u, keyLight: f, rimLight: v, ring: m, projects: [], items: [], telemetryMap: r, activeIndex: 0, stageWidth: 720, cardWidth: 340, cardHeight: 370, currentPos: 0, targetPos: 0, palette: l, themeRaf: 0, ringRaf: 0, rendererRaf: 0, canvasRaf: 0, canvasBinding: null, resizeObserver: null, onActiveChange: typeof s == "function" ? s : null, onOpenModal: typeof o == "function" ? o : null, onContextLost: typeof c == "function" ? c : null, pointerId: null, dragStartX: 0, dragStartY: 0, dragStartPos: 0, dragging: !1, suppressClick: !1, clickResetTimer: 0, onPointerDown: null, onPointerMove: null, onPointerUp: null, onPointerCancel: null };
  Pt = g, Tp(g, t, r, a), _p(g), xp(g, () => {
    if (g.disposed) return;
    const p = g.onContextLost;
    pc(), p && p("carousel");
  }), g.onPointerDown = (p) => {
    g.disposed || g.paused || g.projects.length <= 1 || p.button !== void 0 && p.button !== 0 || (g.pointerId = p.pointerId, g.dragStartX = p.clientX, g.dragStartY = p.clientY, g.dragStartPos = g.currentPos, g.dragging = !1, g.suppressClick = !1);
  }, g.onPointerMove = (p) => {
    if (g.disposed || g.paused || g.pointerId !== p.pointerId) return;
    const y = p.clientX - g.dragStartX, R = p.clientY - g.dragStartY;
    if (!g.dragging) {
      if (Math.abs(y) < RS) return;
      if (Math.abs(R) > Math.abs(y)) {
        g.pointerId = null;
        return;
      }
      g.dragging = !0, g.suppressClick = !0, e.classList.add("is-dragging"), Hc(g);
      try {
        e.setPointerCapture(p.pointerId);
      } catch {
      }
    }
    const M = Math.max(g.stageWidth || e.clientWidth || 360, 260) * 0.22, E = g.projects.length;
    E === 2 ? g.currentPos = Lt(g.dragStartPos - y / M, -0.35, 1.35) : g.currentPos = Qs(g.dragStartPos - y / M, E), kn(g);
  };
  const d = (p) => {
    if (g.pointerId !== p.pointerId) return;
    const y = g.dragging, R = p.clientX - g.dragStartX;
    g.pointerId = null, g.dragging = !1, e.classList.remove("is-dragging");
    try {
      e.hasPointerCapture?.(p.pointerId) && e.releasePointerCapture(p.pointerId);
    } catch {
    }
    if (!y) return;
    const M = g.projects.length;
    M === 2 ? R < -36 ? g.activeIndex = 1 : R > 36 ? g.activeIndex = 0 : g.activeIndex = Lt(Math.round(g.currentPos), 0, 1) : M >= 3 && (g.activeIndex = Qs(Math.round(g.currentPos), M)), g.targetPos = g.activeIndex, Fa(g), lo(g), za(g), g.clickResetTimer && clearTimeout(g.clickResetTimer), g.clickResetTimer = setTimeout(() => {
      g.clickResetTimer = 0, g.disposed || (g.suppressClick = !1);
    }, 0);
  };
  return g.onPointerUp = d, g.onPointerCancel = d, e.addEventListener("pointerdown", g.onPointerDown), e.addEventListener("pointermove", g.onPointerMove), e.addEventListener("pointerup", g.onPointerUp), e.addEventListener("pointercancel", g.onPointerCancel), typeof ResizeObserver == "function" && (g.resizeObserver = new ResizeObserver(() => {
    Ep(g), Fa(g), kn(g);
  }), g.resizeObserver.observe(e)), za(g), { ok: !0 };
}
function qS(i = [], e = null) {
  const t = Pt;
  if (!t || t.disposed) return { activeIndex: -1, count: 0, project: null };
  const r = Array.isArray(i) ? i : [];
  if (r.length === t.projects.length && r.every((a, s) => a && t.projects[s] && a.id === t.projects[s].id)) return XS(t, r, e), qn(t);
  Tp(t, r, e, 0);
  const n = qn(t);
  return za(t), n;
}
function iM(i = 0) {
  const e = Pt;
  if (!e || e.disposed || e.projects.length === 0) return { activeIndex: -1, count: 0, project: null };
  const t = e.projects.length, r = Number(i) || 0;
  if (t === 1 || r === 0) return qn(e);
  t === 2 ? e.activeIndex = Lt(e.activeIndex + r, 0, 1) : e.activeIndex = Qs(e.activeIndex + r, t), e.targetPos = e.activeIndex, Fa(e), lo(e);
  const n = qn(e);
  return za(e), n;
}
function YS(i = 0) {
  const e = Pt;
  if (!e || e.disposed || e.projects.length === 0) return { activeIndex: -1, count: 0, project: null };
  e.activeIndex = Lt(Math.floor(Number(i) || 0), 0, e.projects.length - 1), e.targetPos = e.activeIndex, Fa(e), lo(e);
  const t = qn(e);
  return za(e), t;
}
function rM(i) {
  !Pt || Pt.disposed || (Pt.paused = !!i, Pt.paused ? Hc(Pt) : lo(Pt));
}
function pc() {
  const i = Pt;
  if (!i || i.disposed) return;
  i.disposed = !0, Pt = null;
  const { container: e, scene: t } = i;
  e && (i.onPointerDown && e.removeEventListener("pointerdown", i.onPointerDown), i.onPointerMove && e.removeEventListener("pointermove", i.onPointerMove), i.onPointerUp && e.removeEventListener("pointerup", i.onPointerUp), i.onPointerCancel && e.removeEventListener("pointercancel", i.onPointerCancel), e.classList.remove("is-dragging", "is-single")), i.canvasBinding && (i.canvasBinding.canvas.removeEventListener("webglcontextlost", i.canvasBinding.handler), i.canvasBinding = null), i.resizeObserver && (i.resizeObserver.disconnect(), i.resizeObserver = null), Hc(i), i.themeRaf && cancelAnimationFrame(i.themeRaf), i.rendererRaf && cancelAnimationFrame(i.rendererRaf), i.canvasRaf && cancelAnimationFrame(i.canvasRaf), i.clickResetTimer && (clearTimeout(i.clickResetTimer), i.clickResetTimer = 0);
  const r = t?.glRenderer;
  t?.remove();
  try {
    r?.dispose?.();
  } catch {
  }
}
function Nu(i, e, t) {
  if (!i || i.disposed) return;
  i.themeRaf && (cancelAnimationFrame(i.themeRaf), i.themeRaf = 0);
  const r = { ...i.palette };
  if (i.paused) {
    i.palette = { ...e }, t(i, i.palette);
    return;
  }
  const n = performance.now(), a = (s) => {
    if (i.disposed) {
      i.themeRaf = 0;
      return;
    }
    const o = Lt((s - n) / AS, 0, 1), c = US(o);
    i.palette = BS(r, e, c), t(i, i.palette), o < 1 ? i.themeRaf = requestAnimationFrame(a) : i.themeRaf = 0;
  };
  i.themeRaf = requestAnimationFrame(a);
}
function Rp(i) {
  Er = oo(i);
  const e = pp[Er];
  jt && !jt.disposed && Nu(jt, e, kS), Pt && !Pt.disposed && Nu(Pt, e, GS);
}
function nM() {
  dc(), pc();
}
export {
  nM as destroy,
  pc as destroyCarousel,
  dc as destroyHero,
  YS as goToProject,
  tM as initCarouselScene,
  QS as initHeroScene,
  rM as setCarouselPaused,
  eM as setHeroPaused,
  iM as stepCarousel,
  qS as updateProjects,
  Rp as updateTheme
};
