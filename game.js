import {createTheatre} from "./theatre.js?v=stage25";
import { GIFT_THRESHOLD, readOptions } from "./roles.js?v=stage25";
import { roleComponents, boardPlan } from "./role-ui.js?v=stage25";
import { invitationCode, stageComponents } from "./show.js?v=clayduel4";
import {makeNarrator} from "./narrator.js?v=stage25";
import {
  seats, A as Su,
  B as c0,
  C as i0,
  D as f0,
  E as uc,
  F as s0,
  G as El,
  playSpeech, stopSpeech, musicLevels, mobileAudioOff,
  J as ec,
  K as v0,
  M as nc,
  Q as zu,
  R as o0,
  S as h0,
  a as ua,
  b as lc,
  c as rf,
  e as wf,
  f as Wf,
  g as kf,
  h as Ff,
  i as $f,
  j as If,
  k as Pf,
  l as l0,
  m as tc,
  o as t0,
  q as a0,
  s as u0,
  t as e0,
  u as n0,
  v as ac,
  x as gu,
} from "./part-CBJIJTIM.js?v=stage25";
import { a as $d } from "./part-K37RORLS.js";
import { a as Ae, b as Ut, c as Jf, d as Oa } from "./part-6PXYKIWU.js";
var N0 = Ae((k) => {
  "use strict";
  /**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ function sc(l, t) {
    var a = l.length;
    l.push(t);
    l: for (; 0 < a;) {
      var u = (a - 1) >>> 1,
        e = l[u];
      if (0 < Me(e, t)) ((l[u] = t), (l[a] = e), (a = u));
      else break l;
    }
  }
  function Pl(l) {
    return l.length === 0 ? null : l[0];
  }
  function Ee(l) {
    if (l.length === 0) return null;
    var t = l[0],
      a = l.pop();
    if (a !== t) {
      l[0] = a;
      l: for (var u = 0, e = l.length, n = e >>> 1; u < n;) {
        var c = 2 * (u + 1) - 1,
          i = l[c],
          s = c + 1,
          d = l[s];
        if (0 > Me(i, a))
          s < e && 0 > Me(d, i)
            ? ((l[u] = d), (l[s] = a), (u = s))
            : ((l[u] = i), (l[c] = a), (u = c));
        else if (s < e && 0 > Me(d, a)) ((l[u] = d), (l[s] = a), (u = s));
        else break l;
      }
    }
    return t;
  }
  function Me(l, t) {
    var a = l.sortIndex - t.sortIndex;
    return a !== 0 ? a : l.id - t.id;
  }
  k.unstable_now = void 0;
  typeof performance == "object" && typeof performance.now == "function"
    ? ((y0 = performance),
      (k.unstable_now = function () {
        return y0.now();
      }))
    : ((cc = Date),
      (b0 = cc.now()),
      (k.unstable_now = function () {
        return cc.now() - b0;
      }));
  var y0,
    cc,
    b0,
    it = [],
    Ht = [],
    Id = 1,
    Gl = null,
    bl = 3,
    mc = !1,
    pu = !1,
    Tu = !1,
    dc = !1,
    z0 = typeof setTimeout == "function" ? setTimeout : null,
    p0 = typeof clearTimeout == "function" ? clearTimeout : null,
    g0 = typeof setImmediate < "u" ? setImmediate : null;
  function Ne(l) {
    for (var t = Pl(Ht); t !== null;) {
      if (t.callback === null) Ee(Ht);
      else if (t.startTime <= l)
        (Ee(Ht), (t.sortIndex = t.expirationTime), sc(it, t));
      else break;
      t = Pl(Ht);
    }
  }
  function vc(l) {
    if (((Tu = !1), Ne(l), !pu))
      if (Pl(it) !== null) ((pu = !0), Ua || ((Ua = !0), Da()));
      else {
        var t = Pl(Ht);
        t !== null && oc(vc, t.startTime - l);
      }
  }
  var Ua = !1,
    Au = -1,
    T0 = 5,
    A0 = -1;
  function M0() {
    return dc ? !0 : !(k.unstable_now() - A0 < T0);
  }
  function ic() {
    if (((dc = !1), Ua)) {
      var l = k.unstable_now();
      A0 = l;
      var t = !0;
      try {
        l: {
          ((pu = !1), Tu && ((Tu = !1), p0(Au), (Au = -1)), (mc = !0));
          var a = bl;
          try {
            t: {
              for (
                Ne(l), Gl = Pl(it);
                Gl !== null && !(Gl.expirationTime > l && M0());
              ) {
                var u = Gl.callback;
                if (typeof u == "function") {
                  ((Gl.callback = null), (bl = Gl.priorityLevel));
                  var e = u(Gl.expirationTime <= l);
                  if (((l = k.unstable_now()), typeof e == "function")) {
                    ((Gl.callback = e), Ne(l), (t = !0));
                    break t;
                  }
                  (Gl === Pl(it) && Ee(it), Ne(l));
                } else Ee(it);
                Gl = Pl(it);
              }
              if (Gl !== null) t = !0;
              else {
                var n = Pl(Ht);
                (n !== null && oc(vc, n.startTime - l), (t = !1));
              }
            }
            break l;
          } finally {
            ((Gl = null), (bl = a), (mc = !1));
          }
          t = void 0;
        }
      } finally {
        t ? Da() : (Ua = !1);
      }
    }
  }
  var Da;
  typeof g0 == "function"
    ? (Da = function () {
        g0(ic);
      })
    : typeof MessageChannel < "u"
      ? ((fc = new MessageChannel()),
        (S0 = fc.port2),
        (fc.port1.onmessage = ic),
        (Da = function () {
          S0.postMessage(null);
        }))
      : (Da = function () {
          z0(ic, 0);
        });
  var fc, S0;
  function oc(l, t) {
    Au = z0(function () {
      l(k.unstable_now());
    }, t);
  }
  k.unstable_IdlePriority = 5;
  k.unstable_ImmediatePriority = 1;
  k.unstable_LowPriority = 4;
  k.unstable_NormalPriority = 3;
  k.unstable_Profiling = null;
  k.unstable_UserBlockingPriority = 2;
  k.unstable_cancelCallback = function (l) {
    l.callback = null;
  };
  k.unstable_forceFrameRate = function (l) {
    0 > l || 125 < l
      ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
        )
      : (T0 = 0 < l ? Math.floor(1e3 / l) : 5);
  };
  k.unstable_getCurrentPriorityLevel = function () {
    return bl;
  };
  k.unstable_next = function (l) {
    switch (bl) {
      case 1:
      case 2:
      case 3:
        var t = 3;
        break;
      default:
        t = bl;
    }
    var a = bl;
    bl = t;
    try {
      return l();
    } finally {
      bl = a;
    }
  };
  k.unstable_requestPaint = function () {
    dc = !0;
  };
  k.unstable_runWithPriority = function (l, t) {
    switch (l) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        l = 3;
    }
    var a = bl;
    bl = l;
    try {
      return t();
    } finally {
      bl = a;
    }
  };
  k.unstable_scheduleCallback = function (l, t, a) {
    var u = k.unstable_now();
    switch (
      (typeof a == "object" && a !== null
        ? ((a = a.delay), (a = typeof a == "number" && 0 < a ? u + a : u))
        : (a = u),
      l)
    ) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    return (
      (e = a + e),
      (l = {
        id: Id++,
        callback: t,
        priorityLevel: l,
        startTime: a,
        expirationTime: e,
        sortIndex: -1,
      }),
      a > u
        ? ((l.sortIndex = a),
          sc(Ht, l),
          Pl(it) === null &&
            l === Pl(Ht) &&
            (Tu ? (p0(Au), (Au = -1)) : (Tu = !0), oc(vc, a - u)))
        : ((l.sortIndex = e),
          sc(it, l),
          pu || mc || ((pu = !0), Ua || ((Ua = !0), Da()))),
      l
    );
  };
  k.unstable_shouldYield = M0;
  k.unstable_wrapCallback = function (l) {
    var t = bl;
    return function () {
      var a = bl;
      bl = t;
      try {
        return l.apply(this, arguments);
      } finally {
        bl = a;
      }
    };
  };
});
var O0 = Ae((Kh, E0) => {
  "use strict";
  E0.exports = N0();
});
var Zd = Ae(($n) => {
  "use strict";
  /**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var cl = O0(),
    I1 = Jf(),
    Pd = $d();
  function z(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      l +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function P1(l) {
    return !(!l || (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11));
  }
  function fe(l) {
    var t = l,
      a = l;
    if (l.alternate) for (; t.return;) t = t.return;
    else {
      l = t;
      do ((t = l), (t.flags & 4098) !== 0 && (a = t.return), (l = t.return));
      while (l);
    }
    return t.tag === 3 ? a : null;
  }
  function ls(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (
        (t === null && ((l = l.alternate), l !== null && (t = l.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function ts(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (
        (t === null && ((l = l.alternate), l !== null && (t = l.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function D0(l) {
    if (fe(l) !== l) throw Error(z(188));
  }
  function lv(l) {
    var t = l.alternate;
    if (!t) {
      if (((t = fe(l)), t === null)) throw Error(z(188));
      return t !== l ? null : l;
    }
    for (var a = l, u = t; ;) {
      var e = a.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (((u = e.return), u !== null)) {
          a = u;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n;) {
          if (n === a) return (D0(e), l);
          if (n === u) return (D0(e), t);
          n = n.sibling;
        }
        throw Error(z(188));
      }
      if (a.return !== u.return) ((a = e), (u = n));
      else {
        for (var c = !1, i = e.child; i;) {
          if (i === a) {
            ((c = !0), (a = e), (u = n));
            break;
          }
          if (i === u) {
            ((c = !0), (u = e), (a = n));
            break;
          }
          i = i.sibling;
        }
        if (!c) {
          for (i = n.child; i;) {
            if (i === a) {
              ((c = !0), (a = n), (u = e));
              break;
            }
            if (i === u) {
              ((c = !0), (u = n), (a = e));
              break;
            }
            i = i.sibling;
          }
          if (!c) throw Error(z(189));
        }
      }
      if (a.alternate !== u) throw Error(z(190));
    }
    if (a.tag !== 3) throw Error(z(188));
    return a.stateNode.current === a ? l : t;
  }
  function as(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null;) {
      if (((t = as(l)), t !== null)) return t;
      l = l.sibling;
    }
    return null;
  }
  var w = Object.assign,
    tv = Symbol.for("react.element"),
    Oe = Symbol.for("react.transitional.element"),
    Bu = Symbol.for("react.portal"),
    Qa = Symbol.for("react.fragment"),
    us = Symbol.for("react.strict_mode"),
    wc = Symbol.for("react.profiler"),
    es = Symbol.for("react.consumer"),
    yt = Symbol.for("react.context"),
    Ri = Symbol.for("react.forward_ref"),
    Wc = Symbol.for("react.suspense"),
    kc = Symbol.for("react.suspense_list"),
    ji = Symbol.for("react.memo"),
    Bt = Symbol.for("react.lazy"),
    Fc = Symbol.for("react.activity"),
    av = Symbol.for("react.memo_cache_sentinel"),
    U0 = Symbol.iterator;
  function Mu(l) {
    return l === null || typeof l != "object"
      ? null
      : ((l = (U0 && l[U0]) || l["@@iterator"]),
        typeof l == "function" ? l : null);
  }
  var uv = Symbol.for("react.client.reference");
  function $c(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === uv ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Qa:
        return "Fragment";
      case wc:
        return "Profiler";
      case us:
        return "StrictMode";
      case Wc:
        return "Suspense";
      case kc:
        return "SuspenseList";
      case Fc:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Bu:
          return "Portal";
        case yt:
          return l.displayName || "Context";
        case es:
          return (l._context.displayName || "Context") + ".Consumer";
        case Ri:
          var t = l.render;
          return (
            (l = l.displayName),
            l ||
              ((l = t.displayName || t.name || ""),
              (l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef")),
            l
          );
        case ji:
          return (
            (t = l.displayName || null),
            t !== null ? t : $c(l.type) || "Memo"
          );
        case Bt:
          ((t = l._payload), (l = l._init));
          try {
            return $c(l(t));
          } catch {}
      }
    return null;
  }
  var _u = Array.isArray,
    O = I1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Z = Pd.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    sa = { pending: !1, data: null, method: null, action: null },
    Ic = [],
    Ya = -1;
  function et(l) {
    return { current: l };
  }
  function sl(l) {
    0 > Ya || ((l.current = Ic[Ya]), (Ic[Ya] = null), Ya--);
  }
  function K(l, t) {
    (Ya++, (Ic[Ya] = l.current), (l.current = t));
  }
  var ut = et(null),
    Wu = et(null),
    Lt = et(null),
    nn = et(null);
  function cn(l, t) {
    switch ((K(Lt, t), K(Wu, l), K(ut, null), t.nodeType)) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? Y1(l) : 0;
        break;
      default:
        if (((l = t.tagName), (t = t.namespaceURI)))
          ((t = Y1(t)), (l = Nd(t, l)));
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    (sl(ut), K(ut, l));
  }
  function Pa() {
    (sl(ut), sl(Wu), sl(Lt));
  }
  function Pc(l) {
    l.memoizedState !== null && K(nn, l);
    var t = ut.current,
      a = Nd(t, l.type);
    t !== a && (K(Wu, l), K(ut, a));
  }
  function fn(l) {
    (Wu.current === l && (sl(ut), sl(Wu)),
      nn.current === l && (sl(nn), (ne._currentValue = sa)));
  }
  var hc, H0;
  function na(l) {
    if (hc === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ((hc = (t && t[1]) || ""),
          (H0 =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      hc +
      l +
      H0
    );
  }
  var yc = !1;
  function bc(l, t) {
    if (!l || yc) return "";
    yc = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var u = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var g = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(g.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(g, []);
                } catch (y) {
                  var o = y;
                }
                Reflect.construct(l, [], g);
              } else {
                try {
                  g.call();
                } catch (y) {
                  o = y;
                }
                l.call(g.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (y) {
                o = y;
              }
              (g = l()) &&
                typeof g.catch == "function" &&
                g.catch(function () {});
            }
          } catch (y) {
            if (y && o && typeof y.stack == "string") return [y.stack, o.stack];
          }
          return [null, null];
        },
      };
      u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        u.DetermineComponentFrameRoot,
        "name",
      );
      e &&
        e.configurable &&
        Object.defineProperty(u.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var n = u.DetermineComponentFrameRoot(),
        c = n[0],
        i = n[1];
      if (c && i) {
        var s = c.split(`
`),
          d = i.split(`
`);
        for (
          e = u = 0;
          u < s.length && !s[u].includes("DetermineComponentFrameRoot");
        )
          u++;
        for (; e < d.length && !d[e].includes("DetermineComponentFrameRoot");)
          e++;
        if (u === s.length || e === d.length)
          for (
            u = s.length - 1, e = d.length - 1;
            1 <= u && 0 <= e && s[u] !== d[e];
          )
            e--;
        for (; 1 <= u && 0 <= e; u--, e--)
          if (s[u] !== d[e]) {
            if (u !== 1 || e !== 1)
              do
                if ((u--, e--, 0 > e || s[u] !== d[e])) {
                  var b =
                    `
` + s[u].replace(" at new ", " at ");
                  return (
                    l.displayName &&
                      b.includes("<anonymous>") &&
                      (b = b.replace("<anonymous>", l.displayName)),
                    b
                  );
                }
              while (1 <= u && 0 <= e);
            break;
          }
      }
    } finally {
      ((yc = !1), (Error.prepareStackTrace = a));
    }
    return (a = l ? l.displayName || l.name : "") ? na(a) : "";
  }
  function ev(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return na(l.type);
      case 16:
        return na("Lazy");
      case 13:
        return l.child !== t && t !== null
          ? na("Suspense Fallback")
          : na("Suspense");
      case 19:
        return na("SuspenseList");
      case 0:
      case 15:
        return bc(l.type, !1);
      case 11:
        return bc(l.type.render, !1);
      case 1:
        return bc(l.type, !0);
      case 31:
        return na("Activity");
      default:
        return "";
    }
  }
  function B0(l) {
    try {
      var t = "",
        a = null;
      do ((t += ev(l, a)), (a = l), (l = l.return));
      while (l);
      return t;
    } catch (u) {
      return (
        `
Error generating stack: ` +
        u.message +
        `
` +
        u.stack
      );
    }
  }
  var li = Object.prototype.hasOwnProperty,
    Ki = cl.unstable_scheduleCallback,
    gc = cl.unstable_cancelCallback,
    nv = cl.unstable_shouldYield,
    cv = cl.unstable_requestPaint,
    Bl = cl.unstable_now,
    iv = cl.unstable_getCurrentPriorityLevel,
    ns = cl.unstable_ImmediatePriority,
    cs = cl.unstable_UserBlockingPriority,
    sn = cl.unstable_NormalPriority,
    fv = cl.unstable_LowPriority,
    is = cl.unstable_IdlePriority,
    sv = cl.log,
    mv = cl.unstable_setDisableYieldValue,
    se = null,
    _l = null;
  function Xt(l) {
    if (
      (typeof sv == "function" && mv(l),
      _l && typeof _l.setStrictMode == "function")
    )
      try {
        _l.setStrictMode(se, l);
      } catch {}
  }
  var ql = Math.clz32 ? Math.clz32 : ov,
    dv = Math.log,
    vv = Math.LN2;
  function ov(l) {
    return ((l >>>= 0), l === 0 ? 32 : (31 - ((dv(l) / vv) | 0)) | 0);
  }
  var De = 256,
    Ue = 262144,
    He = 4194304;
  function ca(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function Yn(l, t, a) {
    var u = l.pendingLanes;
    if (u === 0) return 0;
    var e = 0,
      n = l.suspendedLanes,
      c = l.pingedLanes;
    l = l.warmLanes;
    var i = u & 134217727;
    return (
      i !== 0
        ? ((u = i & ~n),
          u !== 0
            ? (e = ca(u))
            : ((c &= i),
              c !== 0
                ? (e = ca(c))
                : a || ((a = i & ~l), a !== 0 && (e = ca(a)))))
        : ((i = u & ~n),
          i !== 0
            ? (e = ca(i))
            : c !== 0
              ? (e = ca(c))
              : a || ((a = u & ~l), a !== 0 && (e = ca(a)))),
      e === 0
        ? 0
        : t !== 0 &&
            t !== e &&
            (t & n) === 0 &&
            ((n = e & -e),
            (a = t & -t),
            n >= a || (n === 32 && (a & 4194048) !== 0))
          ? t
          : e
    );
  }
  function me(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function hv(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function fs() {
    var l = He;
    return ((He <<= 1), (He & 62914560) === 0 && (He = 4194304), l);
  }
  function Sc(l) {
    for (var t = [], a = 0; 31 > a; a++) t.push(l);
    return t;
  }
  function de(l, t) {
    ((l.pendingLanes |= t),
      t !== 268435456 &&
        ((l.suspendedLanes = 0), (l.pingedLanes = 0), (l.warmLanes = 0)));
  }
  function yv(l, t, a, u, e, n) {
    var c = l.pendingLanes;
    ((l.pendingLanes = a),
      (l.suspendedLanes = 0),
      (l.pingedLanes = 0),
      (l.warmLanes = 0),
      (l.expiredLanes &= a),
      (l.entangledLanes &= a),
      (l.errorRecoveryDisabledLanes &= a),
      (l.shellSuspendCounter = 0));
    var i = l.entanglements,
      s = l.expirationTimes,
      d = l.hiddenUpdates;
    for (a = c & ~a; 0 < a;) {
      var b = 31 - ql(a),
        g = 1 << b;
      ((i[b] = 0), (s[b] = -1));
      var o = d[b];
      if (o !== null)
        for (d[b] = null, b = 0; b < o.length; b++) {
          var y = o[b];
          y !== null && (y.lane &= -536870913);
        }
      a &= ~g;
    }
    (u !== 0 && ss(l, u, 0),
      n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t)));
  }
  function ss(l, t, a) {
    ((l.pendingLanes |= t), (l.suspendedLanes &= ~t));
    var u = 31 - ql(t);
    ((l.entangledLanes |= t),
      (l.entanglements[u] = l.entanglements[u] | 1073741824 | (a & 261930)));
  }
  function ms(l, t) {
    var a = (l.entangledLanes |= t);
    for (l = l.entanglements; a;) {
      var u = 31 - ql(a),
        e = 1 << u;
      ((e & t) | (l[u] & t) && (l[u] |= t), (a &= ~e));
    }
  }
  function ds(l, t) {
    var a = t & -t;
    return (
      (a = (a & 42) !== 0 ? 1 : Ji(a)),
      (a & (l.suspendedLanes | t)) !== 0 ? 0 : a
    );
  }
  function Ji(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function ri(l) {
    return (
      (l &= -l),
      2 < l ? (8 < l ? ((l & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function vs() {
    var l = Z.p;
    return l !== 0 ? l : ((l = window.event), l === void 0 ? 32 : Yd(l.type));
  }
  function _0(l, t) {
    var a = Z.p;
    try {
      return ((Z.p = l), t());
    } finally {
      Z.p = a;
    }
  }
  var la = Math.random().toString(36).slice(2),
    dl = "__reactFiber$" + la,
    Ml = "__reactProps$" + la,
    mu = "__reactContainer$" + la,
    ti = "__reactEvents$" + la,
    bv = "__reactListeners$" + la,
    gv = "__reactHandles$" + la,
    q0 = "__reactResources$" + la,
    ve = "__reactMarker$" + la;
  function wi(l) {
    (delete l[dl], delete l[Ml], delete l[ti], delete l[bv], delete l[gv]);
  }
  function Xa(l) {
    var t = l[dl];
    if (t) return t;
    for (var a = l.parentNode; a;) {
      if ((t = a[mu] || a[dl])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (l = x1(l); l !== null;) {
            if ((a = l[dl])) return a;
            l = x1(l);
          }
        return t;
      }
      ((l = a), (a = l.parentNode));
    }
    return null;
  }
  function du(l) {
    if ((l = l[dl] || l[mu])) {
      var t = l.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return l;
    }
    return null;
  }
  function qu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(z(33));
  }
  function ra(l) {
    var t = l[q0];
    return (
      t ||
        (t = l[q0] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function fl(l) {
    l[ve] = !0;
  }
  var os = new Set(),
    hs = {};
  function za(l, t) {
    (lu(l, t), lu(l + "Capture", t));
  }
  function lu(l, t) {
    for (hs[l] = t, l = 0; l < t.length; l++) os.add(t[l]);
  }
  var Sv = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    C0 = {},
    Q0 = {};
  function zv(l) {
    return li.call(Q0, l)
      ? !0
      : li.call(C0, l)
        ? !1
        : Sv.test(l)
          ? (Q0[l] = !0)
          : ((C0[l] = !0), !1);
  }
  function Ke(l, t, a) {
    if (zv(t))
      if (a === null) l.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var u = t.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, "" + a);
      }
  }
  function Be(l, t, a) {
    if (a === null) l.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, "" + a);
    }
  }
  function ft(l, t, a, u) {
    if (u === null) l.removeAttribute(a);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(a);
          return;
      }
      l.setAttributeNS(t, a, "" + u);
    }
  }
  function Vl(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function ys(l) {
    var t = l.type;
    return (
      (l = l.nodeName) &&
      l.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function pv(l, t, a) {
    var u = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
    if (
      !l.hasOwnProperty(t) &&
      typeof u < "u" &&
      typeof u.get == "function" &&
      typeof u.set == "function"
    ) {
      var e = u.get,
        n = u.set;
      return (
        Object.defineProperty(l, t, {
          configurable: !0,
          get: function () {
            return e.call(this);
          },
          set: function (c) {
            ((a = "" + c), n.call(this, c));
          },
        }),
        Object.defineProperty(l, t, { enumerable: u.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (c) {
            a = "" + c;
          },
          stopTracking: function () {
            ((l._valueTracker = null), delete l[t]);
          },
        }
      );
    }
  }
  function ai(l) {
    if (!l._valueTracker) {
      var t = ys(l) ? "checked" : "value";
      l._valueTracker = pv(l, t, "" + l[t]);
    }
  }
  function bs(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      u = "";
    return (
      l && (u = ys(l) ? (l.checked ? "true" : "false") : l.value),
      (l = u),
      l !== a ? (t.setValue(l), !0) : !1
    );
  }
  function mn(l) {
    if (
      ((l = l || (typeof document < "u" ? document : void 0)), typeof l > "u")
    )
      return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var Tv = /[\n"\\]/g;
  function Rl(l) {
    return l.replace(Tv, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function ui(l, t, a, u, e, n, c, i) {
    ((l.name = ""),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (l.type = c)
        : l.removeAttribute("type"),
      t != null
        ? c === "number"
          ? ((t === 0 && l.value === "") || l.value != t) &&
            (l.value = "" + Vl(t))
          : l.value !== "" + Vl(t) && (l.value = "" + Vl(t))
        : (c !== "submit" && c !== "reset") || l.removeAttribute("value"),
      t != null
        ? ei(l, c, Vl(t))
        : a != null
          ? ei(l, c, Vl(a))
          : u != null && l.removeAttribute("value"),
      e == null && n != null && (l.defaultChecked = !!n),
      e != null &&
        (l.checked = e && typeof e != "function" && typeof e != "symbol"),
      i != null &&
      typeof i != "function" &&
      typeof i != "symbol" &&
      typeof i != "boolean"
        ? (l.name = "" + Vl(i))
        : l.removeAttribute("name"));
  }
  function gs(l, t, a, u, e, n, c, i) {
    if (
      (n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        typeof n != "boolean" &&
        (l.type = n),
      t != null || a != null)
    ) {
      if (!((n !== "submit" && n !== "reset") || t != null)) {
        ai(l);
        return;
      }
      ((a = a != null ? "" + Vl(a) : ""),
        (t = t != null ? "" + Vl(t) : a),
        i || t === l.value || (l.value = t),
        (l.defaultValue = t));
    }
    ((u = u ?? e),
      (u = typeof u != "function" && typeof u != "symbol" && !!u),
      (l.checked = i ? l.checked : !!u),
      (l.defaultChecked = !!u),
      c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (l.name = c),
      ai(l));
  }
  function ei(l, t, a) {
    (t === "number" && mn(l.ownerDocument) === l) ||
      l.defaultValue === "" + a ||
      (l.defaultValue = "" + a);
  }
  function wa(l, t, a, u) {
    if (((l = l.options), t)) {
      t = {};
      for (var e = 0; e < a.length; e++) t["$" + a[e]] = !0;
      for (a = 0; a < l.length; a++)
        ((e = t.hasOwnProperty("$" + l[a].value)),
          l[a].selected !== e && (l[a].selected = e),
          e && u && (l[a].defaultSelected = !0));
    } else {
      for (a = "" + Vl(a), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === a) {
          ((l[e].selected = !0), u && (l[e].defaultSelected = !0));
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ss(l, t, a) {
    if (
      t != null &&
      ((t = "" + Vl(t)), t !== l.value && (l.value = t), a == null)
    ) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = a != null ? "" + Vl(a) : "";
  }
  function zs(l, t, a, u) {
    if (t == null) {
      if (u != null) {
        if (a != null) throw Error(z(92));
        if (_u(u)) {
          if (1 < u.length) throw Error(z(93));
          u = u[0];
        }
        a = u;
      }
      (a == null && (a = ""), (t = a));
    }
    ((a = Vl(t)),
      (l.defaultValue = a),
      (u = l.textContent),
      u === a && u !== "" && u !== null && (l.value = u),
      ai(l));
  }
  function tu(l, t) {
    if (t) {
      var a = l.firstChild;
      if (a && a === l.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Av = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Y0(l, t, a) {
    var u = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? u
        ? l.setProperty(t, "")
        : t === "float"
          ? (l.cssFloat = "")
          : (l[t] = "")
      : u
        ? l.setProperty(t, a)
        : typeof a != "number" || a === 0 || Av.has(t)
          ? t === "float"
            ? (l.cssFloat = a)
            : (l[t] = ("" + a).trim())
          : (l[t] = a + "px");
  }
  function ps(l, t, a) {
    if (t != null && typeof t != "object") throw Error(z(62));
    if (((l = l.style), a != null)) {
      for (var u in a)
        !a.hasOwnProperty(u) ||
          (t != null && t.hasOwnProperty(u)) ||
          (u.indexOf("--") === 0
            ? l.setProperty(u, "")
            : u === "float"
              ? (l.cssFloat = "")
              : (l[u] = ""));
      for (var e in t)
        ((u = t[e]), t.hasOwnProperty(e) && a[e] !== u && Y0(l, e, u));
    } else for (var n in t) t.hasOwnProperty(n) && Y0(l, n, t[n]);
  }
  function Wi(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Mv = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Nv =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Je(l) {
    return Nv.test("" + l)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : l;
  }
  function bt() {}
  var ni = null;
  function ki(l) {
    return (
      (l = l.target || l.srcElement || window),
      l.correspondingUseElement && (l = l.correspondingUseElement),
      l.nodeType === 3 ? l.parentNode : l
    );
  }
  var Ga = null,
    Wa = null;
  function X0(l) {
    var t = du(l);
    if (t && (l = t.stateNode)) {
      var a = l[Ml] || null;
      l: switch (((l = t.stateNode), t.type)) {
        case "input":
          if (
            (ui(
              l,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = l; a.parentNode;) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + Rl("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var u = a[t];
              if (u !== l && u.form === l.form) {
                var e = u[Ml] || null;
                if (!e) throw Error(z(90));
                ui(
                  u,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name,
                );
              }
            }
            for (t = 0; t < a.length; t++)
              ((u = a[t]), u.form === l.form && bs(u));
          }
          break l;
        case "textarea":
          Ss(l, a.value, a.defaultValue);
          break l;
        case "select":
          ((t = a.value), t != null && wa(l, !!a.multiple, t, !1));
      }
    }
  }
  var zc = !1;
  function Ts(l, t, a) {
    if (zc) return l(t, a);
    zc = !0;
    try {
      var u = l(t);
      return u;
    } finally {
      if (
        ((zc = !1),
        (Ga !== null || Wa !== null) &&
          (wn(), Ga && ((t = Ga), (l = Wa), (Wa = Ga = null), X0(t), l)))
      )
        for (t = 0; t < l.length; t++) X0(l[t]);
    }
  }
  function ku(l, t) {
    var a = l.stateNode;
    if (a === null) return null;
    var u = a[Ml] || null;
    if (u === null) return null;
    a = u[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((u = !u.disabled) ||
          ((l = l.type),
          (u = !(
            l === "button" ||
            l === "input" ||
            l === "select" ||
            l === "textarea"
          ))),
          (l = !u));
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (a && typeof a != "function") throw Error(z(231, t, typeof a));
    return a;
  }
  var Tt = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    ci = !1;
  if (Tt)
    try {
      ((Ha = {}),
        Object.defineProperty(Ha, "passive", {
          get: function () {
            ci = !0;
          },
        }),
        window.addEventListener("test", Ha, Ha),
        window.removeEventListener("test", Ha, Ha));
    } catch {
      ci = !1;
    }
  var Ha,
    Gt = null,
    Fi = null,
    re = null;
  function As() {
    if (re) return re;
    var l,
      t = Fi,
      a = t.length,
      u,
      e = "value" in Gt ? Gt.value : Gt.textContent,
      n = e.length;
    for (l = 0; l < a && t[l] === e[l]; l++);
    var c = a - l;
    for (u = 1; u <= c && t[a - u] === e[n - u]; u++);
    return (re = e.slice(l, 1 < u ? 1 - u : void 0));
  }
  function we(l) {
    var t = l.keyCode;
    return (
      "charCode" in l
        ? ((l = l.charCode), l === 0 && t === 13 && (l = 13))
        : (l = t),
      l === 10 && (l = 13),
      32 <= l || l === 13 ? l : 0
    );
  }
  function _e() {
    return !0;
  }
  function G0() {
    return !1;
  }
  function Nl(l) {
    function t(a, u, e, n, c) {
      ((this._reactName = a),
        (this._targetInst = e),
        (this.type = u),
        (this.nativeEvent = n),
        (this.target = c),
        (this.currentTarget = null));
      for (var i in l)
        l.hasOwnProperty(i) && ((a = l[i]), (this[i] = a ? a(n) : n[i]));
      return (
        (this.isDefaultPrevented = (
          n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1
        )
          ? _e
          : G0),
        (this.isPropagationStopped = G0),
        this
      );
    }
    return (
      w(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = _e));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = _e));
        },
        persist: function () {},
        isPersistent: _e,
      }),
      t
    );
  }
  var pa = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (l) {
        return l.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Xn = Nl(pa),
    oe = w({}, pa, { view: 0, detail: 0 }),
    Ev = Nl(oe),
    pc,
    Tc,
    Nu,
    Gn = w({}, oe, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: $i,
      button: 0,
      buttons: 0,
      relatedTarget: function (l) {
        return l.relatedTarget === void 0
          ? l.fromElement === l.srcElement
            ? l.toElement
            : l.fromElement
          : l.relatedTarget;
      },
      movementX: function (l) {
        return "movementX" in l
          ? l.movementX
          : (l !== Nu &&
              (Nu && l.type === "mousemove"
                ? ((pc = l.screenX - Nu.screenX), (Tc = l.screenY - Nu.screenY))
                : (Tc = pc = 0),
              (Nu = l)),
            pc);
      },
      movementY: function (l) {
        return "movementY" in l ? l.movementY : Tc;
      },
    }),
    Z0 = Nl(Gn),
    Ov = w({}, Gn, { dataTransfer: 0 }),
    Dv = Nl(Ov),
    Uv = w({}, oe, { relatedTarget: 0 }),
    Ac = Nl(Uv),
    Hv = w({}, pa, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Bv = Nl(Hv),
    _v = w({}, pa, {
      clipboardData: function (l) {
        return "clipboardData" in l ? l.clipboardData : window.clipboardData;
      },
    }),
    qv = Nl(_v),
    Cv = w({}, pa, { data: 0 }),
    V0 = Nl(Cv),
    Qv = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Yv = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Xv = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Gv(l) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(l)
      : (l = Xv[l])
        ? !!t[l]
        : !1;
  }
  function $i() {
    return Gv;
  }
  var Zv = w({}, oe, {
      key: function (l) {
        if (l.key) {
          var t = Qv[l.key] || l.key;
          if (t !== "Unidentified") return t;
        }
        return l.type === "keypress"
          ? ((l = we(l)), l === 13 ? "Enter" : String.fromCharCode(l))
          : l.type === "keydown" || l.type === "keyup"
            ? Yv[l.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: $i,
      charCode: function (l) {
        return l.type === "keypress" ? we(l) : 0;
      },
      keyCode: function (l) {
        return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
      },
      which: function (l) {
        return l.type === "keypress"
          ? we(l)
          : l.type === "keydown" || l.type === "keyup"
            ? l.keyCode
            : 0;
      },
    }),
    Vv = Nl(Zv),
    xv = w({}, Gn, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    x0 = Nl(xv),
    Lv = w({}, oe, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: $i,
    }),
    Rv = Nl(Lv),
    jv = w({}, pa, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Kv = Nl(jv),
    Jv = w({}, Gn, {
      deltaX: function (l) {
        return "deltaX" in l
          ? l.deltaX
          : "wheelDeltaX" in l
            ? -l.wheelDeltaX
            : 0;
      },
      deltaY: function (l) {
        return "deltaY" in l
          ? l.deltaY
          : "wheelDeltaY" in l
            ? -l.wheelDeltaY
            : "wheelDelta" in l
              ? -l.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    rv = Nl(Jv),
    wv = w({}, pa, { newState: 0, oldState: 0 }),
    Wv = Nl(wv),
    kv = [9, 13, 27, 32],
    Ii = Tt && "CompositionEvent" in window,
    Yu = null;
  Tt && "documentMode" in document && (Yu = document.documentMode);
  var Fv = Tt && "TextEvent" in window && !Yu,
    Ms = Tt && (!Ii || (Yu && 8 < Yu && 11 >= Yu)),
    L0 = " ",
    R0 = !1;
  function Ns(l, t) {
    switch (l) {
      case "keyup":
        return kv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Es(l) {
    return (
      (l = l.detail),
      typeof l == "object" && "data" in l ? l.data : null
    );
  }
  var Za = !1;
  function $v(l, t) {
    switch (l) {
      case "compositionend":
        return Es(t);
      case "keypress":
        return t.which !== 32 ? null : ((R0 = !0), L0);
      case "textInput":
        return ((l = t.data), l === L0 && R0 ? null : l);
      default:
        return null;
    }
  }
  function Iv(l, t) {
    if (Za)
      return l === "compositionend" || (!Ii && Ns(l, t))
        ? ((l = As()), (re = Fi = Gt = null), (Za = !1), l)
        : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Ms && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Pv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function j0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Pv[l.type] : t === "textarea";
  }
  function Os(l, t, a, u) {
    (Ga ? (Wa ? Wa.push(u) : (Wa = [u])) : (Ga = u),
      (t = Un(t, "onChange")),
      0 < t.length &&
        ((a = new Xn("onChange", "change", null, a, u)),
        l.push({ event: a, listeners: t })));
  }
  var Xu = null,
    Fu = null;
  function lo(l) {
    Td(l, 0);
  }
  function Zn(l) {
    var t = qu(l);
    if (bs(t)) return l;
  }
  function K0(l, t) {
    if (l === "change") return t;
  }
  var Ds = !1;
  Tt &&
    (Tt
      ? ((Ce = "oninput" in document),
        Ce ||
          ((Mc = document.createElement("div")),
          Mc.setAttribute("oninput", "return;"),
          (Ce = typeof Mc.oninput == "function")),
        (qe = Ce))
      : (qe = !1),
    (Ds = qe && (!document.documentMode || 9 < document.documentMode)));
  var qe, Ce, Mc;
  function J0() {
    Xu && (Xu.detachEvent("onpropertychange", Us), (Fu = Xu = null));
  }
  function Us(l) {
    if (l.propertyName === "value" && Zn(Fu)) {
      var t = [];
      (Os(t, Fu, l, ki(l)), Ts(lo, t));
    }
  }
  function to(l, t, a) {
    l === "focusin"
      ? (J0(), (Xu = t), (Fu = a), Xu.attachEvent("onpropertychange", Us))
      : l === "focusout" && J0();
  }
  function ao(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Zn(Fu);
  }
  function uo(l, t) {
    if (l === "click") return Zn(t);
  }
  function eo(l, t) {
    if (l === "input" || l === "change") return Zn(t);
  }
  function no(l, t) {
    return (l === t && (l !== 0 || 1 / l === 1 / t)) || (l !== l && t !== t);
  }
  var Ql = typeof Object.is == "function" ? Object.is : no;
  function $u(l, t) {
    if (Ql(l, t)) return !0;
    if (
      typeof l != "object" ||
      l === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var a = Object.keys(l),
      u = Object.keys(t);
    if (a.length !== u.length) return !1;
    for (u = 0; u < a.length; u++) {
      var e = a[u];
      if (!li.call(t, e) || !Ql(l[e], t[e])) return !1;
    }
    return !0;
  }
  function r0(l) {
    for (; l && l.firstChild;) l = l.firstChild;
    return l;
  }
  function w0(l, t) {
    var a = r0(l);
    l = 0;
    for (var u; a;) {
      if (a.nodeType === 3) {
        if (((u = l + a.textContent.length), l <= t && u >= t))
          return { node: a, offset: t - l };
        l = u;
      }
      l: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break l;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = r0(a);
    }
  }
  function Hs(l, t) {
    return l && t
      ? l === t
        ? !0
        : l && l.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Hs(l, t.parentNode)
            : "contains" in l
              ? l.contains(t)
              : l.compareDocumentPosition
                ? !!(l.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Bs(l) {
    l =
      l != null &&
      l.ownerDocument != null &&
      l.ownerDocument.defaultView != null
        ? l.ownerDocument.defaultView
        : window;
    for (var t = mn(l.document); t instanceof l.HTMLIFrameElement;) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) l = t.contentWindow;
      else break;
      t = mn(l.document);
    }
    return t;
  }
  function Pi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (l.type === "text" ||
          l.type === "search" ||
          l.type === "tel" ||
          l.type === "url" ||
          l.type === "password")) ||
        t === "textarea" ||
        l.contentEditable === "true")
    );
  }
  var co = Tt && "documentMode" in document && 11 >= document.documentMode,
    Va = null,
    ii = null,
    Gu = null,
    fi = !1;
  function W0(l, t, a) {
    var u =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    fi ||
      Va == null ||
      Va !== mn(u) ||
      ((u = Va),
      "selectionStart" in u && Pi(u)
        ? (u = { start: u.selectionStart, end: u.selectionEnd })
        : ((u = (
            (u.ownerDocument && u.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (u = {
            anchorNode: u.anchorNode,
            anchorOffset: u.anchorOffset,
            focusNode: u.focusNode,
            focusOffset: u.focusOffset,
          })),
      (Gu && $u(Gu, u)) ||
        ((Gu = u),
        (u = Un(ii, "onSelect")),
        0 < u.length &&
          ((t = new Xn("onSelect", "select", null, t, a)),
          l.push({ event: t, listeners: u }),
          (t.target = Va))));
  }
  function ea(l, t) {
    var a = {};
    return (
      (a[l.toLowerCase()] = t.toLowerCase()),
      (a["Webkit" + l] = "webkit" + t),
      (a["Moz" + l] = "moz" + t),
      a
    );
  }
  var xa = {
      animationend: ea("Animation", "AnimationEnd"),
      animationiteration: ea("Animation", "AnimationIteration"),
      animationstart: ea("Animation", "AnimationStart"),
      transitionrun: ea("Transition", "TransitionRun"),
      transitionstart: ea("Transition", "TransitionStart"),
      transitioncancel: ea("Transition", "TransitionCancel"),
      transitionend: ea("Transition", "TransitionEnd"),
    },
    Nc = {},
    _s = {};
  Tt &&
    ((_s = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete xa.animationend.animation,
      delete xa.animationiteration.animation,
      delete xa.animationstart.animation),
    "TransitionEvent" in window || delete xa.transitionend.transition);
  function Ta(l) {
    if (Nc[l]) return Nc[l];
    if (!xa[l]) return l;
    var t = xa[l],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in _s) return (Nc[l] = t[a]);
    return l;
  }
  var qs = Ta("animationend"),
    Cs = Ta("animationiteration"),
    Qs = Ta("animationstart"),
    io = Ta("transitionrun"),
    fo = Ta("transitionstart"),
    so = Ta("transitioncancel"),
    Ys = Ta("transitionend"),
    Xs = new Map(),
    si =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  si.push("scrollEnd");
  function $l(l, t) {
    (Xs.set(l, t), za(t, [l]));
  }
  var dn =
      typeof reportError == "function"
        ? reportError
        : function (l) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof l == "object" &&
                  l !== null &&
                  typeof l.message == "string"
                    ? String(l.message)
                    : String(l),
                error: l,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", l);
              return;
            }
            console.error(l);
          },
    Zl = [],
    La = 0,
    lf = 0;
  function Vn() {
    for (var l = La, t = (lf = La = 0); t < l;) {
      var a = Zl[t];
      Zl[t++] = null;
      var u = Zl[t];
      Zl[t++] = null;
      var e = Zl[t];
      Zl[t++] = null;
      var n = Zl[t];
      if (((Zl[t++] = null), u !== null && e !== null)) {
        var c = u.pending;
        (c === null ? (e.next = e) : ((e.next = c.next), (c.next = e)),
          (u.pending = e));
      }
      n !== 0 && Gs(a, e, n);
    }
  }
  function xn(l, t, a, u) {
    ((Zl[La++] = l),
      (Zl[La++] = t),
      (Zl[La++] = a),
      (Zl[La++] = u),
      (lf |= u),
      (l.lanes |= u),
      (l = l.alternate),
      l !== null && (l.lanes |= u));
  }
  function tf(l, t, a, u) {
    return (xn(l, t, a, u), vn(l));
  }
  function Aa(l, t) {
    return (xn(l, null, null, t), vn(l));
  }
  function Gs(l, t, a) {
    l.lanes |= a;
    var u = l.alternate;
    u !== null && (u.lanes |= a);
    for (var e = !1, n = l.return; n !== null;)
      ((n.childLanes |= a),
        (u = n.alternate),
        u !== null && (u.childLanes |= a),
        n.tag === 22 &&
          ((l = n.stateNode), l === null || l._visibility & 1 || (e = !0)),
        (l = n),
        (n = n.return));
    return l.tag === 3
      ? ((n = l.stateNode),
        e &&
          t !== null &&
          ((e = 31 - ql(a)),
          (l = n.hiddenUpdates),
          (u = l[e]),
          u === null ? (l[e] = [t]) : u.push(t),
          (t.lane = a | 536870912)),
        n)
      : null;
  }
  function vn(l) {
    if (50 < ru) throw ((ru = 0), (Bi = null), Error(z(185)));
    for (var t = l.return; t !== null;) ((l = t), (t = l.return));
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ra = {};
  function mo(l, t, a, u) {
    ((this.tag = l),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = u),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Ul(l, t, a, u) {
    return new mo(l, t, a, u);
  }
  function af(l) {
    return ((l = l.prototype), !(!l || !l.isReactComponent));
  }
  function St(l, t) {
    var a = l.alternate;
    return (
      a === null
        ? ((a = Ul(l.tag, t, l.key, l.mode)),
          (a.elementType = l.elementType),
          (a.type = l.type),
          (a.stateNode = l.stateNode),
          (a.alternate = l),
          (l.alternate = a))
        : ((a.pendingProps = t),
          (a.type = l.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = l.flags & 65011712),
      (a.childLanes = l.childLanes),
      (a.lanes = l.lanes),
      (a.child = l.child),
      (a.memoizedProps = l.memoizedProps),
      (a.memoizedState = l.memoizedState),
      (a.updateQueue = l.updateQueue),
      (t = l.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = l.sibling),
      (a.index = l.index),
      (a.ref = l.ref),
      (a.refCleanup = l.refCleanup),
      a
    );
  }
  function Zs(l, t) {
    l.flags &= 65011714;
    var a = l.alternate;
    return (
      a === null
        ? ((l.childLanes = 0),
          (l.lanes = t),
          (l.child = null),
          (l.subtreeFlags = 0),
          (l.memoizedProps = null),
          (l.memoizedState = null),
          (l.updateQueue = null),
          (l.dependencies = null),
          (l.stateNode = null))
        : ((l.childLanes = a.childLanes),
          (l.lanes = a.lanes),
          (l.child = a.child),
          (l.subtreeFlags = 0),
          (l.deletions = null),
          (l.memoizedProps = a.memoizedProps),
          (l.memoizedState = a.memoizedState),
          (l.updateQueue = a.updateQueue),
          (l.type = a.type),
          (t = a.dependencies),
          (l.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      l
    );
  }
  function We(l, t, a, u, e, n) {
    var c = 0;
    if (((u = l), typeof l == "function")) af(l) && (c = 1);
    else if (typeof l == "string")
      c = hh(l, a, ut.current)
        ? 26
        : l === "html" || l === "head" || l === "body"
          ? 27
          : 5;
    else
      l: switch (l) {
        case Fc:
          return (
            (l = Ul(31, a, t, e)),
            (l.elementType = Fc),
            (l.lanes = n),
            l
          );
        case Qa:
          return ma(a.children, e, n, t);
        case us:
          ((c = 8), (e |= 24));
          break;
        case wc:
          return (
            (l = Ul(12, a, t, e | 2)),
            (l.elementType = wc),
            (l.lanes = n),
            l
          );
        case Wc:
          return (
            (l = Ul(13, a, t, e)),
            (l.elementType = Wc),
            (l.lanes = n),
            l
          );
        case kc:
          return (
            (l = Ul(19, a, t, e)),
            (l.elementType = kc),
            (l.lanes = n),
            l
          );
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case yt:
                c = 10;
                break l;
              case es:
                c = 9;
                break l;
              case Ri:
                c = 11;
                break l;
              case ji:
                c = 14;
                break l;
              case Bt:
                ((c = 16), (u = null));
                break l;
            }
          ((c = 29),
            (a = Error(z(130, l === null ? "null" : typeof l, ""))),
            (u = null));
      }
    return (
      (t = Ul(c, a, t, e)),
      (t.elementType = l),
      (t.type = u),
      (t.lanes = n),
      t
    );
  }
  function ma(l, t, a, u) {
    return ((l = Ul(7, l, u, t)), (l.lanes = a), l);
  }
  function Ec(l, t, a) {
    return ((l = Ul(6, l, null, t)), (l.lanes = a), l);
  }
  function Vs(l) {
    var t = Ul(18, null, null, 0);
    return ((t.stateNode = l), t);
  }
  function Oc(l, t, a) {
    return (
      (t = Ul(4, l.children !== null ? l.children : [], l.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: l.containerInfo,
        pendingChildren: null,
        implementation: l.implementation,
      }),
      t
    );
  }
  var k0 = new WeakMap();
  function jl(l, t) {
    if (typeof l == "object" && l !== null) {
      var a = k0.get(l);
      return a !== void 0
        ? a
        : ((t = { value: l, source: t, stack: B0(t) }), k0.set(l, t), t);
    }
    return { value: l, source: t, stack: B0(t) };
  }
  var ja = [],
    Ka = 0,
    on = null,
    Iu = 0,
    xl = [],
    Ll = 0,
    Ft = null,
    lt = 1,
    tt = "";
  function ot(l, t) {
    ((ja[Ka++] = Iu), (ja[Ka++] = on), (on = l), (Iu = t));
  }
  function xs(l, t, a) {
    ((xl[Ll++] = lt), (xl[Ll++] = tt), (xl[Ll++] = Ft), (Ft = l));
    var u = lt;
    l = tt;
    var e = 32 - ql(u) - 1;
    ((u &= ~(1 << e)), (a += 1));
    var n = 32 - ql(t) + e;
    if (30 < n) {
      var c = e - (e % 5);
      ((n = (u & ((1 << c) - 1)).toString(32)),
        (u >>= c),
        (e -= c),
        (lt = (1 << (32 - ql(t) + e)) | (a << e) | u),
        (tt = n + l));
    } else ((lt = (1 << n) | (a << e) | u), (tt = l));
  }
  function uf(l) {
    l.return !== null && (ot(l, 1), xs(l, 1, 0));
  }
  function ef(l) {
    for (; l === on;)
      ((on = ja[--Ka]), (ja[Ka] = null), (Iu = ja[--Ka]), (ja[Ka] = null));
    for (; l === Ft;)
      ((Ft = xl[--Ll]),
        (xl[Ll] = null),
        (tt = xl[--Ll]),
        (xl[Ll] = null),
        (lt = xl[--Ll]),
        (xl[Ll] = null));
  }
  function Ls(l, t) {
    ((xl[Ll++] = lt),
      (xl[Ll++] = tt),
      (xl[Ll++] = Ft),
      (lt = t.id),
      (tt = t.overflow),
      (Ft = l));
  }
  var vl = null,
    r = null,
    X = !1,
    Rt = null,
    Kl = !1,
    mi = Error(z(519));
  function $t(l) {
    var t = Error(
      z(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Pu(jl(t, l)), mi);
  }
  function F0(l) {
    var t = l.stateNode,
      a = l.type,
      u = l.memoizedProps;
    switch (((t[dl] = l), (t[Ml] = u), a)) {
      case "dialog":
        (_("cancel", t), _("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        _("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ue.length; a++) _(ue[a], t);
        break;
      case "source":
        _("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (_("error", t), _("load", t));
        break;
      case "details":
        _("toggle", t);
        break;
      case "input":
        (_("invalid", t),
          gs(
            t,
            u.value,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name,
            !0,
          ));
        break;
      case "select":
        _("invalid", t);
        break;
      case "textarea":
        (_("invalid", t), zs(t, u.value, u.defaultValue, u.children));
    }
    ((a = u.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      u.suppressHydrationWarning === !0 ||
      Md(t.textContent, a)
        ? (u.popover != null && (_("beforetoggle", t), _("toggle", t)),
          u.onScroll != null && _("scroll", t),
          u.onScrollEnd != null && _("scrollend", t),
          u.onClick != null && (t.onclick = bt),
          (t = !0))
        : (t = !1),
      t || $t(l, !0));
  }
  function $0(l) {
    for (vl = l.return; vl;)
      switch (vl.tag) {
        case 5:
        case 31:
        case 13:
          Kl = !1;
          return;
        case 27:
        case 3:
          Kl = !0;
          return;
        default:
          vl = vl.return;
      }
  }
  function Ba(l) {
    if (l !== vl) return !1;
    if (!X) return ($0(l), (X = !0), !1);
    var t = l.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = l.type),
          (a =
            !(a !== "form" && a !== "button") || Yi(l.type, l.memoizedProps))),
        (a = !a)),
      a && r && $t(l),
      $0(l),
      t === 13)
    ) {
      if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
        throw Error(z(317));
      r = V1(l);
    } else if (t === 31) {
      if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
        throw Error(z(317));
      r = V1(l);
    } else
      t === 27
        ? ((t = r), ta(l.type) ? ((l = Vi), (Vi = null), (r = l)) : (r = t))
        : (r = vl ? rl(l.stateNode.nextSibling) : null);
    return !0;
  }
  function ha() {
    ((r = vl = null), (X = !1));
  }
  function Dc() {
    var l = Rt;
    return (
      l !== null &&
        (Tl === null ? (Tl = l) : Tl.push.apply(Tl, l), (Rt = null)),
      l
    );
  }
  function Pu(l) {
    Rt === null ? (Rt = [l]) : Rt.push(l);
  }
  var di = et(null),
    Ma = null,
    gt = null;
  function qt(l, t, a) {
    (K(di, t._currentValue), (t._currentValue = a));
  }
  function zt(l) {
    ((l._currentValue = di.current), sl(di));
  }
  function vi(l, t, a) {
    for (; l !== null;) {
      var u = l.alternate;
      if (
        ((l.childLanes & t) !== t
          ? ((l.childLanes |= t), u !== null && (u.childLanes |= t))
          : u !== null && (u.childLanes & t) !== t && (u.childLanes |= t),
        l === a)
      )
        break;
      l = l.return;
    }
  }
  function oi(l, t, a, u) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null;) {
      var n = e.dependencies;
      if (n !== null) {
        var c = e.child;
        n = n.firstContext;
        l: for (; n !== null;) {
          var i = n;
          n = e;
          for (var s = 0; s < t.length; s++)
            if (i.context === t[s]) {
              ((n.lanes |= a),
                (i = n.alternate),
                i !== null && (i.lanes |= a),
                vi(n.return, a, l),
                u || (c = null));
              break l;
            }
          n = i.next;
        }
      } else if (e.tag === 18) {
        if (((c = e.return), c === null)) throw Error(z(341));
        ((c.lanes |= a),
          (n = c.alternate),
          n !== null && (n.lanes |= a),
          vi(c, a, l),
          (c = null));
      } else c = e.child;
      if (c !== null) c.return = e;
      else
        for (c = e; c !== null;) {
          if (c === l) {
            c = null;
            break;
          }
          if (((e = c.sibling), e !== null)) {
            ((e.return = c.return), (c = e));
            break;
          }
          c = c.return;
        }
      e = c;
    }
  }
  function vu(l, t, a, u) {
    l = null;
    for (var e = t, n = !1; e !== null;) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var c = e.alternate;
        if (c === null) throw Error(z(387));
        if (((c = c.memoizedProps), c !== null)) {
          var i = e.type;
          Ql(e.pendingProps.value, c.value) ||
            (l !== null ? l.push(i) : (l = [i]));
        }
      } else if (e === nn.current) {
        if (((c = e.alternate), c === null)) throw Error(z(387));
        c.memoizedState.memoizedState !== e.memoizedState.memoizedState &&
          (l !== null ? l.push(ne) : (l = [ne]));
      }
      e = e.return;
    }
    (l !== null && oi(t, l, a, u), (t.flags |= 262144));
  }
  function hn(l) {
    for (l = l.firstContext; l !== null;) {
      if (!Ql(l.context._currentValue, l.memoizedValue)) return !0;
      l = l.next;
    }
    return !1;
  }
  function ya(l) {
    ((Ma = l),
      (gt = null),
      (l = l.dependencies),
      l !== null && (l.firstContext = null));
  }
  function ol(l) {
    return Rs(Ma, l);
  }
  function Qe(l, t) {
    return (Ma === null && ya(l), Rs(l, t));
  }
  function Rs(l, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), gt === null)) {
      if (l === null) throw Error(z(308));
      ((gt = t),
        (l.dependencies = { lanes: 0, firstContext: t }),
        (l.flags |= 524288));
    } else gt = gt.next = t;
    return a;
  }
  var vo =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var l = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, u) {
                  l.push(u);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                l.forEach(function (a) {
                  return a();
                }));
            };
          },
    oo = cl.unstable_scheduleCallback,
    ho = cl.unstable_NormalPriority,
    ul = {
      $$typeof: yt,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function nf() {
    return { controller: new vo(), data: new Map(), refCount: 0 };
  }
  function he(l) {
    (l.refCount--,
      l.refCount === 0 &&
        oo(ho, function () {
          l.controller.abort();
        }));
  }
  var Zu = null,
    hi = 0,
    au = 0,
    ka = null;
  function yo(l, t) {
    if (Zu === null) {
      var a = (Zu = []);
      ((hi = 0),
        (au = _f()),
        (ka = {
          status: "pending",
          value: void 0,
          then: function (u) {
            a.push(u);
          },
        }));
    }
    return (hi++, t.then(I0, I0), t);
  }
  function I0() {
    if (--hi === 0 && Zu !== null) {
      ka !== null && (ka.status = "fulfilled");
      var l = Zu;
      ((Zu = null), (au = 0), (ka = null));
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function bo(l, t) {
    var a = [],
      u = {
        status: "pending",
        value: null,
        reason: null,
        then: function (e) {
          a.push(e);
        },
      };
    return (
      l.then(
        function () {
          ((u.status = "fulfilled"), (u.value = t));
          for (var e = 0; e < a.length; e++) (0, a[e])(t);
        },
        function (e) {
          for (u.status = "rejected", u.reason = e, e = 0; e < a.length; e++)
            (0, a[e])(void 0);
        },
      ),
      u
    );
  }
  var P0 = O.S;
  O.S = function (l, t) {
    ((ad = Bl()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        yo(l, t),
      P0 !== null && P0(l, t));
  };
  var da = et(null);
  function cf() {
    var l = da.current;
    return l !== null ? l : j.pooledCache;
  }
  function ke(l, t) {
    t === null ? K(da, da.current) : K(da, t.pool);
  }
  function js() {
    var l = cf();
    return l === null ? null : { parent: ul._currentValue, pool: l };
  }
  var ou = Error(z(460)),
    ff = Error(z(474)),
    Ln = Error(z(542)),
    yn = { then: function () {} };
  function l1(l) {
    return ((l = l.status), l === "fulfilled" || l === "rejected");
  }
  function Ks(l, t, a) {
    switch (
      ((a = l[a]),
      a === void 0 ? l.push(t) : a !== t && (t.then(bt, bt), (t = a)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((l = t.reason), a1(l), l);
      default:
        if (typeof t.status == "string") t.then(bt, bt);
        else {
          if (((l = j), l !== null && 100 < l.shellSuspendCounter))
            throw Error(z(482));
          ((l = t),
            (l.status = "pending"),
            l.then(
              function (u) {
                if (t.status === "pending") {
                  var e = t;
                  ((e.status = "fulfilled"), (e.value = u));
                }
              },
              function (u) {
                if (t.status === "pending") {
                  var e = t;
                  ((e.status = "rejected"), (e.reason = u));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((l = t.reason), a1(l), l);
        }
        throw ((va = t), ou);
    }
  }
  function ia(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function"
        ? ((va = a), ou)
        : a;
    }
  }
  var va = null;
  function t1() {
    if (va === null) throw Error(z(459));
    var l = va;
    return ((va = null), l);
  }
  function a1(l) {
    if (l === ou || l === Ln) throw Error(z(483));
  }
  var Fa = null,
    le = 0;
  function Ye(l) {
    var t = le;
    return ((le += 1), Fa === null && (Fa = []), Ks(Fa, l, t));
  }
  function Eu(l, t) {
    ((t = t.props.ref), (l.ref = t !== void 0 ? t : null));
  }
  function Xe(l, t) {
    throw t.$$typeof === tv
      ? Error(z(525))
      : ((l = Object.prototype.toString.call(t)),
        Error(
          z(
            31,
            l === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : l,
          ),
        ));
  }
  function Js(l) {
    function t(v, m) {
      if (l) {
        var h = v.deletions;
        h === null ? ((v.deletions = [m]), (v.flags |= 16)) : h.push(m);
      }
    }
    function a(v, m) {
      if (!l) return null;
      for (; m !== null;) (t(v, m), (m = m.sibling));
      return null;
    }
    function u(v) {
      for (var m = new Map(); v !== null;)
        (v.key !== null ? m.set(v.key, v) : m.set(v.index, v), (v = v.sibling));
      return m;
    }
    function e(v, m) {
      return ((v = St(v, m)), (v.index = 0), (v.sibling = null), v);
    }
    function n(v, m, h) {
      return (
        (v.index = h),
        l
          ? ((h = v.alternate),
            h !== null
              ? ((h = h.index), h < m ? ((v.flags |= 67108866), m) : h)
              : ((v.flags |= 67108866), m))
          : ((v.flags |= 1048576), m)
      );
    }
    function c(v) {
      return (l && v.alternate === null && (v.flags |= 67108866), v);
    }
    function i(v, m, h, S) {
      return m === null || m.tag !== 6
        ? ((m = Ec(h, v.mode, S)), (m.return = v), m)
        : ((m = e(m, h)), (m.return = v), m);
    }
    function s(v, m, h, S) {
      var T = h.type;
      return T === Qa
        ? b(v, m, h.props.children, S, h.key)
        : m !== null &&
            (m.elementType === T ||
              (typeof T == "object" &&
                T !== null &&
                T.$$typeof === Bt &&
                ia(T) === m.type))
          ? ((m = e(m, h.props)), Eu(m, h), (m.return = v), m)
          : ((m = We(h.type, h.key, h.props, null, v.mode, S)),
            Eu(m, h),
            (m.return = v),
            m);
    }
    function d(v, m, h, S) {
      return m === null ||
        m.tag !== 4 ||
        m.stateNode.containerInfo !== h.containerInfo ||
        m.stateNode.implementation !== h.implementation
        ? ((m = Oc(h, v.mode, S)), (m.return = v), m)
        : ((m = e(m, h.children || [])), (m.return = v), m);
    }
    function b(v, m, h, S, T) {
      return m === null || m.tag !== 7
        ? ((m = ma(h, v.mode, S, T)), (m.return = v), m)
        : ((m = e(m, h)), (m.return = v), m);
    }
    function g(v, m, h) {
      if (
        (typeof m == "string" && m !== "") ||
        typeof m == "number" ||
        typeof m == "bigint"
      )
        return ((m = Ec("" + m, v.mode, h)), (m.return = v), m);
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Oe:
            return (
              (h = We(m.type, m.key, m.props, null, v.mode, h)),
              Eu(h, m),
              (h.return = v),
              h
            );
          case Bu:
            return ((m = Oc(m, v.mode, h)), (m.return = v), m);
          case Bt:
            return ((m = ia(m)), g(v, m, h));
        }
        if (_u(m) || Mu(m))
          return ((m = ma(m, v.mode, h, null)), (m.return = v), m);
        if (typeof m.then == "function") return g(v, Ye(m), h);
        if (m.$$typeof === yt) return g(v, Qe(v, m), h);
        Xe(v, m);
      }
      return null;
    }
    function o(v, m, h, S) {
      var T = m !== null ? m.key : null;
      if (
        (typeof h == "string" && h !== "") ||
        typeof h == "number" ||
        typeof h == "bigint"
      )
        return T !== null ? null : i(v, m, "" + h, S);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Oe:
            return h.key === T ? s(v, m, h, S) : null;
          case Bu:
            return h.key === T ? d(v, m, h, S) : null;
          case Bt:
            return ((h = ia(h)), o(v, m, h, S));
        }
        if (_u(h) || Mu(h)) return T !== null ? null : b(v, m, h, S, null);
        if (typeof h.then == "function") return o(v, m, Ye(h), S);
        if (h.$$typeof === yt) return o(v, m, Qe(v, h), S);
        Xe(v, h);
      }
      return null;
    }
    function y(v, m, h, S, T) {
      if (
        (typeof S == "string" && S !== "") ||
        typeof S == "number" ||
        typeof S == "bigint"
      )
        return ((v = v.get(h) || null), i(m, v, "" + S, T));
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Oe:
            return (
              (v = v.get(S.key === null ? h : S.key) || null),
              s(m, v, S, T)
            );
          case Bu:
            return (
              (v = v.get(S.key === null ? h : S.key) || null),
              d(m, v, S, T)
            );
          case Bt:
            return ((S = ia(S)), y(v, m, h, S, T));
        }
        if (_u(S) || Mu(S))
          return ((v = v.get(h) || null), b(m, v, S, T, null));
        if (typeof S.then == "function") return y(v, m, h, Ye(S), T);
        if (S.$$typeof === yt) return y(v, m, h, Qe(m, S), T);
        Xe(m, S);
      }
      return null;
    }
    function A(v, m, h, S) {
      for (
        var T = null, N = null, M = m, E = (m = 0), D = null;
        M !== null && E < h.length;
        E++
      ) {
        M.index > E ? ((D = M), (M = null)) : (D = M.sibling);
        var Q = o(v, M, h[E], S);
        if (Q === null) {
          M === null && (M = D);
          break;
        }
        (l && M && Q.alternate === null && t(v, M),
          (m = n(Q, m, E)),
          N === null ? (T = Q) : (N.sibling = Q),
          (N = Q),
          (M = D));
      }
      if (E === h.length) return (a(v, M), X && ot(v, E), T);
      if (M === null) {
        for (; E < h.length; E++)
          ((M = g(v, h[E], S)),
            M !== null &&
              ((m = n(M, m, E)),
              N === null ? (T = M) : (N.sibling = M),
              (N = M)));
        return (X && ot(v, E), T);
      }
      for (M = u(M); E < h.length; E++)
        ((D = y(M, v, E, h[E], S)),
          D !== null &&
            (l && D.alternate !== null && M.delete(D.key === null ? E : D.key),
            (m = n(D, m, E)),
            N === null ? (T = D) : (N.sibling = D),
            (N = D)));
      return (
        l &&
          M.forEach(function (Il) {
            return t(v, Il);
          }),
        X && ot(v, E),
        T
      );
    }
    function p(v, m, h, S) {
      if (h == null) throw Error(z(151));
      for (
        var T = null, N = null, M = m, E = (m = 0), D = null, Q = h.next();
        M !== null && !Q.done;
        E++, Q = h.next()
      ) {
        M.index > E ? ((D = M), (M = null)) : (D = M.sibling);
        var Il = o(v, M, Q.value, S);
        if (Il === null) {
          M === null && (M = D);
          break;
        }
        (l && M && Il.alternate === null && t(v, M),
          (m = n(Il, m, E)),
          N === null ? (T = Il) : (N.sibling = Il),
          (N = Il),
          (M = D));
      }
      if (Q.done) return (a(v, M), X && ot(v, E), T);
      if (M === null) {
        for (; !Q.done; E++, Q = h.next())
          ((Q = g(v, Q.value, S)),
            Q !== null &&
              ((m = n(Q, m, E)),
              N === null ? (T = Q) : (N.sibling = Q),
              (N = Q)));
        return (X && ot(v, E), T);
      }
      for (M = u(M); !Q.done; E++, Q = h.next())
        ((Q = y(M, v, E, Q.value, S)),
          Q !== null &&
            (l && Q.alternate !== null && M.delete(Q.key === null ? E : Q.key),
            (m = n(Q, m, E)),
            N === null ? (T = Q) : (N.sibling = Q),
            (N = Q)));
      return (
        l &&
          M.forEach(function (H) {
            return t(v, H);
          }),
        X && ot(v, E),
        T
      );
    }
    function B(v, m, h, S) {
      if (
        (typeof h == "object" &&
          h !== null &&
          h.type === Qa &&
          h.key === null &&
          (h = h.props.children),
        typeof h == "object" && h !== null)
      ) {
        switch (h.$$typeof) {
          case Oe:
            l: {
              for (var T = h.key; m !== null;) {
                if (m.key === T) {
                  if (((T = h.type), T === Qa)) {
                    if (m.tag === 7) {
                      (a(v, m.sibling),
                        (S = e(m, h.props.children)),
                        (S.return = v),
                        (v = S));
                      break l;
                    }
                  } else if (
                    m.elementType === T ||
                    (typeof T == "object" &&
                      T !== null &&
                      T.$$typeof === Bt &&
                      ia(T) === m.type)
                  ) {
                    (a(v, m.sibling),
                      (S = e(m, h.props)),
                      Eu(S, h),
                      (S.return = v),
                      (v = S));
                    break l;
                  }
                  a(v, m);
                  break;
                } else t(v, m);
                m = m.sibling;
              }
              h.type === Qa
                ? ((S = ma(h.props.children, v.mode, S, h.key)),
                  (S.return = v),
                  (v = S))
                : ((S = We(h.type, h.key, h.props, null, v.mode, S)),
                  Eu(S, h),
                  (S.return = v),
                  (v = S));
            }
            return c(v);
          case Bu:
            l: {
              for (T = h.key; m !== null;) {
                if (m.key === T)
                  if (
                    m.tag === 4 &&
                    m.stateNode.containerInfo === h.containerInfo &&
                    m.stateNode.implementation === h.implementation
                  ) {
                    (a(v, m.sibling),
                      (S = e(m, h.children || [])),
                      (S.return = v),
                      (v = S));
                    break l;
                  } else {
                    a(v, m);
                    break;
                  }
                else t(v, m);
                m = m.sibling;
              }
              ((S = Oc(h, v.mode, S)), (S.return = v), (v = S));
            }
            return c(v);
          case Bt:
            return ((h = ia(h)), B(v, m, h, S));
        }
        if (_u(h)) return A(v, m, h, S);
        if (Mu(h)) {
          if (((T = Mu(h)), typeof T != "function")) throw Error(z(150));
          return ((h = T.call(h)), p(v, m, h, S));
        }
        if (typeof h.then == "function") return B(v, m, Ye(h), S);
        if (h.$$typeof === yt) return B(v, m, Qe(v, h), S);
        Xe(v, h);
      }
      return (typeof h == "string" && h !== "") ||
        typeof h == "number" ||
        typeof h == "bigint"
        ? ((h = "" + h),
          m !== null && m.tag === 6
            ? (a(v, m.sibling), (S = e(m, h)), (S.return = v), (v = S))
            : (a(v, m), (S = Ec(h, v.mode, S)), (S.return = v), (v = S)),
          c(v))
        : a(v, m);
    }
    return function (v, m, h, S) {
      try {
        le = 0;
        var T = B(v, m, h, S);
        return ((Fa = null), T);
      } catch (M) {
        if (M === ou || M === Ln) throw M;
        var N = Ul(29, M, null, v.mode);
        return ((N.lanes = S), (N.return = v), N);
      }
    };
  }
  var ba = Js(!0),
    rs = Js(!1),
    _t = !1;
  function sf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function yi(l, t) {
    ((l = l.updateQueue),
      t.updateQueue === l &&
        (t.updateQueue = {
          baseState: l.baseState,
          firstBaseUpdate: l.firstBaseUpdate,
          lastBaseUpdate: l.lastBaseUpdate,
          shared: l.shared,
          callbacks: null,
        }));
  }
  function jt(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Kt(l, t, a) {
    var u = l.updateQueue;
    if (u === null) return null;
    if (((u = u.shared), (G & 2) !== 0)) {
      var e = u.pending;
      return (
        e === null ? (t.next = t) : ((t.next = e.next), (e.next = t)),
        (u.pending = t),
        (t = vn(l)),
        Gs(l, null, a),
        t
      );
    }
    return (xn(l, u, t, a), vn(l));
  }
  function Vu(l, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var u = t.lanes;
      ((u &= l.pendingLanes), (a |= u), (t.lanes = a), ms(l, a));
    }
  }
  function Uc(l, t) {
    var a = l.updateQueue,
      u = l.alternate;
    if (u !== null && ((u = u.updateQueue), a === u)) {
      var e = null,
        n = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var c = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (n === null ? (e = n = c) : (n = n.next = c), (a = a.next));
        } while (a !== null);
        n === null ? (e = n = t) : (n = n.next = t);
      } else e = n = t;
      ((a = {
        baseState: u.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: u.shared,
        callbacks: u.callbacks,
      }),
        (l.updateQueue = a));
      return;
    }
    ((l = a.lastBaseUpdate),
      l === null ? (a.firstBaseUpdate = t) : (l.next = t),
      (a.lastBaseUpdate = t));
  }
  var bi = !1;
  function xu() {
    if (bi) {
      var l = ka;
      if (l !== null) throw l;
    }
  }
  function Lu(l, t, a, u) {
    bi = !1;
    var e = l.updateQueue;
    _t = !1;
    var n = e.firstBaseUpdate,
      c = e.lastBaseUpdate,
      i = e.shared.pending;
    if (i !== null) {
      e.shared.pending = null;
      var s = i,
        d = s.next;
      ((s.next = null), c === null ? (n = d) : (c.next = d), (c = s));
      var b = l.alternate;
      b !== null &&
        ((b = b.updateQueue),
        (i = b.lastBaseUpdate),
        i !== c &&
          (i === null ? (b.firstBaseUpdate = d) : (i.next = d),
          (b.lastBaseUpdate = s)));
    }
    if (n !== null) {
      var g = e.baseState;
      ((c = 0), (b = d = s = null), (i = n));
      do {
        var o = i.lane & -536870913,
          y = o !== i.lane;
        if (y ? (Y & o) === o : (u & o) === o) {
          (o !== 0 && o === au && (bi = !0),
            b !== null &&
              (b = b.next =
                {
                  lane: 0,
                  tag: i.tag,
                  payload: i.payload,
                  callback: null,
                  next: null,
                }));
          l: {
            var A = l,
              p = i;
            o = t;
            var B = a;
            switch (p.tag) {
              case 1:
                if (((A = p.payload), typeof A == "function")) {
                  g = A.call(B, g, o);
                  break l;
                }
                g = A;
                break l;
              case 3:
                A.flags = (A.flags & -65537) | 128;
              case 0:
                if (
                  ((A = p.payload),
                  (o = typeof A == "function" ? A.call(B, g, o) : A),
                  o == null)
                )
                  break l;
                g = w({}, g, o);
                break l;
              case 2:
                _t = !0;
            }
          }
          ((o = i.callback),
            o !== null &&
              ((l.flags |= 64),
              y && (l.flags |= 8192),
              (y = e.callbacks),
              y === null ? (e.callbacks = [o]) : y.push(o)));
        } else
          ((y = {
            lane: o,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null,
          }),
            b === null ? ((d = b = y), (s = g)) : (b = b.next = y),
            (c |= o));
        if (((i = i.next), i === null)) {
          if (((i = e.shared.pending), i === null)) break;
          ((y = i),
            (i = y.next),
            (y.next = null),
            (e.lastBaseUpdate = y),
            (e.shared.pending = null));
        }
      } while (!0);
      (b === null && (s = g),
        (e.baseState = s),
        (e.firstBaseUpdate = d),
        (e.lastBaseUpdate = b),
        n === null && (e.shared.lanes = 0),
        (Pt |= c),
        (l.lanes = c),
        (l.memoizedState = g));
    }
  }
  function ws(l, t) {
    if (typeof l != "function") throw Error(z(191, l));
    l.call(t);
  }
  function Ws(l, t) {
    var a = l.callbacks;
    if (a !== null)
      for (l.callbacks = null, l = 0; l < a.length; l++) ws(a[l], t);
  }
  var uu = et(null),
    bn = et(0);
  function u1(l, t) {
    ((l = Et), K(bn, l), K(uu, t), (Et = l | t.baseLanes));
  }
  function gi() {
    (K(bn, Et), K(uu, uu.current));
  }
  function mf() {
    ((Et = bn.current), sl(uu), sl(bn));
  }
  var Yl = et(null),
    Jl = null;
  function Ct(l) {
    var t = l.alternate;
    (K(P, P.current & 1),
      K(Yl, l),
      Jl === null &&
        (t === null || uu.current !== null || t.memoizedState !== null) &&
        (Jl = l));
  }
  function Si(l) {
    (K(P, P.current), K(Yl, l), Jl === null && (Jl = l));
  }
  function ks(l) {
    l.tag === 22 ? (K(P, P.current), K(Yl, l), Jl === null && (Jl = l)) : Qt(l);
  }
  function Qt() {
    (K(P, P.current), K(Yl, Yl.current));
  }
  function Dl(l) {
    (sl(Yl), Jl === l && (Jl = null), sl(P));
  }
  var P = et(0);
  function gn(l) {
    for (var t = l; t !== null;) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || Gi(a) || Zi(a)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var At = 0,
    U = null,
    R = null,
    tl = null,
    Sn = !1,
    $a = !1,
    ga = !1,
    zn = 0,
    te = 0,
    Ia = null,
    go = 0;
  function $() {
    throw Error(z(321));
  }
  function df(l, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < l.length; a++)
      if (!Ql(l[a], t[a])) return !1;
    return !0;
  }
  function vf(l, t, a, u, e, n) {
    return (
      (At = n),
      (U = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (O.H = l === null || l.memoizedState === null ? Om : Mf),
      (ga = !1),
      (n = a(u, e)),
      (ga = !1),
      $a && (n = $s(t, a, u, e)),
      Fs(l),
      n
    );
  }
  function Fs(l) {
    O.H = ae;
    var t = R !== null && R.next !== null;
    if (((At = 0), (tl = R = U = null), (Sn = !1), (te = 0), (Ia = null), t))
      throw Error(z(300));
    l === null ||
      el ||
      ((l = l.dependencies), l !== null && hn(l) && (el = !0));
  }
  function $s(l, t, a, u) {
    U = l;
    var e = 0;
    do {
      if (($a && (Ia = null), (te = 0), ($a = !1), 25 <= e))
        throw Error(z(301));
      if (((e += 1), (tl = R = null), l.updateQueue != null)) {
        var n = l.updateQueue;
        ((n.lastEffect = null),
          (n.events = null),
          (n.stores = null),
          n.memoCache != null && (n.memoCache.index = 0));
      }
      ((O.H = Dm), (n = t(a, u)));
    } while ($a);
    return n;
  }
  function So() {
    var l = O.H,
      t = l.useState()[0];
    return (
      (t = typeof t.then == "function" ? ye(t) : t),
      (l = l.useState()[0]),
      (R !== null ? R.memoizedState : null) !== l && (U.flags |= 1024),
      t
    );
  }
  function of() {
    var l = zn !== 0;
    return ((zn = 0), l);
  }
  function hf(l, t, a) {
    ((t.updateQueue = l.updateQueue), (t.flags &= -2053), (l.lanes &= ~a));
  }
  function yf(l) {
    if (Sn) {
      for (l = l.memoizedState; l !== null;) {
        var t = l.queue;
        (t !== null && (t.pending = null), (l = l.next));
      }
      Sn = !1;
    }
    ((At = 0), (tl = R = U = null), ($a = !1), (te = zn = 0), (Ia = null));
  }
  function gl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (tl === null ? (U.memoizedState = tl = l) : (tl = tl.next = l), tl);
  }
  function ll() {
    if (R === null) {
      var l = U.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = R.next;
    var t = tl === null ? U.memoizedState : tl.next;
    if (t !== null) ((tl = t), (R = l));
    else {
      if (l === null)
        throw U.alternate === null ? Error(z(467)) : Error(z(310));
      ((R = l),
        (l = {
          memoizedState: R.memoizedState,
          baseState: R.baseState,
          baseQueue: R.baseQueue,
          queue: R.queue,
          next: null,
        }),
        tl === null ? (U.memoizedState = tl = l) : (tl = tl.next = l));
    }
    return tl;
  }
  function Rn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ye(l) {
    var t = te;
    return (
      (te += 1),
      Ia === null && (Ia = []),
      (l = Ks(Ia, l, t)),
      (t = U),
      (tl === null ? t.memoizedState : tl.next) === null &&
        ((t = t.alternate),
        (O.H = t === null || t.memoizedState === null ? Om : Mf)),
      l
    );
  }
  function jn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return ye(l);
      if (l.$$typeof === yt) return ol(l);
    }
    throw Error(z(438, String(l)));
  }
  function bf(l) {
    var t = null,
      a = U.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var u = U.alternate;
      u !== null &&
        ((u = u.updateQueue),
        u !== null &&
          ((u = u.memoCache),
          u != null &&
            (t = {
              data: u.data.map(function (e) {
                return e.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = Rn()), (U.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(l), u = 0; u < l; u++) a[u] = av;
    return (t.index++, a);
  }
  function Mt(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fe(l) {
    var t = ll();
    return gf(t, R, l);
  }
  function gf(l, t, a) {
    var u = l.queue;
    if (u === null) throw Error(z(311));
    u.lastRenderedReducer = a;
    var e = l.baseQueue,
      n = u.pending;
    if (n !== null) {
      if (e !== null) {
        var c = e.next;
        ((e.next = n.next), (n.next = c));
      }
      ((t.baseQueue = e = n), (u.pending = null));
    }
    if (((n = l.baseState), e === null)) l.memoizedState = n;
    else {
      t = e.next;
      var i = (c = null),
        s = null,
        d = t,
        b = !1;
      do {
        var g = d.lane & -536870913;
        if (g !== d.lane ? (Y & g) === g : (At & g) === g) {
          var o = d.revertLane;
          if (o === 0)
            (s !== null &&
              (s = s.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: d.action,
                  hasEagerState: d.hasEagerState,
                  eagerState: d.eagerState,
                  next: null,
                }),
              g === au && (b = !0));
          else if ((At & o) === o) {
            ((d = d.next), o === au && (b = !0));
            continue;
          } else
            ((g = {
              lane: 0,
              revertLane: d.revertLane,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null,
            }),
              s === null ? ((i = s = g), (c = n)) : (s = s.next = g),
              (U.lanes |= o),
              (Pt |= o));
          ((g = d.action),
            ga && a(n, g),
            (n = d.hasEagerState ? d.eagerState : a(n, g)));
        } else
          ((o = {
            lane: g,
            revertLane: d.revertLane,
            gesture: d.gesture,
            action: d.action,
            hasEagerState: d.hasEagerState,
            eagerState: d.eagerState,
            next: null,
          }),
            s === null ? ((i = s = o), (c = n)) : (s = s.next = o),
            (U.lanes |= g),
            (Pt |= g));
        d = d.next;
      } while (d !== null && d !== t);
      if (
        (s === null ? (c = n) : (s.next = i),
        !Ql(n, l.memoizedState) && ((el = !0), b && ((a = ka), a !== null)))
      )
        throw a;
      ((l.memoizedState = n),
        (l.baseState = c),
        (l.baseQueue = s),
        (u.lastRenderedState = n));
    }
    return (e === null && (u.lanes = 0), [l.memoizedState, u.dispatch]);
  }
  function Hc(l) {
    var t = ll(),
      a = t.queue;
    if (a === null) throw Error(z(311));
    a.lastRenderedReducer = l;
    var u = a.dispatch,
      e = a.pending,
      n = t.memoizedState;
    if (e !== null) {
      a.pending = null;
      var c = (e = e.next);
      do ((n = l(n, c.action)), (c = c.next));
      while (c !== e);
      (Ql(n, t.memoizedState) || (el = !0),
        (t.memoizedState = n),
        t.baseQueue === null && (t.baseState = n),
        (a.lastRenderedState = n));
    }
    return [n, u];
  }
  function Is(l, t, a) {
    var u = U,
      e = ll(),
      n = X;
    if (n) {
      if (a === void 0) throw Error(z(407));
      a = a();
    } else a = t();
    var c = !Ql((R || e).memoizedState, a);
    if (
      (c && ((e.memoizedState = a), (el = !0)),
      (e = e.queue),
      Sf(tm.bind(null, u, e, l), [l]),
      e.getSnapshot !== t || c || (tl !== null && tl.memoizedState.tag & 1))
    ) {
      if (
        ((u.flags |= 2048),
        eu(9, { destroy: void 0 }, lm.bind(null, u, e, a, t), null),
        j === null)
      )
        throw Error(z(349));
      n || (At & 127) !== 0 || Ps(u, t, a);
    }
    return a;
  }
  function Ps(l, t, a) {
    ((l.flags |= 16384),
      (l = { getSnapshot: t, value: a }),
      (t = U.updateQueue),
      t === null
        ? ((t = Rn()), (U.updateQueue = t), (t.stores = [l]))
        : ((a = t.stores), a === null ? (t.stores = [l]) : a.push(l)));
  }
  function lm(l, t, a, u) {
    ((t.value = a), (t.getSnapshot = u), am(t) && um(l));
  }
  function tm(l, t, a) {
    return a(function () {
      am(t) && um(l);
    });
  }
  function am(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var a = t();
      return !Ql(l, a);
    } catch {
      return !0;
    }
  }
  function um(l) {
    var t = Aa(l, 2);
    t !== null && Al(t, l, 2);
  }
  function zi(l) {
    var t = gl();
    if (typeof l == "function") {
      var a = l;
      if (((l = a()), ga)) {
        Xt(!0);
        try {
          a();
        } finally {
          Xt(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = l),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Mt,
        lastRenderedState: l,
      }),
      t
    );
  }
  function em(l, t, a, u) {
    return ((l.baseState = a), gf(l, R, typeof u == "function" ? u : Mt));
  }
  function zo(l, t, a, u, e) {
    if (Jn(l)) throw Error(z(485));
    if (((l = t.action), l !== null)) {
      var n = {
        payload: e,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (c) {
          n.listeners.push(c);
        },
      };
      (O.T !== null ? a(!0) : (n.isTransition = !1),
        u(n),
        (a = t.pending),
        a === null
          ? ((n.next = t.pending = n), nm(t, n))
          : ((n.next = a.next), (t.pending = a.next = n)));
    }
  }
  function nm(l, t) {
    var a = t.action,
      u = t.payload,
      e = l.state;
    if (t.isTransition) {
      var n = O.T,
        c = {};
      O.T = c;
      try {
        var i = a(e, u),
          s = O.S;
        (s !== null && s(c, i), e1(l, t, i));
      } catch (d) {
        pi(l, t, d);
      } finally {
        (n !== null && c.types !== null && (n.types = c.types), (O.T = n));
      }
    } else
      try {
        ((n = a(e, u)), e1(l, t, n));
      } catch (d) {
        pi(l, t, d);
      }
  }
  function e1(l, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (u) {
            n1(l, t, u);
          },
          function (u) {
            return pi(l, t, u);
          },
        )
      : n1(l, t, a);
  }
  function n1(l, t, a) {
    ((t.status = "fulfilled"),
      (t.value = a),
      cm(t),
      (l.state = a),
      (t = l.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (l.pending = null) : ((a = a.next), (t.next = a), nm(l, a))));
  }
  function pi(l, t, a) {
    var u = l.pending;
    if (((l.pending = null), u !== null)) {
      u = u.next;
      do ((t.status = "rejected"), (t.reason = a), cm(t), (t = t.next));
      while (t !== u);
    }
    l.action = null;
  }
  function cm(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function im(l, t) {
    return t;
  }
  function c1(l, t) {
    if (X) {
      var a = j.formState;
      if (a !== null) {
        l: {
          var u = U;
          if (X) {
            if (r) {
              t: {
                for (var e = r, n = Kl; e.nodeType !== 8;) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (((e = rl(e.nextSibling)), e === null)) {
                    e = null;
                    break t;
                  }
                }
                ((n = e.data), (e = n === "F!" || n === "F" ? e : null));
              }
              if (e) {
                ((r = rl(e.nextSibling)), (u = e.data === "F!"));
                break l;
              }
            }
            $t(u);
          }
          u = !1;
        }
        u && (t = a[0]);
      }
    }
    return (
      (a = gl()),
      (a.memoizedState = a.baseState = t),
      (u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: im,
        lastRenderedState: t,
      }),
      (a.queue = u),
      (a = Mm.bind(null, U, u)),
      (u.dispatch = a),
      (u = zi(!1)),
      (n = Af.bind(null, U, !1, u.queue)),
      (u = gl()),
      (e = { state: t, dispatch: null, action: l, pending: null }),
      (u.queue = e),
      (a = zo.bind(null, U, e, n, a)),
      (e.dispatch = a),
      (u.memoizedState = l),
      [t, a, !1]
    );
  }
  function i1(l) {
    var t = ll();
    return fm(t, R, l);
  }
  function fm(l, t, a) {
    if (
      ((t = gf(l, t, im)[0]),
      (l = Fe(Mt)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var u = ye(t);
      } catch (c) {
        throw c === ou ? Ln : c;
      }
    else u = t;
    t = ll();
    var e = t.queue,
      n = e.dispatch;
    return (
      a !== t.memoizedState &&
        ((U.flags |= 2048),
        eu(9, { destroy: void 0 }, po.bind(null, e, a), null)),
      [u, n, l]
    );
  }
  function po(l, t) {
    l.action = t;
  }
  function f1(l) {
    var t = ll(),
      a = R;
    if (a !== null) return fm(t, a, l);
    (ll(), (t = t.memoizedState), (a = ll()));
    var u = a.queue.dispatch;
    return ((a.memoizedState = l), [t, u, !1]);
  }
  function eu(l, t, a, u) {
    return (
      (l = { tag: l, create: a, deps: u, inst: t, next: null }),
      (t = U.updateQueue),
      t === null && ((t = Rn()), (U.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = l.next = l)
        : ((u = a.next), (a.next = l), (l.next = u), (t.lastEffect = l)),
      l
    );
  }
  function sm() {
    return ll().memoizedState;
  }
  function $e(l, t, a, u) {
    var e = gl();
    ((U.flags |= l),
      (e.memoizedState = eu(
        1 | t,
        { destroy: void 0 },
        a,
        u === void 0 ? null : u,
      )));
  }
  function Kn(l, t, a, u) {
    var e = ll();
    u = u === void 0 ? null : u;
    var n = e.memoizedState.inst;
    R !== null && u !== null && df(u, R.memoizedState.deps)
      ? (e.memoizedState = eu(t, n, a, u))
      : ((U.flags |= l), (e.memoizedState = eu(1 | t, n, a, u)));
  }
  function s1(l, t) {
    $e(8390656, 8, l, t);
  }
  function Sf(l, t) {
    Kn(2048, 8, l, t);
  }
  function To(l) {
    U.flags |= 4;
    var t = U.updateQueue;
    if (t === null) ((t = Rn()), (U.updateQueue = t), (t.events = [l]));
    else {
      var a = t.events;
      a === null ? (t.events = [l]) : a.push(l);
    }
  }
  function mm(l) {
    var t = ll().memoizedState;
    return (
      To({ ref: t, nextImpl: l }),
      function () {
        if ((G & 2) !== 0) throw Error(z(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function dm(l, t) {
    return Kn(4, 2, l, t);
  }
  function vm(l, t) {
    return Kn(4, 4, l, t);
  }
  function om(l, t) {
    if (typeof t == "function") {
      l = l();
      var a = t(l);
      return function () {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return (
        (l = l()),
        (t.current = l),
        function () {
          t.current = null;
        }
      );
  }
  function hm(l, t, a) {
    ((a = a != null ? a.concat([l]) : null), Kn(4, 4, om.bind(null, t, l), a));
  }
  function zf() {}
  function ym(l, t) {
    var a = ll();
    t = t === void 0 ? null : t;
    var u = a.memoizedState;
    return t !== null && df(t, u[1]) ? u[0] : ((a.memoizedState = [l, t]), l);
  }
  function bm(l, t) {
    var a = ll();
    t = t === void 0 ? null : t;
    var u = a.memoizedState;
    if (t !== null && df(t, u[1])) return u[0];
    if (((u = l()), ga)) {
      Xt(!0);
      try {
        l();
      } finally {
        Xt(!1);
      }
    }
    return ((a.memoizedState = [u, t]), u);
  }
  function pf(l, t, a) {
    return a === void 0 || ((At & 1073741824) !== 0 && (Y & 261930) === 0)
      ? (l.memoizedState = t)
      : ((l.memoizedState = a), (l = ed()), (U.lanes |= l), (Pt |= l), a);
  }
  function gm(l, t, a, u) {
    return Ql(a, t)
      ? a
      : uu.current !== null
        ? ((l = pf(l, a, u)), Ql(l, t) || (el = !0), l)
        : (At & 42) === 0 || ((At & 1073741824) !== 0 && (Y & 261930) === 0)
          ? ((el = !0), (l.memoizedState = a))
          : ((l = ed()), (U.lanes |= l), (Pt |= l), t);
  }
  function Sm(l, t, a, u, e) {
    var n = Z.p;
    Z.p = n !== 0 && 8 > n ? n : 8;
    var c = O.T,
      i = {};
    ((O.T = i), Af(l, !1, t, a));
    try {
      var s = e(),
        d = O.S;
      if (
        (d !== null && d(i, s),
        s !== null && typeof s == "object" && typeof s.then == "function")
      ) {
        var b = bo(s, u);
        Ru(l, t, b, Cl(l));
      } else Ru(l, t, u, Cl(l));
    } catch (g) {
      Ru(l, t, { then: function () {}, status: "rejected", reason: g }, Cl());
    } finally {
      ((Z.p = n),
        c !== null && i.types !== null && (c.types = i.types),
        (O.T = c));
    }
  }
  function Ao() {}
  function Ti(l, t, a, u) {
    if (l.tag !== 5) throw Error(z(476));
    var e = zm(l).queue;
    Sm(
      l,
      e,
      t,
      sa,
      a === null
        ? Ao
        : function () {
            return (pm(l), a(u));
          },
    );
  }
  function zm(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: sa,
      baseState: sa,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Mt,
        lastRenderedState: sa,
      },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Mt,
          lastRenderedState: a,
        },
        next: null,
      }),
      (l.memoizedState = t),
      (l = l.alternate),
      l !== null && (l.memoizedState = t),
      t
    );
  }
  function pm(l) {
    var t = zm(l);
    (t.next === null && (t = l.alternate.memoizedState),
      Ru(l, t.next.queue, {}, Cl()));
  }
  function Tf() {
    return ol(ne);
  }
  function Tm() {
    return ll().memoizedState;
  }
  function Am() {
    return ll().memoizedState;
  }
  function Mo(l) {
    for (var t = l.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Cl();
          l = jt(a);
          var u = Kt(t, l, a);
          (u !== null && (Al(u, t, a), Vu(u, t, a)),
            (t = { cache: nf() }),
            (l.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function No(l, t, a) {
    var u = Cl();
    ((a = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Jn(l)
        ? Nm(t, a)
        : ((a = tf(l, t, a, u)), a !== null && (Al(a, l, u), Em(a, t, u))));
  }
  function Mm(l, t, a) {
    var u = Cl();
    Ru(l, t, a, u);
  }
  function Ru(l, t, a, u) {
    var e = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Jn(l)) Nm(t, e);
    else {
      var n = l.alternate;
      if (
        l.lanes === 0 &&
        (n === null || n.lanes === 0) &&
        ((n = t.lastRenderedReducer), n !== null)
      )
        try {
          var c = t.lastRenderedState,
            i = n(c, a);
          if (((e.hasEagerState = !0), (e.eagerState = i), Ql(i, c)))
            return (xn(l, t, e, 0), j === null && Vn(), !1);
        } catch {}
      if (((a = tf(l, t, e, u)), a !== null))
        return (Al(a, l, u), Em(a, t, u), !0);
    }
    return !1;
  }
  function Af(l, t, a, u) {
    if (
      ((u = {
        lane: 2,
        revertLane: _f(),
        gesture: null,
        action: u,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Jn(l))
    ) {
      if (t) throw Error(z(479));
    } else ((t = tf(l, a, u, 2)), t !== null && Al(t, l, 2));
  }
  function Jn(l) {
    var t = l.alternate;
    return l === U || (t !== null && t === U);
  }
  function Nm(l, t) {
    $a = Sn = !0;
    var a = l.pending;
    (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (l.pending = t));
  }
  function Em(l, t, a) {
    if ((a & 4194048) !== 0) {
      var u = t.lanes;
      ((u &= l.pendingLanes), (a |= u), (t.lanes = a), ms(l, a));
    }
  }
  var ae = {
    readContext: ol,
    use: jn,
    useCallback: $,
    useContext: $,
    useEffect: $,
    useImperativeHandle: $,
    useLayoutEffect: $,
    useInsertionEffect: $,
    useMemo: $,
    useReducer: $,
    useRef: $,
    useState: $,
    useDebugValue: $,
    useDeferredValue: $,
    useTransition: $,
    useSyncExternalStore: $,
    useId: $,
    useHostTransitionStatus: $,
    useFormState: $,
    useActionState: $,
    useOptimistic: $,
    useMemoCache: $,
    useCacheRefresh: $,
  };
  ae.useEffectEvent = $;
  var Om = {
      readContext: ol,
      use: jn,
      useCallback: function (l, t) {
        return ((gl().memoizedState = [l, t === void 0 ? null : t]), l);
      },
      useContext: ol,
      useEffect: s1,
      useImperativeHandle: function (l, t, a) {
        ((a = a != null ? a.concat([l]) : null),
          $e(4194308, 4, om.bind(null, t, l), a));
      },
      useLayoutEffect: function (l, t) {
        return $e(4194308, 4, l, t);
      },
      useInsertionEffect: function (l, t) {
        $e(4, 2, l, t);
      },
      useMemo: function (l, t) {
        var a = gl();
        t = t === void 0 ? null : t;
        var u = l();
        if (ga) {
          Xt(!0);
          try {
            l();
          } finally {
            Xt(!1);
          }
        }
        return ((a.memoizedState = [u, t]), u);
      },
      useReducer: function (l, t, a) {
        var u = gl();
        if (a !== void 0) {
          var e = a(t);
          if (ga) {
            Xt(!0);
            try {
              a(t);
            } finally {
              Xt(!1);
            }
          }
        } else e = t;
        return (
          (u.memoizedState = u.baseState = e),
          (l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: l,
            lastRenderedState: e,
          }),
          (u.queue = l),
          (l = l.dispatch = No.bind(null, U, l)),
          [u.memoizedState, l]
        );
      },
      useRef: function (l) {
        var t = gl();
        return ((l = { current: l }), (t.memoizedState = l));
      },
      useState: function (l) {
        l = zi(l);
        var t = l.queue,
          a = Mm.bind(null, U, t);
        return ((t.dispatch = a), [l.memoizedState, a]);
      },
      useDebugValue: zf,
      useDeferredValue: function (l, t) {
        var a = gl();
        return pf(a, l, t);
      },
      useTransition: function () {
        var l = zi(!1);
        return (
          (l = Sm.bind(null, U, l.queue, !0, !1)),
          (gl().memoizedState = l),
          [!1, l]
        );
      },
      useSyncExternalStore: function (l, t, a) {
        var u = U,
          e = gl();
        if (X) {
          if (a === void 0) throw Error(z(407));
          a = a();
        } else {
          if (((a = t()), j === null)) throw Error(z(349));
          (Y & 127) !== 0 || Ps(u, t, a);
        }
        e.memoizedState = a;
        var n = { value: a, getSnapshot: t };
        return (
          (e.queue = n),
          s1(tm.bind(null, u, n, l), [l]),
          (u.flags |= 2048),
          eu(9, { destroy: void 0 }, lm.bind(null, u, n, a, t), null),
          a
        );
      },
      useId: function () {
        var l = gl(),
          t = j.identifierPrefix;
        if (X) {
          var a = tt,
            u = lt;
          ((a = (u & ~(1 << (32 - ql(u) - 1))).toString(32) + a),
            (t = "_" + t + "R_" + a),
            (a = zn++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "_"));
        } else ((a = go++), (t = "_" + t + "r_" + a.toString(32) + "_"));
        return (l.memoizedState = t);
      },
      useHostTransitionStatus: Tf,
      useFormState: c1,
      useActionState: c1,
      useOptimistic: function (l) {
        var t = gl();
        t.memoizedState = t.baseState = l;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = a),
          (t = Af.bind(null, U, !0, a)),
          (a.dispatch = t),
          [l, t]
        );
      },
      useMemoCache: bf,
      useCacheRefresh: function () {
        return (gl().memoizedState = Mo.bind(null, U));
      },
      useEffectEvent: function (l) {
        var t = gl(),
          a = { impl: l };
        return (
          (t.memoizedState = a),
          function () {
            if ((G & 2) !== 0) throw Error(z(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Mf = {
      readContext: ol,
      use: jn,
      useCallback: ym,
      useContext: ol,
      useEffect: Sf,
      useImperativeHandle: hm,
      useInsertionEffect: dm,
      useLayoutEffect: vm,
      useMemo: bm,
      useReducer: Fe,
      useRef: sm,
      useState: function () {
        return Fe(Mt);
      },
      useDebugValue: zf,
      useDeferredValue: function (l, t) {
        var a = ll();
        return gm(a, R.memoizedState, l, t);
      },
      useTransition: function () {
        var l = Fe(Mt)[0],
          t = ll().memoizedState;
        return [typeof l == "boolean" ? l : ye(l), t];
      },
      useSyncExternalStore: Is,
      useId: Tm,
      useHostTransitionStatus: Tf,
      useFormState: i1,
      useActionState: i1,
      useOptimistic: function (l, t) {
        var a = ll();
        return em(a, R, l, t);
      },
      useMemoCache: bf,
      useCacheRefresh: Am,
    };
  Mf.useEffectEvent = mm;
  var Dm = {
    readContext: ol,
    use: jn,
    useCallback: ym,
    useContext: ol,
    useEffect: Sf,
    useImperativeHandle: hm,
    useInsertionEffect: dm,
    useLayoutEffect: vm,
    useMemo: bm,
    useReducer: Hc,
    useRef: sm,
    useState: function () {
      return Hc(Mt);
    },
    useDebugValue: zf,
    useDeferredValue: function (l, t) {
      var a = ll();
      return R === null ? pf(a, l, t) : gm(a, R.memoizedState, l, t);
    },
    useTransition: function () {
      var l = Hc(Mt)[0],
        t = ll().memoizedState;
      return [typeof l == "boolean" ? l : ye(l), t];
    },
    useSyncExternalStore: Is,
    useId: Tm,
    useHostTransitionStatus: Tf,
    useFormState: f1,
    useActionState: f1,
    useOptimistic: function (l, t) {
      var a = ll();
      return R !== null
        ? em(a, R, l, t)
        : ((a.baseState = l), [l, a.queue.dispatch]);
    },
    useMemoCache: bf,
    useCacheRefresh: Am,
  };
  Dm.useEffectEvent = mm;
  function Bc(l, t, a, u) {
    ((t = l.memoizedState),
      (a = a(u, t)),
      (a = a == null ? t : w({}, t, a)),
      (l.memoizedState = a),
      l.lanes === 0 && (l.updateQueue.baseState = a));
  }
  var Ai = {
    enqueueSetState: function (l, t, a) {
      l = l._reactInternals;
      var u = Cl(),
        e = jt(u);
      ((e.payload = t),
        a != null && (e.callback = a),
        (t = Kt(l, e, u)),
        t !== null && (Al(t, l, u), Vu(t, l, u)));
    },
    enqueueReplaceState: function (l, t, a) {
      l = l._reactInternals;
      var u = Cl(),
        e = jt(u);
      ((e.tag = 1),
        (e.payload = t),
        a != null && (e.callback = a),
        (t = Kt(l, e, u)),
        t !== null && (Al(t, l, u), Vu(t, l, u)));
    },
    enqueueForceUpdate: function (l, t) {
      l = l._reactInternals;
      var a = Cl(),
        u = jt(a);
      ((u.tag = 2),
        t != null && (u.callback = t),
        (t = Kt(l, u, a)),
        t !== null && (Al(t, l, a), Vu(t, l, a)));
    },
  };
  function m1(l, t, a, u, e, n, c) {
    return (
      (l = l.stateNode),
      typeof l.shouldComponentUpdate == "function"
        ? l.shouldComponentUpdate(u, n, c)
        : t.prototype && t.prototype.isPureReactComponent
          ? !$u(a, u) || !$u(e, n)
          : !0
    );
  }
  function d1(l, t, a, u) {
    ((l = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(a, u),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(a, u),
      t.state !== l && Ai.enqueueReplaceState(t, t.state, null));
  }
  function Sa(l, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var u in t) u !== "ref" && (a[u] = t[u]);
    }
    if ((l = l.defaultProps)) {
      a === t && (a = w({}, a));
      for (var e in l) a[e] === void 0 && (a[e] = l[e]);
    }
    return a;
  }
  function Um(l) {
    dn(l);
  }
  function Hm(l) {
    console.error(l);
  }
  function Bm(l) {
    dn(l);
  }
  function pn(l, t) {
    try {
      var a = l.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (u) {
      setTimeout(function () {
        throw u;
      });
    }
  }
  function v1(l, t, a) {
    try {
      var u = l.onCaughtError;
      u(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (e) {
      setTimeout(function () {
        throw e;
      });
    }
  }
  function Mi(l, t, a) {
    return (
      (a = jt(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        pn(l, t);
      }),
      a
    );
  }
  function _m(l) {
    return ((l = jt(l)), (l.tag = 3), l);
  }
  function qm(l, t, a, u) {
    var e = a.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = u.value;
      ((l.payload = function () {
        return e(n);
      }),
        (l.callback = function () {
          v1(t, a, u);
        }));
    }
    var c = a.stateNode;
    c !== null &&
      typeof c.componentDidCatch == "function" &&
      (l.callback = function () {
        (v1(t, a, u),
          typeof e != "function" &&
            (Jt === null ? (Jt = new Set([this])) : Jt.add(this)));
        var i = u.stack;
        this.componentDidCatch(u.value, {
          componentStack: i !== null ? i : "",
        });
      });
  }
  function Eo(l, t, a, u, e) {
    if (
      ((a.flags |= 32768),
      u !== null && typeof u == "object" && typeof u.then == "function")
    ) {
      if (
        ((t = a.alternate),
        t !== null && vu(t, a, e, !0),
        (a = Yl.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 31:
          case 13:
            return (
              Jl === null ? En() : a.alternate === null && I === 0 && (I = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = e),
              u === yn
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([u])) : t.add(u),
                  Lc(l, u, e)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              u === yn
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([u]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([u])) : a.add(u)),
                  Lc(l, u, e)),
              !1
            );
        }
        throw Error(z(435, a.tag));
      }
      return (Lc(l, u, e), En(), !1);
    }
    if (X)
      return (
        (t = Yl.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = e),
            u !== mi && ((l = Error(z(422), { cause: u })), Pu(jl(l, a))))
          : (u !== mi && ((t = Error(z(423), { cause: u })), Pu(jl(t, a))),
            (l = l.current.alternate),
            (l.flags |= 65536),
            (e &= -e),
            (l.lanes |= e),
            (u = jl(u, a)),
            (e = Mi(l.stateNode, u, e)),
            Uc(l, e),
            I !== 4 && (I = 2)),
        !1
      );
    var n = Error(z(520), { cause: u });
    if (
      ((n = jl(n, a)),
      Ju === null ? (Ju = [n]) : Ju.push(n),
      I !== 4 && (I = 2),
      t === null)
    )
      return !0;
    ((u = jl(u, a)), (a = t));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (l = e & -e),
            (a.lanes |= l),
            (l = Mi(a.stateNode, u, l)),
            Uc(a, l),
            !1
          );
        case 1:
          if (
            ((t = a.type),
            (n = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (n !== null &&
                  typeof n.componentDidCatch == "function" &&
                  (Jt === null || !Jt.has(n)))))
          )
            return (
              (a.flags |= 65536),
              (e &= -e),
              (a.lanes |= e),
              (e = _m(e)),
              qm(e, l, a, u),
              Uc(a, e),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Nf = Error(z(461)),
    el = !1;
  function ml(l, t, a, u) {
    t.child = l === null ? rs(t, null, a, u) : ba(t, l.child, a, u);
  }
  function o1(l, t, a, u, e) {
    a = a.render;
    var n = t.ref;
    if ("ref" in u) {
      var c = {};
      for (var i in u) i !== "ref" && (c[i] = u[i]);
    } else c = u;
    return (
      ya(t),
      (u = vf(l, t, a, c, n, e)),
      (i = of()),
      l !== null && !el
        ? (hf(l, t, e), Nt(l, t, e))
        : (X && i && uf(t), (t.flags |= 1), ml(l, t, u, e), t.child)
    );
  }
  function h1(l, t, a, u, e) {
    if (l === null) {
      var n = a.type;
      return typeof n == "function" &&
        !af(n) &&
        n.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = n), Cm(l, t, n, u, e))
        : ((l = We(a.type, null, u, t, t.mode, e)),
          (l.ref = t.ref),
          (l.return = t),
          (t.child = l));
    }
    if (((n = l.child), !Ef(l, e))) {
      var c = n.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : $u), a(c, u) && l.ref === t.ref)
      )
        return Nt(l, t, e);
    }
    return (
      (t.flags |= 1),
      (l = St(n, u)),
      (l.ref = t.ref),
      (l.return = t),
      (t.child = l)
    );
  }
  function Cm(l, t, a, u, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if ($u(n, u) && l.ref === t.ref)
        if (((el = !1), (t.pendingProps = u = n), Ef(l, e)))
          (l.flags & 131072) !== 0 && (el = !0);
        else return ((t.lanes = l.lanes), Nt(l, t, e));
    }
    return Ni(l, t, a, u, e);
  }
  function Qm(l, t, a, u) {
    var e = u.children,
      n = l !== null ? l.memoizedState : null;
    if (
      (l === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      u.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((n = n !== null ? n.baseLanes | a : a), l !== null)) {
          for (u = t.child = l.child, e = 0; u !== null;)
            ((e = e | u.lanes | u.childLanes), (u = u.sibling));
          u = e & ~n;
        } else ((u = 0), (t.child = null));
        return y1(l, t, n, a, u);
      }
      if ((a & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          l !== null && ke(t, n !== null ? n.cachePool : null),
          n !== null ? u1(t, n) : gi(),
          ks(t));
      else
        return (
          (u = t.lanes = 536870912),
          y1(l, t, n !== null ? n.baseLanes | a : a, a, u)
        );
    } else
      n !== null
        ? (ke(t, n.cachePool), u1(t, n), Qt(t), (t.memoizedState = null))
        : (l !== null && ke(t, null), gi(), Qt(t));
    return (ml(l, t, e, a), t.child);
  }
  function Cu(l, t) {
    return (
      (l !== null && l.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function y1(l, t, a, u, e) {
    var n = cf();
    return (
      (n = n === null ? null : { parent: ul._currentValue, pool: n }),
      (t.memoizedState = { baseLanes: a, cachePool: n }),
      l !== null && ke(t, null),
      gi(),
      ks(t),
      l !== null && vu(l, t, u, !0),
      (t.childLanes = e),
      null
    );
  }
  function Ie(l, t) {
    return (
      (t = Tn({ mode: t.mode, children: t.children }, l.mode)),
      (t.ref = l.ref),
      (l.child = t),
      (t.return = l),
      t
    );
  }
  function b1(l, t, a) {
    return (
      ba(t, l.child, null, a),
      (l = Ie(t, t.pendingProps)),
      (l.flags |= 2),
      Dl(t),
      (t.memoizedState = null),
      l
    );
  }
  function Oo(l, t, a) {
    var u = t.pendingProps,
      e = (t.flags & 128) !== 0;
    if (((t.flags &= -129), l === null)) {
      if (X) {
        if (u.mode === "hidden")
          return ((l = Ie(t, u)), (t.lanes = 536870912), Cu(null, l));
        if (
          (Si(t),
          (l = r)
            ? ((l = Od(l, Kl)),
              (l = l !== null && l.data === "&" ? l : null),
              l !== null &&
                ((t.memoizedState = {
                  dehydrated: l,
                  treeContext: Ft !== null ? { id: lt, overflow: tt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = Vs(l)),
                (a.return = t),
                (t.child = a),
                (vl = t),
                (r = null)))
            : (l = null),
          l === null)
        )
          throw $t(t);
        return ((t.lanes = 536870912), null);
      }
      return Ie(t, u);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if ((Si(t), e))
        if (t.flags & 256) ((t.flags &= -257), (t = b1(l, t, a)));
        else if (t.memoizedState !== null)
          ((t.child = l.child), (t.flags |= 128), (t = null));
        else throw Error(z(558));
      else if (
        (el || vu(l, t, a, !1), (e = (a & l.childLanes) !== 0), el || e)
      ) {
        if (
          ((u = j),
          u !== null && ((c = ds(u, a)), c !== 0 && c !== n.retryLane))
        )
          throw ((n.retryLane = c), Aa(l, c), Al(u, l, c), Nf);
        (En(), (t = b1(l, t, a)));
      } else
        ((l = n.treeContext),
          (r = rl(c.nextSibling)),
          (vl = t),
          (X = !0),
          (Rt = null),
          (Kl = !1),
          l !== null && Ls(t, l),
          (t = Ie(t, u)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (l = St(l.child, { mode: u.mode, children: u.children })),
      (l.ref = t.ref),
      (t.child = l),
      (l.return = t),
      l
    );
  }
  function Pe(l, t) {
    var a = t.ref;
    if (a === null) l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(z(284));
      (l === null || l.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Ni(l, t, a, u, e) {
    return (
      ya(t),
      (a = vf(l, t, a, u, void 0, e)),
      (u = of()),
      l !== null && !el
        ? (hf(l, t, e), Nt(l, t, e))
        : (X && u && uf(t), (t.flags |= 1), ml(l, t, a, e), t.child)
    );
  }
  function g1(l, t, a, u, e, n) {
    return (
      ya(t),
      (t.updateQueue = null),
      (a = $s(t, u, a, e)),
      Fs(l),
      (u = of()),
      l !== null && !el
        ? (hf(l, t, n), Nt(l, t, n))
        : (X && u && uf(t), (t.flags |= 1), ml(l, t, a, n), t.child)
    );
  }
  function S1(l, t, a, u, e) {
    if ((ya(t), t.stateNode === null)) {
      var n = Ra,
        c = a.contextType;
      (typeof c == "object" && c !== null && (n = ol(c)),
        (n = new a(u, n)),
        (t.memoizedState =
          n.state !== null && n.state !== void 0 ? n.state : null),
        (n.updater = Ai),
        (t.stateNode = n),
        (n._reactInternals = t),
        (n = t.stateNode),
        (n.props = u),
        (n.state = t.memoizedState),
        (n.refs = {}),
        sf(t),
        (c = a.contextType),
        (n.context = typeof c == "object" && c !== null ? ol(c) : Ra),
        (n.state = t.memoizedState),
        (c = a.getDerivedStateFromProps),
        typeof c == "function" && (Bc(t, a, c, u), (n.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function" ||
          (typeof n.UNSAFE_componentWillMount != "function" &&
            typeof n.componentWillMount != "function") ||
          ((c = n.state),
          typeof n.componentWillMount == "function" && n.componentWillMount(),
          typeof n.UNSAFE_componentWillMount == "function" &&
            n.UNSAFE_componentWillMount(),
          c !== n.state && Ai.enqueueReplaceState(n, n.state, null),
          Lu(t, u, n, e),
          xu(),
          (n.state = t.memoizedState)),
        typeof n.componentDidMount == "function" && (t.flags |= 4194308),
        (u = !0));
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps,
        s = Sa(a, i);
      n.props = s;
      var d = n.context,
        b = a.contextType;
      ((c = Ra), typeof b == "object" && b !== null && (c = ol(b)));
      var g = a.getDerivedStateFromProps;
      ((b =
        typeof g == "function" ||
        typeof n.getSnapshotBeforeUpdate == "function"),
        (i = t.pendingProps !== i),
        b ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((i || d !== c) && d1(t, n, u, c)),
        (_t = !1));
      var o = t.memoizedState;
      ((n.state = o),
        Lu(t, u, n, e),
        xu(),
        (d = t.memoizedState),
        i || o !== d || _t
          ? (typeof g == "function" && (Bc(t, a, g, u), (d = t.memoizedState)),
            (s = _t || m1(t, a, s, u, o, d, c))
              ? (b ||
                  (typeof n.UNSAFE_componentWillMount != "function" &&
                    typeof n.componentWillMount != "function") ||
                  (typeof n.componentWillMount == "function" &&
                    n.componentWillMount(),
                  typeof n.UNSAFE_componentWillMount == "function" &&
                    n.UNSAFE_componentWillMount()),
                typeof n.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof n.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = u),
                (t.memoizedState = d)),
            (n.props = u),
            (n.state = d),
            (n.context = c),
            (u = s))
          : (typeof n.componentDidMount == "function" && (t.flags |= 4194308),
            (u = !1)));
    } else {
      ((n = t.stateNode),
        yi(l, t),
        (c = t.memoizedProps),
        (b = Sa(a, c)),
        (n.props = b),
        (g = t.pendingProps),
        (o = n.context),
        (d = a.contextType),
        (s = Ra),
        typeof d == "object" && d !== null && (s = ol(d)),
        (i = a.getDerivedStateFromProps),
        (d =
          typeof i == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function") ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((c !== g || o !== s) && d1(t, n, u, s)),
        (_t = !1),
        (o = t.memoizedState),
        (n.state = o),
        Lu(t, u, n, e),
        xu());
      var y = t.memoizedState;
      c !== g ||
      o !== y ||
      _t ||
      (l !== null && l.dependencies !== null && hn(l.dependencies))
        ? (typeof i == "function" && (Bc(t, a, i, u), (y = t.memoizedState)),
          (b =
            _t ||
            m1(t, a, b, u, o, y, s) ||
            (l !== null && l.dependencies !== null && hn(l.dependencies)))
            ? (d ||
                (typeof n.UNSAFE_componentWillUpdate != "function" &&
                  typeof n.componentWillUpdate != "function") ||
                (typeof n.componentWillUpdate == "function" &&
                  n.componentWillUpdate(u, y, s),
                typeof n.UNSAFE_componentWillUpdate == "function" &&
                  n.UNSAFE_componentWillUpdate(u, y, s)),
              typeof n.componentDidUpdate == "function" && (t.flags |= 4),
              typeof n.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof n.componentDidUpdate != "function" ||
                (c === l.memoizedProps && o === l.memoizedState) ||
                (t.flags |= 4),
              typeof n.getSnapshotBeforeUpdate != "function" ||
                (c === l.memoizedProps && o === l.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = u),
              (t.memoizedState = y)),
          (n.props = u),
          (n.state = y),
          (n.context = s),
          (u = b))
        : (typeof n.componentDidUpdate != "function" ||
            (c === l.memoizedProps && o === l.memoizedState) ||
            (t.flags |= 4),
          typeof n.getSnapshotBeforeUpdate != "function" ||
            (c === l.memoizedProps && o === l.memoizedState) ||
            (t.flags |= 1024),
          (u = !1));
    }
    return (
      (n = u),
      Pe(l, t),
      (u = (t.flags & 128) !== 0),
      n || u
        ? ((n = t.stateNode),
          (a =
            u && typeof a.getDerivedStateFromError != "function"
              ? null
              : n.render()),
          (t.flags |= 1),
          l !== null && u
            ? ((t.child = ba(t, l.child, null, e)),
              (t.child = ba(t, null, a, e)))
            : ml(l, t, a, e),
          (t.memoizedState = n.state),
          (l = t.child))
        : (l = Nt(l, t, e)),
      l
    );
  }
  function z1(l, t, a, u) {
    return (ha(), (t.flags |= 256), ml(l, t, a, u), t.child);
  }
  var _c = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function qc(l) {
    return { baseLanes: l, cachePool: js() };
  }
  function Cc(l, t, a) {
    return ((l = l !== null ? l.childLanes & ~a : 0), t && (l |= Hl), l);
  }
  function Ym(l, t, a) {
    var u = t.pendingProps,
      e = !1,
      n = (t.flags & 128) !== 0,
      c;
    if (
      ((c = n) ||
        (c =
          l !== null && l.memoizedState === null ? !1 : (P.current & 2) !== 0),
      c && ((e = !0), (t.flags &= -129)),
      (c = (t.flags & 32) !== 0),
      (t.flags &= -33),
      l === null)
    ) {
      if (X) {
        if (
          (e ? Ct(t) : Qt(t),
          (l = r)
            ? ((l = Od(l, Kl)),
              (l = l !== null && l.data !== "&" ? l : null),
              l !== null &&
                ((t.memoizedState = {
                  dehydrated: l,
                  treeContext: Ft !== null ? { id: lt, overflow: tt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = Vs(l)),
                (a.return = t),
                (t.child = a),
                (vl = t),
                (r = null)))
            : (l = null),
          l === null)
        )
          throw $t(t);
        return (Zi(l) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var i = u.children;
      return (
        (u = u.fallback),
        e
          ? (Qt(t),
            (e = t.mode),
            (i = Tn({ mode: "hidden", children: i }, e)),
            (u = ma(u, e, a, null)),
            (i.return = t),
            (u.return = t),
            (i.sibling = u),
            (t.child = i),
            (u = t.child),
            (u.memoizedState = qc(a)),
            (u.childLanes = Cc(l, c, a)),
            (t.memoizedState = _c),
            Cu(null, u))
          : (Ct(t), Ei(t, i))
      );
    }
    var s = l.memoizedState;
    if (s !== null && ((i = s.dehydrated), i !== null)) {
      if (n)
        t.flags & 256
          ? (Ct(t), (t.flags &= -257), (t = Qc(l, t, a)))
          : t.memoizedState !== null
            ? (Qt(t), (t.child = l.child), (t.flags |= 128), (t = null))
            : (Qt(t),
              (i = u.fallback),
              (e = t.mode),
              (u = Tn({ mode: "visible", children: u.children }, e)),
              (i = ma(i, e, a, null)),
              (i.flags |= 2),
              (u.return = t),
              (i.return = t),
              (u.sibling = i),
              (t.child = u),
              ba(t, l.child, null, a),
              (u = t.child),
              (u.memoizedState = qc(a)),
              (u.childLanes = Cc(l, c, a)),
              (t.memoizedState = _c),
              (t = Cu(null, u)));
      else if ((Ct(t), Zi(i))) {
        if (((c = i.nextSibling && i.nextSibling.dataset), c)) var d = c.dgst;
        ((c = d),
          (u = Error(z(419))),
          (u.stack = ""),
          (u.digest = c),
          Pu({ value: u, source: null, stack: null }),
          (t = Qc(l, t, a)));
      } else if (
        (el || vu(l, t, a, !1), (c = (a & l.childLanes) !== 0), el || c)
      ) {
        if (
          ((c = j),
          c !== null && ((u = ds(c, a)), u !== 0 && u !== s.retryLane))
        )
          throw ((s.retryLane = u), Aa(l, u), Al(c, l, u), Nf);
        (Gi(i) || En(), (t = Qc(l, t, a)));
      } else
        Gi(i)
          ? ((t.flags |= 192), (t.child = l.child), (t = null))
          : ((l = s.treeContext),
            (r = rl(i.nextSibling)),
            (vl = t),
            (X = !0),
            (Rt = null),
            (Kl = !1),
            l !== null && Ls(t, l),
            (t = Ei(t, u.children)),
            (t.flags |= 4096));
      return t;
    }
    return e
      ? (Qt(t),
        (i = u.fallback),
        (e = t.mode),
        (s = l.child),
        (d = s.sibling),
        (u = St(s, { mode: "hidden", children: u.children })),
        (u.subtreeFlags = s.subtreeFlags & 65011712),
        d !== null ? (i = St(d, i)) : ((i = ma(i, e, a, null)), (i.flags |= 2)),
        (i.return = t),
        (u.return = t),
        (u.sibling = i),
        (t.child = u),
        Cu(null, u),
        (u = t.child),
        (i = l.child.memoizedState),
        i === null
          ? (i = qc(a))
          : ((e = i.cachePool),
            e !== null
              ? ((s = ul._currentValue),
                (e = e.parent !== s ? { parent: s, pool: s } : e))
              : (e = js()),
            (i = { baseLanes: i.baseLanes | a, cachePool: e })),
        (u.memoizedState = i),
        (u.childLanes = Cc(l, c, a)),
        (t.memoizedState = _c),
        Cu(l.child, u))
      : (Ct(t),
        (a = l.child),
        (l = a.sibling),
        (a = St(a, { mode: "visible", children: u.children })),
        (a.return = t),
        (a.sibling = null),
        l !== null &&
          ((c = t.deletions),
          c === null ? ((t.deletions = [l]), (t.flags |= 16)) : c.push(l)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function Ei(l, t) {
    return (
      (t = Tn({ mode: "visible", children: t }, l.mode)),
      (t.return = l),
      (l.child = t)
    );
  }
  function Tn(l, t) {
    return ((l = Ul(22, l, null, t)), (l.lanes = 0), l);
  }
  function Qc(l, t, a) {
    return (
      ba(t, l.child, null, a),
      (l = Ei(t, t.pendingProps.children)),
      (l.flags |= 2),
      (t.memoizedState = null),
      l
    );
  }
  function p1(l, t, a) {
    l.lanes |= t;
    var u = l.alternate;
    (u !== null && (u.lanes |= t), vi(l.return, t, a));
  }
  function Yc(l, t, a, u, e, n) {
    var c = l.memoizedState;
    c === null
      ? (l.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: u,
          tail: a,
          tailMode: e,
          treeForkCount: n,
        })
      : ((c.isBackwards = t),
        (c.rendering = null),
        (c.renderingStartTime = 0),
        (c.last = u),
        (c.tail = a),
        (c.tailMode = e),
        (c.treeForkCount = n));
  }
  function Xm(l, t, a) {
    var u = t.pendingProps,
      e = u.revealOrder,
      n = u.tail;
    u = u.children;
    var c = P.current,
      i = (c & 2) !== 0;
    if (
      (i ? ((c = (c & 1) | 2), (t.flags |= 128)) : (c &= 1),
      K(P, c),
      ml(l, t, u, a),
      (u = X ? Iu : 0),
      !i && l !== null && (l.flags & 128) !== 0)
    )
      l: for (l = t.child; l !== null;) {
        if (l.tag === 13) l.memoizedState !== null && p1(l, a, t);
        else if (l.tag === 19) p1(l, a, t);
        else if (l.child !== null) {
          ((l.child.return = l), (l = l.child));
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null;) {
          if (l.return === null || l.return === t) break l;
          l = l.return;
        }
        ((l.sibling.return = l.return), (l = l.sibling));
      }
    switch (e) {
      case "forwards":
        for (a = t.child, e = null; a !== null;)
          ((l = a.alternate),
            l !== null && gn(l) === null && (e = a),
            (a = a.sibling));
        ((a = e),
          a === null
            ? ((e = t.child), (t.child = null))
            : ((e = a.sibling), (a.sibling = null)),
          Yc(t, !1, e, a, n, u));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, e = t.child, t.child = null; e !== null;) {
          if (((l = e.alternate), l !== null && gn(l) === null)) {
            t.child = e;
            break;
          }
          ((l = e.sibling), (e.sibling = a), (a = e), (e = l));
        }
        Yc(t, !0, a, null, n, u);
        break;
      case "together":
        Yc(t, !1, null, null, void 0, u);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Nt(l, t, a) {
    if (
      (l !== null && (t.dependencies = l.dependencies),
      (Pt |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (l !== null) {
        if ((vu(l, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (l !== null && t.child !== l.child) throw Error(z(153));
    if (t.child !== null) {
      for (
        l = t.child, a = St(l, l.pendingProps), t.child = a, a.return = t;
        l.sibling !== null;
      )
        ((l = l.sibling),
          (a = a.sibling = St(l, l.pendingProps)),
          (a.return = t));
      a.sibling = null;
    }
    return t.child;
  }
  function Ef(l, t) {
    return (l.lanes & t) !== 0
      ? !0
      : ((l = l.dependencies), !!(l !== null && hn(l)));
  }
  function Do(l, t, a) {
    switch (t.tag) {
      case 3:
        (cn(t, t.stateNode.containerInfo),
          qt(t, ul, l.memoizedState.cache),
          ha());
        break;
      case 27:
      case 5:
        Pc(t);
        break;
      case 4:
        cn(t, t.stateNode.containerInfo);
        break;
      case 10:
        qt(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Si(t), null);
        break;
      case 13:
        var u = t.memoizedState;
        if (u !== null)
          return u.dehydrated !== null
            ? (Ct(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? Ym(l, t, a)
              : (Ct(t), (l = Nt(l, t, a)), l !== null ? l.sibling : null);
        Ct(t);
        break;
      case 19:
        var e = (l.flags & 128) !== 0;
        if (
          ((u = (a & t.childLanes) !== 0),
          u || (vu(l, t, a, !1), (u = (a & t.childLanes) !== 0)),
          e)
        ) {
          if (u) return Xm(l, t, a);
          t.flags |= 128;
        }
        if (
          ((e = t.memoizedState),
          e !== null &&
            ((e.rendering = null), (e.tail = null), (e.lastEffect = null)),
          K(P, P.current),
          u)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), Qm(l, t, a, t.pendingProps));
      case 24:
        qt(t, ul, l.memoizedState.cache);
    }
    return Nt(l, t, a);
  }
  function Gm(l, t, a) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps) el = !0;
      else {
        if (!Ef(l, a) && (t.flags & 128) === 0) return ((el = !1), Do(l, t, a));
        el = (l.flags & 131072) !== 0;
      }
    else ((el = !1), X && (t.flags & 1048576) !== 0 && xs(t, Iu, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        l: {
          var u = t.pendingProps;
          if (((l = ia(t.elementType)), (t.type = l), typeof l == "function"))
            af(l)
              ? ((u = Sa(l, u)), (t.tag = 1), (t = S1(null, t, l, u, a)))
              : ((t.tag = 0), (t = Ni(null, t, l, u, a)));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === Ri) {
                ((t.tag = 11), (t = o1(null, t, l, u, a)));
                break l;
              } else if (e === ji) {
                ((t.tag = 14), (t = h1(null, t, l, u, a)));
                break l;
              }
            }
            throw ((t = $c(l) || l), Error(z(306, t, "")));
          }
        }
        return t;
      case 0:
        return Ni(l, t, t.type, t.pendingProps, a);
      case 1:
        return ((u = t.type), (e = Sa(u, t.pendingProps)), S1(l, t, u, e, a));
      case 3:
        l: {
          if ((cn(t, t.stateNode.containerInfo), l === null))
            throw Error(z(387));
          u = t.pendingProps;
          var n = t.memoizedState;
          ((e = n.element), yi(l, t), Lu(t, u, null, a));
          var c = t.memoizedState;
          if (
            ((u = c.cache),
            qt(t, ul, u),
            u !== n.cache && oi(t, [ul], a, !0),
            xu(),
            (u = c.element),
            n.isDehydrated)
          )
            if (
              ((n = { element: u, isDehydrated: !1, cache: c.cache }),
              (t.updateQueue.baseState = n),
              (t.memoizedState = n),
              t.flags & 256)
            ) {
              t = z1(l, t, u, a);
              break l;
            } else if (u !== e) {
              ((e = jl(Error(z(424)), t)), Pu(e), (t = z1(l, t, u, a)));
              break l;
            } else
              for (
                l = t.stateNode.containerInfo,
                  l.nodeType === 9
                    ? (l = l.body)
                    : (l = l.nodeName === "HTML" ? l.ownerDocument.body : l),
                  r = rl(l.firstChild),
                  vl = t,
                  X = !0,
                  Rt = null,
                  Kl = !0,
                  a = rs(t, null, u, a),
                  t.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
          else {
            if ((ha(), u === e)) {
              t = Nt(l, t, a);
              break l;
            }
            ml(l, t, u, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          Pe(l, t),
          l === null
            ? (a = R1(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : X ||
                ((a = t.type),
                (l = t.pendingProps),
                (u = Hn(Lt.current).createElement(a)),
                (u[dl] = t),
                (u[Ml] = l),
                hl(u, a, l),
                fl(u),
                (t.stateNode = u))
            : (t.memoizedState = R1(
                t.type,
                l.memoizedProps,
                t.pendingProps,
                l.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Pc(t),
          l === null &&
            X &&
            ((u = t.stateNode = Dd(t.type, t.pendingProps, Lt.current)),
            (vl = t),
            (Kl = !0),
            (e = r),
            ta(t.type) ? ((Vi = e), (r = rl(u.firstChild))) : (r = e)),
          ml(l, t, t.pendingProps.children, a),
          Pe(l, t),
          l === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          l === null &&
            X &&
            ((e = u = r) &&
              ((u = th(u, t.type, t.pendingProps, Kl)),
              u !== null
                ? ((t.stateNode = u),
                  (vl = t),
                  (r = rl(u.firstChild)),
                  (Kl = !1),
                  (e = !0))
                : (e = !1)),
            e || $t(t)),
          Pc(t),
          (e = t.type),
          (n = t.pendingProps),
          (c = l !== null ? l.memoizedProps : null),
          (u = n.children),
          Yi(e, n) ? (u = null) : c !== null && Yi(e, c) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((e = vf(l, t, So, null, null, a)), (ne._currentValue = e)),
          Pe(l, t),
          ml(l, t, u, a),
          t.child
        );
      case 6:
        return (
          l === null &&
            X &&
            ((l = a = r) &&
              ((a = ah(a, t.pendingProps, Kl)),
              a !== null
                ? ((t.stateNode = a), (vl = t), (r = null), (l = !0))
                : (l = !1)),
            l || $t(t)),
          null
        );
      case 13:
        return Ym(l, t, a);
      case 4:
        return (
          cn(t, t.stateNode.containerInfo),
          (u = t.pendingProps),
          l === null ? (t.child = ba(t, null, u, a)) : ml(l, t, u, a),
          t.child
        );
      case 11:
        return o1(l, t, t.type, t.pendingProps, a);
      case 7:
        return (ml(l, t, t.pendingProps, a), t.child);
      case 8:
        return (ml(l, t, t.pendingProps.children, a), t.child);
      case 12:
        return (ml(l, t, t.pendingProps.children, a), t.child);
      case 10:
        return (
          (u = t.pendingProps),
          qt(t, t.type, u.value),
          ml(l, t, u.children, a),
          t.child
        );
      case 9:
        return (
          (e = t.type._context),
          (u = t.pendingProps.children),
          ya(t),
          (e = ol(e)),
          (u = u(e)),
          (t.flags |= 1),
          ml(l, t, u, a),
          t.child
        );
      case 14:
        return h1(l, t, t.type, t.pendingProps, a);
      case 15:
        return Cm(l, t, t.type, t.pendingProps, a);
      case 19:
        return Xm(l, t, a);
      case 31:
        return Oo(l, t, a);
      case 22:
        return Qm(l, t, a, t.pendingProps);
      case 24:
        return (
          ya(t),
          (u = ol(ul)),
          l === null
            ? ((e = cf()),
              e === null &&
                ((e = j),
                (n = nf()),
                (e.pooledCache = n),
                n.refCount++,
                n !== null && (e.pooledCacheLanes |= a),
                (e = n)),
              (t.memoizedState = { parent: u, cache: e }),
              sf(t),
              qt(t, ul, e))
            : ((l.lanes & a) !== 0 && (yi(l, t), Lu(t, null, null, a), xu()),
              (e = l.memoizedState),
              (n = t.memoizedState),
              e.parent !== u
                ? ((e = { parent: u, cache: u }),
                  (t.memoizedState = e),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = e),
                  qt(t, ul, u))
                : ((u = n.cache),
                  qt(t, ul, u),
                  u !== e.cache && oi(t, [ul], a, !0))),
          ml(l, t, t.pendingProps.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(z(156, t.tag));
  }
  function st(l) {
    l.flags |= 4;
  }
  function Xc(l, t, a, u, e) {
    if (((t = (l.mode & 32) !== 0) && (t = !1), t)) {
      if (((l.flags |= 16777216), (e & 335544128) === e))
        if (l.stateNode.complete) l.flags |= 8192;
        else if (id()) l.flags |= 8192;
        else throw ((va = yn), ff);
    } else l.flags &= -16777217;
  }
  function T1(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (((l.flags |= 16777216), !Bd(t)))
      if (id()) l.flags |= 8192;
      else throw ((va = yn), ff);
  }
  function Ge(l, t) {
    (t !== null && (l.flags |= 4),
      l.flags & 16384 &&
        ((t = l.tag !== 22 ? fs() : 536870912), (l.lanes |= t), (nu |= t)));
  }
  function Ou(l, t) {
    if (!X)
      switch (l.tailMode) {
        case "hidden":
          t = l.tail;
          for (var a = null; t !== null;)
            (t.alternate !== null && (a = t), (t = t.sibling));
          a === null ? (l.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = l.tail;
          for (var u = null; a !== null;)
            (a.alternate !== null && (u = a), (a = a.sibling));
          u === null
            ? t || l.tail === null
              ? (l.tail = null)
              : (l.tail.sibling = null)
            : (u.sibling = null);
      }
  }
  function J(l) {
    var t = l.alternate !== null && l.alternate.child === l.child,
      a = 0,
      u = 0;
    if (t)
      for (var e = l.child; e !== null;)
        ((a |= e.lanes | e.childLanes),
          (u |= e.subtreeFlags & 65011712),
          (u |= e.flags & 65011712),
          (e.return = l),
          (e = e.sibling));
    else
      for (e = l.child; e !== null;)
        ((a |= e.lanes | e.childLanes),
          (u |= e.subtreeFlags),
          (u |= e.flags),
          (e.return = l),
          (e = e.sibling));
    return ((l.subtreeFlags |= u), (l.childLanes = a), t);
  }
  function Uo(l, t, a) {
    var u = t.pendingProps;
    switch ((ef(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (J(t), null);
      case 1:
        return (J(t), null);
      case 3:
        return (
          (a = t.stateNode),
          (u = null),
          l !== null && (u = l.memoizedState.cache),
          t.memoizedState.cache !== u && (t.flags |= 2048),
          zt(ul),
          Pa(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (l === null || l.child === null) &&
            (Ba(t)
              ? st(t)
              : l === null ||
                (l.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Dc())),
          J(t),
          null
        );
      case 26:
        var e = t.type,
          n = t.memoizedState;
        return (
          l === null
            ? (st(t),
              n !== null ? (J(t), T1(t, n)) : (J(t), Xc(t, e, null, u, a)))
            : n
              ? n !== l.memoizedState
                ? (st(t), J(t), T1(t, n))
                : (J(t), (t.flags &= -16777217))
              : ((l = l.memoizedProps),
                l !== u && st(t),
                J(t),
                Xc(t, e, l, u, a)),
          null
        );
      case 27:
        if (
          (fn(t),
          (a = Lt.current),
          (e = t.type),
          l !== null && t.stateNode != null)
        )
          l.memoizedProps !== u && st(t);
        else {
          if (!u) {
            if (t.stateNode === null) throw Error(z(166));
            return (J(t), null);
          }
          ((l = ut.current),
            Ba(t) ? F0(t, l) : ((l = Dd(e, u, a)), (t.stateNode = l), st(t)));
        }
        return (J(t), null);
      case 5:
        if ((fn(t), (e = t.type), l !== null && t.stateNode != null))
          l.memoizedProps !== u && st(t);
        else {
          if (!u) {
            if (t.stateNode === null) throw Error(z(166));
            return (J(t), null);
          }
          if (((n = ut.current), Ba(t))) F0(t, n);
          else {
            var c = Hn(Lt.current);
            switch (n) {
              case 1:
                n = c.createElementNS("http://www.w3.org/2000/svg", e);
                break;
              case 2:
                n = c.createElementNS("http://www.w3.org/1998/Math/MathML", e);
                break;
              default:
                switch (e) {
                  case "svg":
                    n = c.createElementNS("http://www.w3.org/2000/svg", e);
                    break;
                  case "math":
                    n = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e,
                    );
                    break;
                  case "script":
                    ((n = c.createElement("div")),
                      (n.innerHTML = "<script><\/script>"),
                      (n = n.removeChild(n.firstChild)));
                    break;
                  case "select":
                    ((n =
                      typeof u.is == "string"
                        ? c.createElement("select", { is: u.is })
                        : c.createElement("select")),
                      u.multiple
                        ? (n.multiple = !0)
                        : u.size && (n.size = u.size));
                    break;
                  default:
                    n =
                      typeof u.is == "string"
                        ? c.createElement(e, { is: u.is })
                        : c.createElement(e);
                }
            }
            ((n[dl] = t), (n[Ml] = u));
            l: for (c = t.child; c !== null;) {
              if (c.tag === 5 || c.tag === 6) n.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                ((c.child.return = c), (c = c.child));
                continue;
              }
              if (c === t) break l;
              for (; c.sibling === null;) {
                if (c.return === null || c.return === t) break l;
                c = c.return;
              }
              ((c.sibling.return = c.return), (c = c.sibling));
            }
            t.stateNode = n;
            l: switch ((hl(n, e, u), e)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                u = !!u.autoFocus;
                break l;
              case "img":
                u = !0;
                break l;
              default:
                u = !1;
            }
            u && st(t);
          }
        }
        return (
          J(t),
          Xc(t, t.type, l === null ? null : l.memoizedProps, t.pendingProps, a),
          null
        );
      case 6:
        if (l && t.stateNode != null) l.memoizedProps !== u && st(t);
        else {
          if (typeof u != "string" && t.stateNode === null) throw Error(z(166));
          if (((l = Lt.current), Ba(t))) {
            if (
              ((l = t.stateNode),
              (a = t.memoizedProps),
              (u = null),
              (e = vl),
              e !== null)
            )
              switch (e.tag) {
                case 27:
                case 5:
                  u = e.memoizedProps;
              }
            ((l[dl] = t),
              (l = !!(
                l.nodeValue === a ||
                (u !== null && u.suppressHydrationWarning === !0) ||
                Md(l.nodeValue, a)
              )),
              l || $t(t, !0));
          } else
            ((l = Hn(l).createTextNode(u)), (l[dl] = t), (t.stateNode = l));
        }
        return (J(t), null);
      case 31:
        if (((a = t.memoizedState), l === null || l.memoizedState !== null)) {
          if (((u = Ba(t)), a !== null)) {
            if (l === null) {
              if (!u) throw Error(z(318));
              if (
                ((l = t.memoizedState),
                (l = l !== null ? l.dehydrated : null),
                !l)
              )
                throw Error(z(557));
              l[dl] = t;
            } else
              (ha(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (J(t), (l = !1));
          } else
            ((a = Dc()),
              l !== null &&
                l.memoizedState !== null &&
                (l.memoizedState.hydrationErrors = a),
              (l = !0));
          if (!l) return t.flags & 256 ? (Dl(t), t) : (Dl(t), null);
          if ((t.flags & 128) !== 0) throw Error(z(558));
        }
        return (J(t), null);
      case 13:
        if (
          ((u = t.memoizedState),
          l === null ||
            (l.memoizedState !== null && l.memoizedState.dehydrated !== null))
        ) {
          if (((e = Ba(t)), u !== null && u.dehydrated !== null)) {
            if (l === null) {
              if (!e) throw Error(z(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(z(317));
              e[dl] = t;
            } else
              (ha(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (J(t), (e = !1));
          } else
            ((e = Dc()),
              l !== null &&
                l.memoizedState !== null &&
                (l.memoizedState.hydrationErrors = e),
              (e = !0));
          if (!e) return t.flags & 256 ? (Dl(t), t) : (Dl(t), null);
        }
        return (
          Dl(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = a), t)
            : ((a = u !== null),
              (l = l !== null && l.memoizedState !== null),
              a &&
                ((u = t.child),
                (e = null),
                u.alternate !== null &&
                  u.alternate.memoizedState !== null &&
                  u.alternate.memoizedState.cachePool !== null &&
                  (e = u.alternate.memoizedState.cachePool.pool),
                (n = null),
                u.memoizedState !== null &&
                  u.memoizedState.cachePool !== null &&
                  (n = u.memoizedState.cachePool.pool),
                n !== e && (u.flags |= 2048)),
              a !== l && a && (t.child.flags |= 8192),
              Ge(t, t.updateQueue),
              J(t),
              null)
        );
      case 4:
        return (Pa(), l === null && qf(t.stateNode.containerInfo), J(t), null);
      case 10:
        return (zt(t.type), J(t), null);
      case 19:
        if ((sl(P), (u = t.memoizedState), u === null)) return (J(t), null);
        if (((e = (t.flags & 128) !== 0), (n = u.rendering), n === null))
          if (e) Ou(u, !1);
          else {
            if (I !== 0 || (l !== null && (l.flags & 128) !== 0))
              for (l = t.child; l !== null;) {
                if (((n = gn(l)), n !== null)) {
                  for (
                    t.flags |= 128,
                      Ou(u, !1),
                      l = n.updateQueue,
                      t.updateQueue = l,
                      Ge(t, l),
                      t.subtreeFlags = 0,
                      l = a,
                      a = t.child;
                    a !== null;
                  )
                    (Zs(a, l), (a = a.sibling));
                  return (
                    K(P, (P.current & 1) | 2),
                    X && ot(t, u.treeForkCount),
                    t.child
                  );
                }
                l = l.sibling;
              }
            u.tail !== null &&
              Bl() > Mn &&
              ((t.flags |= 128), (e = !0), Ou(u, !1), (t.lanes = 4194304));
          }
        else {
          if (!e)
            if (((l = gn(n)), l !== null)) {
              if (
                ((t.flags |= 128),
                (e = !0),
                (l = l.updateQueue),
                (t.updateQueue = l),
                Ge(t, l),
                Ou(u, !0),
                u.tail === null &&
                  u.tailMode === "hidden" &&
                  !n.alternate &&
                  !X)
              )
                return (J(t), null);
            } else
              2 * Bl() - u.renderingStartTime > Mn &&
                a !== 536870912 &&
                ((t.flags |= 128), (e = !0), Ou(u, !1), (t.lanes = 4194304));
          u.isBackwards
            ? ((n.sibling = t.child), (t.child = n))
            : ((l = u.last),
              l !== null ? (l.sibling = n) : (t.child = n),
              (u.last = n));
        }
        return u.tail !== null
          ? ((l = u.tail),
            (u.rendering = l),
            (u.tail = l.sibling),
            (u.renderingStartTime = Bl()),
            (l.sibling = null),
            (a = P.current),
            K(P, e ? (a & 1) | 2 : a & 1),
            X && ot(t, u.treeForkCount),
            l)
          : (J(t), null);
      case 22:
      case 23:
        return (
          Dl(t),
          mf(),
          (u = t.memoizedState !== null),
          l !== null
            ? (l.memoizedState !== null) !== u && (t.flags |= 8192)
            : u && (t.flags |= 8192),
          u
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (J(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : J(t),
          (a = t.updateQueue),
          a !== null && Ge(t, a.retryQueue),
          (a = null),
          l !== null &&
            l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (a = l.memoizedState.cachePool.pool),
          (u = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (u = t.memoizedState.cachePool.pool),
          u !== a && (t.flags |= 2048),
          l !== null && sl(da),
          null
        );
      case 24:
        return (
          (a = null),
          l !== null && (a = l.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          zt(ul),
          J(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(z(156, t.tag));
  }
  function Ho(l, t) {
    switch ((ef(t), t.tag)) {
      case 1:
        return (
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 3:
        return (
          zt(ul),
          Pa(),
          (l = t.flags),
          (l & 65536) !== 0 && (l & 128) === 0
            ? ((t.flags = (l & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (fn(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((Dl(t), t.alternate === null)) throw Error(z(340));
          ha();
        }
        return (
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 13:
        if (
          (Dl(t), (l = t.memoizedState), l !== null && l.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(z(340));
          ha();
        }
        return (
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 19:
        return (sl(P), null);
      case 4:
        return (Pa(), null);
      case 10:
        return (zt(t.type), null);
      case 22:
      case 23:
        return (
          Dl(t),
          mf(),
          l !== null && sl(da),
          (l = t.flags),
          l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
        );
      case 24:
        return (zt(ul), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Zm(l, t) {
    switch ((ef(t), t.tag)) {
      case 3:
        (zt(ul), Pa());
        break;
      case 26:
      case 27:
      case 5:
        fn(t);
        break;
      case 4:
        Pa();
        break;
      case 31:
        t.memoizedState !== null && Dl(t);
        break;
      case 13:
        Dl(t);
        break;
      case 19:
        sl(P);
        break;
      case 10:
        zt(t.type);
        break;
      case 22:
      case 23:
        (Dl(t), mf(), l !== null && sl(da));
        break;
      case 24:
        zt(ul);
    }
  }
  function be(l, t) {
    try {
      var a = t.updateQueue,
        u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var e = u.next;
        a = e;
        do {
          if ((a.tag & l) === l) {
            u = void 0;
            var n = a.create,
              c = a.inst;
            ((u = n()), (c.destroy = u));
          }
          a = a.next;
        } while (a !== e);
      }
    } catch (i) {
      x(t, t.return, i);
    }
  }
  function It(l, t, a) {
    try {
      var u = t.updateQueue,
        e = u !== null ? u.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        u = n;
        do {
          if ((u.tag & l) === l) {
            var c = u.inst,
              i = c.destroy;
            if (i !== void 0) {
              ((c.destroy = void 0), (e = t));
              var s = a,
                d = i;
              try {
                d();
              } catch (b) {
                x(e, s, b);
              }
            }
          }
          u = u.next;
        } while (u !== n);
      }
    } catch (b) {
      x(t, t.return, b);
    }
  }
  function Vm(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var a = l.stateNode;
      try {
        Ws(t, a);
      } catch (u) {
        x(l, l.return, u);
      }
    }
  }
  function xm(l, t, a) {
    ((a.props = Sa(l.type, l.memoizedProps)), (a.state = l.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (u) {
      x(l, t, u);
    }
  }
  function ju(l, t) {
    try {
      var a = l.ref;
      if (a !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var u = l.stateNode;
            break;
          case 30:
            u = l.stateNode;
            break;
          default:
            u = l.stateNode;
        }
        typeof a == "function" ? (l.refCleanup = a(u)) : (a.current = u);
      }
    } catch (e) {
      x(l, t, e);
    }
  }
  function at(l, t) {
    var a = l.ref,
      u = l.refCleanup;
    if (a !== null)
      if (typeof u == "function")
        try {
          u();
        } catch (e) {
          x(l, t, e);
        } finally {
          ((l.refCleanup = null),
            (l = l.alternate),
            l != null && (l.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (e) {
          x(l, t, e);
        }
      else a.current = null;
  }
  function Lm(l) {
    var t = l.type,
      a = l.memoizedProps,
      u = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && u.focus();
          break l;
        case "img":
          a.src ? (u.src = a.src) : a.srcSet && (u.srcset = a.srcSet);
      }
    } catch (e) {
      x(l, l.return, e);
    }
  }
  function Gc(l, t, a) {
    try {
      var u = l.stateNode;
      (ko(u, l.type, a, t), (u[Ml] = t));
    } catch (e) {
      x(l, l.return, e);
    }
  }
  function Rm(l) {
    return (
      l.tag === 5 ||
      l.tag === 3 ||
      l.tag === 26 ||
      (l.tag === 27 && ta(l.type)) ||
      l.tag === 4
    );
  }
  function Zc(l) {
    l: for (;;) {
      for (; l.sibling === null;) {
        if (l.return === null || Rm(l.return)) return null;
        l = l.return;
      }
      for (
        l.sibling.return = l.return, l = l.sibling;
        l.tag !== 5 && l.tag !== 6 && l.tag !== 18;
      ) {
        if (
          (l.tag === 27 && ta(l.type)) ||
          l.flags & 2 ||
          l.child === null ||
          l.tag === 4
        )
          continue l;
        ((l.child.return = l), (l = l.child));
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Oi(l, t, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      ((l = l.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(l, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(l),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = bt)));
    else if (
      u !== 4 &&
      (u === 27 && ta(l.type) && ((a = l.stateNode), (t = null)),
      (l = l.child),
      l !== null)
    )
      for (Oi(l, t, a), l = l.sibling; l !== null;)
        (Oi(l, t, a), (l = l.sibling));
  }
  function An(l, t, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      ((l = l.stateNode), t ? a.insertBefore(l, t) : a.appendChild(l));
    else if (
      u !== 4 &&
      (u === 27 && ta(l.type) && (a = l.stateNode), (l = l.child), l !== null)
    )
      for (An(l, t, a), l = l.sibling; l !== null;)
        (An(l, t, a), (l = l.sibling));
  }
  function jm(l) {
    var t = l.stateNode,
      a = l.memoizedProps;
    try {
      for (var u = l.type, e = t.attributes; e.length;)
        t.removeAttributeNode(e[0]);
      (hl(t, u, a), (t[dl] = l), (t[Ml] = a));
    } catch (n) {
      x(l, l.return, n);
    }
  }
  var ht = !1,
    al = !1,
    Vc = !1,
    A1 = typeof WeakSet == "function" ? WeakSet : Set,
    il = null;
  function Bo(l, t) {
    if (((l = l.containerInfo), (Ci = Cn), (l = Bs(l)), Pi(l))) {
      if ("selectionStart" in l)
        var a = { start: l.selectionStart, end: l.selectionEnd };
      else
        l: {
          a = ((a = l.ownerDocument) && a.defaultView) || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var e = u.anchorOffset,
              n = u.focusNode;
            u = u.focusOffset;
            try {
              (a.nodeType, n.nodeType);
            } catch {
              a = null;
              break l;
            }
            var c = 0,
              i = -1,
              s = -1,
              d = 0,
              b = 0,
              g = l,
              o = null;
            t: for (;;) {
              for (
                var y;
                g !== a || (e !== 0 && g.nodeType !== 3) || (i = c + e),
                  g !== n || (u !== 0 && g.nodeType !== 3) || (s = c + u),
                  g.nodeType === 3 && (c += g.nodeValue.length),
                  (y = g.firstChild) !== null;
              )
                ((o = g), (g = y));
              for (;;) {
                if (g === l) break t;
                if (
                  (o === a && ++d === e && (i = c),
                  o === n && ++b === u && (s = c),
                  (y = g.nextSibling) !== null)
                )
                  break;
                ((g = o), (o = g.parentNode));
              }
              g = y;
            }
            a = i === -1 || s === -1 ? null : { start: i, end: s };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Qi = { focusedElem: l, selectionRange: a }, Cn = !1, il = t;
      il !== null;
    )
      if (
        ((t = il), (l = t.child), (t.subtreeFlags & 1028) !== 0 && l !== null)
      )
        ((l.return = t), (il = l));
      else
        for (; il !== null;) {
          switch (((t = il), (n = t.alternate), (l = t.flags), t.tag)) {
            case 0:
              if (
                (l & 4) !== 0 &&
                ((l = t.updateQueue),
                (l = l !== null ? l.events : null),
                l !== null)
              )
                for (a = 0; a < l.length; a++)
                  ((e = l[a]), (e.ref.impl = e.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && n !== null) {
                ((l = void 0),
                  (a = t),
                  (e = n.memoizedProps),
                  (n = n.memoizedState),
                  (u = a.stateNode));
                try {
                  var A = Sa(a.type, e);
                  ((l = u.getSnapshotBeforeUpdate(A, n)),
                    (u.__reactInternalSnapshotBeforeUpdate = l));
                } catch (p) {
                  x(a, a.return, p);
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (
                  ((l = t.stateNode.containerInfo), (a = l.nodeType), a === 9)
                )
                  Xi(l);
                else if (a === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Xi(l);
                      break;
                    default:
                      l.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((l & 1024) !== 0) throw Error(z(163));
          }
          if (((l = t.sibling), l !== null)) {
            ((l.return = t.return), (il = l));
            break;
          }
          il = t.return;
        }
  }
  function Km(l, t, a) {
    var u = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (dt(l, a), u & 4 && be(5, a));
        break;
      case 1:
        if ((dt(l, a), u & 4))
          if (((l = a.stateNode), t === null))
            try {
              l.componentDidMount();
            } catch (c) {
              x(a, a.return, c);
            }
          else {
            var e = Sa(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              l.componentDidUpdate(e, t, l.__reactInternalSnapshotBeforeUpdate);
            } catch (c) {
              x(a, a.return, c);
            }
          }
        (u & 64 && Vm(a), u & 512 && ju(a, a.return));
        break;
      case 3:
        if ((dt(l, a), u & 64 && ((l = a.updateQueue), l !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Ws(l, t);
          } catch (c) {
            x(a, a.return, c);
          }
        }
        break;
      case 27:
        t === null && u & 4 && jm(a);
      case 26:
      case 5:
        (dt(l, a), t === null && u & 4 && Lm(a), u & 512 && ju(a, a.return));
        break;
      case 12:
        dt(l, a);
        break;
      case 31:
        (dt(l, a), u & 4 && wm(l, a));
        break;
      case 13:
        (dt(l, a),
          u & 4 && Wm(l, a),
          u & 64 &&
            ((l = a.memoizedState),
            l !== null &&
              ((l = l.dehydrated),
              l !== null && ((a = Vo.bind(null, a)), uh(l, a)))));
        break;
      case 22:
        if (((u = a.memoizedState !== null || ht), !u)) {
          ((t = (t !== null && t.memoizedState !== null) || al), (e = ht));
          var n = al;
          ((ht = u),
            (al = t) && !n ? vt(l, a, (a.subtreeFlags & 8772) !== 0) : dt(l, a),
            (ht = e),
            (al = n));
        }
        break;
      case 30:
        break;
      default:
        dt(l, a);
    }
  }
  function Jm(l) {
    var t = l.alternate;
    (t !== null && ((l.alternate = null), Jm(t)),
      (l.child = null),
      (l.deletions = null),
      (l.sibling = null),
      l.tag === 5 && ((t = l.stateNode), t !== null && wi(t)),
      (l.stateNode = null),
      (l.return = null),
      (l.dependencies = null),
      (l.memoizedProps = null),
      (l.memoizedState = null),
      (l.pendingProps = null),
      (l.stateNode = null),
      (l.updateQueue = null));
  }
  var F = null,
    pl = !1;
  function mt(l, t, a) {
    for (a = a.child; a !== null;) (rm(l, t, a), (a = a.sibling));
  }
  function rm(l, t, a) {
    if (_l && typeof _l.onCommitFiberUnmount == "function")
      try {
        _l.onCommitFiberUnmount(se, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (al || at(a, t),
          mt(l, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        al || at(a, t);
        var u = F,
          e = pl;
        (ta(a.type) && ((F = a.stateNode), (pl = !1)),
          mt(l, t, a),
          wu(a.stateNode),
          (F = u),
          (pl = e));
        break;
      case 5:
        al || at(a, t);
      case 6:
        if (
          ((u = F),
          (e = pl),
          (F = null),
          mt(l, t, a),
          (F = u),
          (pl = e),
          F !== null)
        )
          if (pl)
            try {
              (F.nodeType === 9
                ? F.body
                : F.nodeName === "HTML"
                  ? F.ownerDocument.body
                  : F
              ).removeChild(a.stateNode);
            } catch (n) {
              x(a, t, n);
            }
          else
            try {
              F.removeChild(a.stateNode);
            } catch (n) {
              x(a, t, n);
            }
        break;
      case 18:
        F !== null &&
          (pl
            ? ((l = F),
              G1(
                l.nodeType === 9
                  ? l.body
                  : l.nodeName === "HTML"
                    ? l.ownerDocument.body
                    : l,
                a.stateNode,
              ),
              su(l))
            : G1(F, a.stateNode));
        break;
      case 4:
        ((u = F),
          (e = pl),
          (F = a.stateNode.containerInfo),
          (pl = !0),
          mt(l, t, a),
          (F = u),
          (pl = e));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (It(2, a, t), al || It(4, a, t), mt(l, t, a));
        break;
      case 1:
        (al ||
          (at(a, t),
          (u = a.stateNode),
          typeof u.componentWillUnmount == "function" && xm(a, t, u)),
          mt(l, t, a));
        break;
      case 21:
        mt(l, t, a);
        break;
      case 22:
        ((al = (u = al) || a.memoizedState !== null), mt(l, t, a), (al = u));
        break;
      default:
        mt(l, t, a);
    }
  }
  function wm(l, t) {
    if (
      t.memoizedState === null &&
      ((l = t.alternate), l !== null && ((l = l.memoizedState), l !== null))
    ) {
      l = l.dehydrated;
      try {
        su(l);
      } catch (a) {
        x(t, t.return, a);
      }
    }
  }
  function Wm(l, t) {
    if (
      t.memoizedState === null &&
      ((l = t.alternate),
      l !== null &&
        ((l = l.memoizedState), l !== null && ((l = l.dehydrated), l !== null)))
    )
      try {
        su(l);
      } catch (a) {
        x(t, t.return, a);
      }
  }
  function _o(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return (t === null && (t = l.stateNode = new A1()), t);
      case 22:
        return (
          (l = l.stateNode),
          (t = l._retryCache),
          t === null && (t = l._retryCache = new A1()),
          t
        );
      default:
        throw Error(z(435, l.tag));
    }
  }
  function Ze(l, t) {
    var a = _o(l);
    t.forEach(function (u) {
      if (!a.has(u)) {
        a.add(u);
        var e = xo.bind(null, l, u);
        u.then(e, e);
      }
    });
  }
  function Sl(l, t) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var e = a[u],
          n = l,
          c = t,
          i = c;
        l: for (; i !== null;) {
          switch (i.tag) {
            case 27:
              if (ta(i.type)) {
                ((F = i.stateNode), (pl = !1));
                break l;
              }
              break;
            case 5:
              ((F = i.stateNode), (pl = !1));
              break l;
            case 3:
            case 4:
              ((F = i.stateNode.containerInfo), (pl = !0));
              break l;
          }
          i = i.return;
        }
        if (F === null) throw Error(z(160));
        (rm(n, c, e),
          (F = null),
          (pl = !1),
          (n = e.alternate),
          n !== null && (n.return = null),
          (e.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (km(t, l), (t = t.sibling));
  }
  var Fl = null;
  function km(l, t) {
    var a = l.alternate,
      u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Sl(t, l),
          zl(l),
          u & 4 && (It(3, l, l.return), be(3, l), It(5, l, l.return)));
        break;
      case 1:
        (Sl(t, l),
          zl(l),
          u & 512 && (al || a === null || at(a, a.return)),
          u & 64 &&
            ht &&
            ((l = l.updateQueue),
            l !== null &&
              ((u = l.callbacks),
              u !== null &&
                ((a = l.shared.hiddenCallbacks),
                (l.shared.hiddenCallbacks = a === null ? u : a.concat(u))))));
        break;
      case 26:
        var e = Fl;
        if (
          (Sl(t, l),
          zl(l),
          u & 512 && (al || a === null || at(a, a.return)),
          u & 4)
        ) {
          var n = a !== null ? a.memoizedState : null;
          if (((u = l.memoizedState), a === null))
            if (u === null)
              if (l.stateNode === null) {
                l: {
                  ((u = l.type),
                    (a = l.memoizedProps),
                    (e = e.ownerDocument || e));
                  t: switch (u) {
                    case "title":
                      ((n = e.getElementsByTagName("title")[0]),
                        (!n ||
                          n[ve] ||
                          n[dl] ||
                          n.namespaceURI === "http://www.w3.org/2000/svg" ||
                          n.hasAttribute("itemprop")) &&
                          ((n = e.createElement(u)),
                          e.head.insertBefore(
                            n,
                            e.querySelector("head > title"),
                          )),
                        hl(n, u, a),
                        (n[dl] = l),
                        fl(n),
                        (u = n));
                      break l;
                    case "link":
                      var c = K1("link", "href", e).get(u + (a.href || ""));
                      if (c) {
                        for (var i = 0; i < c.length; i++)
                          if (
                            ((n = c[i]),
                            n.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              n.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              n.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              n.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            c.splice(i, 1);
                            break t;
                          }
                      }
                      ((n = e.createElement(u)),
                        hl(n, u, a),
                        e.head.appendChild(n));
                      break;
                    case "meta":
                      if (
                        (c = K1("meta", "content", e).get(
                          u + (a.content || ""),
                        ))
                      ) {
                        for (i = 0; i < c.length; i++)
                          if (
                            ((n = c[i]),
                            n.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              n.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              n.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              n.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              n.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            c.splice(i, 1);
                            break t;
                          }
                      }
                      ((n = e.createElement(u)),
                        hl(n, u, a),
                        e.head.appendChild(n));
                      break;
                    default:
                      throw Error(z(468, u));
                  }
                  ((n[dl] = l), fl(n), (u = n));
                }
                l.stateNode = u;
              } else J1(e, l.type, l.stateNode);
            else l.stateNode = j1(e, u, l.memoizedProps);
          else
            n !== u
              ? (n === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : n.count--,
                u === null
                  ? J1(e, l.type, l.stateNode)
                  : j1(e, u, l.memoizedProps))
              : u === null &&
                l.stateNode !== null &&
                Gc(l, l.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (Sl(t, l),
          zl(l),
          u & 512 && (al || a === null || at(a, a.return)),
          a !== null && u & 4 && Gc(l, l.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          (Sl(t, l),
          zl(l),
          u & 512 && (al || a === null || at(a, a.return)),
          l.flags & 32)
        ) {
          e = l.stateNode;
          try {
            tu(e, "");
          } catch (A) {
            x(l, l.return, A);
          }
        }
        (u & 4 &&
          l.stateNode != null &&
          ((e = l.memoizedProps), Gc(l, e, a !== null ? a.memoizedProps : e)),
          u & 1024 && (Vc = !0));
        break;
      case 6:
        if ((Sl(t, l), zl(l), u & 4)) {
          if (l.stateNode === null) throw Error(z(162));
          ((u = l.memoizedProps), (a = l.stateNode));
          try {
            a.nodeValue = u;
          } catch (A) {
            x(l, l.return, A);
          }
        }
        break;
      case 3:
        if (
          ((an = null),
          (e = Fl),
          (Fl = Bn(t.containerInfo)),
          Sl(t, l),
          (Fl = e),
          zl(l),
          u & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            su(t.containerInfo);
          } catch (A) {
            x(l, l.return, A);
          }
        Vc && ((Vc = !1), Fm(l));
        break;
      case 4:
        ((u = Fl),
          (Fl = Bn(l.stateNode.containerInfo)),
          Sl(t, l),
          zl(l),
          (Fl = u));
        break;
      case 12:
        (Sl(t, l), zl(l));
        break;
      case 31:
        (Sl(t, l),
          zl(l),
          u & 4 &&
            ((u = l.updateQueue),
            u !== null && ((l.updateQueue = null), Ze(l, u))));
        break;
      case 13:
        (Sl(t, l),
          zl(l),
          l.child.flags & 8192 &&
            (l.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (rn = Bl()),
          u & 4 &&
            ((u = l.updateQueue),
            u !== null && ((l.updateQueue = null), Ze(l, u))));
        break;
      case 22:
        e = l.memoizedState !== null;
        var s = a !== null && a.memoizedState !== null,
          d = ht,
          b = al;
        if (
          ((ht = d || e),
          (al = b || s),
          Sl(t, l),
          (al = b),
          (ht = d),
          zl(l),
          u & 8192)
        )
          l: for (
            t = l.stateNode,
              t._visibility = e ? t._visibility & -2 : t._visibility | 1,
              e && (a === null || s || ht || al || fa(l)),
              a = null,
              t = l;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                s = a = t;
                try {
                  if (((n = s.stateNode), e))
                    ((c = n.style),
                      typeof c.setProperty == "function"
                        ? c.setProperty("display", "none", "important")
                        : (c.display = "none"));
                  else {
                    i = s.stateNode;
                    var g = s.memoizedProps.style,
                      o =
                        g != null && g.hasOwnProperty("display")
                          ? g.display
                          : null;
                    i.style.display =
                      o == null || typeof o == "boolean" ? "" : ("" + o).trim();
                  }
                } catch (A) {
                  x(s, s.return, A);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                s = t;
                try {
                  s.stateNode.nodeValue = e ? "" : s.memoizedProps;
                } catch (A) {
                  x(s, s.return, A);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                s = t;
                try {
                  var y = s.stateNode;
                  e ? Z1(y, !0) : Z1(s.stateNode, !1);
                } catch (A) {
                  x(s, s.return, A);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === l) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === l) break l;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === l) break l;
              (a === t && (a = null), (t = t.return));
            }
            (a === t && (a = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        u & 4 &&
          ((u = l.updateQueue),
          u !== null &&
            ((a = u.retryQueue),
            a !== null && ((u.retryQueue = null), Ze(l, a))));
        break;
      case 19:
        (Sl(t, l),
          zl(l),
          u & 4 &&
            ((u = l.updateQueue),
            u !== null && ((l.updateQueue = null), Ze(l, u))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (Sl(t, l), zl(l));
    }
  }
  function zl(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var a, u = l.return; u !== null;) {
          if (Rm(u)) {
            a = u;
            break;
          }
          u = u.return;
        }
        if (a == null) throw Error(z(160));
        switch (a.tag) {
          case 27:
            var e = a.stateNode,
              n = Zc(l);
            An(l, n, e);
            break;
          case 5:
            var c = a.stateNode;
            a.flags & 32 && (tu(c, ""), (a.flags &= -33));
            var i = Zc(l);
            An(l, i, c);
            break;
          case 3:
          case 4:
            var s = a.stateNode.containerInfo,
              d = Zc(l);
            Oi(l, d, s);
            break;
          default:
            throw Error(z(161));
        }
      } catch (b) {
        x(l, l.return, b);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Fm(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null;) {
        var t = l;
        (Fm(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (l = l.sibling));
      }
  }
  function dt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (Km(l, t.alternate, t), (t = t.sibling));
  }
  function fa(l) {
    for (l = l.child; l !== null;) {
      var t = l;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (It(4, t, t.return), fa(t));
          break;
        case 1:
          at(t, t.return);
          var a = t.stateNode;
          (typeof a.componentWillUnmount == "function" && xm(t, t.return, a),
            fa(t));
          break;
        case 27:
          wu(t.stateNode);
        case 26:
        case 5:
          (at(t, t.return), fa(t));
          break;
        case 22:
          t.memoizedState === null && fa(t);
          break;
        case 30:
          fa(t);
          break;
        default:
          fa(t);
      }
      l = l.sibling;
    }
  }
  function vt(l, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var u = t.alternate,
        e = l,
        n = t,
        c = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (vt(e, n, a), be(4, n));
          break;
        case 1:
          if (
            (vt(e, n, a),
            (u = n),
            (e = u.stateNode),
            typeof e.componentDidMount == "function")
          )
            try {
              e.componentDidMount();
            } catch (d) {
              x(u, u.return, d);
            }
          if (((u = n), (e = u.updateQueue), e !== null)) {
            var i = u.stateNode;
            try {
              var s = e.shared.hiddenCallbacks;
              if (s !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < s.length; e++)
                  ws(s[e], i);
            } catch (d) {
              x(u, u.return, d);
            }
          }
          (a && c & 64 && Vm(n), ju(n, n.return));
          break;
        case 27:
          jm(n);
        case 26:
        case 5:
          (vt(e, n, a), a && u === null && c & 4 && Lm(n), ju(n, n.return));
          break;
        case 12:
          vt(e, n, a);
          break;
        case 31:
          (vt(e, n, a), a && c & 4 && wm(e, n));
          break;
        case 13:
          (vt(e, n, a), a && c & 4 && Wm(e, n));
          break;
        case 22:
          (n.memoizedState === null && vt(e, n, a), ju(n, n.return));
          break;
        case 30:
          break;
        default:
          vt(e, n, a);
      }
      t = t.sibling;
    }
  }
  function Of(l, t) {
    var a = null;
    (l !== null &&
      l.memoizedState !== null &&
      l.memoizedState.cachePool !== null &&
      (a = l.memoizedState.cachePool.pool),
      (l = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (l = t.memoizedState.cachePool.pool),
      l !== a && (l != null && l.refCount++, a != null && he(a)));
  }
  function Df(l, t) {
    ((l = null),
      t.alternate !== null && (l = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== l && (t.refCount++, l != null && he(l)));
  }
  function kl(l, t, a, u) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) ($m(l, t, a, u), (t = t.sibling));
  }
  function $m(l, t, a, u) {
    var e = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (kl(l, t, a, u), e & 2048 && be(9, t));
        break;
      case 1:
        kl(l, t, a, u);
        break;
      case 3:
        (kl(l, t, a, u),
          e & 2048 &&
            ((l = null),
            t.alternate !== null && (l = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== l && (t.refCount++, l != null && he(l))));
        break;
      case 12:
        if (e & 2048) {
          (kl(l, t, a, u), (l = t.stateNode));
          try {
            var n = t.memoizedProps,
              c = n.id,
              i = n.onPostCommit;
            typeof i == "function" &&
              i(
                c,
                t.alternate === null ? "mount" : "update",
                l.passiveEffectDuration,
                -0,
              );
          } catch (s) {
            x(t, t.return, s);
          }
        } else kl(l, t, a, u);
        break;
      case 31:
        kl(l, t, a, u);
        break;
      case 13:
        kl(l, t, a, u);
        break;
      case 23:
        break;
      case 22:
        ((n = t.stateNode),
          (c = t.alternate),
          t.memoizedState !== null
            ? n._visibility & 2
              ? kl(l, t, a, u)
              : Ku(l, t)
            : n._visibility & 2
              ? kl(l, t, a, u)
              : ((n._visibility |= 2),
                qa(l, t, a, u, (t.subtreeFlags & 10256) !== 0 || !1)),
          e & 2048 && Of(c, t));
        break;
      case 24:
        (kl(l, t, a, u), e & 2048 && Df(t.alternate, t));
        break;
      default:
        kl(l, t, a, u);
    }
  }
  function qa(l, t, a, u, e) {
    for (
      e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var n = l,
        c = t,
        i = a,
        s = u,
        d = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          (qa(n, c, i, s, e), be(8, c));
          break;
        case 23:
          break;
        case 22:
          var b = c.stateNode;
          (c.memoizedState !== null
            ? b._visibility & 2
              ? qa(n, c, i, s, e)
              : Ku(n, c)
            : ((b._visibility |= 2), qa(n, c, i, s, e)),
            e && d & 2048 && Of(c.alternate, c));
          break;
        case 24:
          (qa(n, c, i, s, e), e && d & 2048 && Df(c.alternate, c));
          break;
        default:
          qa(n, c, i, s, e);
      }
      t = t.sibling;
    }
  }
  function Ku(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var a = l,
          u = t,
          e = u.flags;
        switch (u.tag) {
          case 22:
            (Ku(a, u), e & 2048 && Of(u.alternate, u));
            break;
          case 24:
            (Ku(a, u), e & 2048 && Df(u.alternate, u));
            break;
          default:
            Ku(a, u);
        }
        t = t.sibling;
      }
  }
  var Qu = 8192;
  function _a(l, t, a) {
    if (l.subtreeFlags & Qu)
      for (l = l.child; l !== null;) (Im(l, t, a), (l = l.sibling));
  }
  function Im(l, t, a) {
    switch (l.tag) {
      case 26:
        (_a(l, t, a),
          l.flags & Qu &&
            l.memoizedState !== null &&
            yh(a, Fl, l.memoizedState, l.memoizedProps));
        break;
      case 5:
        _a(l, t, a);
        break;
      case 3:
      case 4:
        var u = Fl;
        ((Fl = Bn(l.stateNode.containerInfo)), _a(l, t, a), (Fl = u));
        break;
      case 22:
        l.memoizedState === null &&
          ((u = l.alternate),
          u !== null && u.memoizedState !== null
            ? ((u = Qu), (Qu = 16777216), _a(l, t, a), (Qu = u))
            : _a(l, t, a));
        break;
      default:
        _a(l, t, a);
    }
  }
  function Pm(l) {
    var t = l.alternate;
    if (t !== null && ((l = t.child), l !== null)) {
      t.child = null;
      do ((t = l.sibling), (l.sibling = null), (l = t));
      while (l !== null);
    }
  }
  function Du(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var u = t[a];
          ((il = u), td(u, l));
        }
      Pm(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null;) (ld(l), (l = l.sibling));
  }
  function ld(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (Du(l), l.flags & 2048 && It(9, l, l.return));
        break;
      case 3:
        Du(l);
        break;
      case 12:
        Du(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null &&
        t._visibility & 2 &&
        (l.return === null || l.return.tag !== 13)
          ? ((t._visibility &= -3), ln(l))
          : Du(l);
        break;
      default:
        Du(l);
    }
  }
  function ln(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var u = t[a];
          ((il = u), td(u, l));
        }
      Pm(l);
    }
    for (l = l.child; l !== null;) {
      switch (((t = l), t.tag)) {
        case 0:
        case 11:
        case 15:
          (It(8, t, t.return), ln(t));
          break;
        case 22:
          ((a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), ln(t)));
          break;
        default:
          ln(t);
      }
      l = l.sibling;
    }
  }
  function td(l, t) {
    for (; il !== null;) {
      var a = il;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          It(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var u = a.memoizedState.cachePool.pool;
            u != null && u.refCount++;
          }
          break;
        case 24:
          he(a.memoizedState.cache);
      }
      if (((u = a.child), u !== null)) ((u.return = a), (il = u));
      else
        l: for (a = l; il !== null;) {
          u = il;
          var e = u.sibling,
            n = u.return;
          if ((Jm(u), u === a)) {
            il = null;
            break l;
          }
          if (e !== null) {
            ((e.return = n), (il = e));
            break l;
          }
          il = n;
        }
    }
  }
  var qo = {
      getCacheForType: function (l) {
        var t = ol(ul),
          a = t.data.get(l);
        return (a === void 0 && ((a = l()), t.data.set(l, a)), a);
      },
      cacheSignal: function () {
        return ol(ul).controller.signal;
      },
    },
    Co = typeof WeakMap == "function" ? WeakMap : Map,
    G = 0,
    j = null,
    q = null,
    Y = 0,
    V = 0,
    Ol = null,
    Zt = !1,
    hu = !1,
    Uf = !1,
    Et = 0,
    I = 0,
    Pt = 0,
    oa = 0,
    Hf = 0,
    Hl = 0,
    nu = 0,
    Ju = null,
    Tl = null,
    Di = !1,
    rn = 0,
    ad = 0,
    Mn = 1 / 0,
    Nn = null,
    Jt = null,
    nl = 0,
    rt = null,
    cu = null,
    pt = 0,
    Ui = 0,
    Hi = null,
    ud = null,
    ru = 0,
    Bi = null;
  function Cl() {
    return (G & 2) !== 0 && Y !== 0 ? Y & -Y : O.T !== null ? _f() : vs();
  }
  function ed() {
    if (Hl === 0)
      if ((Y & 536870912) === 0 || X) {
        var l = Ue;
        ((Ue <<= 1), (Ue & 3932160) === 0 && (Ue = 262144), (Hl = l));
      } else Hl = 536870912;
    return ((l = Yl.current), l !== null && (l.flags |= 32), Hl);
  }
  function Al(l, t, a) {
    (((l === j && (V === 2 || V === 9)) || l.cancelPendingCommit !== null) &&
      (iu(l, 0), Vt(l, Y, Hl, !1)),
      de(l, a),
      ((G & 2) === 0 || l !== j) &&
        (l === j && ((G & 2) === 0 && (oa |= a), I === 4 && Vt(l, Y, Hl, !1)),
        nt(l)));
  }
  function nd(l, t, a) {
    if ((G & 6) !== 0) throw Error(z(327));
    var u = (!a && (t & 127) === 0 && (t & l.expiredLanes) === 0) || me(l, t),
      e = u ? Xo(l, t) : xc(l, t, !0),
      n = u;
    do {
      if (e === 0) {
        hu && !u && Vt(l, t, 0, !1);
        break;
      } else {
        if (((a = l.current.alternate), n && !Qo(a))) {
          ((e = xc(l, t, !1)), (n = !1));
          continue;
        }
        if (e === 2) {
          if (((n = t), l.errorRecoveryDisabledLanes & n)) var c = 0;
          else
            ((c = l.pendingLanes & -536870913),
              (c = c !== 0 ? c : c & 536870912 ? 536870912 : 0));
          if (c !== 0) {
            t = c;
            l: {
              var i = l;
              e = Ju;
              var s = i.current.memoizedState.isDehydrated;
              if ((s && (iu(i, c).flags |= 256), (c = xc(i, c, !1)), c !== 2)) {
                if (Uf && !s) {
                  ((i.errorRecoveryDisabledLanes |= n), (oa |= n), (e = 4));
                  break l;
                }
                ((n = Tl),
                  (Tl = e),
                  n !== null &&
                    (Tl === null ? (Tl = n) : Tl.push.apply(Tl, n)));
              }
              e = c;
            }
            if (((n = !1), e !== 2)) continue;
          }
        }
        if (e === 1) {
          (iu(l, 0), Vt(l, t, 0, !0));
          break;
        }
        l: {
          switch (((u = l), (n = e), n)) {
            case 0:
            case 1:
              throw Error(z(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Vt(u, t, Hl, !Zt);
              break l;
            case 2:
              Tl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(z(329));
          }
          if ((t & 62914560) === t && ((e = rn + 300 - Bl()), 10 < e)) {
            if ((Vt(u, t, Hl, !Zt), Yn(u, 0, !0) !== 0)) break l;
            ((pt = t),
              (u.timeoutHandle = Ed(
                M1.bind(
                  null,
                  u,
                  a,
                  Tl,
                  Nn,
                  Di,
                  t,
                  Hl,
                  oa,
                  nu,
                  Zt,
                  n,
                  "Throttled",
                  -0,
                  0,
                ),
                e,
              )));
            break l;
          }
          M1(u, a, Tl, Nn, Di, t, Hl, oa, nu, Zt, n, null, -0, 0);
        }
      }
      break;
    } while (!0);
    nt(l);
  }
  function M1(l, t, a, u, e, n, c, i, s, d, b, g, o, y) {
    if (
      ((l.timeoutHandle = -1),
      (g = t.subtreeFlags),
      g & 8192 || (g & 16785408) === 16785408)
    ) {
      ((g = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: bt,
      }),
        Im(t, n, g));
      var A =
        (n & 62914560) === n ? rn - Bl() : (n & 4194048) === n ? ad - Bl() : 0;
      if (((A = bh(g, A)), A !== null)) {
        ((pt = n),
          (l.cancelPendingCommit = A(
            E1.bind(null, l, t, n, a, u, e, c, i, s, b, g, null, o, y),
          )),
          Vt(l, n, c, !d));
        return;
      }
    }
    E1(l, t, n, a, u, e, c, i, s);
  }
  function Qo(l) {
    for (var t = l; ;) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var u = 0; u < a.length; u++) {
          var e = a[u],
            n = e.getSnapshot;
          e = e.value;
          try {
            if (!Ql(n(), e)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        ((a.return = t), (t = a));
      else {
        if (t === l) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Vt(l, t, a, u) {
    ((t &= ~Hf),
      (t &= ~oa),
      (l.suspendedLanes |= t),
      (l.pingedLanes &= ~t),
      u && (l.warmLanes |= t),
      (u = l.expirationTimes));
    for (var e = t; 0 < e;) {
      var n = 31 - ql(e),
        c = 1 << n;
      ((u[n] = -1), (e &= ~c));
    }
    a !== 0 && ss(l, a, t);
  }
  function wn() {
    return (G & 6) === 0 ? (ge(0, !1), !1) : !0;
  }
  function Bf() {
    if (q !== null) {
      if (V === 0) var l = q.return;
      else ((l = q), (gt = Ma = null), yf(l), (Fa = null), (le = 0), (l = q));
      for (; l !== null;) (Zm(l.alternate, l), (l = l.return));
      q = null;
    }
  }
  function iu(l, t) {
    var a = l.timeoutHandle;
    (a !== -1 && ((l.timeoutHandle = -1), Io(a)),
      (a = l.cancelPendingCommit),
      a !== null && ((l.cancelPendingCommit = null), a()),
      (pt = 0),
      Bf(),
      (j = l),
      (q = a = St(l.current, null)),
      (Y = t),
      (V = 0),
      (Ol = null),
      (Zt = !1),
      (hu = me(l, t)),
      (Uf = !1),
      (nu = Hl = Hf = oa = Pt = I = 0),
      (Tl = Ju = null),
      (Di = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u;) {
        var e = 31 - ql(u),
          n = 1 << e;
        ((t |= l[e]), (u &= ~n));
      }
    return ((Et = t), Vn(), a);
  }
  function cd(l, t) {
    ((U = null),
      (O.H = ae),
      t === ou || t === Ln
        ? ((t = t1()), (V = 3))
        : t === ff
          ? ((t = t1()), (V = 4))
          : (V =
              t === Nf
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (Ol = t),
      q === null && ((I = 1), pn(l, jl(t, l.current))));
  }
  function id() {
    var l = Yl.current;
    return l === null
      ? !0
      : (Y & 4194048) === Y
        ? Jl === null
        : (Y & 62914560) === Y || (Y & 536870912) !== 0
          ? l === Jl
          : !1;
  }
  function fd() {
    var l = O.H;
    return ((O.H = ae), l === null ? ae : l);
  }
  function sd() {
    var l = O.A;
    return ((O.A = qo), l);
  }
  function En() {
    ((I = 4),
      Zt || ((Y & 4194048) !== Y && Yl.current !== null) || (hu = !0),
      ((Pt & 134217727) === 0 && (oa & 134217727) === 0) ||
        j === null ||
        Vt(j, Y, Hl, !1));
  }
  function xc(l, t, a) {
    var u = G;
    G |= 2;
    var e = fd(),
      n = sd();
    ((j !== l || Y !== t) && ((Nn = null), iu(l, t)), (t = !1));
    var c = I;
    l: do
      try {
        if (V !== 0 && q !== null) {
          var i = q,
            s = Ol;
          switch (V) {
            case 8:
              (Bf(), (c = 6));
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Yl.current === null && (t = !0);
              var d = V;
              if (((V = 0), (Ol = null), Ja(l, i, s, d), a && hu)) {
                c = 0;
                break l;
              }
              break;
            default:
              ((d = V), (V = 0), (Ol = null), Ja(l, i, s, d));
          }
        }
        (Yo(), (c = I));
        break;
      } catch (b) {
        cd(l, b);
      }
    while (!0);
    return (
      t && l.shellSuspendCounter++,
      (gt = Ma = null),
      (G = u),
      (O.H = e),
      (O.A = n),
      q === null && ((j = null), (Y = 0), Vn()),
      c
    );
  }
  function Yo() {
    for (; q !== null;) md(q);
  }
  function Xo(l, t) {
    var a = G;
    G |= 2;
    var u = fd(),
      e = sd();
    j !== l || Y !== t
      ? ((Nn = null), (Mn = Bl() + 500), iu(l, t))
      : (hu = me(l, t));
    l: do
      try {
        if (V !== 0 && q !== null) {
          t = q;
          var n = Ol;
          t: switch (V) {
            case 1:
              ((V = 0), (Ol = null), Ja(l, t, n, 1));
              break;
            case 2:
            case 9:
              if (l1(n)) {
                ((V = 0), (Ol = null), N1(t));
                break;
              }
              ((t = function () {
                ((V !== 2 && V !== 9) || j !== l || (V = 7), nt(l));
              }),
                n.then(t, t));
              break l;
            case 3:
              V = 7;
              break l;
            case 4:
              V = 5;
              break l;
            case 7:
              l1(n)
                ? ((V = 0), (Ol = null), N1(t))
                : ((V = 0), (Ol = null), Ja(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (q.tag) {
                case 26:
                  c = q.memoizedState;
                case 5:
                case 27:
                  var i = q;
                  if (c ? Bd(c) : i.stateNode.complete) {
                    ((V = 0), (Ol = null));
                    var s = i.sibling;
                    if (s !== null) q = s;
                    else {
                      var d = i.return;
                      d !== null ? ((q = d), Wn(d)) : (q = null);
                    }
                    break t;
                  }
              }
              ((V = 0), (Ol = null), Ja(l, t, n, 5));
              break;
            case 6:
              ((V = 0), (Ol = null), Ja(l, t, n, 6));
              break;
            case 8:
              (Bf(), (I = 6));
              break l;
            default:
              throw Error(z(462));
          }
        }
        Go();
        break;
      } catch (b) {
        cd(l, b);
      }
    while (!0);
    return (
      (gt = Ma = null),
      (O.H = u),
      (O.A = e),
      (G = a),
      q !== null ? 0 : ((j = null), (Y = 0), Vn(), I)
    );
  }
  function Go() {
    for (; q !== null && !nv();) md(q);
  }
  function md(l) {
    var t = Gm(l.alternate, l, Et);
    ((l.memoizedProps = l.pendingProps), t === null ? Wn(l) : (q = t));
  }
  function N1(l) {
    var t = l,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = g1(a, t, t.pendingProps, t.type, void 0, Y);
        break;
      case 11:
        t = g1(a, t, t.pendingProps, t.type.render, t.ref, Y);
        break;
      case 5:
        yf(t);
      default:
        (Zm(a, t), (t = q = Zs(t, Et)), (t = Gm(a, t, Et)));
    }
    ((l.memoizedProps = l.pendingProps), t === null ? Wn(l) : (q = t));
  }
  function Ja(l, t, a, u) {
    ((gt = Ma = null), yf(t), (Fa = null), (le = 0));
    var e = t.return;
    try {
      if (Eo(l, e, t, a, Y)) {
        ((I = 1), pn(l, jl(a, l.current)), (q = null));
        return;
      }
    } catch (n) {
      if (e !== null) throw ((q = e), n);
      ((I = 1), pn(l, jl(a, l.current)), (q = null));
      return;
    }
    t.flags & 32768
      ? (X || u === 1
          ? (l = !0)
          : hu || (Y & 536870912) !== 0
            ? (l = !1)
            : ((Zt = l = !0),
              (u === 2 || u === 9 || u === 3 || u === 6) &&
                ((u = Yl.current),
                u !== null && u.tag === 13 && (u.flags |= 16384))),
        dd(t, l))
      : Wn(t);
  }
  function Wn(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        dd(t, Zt);
        return;
      }
      l = t.return;
      var a = Uo(t.alternate, t, Et);
      if (a !== null) {
        q = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        q = t;
        return;
      }
      q = t = l;
    } while (t !== null);
    I === 0 && (I = 5);
  }
  function dd(l, t) {
    do {
      var a = Ho(l.alternate, l);
      if (a !== null) {
        ((a.flags &= 32767), (q = a));
        return;
      }
      if (
        ((a = l.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((l = l.sibling), l !== null))
      ) {
        q = l;
        return;
      }
      q = l = a;
    } while (l !== null);
    ((I = 6), (q = null));
  }
  function E1(l, t, a, u, e, n, c, i, s) {
    l.cancelPendingCommit = null;
    do kn();
    while (nl !== 0);
    if ((G & 6) !== 0) throw Error(z(327));
    if (t !== null) {
      if (t === l.current) throw Error(z(177));
      if (
        ((n = t.lanes | t.childLanes),
        (n |= lf),
        yv(l, a, n, c, i, s),
        l === j && ((q = j = null), (Y = 0)),
        (cu = t),
        (rt = l),
        (pt = a),
        (Ui = n),
        (Hi = e),
        (ud = u),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((l.callbackNode = null),
            (l.callbackPriority = 0),
            Lo(sn, function () {
              return (bd(), null);
            }))
          : ((l.callbackNode = null), (l.callbackPriority = 0)),
        (u = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || u)
      ) {
        ((u = O.T), (O.T = null), (e = Z.p), (Z.p = 2), (c = G), (G |= 4));
        try {
          Bo(l, t, a);
        } finally {
          ((G = c), (Z.p = e), (O.T = u));
        }
      }
      ((nl = 1), vd(), od(), hd());
    }
  }
  function vd() {
    if (nl === 1) {
      nl = 0;
      var l = rt,
        t = cu,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = O.T), (O.T = null));
        var u = Z.p;
        Z.p = 2;
        var e = G;
        G |= 4;
        try {
          km(t, l);
          var n = Qi,
            c = Bs(l.containerInfo),
            i = n.focusedElem,
            s = n.selectionRange;
          if (
            c !== i &&
            i &&
            i.ownerDocument &&
            Hs(i.ownerDocument.documentElement, i)
          ) {
            if (s !== null && Pi(i)) {
              var d = s.start,
                b = s.end;
              if ((b === void 0 && (b = d), "selectionStart" in i))
                ((i.selectionStart = d),
                  (i.selectionEnd = Math.min(b, i.value.length)));
              else {
                var g = i.ownerDocument || document,
                  o = (g && g.defaultView) || window;
                if (o.getSelection) {
                  var y = o.getSelection(),
                    A = i.textContent.length,
                    p = Math.min(s.start, A),
                    B = s.end === void 0 ? p : Math.min(s.end, A);
                  !y.extend && p > B && ((c = B), (B = p), (p = c));
                  var v = w0(i, p),
                    m = w0(i, B);
                  if (
                    v &&
                    m &&
                    (y.rangeCount !== 1 ||
                      y.anchorNode !== v.node ||
                      y.anchorOffset !== v.offset ||
                      y.focusNode !== m.node ||
                      y.focusOffset !== m.offset)
                  ) {
                    var h = g.createRange();
                    (h.setStart(v.node, v.offset),
                      y.removeAllRanges(),
                      p > B
                        ? (y.addRange(h), y.extend(m.node, m.offset))
                        : (h.setEnd(m.node, m.offset), y.addRange(h)));
                  }
                }
              }
            }
            for (g = [], y = i; (y = y.parentNode);)
              y.nodeType === 1 &&
                g.push({ element: y, left: y.scrollLeft, top: y.scrollTop });
            for (
              typeof i.focus == "function" && i.focus(), i = 0;
              i < g.length;
              i++
            ) {
              var S = g[i];
              ((S.element.scrollLeft = S.left), (S.element.scrollTop = S.top));
            }
          }
          ((Cn = !!Ci), (Qi = Ci = null));
        } finally {
          ((G = e), (Z.p = u), (O.T = a));
        }
      }
      ((l.current = t), (nl = 2));
    }
  }
  function od() {
    if (nl === 2) {
      nl = 0;
      var l = rt,
        t = cu,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ((a = O.T), (O.T = null));
        var u = Z.p;
        Z.p = 2;
        var e = G;
        G |= 4;
        try {
          Km(l, t.alternate, t);
        } finally {
          ((G = e), (Z.p = u), (O.T = a));
        }
      }
      nl = 3;
    }
  }
  function hd() {
    if (nl === 4 || nl === 3) {
      ((nl = 0), cv());
      var l = rt,
        t = cu,
        a = pt,
        u = ud;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (nl = 5)
        : ((nl = 0), (cu = rt = null), yd(l, l.pendingLanes));
      var e = l.pendingLanes;
      if (
        (e === 0 && (Jt = null),
        ri(a),
        (t = t.stateNode),
        _l && typeof _l.onCommitFiberRoot == "function")
      )
        try {
          _l.onCommitFiberRoot(se, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (u !== null) {
        ((t = O.T), (e = Z.p), (Z.p = 2), (O.T = null));
        try {
          for (var n = l.onRecoverableError, c = 0; c < u.length; c++) {
            var i = u[c];
            n(i.value, { componentStack: i.stack });
          }
        } finally {
          ((O.T = t), (Z.p = e));
        }
      }
      ((pt & 3) !== 0 && kn(),
        nt(l),
        (e = l.pendingLanes),
        (a & 261930) !== 0 && (e & 42) !== 0
          ? l === Bi
            ? ru++
            : ((ru = 0), (Bi = l))
          : (ru = 0),
        ge(0, !1));
    }
  }
  function yd(l, t) {
    (l.pooledCacheLanes &= t) === 0 &&
      ((t = l.pooledCache), t != null && ((l.pooledCache = null), he(t)));
  }
  function kn() {
    return (vd(), od(), hd(), bd());
  }
  function bd() {
    if (nl !== 5) return !1;
    var l = rt,
      t = Ui;
    Ui = 0;
    var a = ri(pt),
      u = O.T,
      e = Z.p;
    try {
      ((Z.p = 32 > a ? 32 : a), (O.T = null), (a = Hi), (Hi = null));
      var n = rt,
        c = pt;
      if (((nl = 0), (cu = rt = null), (pt = 0), (G & 6) !== 0))
        throw Error(z(331));
      var i = G;
      if (
        ((G |= 4),
        ld(n.current),
        $m(n, n.current, c, a),
        (G = i),
        ge(0, !1),
        _l && typeof _l.onPostCommitFiberRoot == "function")
      )
        try {
          _l.onPostCommitFiberRoot(se, n);
        } catch {}
      return !0;
    } finally {
      ((Z.p = e), (O.T = u), yd(l, t));
    }
  }
  function O1(l, t, a) {
    ((t = jl(a, t)),
      (t = Mi(l.stateNode, t, 2)),
      (l = Kt(l, t, 2)),
      l !== null && (de(l, 2), nt(l)));
  }
  function x(l, t, a) {
    if (l.tag === 3) O1(l, l, a);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          O1(t, l, a);
          break;
        } else if (t.tag === 1) {
          var u = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof u.componentDidCatch == "function" &&
              (Jt === null || !Jt.has(u)))
          ) {
            ((l = jl(a, l)),
              (a = _m(2)),
              (u = Kt(t, a, 2)),
              u !== null && (qm(a, u, t, l), de(u, 2), nt(u)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Lc(l, t, a) {
    var u = l.pingCache;
    if (u === null) {
      u = l.pingCache = new Co();
      var e = new Set();
      u.set(t, e);
    } else ((e = u.get(t)), e === void 0 && ((e = new Set()), u.set(t, e)));
    e.has(a) ||
      ((Uf = !0), e.add(a), (l = Zo.bind(null, l, t, a)), t.then(l, l));
  }
  function Zo(l, t, a) {
    var u = l.pingCache;
    (u !== null && u.delete(t),
      (l.pingedLanes |= l.suspendedLanes & a),
      (l.warmLanes &= ~a),
      j === l &&
        (Y & a) === a &&
        (I === 4 || (I === 3 && (Y & 62914560) === Y && 300 > Bl() - rn)
          ? (G & 2) === 0 && iu(l, 0)
          : (Hf |= a),
        nu === Y && (nu = 0)),
      nt(l));
  }
  function gd(l, t) {
    (t === 0 && (t = fs()), (l = Aa(l, t)), l !== null && (de(l, t), nt(l)));
  }
  function Vo(l) {
    var t = l.memoizedState,
      a = 0;
    (t !== null && (a = t.retryLane), gd(l, a));
  }
  function xo(l, t) {
    var a = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var u = l.stateNode,
          e = l.memoizedState;
        e !== null && (a = e.retryLane);
        break;
      case 19:
        u = l.stateNode;
        break;
      case 22:
        u = l.stateNode._retryCache;
        break;
      default:
        throw Error(z(314));
    }
    (u !== null && u.delete(t), gd(l, a));
  }
  function Lo(l, t) {
    return Ki(l, t);
  }
  var On = null,
    Ca = null,
    _i = !1,
    Dn = !1,
    Rc = !1,
    xt = 0;
  function nt(l) {
    (l !== Ca &&
      l.next === null &&
      (Ca === null ? (On = Ca = l) : (Ca = Ca.next = l)),
      (Dn = !0),
      _i || ((_i = !0), jo()));
  }
  function ge(l, t) {
    if (!Rc && Dn) {
      Rc = !0;
      do
        for (var a = !1, u = On; u !== null;) {
          if (!t)
            if (l !== 0) {
              var e = u.pendingLanes;
              if (e === 0) var n = 0;
              else {
                var c = u.suspendedLanes,
                  i = u.pingedLanes;
                ((n = (1 << (31 - ql(42 | l) + 1)) - 1),
                  (n &= e & ~(c & ~i)),
                  (n = n & 201326741 ? (n & 201326741) | 1 : n ? n | 2 : 0));
              }
              n !== 0 && ((a = !0), D1(u, n));
            } else
              ((n = Y),
                (n = Yn(
                  u,
                  u === j ? n : 0,
                  u.cancelPendingCommit !== null || u.timeoutHandle !== -1,
                )),
                (n & 3) === 0 || me(u, n) || ((a = !0), D1(u, n)));
          u = u.next;
        }
      while (a);
      Rc = !1;
    }
  }
  function Ro() {
    Sd();
  }
  function Sd() {
    Dn = _i = !1;
    var l = 0;
    xt !== 0 && $o() && (l = xt);
    for (var t = Bl(), a = null, u = On; u !== null;) {
      var e = u.next,
        n = zd(u, t);
      (n === 0
        ? ((u.next = null),
          a === null ? (On = e) : (a.next = e),
          e === null && (Ca = a))
        : ((a = u), (l !== 0 || (n & 3) !== 0) && (Dn = !0)),
        (u = e));
    }
    ((nl !== 0 && nl !== 5) || ge(l, !1), xt !== 0 && (xt = 0));
  }
  function zd(l, t) {
    for (
      var a = l.suspendedLanes,
        u = l.pingedLanes,
        e = l.expirationTimes,
        n = l.pendingLanes & -62914561;
      0 < n;
    ) {
      var c = 31 - ql(n),
        i = 1 << c,
        s = e[c];
      (s === -1
        ? ((i & a) === 0 || (i & u) !== 0) && (e[c] = hv(i, t))
        : s <= t && (l.expiredLanes |= i),
        (n &= ~i));
    }
    if (
      ((t = j),
      (a = Y),
      (a = Yn(
        l,
        l === t ? a : 0,
        l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
      )),
      (u = l.callbackNode),
      a === 0 ||
        (l === t && (V === 2 || V === 9)) ||
        l.cancelPendingCommit !== null)
    )
      return (
        u !== null && u !== null && gc(u),
        (l.callbackNode = null),
        (l.callbackPriority = 0)
      );
    if ((a & 3) === 0 || me(l, a)) {
      if (((t = a & -a), t === l.callbackPriority)) return t;
      switch ((u !== null && gc(u), ri(a))) {
        case 2:
        case 8:
          a = cs;
          break;
        case 32:
          a = sn;
          break;
        case 268435456:
          a = is;
          break;
        default:
          a = sn;
      }
      return (
        (u = pd.bind(null, l)),
        (a = Ki(a, u)),
        (l.callbackPriority = t),
        (l.callbackNode = a),
        t
      );
    }
    return (
      u !== null && u !== null && gc(u),
      (l.callbackPriority = 2),
      (l.callbackNode = null),
      2
    );
  }
  function pd(l, t) {
    if (nl !== 0 && nl !== 5)
      return ((l.callbackNode = null), (l.callbackPriority = 0), null);
    var a = l.callbackNode;
    if (kn() && l.callbackNode !== a) return null;
    var u = Y;
    return (
      (u = Yn(
        l,
        l === j ? u : 0,
        l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
      )),
      u === 0
        ? null
        : (nd(l, u, t),
          zd(l, Bl()),
          l.callbackNode != null && l.callbackNode === a
            ? pd.bind(null, l)
            : null)
    );
  }
  function D1(l, t) {
    if (kn()) return null;
    nd(l, t, !0);
  }
  function jo() {
    Po(function () {
      (G & 6) !== 0 ? Ki(ns, Ro) : Sd();
    });
  }
  function _f() {
    if (xt === 0) {
      var l = au;
      (l === 0 && ((l = De), (De <<= 1), (De & 261888) === 0 && (De = 256)),
        (xt = l));
    }
    return xt;
  }
  function U1(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean"
      ? null
      : typeof l == "function"
        ? l
        : Je("" + l);
  }
  function H1(l, t) {
    var a = t.ownerDocument.createElement("input");
    return (
      (a.name = t.name),
      (a.value = t.value),
      l.id && a.setAttribute("form", l.id),
      t.parentNode.insertBefore(a, t),
      (l = new FormData(l)),
      a.parentNode.removeChild(a),
      l
    );
  }
  function Ko(l, t, a, u, e) {
    if (t === "submit" && a && a.stateNode === e) {
      var n = U1((e[Ml] || null).action),
        c = u.submitter;
      c &&
        ((t = (t = c[Ml] || null)
          ? U1(t.formAction)
          : c.getAttribute("formAction")),
        t !== null && ((n = t), (c = null)));
      var i = new Xn("action", "action", null, u, e);
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (u.defaultPrevented) {
                if (xt !== 0) {
                  var s = c ? H1(e, c) : new FormData(e);
                  Ti(
                    a,
                    { pending: !0, data: s, method: e.method, action: n },
                    null,
                    s,
                  );
                }
              } else
                typeof n == "function" &&
                  (i.preventDefault(),
                  (s = c ? H1(e, c) : new FormData(e)),
                  Ti(
                    a,
                    { pending: !0, data: s, method: e.method, action: n },
                    n,
                    s,
                  ));
            },
            currentTarget: e,
          },
        ],
      });
    }
  }
  for (Ve = 0; Ve < si.length; Ve++)
    ((xe = si[Ve]),
      (B1 = xe.toLowerCase()),
      (_1 = xe[0].toUpperCase() + xe.slice(1)),
      $l(B1, "on" + _1));
  var xe, B1, _1, Ve;
  $l(qs, "onAnimationEnd");
  $l(Cs, "onAnimationIteration");
  $l(Qs, "onAnimationStart");
  $l("dblclick", "onDoubleClick");
  $l("focusin", "onFocus");
  $l("focusout", "onBlur");
  $l(io, "onTransitionRun");
  $l(fo, "onTransitionStart");
  $l(so, "onTransitionCancel");
  $l(Ys, "onTransitionEnd");
  lu("onMouseEnter", ["mouseout", "mouseover"]);
  lu("onMouseLeave", ["mouseout", "mouseover"]);
  lu("onPointerEnter", ["pointerout", "pointerover"]);
  lu("onPointerLeave", ["pointerout", "pointerover"]);
  za(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(
      " ",
    ),
  );
  za(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " ",
    ),
  );
  za("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  za(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" "),
  );
  za(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" "),
  );
  za(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
  );
  var ue =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Jo = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(ue),
    );
  function Td(l, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < l.length; a++) {
      var u = l[a],
        e = u.event;
      u = u.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var c = u.length - 1; 0 <= c; c--) {
            var i = u[c],
              s = i.instance,
              d = i.currentTarget;
            if (((i = i.listener), s !== n && e.isPropagationStopped()))
              break l;
            ((n = i), (e.currentTarget = d));
            try {
              n(e);
            } catch (b) {
              dn(b);
            }
            ((e.currentTarget = null), (n = s));
          }
        else
          for (c = 0; c < u.length; c++) {
            if (
              ((i = u[c]),
              (s = i.instance),
              (d = i.currentTarget),
              (i = i.listener),
              s !== n && e.isPropagationStopped())
            )
              break l;
            ((n = i), (e.currentTarget = d));
            try {
              n(e);
            } catch (b) {
              dn(b);
            }
            ((e.currentTarget = null), (n = s));
          }
      }
    }
  }
  function _(l, t) {
    var a = t[ti];
    a === void 0 && (a = t[ti] = new Set());
    var u = l + "__bubble";
    a.has(u) || (Ad(t, l, 2, !1), a.add(u));
  }
  function jc(l, t, a) {
    var u = 0;
    (t && (u |= 4), Ad(a, l, u, t));
  }
  var Le = "_reactListening" + Math.random().toString(36).slice(2);
  function qf(l) {
    if (!l[Le]) {
      ((l[Le] = !0),
        os.forEach(function (a) {
          a !== "selectionchange" && (Jo.has(a) || jc(a, !1, l), jc(a, !0, l));
        }));
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Le] || ((t[Le] = !0), jc("selectionchange", !1, t));
    }
  }
  function Ad(l, t, a, u) {
    switch (Yd(t)) {
      case 2:
        var e = zh;
        break;
      case 8:
        e = ph;
        break;
      default:
        e = Xf;
    }
    ((a = e.bind(null, t, a, l)),
      (e = void 0),
      !ci ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (e = !0),
      u
        ? e !== void 0
          ? l.addEventListener(t, a, { capture: !0, passive: e })
          : l.addEventListener(t, a, !0)
        : e !== void 0
          ? l.addEventListener(t, a, { passive: e })
          : l.addEventListener(t, a, !1));
  }
  function Kc(l, t, a, u, e) {
    var n = u;
    if ((t & 1) === 0 && (t & 2) === 0 && u !== null)
      l: for (;;) {
        if (u === null) return;
        var c = u.tag;
        if (c === 3 || c === 4) {
          var i = u.stateNode.containerInfo;
          if (i === e) break;
          if (c === 4)
            for (c = u.return; c !== null;) {
              var s = c.tag;
              if ((s === 3 || s === 4) && c.stateNode.containerInfo === e)
                return;
              c = c.return;
            }
          for (; i !== null;) {
            if (((c = Xa(i)), c === null)) return;
            if (((s = c.tag), s === 5 || s === 6 || s === 26 || s === 27)) {
              u = n = c;
              continue l;
            }
            i = i.parentNode;
          }
        }
        u = u.return;
      }
    Ts(function () {
      var d = n,
        b = ki(a),
        g = [];
      l: {
        var o = Xs.get(l);
        if (o !== void 0) {
          var y = Xn,
            A = l;
          switch (l) {
            case "keypress":
              if (we(a) === 0) break l;
            case "keydown":
            case "keyup":
              y = Vv;
              break;
            case "focusin":
              ((A = "focus"), (y = Ac));
              break;
            case "focusout":
              ((A = "blur"), (y = Ac));
              break;
            case "beforeblur":
            case "afterblur":
              y = Ac;
              break;
            case "click":
              if (a.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              y = Z0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = Dv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = Rv;
              break;
            case qs:
            case Cs:
            case Qs:
              y = Bv;
              break;
            case Ys:
              y = Kv;
              break;
            case "scroll":
            case "scrollend":
              y = Ev;
              break;
            case "wheel":
              y = rv;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = qv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = x0;
              break;
            case "toggle":
            case "beforetoggle":
              y = Wv;
          }
          var p = (t & 4) !== 0,
            B = !p && (l === "scroll" || l === "scrollend"),
            v = p ? (o !== null ? o + "Capture" : null) : o;
          p = [];
          for (var m = d, h; m !== null;) {
            var S = m;
            if (
              ((h = S.stateNode),
              (S = S.tag),
              (S !== 5 && S !== 26 && S !== 27) ||
                h === null ||
                v === null ||
                ((S = ku(m, v)), S != null && p.push(ee(m, S, h))),
              B)
            )
              break;
            m = m.return;
          }
          0 < p.length &&
            ((o = new y(o, A, null, a, b)), g.push({ event: o, listeners: p }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (
            ((o = l === "mouseover" || l === "pointerover"),
            (y = l === "mouseout" || l === "pointerout"),
            o &&
              a !== ni &&
              (A = a.relatedTarget || a.fromElement) &&
              (Xa(A) || A[mu]))
          )
            break l;
          if (
            (y || o) &&
            ((o =
              b.window === b
                ? b
                : (o = b.ownerDocument)
                  ? o.defaultView || o.parentWindow
                  : window),
            y
              ? ((A = a.relatedTarget || a.toElement),
                (y = d),
                (A = A ? Xa(A) : null),
                A !== null &&
                  ((B = fe(A)),
                  (p = A.tag),
                  A !== B || (p !== 5 && p !== 27 && p !== 6)) &&
                  (A = null))
              : ((y = null), (A = d)),
            y !== A)
          ) {
            if (
              ((p = Z0),
              (S = "onMouseLeave"),
              (v = "onMouseEnter"),
              (m = "mouse"),
              (l === "pointerout" || l === "pointerover") &&
                ((p = x0),
                (S = "onPointerLeave"),
                (v = "onPointerEnter"),
                (m = "pointer")),
              (B = y == null ? o : qu(y)),
              (h = A == null ? o : qu(A)),
              (o = new p(S, m + "leave", y, a, b)),
              (o.target = B),
              (o.relatedTarget = h),
              (S = null),
              Xa(b) === d &&
                ((p = new p(v, m + "enter", A, a, b)),
                (p.target = h),
                (p.relatedTarget = B),
                (S = p)),
              (B = S),
              y && A)
            )
              t: {
                for (p = ro, v = y, m = A, h = 0, S = v; S; S = p(S)) h++;
                S = 0;
                for (var T = m; T; T = p(T)) S++;
                for (; 0 < h - S;) ((v = p(v)), h--);
                for (; 0 < S - h;) ((m = p(m)), S--);
                for (; h--;) {
                  if (v === m || (m !== null && v === m.alternate)) {
                    p = v;
                    break t;
                  }
                  ((v = p(v)), (m = p(m)));
                }
                p = null;
              }
            else p = null;
            (y !== null && q1(g, o, y, p, !1),
              A !== null && B !== null && q1(g, B, A, p, !0));
          }
        }
        l: {
          if (
            ((o = d ? qu(d) : window),
            (y = o.nodeName && o.nodeName.toLowerCase()),
            y === "select" || (y === "input" && o.type === "file"))
          )
            var N = K0;
          else if (j0(o))
            if (Ds) N = eo;
            else {
              N = ao;
              var M = to;
            }
          else
            ((y = o.nodeName),
              !y ||
              y.toLowerCase() !== "input" ||
              (o.type !== "checkbox" && o.type !== "radio")
                ? d && Wi(d.elementType) && (N = K0)
                : (N = uo));
          if (N && (N = N(l, d))) {
            Os(g, N, a, b);
            break l;
          }
          (M && M(l, o, d),
            l === "focusout" &&
              d &&
              o.type === "number" &&
              d.memoizedProps.value != null &&
              ei(o, "number", o.value));
        }
        switch (((M = d ? qu(d) : window), l)) {
          case "focusin":
            (j0(M) || M.contentEditable === "true") &&
              ((Va = M), (ii = d), (Gu = null));
            break;
          case "focusout":
            Gu = ii = Va = null;
            break;
          case "mousedown":
            fi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((fi = !1), W0(g, a, b));
            break;
          case "selectionchange":
            if (co) break;
          case "keydown":
          case "keyup":
            W0(g, a, b);
        }
        var E;
        if (Ii)
          l: {
            switch (l) {
              case "compositionstart":
                var D = "onCompositionStart";
                break l;
              case "compositionend":
                D = "onCompositionEnd";
                break l;
              case "compositionupdate":
                D = "onCompositionUpdate";
                break l;
            }
            D = void 0;
          }
        else
          Za
            ? Ns(l, a) && (D = "onCompositionEnd")
            : l === "keydown" &&
              a.keyCode === 229 &&
              (D = "onCompositionStart");
        (D &&
          (Ms &&
            a.locale !== "ko" &&
            (Za || D !== "onCompositionStart"
              ? D === "onCompositionEnd" && Za && (E = As())
              : ((Gt = b),
                (Fi = "value" in Gt ? Gt.value : Gt.textContent),
                (Za = !0))),
          (M = Un(d, D)),
          0 < M.length &&
            ((D = new V0(D, l, null, a, b)),
            g.push({ event: D, listeners: M }),
            E ? (D.data = E) : ((E = Es(a)), E !== null && (D.data = E)))),
          (E = Fv ? $v(l, a) : Iv(l, a)) &&
            ((D = Un(d, "onBeforeInput")),
            0 < D.length &&
              ((M = new V0("onBeforeInput", "beforeinput", null, a, b)),
              g.push({ event: M, listeners: D }),
              (M.data = E))),
          Ko(g, l, d, a, b));
      }
      Td(g, t);
    });
  }
  function ee(l, t, a) {
    return { instance: l, listener: t, currentTarget: a };
  }
  function Un(l, t) {
    for (var a = t + "Capture", u = []; l !== null;) {
      var e = l,
        n = e.stateNode;
      if (
        ((e = e.tag),
        (e !== 5 && e !== 26 && e !== 27) ||
          n === null ||
          ((e = ku(l, a)),
          e != null && u.unshift(ee(l, e, n)),
          (e = ku(l, t)),
          e != null && u.push(ee(l, e, n))),
        l.tag === 3)
      )
        return u;
      l = l.return;
    }
    return [];
  }
  function ro(l) {
    if (l === null) return null;
    do l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function q1(l, t, a, u, e) {
    for (var n = t._reactName, c = []; a !== null && a !== u;) {
      var i = a,
        s = i.alternate,
        d = i.stateNode;
      if (((i = i.tag), s !== null && s === u)) break;
      ((i !== 5 && i !== 26 && i !== 27) ||
        d === null ||
        ((s = d),
        e
          ? ((d = ku(a, n)), d != null && c.unshift(ee(a, d, s)))
          : e || ((d = ku(a, n)), d != null && c.push(ee(a, d, s)))),
        (a = a.return));
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var wo = /\r\n?/g,
    Wo = /\u0000|\uFFFD/g;
  function C1(l) {
    return (typeof l == "string" ? l : "" + l)
      .replace(
        wo,
        `
`,
      )
      .replace(Wo, "");
  }
  function Md(l, t) {
    return ((t = C1(t)), C1(l) === t);
  }
  function L(l, t, a, u, e, n) {
    switch (a) {
      case "children":
        typeof u == "string"
          ? t === "body" || (t === "textarea" && u === "") || tu(l, u)
          : (typeof u == "number" || typeof u == "bigint") &&
            t !== "body" &&
            tu(l, "" + u);
        break;
      case "className":
        Be(l, "class", u);
        break;
      case "tabIndex":
        Be(l, "tabindex", u);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Be(l, a, u);
        break;
      case "style":
        ps(l, u, n);
        break;
      case "data":
        if (t !== "object") {
          Be(l, "data", u);
          break;
        }
      case "src":
      case "href":
        if (u === "" && (t !== "a" || a !== "href")) {
          l.removeAttribute(a);
          break;
        }
        if (
          u == null ||
          typeof u == "function" ||
          typeof u == "symbol" ||
          typeof u == "boolean"
        ) {
          l.removeAttribute(a);
          break;
        }
        ((u = Je("" + u)), l.setAttribute(a, u));
        break;
      case "action":
      case "formAction":
        if (typeof u == "function") {
          l.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof n == "function" &&
            (a === "formAction"
              ? (t !== "input" && L(l, t, "name", e.name, e, null),
                L(l, t, "formEncType", e.formEncType, e, null),
                L(l, t, "formMethod", e.formMethod, e, null),
                L(l, t, "formTarget", e.formTarget, e, null))
              : (L(l, t, "encType", e.encType, e, null),
                L(l, t, "method", e.method, e, null),
                L(l, t, "target", e.target, e, null)));
        if (u == null || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(a);
          break;
        }
        ((u = Je("" + u)), l.setAttribute(a, u));
        break;
      case "onClick":
        u != null && (l.onclick = bt);
        break;
      case "onScroll":
        u != null && _("scroll", l);
        break;
      case "onScrollEnd":
        u != null && _("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u)) throw Error(z(61));
          if (((a = u.__html), a != null)) {
            if (e.children != null) throw Error(z(60));
            l.innerHTML = a;
          }
        }
        break;
      case "multiple":
        l.multiple = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "muted":
        l.muted = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          u == null ||
          typeof u == "function" ||
          typeof u == "boolean" ||
          typeof u == "symbol"
        ) {
          l.removeAttribute("xlink:href");
          break;
        }
        ((a = Je("" + u)),
          l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        u != null && typeof u != "function" && typeof u != "symbol"
          ? l.setAttribute(a, "" + u)
          : l.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        u && typeof u != "function" && typeof u != "symbol"
          ? l.setAttribute(a, "")
          : l.removeAttribute(a);
        break;
      case "capture":
      case "download":
        u === !0
          ? l.setAttribute(a, "")
          : u !== !1 &&
              u != null &&
              typeof u != "function" &&
              typeof u != "symbol"
            ? l.setAttribute(a, u)
            : l.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        !isNaN(u) &&
        1 <= u
          ? l.setAttribute(a, u)
          : l.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u)
          ? l.removeAttribute(a)
          : l.setAttribute(a, u);
        break;
      case "popover":
        (_("beforetoggle", l), _("toggle", l), Ke(l, "popover", u));
        break;
      case "xlinkActuate":
        ft(l, "http://www.w3.org/1999/xlink", "xlink:actuate", u);
        break;
      case "xlinkArcrole":
        ft(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", u);
        break;
      case "xlinkRole":
        ft(l, "http://www.w3.org/1999/xlink", "xlink:role", u);
        break;
      case "xlinkShow":
        ft(l, "http://www.w3.org/1999/xlink", "xlink:show", u);
        break;
      case "xlinkTitle":
        ft(l, "http://www.w3.org/1999/xlink", "xlink:title", u);
        break;
      case "xlinkType":
        ft(l, "http://www.w3.org/1999/xlink", "xlink:type", u);
        break;
      case "xmlBase":
        ft(l, "http://www.w3.org/XML/1998/namespace", "xml:base", u);
        break;
      case "xmlLang":
        ft(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", u);
        break;
      case "xmlSpace":
        ft(l, "http://www.w3.org/XML/1998/namespace", "xml:space", u);
        break;
      case "is":
        Ke(l, "is", u);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = Mv.get(a) || a), Ke(l, a, u));
    }
  }
  function qi(l, t, a, u, e, n) {
    switch (a) {
      case "style":
        ps(l, u, n);
        break;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u)) throw Error(z(61));
          if (((a = u.__html), a != null)) {
            if (e.children != null) throw Error(z(60));
            l.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof u == "string"
          ? tu(l, u)
          : (typeof u == "number" || typeof u == "bigint") && tu(l, "" + u);
        break;
      case "onScroll":
        u != null && _("scroll", l);
        break;
      case "onScrollEnd":
        u != null && _("scrollend", l);
        break;
      case "onClick":
        u != null && (l.onclick = bt);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!hs.hasOwnProperty(a))
          l: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((e = a.endsWith("Capture")),
              (t = a.slice(2, e ? a.length - 7 : void 0)),
              (n = l[Ml] || null),
              (n = n != null ? n[a] : null),
              typeof n == "function" && l.removeEventListener(t, n, e),
              typeof u == "function")
            ) {
              (typeof n != "function" &&
                n !== null &&
                (a in l
                  ? (l[a] = null)
                  : l.hasAttribute(a) && l.removeAttribute(a)),
                l.addEventListener(t, u, e));
              break l;
            }
            a in l
              ? (l[a] = u)
              : u === !0
                ? l.setAttribute(a, "")
                : Ke(l, a, u);
          }
    }
  }
  function hl(l, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (_("error", l), _("load", l));
        var u = !1,
          e = !1,
          n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var c = a[n];
            if (c != null)
              switch (n) {
                case "src":
                  u = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(z(137, t));
                default:
                  L(l, t, n, c, a, null);
              }
          }
        (e && L(l, t, "srcSet", a.srcSet, a, null),
          u && L(l, t, "src", a.src, a, null));
        return;
      case "input":
        _("invalid", l);
        var i = (n = c = e = null),
          s = null,
          d = null;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var b = a[u];
            if (b != null)
              switch (u) {
                case "name":
                  e = b;
                  break;
                case "type":
                  c = b;
                  break;
                case "checked":
                  s = b;
                  break;
                case "defaultChecked":
                  d = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  i = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null) throw Error(z(137, t));
                  break;
                default:
                  L(l, t, u, b, a, null);
              }
          }
        gs(l, n, i, s, d, c, e, !1);
        return;
      case "select":
        (_("invalid", l), (u = c = n = null));
        for (e in a)
          if (a.hasOwnProperty(e) && ((i = a[e]), i != null))
            switch (e) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                c = i;
                break;
              case "multiple":
                u = i;
              default:
                L(l, t, e, i, a, null);
            }
        ((t = n),
          (a = c),
          (l.multiple = !!u),
          t != null ? wa(l, !!u, t, !1) : a != null && wa(l, !!u, a, !0));
        return;
      case "textarea":
        (_("invalid", l), (n = e = u = null));
        for (c in a)
          if (a.hasOwnProperty(c) && ((i = a[c]), i != null))
            switch (c) {
              case "value":
                u = i;
                break;
              case "defaultValue":
                e = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(z(91));
                break;
              default:
                L(l, t, c, i, a, null);
            }
        zs(l, u, e, n);
        return;
      case "option":
        for (s in a)
          a.hasOwnProperty(s) &&
            ((u = a[s]), u != null) &&
            (s === "selected"
              ? (l.selected =
                  u && typeof u != "function" && typeof u != "symbol")
              : L(l, t, s, u, a, null));
        return;
      case "dialog":
        (_("beforetoggle", l), _("toggle", l), _("cancel", l), _("close", l));
        break;
      case "iframe":
      case "object":
        _("load", l);
        break;
      case "video":
      case "audio":
        for (u = 0; u < ue.length; u++) _(ue[u], l);
        break;
      case "image":
        (_("error", l), _("load", l));
        break;
      case "details":
        _("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        (_("error", l), _("load", l));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (d in a)
          if (a.hasOwnProperty(d) && ((u = a[d]), u != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(z(137, t));
              default:
                L(l, t, d, u, a, null);
            }
        return;
      default:
        if (Wi(t)) {
          for (b in a)
            a.hasOwnProperty(b) &&
              ((u = a[b]), u !== void 0 && qi(l, t, b, u, a, void 0));
          return;
        }
    }
    for (i in a)
      a.hasOwnProperty(i) && ((u = a[i]), u != null && L(l, t, i, u, a, null));
  }
  function ko(l, t, a, u) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var e = null,
          n = null,
          c = null,
          i = null,
          s = null,
          d = null,
          b = null;
        for (y in a) {
          var g = a[y];
          if (a.hasOwnProperty(y) && g != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = g;
              default:
                u.hasOwnProperty(y) || L(l, t, y, null, u, g);
            }
        }
        for (var o in u) {
          var y = u[o];
          if (((g = a[o]), u.hasOwnProperty(o) && (y != null || g != null)))
            switch (o) {
              case "type":
                n = y;
                break;
              case "name":
                e = y;
                break;
              case "checked":
                d = y;
                break;
              case "defaultChecked":
                b = y;
                break;
              case "value":
                c = y;
                break;
              case "defaultValue":
                i = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(z(137, t));
                break;
              default:
                y !== g && L(l, t, o, y, u, g);
            }
        }
        ui(l, c, i, s, d, b, n, e);
        return;
      case "select":
        y = c = i = o = null;
        for (n in a)
          if (((s = a[n]), a.hasOwnProperty(n) && s != null))
            switch (n) {
              case "value":
                break;
              case "multiple":
                y = s;
              default:
                u.hasOwnProperty(n) || L(l, t, n, null, u, s);
            }
        for (e in u)
          if (
            ((n = u[e]),
            (s = a[e]),
            u.hasOwnProperty(e) && (n != null || s != null))
          )
            switch (e) {
              case "value":
                o = n;
                break;
              case "defaultValue":
                i = n;
                break;
              case "multiple":
                c = n;
              default:
                n !== s && L(l, t, e, n, u, s);
            }
        ((t = i),
          (a = c),
          (u = y),
          o != null
            ? wa(l, !!a, o, !1)
            : !!u != !!a &&
              (t != null ? wa(l, !!a, t, !0) : wa(l, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        y = o = null;
        for (i in a)
          if (
            ((e = a[i]),
            a.hasOwnProperty(i) && e != null && !u.hasOwnProperty(i))
          )
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                L(l, t, i, null, u, e);
            }
        for (c in u)
          if (
            ((e = u[c]),
            (n = a[c]),
            u.hasOwnProperty(c) && (e != null || n != null))
          )
            switch (c) {
              case "value":
                o = e;
                break;
              case "defaultValue":
                y = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(z(91));
                break;
              default:
                e !== n && L(l, t, c, e, u, n);
            }
        Ss(l, o, y);
        return;
      case "option":
        for (var A in a)
          ((o = a[A]),
            a.hasOwnProperty(A) &&
              o != null &&
              !u.hasOwnProperty(A) &&
              (A === "selected" ? (l.selected = !1) : L(l, t, A, null, u, o)));
        for (s in u)
          ((o = u[s]),
            (y = a[s]),
            u.hasOwnProperty(s) &&
              o !== y &&
              (o != null || y != null) &&
              (s === "selected"
                ? (l.selected =
                    o && typeof o != "function" && typeof o != "symbol")
                : L(l, t, s, o, u, y)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var p in a)
          ((o = a[p]),
            a.hasOwnProperty(p) &&
              o != null &&
              !u.hasOwnProperty(p) &&
              L(l, t, p, null, u, o));
        for (d in u)
          if (
            ((o = u[d]),
            (y = a[d]),
            u.hasOwnProperty(d) && o !== y && (o != null || y != null))
          )
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(z(137, t));
                break;
              default:
                L(l, t, d, o, u, y);
            }
        return;
      default:
        if (Wi(t)) {
          for (var B in a)
            ((o = a[B]),
              a.hasOwnProperty(B) &&
                o !== void 0 &&
                !u.hasOwnProperty(B) &&
                qi(l, t, B, void 0, u, o));
          for (b in u)
            ((o = u[b]),
              (y = a[b]),
              !u.hasOwnProperty(b) ||
                o === y ||
                (o === void 0 && y === void 0) ||
                qi(l, t, b, o, u, y));
          return;
        }
    }
    for (var v in a)
      ((o = a[v]),
        a.hasOwnProperty(v) &&
          o != null &&
          !u.hasOwnProperty(v) &&
          L(l, t, v, null, u, o));
    for (g in u)
      ((o = u[g]),
        (y = a[g]),
        !u.hasOwnProperty(g) ||
          o === y ||
          (o == null && y == null) ||
          L(l, t, g, o, u, y));
  }
  function Q1(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Fo() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var l = 0, t = 0, a = performance.getEntriesByType("resource"), u = 0;
        u < a.length;
        u++
      ) {
        var e = a[u],
          n = e.transferSize,
          c = e.initiatorType,
          i = e.duration;
        if (n && i && Q1(c)) {
          for (c = 0, i = e.responseEnd, u += 1; u < a.length; u++) {
            var s = a[u],
              d = s.startTime;
            if (d > i) break;
            var b = s.transferSize,
              g = s.initiatorType;
            b &&
              Q1(g) &&
              ((s = s.responseEnd), (c += b * (s < i ? 1 : (i - d) / (s - d))));
          }
          if ((--u, (t += (8 * (n + c)) / (e.duration / 1e3)), l++, 10 < l))
            break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection &&
      ((l = navigator.connection.downlink), typeof l == "number")
      ? l
      : 5;
  }
  var Ci = null,
    Qi = null;
  function Hn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function Y1(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Nd(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function Yi(l, t) {
    return (
      l === "textarea" ||
      l === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Jc = null;
  function $o() {
    var l = window.event;
    return l && l.type === "popstate"
      ? l === Jc
        ? !1
        : ((Jc = l), !0)
      : ((Jc = null), !1);
  }
  var Ed = typeof setTimeout == "function" ? setTimeout : void 0,
    Io = typeof clearTimeout == "function" ? clearTimeout : void 0,
    X1 = typeof Promise == "function" ? Promise : void 0,
    Po =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof X1 < "u"
          ? function (l) {
              return X1.resolve(null).then(l).catch(lh);
            }
          : Ed;
  function lh(l) {
    setTimeout(function () {
      throw l;
    });
  }
  function ta(l) {
    return l === "head";
  }
  function G1(l, t) {
    var a = t,
      u = 0;
    do {
      var e = a.nextSibling;
      if ((l.removeChild(a), e && e.nodeType === 8))
        if (((a = e.data), a === "/$" || a === "/&")) {
          if (u === 0) {
            (l.removeChild(e), su(t));
            return;
          }
          u--;
        } else if (
          a === "$" ||
          a === "$?" ||
          a === "$~" ||
          a === "$!" ||
          a === "&"
        )
          u++;
        else if (a === "html") wu(l.ownerDocument.documentElement);
        else if (a === "head") {
          ((a = l.ownerDocument.head), wu(a));
          for (var n = a.firstChild; n;) {
            var c = n.nextSibling,
              i = n.nodeName;
            (n[ve] ||
              i === "SCRIPT" ||
              i === "STYLE" ||
              (i === "LINK" && n.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(n),
              (n = c));
          }
        } else a === "body" && wu(l.ownerDocument.body);
      a = e;
    } while (a);
    su(t);
  }
  function Z1(l, t) {
    var a = l;
    l = 0;
    do {
      var u = a.nextSibling;
      if (
        (a.nodeType === 1
          ? t
            ? ((a._stashedDisplay = a.style.display),
              (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (t
              ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
              : (a.nodeValue = a._stashedText || "")),
        u && u.nodeType === 8)
      )
        if (((a = u.data), a === "/$")) {
          if (l === 0) break;
          l--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || l++;
      a = u;
    } while (a);
  }
  function Xi(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Xi(a), wi(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(a);
    }
  }
  function th(l, t, a, u) {
    for (; l.nodeType === 1;) {
      var e = a;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!u && (l.nodeName !== "INPUT" || l.type !== "hidden")) break;
      } else if (u) {
        if (!l[ve])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (
                ((n = l.getAttribute("rel")),
                n === "stylesheet" && l.hasAttribute("data-precedence"))
              )
                break;
              if (
                n !== e.rel ||
                l.getAttribute("href") !==
                  (e.href == null || e.href === "" ? null : e.href) ||
                l.getAttribute("crossorigin") !==
                  (e.crossOrigin == null ? null : e.crossOrigin) ||
                l.getAttribute("title") !== (e.title == null ? null : e.title)
              )
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (
                ((n = l.getAttribute("src")),
                (n !== (e.src == null ? null : e.src) ||
                  l.getAttribute("type") !== (e.type == null ? null : e.type) ||
                  l.getAttribute("crossorigin") !==
                    (e.crossOrigin == null ? null : e.crossOrigin)) &&
                  n &&
                  l.hasAttribute("async") &&
                  !l.hasAttribute("itemprop"))
              )
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n) return l;
      } else return l;
      if (((l = rl(l.nextSibling)), l === null)) break;
    }
    return null;
  }
  function ah(l, t, a) {
    if (t === "") return null;
    for (; l.nodeType !== 3;)
      if (
        ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") &&
          !a) ||
        ((l = rl(l.nextSibling)), l === null)
      )
        return null;
    return l;
  }
  function Od(l, t) {
    for (; l.nodeType !== 8;)
      if (
        ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") &&
          !t) ||
        ((l = rl(l.nextSibling)), l === null)
      )
        return null;
    return l;
  }
  function Gi(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function Zi(l) {
    return (
      l.data === "$!" ||
      (l.data === "$?" && l.ownerDocument.readyState !== "loading")
    );
  }
  function uh(l, t) {
    var a = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || a.readyState !== "loading") t();
    else {
      var u = function () {
        (t(), a.removeEventListener("DOMContentLoaded", u));
      };
      (a.addEventListener("DOMContentLoaded", u), (l._reactRetry = u));
    }
  }
  function rl(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = l.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var Vi = null;
  function V1(l) {
    l = l.nextSibling;
    for (var t = 0; l;) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return rl(l.nextSibling);
          t--;
        } else
          (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") ||
            t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function x1(l) {
    l = l.previousSibling;
    for (var t = 0; l;) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return l;
          t--;
        } else (a !== "/$" && a !== "/&") || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Dd(l, t, a) {
    switch (((t = Hn(a)), l)) {
      case "html":
        if (((l = t.documentElement), !l)) throw Error(z(452));
        return l;
      case "head":
        if (((l = t.head), !l)) throw Error(z(453));
        return l;
      case "body":
        if (((l = t.body), !l)) throw Error(z(454));
        return l;
      default:
        throw Error(z(451));
    }
  }
  function wu(l) {
    for (var t = l.attributes; t.length;) l.removeAttributeNode(t[0]);
    wi(l);
  }
  var wl = new Map(),
    L1 = new Set();
  function Bn(l) {
    return typeof l.getRootNode == "function"
      ? l.getRootNode()
      : l.nodeType === 9
        ? l
        : l.ownerDocument;
  }
  var Ot = Z.d;
  Z.d = { f: eh, r: nh, D: ch, C: ih, L: fh, m: sh, X: dh, S: mh, M: vh };
  function eh() {
    var l = Ot.f(),
      t = wn();
    return l || t;
  }
  function nh(l) {
    var t = du(l);
    t !== null && t.tag === 5 && t.type === "form" ? pm(t) : Ot.r(l);
  }
  var yu = typeof document > "u" ? null : document;
  function Ud(l, t, a) {
    var u = yu;
    if (u && typeof t == "string" && t) {
      var e = Rl(t);
      ((e = 'link[rel="' + l + '"][href="' + e + '"]'),
        typeof a == "string" && (e += '[crossorigin="' + a + '"]'),
        L1.has(e) ||
          (L1.add(e),
          (l = { rel: l, crossOrigin: a, href: t }),
          u.querySelector(e) === null &&
            ((t = u.createElement("link")),
            hl(t, "link", l),
            fl(t),
            u.head.appendChild(t))));
    }
  }
  function ch(l) {
    (Ot.D(l), Ud("dns-prefetch", l, null));
  }
  function ih(l, t) {
    (Ot.C(l, t), Ud("preconnect", l, t));
  }
  function fh(l, t, a) {
    Ot.L(l, t, a);
    var u = yu;
    if (u && l && t) {
      var e = 'link[rel="preload"][as="' + Rl(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((e += '[imagesrcset="' + Rl(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (e += '[imagesizes="' + Rl(a.imageSizes) + '"]'))
        : (e += '[href="' + Rl(l) + '"]');
      var n = e;
      switch (t) {
        case "style":
          n = fu(l);
          break;
        case "script":
          n = bu(l);
      }
      wl.has(n) ||
        ((l = w(
          {
            rel: "preload",
            href: t === "image" && a && a.imageSrcSet ? void 0 : l,
            as: t,
          },
          a,
        )),
        wl.set(n, l),
        u.querySelector(e) !== null ||
          (t === "style" && u.querySelector(Se(n))) ||
          (t === "script" && u.querySelector(ze(n))) ||
          ((t = u.createElement("link")),
          hl(t, "link", l),
          fl(t),
          u.head.appendChild(t)));
    }
  }
  function sh(l, t) {
    Ot.m(l, t);
    var a = yu;
    if (a && l) {
      var u = t && typeof t.as == "string" ? t.as : "script",
        e =
          'link[rel="modulepreload"][as="' + Rl(u) + '"][href="' + Rl(l) + '"]',
        n = e;
      switch (u) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = bu(l);
      }
      if (
        !wl.has(n) &&
        ((l = w({ rel: "modulepreload", href: l }, t)),
        wl.set(n, l),
        a.querySelector(e) === null)
      ) {
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ze(n))) return;
        }
        ((u = a.createElement("link")),
          hl(u, "link", l),
          fl(u),
          a.head.appendChild(u));
      }
    }
  }
  function mh(l, t, a) {
    Ot.S(l, t, a);
    var u = yu;
    if (u && l) {
      var e = ra(u).hoistableStyles,
        n = fu(l);
      t = t || "default";
      var c = e.get(n);
      if (!c) {
        var i = { loading: 0, preload: null };
        if ((c = u.querySelector(Se(n)))) i.loading = 5;
        else {
          ((l = w({ rel: "stylesheet", href: l, "data-precedence": t }, a)),
            (a = wl.get(n)) && Cf(l, a));
          var s = (c = u.createElement("link"));
          (fl(s),
            hl(s, "link", l),
            (s._p = new Promise(function (d, b) {
              ((s.onload = d), (s.onerror = b));
            })),
            s.addEventListener("load", function () {
              i.loading |= 1;
            }),
            s.addEventListener("error", function () {
              i.loading |= 2;
            }),
            (i.loading |= 4),
            tn(c, t, u));
        }
        ((c = { type: "stylesheet", instance: c, count: 1, state: i }),
          e.set(n, c));
      }
    }
  }
  function dh(l, t) {
    Ot.X(l, t);
    var a = yu;
    if (a && l) {
      var u = ra(a).hoistableScripts,
        e = bu(l),
        n = u.get(e);
      n ||
        ((n = a.querySelector(ze(e))),
        n ||
          ((l = w({ src: l, async: !0 }, t)),
          (t = wl.get(e)) && Qf(l, t),
          (n = a.createElement("script")),
          fl(n),
          hl(n, "link", l),
          a.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        u.set(e, n));
    }
  }
  function vh(l, t) {
    Ot.M(l, t);
    var a = yu;
    if (a && l) {
      var u = ra(a).hoistableScripts,
        e = bu(l),
        n = u.get(e);
      n ||
        ((n = a.querySelector(ze(e))),
        n ||
          ((l = w({ src: l, async: !0, type: "module" }, t)),
          (t = wl.get(e)) && Qf(l, t),
          (n = a.createElement("script")),
          fl(n),
          hl(n, "link", l),
          a.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        u.set(e, n));
    }
  }
  function R1(l, t, a, u) {
    var e = (e = Lt.current) ? Bn(e) : null;
    if (!e) throw Error(z(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((t = fu(a.href)),
            (a = ra(e).hoistableStyles),
            (u = a.get(t)),
            u ||
              ((u = { type: "style", instance: null, count: 0, state: null }),
              a.set(t, u)),
            u)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          l = fu(a.href);
          var n = ra(e).hoistableStyles,
            c = n.get(l);
          if (
            (c ||
              ((e = e.ownerDocument || e),
              (c = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              n.set(l, c),
              (n = e.querySelector(Se(l))) &&
                !n._p &&
                ((c.instance = n), (c.state.loading = 5)),
              wl.has(l) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                wl.set(l, a),
                n || oh(e, l, a, c.state))),
            t && u === null)
          )
            throw Error(z(528, ""));
          return c;
        }
        if (t && u !== null) throw Error(z(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = bu(a)),
              (a = ra(e).hoistableScripts),
              (u = a.get(t)),
              u ||
                ((u = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(t, u)),
              u)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(z(444, l));
    }
  }
  function fu(l) {
    return 'href="' + Rl(l) + '"';
  }
  function Se(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Hd(l) {
    return w({}, l, { "data-precedence": l.precedence, precedence: null });
  }
  function oh(l, t, a, u) {
    l.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (u.loading = 1)
      : ((t = l.createElement("link")),
        (u.preload = t),
        t.addEventListener("load", function () {
          return (u.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (u.loading |= 2);
        }),
        hl(t, "link", a),
        fl(t),
        l.head.appendChild(t));
  }
  function bu(l) {
    return '[src="' + Rl(l) + '"]';
  }
  function ze(l) {
    return "script[async]" + l;
  }
  function j1(l, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var u = l.querySelector('style[data-href~="' + Rl(a.href) + '"]');
          if (u) return ((t.instance = u), fl(u), u);
          var e = w({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (u = (l.ownerDocument || l).createElement("style")),
            fl(u),
            hl(u, "style", e),
            tn(u, a.precedence, l),
            (t.instance = u)
          );
        case "stylesheet":
          e = fu(a.href);
          var n = l.querySelector(Se(e));
          if (n) return ((t.state.loading |= 4), (t.instance = n), fl(n), n);
          ((u = Hd(a)),
            (e = wl.get(e)) && Cf(u, e),
            (n = (l.ownerDocument || l).createElement("link")),
            fl(n));
          var c = n;
          return (
            (c._p = new Promise(function (i, s) {
              ((c.onload = i), (c.onerror = s));
            })),
            hl(n, "link", u),
            (t.state.loading |= 4),
            tn(n, a.precedence, l),
            (t.instance = n)
          );
        case "script":
          return (
            (n = bu(a.src)),
            (e = l.querySelector(ze(n)))
              ? ((t.instance = e), fl(e), e)
              : ((u = a),
                (e = wl.get(n)) && ((u = w({}, a)), Qf(u, e)),
                (l = l.ownerDocument || l),
                (e = l.createElement("script")),
                fl(e),
                hl(e, "link", u),
                l.head.appendChild(e),
                (t.instance = e))
          );
        case "void":
          return null;
        default:
          throw Error(z(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((u = t.instance), (t.state.loading |= 4), tn(u, a.precedence, l));
    return t.instance;
  }
  function tn(l, t, a) {
    for (
      var u = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        e = u.length ? u[u.length - 1] : null,
        n = e,
        c = 0;
      c < u.length;
      c++
    ) {
      var i = u[c];
      if (i.dataset.precedence === t) n = i;
      else if (n !== e) break;
    }
    n
      ? n.parentNode.insertBefore(l, n.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(l, t.firstChild));
  }
  function Cf(l, t) {
    (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
      l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
      l.title == null && (l.title = t.title));
  }
  function Qf(l, t) {
    (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
      l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
      l.integrity == null && (l.integrity = t.integrity));
  }
  var an = null;
  function K1(l, t, a) {
    if (an === null) {
      var u = new Map(),
        e = (an = new Map());
      e.set(a, u);
    } else ((e = an), (u = e.get(a)), u || ((u = new Map()), e.set(a, u)));
    if (u.has(l)) return u;
    for (
      u.set(l, null), a = a.getElementsByTagName(l), e = 0;
      e < a.length;
      e++
    ) {
      var n = a[e];
      if (
        !(
          n[ve] ||
          n[dl] ||
          (l === "link" && n.getAttribute("rel") === "stylesheet")
        ) &&
        n.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var i = u.get(c);
        i ? i.push(n) : u.set(c, [n]);
      }
    }
    return u;
  }
  function J1(l, t, a) {
    ((l = l.ownerDocument || l),
      l.head.insertBefore(
        a,
        t === "title" ? l.querySelector("head > title") : null,
      ));
  }
  function hh(l, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((l = t.disabled), typeof t.precedence == "string" && l == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Bd(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function yh(l, t, a, u) {
    if (
      a.type === "stylesheet" &&
      (typeof u.media != "string" || matchMedia(u.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var e = fu(u.href),
          n = t.querySelector(Se(e));
        if (n) {
          ((t = n._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (l.count++, (l = _n.bind(l)), t.then(l, l)),
            (a.state.loading |= 4),
            (a.instance = n),
            fl(n));
          return;
        }
        ((n = t.ownerDocument || t),
          (u = Hd(u)),
          (e = wl.get(e)) && Cf(u, e),
          (n = n.createElement("link")),
          fl(n));
        var c = n;
        ((c._p = new Promise(function (i, s) {
          ((c.onload = i), (c.onerror = s));
        })),
          hl(n, "link", u),
          (a.instance = n));
      }
      (l.stylesheets === null && (l.stylesheets = new Map()),
        l.stylesheets.set(a, t),
        (t = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (l.count++,
          (a = _n.bind(l)),
          t.addEventListener("load", a),
          t.addEventListener("error", a)));
    }
  }
  var rc = 0;
  function bh(l, t) {
    return (
      l.stylesheets && l.count === 0 && un(l, l.stylesheets),
      0 < l.count || 0 < l.imgCount
        ? function (a) {
            var u = setTimeout(function () {
              if ((l.stylesheets && un(l, l.stylesheets), l.unsuspend)) {
                var n = l.unsuspend;
                ((l.unsuspend = null), n());
              }
            }, 6e4 + t);
            0 < l.imgBytes && rc === 0 && (rc = 62500 * Fo());
            var e = setTimeout(
              function () {
                if (
                  ((l.waitingForImages = !1),
                  l.count === 0 &&
                    (l.stylesheets && un(l, l.stylesheets), l.unsuspend))
                ) {
                  var n = l.unsuspend;
                  ((l.unsuspend = null), n());
                }
              },
              (l.imgBytes > rc ? 50 : 800) + t,
            );
            return (
              (l.unsuspend = a),
              function () {
                ((l.unsuspend = null), clearTimeout(u), clearTimeout(e));
              }
            );
          }
        : null
    );
  }
  function _n() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) un(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        ((this.unsuspend = null), l());
      }
    }
  }
  var qn = null;
  function un(l, t) {
    ((l.stylesheets = null),
      l.unsuspend !== null &&
        (l.count++,
        (qn = new Map()),
        t.forEach(gh, l),
        (qn = null),
        _n.call(l)));
  }
  function gh(l, t) {
    if (!(t.state.loading & 4)) {
      var a = qn.get(l);
      if (a) var u = a.get(null);
      else {
        ((a = new Map()), qn.set(l, a));
        for (
          var e = l.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            n = 0;
          n < e.length;
          n++
        ) {
          var c = e[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") &&
            (a.set(c.dataset.precedence, c), (u = c));
        }
        u && a.set(null, u);
      }
      ((e = t.instance),
        (c = e.getAttribute("data-precedence")),
        (n = a.get(c) || u),
        n === u && a.set(null, e),
        a.set(c, e),
        this.count++,
        (u = _n.bind(this)),
        e.addEventListener("load", u),
        e.addEventListener("error", u),
        n
          ? n.parentNode.insertBefore(e, n.nextSibling)
          : ((l = l.nodeType === 9 ? l.head : l),
            l.insertBefore(e, l.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var ne = {
    $$typeof: yt,
    Provider: null,
    Consumer: null,
    _currentValue: sa,
    _currentValue2: sa,
    _threadCount: 0,
  };
  function Sh(l, t, a, u, e, n, c, i, s) {
    ((this.tag = 1),
      (this.containerInfo = l),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Sc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Sc(0)),
      (this.hiddenUpdates = Sc(null)),
      (this.identifierPrefix = u),
      (this.onUncaughtError = e),
      (this.onCaughtError = n),
      (this.onRecoverableError = c),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = s),
      (this.incompleteTransitions = new Map()));
  }
  function _d(l, t, a, u, e, n, c, i, s, d, b, g) {
    return (
      (l = new Sh(l, t, a, c, s, d, b, g, i)),
      (t = 1),
      n === !0 && (t |= 24),
      (n = Ul(3, null, null, t)),
      (l.current = n),
      (n.stateNode = l),
      (t = nf()),
      t.refCount++,
      (l.pooledCache = t),
      t.refCount++,
      (n.memoizedState = { element: u, isDehydrated: a, cache: t }),
      sf(n),
      l
    );
  }
  function qd(l) {
    return l ? ((l = Ra), l) : Ra;
  }
  function Cd(l, t, a, u, e, n) {
    ((e = qd(e)),
      u.context === null ? (u.context = e) : (u.pendingContext = e),
      (u = jt(t)),
      (u.payload = { element: a }),
      (n = n === void 0 ? null : n),
      n !== null && (u.callback = n),
      (a = Kt(l, u, t)),
      a !== null && (Al(a, l, t), Vu(a, l, t)));
  }
  function r1(l, t) {
    if (((l = l.memoizedState), l !== null && l.dehydrated !== null)) {
      var a = l.retryLane;
      l.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Yf(l, t) {
    (r1(l, t), (l = l.alternate) && r1(l, t));
  }
  function Qd(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Aa(l, 67108864);
      (t !== null && Al(t, l, 67108864), Yf(l, 67108864));
    }
  }
  function w1(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Cl();
      t = Ji(t);
      var a = Aa(l, t);
      (a !== null && Al(a, l, t), Yf(l, t));
    }
  }
  var Cn = !0;
  function zh(l, t, a, u) {
    var e = O.T;
    O.T = null;
    var n = Z.p;
    try {
      ((Z.p = 2), Xf(l, t, a, u));
    } finally {
      ((Z.p = n), (O.T = e));
    }
  }
  function ph(l, t, a, u) {
    var e = O.T;
    O.T = null;
    var n = Z.p;
    try {
      ((Z.p = 8), Xf(l, t, a, u));
    } finally {
      ((Z.p = n), (O.T = e));
    }
  }
  function Xf(l, t, a, u) {
    if (Cn) {
      var e = xi(u);
      if (e === null) (Kc(l, t, u, Qn, a), W1(l, u));
      else if (Ah(e, l, t, a, u)) u.stopPropagation();
      else if ((W1(l, u), t & 4 && -1 < Th.indexOf(l))) {
        for (; e !== null;) {
          var n = du(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (((n = n.stateNode), n.current.memoizedState.isDehydrated)) {
                  var c = ca(n.pendingLanes);
                  if (c !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; c;) {
                      var s = 1 << (31 - ql(c));
                      ((i.entanglements[1] |= s), (c &= ~s));
                    }
                    (nt(n), (G & 6) === 0 && ((Mn = Bl() + 500), ge(0, !1)));
                  }
                }
                break;
              case 31:
              case 13:
                ((i = Aa(n, 2)), i !== null && Al(i, n, 2), wn(), Yf(n, 2));
            }
          if (((n = xi(u)), n === null && Kc(l, t, u, Qn, a), n === e)) break;
          e = n;
        }
        e !== null && u.stopPropagation();
      } else Kc(l, t, u, null, a);
    }
  }
  function xi(l) {
    return ((l = ki(l)), Gf(l));
  }
  var Qn = null;
  function Gf(l) {
    if (((Qn = null), (l = Xa(l)), l !== null)) {
      var t = fe(l);
      if (t === null) l = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((l = ls(t)), l !== null)) return l;
          l = null;
        } else if (a === 31) {
          if (((l = ts(t)), l !== null)) return l;
          l = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return ((Qn = l), null);
  }
  function Yd(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (iv()) {
          case ns:
            return 2;
          case cs:
            return 8;
          case sn:
          case fv:
            return 32;
          case is:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Li = !1,
    wt = null,
    Wt = null,
    kt = null,
    ce = new Map(),
    ie = new Map(),
    Yt = [],
    Th =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function W1(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        wt = null;
        break;
      case "dragenter":
      case "dragleave":
        Wt = null;
        break;
      case "mouseover":
      case "mouseout":
        kt = null;
        break;
      case "pointerover":
      case "pointerout":
        ce.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ie.delete(t.pointerId);
    }
  }
  function Uu(l, t, a, u, e, n) {
    return l === null || l.nativeEvent !== n
      ? ((l = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: u,
          nativeEvent: n,
          targetContainers: [e],
        }),
        t !== null && ((t = du(t)), t !== null && Qd(t)),
        l)
      : ((l.eventSystemFlags |= u),
        (t = l.targetContainers),
        e !== null && t.indexOf(e) === -1 && t.push(e),
        l);
  }
  function Ah(l, t, a, u, e) {
    switch (t) {
      case "focusin":
        return ((wt = Uu(wt, l, t, a, u, e)), !0);
      case "dragenter":
        return ((Wt = Uu(Wt, l, t, a, u, e)), !0);
      case "mouseover":
        return ((kt = Uu(kt, l, t, a, u, e)), !0);
      case "pointerover":
        var n = e.pointerId;
        return (ce.set(n, Uu(ce.get(n) || null, l, t, a, u, e)), !0);
      case "gotpointercapture":
        return (
          (n = e.pointerId),
          ie.set(n, Uu(ie.get(n) || null, l, t, a, u, e)),
          !0
        );
    }
    return !1;
  }
  function Xd(l) {
    var t = Xa(l.target);
    if (t !== null) {
      var a = fe(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = ls(a)), t !== null)) {
            ((l.blockedOn = t),
              _0(l.priority, function () {
                w1(a);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = ts(a)), t !== null)) {
            ((l.blockedOn = t),
              _0(l.priority, function () {
                w1(a);
              }));
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function en(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length;) {
      var a = xi(l.nativeEvent);
      if (a === null) {
        a = l.nativeEvent;
        var u = new a.constructor(a.type, a);
        ((ni = u), a.target.dispatchEvent(u), (ni = null));
      } else return ((t = du(a)), t !== null && Qd(t), (l.blockedOn = a), !1);
      t.shift();
    }
    return !0;
  }
  function k1(l, t, a) {
    en(l) && a.delete(t);
  }
  function Mh() {
    ((Li = !1),
      wt !== null && en(wt) && (wt = null),
      Wt !== null && en(Wt) && (Wt = null),
      kt !== null && en(kt) && (kt = null),
      ce.forEach(k1),
      ie.forEach(k1));
  }
  function Re(l, t) {
    l.blockedOn === t &&
      ((l.blockedOn = null),
      Li ||
        ((Li = !0),
        cl.unstable_scheduleCallback(cl.unstable_NormalPriority, Mh)));
  }
  var je = null;
  function F1(l) {
    je !== l &&
      ((je = l),
      cl.unstable_scheduleCallback(cl.unstable_NormalPriority, function () {
        je === l && (je = null);
        for (var t = 0; t < l.length; t += 3) {
          var a = l[t],
            u = l[t + 1],
            e = l[t + 2];
          if (typeof u != "function") {
            if (Gf(u || a) === null) continue;
            break;
          }
          var n = du(a);
          n !== null &&
            (l.splice(t, 3),
            (t -= 3),
            Ti(n, { pending: !0, data: e, method: a.method, action: u }, u, e));
        }
      }));
  }
  function su(l) {
    function t(s) {
      return Re(s, l);
    }
    (wt !== null && Re(wt, l),
      Wt !== null && Re(Wt, l),
      kt !== null && Re(kt, l),
      ce.forEach(t),
      ie.forEach(t));
    for (var a = 0; a < Yt.length; a++) {
      var u = Yt[a];
      u.blockedOn === l && (u.blockedOn = null);
    }
    for (; 0 < Yt.length && ((a = Yt[0]), a.blockedOn === null);)
      (Xd(a), a.blockedOn === null && Yt.shift());
    if (((a = (l.ownerDocument || l).$$reactFormReplay), a != null))
      for (u = 0; u < a.length; u += 3) {
        var e = a[u],
          n = a[u + 1],
          c = e[Ml] || null;
        if (typeof n == "function") c || F1(a);
        else if (c) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (((e = n), (c = n[Ml] || null))) i = c.formAction;
            else if (Gf(e) !== null) continue;
          } else i = c.action;
          (typeof i == "function" ? (a[u + 1] = i) : (a.splice(u, 3), (u -= 3)),
            F1(a));
        }
      }
  }
  function Gd() {
    function l(n) {
      n.canIntercept &&
        n.info === "react-transition" &&
        n.intercept({
          handler: function () {
            return new Promise(function (c) {
              return (e = c);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (e !== null && (e(), (e = null)), u || setTimeout(a, 20));
    }
    function a() {
      if (!u && !navigation.transition) {
        var n = navigation.currentEntry;
        n &&
          n.url != null &&
          navigation.navigate(n.url, {
            state: n.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var u = !1,
        e = null;
      return (
        navigation.addEventListener("navigate", l),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(a, 100),
        function () {
          ((u = !0),
            navigation.removeEventListener("navigate", l),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            e !== null && (e(), (e = null)));
        }
      );
    }
  }
  function Zf(l) {
    this._internalRoot = l;
  }
  Fn.prototype.render = Zf.prototype.render = function (l) {
    var t = this._internalRoot;
    if (t === null) throw Error(z(409));
    var a = t.current,
      u = Cl();
    Cd(a, u, l, t, null, null);
  };
  Fn.prototype.unmount = Zf.prototype.unmount = function () {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      (Cd(l.current, 2, null, l, null, null), wn(), (t[mu] = null));
    }
  };
  function Fn(l) {
    this._internalRoot = l;
  }
  Fn.prototype.unstable_scheduleHydration = function (l) {
    if (l) {
      var t = vs();
      l = { blockedOn: null, target: l, priority: t };
      for (var a = 0; a < Yt.length && t !== 0 && t < Yt[a].priority; a++);
      (Yt.splice(a, 0, l), a === 0 && Xd(l));
    }
  };
  var $1 = I1.version;
  if ($1 !== "19.2.6") throw Error(z(527, $1, "19.2.6"));
  Z.findDOMNode = function (l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function"
        ? Error(z(188))
        : ((l = Object.keys(l).join(",")), Error(z(268, l)));
    return (
      (l = lv(t)),
      (l = l !== null ? as(l) : null),
      (l = l === null ? null : l.stateNode),
      l
    );
  };
  var Nh = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: O,
    reconcilerVersion: "19.2.6",
  };
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
    ((Hu = __REACT_DEVTOOLS_GLOBAL_HOOK__), !Hu.isDisabled && Hu.supportsFiber)
  )
    try {
      ((se = Hu.inject(Nh)), (_l = Hu));
    } catch {}
  var Hu;
  $n.createRoot = function (l, t) {
    if (!P1(l)) throw Error(z(299));
    var a = !1,
      u = "",
      e = Um,
      n = Hm,
      c = Bm;
    return (
      t != null &&
        (t.unstable_strictMode === !0 && (a = !0),
        t.identifierPrefix !== void 0 && (u = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (e = t.onUncaughtError),
        t.onCaughtError !== void 0 && (n = t.onCaughtError),
        t.onRecoverableError !== void 0 && (c = t.onRecoverableError)),
      (t = _d(l, 1, !1, null, null, a, u, null, e, n, c, Gd)),
      (l[mu] = t.current),
      qf(l),
      new Zf(t)
    );
  };
  $n.hydrateRoot = function (l, t, a) {
    if (!P1(l)) throw Error(z(299));
    var u = !1,
      e = "",
      n = Um,
      c = Hm,
      i = Bm,
      s = null;
    return (
      a != null &&
        (a.unstable_strictMode === !0 && (u = !0),
        a.identifierPrefix !== void 0 && (e = a.identifierPrefix),
        a.onUncaughtError !== void 0 && (n = a.onUncaughtError),
        a.onCaughtError !== void 0 && (c = a.onCaughtError),
        a.onRecoverableError !== void 0 && (i = a.onRecoverableError),
        a.formState !== void 0 && (s = a.formState)),
      (t = _d(l, 1, !0, t, a ?? null, u, e, s, n, c, i, Gd)),
      (t.context = qd(null)),
      (a = t.current),
      (u = Cl()),
      (u = Ji(u)),
      (e = jt(u)),
      (e.callback = null),
      Kt(a, e, u),
      (a = u),
      (t.current.lanes = a),
      de(t, a),
      nt(t),
      (l[mu] = t.current),
      qf(l),
      new Fn(t)
    );
  };
  $n.version = "19.2.6";
});
var Ld = Ae((rh, xd) => {
  "use strict";
  function Vd() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vd);
      } catch (l) {
        console.error(l);
      }
  }
  (Vd(), (xd.exports = Zd()));
});
var Wd = Ut(Ld());
var C = Ut(Jf(), 1);
var W = Ut(Oa(), 1),
  Eh = {
    С: "M102 39Q108 4 60 4 Q2 1 4 69L4 182Q5 236 55 236Q105 236 105 184L104 148L64 148L64 183Q64 196 55 196Q46 196 46 184L46 58Q46 44 55 44Q64 44 64 58L64 88L103 88Z",
    М: "M3 233V6L51 6L68 93L88 6H134V234H96V124L79 208H58L41 124V233Z",
    Е: "M3 6H98V53H49V92H90V137H49V187H99V233H3Z",
    Ш: "M2 5H43V185H58V5H97V185H112V5H153V233H2Z",
    А: "M0 235L24 5H93L119 235H75L72 194H47L44 235Z M51 151H68L59 62Z",
    К: "M3 235V5H46V90L69 5H115L82 108L118 235H71L46 137V235Z",
    У: "M0 5H48L59 103L73 5H117L80 198Q74 237 37 237L6 236V191H26Q40 191 36 174Z",
    И: "M3 5H44V118L74 5H115V235H74V123L44 235H3Z",
  },
  Oh = [
    ["\u0421", 5, 33, -6],
    ["\u041C", 113, 19, -3],
    ["\u0415", 249, 8, -2],
    ["\u0428", 349, 3, -1],
    ["\u0410", 498, 0, 1],
    ["\u041A", 616, -2, -1],
    ["\u0423", 732, 5, 3],
    ["\u0428", 842, 10, 1],
    ["\u041A", 996, 23, 3],
    ["\u0418", 1114, 34, 6],
  ];
function Pn({ small: l = !1 }) {
  return (0, W.jsx)("svg", {
    className: l ? "miniLogo" : "logo",
    role: "img",
    "aria-label":
      "\u0421\u043C\u0435\u0448\u0430\u043A\u0443\u0448\u043A\u0438",
    viewBox: "-20 -15 1270 327",
    children: (0, W.jsx)("g", {
      strokeLinejoin: "round",
      fillRule: "evenodd",
      stroke: "#181411",
      children: [!0, !1].map((t) =>
        (0, W.jsx)(
          "g",
          {
            transform: t ? "translate(0 19)" : void 0,
            strokeWidth: t ? 37 : 16,
            fill: t ? "#181411" : "#fff9e8",
            children: Oh.map(([a, u, e, n], c) =>
              (0, W.jsx)(
                "path",
                {
                  d: Eh[a],
                  transform:
                    "translate(" + u + " " + e + ") rotate(" + n + " 56 119)",
                },
                c,
              ),
            ),
          },
          String(t),
        ),
      ),
    }),
  });
}
const {Stage,Arch}=createTheatre(C);
function pe({ side: l, mini: t = !1 }) {
  return (0, W.jsx)("div", {
    "aria-hidden": !0,
    className: "sprite " + l + (t ? " mini" : ""),
    children: [!t && W.jsx(Arch,{}),(0, W.jsx)("img", {
      src: "./mascot.png",
      alt: "",
      draggable: !1,
    })],
  });
}
function In({ className: l = "" }) {
  return (0, W.jsx)("svg", {
    "aria-hidden": !0,
    className: "star " + l,
    viewBox: "0 0 66 77",
    children: (0, W.jsx)("path", {
      d: "M34 4Q36 33 62 37Q37 40 32 73Q29 43 4 41Q29 33 34 4Z",
      stroke: "#171310",
      strokeWidth: "5",
      strokeLinejoin: "round",
      fill: "currentColor",
    }),
  });
}
function Rd() {
  return (0, W.jsxs)("div", {
    className: "doodles",
    "aria-hidden": !0,
    children: [
      (0, W.jsx)(In, { className: "s1" }),
      (0, W.jsx)(In, { className: "s2" }),
      (0, W.jsx)(In, { className: "s3" }),
      (0, W.jsx)(In, { className: "s4" }),
      (0, W.jsx)("svg", {
        className: "spiral",
        viewBox: "0 0 132 93",
        children: (0, W.jsx)("path", {
          d: "M4 71C29 55 68 61 84 41C108 10 54 -4 54 28C54 61 104 66 128 37",
          stroke: "currentColor",
          strokeWidth: "6",
          strokeLinecap: "round",
          fill: "none",
        }),
      }),
      (0, W.jsx)("svg", {
        className: "bolt",
        viewBox: "0 0 76 101",
        children: (0, W.jsx)("path", {
          d: "M42 5L7 58L34 53L20 97L70 35L41 40L68 6Z",
          fill: "#ff5c51",
          stroke: "#191411",
          strokeLinejoin: "round",
          strokeWidth: "5",
        }),
      }),
      (0, W.jsx)("svg", {
        className: "twist",
        viewBox: "0 0 101 60",
        children: (0, W.jsx)("path", {
          d: "M4 12L37 41L36 5L71 39L72 10L97 55",
          stroke: "currentColor",
          strokeWidth: "6",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          fill: "none",
        }),
      }),
    ],
  });
}
var Dh = [
  "#fe8063",
  "#ba9df8",
  "#7cdebe",
  "#ff9dc9",
  "#71cfff",
  "#ffb43d",
  "#a5d861",
  "#fa776f",
];
const playerInk = id => ["#85495f","#365f91","#426d50","#805b32","#73518e","#326c70","#9a493b","#555d35"][Number.isInteger(id)?id%8:0];
function clayShape(text, side) {
 const len = Array.isArray(text) ? text.join(" ").length : String(text || "").length;
 const n = Math.min(60,len);
 return {"--clay-radius": `${25+n%13}% ${18+n%17}% ${23+n%11}% ${17+n%19}% / ${19+n%11}% ${27+n%9}% ${18+n%13}% ${25+n%7}%`, "--clay-height": `${150+n*2.2}px`, "--clay-tilt": side ? "3deg" : "-3deg"};
}
function Dt({ id: l, avatar: t }) {
  let a = Number.isInteger(t) ? t : Number.isInteger(l) ? ((l % 8) + 8) % 8 : 0;
  return (0, W.jsx)("img", {
    className: "face",
    style: {"--face-delay": `${-(Number.isInteger(l)?l:0)*0.71}s`},
    src: "./avatars/" + (a + 1) + ".webp",
    alt: "",
    loading: "lazy",
    draggable: !1,
    "aria-hidden": !0,
  });
}
var f = Ut(Oa(), 1),
  Uh = (0, C.lazy)(() => import("./part-TYO6K2S2.js?v=stage25")),
  jd = (l) => {
    try {
      return ec(JSON.parse(zu(l, !0)));
    } catch {
      return ec(null);
    }
  },
  Jd = (0, C.lazy)(() => import("./part-XUBSIZS7.js")),
  Hh = "\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417",
  rd = (l) => String(l).replace(/(\d{3})(\d{3})/, "$1 $2"),
  Bh = (l) =>
    l === 3
      ? "\u0424\u0438\u043D\u0430\u043B"
      : "\u0420\u0430\u0443\u043D\u0434 " + l,
  Ea = (l, t) => l.users.find((a) => a.id === t),
  eventNames = [
    "Событие · Двойной сюрприз",
    "Событие · Маскот выбирает фаворита",
    "Событие · Следующая победа звучит громче",
    "Событие · Камбэк разрешён",
    "Событие · Голос решает всё",
    "Событие · Абсурдный режим активирован",
  ],
  modifierNames = {
    normal: "Обычная дуэль",
    double: "Модификатор · двойные очки",
    short: "Модификатор · короткий ответ",
    last: "Модификатор · последний голос",
  },
  eventTexts = [
    "Следующая дуэль начинается с комиксной вспышки.",
    "Маскот тайно выбрал любимую сторону.",
    "Победитель следующей дуэли получит особый звуковой акцент.",
    "Игрок с последнего места получает шанс на красивый камбэк.",
    "Последний голос будет показан с дополнительной паузой.",
    "В следующем задании особенно приветствуется абсурд.",
  ],
  Lf = (l, t = 75) => ({ "--wait": l * t + "ms" });
function yl({ children: l, className: t = "", icon: a, ...u }) {
  return (0, f.jsxs)("button", {
    className: "btn " + t,
    ...u,
    children: [
      a && (0, f.jsx)(a, { strokeWidth: 2.6 }),
      (0, f.jsx)("span", { children: l }),
    ],
  });
}
function Na({ icon: l, label: t, ...a }) {
  return (0, f.jsx)("button", {
    className: "roundBtn",
    "aria-label": t,
    title: t,
    ...a,
    children: (0, f.jsx)(l, { strokeWidth: 2.5 }),
  });
}
const {Invite, VoteMeter, AudiencePick} = stageComponents(C, f, Dt);
const {RoleSettings, PersonalInfo, HostRoles, RoleBoard, DuelBonuses} =
  roleComponents(C, Dt, xf, El, Jd, AudiencePick, gu);
function _h({ g: l }) {
  return (0, f.jsxs)("section", {
    className: "splash " + (l.mobile ? "manual" : ""),
    "aria-label":
      "\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E",
    children: [

      (0, f.jsxs)("div", {
        className: "hero",
        children: [
          (0, f.jsx)(pe, { side: "pepper" }),
          (0, f.jsxs)("div", {
            className: "menu",
            children: [
              (0, f.jsxs)("div", {
                className: "wordmark",
                children: [
                  (0, f.jsx)(Pn, {}),
                  (0, f.jsx)("div", {
                    className: "strap",
                    children:
                      "\u0411\u0438\u0442\u0432\u0430 \u0448\u0443\u0442\u043E\u043A",
                  }),
                ],
              }),
              (0, f.jsxs)("div", {
                className: "choices",
                children: [
                  (0, f.jsx)(yl, {
                    className: "dark",
                    icon: Pf,
                    disabled: l.busy,
                    onClick: () => l.act("create"),
                    children: l.busy
                      ? "\u0421\u043E\u0437\u0434\u0430\u0451\u043C\u2026"
                      : "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",
                  }),
                  (0, f.jsx)(yl, {
                    icon: ac,
                    disabled: l.busy,
                    onClick: () => l.setJoin(!0),
                    children:
                      "\u0412\u043E\u0439\u0442\u0438 \u043F\u043E \u043A\u043E\u0434\u0443",
                  }),
                ],
              }),
              (0, f.jsxs)("div", {
                className: "stats",
                children: [
                  (0, f.jsxs)("span", {
                    children: [
                      (0, f.jsx)(Su, {}),
                      "4, 6 или 8 игроков",
                    ],
                  }),
                  (0, f.jsx)("i", {}),
                  (0, f.jsxs)("span", {
                    children: [
                      (0, f.jsx)(rf, {}),
                      "20\u201330 \u043C\u0438\u043D",
                    ],
                  }),
                  (0, f.jsx)("i", {}),
                  (0, f.jsx)("span", { children: "18+" }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
let joinErrorAudio;
function unlockJoinErrorAudio() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    joinErrorAudio ||= new AudioCtor();
    if (joinErrorAudio.state === "suspended") joinErrorAudio.resume().catch(()=>{});
  } catch {}
}
function playJoinErrorAudio() {
  try {
    const ctx = joinErrorAudio;
    if (!ctx || ctx.state !== "running" || document.hidden) return;
    [440,290].forEach((frequency,index)=>{
      const start=ctx.currentTime+index*.13;
      const tone=ctx.createOscillator(), gain=ctx.createGain();
      tone.type="triangle"; tone.frequency.value=frequency;
      gain.gain.setValueAtTime(.001,start);
      gain.gain.exponentialRampToValueAtTime(.16,start+.025);
      gain.gain.exponentialRampToValueAtTime(.001,start+.12);
      tone.connect(gain);gain.connect(ctx.destination);
      tone.start(start);tone.stop(start+.13);
      tone.onended=()=>{tone.disconnect();gain.disconnect();};
    });
  } catch {}
}
function qh({ g: l }) {
  let [t, a] = (0, C.useState)(invitationCode),
    [u, e] = (0, C.useState)(""),
    [n, c] = (0, C.useState)(() => {
      let i = zu("avatar", !0),
        s = Number(i);
      return i !== null && /^\d+$/.test(i) && s >= 0 && s < 8 ? s : null;
    });
  const [taken,setTaken]=C.useState([]);
  C.useEffect(()=>{
    if(l.busy) return;
    if(t.length!==6){setTaken([]);return;}
    let stopped=false,timer,abort;
    async function check(){
      const ctrl=new AbortController();
      abort=setTimeout(()=>ctrl.abort(),4500);
      try {
        const ids=await seats(t,ctrl.signal);
        if(!stopped && ids){setTaken(ids);c(old=>ids.includes(old)?null:old);}
      } catch {} finally {
        clearTimeout(abort);
        if(!stopped) timer=setTimeout(check,1600);
      }
    }
    check();
    return ()=>{stopped=true;clearTimeout(timer);};
  },[t,l.busy]);
  return (
    (0, C.useEffect)(() => e(zu("name", !0) || ""), []),
    (0, f.jsxs)("section", {
      className: "joinView panel",
      children: [
        (0, f.jsx)(Pn, { small: !0 }),
        (0, f.jsx)("h1", {
          children:
            "\u0412\u043e\u0439\u0442\u0438 \u0432 \u0438\u0433\u0440\u0443",
        }),
        (0, f.jsx)("p", {
          className: "age",
          children:
            "18+ · \u0427\u0451\u0440\u043d\u044b\u0439 \u044e\u043c\u043e\u0440 \u0438 \u0432\u0437\u0440\u043e\u0441\u043b\u044b\u0435 \u0442\u0435\u043c\u044b",
        }),
        (0, f.jsxs)("form", {
          onSubmit: (s) => {
            (s.preventDefault(), unlockJoinErrorAudio(),
              !l.busy &&
                n !== null &&
                (o0("avatar", String(n), !0),
                l.act("join", { code: t, name: u.trim(), avatar: n })));
          },
          children: [
            (0, f.jsxs)("label", {
              children: [
                "\u041a\u043e\u0434 \u0441 \u043e\u0431\u0449\u0435\u0433\u043e \u044d\u043a\u0440\u0430\u043d\u0430",
                (0, f.jsx)("input", {
                  "aria-label":
                    "\u041a\u043e\u0434 \u043a\u043e\u043c\u043d\u0430\u0442\u044b",
                  className: "codeField",
                  name: "code",
                  type: "text",
                  inputMode: "numeric",
                  pattern: "[0-9]{6}",
                  autoComplete: "off",
                  placeholder: "000000",
                  required: !0,
                  value: t,
                  onChange: (s) =>
                    a(s.target.value.replace(/\D/g, "").slice(0, 6)),
                }),
              ],
            }),
            (0, f.jsxs)("label", {
              children: [
                "\u0422\u0432\u043e\u0451 \u0438\u043c\u044f",
                (0, f.jsx)("input", {
                  name: "name",
                  autoComplete: "off",
                  maxLength: 16,
                  required: !0,
                  placeholder:
                    "\u041a\u0430\u043a \u0442\u0435\u0431\u044f \u043f\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u0438\u0442\u044c?",
                  value: u,
                  onChange: (s) => e(s.target.value),
                }),
              ],
            }),
            (0, f.jsx)("p", {
              className: "avatarPrompt",
              children:
                "\u0412\u044b\u0431\u0435\u0440\u0438 \u0441\u0432\u043e\u044e \u0430\u0432\u0430\u0442\u0430\u0440\u043a\u0443",
            }),
            (0, f.jsx)("div", {
              className: "avatarPicker",
              role: "radiogroup",
              "aria-label": "\u0410\u0432\u0430\u0442\u0430\u0440\u043a\u0438",
              children: Array.from({ length: 8 }, (s, i) =>
                (0, f.jsx)(
                  "button",
                  {
                    type: "button",
                    disabled:taken.includes(i), title:taken.includes(i)?"Занято":undefined,
                    className: "avatarChoice" + (n === i ? " selected" : ""),
                    "aria-pressed": n === i,
                    onClick: () => c(i),
                    children: (0, f.jsx)("img", {
                      src: "./avatars/" + (i + 1) + ".webp",
                      alt: "\u0410\u0432\u0430\u0442\u0430\u0440 " + (i + 1),
                      draggable: !1,
                    }),
                  },
                  i,
                ),
              ),
            }),
            (0, f.jsx)("p", {
              className: "avatarHint",
              children:
                "\u0410\u0432\u0430\u0442\u0430\u0440\u043a\u0430 \u0437\u0430\u043d\u0438\u043c\u0430\u0435\u0442\u0441\u044f \u043e\u0434\u043d\u0438\u043c \u0438\u0433\u0440\u043e\u043a\u043e\u043c",
            }),
            (0, f.jsx)(yl, {
              icon: ac,
              className: "dark",
              type: "submit",
              disabled: l.busy || t.length !== 6 || !u.trim() || n === null,
              children: l.busy
                ? "\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u043c\u0441\u044f…"
                : "\u0412\u043e\u0439\u0442\u0438 \u0432 \u043a\u043e\u043c\u043d\u0430\u0442\u0443",
            }),
          ],
        }),
        (0, f.jsx)("button", {
          className: "plain",
          disabled: l.busy,
          onClick: () => l.setJoin(!1),
          children: l.mobile
            ? "\u042f \u0432\u0435\u0434\u0443\u0449\u0438\u0439 · \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043c\u0435\u043d\u044e"
            : "\u041d\u0430\u0437\u0430\u0434 \u0432 \u043c\u0435\u043d\u044e",
        }),
      ],
    })
  );
}
function Ch({ s: l, ask: t }) {
  let a = l.me === null,
    u = l.phase === "lobby";
  return (0, f.jsx)("div", {
    className: "roster " + (u ? "" : "writing"),
    children: Array.from({ length: 8 }, (e, n) => {
      let c = Ea(l, n);
      return c
        ? (0, f.jsxs)(
            "div",
            {
              className: "slot filled " + (c.ready ? "ready" : ""),
              style: { "--seat": Dh[c.avatar], "--player-ink": playerInk(c.id) },
              children: [
                (0, f.jsx)(Dt, { id: n, avatar: c.avatar }),
                (0, f.jsxs)("b", {
                  children: [c.name, l.me === n ? " (\u0442\u044B)" : ""],
                }),
                a &&
                  u &&
                  (0, f.jsx)("button", {
                    className: "remove",
                    title:
                      "\u0412\u044B\u0433\u043D\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u0430 " +
                      c.name,
                    "aria-label":
                      "\u0412\u044B\u0433\u043D\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u0430 " +
                      c.name,
                    onClick: () => t({ type: "kick", name: c.name, id: n }),
                    children: (0, f.jsx)(uc, { size: 18 }),
                  }),
                !u &&
                  (c.ready
                    ? (0, f.jsx)(ua, { size: 24 })
                    : (0, f.jsx)("span", {
                        className: "ellipsis",
                        children: "\u2022\u2022\u2022",
                      })),
              ],
            },
            c.name + n,
          )
        : u
          ? (0, f.jsxs)(
              "div",
              {
                className: "slot empty",
                children: [
                  (0, f.jsx)(Su, {}),
                  "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",
                ],
              },
              "empty" + n,
            )
          : null;
    }),
  });
}
function Qh({ g: l, ask: t }) {
  let a = l.room,
    u = a.users.length,
    e = a.me === null,
    [n, c] = (0, C.useState)(!1),
    [i, s] = (0, C.useState)(() => jd("disabled")),
    [d, b] = (0, C.useState)(() => {
      try {
        return v0(JSON.parse(zu("changes", !0)));
      } catch {
        return {};
      }
    }),
    g = jd("history"),
    o = Math.max(u, 4),
    counts = nc(i, d),
    mixedCount = counts[0] + counts[1],
    y = mixedCount < 2*o ? 0 : counts[2] < o ? 2 : -1,
    A = mixedCount < 16 || counts[2] < 8;
  const [roleOptions, setRoleOptions] = C.useState(readOptions);
  const [roleMenu, openRoles] = C.useState(false);
  const neededRoles = o + o%2;
  const tooFewRoles = roleOptions.enabled && roleOptions.pool.length < neededRoles;
  if (!e) {
    return (0, f.jsx)("section", {
      className: "game lobby mobileLobbyWait",
      children: (0, f.jsx)("button", {
        className: "btn dark waitingPill",
        disabled: true,
        children: "Ждём старта",
      }),
    });
  }
  return (0, f.jsxs)("section", {
    className: "game lobby",
    children: [
      e
        ? f.jsx(Invite, {code:a.code})
        : (0, f.jsxs)(f.Fragment, {
            children: [
              (0, f.jsxs)("span", {
                className: "tag",
                children: [
                  (0, f.jsx)(ua, {}),
                  "\u0422\u044B \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435",
                ],
              }),
              (0, f.jsx)("h1", {
                children:
                  "\u0416\u0434\u0451\u043C \u0441\u0442\u0430\u0440\u0442\u0430!",
              }),
            ],
          }),
      (0, f.jsxs)("div", {
        className: "rowtitle",
        children: [
          (0, f.jsx)(Su, {}),
          u,
          " \u0438\u0437 8 \u0438\u0433\u0440\u043E\u043A\u043E\u0432",
        ],
      }),
      (0, f.jsx)(Ch, { s: a, ask: t }),
      e && Number.isInteger(a.eventId) && (0, f.jsxs)("div", {
        className: "eventCard",
        children: [
          (0, f.jsx)("strong", { children: eventNames[a.eventId] || eventNames[0] }),
          (0, f.jsx)("span", { children: eventTexts[a.eventId] || eventTexts[0] }),
        ],
      }),
      e && f.jsxs("label", {className:"hint special-toggle special-locked",title:"Временно недоступно",children:[
        f.jsx("input",{type:"checkbox",checked:false,disabled:true}),
        " Спецрежим во втором раунде · Скоро"
      ]}),
      e
        ? (0, f.jsxs)("div", {
            className: "actions",
            children: [
              (0, f.jsx)(yl, {
                className: "small",
                icon: Wf,
                onClick: () => c(!0),
                children: "\u0412\u043E\u043F\u0440\u043E\u0441\u044B",
              }),
              f.jsxs("button",{type:"button",className:"btn small rk-trigger",
                "aria-haspopup":"dialog", "aria-label":"Роли", onClick:()=>openRoles(true),
                children:[f.jsx("span",{"aria-hidden":true,children:"🎭"}),"Роли",
                  f.jsx("span",{className:"rk-count"+(tooFewRoles?" rk-bad":""),children:roleOptions.enabled ? roleOptions.pool.length:"выкл."})]}),
              (0, f.jsx)(yl, {
                className: "dark",
                icon: l0,
                disabled: ![4, 6, 8].includes(u) || l.busy || y >= 0 || tooFewRoles,
                onClick: () =>
                  l.act("start", { disabled: i, history: g, changes: d, specialRound: false,
                    rolesEnabled:roleOptions.enabled,enabledRoles:roleOptions.pool }),
                children:
                  "\u041D\u0430\u0447\u0430\u0442\u044C \u0438\u0433\u0440\u0443",
              }),
            ],
          })
        : (0, f.jsx)("p", {
            children:
              "\u0418\u0433\u0440\u0430 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u0439 \u043D\u0430\u0436\u043C\u0451\u0442 \xAB\u041D\u0430\u0447\u0430\u0442\u044C \u0438\u0433\u0440\u0443\xBB.",
          }),
      e && roleMenu && f.jsx(RoleSettings,{options:roleOptions,setOptions:setRoleOptions,
        needed:neededRoles,onClose:()=>openRoles(false)}),
      e && tooFewRoles && f.jsx("p",{className:"rk-warning",role:"alert",
        children:"Ролей не хватает. Включи ещё "+(neededRoles-roleOptions.pool.length)+" или выключи роли для всей партии."}),
      e &&
        n &&
        (0, f.jsx)(C.Suspense, {
          fallback: (0, f.jsx)("div", {
            className: "status",
            children:
              "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0432\u043E\u043F\u0440\u043E\u0441\u044B\u2026",
          }),
          children: (0, f.jsx)(Uh, {
            changes: d,
            setChanges: b,
            disabled: i,
            history: g,
            onUpdate: s,
            close: () => c(!1),
            needed: o,
          }),
        }),
      e && !tooFewRoles &&
        (0, f.jsx)("p", {
          className: "hint",
          children: u < 4 ? "Минимум игроков — 4. Нужно ещё " + (4-u) + "." : u % 2 !== 0 ? "Нужно чётное количество игроков: 4, 6 или 8." : y >= 0 ? (y === 0 ? "Для раундов 1 и 2 включи всего " + (2*o) + " заданий или больше." : "Для финала включи хотя бы " + o + " заданий.") : "Можно начинать! Допустимое количество игроков: 4, 6 или 8.",
        }),
    ],
  });
}
function Vf({ s: l }) {
  return (0, f.jsxs)("div", {
    className: "topline",
    children: [
      (0, f.jsxs)("span", {
        className: "tag",
        children: [Bh(l.round), l.round > 1 ? " \xD7" + l.round : ""],
      }),
      l.modifier && l.modifier !== "normal" &&
        (0, f.jsx)("span", {
          className: "tag modifierTag",
          children: modifierNames[l.modifier] || "Особое правило",
        }),
      l.round===2 && l.extraMode &&
        (0, f.jsx)("span", {
          className: "tag modeTag",
          children: l.extraMode === "news" ? "Новостной раунд" : l.extraMode === "chain" ? "Цепочка ответов" : "Есть нюанс",
        }),
      l.n &&
        (0, f.jsxs)("span", {
          className: "duel",
          children: ["\u0414\u0443\u044D\u043B\u044C ", l.n, " / ", l.total],
        }),
    ],
  });
}
function wd({ g: l, ask: t }) {
  let a = l.room;
  return (0, f.jsx)("div", {
    className: "actions",
    children: (0, f.jsx)(yl, {
      className: "small dark",
      disabled: l.busy,
      onClick: () => t({ type: "next", step: a.step }),
      children:
        a.phase === "vote"
          ? "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435"
          : "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442\u044B",
    }),
  });
}
function Yh({ g: l, job: t, num: a }) {
  let u = l.room,
    e = "draft:" + u.code + ":" + u.me + ":" + u.step + ":" + t.index,
    n = u.round === 3,
    chain = u.extraMode === "chain",
    c = n ? 3 : 1,
    [i, s] = (0, C.useState)(() =>
      Array.from({ length: c }, (g, o) => (zu(e + ":" + o, !0) || "").slice(0,n ? 20 : 30)),
    ),
    d = i.every((g) => g.trim());
  function b(g, o) {
    (o0(e + ":" + g, o, !0), s(i.map((y, A) => (g === A ? o : y))));
  }
  return (0, f.jsxs)("form", {
    className: "compose",
    onSubmit: (g) => {
      (g.preventDefault(),
        !l.busy &&
          d &&
          l.act("answer", { index: t.index, text: n ? i : i[0] }));
    },
    children: [
      f.jsx("div",{className:"round-print",children:"Раунд "+u.round+"  /  Вопрос "+((u.jobs?.findIndex(j=>j.index===t.index)??0)+1)+" из "+(u.jobs?.length||2)}),
      (0, f.jsx)("h2", { children: t.prompt }),
      n
        ? (0, f.jsxs)(f.Fragment, {
            children: [
              i.map((g, o) =>
                f.jsxs("div", {children:[f.jsx("input",
                  {
                    value: g,
                    onChange: (y) => b(o, y.target.value),
                    "aria-label": "\u0427\u0430\u0441\u0442\u044C " + (o + 1),
                    placeholder:(o+1)+". Ответ...",
                    maxLength: 20,
                    required: !0,
                  }), f.jsx("p",{className:"count",children:g.length+" / 20"})]},o),
              ),
            ],
          })
        : (0, f.jsxs)(f.Fragment, {
            children: [
              chain && t.previous && (0, f.jsxs)("div", { className: "chainSeed", children: [(0, f.jsx)("b", { children: "Предыдущая часть" }), (0, f.jsx)("span", { children: t.previous })] }),
              (0, f.jsx)("textarea", {
                maxLength: 30,
                "aria-label":
                  "\u0422\u0432\u043E\u0439 \u043E\u0442\u0432\u0435\u0442",
                placeholder: "Впиши свою шутку…",
                value: i[0],
                onChange: (g) => b(0, g.target.value),
              }),
              (0, f.jsxs)("p", {
                className: "count",
                children: [i[0].length, " / 30"],
              }),
            ],
          }),
      (0, f.jsx)(yl, {
        icon: u0,
        type: "submit",
        className: "dark",
        disabled: !d || l.busy,
        children: l.busy
          ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u2026"
          : "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
      }),
    ],
  });
}
function Xh({ g: l, ask: t }) {
  let a = l.room,
    u = a.me === null,
    e = a.jobs?.find((n) => !n.text);
  return (0, f.jsxs)("section", {
    className: "game write",
    children: [
      (0, f.jsx)(Vf, { s: a }),
      u
        ? (0, f.jsxs)(f.Fragment, {
            children: [
              (0, f.jsx)("h1", {
                children: [
                  "\u0412\u0440\u0435\u043C\u044F \u0448\u0443\u0442\u0438\u0442\u044C!",
                  "Второй раунд!",
                  "\u0428\u0443\u0442\u043A\u0430 \u0432 \u0442\u0440\u0438 \u0445\u043E\u0434\u0430!",
                ][a.round - 1],
              }),
              (0, f.jsx)("p", {
                children: [
                  "Ответьте на вопрос или продолжите фразу на телефоне.",
                  "Придумайте смешные ответы. За голоса и победу — двойные очки.",
                  "\u0414\u0432\u0430 \u0432\u043E\u043F\u0440\u043E\u0441\u0430. \u041F\u043E \u0442\u0440\u0438 \u0447\u0430\u0441\u0442\u0438 \u0432 \u043A\u0430\u0436\u0434\u043E\u043C \u043E\u0442\u0432\u0435\u0442\u0435. \u0412\u0441\u0435 \u043E\u0447\u043A\u0438 \u0443\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442\u0441\u044F!",
                ][a.round - 1],
              }),
              (0, f.jsx)(Kd, { s: a }),
              (0, f.jsx)(wd, { g: l, ask: t }),
            ],
          })
        : e
          ? (0, f.jsx)(
              Yh,
              { g: l, job: e, num: a.jobs.indexOf(e) + 1 },
              e.index,
            )
          : (0, f.jsxs)(f.Fragment, {
              children: [
                (0, f.jsx)("div", {
                  className: "signed",
                  children: (0, f.jsx)(ua, { size: 52 }),
                }),
                (0, f.jsx)("h1", {
                  children: "\u041F\u0440\u0438\u043D\u044F\u0442\u043E!",
                }),
                (0, f.jsx)("p", {
                  role: "status",
                  children:
                    "\u0416\u0434\u0451\u043C \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0445.",
                }),
                (0, f.jsx)(Kd, { s: a }),
              ],
            }),
    ],
  });
}
function Gh({ parts: l }) {
  return (0, f.jsx)("span", {
    className: "trio",
    children: l.map((t, a) =>
      (0, f.jsxs)(
        "span",
        {
          className: "part",
          style: Lf(a, 1e3),
          children: [
            (0, f.jsx)("i", { children: a + 1 }),
            (0, f.jsx)("span", { children: t }),
          ],
        },
        a,
      ),
    ),
  });
}
function Zh(l) {
  if (l.phase !== "reveal") return [];
  let t = l.variants.map((u) =>
      u.voters.map((e) => ({ id: e, side: u.index })),
    ),
    a = [];
  for (let u = 0; u < Math.max(...t.map(row=>row.length)); u++)
    for (let e = 0; e < 2; e++) {
      let n = t[(e + l.n) % 2][u];
      n && a.push(n);
    }
  return a;
}
function Vh({ g: l, ask: t }) {
  let a = l.room,
    [u, e] = (0, C.useState)(0),
    [n, c] = (0, C.useState)(!1),
    [i, s] = (0, C.useState)(!1),
    d = Zh(a),
    b = a.variants?.find((H) => H.gift > 0),
    [g, o] = (0, C.useState)(!1),
    [y, A] = (0, C.useState)(!1);
  const hasBonuses = a.phase==="reveal" && a.me===null && Object.values(a.bonuses || {}).some(Boolean);
  const parcels=a.parcels||[];
  const [passing,pass]=C.useState(null);
  const [bonusStep, advanceBonus] = C.useState(0);
  const giftTotal = b ? a.variants.reduce((sum, item) => sum + (item.count || 0), 0) : 0;
  const giftPercent = b && giftTotal ? Math.round((b.count * 100) / giftTotal) : GIFT_THRESHOLD;
  const giftText = b ? (Array.isArray(b.text) ? b.text.join(" ") : b.text) : "";
  if (
    ((0, C.useEffect)(() => {
      let H = [],
        Wl = (Xl, ct) => H.push(setTimeout(ct, Xl));
      const afterGift=(b ? 5800 : 3740) + d.length*500;
      const showAt=afterGift+parcels.length*2650;
      parcels.forEach((parcel,index)=>Wl(afterGift+index*2650,()=>{pass(parcel);El("gift");}));
      if(parcels.length)Wl(showAt,()=>{pass(null);if(!hasBonuses){o(false);advanceBonus(3);}});
      if (hasBonuses) {
        Wl(showAt,()=>{advanceBonus(1); El("gift");});
        Wl(showAt+1120,()=>{advanceBonus(2); El("points");});
      }
      if (a.phase === "vote" && a.me === null)
        for (let Xl = 0; Xl < 2; Xl++) Wl(380 + Xl * 650, () => El("landing", Xl, Xl));
      if (a.phase === "reveal" && a.me === null) for (let Xl = 0; Xl < 3; Xl++) Wl(480 + Xl * 1e3, () => El("beat", Xl));
      return (
        a.phase === "reveal" &&
          (d.forEach(({ side: Xl }, ct) =>
            Wl(600 + 500 * ct, () => {
              (e(ct + 1), a.me === null && El("voter", ct, Xl));
            }),
          ),
          Wl(350 + d.length * 500, () => {
            a.me === null && El("suspense");
          }),
          Wl(1230 + d.length * 500, () => {
            (c(!0),
              a.me === null &&
                El(
                  a.variants[0].points === a.variants[1].points ? "tie" : "win",
                ));
          })),
        a.phase === "reveal" &&
          Wl(2330 + d.length * 500, () => {
            (s(!0), a.me === null && El("points"));
          }),
        b &&
          (Wl(3130 + d.length * 500, () => {
            (o(!0), a.me === null && El("gift"));
          }),
          Wl(4250 + d.length * 500, () => {
            (A(!0), a.me === null && El("points"));
          })),
        () => H.forEach(clearTimeout)
      );
    }, [a.step]),
    l.room.phase === "show" && l.room.me !== null)
  )
    return (0, f.jsxs)("section", {
      className: "game",
      children: [
        (0, f.jsx)(Vf, { s: l.room }),
        (0, f.jsx)("h2", { children: l.room.prompt }),
        (0, f.jsx)("p", {
          children:
            "\u0421\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u043E\u0431\u0449\u0438\u0439 \u044D\u043A\u0440\u0430\u043D. \u0421\u043A\u043E\u0440\u043E \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0442\u044C!",
        }),
      ],
    });
  let p = l.room,
    B = p.me === null,
    v = p.phase === "reveal",
    m = p.round === 3 || p.extraMode === "chain",
    h = Math.max(0, ...p.variants.map((H) => H.count || 0)),
    S = p.variants.filter((H) => H.text).length === 1,
    T = p.choice !== null,
    N = p.canVote && !T && !v,
    M = p.n === p.total,
    E = p.phase === "show",
    D = p.variants[0].count === p.variants[1].count,
    Q = v && p.variants.find((H) => H.points > 0 && (S || H.count === h)),
    Il = S
      ? "\u041F\u043E\u0431\u0435\u0434\u0430 \u0431\u0435\u0437 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430"
      : h
        ? D
          ? "\u041D\u0438\u0447\u044C\u044F!"
          : Q
            ? Ea(p, Q.id).name +
              " \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442!"
            : ""
        : "\u041D\u0435\u0442 \u0433\u043E\u043B\u043E\u0441\u043E\u0432";
  return (0, f.jsxs)("section", {
    className:
      "game voting " +
      ((g || passing || bonusStep===1 || bonusStep===2) ? "rk-feature " : "") +
      (v ? "revealed " : "") + (p.phase === "vote" ? "landing-stage " : "") +
      (v && u === d.length && !n ? "tension " : "") +
      (m ? "triple " : "") +
      (E ? "unfold " + (l.questionLift ? "question-lift" : "question-only") : ""),
    children: [
      (0, f.jsx)(Vf, { s: p }),
      (0, f.jsx)("h2", { className: "prompt", children: p.prompt }),
      !B &&
        !v &&
        (0, f.jsx)("p", {
          className: "yourVote",
          children: T
            ? "\u0413\u043E\u043B\u043E\u0441 \u043F\u0440\u0438\u043D\u044F\u0442!"
            : N
              ? p.users.length === 2
                ? "\u041E\u0446\u0435\u043D\u0438 \u0448\u0443\u0442\u043A\u0443 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430"
                : "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0430\u043C\u0443\u044E \u0441\u043C\u0435\u0448\u043D\u0443\u044E \u0448\u0443\u0442\u043A\u0443"
              : "\u0422\u0432\u043E\u044F \u0434\u0443\u044D\u043B\u044C. \u0413\u043E\u043B\u043E\u0441\u0443\u044E\u0442 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435!",
        }),
      !E && !g && !passing && bonusStep!==1 && bonusStep!==2 && (0, f.jsx)("div", {
        className: "versus",
        children: p.variants.map((H, Wl) => {
          let Xl = d.slice(0, u).filter((aa) => aa.side === Wl),
            ct = p.variants.reduce((aa, Fd) => aa + (Fd.count || 0), 0),
            jf = ct
              ? Wl === 0
                ? Math.round((H.count * 100) / ct)
                : 100 - Math.round((p.variants[0].count * 100) / ct)
              : null,
            Kf =
              n &&
              v &&
              ((h > 0 && H.count === h && !D) || (S && H.text && H.points)),
            Te = N && !H.mine && !!H.text;
          return (0, f.jsxs)(
            Te ? "button" : "div",
            {
              style: {...Lf(Wl, 1000), ...clayShape(H.text,Wl)},
              className:
                "bubble " +
                (Kf ? "winner " : "") +
                (H.mine ? "mine " : "") +
                (p.choice === H.index ? "chosen " : "") +
                (Te ? "selectable" : ""),
              ...(Te
                ? {
                    disabled: l.busy,
                    onClick: () => l.act("vote", { index: H.index }),
                  }
                : {}),
              children: [
                Kf &&
                  (0, f.jsx)("span", {
                    className: "crown",
                    children: (0, f.jsx)(gu, { size: 29, strokeWidth: 2.6 }),
                  }),
                (0, f.jsxs)("span", {
                  className: "letter",
                  children: [
                    Hh[H.index],
                    p.choice === H.index && (0, f.jsx)(ua, { size: 18 }),
                  ],
                }),
                (0, f.jsx)("span", {
                  className: "answer",
                  children: Array.isArray(H.text)
                    ? (0, f.jsx)(Gh, { parts: H.text })
                    : H.text ||
                      "[\u041D\u0435 \u0443\u0441\u043F\u0435\u043B \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u0442\u044C]",
                }),
                Te &&
                  p.users.length === 2 &&
                  (0, f.jsx)("span", {
                    className: "duoLike",
                    children: "\u0421\u043C\u0435\u0448\u043D\u043E!",
                  }),
                v
                  ? (0, f.jsxs)(f.Fragment, {
                      children: [
                        (0, f.jsxs)("div", {
                          className: "author",
                          children: [
                            (0, f.jsx)(Dt, {
                              id: H.id,
                              avatar: Ea(p, H.id)?.avatar,
                            }),
                            (0, f.jsx)("strong", {
                              style: {color:playerInk(H.id)},
                              children: Ea(p, H.id).name,
                            }),
                            (0, f.jsxs)("span", {
                              children: [
                                Xl.length,
                                " ",
                                (0, f.jsx)("span", {
                                  className: "voteLabel",
                                  children: "\u0433\u043E\u043B.",
                                }),
                              ],
                            }),
                            i &&
                              (0, f.jsxs)("span", {
                                className: "payment",
                                children: [
                                  jf !== null &&
                                    (0, f.jsxs)("em", { children: [jf, "%"] }),
                                  (0, f.jsxs)(
                                    "b",
                                    {
                                      children: [
                                        "+",
                                        H.gift && g
                                          ? (0, f.jsx)(xf, {
                                              from: H.points - H.gift,
                                              to: H.points,
                                            })
                                          : H.points - (H.gift || 0),
                                      ],
                                    },
                                    H.gift && g ? "gift" : "base",
                                  ),
                                ],
                              }),
                          ],
                        }),
                        (0, f.jsxs)("div", {
                          className: "voters",
                          children: [
                            Xl.map(({ id: aa }) =>
                              (0, f.jsxs)(
                                "span",
                                {
                                  children: [
                                    aa==="shako" ? f.jsx("img",{className:"face",src:"./mascot.png",alt:""}) : (0, f.jsx)(Dt, {
                                      id: aa,
                                      avatar: Ea(p, aa)?.avatar,
                                    }),
                                    aa==="shako"?"Шако":Ea(p, aa).name,
                                  ],
                                },
                                aa,
                              ),
                            ),
                            n &&
                              Xl.length === 0 &&
                              (0, f.jsx)("span", {
                                children:
                                  "\u041D\u0435\u0442 \u0433\u043E\u043B\u043E\u0441\u043E\u0432",
                              }),
                          ],
                        }),
                      ],
                    })
                  : H.mine &&
                    (0, f.jsx)("span", {
                      className: "own",
                      children:
                        "\u0422\u0432\u043E\u0439 \u043E\u0442\u0432\u0435\u0442",
                    }),
              ],
            },
            H.index,
          );
        }),
      }),
      N &&
        p.users.length === 2 &&
        (0, f.jsx)(yl, {
          disabled: l.busy,
          onClick: () => l.act("vote", { index: -1 }),
          children: "\u041F\u0430\u0441",
        }),
      E
        ? (0, f.jsx)("p", {
            className: "rowtitle stageCue",
            role: "status",
            children:
              "Приготовьтесь… сейчас начнётся голосование",
          })
        : v
          ? (0, f.jsxs)(f.Fragment, {
              children: [
                B &&
                  n &&
                  Q &&
                  (!D || S) &&
                  (0, f.jsx)(C.Suspense, {
                    fallback: null,
                    children: (0, f.jsx)(Jd, { phase: "reveal", step: p.step }),
                  }),
                passing || bonusStep===1 || bonusStep===2
                  ? f.jsx(DuelBonuses,{room:p,passing,showTotal:bonusStep===2},passing?.team?"team":passing?"transfer":"bonus")
                  : g && b
                  ? (0, f.jsxs)("div", {
                      className: "giftLine",
                      role: "status",
                      children: [
                        (0, f.jsx)("div", {
                          className: "giftLineTitle",
                          children: "Рассмешил Шако",
                        }),
                        (0, f.jsxs)("div", {
                          className: "giftStage",
                          children: [
                            (0, f.jsxs)("div", {
                              className: "giftGiver",
                              children: [
                                (0, f.jsx)(Dt, {
                                  id: b.giver,
                                  avatar: Ea(p, b.giver)?.avatar,
                                }),
                                (0, f.jsx)("strong", {
                                  children: Ea(p, b.giver).name,
                                }),
                                (0, f.jsx)("span", {
                                  children: "дарит бонус",
                                }),
                              ],
                            }),
                            (0, f.jsxs)("div", {
                              className: "giftAnswerCard",
                              children: [
                                (0, f.jsx)("span", {
                                  className: "giftAnswer",
                                  children: giftText || "[без ответа]",
                                }),
                                (0, f.jsxs)("div", {
                                  className: "giftAuthor",
                                  children: [
                                    (0, f.jsx)(Dt, {
                                      id: b.id,
                                      avatar: Ea(p, b.id)?.avatar,
                                    }),
                                    (0, f.jsx)("strong", {
                                      style: {color:playerInk(b.id)},
                                      children: Ea(p, b.id).name,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, f.jsx)("strong", {
                              className: "giftPercent",
                              children: [giftPercent, "%"],
                            }),
                          ],
                        }),
                        (0, f.jsxs)("div", {
                          className: "giftReward",
                          children: [
                            (0, f.jsx)(wf, { strokeWidth: 2.6 }),
                            (0, f.jsx)("strong", { children: "+"+(b.giftRate||20)+"%" }),
                            (0, f.jsxs)("span", {
                              children: ["+", b.gift, " очк."],
                            }),
                          ],
                        }),
                      ],
                    })
                  : (0, f.jsx)(
                      "p",
                      {
                        className: "winLine",
                        "aria-live": "polite",
                        children: n
                          ? Il
                          : u === d.length
                            ? "\u0418 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u2026"
                            : "\u041F\u043E\u0434\u0441\u0447\u0451\u0442 \u0433\u043E\u043B\u043E\u0441\u043E\u0432 \xB7 " +
                              u +
                              " / " +
                              d.length,
                      },
                      String(n),
                    ),
                B
                  ? (0, f.jsx)(yl, {
                      className: "dark",
                      disabled: !i || (!!b && !y) || ((hasBonuses || parcels.length) && bonusStep < 2) || l.busy || l.reading,
                      onClick: () => l.act("next"),
                      children: M
                        ? m
                          ? "\u0418\u0442\u043E\u0433\u0438 \u0438\u0433\u0440\u044B"
                          : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0447\u0451\u0442"
                        : "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0434\u0443\u044D\u043B\u044C",
                    })
                  : (0, f.jsx)("p", {
                      className: "hint",
                      children:
                        "\u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442 \u0438\u0433\u0440\u0443",
                    }),
              ],
            })
          : (0, f.jsxs)(f.Fragment, {
              children: [
                B && f.jsx(VoteMeter,{room:p}),
                B && (0, f.jsx)(wd, { g: l, ask: t }),
              ],
            }),
    ],
  });
}
function Kd({ s: l }) {

  return (0, f.jsxs)(f.Fragment, {
    children: [

      (0, f.jsx)("div", {
        className: "hub",
        style: { "--count": l.users.length },
        children: l.users.map((a, u) =>
          (0, f.jsxs)(
            "div",
            {
              className: "island " + (a.ready ? "back" : "front"),
              style: Lf(u, 140),
              children: [
                (0, f.jsxs)("div", {
                  className: "float",
                  children: [
                    (0, f.jsx)(Dt, { id: a.id, avatar: a.avatar }),
                    a.ready
                      ? (0, f.jsx)("span", {
                          className: "check",
                          children: (0, f.jsx)(ua, {}),
                        })
                      : (0, f.jsxs)("i", {
                          className: "thinking",
                          children: [
                            (0, f.jsx)("b", {}),
                            (0, f.jsx)("b", {}),
                            (0, f.jsx)("b", {}),
                          ],
                        }),
                  ],
                }),
                (0, f.jsx)("div", {
                  className: "islandName",
                  style: {color:playerInk(a.id)},
                  children: a.name,
                }),
              ],
            },
            a.id,
          ),
        ),
      }),
    ],
  });
}
function xf({ from: l, to: t }) {
  let [a, u] = (0, C.useState)(l);
  return (
    (0, C.useEffect)(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        u(t);
        return;
      }
      let e,
        n = performance.now();
      function c(i) {
        let s = Math.min(1, Math.max(0, (i - n) / 820));
        (u(Math.round(l + (t - l) * (1 - (1 - s) ** 3))),
          s < 1 && (e = requestAnimationFrame(c)));
      }
      return ((e = requestAnimationFrame(c)), () => cancelAnimationFrame(e));
    }, [l, t]),
    a
  );
}
function xh({ g: l }) {
  let t = l.room,
    a = t.phase === "end",
    u = t.me === null,
    e = [...t.users].sort((T, N) => T.score - N.score || T.id - N.id),
    n = e.length,
    c = t.round === 1,
    i = t.previousOrder || e.map((T) => T.id),
    [s, d] = (0, C.useState)(0),
    [b, g] = (0, C.useState)(!1),
    [o, y] = (0, C.useState)(!1),
    A = s === n,
    p = e.filter((T) => T.score === e[n - 1].score);
  (0, C.useEffect)(() => {
    let T = [];
    (c &&
      T.push(
        setTimeout(() => {
          (g(!0), u && El("show"));
        }, 400),
      ),
      u && T.push(setTimeout(() => El("suspense"), 3660)),
      a &&
        u &&
        T.push(
          setTimeout(() => {
            (y(!0), El("award"));
          }, 5180),
        ));
    for (let N = 0; N < n; N++)
      T.push(
        setTimeout(
          () => {
            (d(N + 1),
              u && El(N === n - 1 ? (a ? "end" : "win") : "bounce", N));
          },
          N === n - 1 ? 4630 : 990 + (N * 2460) / Math.max(1, n - 2),
        ),
      );
    return () => T.forEach(clearTimeout);
  }, [t.step]);
  let B = e.slice(0, s).map((T) => T.id),
    v = c && b ? [...i.slice(2), ...i.slice(0, 2)] : i,
    m = [...B, ...v.filter((T) => !B.includes(T))],
    h = e[s - 1],
    S = (T) => 1 + e.filter((N) => N.score > T.score).length;
  return (0, f.jsxs)("section", {
    className: "game standings " + (s === n - 1 ? "lastJump" : ""),
    children: [
      (0, f.jsxs)("span", {
        className: "tag",
        children: [
          (0, f.jsx)(gu, {}),
          a
            ? "\u0418\u0442\u043E\u0433\u0438 \u0438\u0433\u0440\u044B"
            : "\u0420\u0430\u0443\u043D\u0434 " +
              t.round +
              " \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",
        ],
      }),
      (0, f.jsx)(
        "h1",
        {
          children: A
            ? p.length > 1
              ? "\u041D\u0438\u0447\u044C\u044F!"
              : a
                ? "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u044C!"
                : "\u041B\u0438\u0434\u0435\u0440 \u0440\u0430\u0443\u043D\u0434\u0430"
            : h
              ? S(h) + " \u043C\u0435\u0441\u0442\u043E"
              : "\u0421\u0447\u0438\u0442\u0430\u0435\u043C \u043E\u0447\u043A\u0438",
        },
        s,
      ),
      (0, f.jsx)("div", {
        className: "podium",
        style: { "--count": n },
        children: t.users.map((T) => {
          let N = m.indexOf(T.id),
            M = N < s,
            E = S(T),
            D = (c && !M ? 0 : N) / (n - 1);
          return (0, f.jsxs)(
            "div",
            {
              className:
                "contestant " +
                (M ? "landed pos" + E : "pending") +
                (h?.id === T.id ? " latest" : ""),
              style: { "--position": N, "--level": D, "--index": n - 1 - N },
              children: [
                (0, f.jsx)("div", {
                  className: "pedestal",
                  children: (0, f.jsx)("span", {
                    children: M ? E : c ? "?" : n - N,
                  }),
                }),
                (0, f.jsxs)(
                  "div",
                  {
                    className: "jumper",
                    children: [
                      (0, f.jsxs)("div", {
                        className: "halo",
                        children: [
                          (0, f.jsx)(Dt, { id: T.id, avatar: T.avatar }),
                          E === 1 &&
                            M &&
                            (0, f.jsx)(gu, { className: "prize" }),
                        ],
                      }),
                      (0, f.jsxs)("div", {
                        className: "racerName",
                        style: {color:playerInk(T.id)},
                        children: [
                          T.name,
                          T.id === t.me ? " (\u0442\u044B)" : "",
                        ],
                      }),
                      (0, f.jsx)("div", {
                        className: "totalPoints",
                        children:
                          c && !M
                            ? "?"
                            : c
                              ? (0, f.jsx)(xf, { from: 0, to: T.score })
                              : s
                                ? T.score
                                : (0, f.jsx)(xf, {
                                    from: T.before,
                                    to: T.score,
                                  }),
                      }),
                    ],
                  },
                  N + "-" + M,
                ),
              ],
            },
            T.id,
          );
        }),
      }),
      u &&
        A &&
        (0, f.jsx)(C.Suspense, {
          fallback: null,
          children: (0, f.jsx)(Jd, { phase: t.phase, step: t.step }),
        }),
      u && a && A && !o && t.highlights?.length > 0 && f.jsx(AudiencePick,{room:t}),
      o &&
        (0, f.jsxs)("div", {
          className: "ceremony",
          role: "dialog",
          "aria-label":
            "\u041D\u0430\u0433\u0440\u0430\u0436\u0434\u0435\u043D\u0438\u0435",
          children: [
            (0, f.jsx)("div", { className: "rays" }),
            (0, f.jsxs)("div", {
              className: "coronation",
              children: [
                (0, f.jsx)(gu, { className: "cup", strokeWidth: 2.2 }),
                (0, f.jsxs)("div", {
                  className: "awardTitle",
                  children: [
                    p.length > 1
                      ? "\u0427\u0435\u043C\u043F\u0438\u043E\u043D\u044B"
                      : "\u0427\u0435\u043C\u043F\u0438\u043E\u043D",
                    " \u0432\u0435\u0447\u0435\u0440\u0430",
                  ],
                }),
                (0, f.jsx)("div", {
                  className: "heroes",
                  children: p.map((T) =>
                    (0, f.jsxs)(
                      "div",
                      {
                        children: [
                          (0, f.jsx)(Dt, { id: T.id, avatar: T.avatar }),
                          (0, f.jsx)("strong", { children: T.name }),
                        ],
                      },
                      T.id,
                    ),
                  ),
                }),
                (0, f.jsxs)("span", {
                  className: "superScore",
                  children: [p[0].score, " \u043E\u0447\u043A\u043E\u0432"],
                }),
                t.highlights?.length > 0 && f.jsx(AudiencePick,{room:t}),
                (0, f.jsx)(yl, {
                  className: "dark",
                  onClick: () => y(!1),
                  children: "\u0412\u0441\u0435 \u043C\u0435\u0441\u0442\u0430",
                }),
              ],
            }),
          ],
        }),
      u
        ? (0, f.jsx)(yl, {
            className: "dark",
            icon: a ? a0 : $f,
            disabled: !A || l.busy,
            onClick: () => l.act(a ? "reset" : "next"),
            children: a
              ? "\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0435\u0449\u0451"
              : t.round === 1
                ? "\u041D\u0430\u0447\u0430\u0442\u044C \u0432\u0442\u043E\u0440\u043E\u0439 \u0440\u0430\u0443\u043D\u0434"
                : "\u041D\u0430\u0447\u0430\u0442\u044C \u0444\u0438\u043D\u0430\u043B",
          })
        : (0, f.jsx)("p", {
            children: a
              ? "\u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u043C\u043E\u0436\u0435\u0442 \u043D\u0430\u0447\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0438\u0433\u0440\u0443."
              : "\u0416\u0434\u0451\u043C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0440\u0430\u0443\u043D\u0434\u0430.",
          }),
    ],
  });
}
const musicScenes = {menu:1,lobby:2,write:3,show:11,vote:4,reveal:5,board:6,end:7};
function level(name) {
  try {
    const value = localStorage.getItem("smeshakushki-"+name+"-volume");
    if (value !== null && Number.isFinite(+value)) return Math.max(0, Math.min(100,+value));
  } catch {}
  return name === "music" ? 16 : 68;
}
function useStageAudio(game) {
  const phase = game.room?.phase || "menu";
  const round = game.room?.round || 1;
  const track = phase === "write" ? ([3,8,9][round-1] || 3)
    : phase === "vote" && round >= 2 ? 10 : musicScenes[phase] || 1;
  const enabled = !mobileAudioOff && (!game.room || game.room.me === null) && game.sound && !game.room?.paused && !game.restoring;
  C.useEffect(()=>{
    const audio = document.getElementById("bgMusic");
    if (mobileAudioOff) { audio.pause(); audio.muted = true; return; }
    if (audio.dataset.track !== String(track)) {
      audio.dataset.track = String(track);
      audio.loop = track !== 7 && track !== 11;
      audio.src = "./music/"+track+".mp3?v=music1";
    }
    function sync(event) {
      if (event?.type === "narrating") audio.dataset.speaking = event.detail ? "1" : "0";
      const volume = level("music") * (musicLevels[track] || 1) * (audio.dataset.speaking === "1" ? 0.30 : 1);
      audio.volume = volume/100;
      if (!enabled || document.hidden || !volume) { audio.pause(); return; }
      if (audio.paused && !audio.ended && !audio.error) audio.play().catch(()=>{});
    }
    sync();
    const events = ["pointerdown","click","keydown","visibilitychange","music-volume","narrating"];
    events.forEach(event=>document.addEventListener(event,sync));
    return ()=>{ events.forEach(event=>document.removeEventListener(event,sync)); audio.pause(); };
  },[track,enabled]);
}
function Mixer({game}) {
  const [values,set] = C.useState(()=>({ music:level("music"), effects:level("effects") }));
  function adjust(channel,value) {
    set(old=>({...old,[channel]:value}));
    try { localStorage.setItem("smeshakushki-"+channel+"-volume",String(value)); } catch {}
    if (channel === "music") document.dispatchEvent(new Event("music-volume"));
    else window.dispatchEvent(new CustomEvent("smeshakushki-effects-volume",{detail:value/100}));
  }
  return f.jsxs("section",{className:"mixBox",children:[
    f.jsx("h2",{children:"Звук"}),
    ...[["music","Музыка"],["effects","Эффекты и голос"]].map(([key,title])=>
      f.jsxs("label",{className:"levelRow",children:[
        f.jsx("span",{children:title}),f.jsx("output",{children:values[key]+"%"}),
        f.jsx("input",{type:"range","aria-label":title,min:0,max:100,value:values[key],
          onChange:e=>adjust(key,Number(e.target.value)),onPointerUp:()=>{if(key==="effects") El("tap");}})
      ]},key)),
    f.jsx(yl,{className:game.sound?"dark":"lav",icon:game.sound?f0:i0,onClick:game.toggle,
      children:game.sound?"Выключить весь звук":"Включить звук"})
  ]});
}
const archiveKey = "smeshakushki-history";
function historyValid(g) {
  return g && typeof g.date==="string" && typeof g.players==="string" &&
    (g.scores==null || (Array.isArray(g.scores) && g.scores.every(x=>typeof x==="string"||Number.isFinite(x)))) &&
    (!g.results || (Array.isArray(g.results) && g.results.length<=8 && g.results.every(p=>p && typeof p.name==="string" && Number.isFinite(p.score))));
}
function historyRead(){
  try {
    const list=JSON.parse(localStorage.getItem(archiveKey));
    return Array.isArray(list)? list.filter(historyValid).slice(-100) : [];
  } catch {return [];}
}
function historyRecord(room) {
  if (room?.me!==null || room.phase!=="end") return;
  const list=historyRead(), results=room.users.map(({name,score})=>({name,score})).sort((a,b)=>b.score-a.score);
  const id=JSON.stringify([room.code,room.step,results]);
  if (list.some(g=>g.id===id)) return;
  list.push({id,date:new Date().toLocaleString("ru-RU"),players:results.map(p=>p.name).join(", "),
    scores:results.map(p=>p.score),results});
  try {localStorage.setItem(archiveKey,JSON.stringify(list.slice(-100)));} catch {}
}
function exportHistory(list){
  const stats=Object.create(null);
  for(const game of list) {
    const rows=game.results || game.players.split(", ").filter(Boolean).map((name,i)=>({name,score:game.scores?.[i]??""}));
    rows.forEach(({name,score},i)=>{
      const row=stats[name]??={games:0,wins:0,results:[]};
      row.games++;
      if(i===0 || (game.results && score===rows[0].score)) row.wins++;
      row.results.push({date:game.date,score});
    });
  }
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([JSON.stringify({name:"Смешакушки",version:1,
    exportedAt:new Date().toISOString(),history:list,stats},null,2)],{type:"application/json"}));
  link.download="Smeshakushki-statistics.json";
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}
function Records() {
  const [games,setGames]=C.useState(historyRead), [message,notify]=C.useState(""), picker=C.useRef(null);
  async function load(e) {
    const file=e.target.files?.[0];e.target.value="";
    if(!file) return;
    try {
      if(file.size>5*1024*1024) throw Error();
      const obj=JSON.parse(await file.text());
      if(obj?.name!=="Смешакушки" || obj.version!==1 || !Array.isArray(obj.history) || !obj.history.every(historyValid)) throw Error();
      const unique=new Map();
      for(const row of [...obj.history,...historyRead()]) unique.set(row.id||JSON.stringify([row.date,row.players,row.scores]),row);
      const next=[...unique.values()].slice(-100);
      localStorage.setItem(archiveKey,JSON.stringify(next));setGames(next);notify("Партий в истории — "+next.length);
    } catch {notify("Не удалось загрузить статистику. Выбери JSON из «Смешакушек».");}
  }
  return f.jsxs("div",{className:"archiveBox",children:[
    f.jsxs("details",{children:[
      f.jsxs("summary",{children:["История игр",f.jsx("span",{children:games.length})]}),
      f.jsx("div",{className:"recentGames",children:games.length ? [...games].reverse().map((g,i)=>
        f.jsxs("article",{children:[f.jsx("time",{children:g.date}),f.jsx("div",{children:g.results?
          g.results.map(r=>r.name+" · "+r.score).join(" / "):[g.players,g.scores?.join(" · ")].filter(Boolean).join(" — ")})]},i)):"Сыграй первую партию, чтобы увидеть результаты."})
    ]}),
    f.jsxs("div",{className:"archiveActions",children:[
      f.jsx("button",{type:"button",onClick:()=>exportHistory(games),children:"Выгрузить"}),
      f.jsx("button",{type:"button",onClick:()=>picker.current.click(),children:"Загрузить"}),
      f.jsx("input",{type:"file",ref:picker,hidden:true,accept:".json,application/json",onChange:load})
    ]}),
    message && f.jsx("div",{role:"status",children:message})
  ]});
}

function Lh({ g: l, q: t, ask: a }) {
  let u = l.room,
    e = u?.me === null,
    n = (0, C.useRef)(null);
  (0, C.useEffect)(() => {
    let b = n.current;
    return (b.showModal(), () => b.close());
  }, []);
  let c = () => a(null);
  function i(b) {
    (c(), l.act(b, { id: t.id, name: t.name }));
  }
  let s = t.type === "next",
    d = t.type === "kick";
  return (0, f.jsx)("dialog", {
    ref: n,
    onCancel: c,
    onClick: (b) => {
      b.target === n.current && c();
    },
    children: (0, f.jsxs)("div", {
      className: "dialogBody",
      children: [
        (0, f.jsx)(Na, {
          icon: uc,
          label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
          onClick: c,
        }),
        t.type === "audio" ? f.jsx(Mixer,{game:l}) : t.type === "help"
          ? (0, f.jsxs)(f.Fragment, {
              children: [
                (0, f.jsx)("h2", {
                  children:
                    "\u0421\u043C\u0435\u0448\u0430\u043A\u0443\u0448\u043A\u0438",
                }),
                (0, f.jsxs)("p", {
                  children: [
                    (0, f.jsx)("b", {
                      children:
                        "\u041D\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435",
                    }),
                    " \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443\xBB. \u0412\u043A\u043B\u044E\u0447\u0438 \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u044E \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0432 Discord.",
                  ],
                }),
                (0, f.jsxs)("p", {
                  children: [
                    (0, f.jsx)("b", {
                      children:
                        "\u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435",
                    }),
                    " \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u043E\u0442 \u0436\u0435 \u0441\u0430\u0439\u0442, \u0432\u0432\u0435\u0434\u0438 \u043A\u043E\u0434 \u0438 \u0438\u043C\u044F. \u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u0442\u043E\u0436\u0435 \u043C\u043E\u0436\u0435\u0442 \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C. Минимум игроков — 4. Допустимо 4, 6 или 8 игроков.",
                  ],
                }),
                (0, f.jsxs)("p", {
                  children: [
                    (0, f.jsx)("b", {
                      children:
                        "\u041A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0443\u043D\u0434",
                    }),
                    " \u0443 \u0442\u0435\u0431\u044F \u0434\u0432\u0435 \u0434\u0443\u044D\u043B\u0438. \u0412 \u043F\u0435\u0440\u0432\u043E\u043C \u043E\u0442\u0432\u0435\u0442\u044C \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441\u044B, \u0432\u043E \u0432\u0442\u043E\u0440\u043E\u043C \u0437\u0430\u043A\u043E\u043D\u0447\u0438 \u0444\u0440\u0430\u0437\u044B, \u0432 \u0442\u0440\u0435\u0442\u044C\u0435\u043C \u043D\u0430\u043F\u0438\u0448\u0438 \u043F\u043E \u0442\u0440\u0438 \u0447\u0430\u0441\u0442\u0438 \u043A \u043A\u0430\u0436\u0434\u043E\u043C\u0443 \u0432\u043E\u043F\u0440\u043E\u0441\u0443. \u0417\u0430 \u0441\u0435\u0431\u044F \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.",
                  ],
                }),
                (0, f.jsxs)("p", {
                  children: [
                    (0, f.jsx)("b", { children: "\u041E\u0447\u043A\u0438." }),
                    " \u041A\u0430\u0436\u0434\u044B\u0439 \u0433\u043E\u043B\u043E\u0441 \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 100 \u043E\u0447\u043A\u043E\u0432, \u043F\u043E\u0431\u0435\u0434\u0430 \u0432 \u0434\u0443\u044D\u043B\u0438 \u0435\u0449\u0451 300. \u041F\u0440\u0438 \u0440\u0430\u0432\u043D\u043E\u043C \u0441\u0447\u0451\u0442\u0435 \u0441 \u0433\u043E\u043B\u043E\u0441\u0430\u043C\u0438 \u0431\u043E\u043D\u0443\u0441 \u0434\u0435\u043B\u0438\u0442\u0441\u044F \u043F\u043E\u043F\u043E\u043B\u0430\u043C. \u0412\u043E \u0432\u0442\u043E\u0440\u043E\u043C \u0440\u0430\u0443\u043D\u0434\u0435 \u0432\u0441\u0435 \u043E\u0447\u043A\u0438 \u0443\u0434\u0432\u0430\u0438\u0432\u0430\u044E\u0442\u0441\u044F, \u0432 \u0442\u0440\u0435\u0442\u044C\u0435\u043C \u0443\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442\u0441\u044F.",
                  ],
                }),
                (0, f.jsxs)("p", {
                  children: [
                    (0, f.jsx)("b", {
                      children:
                        "\u041F\u043E\u0434\u0430\u0440\u043E\u043A \u0437\u0430 \u0445\u0438\u0442.",
                    }),
                    " Набери "+GIFT_THRESHOLD+"% голосов или больше, чтобы получить подарок Шако — 20% от очков за дуэль. Для Магната подарок составляет 40%. Даритель ничего не теряет.",
                  ],
                }),
                (0, f.jsxs)("p", {
                  children: [
                    (0, f.jsx)("b", {
                      children:
                        "\u0411\u0435\u0437 \u0442\u0430\u0439\u043C\u0435\u0440\u0430.",
                    }),
                    " \u041A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u0433\u043E\u0442\u043E\u0432\u044B, \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u044D\u0442\u0430\u043F \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u0441\u0430\u043C. \u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0435\u0433\u043E \u0440\u0430\u043D\u044C\u0448\u0435. ",
                  ],
                }),
                (0, f.jsxs)("p", {
                  children: [
                    (0, f.jsx)("b", { children: "18+." }),
                    " \u0412 \u0438\u0433\u0440\u0435 \u0435\u0441\u0442\u044C \u0447\u0451\u0440\u043D\u044B\u0439 \u044E\u043C\u043E\u0440 \u0438 \u0432\u0437\u0440\u043E\u0441\u043B\u044B\u0435 \u0442\u0435\u043C\u044B. \u0418\u043C\u0435\u043D\u0430, \u0448\u0443\u0442\u043A\u0438 \u0438 \u0433\u043E\u043B\u043E\u0441\u0430 \u0432\u0438\u0434\u043D\u044B \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430\u043C \u0438 \u0442\u0435\u043C, \u043A\u0442\u043E \u0441\u043C\u043E\u0442\u0440\u0438\u0442 \u0442\u0440\u0430\u043D\u0441\u043B\u044F\u0446\u0438\u044E.",
                  ],
                }),
                (0, f.jsx)(yl, {
                  className: "dark",
                  onClick: c,
                  children: "\u041F\u043E\u043D\u044F\u0442\u043D\u043E",
                }),
              ],
            })
          : s || d
            ? (0, f.jsxs)(f.Fragment, {
                children: [
                  (0, f.jsx)("h2", {
                    children: d
                      ? "\u0412\u044B\u0433\u043D\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u0430?"
                      : u.phase === "write"
                        ? "\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u0434\u043E\u0441\u0440\u043E\u0447\u043D\u043E?"
                        : u.phase === "vote"
                          ? "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435?"
                          : "\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437?",
                  }),
                  (0, f.jsx)("p", {
                    children: d
                      ? t.name +
                        " \u043F\u043E\u043A\u0438\u043D\u0435\u0442 \u043A\u043E\u043C\u043D\u0430\u0442\u0443."
                      : u.phase === "write"
                        ? "\u0412 \u0438\u0433\u0440\u0443 \u043F\u043E\u043F\u0430\u0434\u0443\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u043E\u0442\u0432\u0435\u0442\u044B."
                        : u.phase === "vote"
                          ? "\u0417\u0430\u0441\u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0441\u0430."
                          : "\u0418\u0433\u0440\u0430 \u0441\u0440\u0430\u0437\u0443 \u043F\u0435\u0440\u0435\u0439\u0434\u0451\u0442 \u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C\u0443 \u044D\u043A\u0440\u0430\u043D\u0443.",
                  }),
                  (0, f.jsx)(yl, {
                    className: "dark",
                    onClick: () => i(t.type),
                    children: d
                      ? "\u0412\u044B\u0433\u043D\u0430\u0442\u044C"
                      : "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C",
                  }),
                  (0, f.jsx)("button", {
                    className: "plain",
                    onClick: c,
                    children: "\u041E\u0442\u043C\u0435\u043D\u0430",
                  }),
                ],
              })
            : (0, f.jsxs)(f.Fragment, {
                children: [
                  (0, f.jsx)("h2", {
                    children: e
                      ? "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"
                      : "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B?",
                  }),
                  e && t.type === "exit" && f.jsx(Records,{}),
                  (0, f.jsx)("p", {
                    children: e
                      ? t.type === "reset"
                        ? "\u0418\u0433\u0440\u043E\u043A\u0438 \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435."
                        : "\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442 \u0438\u0433\u0440\u0443 \u043D\u0430 \u0432\u0441\u0435\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445."
                      : u.phase === "lobby"
                        ? "\u0422\u0432\u043E\u0451 \u043C\u0435\u0441\u0442\u043E \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442\u0441\u044F \u0434\u043B\u044F \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430."
                        : "\u0427\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F, \u0432\u0432\u0435\u0434\u0438 \u043F\u0440\u0435\u0436\u043D\u0438\u0435 \u043A\u043E\u0434 \u0438 \u0438\u043C\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.",
                  }),
                  e &&
                    t.type !== "reset" &&
                    u.phase !== "lobby" &&
                    (0, f.jsx)(yl, {
                      className: "lav",
                      onClick: () => a({ type: "reset" }),
                      children:
                        "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0432 \u043B\u043E\u0431\u0431\u0438",
                    }),
                  t.type === "reset"
                    ? (0, f.jsxs)(f.Fragment, {
                        children: [
                          (0, f.jsx)("p", {
                            children:
                              "\u0422\u0435\u043A\u0443\u0449\u0438\u0435 \u043E\u0447\u043A\u0438 \u0438 \u043E\u0442\u0432\u0435\u0442\u044B \u0431\u0443\u0434\u0443\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u044B.",
                          }),
                          (0, f.jsx)(yl, {
                            className: "dark",
                            onClick: () => i("reset"),
                            children:
                              "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0430\u0440\u0442\u0438\u044E",
                          }),
                        ],
                      })
                    : (0, f.jsx)(yl, {
                        className: "dark",
                        onClick: () => {
                          e
                            ? i("close")
                            : u.phase === "lobby"
                              ? i("leave")
                              : (c(), l.home(!0));
                        },
                        children: e
                          ? "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443"
                          : "\u0412\u044B\u0439\u0442\u0438",
                      }),
                  (0, f.jsx)("button", {
                    className: "plain",
                    onClick: c,
                    children: "\u041E\u0442\u043C\u0435\u043D\u0430",
                  }),
                ],
              }),
      ],
    }),
  });
}
function PlayerControls({game,ask,dialog}) {
  const room = game.room;
  let content = null;
  if (!room.paused && room.phase === "write") {
    const job = room.jobs?.find(item => !item.text);
    if (job) content = f.jsx("section", {className:"game write",
      children:f.jsx(Yh, {g:game,job}, room.step+"-"+job.index)});
  } else if (!room.paused && room.phase === "vote" && room.canVote && room.choice === null) {
    const duo = room.users.length === 2;
    content = f.jsxs("section", {className:"game voting"+(room.round===3?" triple":""),children:[
      f.jsx("h2",{className:"prompt",children:room.prompt}),
      f.jsx("div",{className:"versus",children:room.variants.filter(v=>!v.mine && v.text).map(v=>
        f.jsxs("button",{type:"button",className:"bubble selectable",disabled:game.busy,
          onClick:()=>game.act("vote",{index:v.index}), children:[
            f.jsx("span",{className:"letter",children:Hh[v.index]}),
            f.jsx("span",{className:"answer",children:Array.isArray(v.text)?f.jsx(Gh,{parts:v.text}):v.text}),
            duo && f.jsx("span",{className:"duoLike",children:"Смешно!"})
          ]}, v.index))}),
      duo && f.jsx(yl,{disabled:game.busy,onClick:()=>game.act("vote",{index:-1}),children:"Пас"})
    ]},room.step);
  }
  const playing=room.phase!=="end";
  return f.jsxs("main",{className:"personal controller "+(content?room.phase:"waiting")+" round"+room.round+(playing?" rk-mobile":""),children:[
    f.jsx(Stage,{room}),
    playing && f.jsx(PersonalInfo,{room,game,onExit:()=>ask({type:"exit"})},room.code+"-"+room.matchId),
    playing && dialog?.type==="exit" && f.jsx(Lh,{q:dialog,ask,g:game}),
    content ? f.jsx("div",{className:"scene",children:content}) : f.jsxs("section",{className:"wait-scene",children:[
      f.jsx(Dt,Ea(room,room.me)),f.jsx("h1",{className:"controller-wait-title",children:"Смотри на экран ведущего"}),
      f.jsx("div",{className:"wait-lights","aria-hidden":true,children:[0,1,2].map(n=>f.jsx("i",{},n))})
    ]}),
    game.offline ? f.jsx("div",{className:"status offline",role:"status",children:"Восстанавливаем связь…"})
      : content && game.message && f.jsx("div",{className:"status",role:"alert",children:game.message})
  ]});
}
function ClayRoundIntro({room}) {
  const key = room && room.me === null && !room.paused && (room.phase === "write" || room.phase === "end") ? `${room.code}/${room.round}/${room.phase}` : "";
  const seen = C.useRef(new Set());
  const [active,setActive] = C.useState("");
  C.useEffect(()=>{
    if (!key) {setActive(""); if (!room || room.phase === "lobby") seen.current.clear(); return;}
    if (seen.current.has(key)) return;
    seen.current.add(key); setActive(key);
    const timer=setTimeout(()=>setActive(""),4200);
    return ()=>{clearTimeout(timer);setActive("");};
  },[key]);
  if (!key || active !== key) return null;
  const final=room.phase === "end";
  const title=final?"ФИНАЛ":String(room.round);
  return f.jsxs("div",{className:`clay-round-intro clay-r${final?4:room.round}`,role:"status",children:[
    f.jsxs("div",{className:"clay-round-art",children:[f.jsx("i",{}),f.jsx("i",{}),f.jsx("i",{}),f.jsx("i",{}),f.jsx("div",{className:"clay-round-number",children:title})]}),
    f.jsx("h2",{children:final?"Узнаём победителя!": ["Первый раунд. Время шутить!","Все очки удвоены. Назад пути нет!","Третий раунд. Очки утраиваются!"][room.round-1]})
  ]});
}
function Rf() {
  let l = h0(),
    t = l.room,
    [a, u] = (0, C.useState)(null),
    [e, n] = (0, C.useState)(!1),
    c = t?.me === null,
    i = !!t && !c,
    s = !t && !l.join && !l.restoring;
  useStageAudio(l);
  C.useEffect(()=>{
    if (!t && l.join && l.message) playJoinErrorAudio();
  },[t?.code,l.join,l.message]);
  C.useEffect(()=>{historyRecord(t);},[t?.phase,t?.code,t?.step]);
  ((0, C.useEffect)(() => {
    function g() {
      n(!!document.fullscreenElement);
    }
    return (
      document.addEventListener("fullscreenchange", g),
      () => document.removeEventListener("fullscreenchange", g)
    );
  }, []),
    (0, C.useEffect)(() => {
      (u(null), window.scrollTo(0, 0));
    }, [t?.step, t?.paused]));
  const [reading, setReading] = C.useState(false);
  const [visibleQuestion,setVisibleQuestion]=C.useState("");
  const awaitingPaint=C.useRef(null);
  const narrator = C.useMemo(()=>makeNarrator(playSpeech,stopSpeech,setReading,key=>
    new Promise(resolve=>{
      awaitingPaint.current=resolve;
      setVisibleQuestion(key);
    })),[]);
  C.useLayoutEffect(()=>{
    if(!visibleQuestion || !awaitingPaint.current)return;
    const resolve=awaitingPaint.current;
    awaitingPaint.current=null;
    const frame=requestAnimationFrame(()=>resolve());
    return ()=>{cancelAnimationFrame(frame);resolve();};
  },[visibleQuestion]);
  l.reading = reading;
  const [liftKey,setLiftKey] = C.useState("");
  const showKey = t?.phase === "show" ? `${t.code}/${t.step}` : "";
  l.awaitingIntro=!!(showKey && c && l.sound && !mobileAudioOff && visibleQuestion!==showKey);
  l.questionLift = !!showKey && liftKey === showKey;
  C.useEffect(()=>{
    if (!c || !showKey || t.paused || reading || l.awaitingIntro || l.busy || document.hidden) return;
    let advance;
    const timer = setTimeout(()=>{
      if(document.hidden) return;
      setLiftKey(showKey);
      advance = setTimeout(()=>{if(!document.hidden) l.act("next");},1800);
    }, l.sound && !mobileAudioOff ? 950 : 1800);
    const visibility = ()=>{if(document.hidden){clearTimeout(timer);clearTimeout(advance);} else if(!reading){setLiftKey(showKey);advance=setTimeout(()=>l.act("next"),850);}};
    document.addEventListener("visibilitychange",visibility);
    return ()=>{clearTimeout(timer);clearTimeout(advance);document.removeEventListener("visibilitychange",visibility);};
  },[showKey,c,t?.paused,reading,l.sound,l.busy,l.awaitingIntro]);
  C.useEffect(()=>()=>{narrator.reset();awaitingPaint.current?.();},[narrator]);
  C.useEffect(()=>{
    function refresh() {
      if(document.hidden || !showKey || !l.sound || t?.paused){
        awaitingPaint.current?.();awaitingPaint.current=null;setVisibleQuestion("");
      }
      const scene = t?.phase==="end" && t.roundPoints ? {...t,roleAwardAt:boardPlan(t).award} : t;
      narrator.update(c && l.sound && !mobileAudioOff ? scene : null, document.hidden);
    }
    refresh();
    document.addEventListener("visibilitychange",refresh);
    return ()=>document.removeEventListener("visibilitychange",refresh);
  },[narrator,t?.code,t?.step,t?.phase,t?.paused,c,l.sound]);
  ((0, C.useEffect)(() => {
    if (!c || !l.sound || t.paused || !["write","vote"].includes(t.phase)) return;
    const delay = t.phase==="write" ? 8500 : 5200;
    const timers = [setTimeout(()=>El("waiting"),delay),setTimeout(()=>El("bounce",0),delay+1050)];
    return ()=>timers.forEach(clearTimeout);
  },[t?.step,t?.phase,t?.paused,l.sound,c]),
    (0, C.useEffect)(() => {
      if (!window.visualViewport) return;
      let g;
      function o() {
        let y = document.activeElement;
        y?.matches("input,textarea") &&
          (clearTimeout(g),
          (g = setTimeout(() => {
            let A = y.getBoundingClientRect(),
              p = window.visualViewport,
              v =
                y
                  .closest("form")
                  ?.querySelector("[type=submit]")
                  ?.getBoundingClientRect().bottom ?? A.bottom;
            if (v > p.height + p.offsetTop - 12 || A.top < p.offsetTop) {
              let m = Math.min(
                A.top - p.offsetTop - 12,
                v - p.height - p.offsetTop + 20,
              );
              window.scrollBy({ top: m, behavior: "instant" });
            }
          }, 180)));
      }
      return (
        window.visualViewport.addEventListener("resize", o),
        document.addEventListener("focusin", o),
        () => {
          (clearTimeout(g),
            window.visualViewport.removeEventListener("resize", o),
            document.removeEventListener("focusin", o));
        }
      );
    }, []));
  async function b() {
    try {
      document.fullscreenElement
        ? await document.exitFullscreen()
        : await document.documentElement.requestFullscreen();
    } catch {
      l.tell(
        "\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
      );
    }
  }
  if (i && t.phase !== "lobby") return f.jsx(PlayerControls,{game:l,ask:u,dialog:a});
  return (0, f.jsxs)("main", {
    onClickCapture: (g) => {
      g.target.closest("button") && (s0(), l.sound && El("tap"));
    },
    className:
      (s ? "start " : i || !t ? "personal " : "screen ") +
      (t?.phase || "") +
      " round" +
      (t?.round || 0),
    children: [
      f.jsx(Stage,{room:t}),
      f.jsx(ClayRoundIntro,{room:t}),
      (0, f.jsxs)("header", {
        children: [
          t
            ? (0, f.jsx)("div", {
                className: "identity",
                children: c
                  ? (0, f.jsxs)(f.Fragment, {
                      children: [
                        (0, f.jsx)(Pn, { small: !0 }),
                        (0, f.jsxs)("span", {
                          className: "topcode",
                          children: ["\u041A\u043E\u0434 ", rd(t.code)],
                        }),
                      ],
                    })
                  : (0, f.jsxs)(f.Fragment, {
                      children: [
                        (0, f.jsx)(Dt, {
                          id: t.me,
                          avatar: Ea(t, t.me)?.avatar,
                        }),
                        (0, f.jsx)("span", { children: Ea(t, t.me).name }),
                      ],
                    }),
              })
            : (0, f.jsxs)("button", {
                className: "help",
                onClick: () => u({ type: "help" }),
                children: [
                  (0, f.jsx)(lc, { strokeWidth: 2.7 }),
                  "\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C",
                ],
              }),
          (0, f.jsxs)("div", {
            className: "tools",
            children: [
              c && t.hands && f.jsx(HostRoles,{room:t},t.code+"-"+t.step),
              c &&
                t.round > 0 &&
                t.phase !== "end" &&
                !t.paused &&
                (0, f.jsx)(Na, {
                  icon: tc,
                  label: "\u041F\u0430\u0443\u0437\u0430",
                  disabled: l.busy,
                  onClick: () => l.act("pause"),
                }),
              c &&
                ["show", "reveal"].includes(t.phase) &&
                !t.paused &&
                (0, f.jsx)(Na, {
                  icon: n0,
                  label:
                    "\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437",
                  disabled: l.awaitingIntro || (t.phase==="show" && reading),
                  onClick: () => u({ type: "next", step: t.step }),
                }),
              t && !(i && t.phase === "lobby") &&
                (0, f.jsx)(Na, {
                  icon: lc,
                  label:
                    "\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C",
                  onClick: () => u({ type: "help" }),
                }),
              !mobileAudioOff && (0, f.jsx)(Na, {
                icon: l.sound ? i0 : f0,
                label: "Настройки звука",
                "aria-haspopup": "dialog",
                onClick: () => u({type:"audio"}),
              }),
              (c || s) &&
                (0, f.jsx)(f.Fragment, {
                  children: (0, f.jsx)(Na, {
                    icon: e ? If : Ff,
                    label: e
                      ? "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430"
                      : "\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D",
                    onClick: b,
                  }),
                }),
              t &&
                (0, f.jsx)(Na, {
                  icon: c ? e0 : kf,
                  label: c
                    ? "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"
                    : "\u0412\u044B\u0439\u0442\u0438",
                  onClick: () => u({ type: "exit" }),
                }),
            ],
          }),
        ],
      }),
      c &&
        (0, f.jsx)(f.Fragment, {
          children: (0, f.jsxs)("div", {
            className: "wings",
            children: [
              (0, f.jsx)(pe, { side: "pepper", mini: !0 }),
            ],
          }),
        }),
      (0, f.jsx)(
        "div",
        {
          className: "scene",
          children:
            l.restoring && !t
              ? (0, f.jsx)("section", {
                  className: "game",
                  children: (0, f.jsx)("h2", {
                    children:
                      "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C\u0441\u044F \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443\u2026",
                  }),
                })
              : t?.paused
                ? (0, f.jsxs)("section", {
                    className: "game",
                    children: [
                      (0, f.jsxs)("span", {
                        className: "tag",
                        children: [
                          (0, f.jsx)(tc, {}),
                          "\u041F\u0430\u0443\u0437\u0430",
                        ],
                      }),
                      (0, f.jsx)("h1", {
                        children: "\u0410\u043D\u0442\u0440\u0430\u043A\u0442!",
                      }),
                      c
                        ? (0, f.jsx)(yl, {
                            className: "dark",
                            icon: t0,
                            disabled: l.busy,
                            onClick: () => l.act("resume"),
                            children:
                              "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0438\u0433\u0440\u0443",
                          })
                        : (0, f.jsx)("p", {
                            children:
                              "\u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0438\u0433\u0440\u0443 \u043D\u0430 \u043F\u0430\u0443\u0437\u0443. \u041E\u0442\u0432\u0435\u0442\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.",
                          }),
                    ],
                  })
                : t
                  ? t.phase === "lobby"
                    ? (0, f.jsx)(Qh, { g: l, ask: u })
                    : t.phase === "write"
                      ? (0, f.jsx)(Xh, { g: l, ask: u })
                      : ["vote", "reveal", "show"].includes(t.phase)
                        ? l.awaitingIntro ? f.jsx("div",{className:"silent-intro","aria-hidden":true,
                            children:f.jsx("img",{src:"./mascot.png",alt:""})})
                          : (0, f.jsx)(Vh, { g: l, ask: u })
                        : t.roundPoints ? f.jsx(RoleBoard,{game:l}) : (0, f.jsx)(xh, { g: l })
                  : l.join
                    ? (0, f.jsx)(qh, { g: l })
                    : (0, f.jsx)(_h, { g: l }),
        },
        t ? t.code + "-" + t.step : l.join ? "join" : "menu",
      ),
      l.offline &&
        (0, f.jsxs)("div", {
          className: "status offline",
          role: "status",
          children: [
            "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u043C \u0441\u0432\u044F\u0437\u044C\u2026",
            !t &&
              (0, f.jsx)("button", {
                onClick: () => l.home(),
                children: "\u0412 \u043C\u0435\u043D\u044E",
              }),
          ],
        }),
      l.message &&
        (0, f.jsx)("div", {
          className: !t && l.join ? "status joinError" : "status",
          role: "alert",
          children: l.message,
        }),
      a && (0, f.jsx)(Lh, { q: a, ask: u, g: l }),
    ],
  });
}
var kd = Ut(Oa());
(0, Wd.createRoot)(document.getElementById("root")).render((0, kd.jsx)(Rf, {}));
