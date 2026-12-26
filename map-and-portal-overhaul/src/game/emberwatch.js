import { drawSurface as wdSurface, trackKnight as wdTrack, weatherAmount as wdRain, setWeatherOverride as wdSetWx } from "./worldDetail.js";
import { VARIANTS as hsVariants, variantOf as hsVariant } from "./humanSprites.js";
import { dmShadow, dmFx, windupFor } from "./demonMotion.js";
import { drawGround as wdGround, drawWeather as wdWeather, makeHuman as hsMake, dmPose, dmDraw } from "./visuals.js";
import { MIN_X, MAX_X, PORTAL_WEST_X, PORTAL_EAST_X, marchHaste, forestAt } from "./world/zones.js";
import { drawPortals, drawPortalFronts } from "./world/portals.js";
import { drawRidge, drawForestBack, drawForestFloor, drawForestFront, drawWildsAtmosphere } from "./world/wilds.js";
import {armorPalette as kgArmorPalette, shieldPalette as kgShieldPalette, limbStyle as kgLimb, capeStyle as kgCape, plumeStyle as kgPlume, torsoGrid as kgTorso, headGrid as kgHead, shieldGrid as kgShieldRaw} from "./knightGear.js";
(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) l(o);
  new MutationObserver((o) => {
    for (const r of o)
      if (r.type === "childList")
        for (const u of r.addedNodes)
          u.tagName === "LINK" && u.rel === "modulepreload" && l(u);
  }).observe(document, { childList: !0, subtree: !0 });
  function i(o) {
    const r = {};
    return (
      o.integrity && (r.integrity = o.integrity),
      o.referrerPolicy && (r.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (r.credentials = "include")
        : o.crossOrigin === "anonymous"
          ? (r.credentials = "omit")
          : (r.credentials = "same-origin"),
      r
    );
  }
  function l(o) {
    if (o.ep) return;
    o.ep = !0;
    const r = i(o);
    fetch(o.href, r);
  }
})();
var ru = { exports: {} },
  al = {};
var W1;
function Rg() {
  if (W1) return al;
  W1 = 1;
  var c = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.fragment");
  function i(l, o, r) {
    var u = null;
    if (
      (r !== void 0 && (u = "" + r),
      o.key !== void 0 && (u = "" + o.key),
      "key" in o)
    ) {
      r = {};
      for (var d in o) d !== "key" && (r[d] = o[d]);
    } else r = o;
    return (
      (o = r.ref),
      { $$typeof: c, type: l, key: u, ref: o !== void 0 ? o : null, props: r }
    );
  }
  return ((al.Fragment = a), (al.jsx = i), (al.jsxs = i), al);
}
var I1;
function Cg() {
  return (I1 || ((I1 = 1), (ru.exports = Rg())), ru.exports);
}
var x = Cg(),
  uu = { exports: {} },
  wt = {};
var P1;
function Dg() {
  if (P1) return wt;
  P1 = 1;
  var c = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.portal"),
    i = Symbol.for("react.fragment"),
    l = Symbol.for("react.strict_mode"),
    o = Symbol.for("react.profiler"),
    r = Symbol.for("react.consumer"),
    u = Symbol.for("react.context"),
    d = Symbol.for("react.forward_ref"),
    h = Symbol.for("react.suspense"),
    g = Symbol.for("react.memo"),
    y = Symbol.for("react.lazy"),
    b = Symbol.for("react.activity"),
    p = Symbol.iterator;
  function M(O) {
    return O === null || typeof O != "object"
      ? null
      : ((O = (p && O[p]) || O["@@iterator"]),
        typeof O == "function" ? O : null);
  }
  var k = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    w = Object.assign,
    T = {};
  function D(O, Z, st) {
    ((this.props = O),
      (this.context = Z),
      (this.refs = T),
      (this.updater = st || k));
  }
  ((D.prototype.isReactComponent = {}),
    (D.prototype.setState = function (O, Z) {
      if (typeof O != "object" && typeof O != "function" && O != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, O, Z, "setState");
    }),
    (D.prototype.forceUpdate = function (O) {
      this.updater.enqueueForceUpdate(this, O, "forceUpdate");
    }));
  function B() {}
  B.prototype = D.prototype;
  function A(O, Z, st) {
    ((this.props = O),
      (this.context = Z),
      (this.refs = T),
      (this.updater = st || k));
  }
  var _ = (A.prototype = new B());
  ((_.constructor = A), w(_, D.prototype), (_.isPureReactComponent = !0));
  var V = Array.isArray;
  function L() {}
  var R = { H: null, A: null, T: null, S: null },
    E = Object.prototype.hasOwnProperty;
  function j(O, Z, st) {
    var ct = st.ref;
    return {
      $$typeof: c,
      type: O,
      key: Z,
      ref: ct !== void 0 ? ct : null,
      props: st,
    };
  }
  function F(O, Z) {
    return j(O.type, Z, O.props);
  }
  function lt(O) {
    return typeof O == "object" && O !== null && O.$$typeof === c;
  }
  function nt(O) {
    var Z = { "=": "=0", ":": "=2" };
    return (
      "$" +
      O.replace(/[=:]/g, function (st) {
        return Z[st];
      })
    );
  }
  var P = /\/+/g;
  function ut(O, Z) {
    return typeof O == "object" && O !== null && O.key != null
      ? nt("" + O.key)
      : Z.toString(36);
  }
  function xt(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (
          (typeof O.status == "string"
            ? O.then(L, L)
            : ((O.status = "pending"),
              O.then(
                function (Z) {
                  O.status === "pending" &&
                    ((O.status = "fulfilled"), (O.value = Z));
                },
                function (Z) {
                  O.status === "pending" &&
                    ((O.status = "rejected"), (O.reason = Z));
                },
              )),
          O.status)
        ) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function G(O, Z, st, ct, ot) {
    var rt = typeof O;
    (rt === "undefined" || rt === "boolean") && (O = null);
    var Tt = !1;
    if (O === null) Tt = !0;
    else
      switch (rt) {
        case "bigint":
        case "string":
        case "number":
          Tt = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case c:
            case a:
              Tt = !0;
              break;
            case y:
              return ((Tt = O._init), G(Tt(O._payload), Z, st, ct, ot));
          }
      }
    if (Tt)
      return (
        (ot = ot(O)),
        (Tt = ct === "" ? "." + ut(O, 0) : ct),
        V(ot)
          ? ((st = ""),
            Tt != null && (st = Tt.replace(P, "$&/") + "/"),
            G(ot, Z, st, "", function (rn) {
              return rn;
            }))
          : ot != null &&
            (lt(ot) &&
              (ot = F(
                ot,
                st +
                  (ot.key == null || (O && O.key === ot.key)
                    ? ""
                    : ("" + ot.key).replace(P, "$&/") + "/") +
                  Tt,
              )),
            Z.push(ot)),
        1
      );
    Tt = 0;
    var we = ct === "" ? "." : ct + ":";
    if (V(O))
      for (var re = 0; re < O.length; re++)
        ((ct = O[re]), (rt = we + ut(ct, re)), (Tt += G(ct, Z, st, rt, ot)));
    else if (((re = M(O)), typeof re == "function"))
      for (O = re.call(O), re = 0; !(ct = O.next()).done;)
        ((ct = ct.value),
          (rt = we + ut(ct, re++)),
          (Tt += G(ct, Z, st, rt, ot)));
    else if (rt === "object") {
      if (typeof O.then == "function") return G(xt(O), Z, st, ct, ot);
      throw (
        (Z = String(O)),
        Error(
          "Objects are not valid as a React child (found: " +
            (Z === "[object Object]"
              ? "object with keys {" + Object.keys(O).join(", ") + "}"
              : Z) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return Tt;
  }
  function at(O, Z, st) {
    if (O == null) return O;
    var ct = [],
      ot = 0;
    return (
      G(O, ct, "", "", function (rt) {
        return Z.call(st, rt, ot++);
      }),
      ct
    );
  }
  function gt(O) {
    if (O._status === -1) {
      var Z = O._result;
      ((Z = Z()),
        Z.then(
          function (st) {
            (O._status === 0 || O._status === -1) &&
              ((O._status = 1), (O._result = st));
          },
          function (st) {
            (O._status === 0 || O._status === -1) &&
              ((O._status = 2), (O._result = st));
          },
        ),
        O._status === -1 && ((O._status = 0), (O._result = Z)));
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var Et =
      typeof reportError == "function"
        ? reportError
        : function (O) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var Z = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof O == "object" &&
                  O !== null &&
                  typeof O.message == "string"
                    ? String(O.message)
                    : String(O),
                error: O,
              });
              if (!window.dispatchEvent(Z)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", O);
              return;
            }
            console.error(O);
          },
    Ut = {
      map: at,
      forEach: function (O, Z, st) {
        at(
          O,
          function () {
            Z.apply(this, arguments);
          },
          st,
        );
      },
      count: function (O) {
        var Z = 0;
        return (
          at(O, function () {
            Z++;
          }),
          Z
        );
      },
      toArray: function (O) {
        return (
          at(O, function (Z) {
            return Z;
          }) || []
        );
      },
      only: function (O) {
        if (!lt(O))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return O;
      },
    };
  return (
    (wt.Activity = b),
    (wt.Children = Ut),
    (wt.Component = D),
    (wt.Fragment = i),
    (wt.Profiler = o),
    (wt.PureComponent = A),
    (wt.StrictMode = l),
    (wt.Suspense = h),
    (wt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = R),
    (wt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (O) {
        return R.H.useMemoCache(O);
      },
    }),
    (wt.cache = function (O) {
      return function () {
        return O.apply(null, arguments);
      };
    }),
    (wt.cacheSignal = function () {
      return null;
    }),
    (wt.cloneElement = function (O, Z, st) {
      if (O == null)
        throw Error(
          "The argument must be a React element, but you passed " + O + ".",
        );
      var ct = w({}, O.props),
        ot = O.key;
      if (Z != null)
        for (rt in (Z.key !== void 0 && (ot = "" + Z.key), Z))
          !E.call(Z, rt) ||
            rt === "key" ||
            rt === "__self" ||
            rt === "__source" ||
            (rt === "ref" && Z.ref === void 0) ||
            (ct[rt] = Z[rt]);
      var rt = arguments.length - 2;
      if (rt === 1) ct.children = st;
      else if (1 < rt) {
        for (var Tt = Array(rt), we = 0; we < rt; we++)
          Tt[we] = arguments[we + 2];
        ct.children = Tt;
      }
      return j(O.type, ot, ct);
    }),
    (wt.createContext = function (O) {
      return (
        (O = {
          $$typeof: u,
          _currentValue: O,
          _currentValue2: O,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (O.Provider = O),
        (O.Consumer = { $$typeof: r, _context: O }),
        O
      );
    }),
    (wt.createElement = function (O, Z, st) {
      var ct,
        ot = {},
        rt = null;
      if (Z != null)
        for (ct in (Z.key !== void 0 && (rt = "" + Z.key), Z))
          E.call(Z, ct) &&
            ct !== "key" &&
            ct !== "__self" &&
            ct !== "__source" &&
            (ot[ct] = Z[ct]);
      var Tt = arguments.length - 2;
      if (Tt === 1) ot.children = st;
      else if (1 < Tt) {
        for (var we = Array(Tt), re = 0; re < Tt; re++)
          we[re] = arguments[re + 2];
        ot.children = we;
      }
      if (O && O.defaultProps)
        for (ct in ((Tt = O.defaultProps), Tt))
          ot[ct] === void 0 && (ot[ct] = Tt[ct]);
      return j(O, rt, ot);
    }),
    (wt.createRef = function () {
      return { current: null };
    }),
    (wt.forwardRef = function (O) {
      return { $$typeof: d, render: O };
    }),
    (wt.isValidElement = lt),
    (wt.lazy = function (O) {
      return { $$typeof: y, _payload: { _status: -1, _result: O }, _init: gt };
    }),
    (wt.memo = function (O, Z) {
      return { $$typeof: g, type: O, compare: Z === void 0 ? null : Z };
    }),
    (wt.startTransition = function (O) {
      var Z = R.T,
        st = {};
      R.T = st;
      try {
        var ct = O(),
          ot = R.S;
        (ot !== null && ot(st, ct),
          typeof ct == "object" &&
            ct !== null &&
            typeof ct.then == "function" &&
            ct.then(L, Et));
      } catch (rt) {
        Et(rt);
      } finally {
        (Z !== null && st.types !== null && (Z.types = st.types), (R.T = Z));
      }
    }),
    (wt.unstable_useCacheRefresh = function () {
      return R.H.useCacheRefresh();
    }),
    (wt.use = function (O) {
      return R.H.use(O);
    }),
    (wt.useActionState = function (O, Z, st) {
      return R.H.useActionState(O, Z, st);
    }),
    (wt.useCallback = function (O, Z) {
      return R.H.useCallback(O, Z);
    }),
    (wt.useContext = function (O) {
      return R.H.useContext(O);
    }),
    (wt.useDebugValue = function () {}),
    (wt.useDeferredValue = function (O, Z) {
      return R.H.useDeferredValue(O, Z);
    }),
    (wt.useEffect = function (O, Z) {
      return R.H.useEffect(O, Z);
    }),
    (wt.useEffectEvent = function (O) {
      return R.H.useEffectEvent(O);
    }),
    (wt.useId = function () {
      return R.H.useId();
    }),
    (wt.useImperativeHandle = function (O, Z, st) {
      return R.H.useImperativeHandle(O, Z, st);
    }),
    (wt.useInsertionEffect = function (O, Z) {
      return R.H.useInsertionEffect(O, Z);
    }),
    (wt.useLayoutEffect = function (O, Z) {
      return R.H.useLayoutEffect(O, Z);
    }),
    (wt.useMemo = function (O, Z) {
      return R.H.useMemo(O, Z);
    }),
    (wt.useOptimistic = function (O, Z) {
      return R.H.useOptimistic(O, Z);
    }),
    (wt.useReducer = function (O, Z, st) {
      return R.H.useReducer(O, Z, st);
    }),
    (wt.useRef = function (O) {
      return R.H.useRef(O);
    }),
    (wt.useState = function (O) {
      return R.H.useState(O);
    }),
    (wt.useSyncExternalStore = function (O, Z, st) {
      return R.H.useSyncExternalStore(O, Z, st);
    }),
    (wt.useTransition = function () {
      return R.H.useTransition();
    }),
    (wt.version = "19.2.6"),
    wt
  );
}
var td;
function Yu() {
  return (td || ((td = 1), (uu.exports = Dg())), uu.exports);
}
var ne = Yu(),
  fu = { exports: {} },
  sl = {},
  hu = { exports: {} },
  du = {};
var ed;
function Ng() {
  return (
    ed ||
      ((ed = 1),
      (function (c) {
        function a(G, at) {
          var gt = G.length;
          G.push(at);
          t: for (; 0 < gt;) {
            var Et = (gt - 1) >>> 1,
              Ut = G[Et];
            if (0 < o(Ut, at)) ((G[Et] = at), (G[gt] = Ut), (gt = Et));
            else break t;
          }
        }
        function i(G) {
          return G.length === 0 ? null : G[0];
        }
        function l(G) {
          if (G.length === 0) return null;
          var at = G[0],
            gt = G.pop();
          if (gt !== at) {
            G[0] = gt;
            t: for (var Et = 0, Ut = G.length, O = Ut >>> 1; Et < O;) {
              var Z = 2 * (Et + 1) - 1,
                st = G[Z],
                ct = Z + 1,
                ot = G[ct];
              if (0 > o(st, gt))
                ct < Ut && 0 > o(ot, st)
                  ? ((G[Et] = ot), (G[ct] = gt), (Et = ct))
                  : ((G[Et] = st), (G[Z] = gt), (Et = Z));
              else if (ct < Ut && 0 > o(ot, gt))
                ((G[Et] = ot), (G[ct] = gt), (Et = ct));
              else break t;
            }
          }
          return at;
        }
        function o(G, at) {
          var gt = G.sortIndex - at.sortIndex;
          return gt !== 0 ? gt : G.id - at.id;
        }
        if (
          ((c.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var r = performance;
          c.unstable_now = function () {
            return r.now();
          };
        } else {
          var u = Date,
            d = u.now();
          c.unstable_now = function () {
            return u.now() - d;
          };
        }
        var h = [],
          g = [],
          y = 1,
          b = null,
          p = 3,
          M = !1,
          k = !1,
          w = !1,
          T = !1,
          D = typeof setTimeout == "function" ? setTimeout : null,
          B = typeof clearTimeout == "function" ? clearTimeout : null,
          A = typeof setImmediate < "u" ? setImmediate : null;
        function _(G) {
          for (var at = i(g); at !== null;) {
            if (at.callback === null) l(g);
            else if (at.startTime <= G)
              (l(g), (at.sortIndex = at.expirationTime), a(h, at));
            else break;
            at = i(g);
          }
        }
        function V(G) {
          if (((w = !1), _(G), !k))
            if (i(h) !== null) ((k = !0), L || ((L = !0), nt()));
            else {
              var at = i(g);
              at !== null && xt(V, at.startTime - G);
            }
        }
        var L = !1,
          R = -1,
          E = 5,
          j = -1;
        function F() {
          return T ? !0 : !(c.unstable_now() - j < E);
        }
        function lt() {
          if (((T = !1), L)) {
            var G = c.unstable_now();
            j = G;
            var at = !0;
            try {
              t: {
                ((k = !1), w && ((w = !1), B(R), (R = -1)), (M = !0));
                var gt = p;
                try {
                  e: {
                    for (
                      _(G), b = i(h);
                      b !== null && !(b.expirationTime > G && F());
                    ) {
                      var Et = b.callback;
                      if (typeof Et == "function") {
                        ((b.callback = null), (p = b.priorityLevel));
                        var Ut = Et(b.expirationTime <= G);
                        if (((G = c.unstable_now()), typeof Ut == "function")) {
                          ((b.callback = Ut), _(G), (at = !0));
                          break e;
                        }
                        (b === i(h) && l(h), _(G));
                      } else l(h);
                      b = i(h);
                    }
                    if (b !== null) at = !0;
                    else {
                      var O = i(g);
                      (O !== null && xt(V, O.startTime - G), (at = !1));
                    }
                  }
                  break t;
                } finally {
                  ((b = null), (p = gt), (M = !1));
                }
                at = void 0;
              }
            } finally {
              at ? nt() : (L = !1);
            }
          }
        }
        var nt;
        if (typeof A == "function")
          nt = function () {
            A(lt);
          };
        else if (typeof MessageChannel < "u") {
          var P = new MessageChannel(),
            ut = P.port2;
          ((P.port1.onmessage = lt),
            (nt = function () {
              ut.postMessage(null);
            }));
        } else
          nt = function () {
            D(lt, 0);
          };
        function xt(G, at) {
          R = D(function () {
            G(c.unstable_now());
          }, at);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (G) {
            G.callback = null;
          }),
          (c.unstable_forceFrameRate = function (G) {
            0 > G || 125 < G
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (E = 0 < G ? Math.floor(1e3 / G) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return p;
          }),
          (c.unstable_next = function (G) {
            switch (p) {
              case 1:
              case 2:
              case 3:
                var at = 3;
                break;
              default:
                at = p;
            }
            var gt = p;
            p = at;
            try {
              return G();
            } finally {
              p = gt;
            }
          }),
          (c.unstable_requestPaint = function () {
            T = !0;
          }),
          (c.unstable_runWithPriority = function (G, at) {
            switch (G) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                G = 3;
            }
            var gt = p;
            p = G;
            try {
              return at();
            } finally {
              p = gt;
            }
          }),
          (c.unstable_scheduleCallback = function (G, at, gt) {
            var Et = c.unstable_now();
            switch (
              (typeof gt == "object" && gt !== null
                ? ((gt = gt.delay),
                  (gt = typeof gt == "number" && 0 < gt ? Et + gt : Et))
                : (gt = Et),
              G)
            ) {
              case 1:
                var Ut = -1;
                break;
              case 2:
                Ut = 250;
                break;
              case 5:
                Ut = 1073741823;
                break;
              case 4:
                Ut = 1e4;
                break;
              default:
                Ut = 5e3;
            }
            return (
              (Ut = gt + Ut),
              (G = {
                id: y++,
                callback: at,
                priorityLevel: G,
                startTime: gt,
                expirationTime: Ut,
                sortIndex: -1,
              }),
              gt > Et
                ? ((G.sortIndex = gt),
                  a(g, G),
                  i(h) === null &&
                    G === i(g) &&
                    (w ? (B(R), (R = -1)) : (w = !0), xt(V, gt - Et)))
                : ((G.sortIndex = Ut),
                  a(h, G),
                  k || M || ((k = !0), L || ((L = !0), nt()))),
              G
            );
          }),
          (c.unstable_shouldYield = F),
          (c.unstable_wrapCallback = function (G) {
            var at = p;
            return function () {
              var gt = p;
              p = at;
              try {
                return G.apply(this, arguments);
              } finally {
                p = gt;
              }
            };
          }));
      })(du)),
    du
  );
}
var ad;
function Og() {
  return (ad || ((ad = 1), (hu.exports = Ng())), hu.exports);
}
var mu = { exports: {} },
  ze = {};
var sd;
function zg() {
  if (sd) return ze;
  sd = 1;
  var c = Yu();
  function a(h) {
    var g = "https://react.dev/errors/" + h;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var y = 2; y < arguments.length; y++)
        g += "&args[]=" + encodeURIComponent(arguments[y]);
    }
    return (
      "Minified React error #" +
      h +
      "; visit " +
      g +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function i() {}
  var l = {
      d: {
        f: i,
        r: function () {
          throw Error(a(522));
        },
        D: i,
        C: i,
        L: i,
        m: i,
        X: i,
        S: i,
        M: i,
      },
      p: 0,
      findDOMNode: null,
    },
    o = Symbol.for("react.portal");
  function r(h, g, y) {
    var b =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: b == null ? null : "" + b,
      children: h,
      containerInfo: g,
      implementation: y,
    };
  }
  var u = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function d(h, g) {
    if (h === "font") return "";
    if (typeof g == "string") return g === "use-credentials" ? g : "";
  }
  return (
    (ze.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l),
    (ze.createPortal = function (h, g) {
      var y =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!g || (g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11))
        throw Error(a(299));
      return r(h, g, null, y);
    }),
    (ze.flushSync = function (h) {
      var g = u.T,
        y = l.p;
      try {
        if (((u.T = null), (l.p = 2), h)) return h();
      } finally {
        ((u.T = g), (l.p = y), l.d.f());
      }
    }),
    (ze.preconnect = function (h, g) {
      typeof h == "string" &&
        (g
          ? ((g = g.crossOrigin),
            (g =
              typeof g == "string"
                ? g === "use-credentials"
                  ? g
                  : ""
                : void 0))
          : (g = null),
        l.d.C(h, g));
    }),
    (ze.prefetchDNS = function (h) {
      typeof h == "string" && l.d.D(h);
    }),
    (ze.preinit = function (h, g) {
      if (typeof h == "string" && g && typeof g.as == "string") {
        var y = g.as,
          b = d(y, g.crossOrigin),
          p = typeof g.integrity == "string" ? g.integrity : void 0,
          M = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
        y === "style"
          ? l.d.S(h, typeof g.precedence == "string" ? g.precedence : void 0, {
              crossOrigin: b,
              integrity: p,
              fetchPriority: M,
            })
          : y === "script" &&
            l.d.X(h, {
              crossOrigin: b,
              integrity: p,
              fetchPriority: M,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
      }
    }),
    (ze.preinitModule = function (h, g) {
      if (typeof h == "string")
        if (typeof g == "object" && g !== null) {
          if (g.as == null || g.as === "script") {
            var y = d(g.as, g.crossOrigin);
            l.d.M(h, {
              crossOrigin: y,
              integrity: typeof g.integrity == "string" ? g.integrity : void 0,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
          }
        } else g == null && l.d.M(h);
    }),
    (ze.preload = function (h, g) {
      if (
        typeof h == "string" &&
        typeof g == "object" &&
        g !== null &&
        typeof g.as == "string"
      ) {
        var y = g.as,
          b = d(y, g.crossOrigin);
        l.d.L(h, y, {
          crossOrigin: b,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          type: typeof g.type == "string" ? g.type : void 0,
          fetchPriority:
            typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
          referrerPolicy:
            typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
          imageSrcSet:
            typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
          imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
          media: typeof g.media == "string" ? g.media : void 0,
        });
      }
    }),
    (ze.preloadModule = function (h, g) {
      if (typeof h == "string")
        if (g) {
          var y = d(g.as, g.crossOrigin);
          l.d.m(h, {
            as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
            crossOrigin: y,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          });
        } else l.d.m(h);
    }),
    (ze.requestFormReset = function (h) {
      l.d.r(h);
    }),
    (ze.unstable_batchedUpdates = function (h, g) {
      return h(g);
    }),
    (ze.useFormState = function (h, g, y) {
      return u.H.useFormState(h, g, y);
    }),
    (ze.useFormStatus = function () {
      return u.H.useHostTransitionStatus();
    }),
    (ze.version = "19.2.6"),
    ze
  );
}
var id;
function Hg() {
  if (id) return mu.exports;
  id = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (a) {
        console.error(a);
      }
  }
  return (c(), (mu.exports = zg()), mu.exports);
}
var nd;
function jg() {
  if (nd) return sl;
  nd = 1;
  var c = Og(),
    a = Yu(),
    i = Hg();
  function l(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var s = 2; s < arguments.length; s++)
        e += "&args[]=" + encodeURIComponent(arguments[s]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function o(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function r(t) {
    var e = t,
      s = t;
    if (t.alternate) for (; e.return;) e = e.return;
    else {
      t = e;
      do ((e = t), (e.flags & 4098) !== 0 && (s = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? s : null;
  }
  function u(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function d(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function h(t) {
    if (r(t) !== t) throw Error(l(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = r(t)), e === null)) throw Error(l(188));
      return e !== t ? null : t;
    }
    for (var s = t, n = e; ;) {
      var f = s.return;
      if (f === null) break;
      var m = f.alternate;
      if (m === null) {
        if (((n = f.return), n !== null)) {
          s = n;
          continue;
        }
        break;
      }
      if (f.child === m.child) {
        for (m = f.child; m;) {
          if (m === s) return (h(f), t);
          if (m === n) return (h(f), e);
          m = m.sibling;
        }
        throw Error(l(188));
      }
      if (s.return !== n.return) ((s = f), (n = m));
      else {
        for (var v = !1, S = f.child; S;) {
          if (S === s) {
            ((v = !0), (s = f), (n = m));
            break;
          }
          if (S === n) {
            ((v = !0), (n = f), (s = m));
            break;
          }
          S = S.sibling;
        }
        if (!v) {
          for (S = m.child; S;) {
            if (S === s) {
              ((v = !0), (s = m), (n = f));
              break;
            }
            if (S === n) {
              ((v = !0), (n = m), (s = f));
              break;
            }
            S = S.sibling;
          }
          if (!v) throw Error(l(189));
        }
      }
      if (s.alternate !== n) throw Error(l(190));
    }
    if (s.tag !== 3) throw Error(l(188));
    return s.stateNode.current === s ? t : e;
  }
  function y(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = y(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var b = Object.assign,
    p = Symbol.for("react.element"),
    M = Symbol.for("react.transitional.element"),
    k = Symbol.for("react.portal"),
    w = Symbol.for("react.fragment"),
    T = Symbol.for("react.strict_mode"),
    D = Symbol.for("react.profiler"),
    B = Symbol.for("react.consumer"),
    A = Symbol.for("react.context"),
    _ = Symbol.for("react.forward_ref"),
    V = Symbol.for("react.suspense"),
    L = Symbol.for("react.suspense_list"),
    R = Symbol.for("react.memo"),
    E = Symbol.for("react.lazy"),
    j = Symbol.for("react.activity"),
    F = Symbol.for("react.memo_cache_sentinel"),
    lt = Symbol.iterator;
  function nt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (lt && t[lt]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var P = Symbol.for("react.client.reference");
  function ut(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === P ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case w:
        return "Fragment";
      case D:
        return "Profiler";
      case T:
        return "StrictMode";
      case V:
        return "Suspense";
      case L:
        return "SuspenseList";
      case j:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case k:
          return "Portal";
        case A:
          return t.displayName || "Context";
        case B:
          return (t._context.displayName || "Context") + ".Consumer";
        case _:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case R:
          return (
            (e = t.displayName || null),
            e !== null ? e : ut(t.type) || "Memo"
          );
        case E:
          ((e = t._payload), (t = t._init));
          try {
            return ut(t(e));
          } catch {}
      }
    return null;
  }
  var xt = Array.isArray,
    G = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    at = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    gt = { pending: !1, data: null, method: null, action: null },
    Et = [],
    Ut = -1;
  function O(t) {
    return { current: t };
  }
  function Z(t) {
    0 > Ut || ((t.current = Et[Ut]), (Et[Ut] = null), Ut--);
  }
  function st(t, e) {
    (Ut++, (Et[Ut] = t.current), (t.current = e));
  }
  var ct = O(null),
    ot = O(null),
    rt = O(null),
    Tt = O(null);
  function we(t, e) {
    switch ((st(rt, e), st(ot, t), st(ct, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? M1(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = M1(e)), (t = k1(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (Z(ct), st(ct, t));
  }
  function re() {
    (Z(ct), Z(ot), Z(rt));
  }
  function rn(t) {
    t.memoizedState !== null && st(Tt, t);
    var e = ct.current,
      s = k1(e, t.type);
    e !== s && (st(ot, t), st(ct, s));
  }
  function bl(t) {
    (ot.current === t && (Z(ct), Z(ot)),
      Tt.current === t && (Z(Tt), (In._currentValue = gt)));
  }
  var Qo, $u;
  function Zs(t) {
    if (Qo === void 0)
      try {
        throw Error();
      } catch (s) {
        var e = s.stack.trim().match(/\n( *(at )?)/);
        ((Qo = (e && e[1]) || ""),
          ($u =
            -1 <
            s.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < s.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Qo +
      t +
      $u
    );
  }
  var Ko = !1;
  function Zo(t, e) {
    if (!t || Ko) return "";
    Ko = !0;
    var s = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var W = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(W.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(W, []);
                } catch (Y) {
                  var X = Y;
                }
                Reflect.construct(t, [], W);
              } else {
                try {
                  W.call();
                } catch (Y) {
                  X = Y;
                }
                t.call(W.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (Y) {
                X = Y;
              }
              (W = t()) &&
                typeof W.catch == "function" &&
                W.catch(function () {});
            }
          } catch (Y) {
            if (Y && X && typeof Y.stack == "string") return [Y.stack, X.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var f = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      f &&
        f.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var m = n.DetermineComponentFrameRoot(),
        v = m[0],
        S = m[1];
      if (v && S) {
        var C = v.split(`
`),
          q = S.split(`
`);
        for (
          f = n = 0;
          n < C.length && !C[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; f < q.length && !q[f].includes("DetermineComponentFrameRoot");)
          f++;
        if (n === C.length || f === q.length)
          for (
            n = C.length - 1, f = q.length - 1;
            1 <= n && 0 <= f && C[n] !== q[f];
          )
            f--;
        for (; 1 <= n && 0 <= f; n--, f--)
          if (C[n] !== q[f]) {
            if (n !== 1 || f !== 1)
              do
                if ((n--, f--, 0 > f || C[n] !== q[f])) {
                  var K =
                    `
` + C[n].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      K.includes("<anonymous>") &&
                      (K = K.replace("<anonymous>", t.displayName)),
                    K
                  );
                }
              while (1 <= n && 0 <= f);
            break;
          }
      }
    } finally {
      ((Ko = !1), (Error.prepareStackTrace = s));
    }
    return (s = t ? t.displayName || t.name : "") ? Zs(s) : "";
  }
  function n2(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Zs(t.type);
      case 16:
        return Zs("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Zs("Suspense Fallback")
          : Zs("Suspense");
      case 19:
        return Zs("SuspenseList");
      case 0:
      case 15:
        return Zo(t.type, !1);
      case 11:
        return Zo(t.type.render, !1);
      case 1:
        return Zo(t.type, !0);
      case 31:
        return Zs("Activity");
      default:
        return "";
    }
  }
  function Fu(t) {
    try {
      var e = "",
        s = null;
      do ((e += n2(t, s)), (s = t), (t = t.return));
      while (t);
      return e;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var Jo = Object.prototype.hasOwnProperty,
    $o = c.unstable_scheduleCallback,
    Fo = c.unstable_cancelCallback,
    l2 = c.unstable_shouldYield,
    o2 = c.unstable_requestPaint,
    ta = c.unstable_now,
    c2 = c.unstable_getCurrentPriorityLevel,
    Wu = c.unstable_ImmediatePriority,
    Iu = c.unstable_UserBlockingPriority,
    yl = c.unstable_NormalPriority,
    r2 = c.unstable_LowPriority,
    Pu = c.unstable_IdlePriority,
    u2 = c.log,
    f2 = c.unstable_setDisableYieldValue,
    un = null,
    ea = null;
  function gs(t) {
    if (
      (typeof u2 == "function" && f2(t),
      ea && typeof ea.setStrictMode == "function")
    )
      try {
        ea.setStrictMode(un, t);
      } catch {}
  }
  var aa = Math.clz32 ? Math.clz32 : m2,
    h2 = Math.log,
    d2 = Math.LN2;
  function m2(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((h2(t) / d2) | 0)) | 0);
  }
  var vl = 256,
    Ml = 262144,
    kl = 4194304;
  function Js(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function wl(t, e, s) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var f = 0,
      m = t.suspendedLanes,
      v = t.pingedLanes;
    t = t.warmLanes;
    var S = n & 134217727;
    return (
      S !== 0
        ? ((n = S & ~m),
          n !== 0
            ? (f = Js(n))
            : ((v &= S),
              v !== 0
                ? (f = Js(v))
                : s || ((s = S & ~t), s !== 0 && (f = Js(s)))))
        : ((S = n & ~m),
          S !== 0
            ? (f = Js(S))
            : v !== 0
              ? (f = Js(v))
              : s || ((s = n & ~t), s !== 0 && (f = Js(s)))),
      f === 0
        ? 0
        : e !== 0 &&
            e !== f &&
            (e & m) === 0 &&
            ((m = f & -f),
            (s = e & -e),
            m >= s || (m === 32 && (s & 4194048) !== 0))
          ? e
          : f
    );
  }
  function fn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function g2(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function tf() {
    var t = kl;
    return ((kl <<= 1), (kl & 62914560) === 0 && (kl = 4194304), t);
  }
  function Wo(t) {
    for (var e = [], s = 0; 31 > s; s++) e.push(t);
    return e;
  }
  function hn(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function p2(t, e, s, n, f, m) {
    var v = t.pendingLanes;
    ((t.pendingLanes = s),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= s),
      (t.entangledLanes &= s),
      (t.errorRecoveryDisabledLanes &= s),
      (t.shellSuspendCounter = 0));
    var S = t.entanglements,
      C = t.expirationTimes,
      q = t.hiddenUpdates;
    for (s = v & ~s; 0 < s;) {
      var K = 31 - aa(s),
        W = 1 << K;
      ((S[K] = 0), (C[K] = -1));
      var X = q[K];
      if (X !== null)
        for (q[K] = null, K = 0; K < X.length; K++) {
          var Y = X[K];
          Y !== null && (Y.lane &= -536870913);
        }
      s &= ~W;
    }
    (n !== 0 && ef(t, n, 0),
      m !== 0 && f === 0 && t.tag !== 0 && (t.suspendedLanes |= m & ~(v & ~e)));
  }
  function ef(t, e, s) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var n = 31 - aa(e);
    ((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (s & 261930)));
  }
  function af(t, e) {
    var s = (t.entangledLanes |= e);
    for (t = t.entanglements; s;) {
      var n = 31 - aa(s),
        f = 1 << n;
      ((f & e) | (t[n] & e) && (t[n] |= e), (s &= ~f));
    }
  }
  function sf(t, e) {
    var s = e & -e;
    return (
      (s = (s & 42) !== 0 ? 1 : Io(s)),
      (s & (t.suspendedLanes | e)) !== 0 ? 0 : s
    );
  }
  function Io(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Po(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function nf() {
    var t = at.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : V1(t.type));
  }
  function lf(t, e) {
    var s = at.p;
    try {
      return ((at.p = t), e());
    } finally {
      at.p = s;
    }
  }
  var ps = Math.random().toString(36).slice(2),
    Ae = "__reactFiber$" + ps,
    Ye = "__reactProps$" + ps,
    vi = "__reactContainer$" + ps,
    tc = "__reactEvents$" + ps,
    b2 = "__reactListeners$" + ps,
    y2 = "__reactHandles$" + ps,
    of = "__reactResources$" + ps,
    dn = "__reactMarker$" + ps;
  function ec(t) {
    (delete t[Ae], delete t[Ye], delete t[tc], delete t[b2], delete t[y2]);
  }
  function Mi(t) {
    var e = t[Ae];
    if (e) return e;
    for (var s = t.parentNode; s;) {
      if ((e = s[vi] || s[Ae])) {
        if (
          ((s = e.alternate),
          e.child !== null || (s !== null && s.child !== null))
        )
          for (t = R1(t); t !== null;) {
            if ((s = t[Ae])) return s;
            t = R1(t);
          }
        return e;
      }
      ((t = s), (s = t.parentNode));
    }
    return null;
  }
  function ki(t) {
    if ((t = t[Ae] || t[vi])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function mn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(l(33));
  }
  function wi(t) {
    var e = t[of];
    return (
      e ||
        (e = t[of] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function Se(t) {
    t[dn] = !0;
  }
  var cf = new Set(),
    rf = {};
  function $s(t, e) {
    (Si(t, e), Si(t + "Capture", e));
  }
  function Si(t, e) {
    for (rf[t] = e, t = 0; t < e.length; t++) cf.add(e[t]);
  }
  var v2 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    uf = {},
    ff = {};
  function M2(t) {
    return Jo.call(ff, t)
      ? !0
      : Jo.call(uf, t)
        ? !1
        : v2.test(t)
          ? (ff[t] = !0)
          : ((uf[t] = !0), !1);
  }
  function Sl(t, e, s) {
    if (M2(e))
      if (s === null) t.removeAttribute(e);
      else {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + s);
      }
  }
  function xl(t, e, s) {
    if (s === null) t.removeAttribute(e);
    else {
      switch (typeof s) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + s);
    }
  }
  function $a(t, e, s, n) {
    if (n === null) t.removeAttribute(s);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(s);
          return;
      }
      t.setAttributeNS(e, s, "" + n);
    }
  }
  function ba(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function hf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function k2(t, e, s) {
    var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var f = n.get,
        m = n.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return f.call(this);
          },
          set: function (v) {
            ((s = "" + v), m.call(this, v));
          },
        }),
        Object.defineProperty(t, e, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return s;
          },
          setValue: function (v) {
            s = "" + v;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function ac(t) {
    if (!t._valueTracker) {
      var e = hf(t) ? "checked" : "value";
      t._valueTracker = k2(t, e, "" + t[e]);
    }
  }
  function df(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var s = e.getValue(),
      n = "";
    return (
      t && (n = hf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = n),
      t !== s ? (e.setValue(t), !0) : !1
    );
  }
  function Tl(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var w2 = /[\n"\\]/g;
  function ya(t) {
    return t.replace(w2, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function sc(t, e, s, n, f, m, v, S) {
    ((t.name = ""),
      v != null &&
      typeof v != "function" &&
      typeof v != "symbol" &&
      typeof v != "boolean"
        ? (t.type = v)
        : t.removeAttribute("type"),
      e != null
        ? v === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + ba(e))
          : t.value !== "" + ba(e) && (t.value = "" + ba(e))
        : (v !== "submit" && v !== "reset") || t.removeAttribute("value"),
      e != null
        ? ic(t, v, ba(e))
        : s != null
          ? ic(t, v, ba(s))
          : n != null && t.removeAttribute("value"),
      f == null && m != null && (t.defaultChecked = !!m),
      f != null &&
        (t.checked = f && typeof f != "function" && typeof f != "symbol"),
      S != null &&
      typeof S != "function" &&
      typeof S != "symbol" &&
      typeof S != "boolean"
        ? (t.name = "" + ba(S))
        : t.removeAttribute("name"));
  }
  function mf(t, e, s, n, f, m, v, S) {
    if (
      (m != null &&
        typeof m != "function" &&
        typeof m != "symbol" &&
        typeof m != "boolean" &&
        (t.type = m),
      e != null || s != null)
    ) {
      if (!((m !== "submit" && m !== "reset") || e != null)) {
        ac(t);
        return;
      }
      ((s = s != null ? "" + ba(s) : ""),
        (e = e != null ? "" + ba(e) : s),
        S || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((n = n ?? f),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (t.checked = S ? t.checked : !!n),
      (t.defaultChecked = !!n),
      v != null &&
        typeof v != "function" &&
        typeof v != "symbol" &&
        typeof v != "boolean" &&
        (t.name = v),
      ac(t));
  }
  function ic(t, e, s) {
    (e === "number" && Tl(t.ownerDocument) === t) ||
      t.defaultValue === "" + s ||
      (t.defaultValue = "" + s);
  }
  function xi(t, e, s, n) {
    if (((t = t.options), e)) {
      e = {};
      for (var f = 0; f < s.length; f++) e["$" + s[f]] = !0;
      for (s = 0; s < t.length; s++)
        ((f = e.hasOwnProperty("$" + t[s].value)),
          t[s].selected !== f && (t[s].selected = f),
          f && n && (t[s].defaultSelected = !0));
    } else {
      for (s = "" + ba(s), e = null, f = 0; f < t.length; f++) {
        if (t[f].value === s) {
          ((t[f].selected = !0), n && (t[f].defaultSelected = !0));
          return;
        }
        e !== null || t[f].disabled || (e = t[f]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function gf(t, e, s) {
    if (
      e != null &&
      ((e = "" + ba(e)), e !== t.value && (t.value = e), s == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = s != null ? "" + ba(s) : "";
  }
  function pf(t, e, s, n) {
    if (e == null) {
      if (n != null) {
        if (s != null) throw Error(l(92));
        if (xt(n)) {
          if (1 < n.length) throw Error(l(93));
          n = n[0];
        }
        s = n;
      }
      (s == null && (s = ""), (e = s));
    }
    ((s = ba(e)),
      (t.defaultValue = s),
      (n = t.textContent),
      n === s && n !== "" && n !== null && (t.value = n),
      ac(t));
  }
  function Ti(t, e) {
    if (e) {
      var s = t.firstChild;
      if (s && s === t.lastChild && s.nodeType === 3) {
        s.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var S2 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function bf(t, e, s) {
    var n = e.indexOf("--") === 0;
    s == null || typeof s == "boolean" || s === ""
      ? n
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : n
        ? t.setProperty(e, s)
        : typeof s != "number" || s === 0 || S2.has(e)
          ? e === "float"
            ? (t.cssFloat = s)
            : (t[e] = ("" + s).trim())
          : (t[e] = s + "px");
  }
  function yf(t, e, s) {
    if (e != null && typeof e != "object") throw Error(l(62));
    if (((t = t.style), s != null)) {
      for (var n in s)
        !s.hasOwnProperty(n) ||
          (e != null && e.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? t.setProperty(n, "")
            : n === "float"
              ? (t.cssFloat = "")
              : (t[n] = ""));
      for (var f in e)
        ((n = e[f]), e.hasOwnProperty(f) && s[f] !== n && bf(t, f, n));
    } else for (var m in e) e.hasOwnProperty(m) && bf(t, m, e[m]);
  }
  function nc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var x2 = new Map([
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
    T2 =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Al(t) {
    return T2.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Fa() {}
  var lc = null;
  function oc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Ai = null,
    Ei = null;
  function vf(t) {
    var e = ki(t);
    if (e && (t = e.stateNode)) {
      var s = t[Ye] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (sc(
              t,
              s.value,
              s.defaultValue,
              s.defaultValue,
              s.checked,
              s.defaultChecked,
              s.type,
              s.name,
            ),
            (e = s.name),
            s.type === "radio" && e != null)
          ) {
            for (s = t; s.parentNode;) s = s.parentNode;
            for (
              s = s.querySelectorAll(
                'input[name="' + ya("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < s.length;
              e++
            ) {
              var n = s[e];
              if (n !== t && n.form === t.form) {
                var f = n[Ye] || null;
                if (!f) throw Error(l(90));
                sc(
                  n,
                  f.value,
                  f.defaultValue,
                  f.defaultValue,
                  f.checked,
                  f.defaultChecked,
                  f.type,
                  f.name,
                );
              }
            }
            for (e = 0; e < s.length; e++)
              ((n = s[e]), n.form === t.form && df(n));
          }
          break t;
        case "textarea":
          gf(t, s.value, s.defaultValue);
          break t;
        case "select":
          ((e = s.value), e != null && xi(t, !!s.multiple, e, !1));
      }
    }
  }
  var cc = !1;
  function Mf(t, e, s) {
    if (cc) return t(e, s);
    cc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (
        ((cc = !1),
        (Ai !== null || Ei !== null) &&
          (mo(), Ai && ((e = Ai), (t = Ei), (Ei = Ai = null), vf(e), t)))
      )
        for (e = 0; e < t.length; e++) vf(t[e]);
    }
  }
  function gn(t, e) {
    var s = t.stateNode;
    if (s === null) return null;
    var n = s[Ye] || null;
    if (n === null) return null;
    s = n[e];
    t: switch (e) {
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
        ((n = !n.disabled) ||
          ((t = t.type),
          (n = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !n));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (s && typeof s != "function") throw Error(l(231, e, typeof s));
    return s;
  }
  var Wa = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    rc = !1;
  if (Wa)
    try {
      var pn = {};
      (Object.defineProperty(pn, "passive", {
        get: function () {
          rc = !0;
        },
      }),
        window.addEventListener("test", pn, pn),
        window.removeEventListener("test", pn, pn));
    } catch {
      rc = !1;
    }
  var bs = null,
    uc = null,
    El = null;
  function kf() {
    if (El) return El;
    var t,
      e = uc,
      s = e.length,
      n,
      f = "value" in bs ? bs.value : bs.textContent,
      m = f.length;
    for (t = 0; t < s && e[t] === f[t]; t++);
    var v = s - t;
    for (n = 1; n <= v && e[s - n] === f[m - n]; n++);
    return (El = f.slice(t, 1 < n ? 1 - n : void 0));
  }
  function Rl(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Cl() {
    return !0;
  }
  function wf() {
    return !1;
  }
  function Ve(t) {
    function e(s, n, f, m, v) {
      ((this._reactName = s),
        (this._targetInst = f),
        (this.type = n),
        (this.nativeEvent = m),
        (this.target = v),
        (this.currentTarget = null));
      for (var S in t)
        t.hasOwnProperty(S) && ((s = t[S]), (this[S] = s ? s(m) : m[S]));
      return (
        (this.isDefaultPrevented = (
          m.defaultPrevented != null ? m.defaultPrevented : m.returnValue === !1
        )
          ? Cl
          : wf),
        (this.isPropagationStopped = wf),
        this
      );
    }
    return (
      b(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var s = this.nativeEvent;
          s &&
            (s.preventDefault
              ? s.preventDefault()
              : typeof s.returnValue != "unknown" && (s.returnValue = !1),
            (this.isDefaultPrevented = Cl));
        },
        stopPropagation: function () {
          var s = this.nativeEvent;
          s &&
            (s.stopPropagation
              ? s.stopPropagation()
              : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0),
            (this.isPropagationStopped = Cl));
        },
        persist: function () {},
        isPersistent: Cl,
      }),
      e
    );
  }
  var Fs = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Dl = Ve(Fs),
    bn = b({}, Fs, { view: 0, detail: 0 }),
    A2 = Ve(bn),
    fc,
    hc,
    yn,
    Nl = b({}, bn, {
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
      getModifierState: mc,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== yn &&
              (yn && t.type === "mousemove"
                ? ((fc = t.screenX - yn.screenX), (hc = t.screenY - yn.screenY))
                : (hc = fc = 0),
              (yn = t)),
            fc);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : hc;
      },
    }),
    Sf = Ve(Nl),
    E2 = b({}, Nl, { dataTransfer: 0 }),
    R2 = Ve(E2),
    C2 = b({}, bn, { relatedTarget: 0 }),
    dc = Ve(C2),
    D2 = b({}, Fs, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    N2 = Ve(D2),
    O2 = b({}, Fs, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    z2 = Ve(O2),
    H2 = b({}, Fs, { data: 0 }),
    xf = Ve(H2),
    j2 = {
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
    B2 = {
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
    _2 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function U2(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = _2[t])
        ? !!e[t]
        : !1;
  }
  function mc() {
    return U2;
  }
  var q2 = b({}, bn, {
      key: function (t) {
        if (t.key) {
          var e = j2[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Rl(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? B2[t.keyCode] || "Unidentified"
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
      getModifierState: mc,
      charCode: function (t) {
        return t.type === "keypress" ? Rl(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Rl(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    X2 = Ve(q2),
    G2 = b({}, Nl, {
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
    Tf = Ve(G2),
    L2 = b({}, bn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: mc,
    }),
    Y2 = Ve(L2),
    V2 = b({}, Fs, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Q2 = Ve(V2),
    K2 = b({}, Nl, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Z2 = Ve(K2),
    J2 = b({}, Fs, { newState: 0, oldState: 0 }),
    $2 = Ve(J2),
    F2 = [9, 13, 27, 32],
    gc = Wa && "CompositionEvent" in window,
    vn = null;
  Wa && "documentMode" in document && (vn = document.documentMode);
  var W2 = Wa && "TextEvent" in window && !vn,
    Af = Wa && (!gc || (vn && 8 < vn && 11 >= vn)),
    Ef = " ",
    Rf = !1;
  function Cf(t, e) {
    switch (t) {
      case "keyup":
        return F2.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Df(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var Ri = !1;
  function I2(t, e) {
    switch (t) {
      case "compositionend":
        return Df(e);
      case "keypress":
        return e.which !== 32 ? null : ((Rf = !0), Ef);
      case "textInput":
        return ((t = e.data), t === Ef && Rf ? null : t);
      default:
        return null;
    }
  }
  function P2(t, e) {
    if (Ri)
      return t === "compositionend" || (!gc && Cf(t, e))
        ? ((t = kf()), (El = uc = bs = null), (Ri = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Af && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var tm = {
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
  function Nf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!tm[t.type] : e === "textarea";
  }
  function Of(t, e, s, n) {
    (Ai ? (Ei ? Ei.push(n) : (Ei = [n])) : (Ai = n),
      (e = ko(e, "onChange")),
      0 < e.length &&
        ((s = new Dl("onChange", "change", null, s, n)),
        t.push({ event: s, listeners: e })));
  }
  var Mn = null,
    kn = null;
  function em(t) {
    m1(t, 0);
  }
  function Ol(t) {
    var e = mn(t);
    if (df(e)) return t;
  }
  function zf(t, e) {
    if (t === "change") return e;
  }
  var Hf = !1;
  if (Wa) {
    var pc;
    if (Wa) {
      var bc = "oninput" in document;
      if (!bc) {
        var jf = document.createElement("div");
        (jf.setAttribute("oninput", "return;"),
          (bc = typeof jf.oninput == "function"));
      }
      pc = bc;
    } else pc = !1;
    Hf = pc && (!document.documentMode || 9 < document.documentMode);
  }
  function Bf() {
    Mn && (Mn.detachEvent("onpropertychange", _f), (kn = Mn = null));
  }
  function _f(t) {
    if (t.propertyName === "value" && Ol(kn)) {
      var e = [];
      (Of(e, kn, t, oc(t)), Mf(em, e));
    }
  }
  function am(t, e, s) {
    t === "focusin"
      ? (Bf(), (Mn = e), (kn = s), Mn.attachEvent("onpropertychange", _f))
      : t === "focusout" && Bf();
  }
  function sm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ol(kn);
  }
  function im(t, e) {
    if (t === "click") return Ol(e);
  }
  function nm(t, e) {
    if (t === "input" || t === "change") return Ol(e);
  }
  function lm(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var sa = typeof Object.is == "function" ? Object.is : lm;
  function wn(t, e) {
    if (sa(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var s = Object.keys(t),
      n = Object.keys(e);
    if (s.length !== n.length) return !1;
    for (n = 0; n < s.length; n++) {
      var f = s[n];
      if (!Jo.call(e, f) || !sa(t[f], e[f])) return !1;
    }
    return !0;
  }
  function Uf(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function qf(t, e) {
    var s = Uf(t);
    t = 0;
    for (var n; s;) {
      if (s.nodeType === 3) {
        if (((n = t + s.textContent.length), t <= e && n >= e))
          return { node: s, offset: e - t };
        t = n;
      }
      t: {
        for (; s;) {
          if (s.nextSibling) {
            s = s.nextSibling;
            break t;
          }
          s = s.parentNode;
        }
        s = void 0;
      }
      s = Uf(s);
    }
  }
  function Xf(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Xf(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function Gf(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Tl(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var s = typeof e.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) t = e.contentWindow;
      else break;
      e = Tl(t.document);
    }
    return e;
  }
  function yc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var om = Wa && "documentMode" in document && 11 >= document.documentMode,
    Ci = null,
    vc = null,
    Sn = null,
    Mc = !1;
  function Lf(t, e, s) {
    var n =
      s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    Mc ||
      Ci == null ||
      Ci !== Tl(n) ||
      ((n = Ci),
      "selectionStart" in n && yc(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (Sn && wn(Sn, n)) ||
        ((Sn = n),
        (n = ko(vc, "onSelect")),
        0 < n.length &&
          ((e = new Dl("onSelect", "select", null, e, s)),
          t.push({ event: e, listeners: n }),
          (e.target = Ci))));
  }
  function Ws(t, e) {
    var s = {};
    return (
      (s[t.toLowerCase()] = e.toLowerCase()),
      (s["Webkit" + t] = "webkit" + e),
      (s["Moz" + t] = "moz" + e),
      s
    );
  }
  var Di = {
      animationend: Ws("Animation", "AnimationEnd"),
      animationiteration: Ws("Animation", "AnimationIteration"),
      animationstart: Ws("Animation", "AnimationStart"),
      transitionrun: Ws("Transition", "TransitionRun"),
      transitionstart: Ws("Transition", "TransitionStart"),
      transitioncancel: Ws("Transition", "TransitionCancel"),
      transitionend: Ws("Transition", "TransitionEnd"),
    },
    kc = {},
    Yf = {};
  Wa &&
    ((Yf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Di.animationend.animation,
      delete Di.animationiteration.animation,
      delete Di.animationstart.animation),
    "TransitionEvent" in window || delete Di.transitionend.transition);
  function Is(t) {
    if (kc[t]) return kc[t];
    if (!Di[t]) return t;
    var e = Di[t],
      s;
    for (s in e) if (e.hasOwnProperty(s) && s in Yf) return (kc[t] = e[s]);
    return t;
  }
  var Vf = Is("animationend"),
    Qf = Is("animationiteration"),
    Kf = Is("animationstart"),
    cm = Is("transitionrun"),
    rm = Is("transitionstart"),
    um = Is("transitioncancel"),
    Zf = Is("transitionend"),
    Jf = new Map(),
    wc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  wc.push("scrollEnd");
  function Oa(t, e) {
    (Jf.set(t, e), $s(e, [t]));
  }
  var zl =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    va = [],
    Ni = 0,
    Sc = 0;
  function Hl() {
    for (var t = Ni, e = (Sc = Ni = 0); e < t;) {
      var s = va[e];
      va[e++] = null;
      var n = va[e];
      va[e++] = null;
      var f = va[e];
      va[e++] = null;
      var m = va[e];
      if (((va[e++] = null), n !== null && f !== null)) {
        var v = n.pending;
        (v === null ? (f.next = f) : ((f.next = v.next), (v.next = f)),
          (n.pending = f));
      }
      m !== 0 && $f(s, f, m);
    }
  }
  function jl(t, e, s, n) {
    ((va[Ni++] = t),
      (va[Ni++] = e),
      (va[Ni++] = s),
      (va[Ni++] = n),
      (Sc |= n),
      (t.lanes |= n),
      (t = t.alternate),
      t !== null && (t.lanes |= n));
  }
  function xc(t, e, s, n) {
    return (jl(t, e, s, n), Bl(t));
  }
  function Ps(t, e) {
    return (jl(t, null, null, e), Bl(t));
  }
  function $f(t, e, s) {
    t.lanes |= s;
    var n = t.alternate;
    n !== null && (n.lanes |= s);
    for (var f = !1, m = t.return; m !== null;)
      ((m.childLanes |= s),
        (n = m.alternate),
        n !== null && (n.childLanes |= s),
        m.tag === 22 &&
          ((t = m.stateNode), t === null || t._visibility & 1 || (f = !0)),
        (t = m),
        (m = m.return));
    return t.tag === 3
      ? ((m = t.stateNode),
        f &&
          e !== null &&
          ((f = 31 - aa(s)),
          (t = m.hiddenUpdates),
          (n = t[f]),
          n === null ? (t[f] = [e]) : n.push(e),
          (e.lane = s | 536870912)),
        m)
      : null;
  }
  function Bl(t) {
    if (50 < Qn) throw ((Qn = 0), (zr = null), Error(l(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var Oi = {};
  function fm(t, e, s, n) {
    ((this.tag = t),
      (this.key = s),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ia(t, e, s, n) {
    return new fm(t, e, s, n);
  }
  function Tc(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function Ia(t, e) {
    var s = t.alternate;
    return (
      s === null
        ? ((s = ia(t.tag, e, t.key, t.mode)),
          (s.elementType = t.elementType),
          (s.type = t.type),
          (s.stateNode = t.stateNode),
          (s.alternate = t),
          (t.alternate = s))
        : ((s.pendingProps = e),
          (s.type = t.type),
          (s.flags = 0),
          (s.subtreeFlags = 0),
          (s.deletions = null)),
      (s.flags = t.flags & 65011712),
      (s.childLanes = t.childLanes),
      (s.lanes = t.lanes),
      (s.child = t.child),
      (s.memoizedProps = t.memoizedProps),
      (s.memoizedState = t.memoizedState),
      (s.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (s.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (s.sibling = t.sibling),
      (s.index = t.index),
      (s.ref = t.ref),
      (s.refCleanup = t.refCleanup),
      s
    );
  }
  function Ff(t, e) {
    t.flags &= 65011714;
    var s = t.alternate;
    return (
      s === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = s.childLanes),
          (t.lanes = s.lanes),
          (t.child = s.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = s.memoizedProps),
          (t.memoizedState = s.memoizedState),
          (t.updateQueue = s.updateQueue),
          (t.type = s.type),
          (e = s.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function _l(t, e, s, n, f, m) {
    var v = 0;
    if (((n = t), typeof t == "function")) Tc(t) && (v = 1);
    else if (typeof t == "string")
      v = pg(t, s, ct.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case j:
          return ((t = ia(31, s, e, f)), (t.elementType = j), (t.lanes = m), t);
        case w:
          return ti(s.children, f, m, e);
        case T:
          ((v = 8), (f |= 24));
          break;
        case D:
          return (
            (t = ia(12, s, e, f | 2)),
            (t.elementType = D),
            (t.lanes = m),
            t
          );
        case V:
          return ((t = ia(13, s, e, f)), (t.elementType = V), (t.lanes = m), t);
        case L:
          return ((t = ia(19, s, e, f)), (t.elementType = L), (t.lanes = m), t);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case A:
                v = 10;
                break t;
              case B:
                v = 9;
                break t;
              case _:
                v = 11;
                break t;
              case R:
                v = 14;
                break t;
              case E:
                ((v = 16), (n = null));
                break t;
            }
          ((v = 29),
            (s = Error(l(130, t === null ? "null" : typeof t, ""))),
            (n = null));
      }
    return (
      (e = ia(v, s, e, f)),
      (e.elementType = t),
      (e.type = n),
      (e.lanes = m),
      e
    );
  }
  function ti(t, e, s, n) {
    return ((t = ia(7, t, n, e)), (t.lanes = s), t);
  }
  function Ac(t, e, s) {
    return ((t = ia(6, t, null, e)), (t.lanes = s), t);
  }
  function Wf(t) {
    var e = ia(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function Ec(t, e, s) {
    return (
      (e = ia(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = s),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var If = new WeakMap();
  function Ma(t, e) {
    if (typeof t == "object" && t !== null) {
      var s = If.get(t);
      return s !== void 0
        ? s
        : ((e = { value: t, source: e, stack: Fu(e) }), If.set(t, e), e);
    }
    return { value: t, source: e, stack: Fu(e) };
  }
  var zi = [],
    Hi = 0,
    Ul = null,
    xn = 0,
    ka = [],
    wa = 0,
    ys = null,
    Xa = 1,
    Ga = "";
  function Pa(t, e) {
    ((zi[Hi++] = xn), (zi[Hi++] = Ul), (Ul = t), (xn = e));
  }
  function Pf(t, e, s) {
    ((ka[wa++] = Xa), (ka[wa++] = Ga), (ka[wa++] = ys), (ys = t));
    var n = Xa;
    t = Ga;
    var f = 32 - aa(n) - 1;
    ((n &= ~(1 << f)), (s += 1));
    var m = 32 - aa(e) + f;
    if (30 < m) {
      var v = f - (f % 5);
      ((m = (n & ((1 << v) - 1)).toString(32)),
        (n >>= v),
        (f -= v),
        (Xa = (1 << (32 - aa(e) + f)) | (s << f) | n),
        (Ga = m + t));
    } else ((Xa = (1 << m) | (s << f) | n), (Ga = t));
  }
  function Rc(t) {
    t.return !== null && (Pa(t, 1), Pf(t, 1, 0));
  }
  function Cc(t) {
    for (; t === Ul;)
      ((Ul = zi[--Hi]), (zi[Hi] = null), (xn = zi[--Hi]), (zi[Hi] = null));
    for (; t === ys;)
      ((ys = ka[--wa]),
        (ka[wa] = null),
        (Ga = ka[--wa]),
        (ka[wa] = null),
        (Xa = ka[--wa]),
        (ka[wa] = null));
  }
  function th(t, e) {
    ((ka[wa++] = Xa),
      (ka[wa++] = Ga),
      (ka[wa++] = ys),
      (Xa = e.id),
      (Ga = e.overflow),
      (ys = t));
  }
  var Ee = null,
    Pt = null,
    Ht = !1,
    vs = null,
    Sa = !1,
    Dc = Error(l(519));
  function Ms(t) {
    var e = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Tn(Ma(e, t)), Dc);
  }
  function eh(t) {
    var e = t.stateNode,
      s = t.type,
      n = t.memoizedProps;
    switch (((e[Ae] = t), (e[Ye] = n), s)) {
      case "dialog":
        (Dt("cancel", e), Dt("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        Dt("load", e);
        break;
      case "video":
      case "audio":
        for (s = 0; s < Zn.length; s++) Dt(Zn[s], e);
        break;
      case "source":
        Dt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (Dt("error", e), Dt("load", e));
        break;
      case "details":
        Dt("toggle", e);
        break;
      case "input":
        (Dt("invalid", e),
          mf(
            e,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ));
        break;
      case "select":
        Dt("invalid", e);
        break;
      case "textarea":
        (Dt("invalid", e), pf(e, n.value, n.defaultValue, n.children));
    }
    ((s = n.children),
      (typeof s != "string" && typeof s != "number" && typeof s != "bigint") ||
      e.textContent === "" + s ||
      n.suppressHydrationWarning === !0 ||
      y1(e.textContent, s)
        ? (n.popover != null && (Dt("beforetoggle", e), Dt("toggle", e)),
          n.onScroll != null && Dt("scroll", e),
          n.onScrollEnd != null && Dt("scrollend", e),
          n.onClick != null && (e.onclick = Fa),
          (e = !0))
        : (e = !1),
      e || Ms(t, !0));
  }
  function ah(t) {
    for (Ee = t.return; Ee;)
      switch (Ee.tag) {
        case 5:
        case 31:
        case 13:
          Sa = !1;
          return;
        case 27:
        case 3:
          Sa = !0;
          return;
        default:
          Ee = Ee.return;
      }
  }
  function ji(t) {
    if (t !== Ee) return !1;
    if (!Ht) return (ah(t), (Ht = !0), !1);
    var e = t.tag,
      s;
    if (
      ((s = e !== 3 && e !== 27) &&
        ((s = e === 5) &&
          ((s = t.type),
          (s =
            !(s !== "form" && s !== "button") || Jr(t.type, t.memoizedProps))),
        (s = !s)),
      s && Pt && Ms(t),
      ah(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(l(317));
      Pt = E1(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(l(317));
      Pt = E1(t);
    } else
      e === 27
        ? ((e = Pt), Hs(t.type) ? ((t = Pr), (Pr = null), (Pt = t)) : (Pt = e))
        : (Pt = Ee ? Ta(t.stateNode.nextSibling) : null);
    return !0;
  }
  function ei() {
    ((Pt = Ee = null), (Ht = !1));
  }
  function Nc() {
    var t = vs;
    return (
      t !== null &&
        (Je === null ? (Je = t) : Je.push.apply(Je, t), (vs = null)),
      t
    );
  }
  function Tn(t) {
    vs === null ? (vs = [t]) : vs.push(t);
  }
  var Oc = O(null),
    ai = null,
    ts = null;
  function ks(t, e, s) {
    (st(Oc, e._currentValue), (e._currentValue = s));
  }
  function es(t) {
    ((t._currentValue = Oc.current), Z(Oc));
  }
  function zc(t, e, s) {
    for (; t !== null;) {
      var n = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), n !== null && (n.childLanes |= e))
          : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
        t === s)
      )
        break;
      t = t.return;
    }
  }
  function Hc(t, e, s, n) {
    var f = t.child;
    for (f !== null && (f.return = t); f !== null;) {
      var m = f.dependencies;
      if (m !== null) {
        var v = f.child;
        m = m.firstContext;
        t: for (; m !== null;) {
          var S = m;
          m = f;
          for (var C = 0; C < e.length; C++)
            if (S.context === e[C]) {
              ((m.lanes |= s),
                (S = m.alternate),
                S !== null && (S.lanes |= s),
                zc(m.return, s, t),
                n || (v = null));
              break t;
            }
          m = S.next;
        }
      } else if (f.tag === 18) {
        if (((v = f.return), v === null)) throw Error(l(341));
        ((v.lanes |= s),
          (m = v.alternate),
          m !== null && (m.lanes |= s),
          zc(v, s, t),
          (v = null));
      } else v = f.child;
      if (v !== null) v.return = f;
      else
        for (v = f; v !== null;) {
          if (v === t) {
            v = null;
            break;
          }
          if (((f = v.sibling), f !== null)) {
            ((f.return = v.return), (v = f));
            break;
          }
          v = v.return;
        }
      f = v;
    }
  }
  function Bi(t, e, s, n) {
    t = null;
    for (var f = e, m = !1; f !== null;) {
      if (!m) {
        if ((f.flags & 524288) !== 0) m = !0;
        else if ((f.flags & 262144) !== 0) break;
      }
      if (f.tag === 10) {
        var v = f.alternate;
        if (v === null) throw Error(l(387));
        if (((v = v.memoizedProps), v !== null)) {
          var S = f.type;
          sa(f.pendingProps.value, v.value) ||
            (t !== null ? t.push(S) : (t = [S]));
        }
      } else if (f === Tt.current) {
        if (((v = f.alternate), v === null)) throw Error(l(387));
        v.memoizedState.memoizedState !== f.memoizedState.memoizedState &&
          (t !== null ? t.push(In) : (t = [In]));
      }
      f = f.return;
    }
    (t !== null && Hc(e, t, s, n), (e.flags |= 262144));
  }
  function ql(t) {
    for (t = t.firstContext; t !== null;) {
      if (!sa(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function si(t) {
    ((ai = t),
      (ts = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function Re(t) {
    return sh(ai, t);
  }
  function Xl(t, e) {
    return (ai === null && si(t), sh(t, e));
  }
  function sh(t, e) {
    var s = e._currentValue;
    if (((e = { context: e, memoizedValue: s, next: null }), ts === null)) {
      if (t === null) throw Error(l(308));
      ((ts = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else ts = ts.next = e;
    return s;
  }
  var hm =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (s, n) {
                  t.push(n);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (s) {
                  return s();
                }));
            };
          },
    dm = c.unstable_scheduleCallback,
    mm = c.unstable_NormalPriority,
    ge = {
      $$typeof: A,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function jc() {
    return { controller: new hm(), data: new Map(), refCount: 0 };
  }
  function An(t) {
    (t.refCount--,
      t.refCount === 0 &&
        dm(mm, function () {
          t.controller.abort();
        }));
  }
  var En = null,
    Bc = 0,
    _i = 0,
    Ui = null;
  function gm(t, e) {
    if (En === null) {
      var s = (En = []);
      ((Bc = 0),
        (_i = qr()),
        (Ui = {
          status: "pending",
          value: void 0,
          then: function (n) {
            s.push(n);
          },
        }));
    }
    return (Bc++, e.then(ih, ih), e);
  }
  function ih() {
    if (--Bc === 0 && En !== null) {
      Ui !== null && (Ui.status = "fulfilled");
      var t = En;
      ((En = null), (_i = 0), (Ui = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function pm(t, e) {
    var s = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (f) {
          s.push(f);
        },
      };
    return (
      t.then(
        function () {
          ((n.status = "fulfilled"), (n.value = e));
          for (var f = 0; f < s.length; f++) (0, s[f])(e);
        },
        function (f) {
          for (n.status = "rejected", n.reason = f, f = 0; f < s.length; f++)
            (0, s[f])(void 0);
        },
      ),
      n
    );
  }
  var nh = G.S;
  G.S = function (t, e) {
    ((L0 = ta()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        gm(t, e),
      nh !== null && nh(t, e));
  };
  var ii = O(null);
  function _c() {
    var t = ii.current;
    return t !== null ? t : It.pooledCache;
  }
  function Gl(t, e) {
    e === null ? st(ii, ii.current) : st(ii, e.pool);
  }
  function lh() {
    var t = _c();
    return t === null ? null : { parent: ge._currentValue, pool: t };
  }
  var qi = Error(l(460)),
    Uc = Error(l(474)),
    Ll = Error(l(542)),
    Yl = { then: function () {} };
  function oh(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function ch(t, e, s) {
    switch (
      ((s = t[s]),
      s === void 0 ? t.push(e) : s !== e && (e.then(Fa, Fa), (e = s)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), uh(t), t);
      default:
        if (typeof e.status == "string") e.then(Fa, Fa);
        else {
          if (((t = It), t !== null && 100 < t.shellSuspendCounter))
            throw Error(l(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (n) {
                if (e.status === "pending") {
                  var f = e;
                  ((f.status = "fulfilled"), (f.value = n));
                }
              },
              function (n) {
                if (e.status === "pending") {
                  var f = e;
                  ((f.status = "rejected"), (f.reason = n));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), uh(t), t);
        }
        throw ((li = e), qi);
    }
  }
  function ni(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (s) {
      throw s !== null && typeof s == "object" && typeof s.then == "function"
        ? ((li = s), qi)
        : s;
    }
  }
  var li = null;
  function rh() {
    if (li === null) throw Error(l(459));
    var t = li;
    return ((li = null), t);
  }
  function uh(t) {
    if (t === qi || t === Ll) throw Error(l(483));
  }
  var Xi = null,
    Rn = 0;
  function Vl(t) {
    var e = Rn;
    return ((Rn += 1), Xi === null && (Xi = []), ch(Xi, t, e));
  }
  function Cn(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function Ql(t, e) {
    throw e.$$typeof === p
      ? Error(l(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          l(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function fh(t) {
    function e(H, N) {
      if (t) {
        var U = H.deletions;
        U === null ? ((H.deletions = [N]), (H.flags |= 16)) : U.push(N);
      }
    }
    function s(H, N) {
      if (!t) return null;
      for (; N !== null;) (e(H, N), (N = N.sibling));
      return null;
    }
    function n(H) {
      for (var N = new Map(); H !== null;)
        (H.key !== null ? N.set(H.key, H) : N.set(H.index, H), (H = H.sibling));
      return N;
    }
    function f(H, N) {
      return ((H = Ia(H, N)), (H.index = 0), (H.sibling = null), H);
    }
    function m(H, N, U) {
      return (
        (H.index = U),
        t
          ? ((U = H.alternate),
            U !== null
              ? ((U = U.index), U < N ? ((H.flags |= 67108866), N) : U)
              : ((H.flags |= 67108866), N))
          : ((H.flags |= 1048576), N)
      );
    }
    function v(H) {
      return (t && H.alternate === null && (H.flags |= 67108866), H);
    }
    function S(H, N, U, $) {
      return N === null || N.tag !== 6
        ? ((N = Ac(U, H.mode, $)), (N.return = H), N)
        : ((N = f(N, U)), (N.return = H), N);
    }
    function C(H, N, U, $) {
      var pt = U.type;
      return pt === w
        ? K(H, N, U.props.children, $, U.key)
        : N !== null &&
            (N.elementType === pt ||
              (typeof pt == "object" &&
                pt !== null &&
                pt.$$typeof === E &&
                ni(pt) === N.type))
          ? ((N = f(N, U.props)), Cn(N, U), (N.return = H), N)
          : ((N = _l(U.type, U.key, U.props, null, H.mode, $)),
            Cn(N, U),
            (N.return = H),
            N);
    }
    function q(H, N, U, $) {
      return N === null ||
        N.tag !== 4 ||
        N.stateNode.containerInfo !== U.containerInfo ||
        N.stateNode.implementation !== U.implementation
        ? ((N = Ec(U, H.mode, $)), (N.return = H), N)
        : ((N = f(N, U.children || [])), (N.return = H), N);
    }
    function K(H, N, U, $, pt) {
      return N === null || N.tag !== 7
        ? ((N = ti(U, H.mode, $, pt)), (N.return = H), N)
        : ((N = f(N, U)), (N.return = H), N);
    }
    function W(H, N, U) {
      if (
        (typeof N == "string" && N !== "") ||
        typeof N == "number" ||
        typeof N == "bigint"
      )
        return ((N = Ac("" + N, H.mode, U)), (N.return = H), N);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case M:
            return (
              (U = _l(N.type, N.key, N.props, null, H.mode, U)),
              Cn(U, N),
              (U.return = H),
              U
            );
          case k:
            return ((N = Ec(N, H.mode, U)), (N.return = H), N);
          case E:
            return ((N = ni(N)), W(H, N, U));
        }
        if (xt(N) || nt(N))
          return ((N = ti(N, H.mode, U, null)), (N.return = H), N);
        if (typeof N.then == "function") return W(H, Vl(N), U);
        if (N.$$typeof === A) return W(H, Xl(H, N), U);
        Ql(H, N);
      }
      return null;
    }
    function X(H, N, U, $) {
      var pt = N !== null ? N.key : null;
      if (
        (typeof U == "string" && U !== "") ||
        typeof U == "number" ||
        typeof U == "bigint"
      )
        return pt !== null ? null : S(H, N, "" + U, $);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case M:
            return U.key === pt ? C(H, N, U, $) : null;
          case k:
            return U.key === pt ? q(H, N, U, $) : null;
          case E:
            return ((U = ni(U)), X(H, N, U, $));
        }
        if (xt(U) || nt(U)) return pt !== null ? null : K(H, N, U, $, null);
        if (typeof U.then == "function") return X(H, N, Vl(U), $);
        if (U.$$typeof === A) return X(H, N, Xl(H, U), $);
        Ql(H, U);
      }
      return null;
    }
    function Y(H, N, U, $, pt) {
      if (
        (typeof $ == "string" && $ !== "") ||
        typeof $ == "number" ||
        typeof $ == "bigint"
      )
        return ((H = H.get(U) || null), S(N, H, "" + $, pt));
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case M:
            return (
              (H = H.get($.key === null ? U : $.key) || null),
              C(N, H, $, pt)
            );
          case k:
            return (
              (H = H.get($.key === null ? U : $.key) || null),
              q(N, H, $, pt)
            );
          case E:
            return (($ = ni($)), Y(H, N, U, $, pt));
        }
        if (xt($) || nt($))
          return ((H = H.get(U) || null), K(N, H, $, pt, null));
        if (typeof $.then == "function") return Y(H, N, U, Vl($), pt);
        if ($.$$typeof === A) return Y(H, N, U, Xl(N, $), pt);
        Ql(N, $);
      }
      return null;
    }
    function ft(H, N, U, $) {
      for (
        var pt = null, qt = null, mt = N, At = (N = 0), zt = null;
        mt !== null && At < U.length;
        At++
      ) {
        mt.index > At ? ((zt = mt), (mt = null)) : (zt = mt.sibling);
        var Xt = X(H, mt, U[At], $);
        if (Xt === null) {
          mt === null && (mt = zt);
          break;
        }
        (t && mt && Xt.alternate === null && e(H, mt),
          (N = m(Xt, N, At)),
          qt === null ? (pt = Xt) : (qt.sibling = Xt),
          (qt = Xt),
          (mt = zt));
      }
      if (At === U.length) return (s(H, mt), Ht && Pa(H, At), pt);
      if (mt === null) {
        for (; At < U.length; At++)
          ((mt = W(H, U[At], $)),
            mt !== null &&
              ((N = m(mt, N, At)),
              qt === null ? (pt = mt) : (qt.sibling = mt),
              (qt = mt)));
        return (Ht && Pa(H, At), pt);
      }
      for (mt = n(mt); At < U.length; At++)
        ((zt = Y(mt, H, At, U[At], $)),
          zt !== null &&
            (t &&
              zt.alternate !== null &&
              mt.delete(zt.key === null ? At : zt.key),
            (N = m(zt, N, At)),
            qt === null ? (pt = zt) : (qt.sibling = zt),
            (qt = zt)));
      return (
        t &&
          mt.forEach(function (qs) {
            return e(H, qs);
          }),
        Ht && Pa(H, At),
        pt
      );
    }
    function yt(H, N, U, $) {
      if (U == null) throw Error(l(151));
      for (
        var pt = null,
          qt = null,
          mt = N,
          At = (N = 0),
          zt = null,
          Xt = U.next();
        mt !== null && !Xt.done;
        At++, Xt = U.next()
      ) {
        mt.index > At ? ((zt = mt), (mt = null)) : (zt = mt.sibling);
        var qs = X(H, mt, Xt.value, $);
        if (qs === null) {
          mt === null && (mt = zt);
          break;
        }
        (t && mt && qs.alternate === null && e(H, mt),
          (N = m(qs, N, At)),
          qt === null ? (pt = qs) : (qt.sibling = qs),
          (qt = qs),
          (mt = zt));
      }
      if (Xt.done) return (s(H, mt), Ht && Pa(H, At), pt);
      if (mt === null) {
        for (; !Xt.done; At++, Xt = U.next())
          ((Xt = W(H, Xt.value, $)),
            Xt !== null &&
              ((N = m(Xt, N, At)),
              qt === null ? (pt = Xt) : (qt.sibling = Xt),
              (qt = Xt)));
        return (Ht && Pa(H, At), pt);
      }
      for (mt = n(mt); !Xt.done; At++, Xt = U.next())
        ((Xt = Y(mt, H, At, Xt.value, $)),
          Xt !== null &&
            (t &&
              Xt.alternate !== null &&
              mt.delete(Xt.key === null ? At : Xt.key),
            (N = m(Xt, N, At)),
            qt === null ? (pt = Xt) : (qt.sibling = Xt),
            (qt = Xt)));
      return (
        t &&
          mt.forEach(function (Eg) {
            return e(H, Eg);
          }),
        Ht && Pa(H, At),
        pt
      );
    }
    function Wt(H, N, U, $) {
      if (
        (typeof U == "object" &&
          U !== null &&
          U.type === w &&
          U.key === null &&
          (U = U.props.children),
        typeof U == "object" && U !== null)
      ) {
        switch (U.$$typeof) {
          case M:
            t: {
              for (var pt = U.key; N !== null;) {
                if (N.key === pt) {
                  if (((pt = U.type), pt === w)) {
                    if (N.tag === 7) {
                      (s(H, N.sibling),
                        ($ = f(N, U.props.children)),
                        ($.return = H),
                        (H = $));
                      break t;
                    }
                  } else if (
                    N.elementType === pt ||
                    (typeof pt == "object" &&
                      pt !== null &&
                      pt.$$typeof === E &&
                      ni(pt) === N.type)
                  ) {
                    (s(H, N.sibling),
                      ($ = f(N, U.props)),
                      Cn($, U),
                      ($.return = H),
                      (H = $));
                    break t;
                  }
                  s(H, N);
                  break;
                } else e(H, N);
                N = N.sibling;
              }
              U.type === w
                ? (($ = ti(U.props.children, H.mode, $, U.key)),
                  ($.return = H),
                  (H = $))
                : (($ = _l(U.type, U.key, U.props, null, H.mode, $)),
                  Cn($, U),
                  ($.return = H),
                  (H = $));
            }
            return v(H);
          case k:
            t: {
              for (pt = U.key; N !== null;) {
                if (N.key === pt)
                  if (
                    N.tag === 4 &&
                    N.stateNode.containerInfo === U.containerInfo &&
                    N.stateNode.implementation === U.implementation
                  ) {
                    (s(H, N.sibling),
                      ($ = f(N, U.children || [])),
                      ($.return = H),
                      (H = $));
                    break t;
                  } else {
                    s(H, N);
                    break;
                  }
                else e(H, N);
                N = N.sibling;
              }
              (($ = Ec(U, H.mode, $)), ($.return = H), (H = $));
            }
            return v(H);
          case E:
            return ((U = ni(U)), Wt(H, N, U, $));
        }
        if (xt(U)) return ft(H, N, U, $);
        if (nt(U)) {
          if (((pt = nt(U)), typeof pt != "function")) throw Error(l(150));
          return ((U = pt.call(U)), yt(H, N, U, $));
        }
        if (typeof U.then == "function") return Wt(H, N, Vl(U), $);
        if (U.$$typeof === A) return Wt(H, N, Xl(H, U), $);
        Ql(H, U);
      }
      return (typeof U == "string" && U !== "") ||
        typeof U == "number" ||
        typeof U == "bigint"
        ? ((U = "" + U),
          N !== null && N.tag === 6
            ? (s(H, N.sibling), ($ = f(N, U)), ($.return = H), (H = $))
            : (s(H, N), ($ = Ac(U, H.mode, $)), ($.return = H), (H = $)),
          v(H))
        : s(H, N);
    }
    return function (H, N, U, $) {
      try {
        Rn = 0;
        var pt = Wt(H, N, U, $);
        return ((Xi = null), pt);
      } catch (mt) {
        if (mt === qi || mt === Ll) throw mt;
        var qt = ia(29, mt, null, H.mode);
        return ((qt.lanes = $), (qt.return = H), qt);
      }
    };
  }
  var oi = fh(!0),
    hh = fh(!1),
    ws = !1;
  function qc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Xc(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function Ss(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function xs(t, e, s) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (Gt & 2) !== 0)) {
      var f = n.pending;
      return (
        f === null ? (e.next = e) : ((e.next = f.next), (f.next = e)),
        (n.pending = e),
        (e = Bl(t)),
        $f(t, null, s),
        e
      );
    }
    return (jl(t, n, e, s), Bl(t));
  }
  function Dn(t, e, s) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (s & 4194048) !== 0))
    ) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (s |= n), (e.lanes = s), af(t, s));
    }
  }
  function Gc(t, e) {
    var s = t.updateQueue,
      n = t.alternate;
    if (n !== null && ((n = n.updateQueue), s === n)) {
      var f = null,
        m = null;
      if (((s = s.firstBaseUpdate), s !== null)) {
        do {
          var v = {
            lane: s.lane,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null,
          };
          (m === null ? (f = m = v) : (m = m.next = v), (s = s.next));
        } while (s !== null);
        m === null ? (f = m = e) : (m = m.next = e);
      } else f = m = e;
      ((s = {
        baseState: n.baseState,
        firstBaseUpdate: f,
        lastBaseUpdate: m,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (t.updateQueue = s));
      return;
    }
    ((t = s.lastBaseUpdate),
      t === null ? (s.firstBaseUpdate = e) : (t.next = e),
      (s.lastBaseUpdate = e));
  }
  var Lc = !1;
  function Nn() {
    if (Lc) {
      var t = Ui;
      if (t !== null) throw t;
    }
  }
  function On(t, e, s, n) {
    Lc = !1;
    var f = t.updateQueue;
    ws = !1;
    var m = f.firstBaseUpdate,
      v = f.lastBaseUpdate,
      S = f.shared.pending;
    if (S !== null) {
      f.shared.pending = null;
      var C = S,
        q = C.next;
      ((C.next = null), v === null ? (m = q) : (v.next = q), (v = C));
      var K = t.alternate;
      K !== null &&
        ((K = K.updateQueue),
        (S = K.lastBaseUpdate),
        S !== v &&
          (S === null ? (K.firstBaseUpdate = q) : (S.next = q),
          (K.lastBaseUpdate = C)));
    }
    if (m !== null) {
      var W = f.baseState;
      ((v = 0), (K = q = C = null), (S = m));
      do {
        var X = S.lane & -536870913,
          Y = X !== S.lane;
        if (Y ? (Ot & X) === X : (n & X) === X) {
          (X !== 0 && X === _i && (Lc = !0),
            K !== null &&
              (K = K.next =
                {
                  lane: 0,
                  tag: S.tag,
                  payload: S.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var ft = t,
              yt = S;
            X = e;
            var Wt = s;
            switch (yt.tag) {
              case 1:
                if (((ft = yt.payload), typeof ft == "function")) {
                  W = ft.call(Wt, W, X);
                  break t;
                }
                W = ft;
                break t;
              case 3:
                ft.flags = (ft.flags & -65537) | 128;
              case 0:
                if (
                  ((ft = yt.payload),
                  (X = typeof ft == "function" ? ft.call(Wt, W, X) : ft),
                  X == null)
                )
                  break t;
                W = b({}, W, X);
                break t;
              case 2:
                ws = !0;
            }
          }
          ((X = S.callback),
            X !== null &&
              ((t.flags |= 64),
              Y && (t.flags |= 8192),
              (Y = f.callbacks),
              Y === null ? (f.callbacks = [X]) : Y.push(X)));
        } else
          ((Y = {
            lane: X,
            tag: S.tag,
            payload: S.payload,
            callback: S.callback,
            next: null,
          }),
            K === null ? ((q = K = Y), (C = W)) : (K = K.next = Y),
            (v |= X));
        if (((S = S.next), S === null)) {
          if (((S = f.shared.pending), S === null)) break;
          ((Y = S),
            (S = Y.next),
            (Y.next = null),
            (f.lastBaseUpdate = Y),
            (f.shared.pending = null));
        }
      } while (!0);
      (K === null && (C = W),
        (f.baseState = C),
        (f.firstBaseUpdate = q),
        (f.lastBaseUpdate = K),
        m === null && (f.shared.lanes = 0),
        (Cs |= v),
        (t.lanes = v),
        (t.memoizedState = W));
    }
  }
  function dh(t, e) {
    if (typeof t != "function") throw Error(l(191, t));
    t.call(e);
  }
  function mh(t, e) {
    var s = t.callbacks;
    if (s !== null)
      for (t.callbacks = null, t = 0; t < s.length; t++) dh(s[t], e);
  }
  var Gi = O(null),
    Kl = O(0);
  function gh(t, e) {
    ((t = us), st(Kl, t), st(Gi, e), (us = t | e.baseLanes));
  }
  function Yc() {
    (st(Kl, us), st(Gi, Gi.current));
  }
  function Vc() {
    ((us = Kl.current), Z(Gi), Z(Kl));
  }
  var na = O(null),
    xa = null;
  function Ts(t) {
    var e = t.alternate;
    (st(ue, ue.current & 1),
      st(na, t),
      xa === null &&
        (e === null || Gi.current !== null || e.memoizedState !== null) &&
        (xa = t));
  }
  function Qc(t) {
    (st(ue, ue.current), st(na, t), xa === null && (xa = t));
  }
  function ph(t) {
    t.tag === 22
      ? (st(ue, ue.current), st(na, t), xa === null && (xa = t))
      : As();
  }
  function As() {
    (st(ue, ue.current), st(na, na.current));
  }
  function la(t) {
    (Z(na), xa === t && (xa = null), Z(ue));
  }
  var ue = O(0);
  function Zl(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var s = e.memoizedState;
        if (s !== null && ((s = s.dehydrated), s === null || Wr(s) || Ir(s)))
          return e;
      } else if (
        e.tag === 19 &&
        (e.memoizedProps.revealOrder === "forwards" ||
          e.memoizedProps.revealOrder === "backwards" ||
          e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          e.memoizedProps.revealOrder === "together")
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var as = 0,
    St = null,
    $t = null,
    pe = null,
    Jl = !1,
    Li = !1,
    ci = !1,
    $l = 0,
    zn = 0,
    Yi = null,
    bm = 0;
  function oe() {
    throw Error(l(321));
  }
  function Kc(t, e) {
    if (e === null) return !1;
    for (var s = 0; s < e.length && s < t.length; s++)
      if (!sa(t[s], e[s])) return !1;
    return !0;
  }
  function Zc(t, e, s, n, f, m) {
    return (
      (as = m),
      (St = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (G.H = t === null || t.memoizedState === null ? Ph : cr),
      (ci = !1),
      (m = s(n, f)),
      (ci = !1),
      Li && (m = yh(e, s, n, f)),
      bh(t),
      m
    );
  }
  function bh(t) {
    G.H = Bn;
    var e = $t !== null && $t.next !== null;
    if (((as = 0), (pe = $t = St = null), (Jl = !1), (zn = 0), (Yi = null), e))
      throw Error(l(300));
    t === null ||
      be ||
      ((t = t.dependencies), t !== null && ql(t) && (be = !0));
  }
  function yh(t, e, s, n) {
    St = t;
    var f = 0;
    do {
      if ((Li && (Yi = null), (zn = 0), (Li = !1), 25 <= f))
        throw Error(l(301));
      if (((f += 1), (pe = $t = null), t.updateQueue != null)) {
        var m = t.updateQueue;
        ((m.lastEffect = null),
          (m.events = null),
          (m.stores = null),
          m.memoCache != null && (m.memoCache.index = 0));
      }
      ((G.H = t0), (m = e(s, n)));
    } while (Li);
    return m;
  }
  function ym() {
    var t = G.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Hn(e) : e),
      (t = t.useState()[0]),
      ($t !== null ? $t.memoizedState : null) !== t && (St.flags |= 1024),
      e
    );
  }
  function Jc() {
    var t = $l !== 0;
    return (($l = 0), t);
  }
  function $c(t, e, s) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~s));
  }
  function Fc(t) {
    if (Jl) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      Jl = !1;
    }
    ((as = 0), (pe = $t = St = null), (Li = !1), (zn = $l = 0), (Yi = null));
  }
  function Ue() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (pe === null ? (St.memoizedState = pe = t) : (pe = pe.next = t), pe);
  }
  function fe() {
    if ($t === null) {
      var t = St.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = $t.next;
    var e = pe === null ? St.memoizedState : pe.next;
    if (e !== null) ((pe = e), ($t = t));
    else {
      if (t === null)
        throw St.alternate === null ? Error(l(467)) : Error(l(310));
      (($t = t),
        (t = {
          memoizedState: $t.memoizedState,
          baseState: $t.baseState,
          baseQueue: $t.baseQueue,
          queue: $t.queue,
          next: null,
        }),
        pe === null ? (St.memoizedState = pe = t) : (pe = pe.next = t));
    }
    return pe;
  }
  function Fl() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hn(t) {
    var e = zn;
    return (
      (zn += 1),
      Yi === null && (Yi = []),
      (t = ch(Yi, t, e)),
      (e = St),
      (pe === null ? e.memoizedState : pe.next) === null &&
        ((e = e.alternate),
        (G.H = e === null || e.memoizedState === null ? Ph : cr)),
      t
    );
  }
  function Wl(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Hn(t);
      if (t.$$typeof === A) return Re(t);
    }
    throw Error(l(438, String(t)));
  }
  function Wc(t) {
    var e = null,
      s = St.updateQueue;
    if ((s !== null && (e = s.memoCache), e == null)) {
      var n = St.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (e = {
              data: n.data.map(function (f) {
                return f.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      s === null && ((s = Fl()), (St.updateQueue = s)),
      (s.memoCache = e),
      (s = e.data[e.index]),
      s === void 0)
    )
      for (s = e.data[e.index] = Array(t), n = 0; n < t; n++) s[n] = F;
    return (e.index++, s);
  }
  function ss(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Il(t) {
    var e = fe();
    return Ic(e, $t, t);
  }
  function Ic(t, e, s) {
    var n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = s;
    var f = t.baseQueue,
      m = n.pending;
    if (m !== null) {
      if (f !== null) {
        var v = f.next;
        ((f.next = m.next), (m.next = v));
      }
      ((e.baseQueue = f = m), (n.pending = null));
    }
    if (((m = t.baseState), f === null)) t.memoizedState = m;
    else {
      e = f.next;
      var S = (v = null),
        C = null,
        q = e,
        K = !1;
      do {
        var W = q.lane & -536870913;
        if (W !== q.lane ? (Ot & W) === W : (as & W) === W) {
          var X = q.revertLane;
          if (X === 0)
            (C !== null &&
              (C = C.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: q.action,
                  hasEagerState: q.hasEagerState,
                  eagerState: q.eagerState,
                  next: null,
                }),
              W === _i && (K = !0));
          else if ((as & X) === X) {
            ((q = q.next), X === _i && (K = !0));
            continue;
          } else
            ((W = {
              lane: 0,
              revertLane: q.revertLane,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null,
            }),
              C === null ? ((S = C = W), (v = m)) : (C = C.next = W),
              (St.lanes |= X),
              (Cs |= X));
          ((W = q.action),
            ci && s(m, W),
            (m = q.hasEagerState ? q.eagerState : s(m, W)));
        } else
          ((X = {
            lane: W,
            revertLane: q.revertLane,
            gesture: q.gesture,
            action: q.action,
            hasEagerState: q.hasEagerState,
            eagerState: q.eagerState,
            next: null,
          }),
            C === null ? ((S = C = X), (v = m)) : (C = C.next = X),
            (St.lanes |= W),
            (Cs |= W));
        q = q.next;
      } while (q !== null && q !== e);
      if (
        (C === null ? (v = m) : (C.next = S),
        !sa(m, t.memoizedState) && ((be = !0), K && ((s = Ui), s !== null)))
      )
        throw s;
      ((t.memoizedState = m),
        (t.baseState = v),
        (t.baseQueue = C),
        (n.lastRenderedState = m));
    }
    return (f === null && (n.lanes = 0), [t.memoizedState, n.dispatch]);
  }
  function Pc(t) {
    var e = fe(),
      s = e.queue;
    if (s === null) throw Error(l(311));
    s.lastRenderedReducer = t;
    var n = s.dispatch,
      f = s.pending,
      m = e.memoizedState;
    if (f !== null) {
      s.pending = null;
      var v = (f = f.next);
      do ((m = t(m, v.action)), (v = v.next));
      while (v !== f);
      (sa(m, e.memoizedState) || (be = !0),
        (e.memoizedState = m),
        e.baseQueue === null && (e.baseState = m),
        (s.lastRenderedState = m));
    }
    return [m, n];
  }
  function vh(t, e, s) {
    var n = St,
      f = fe(),
      m = Ht;
    if (m) {
      if (s === void 0) throw Error(l(407));
      s = s();
    } else s = e();
    var v = !sa(($t || f).memoizedState, s);
    if (
      (v && ((f.memoizedState = s), (be = !0)),
      (f = f.queue),
      ar(wh.bind(null, n, f, t), [t]),
      f.getSnapshot !== e || v || (pe !== null && pe.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        Vi(9, { destroy: void 0 }, kh.bind(null, n, f, s, e), null),
        It === null)
      )
        throw Error(l(349));
      m || (as & 127) !== 0 || Mh(n, e, s);
    }
    return s;
  }
  function Mh(t, e, s) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: s }),
      (e = St.updateQueue),
      e === null
        ? ((e = Fl()), (St.updateQueue = e), (e.stores = [t]))
        : ((s = e.stores), s === null ? (e.stores = [t]) : s.push(t)));
  }
  function kh(t, e, s, n) {
    ((e.value = s), (e.getSnapshot = n), Sh(e) && xh(t));
  }
  function wh(t, e, s) {
    return s(function () {
      Sh(e) && xh(t);
    });
  }
  function Sh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var s = e();
      return !sa(t, s);
    } catch {
      return !0;
    }
  }
  function xh(t) {
    var e = Ps(t, 2);
    e !== null && $e(e, t, 2);
  }
  function tr(t) {
    var e = Ue();
    if (typeof t == "function") {
      var s = t;
      if (((t = s()), ci)) {
        gs(!0);
        try {
          s();
        } finally {
          gs(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ss,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Th(t, e, s, n) {
    return ((t.baseState = s), Ic(t, $t, typeof n == "function" ? n : ss));
  }
  function vm(t, e, s, n, f) {
    if (eo(t)) throw Error(l(485));
    if (((t = e.action), t !== null)) {
      var m = {
        payload: f,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (v) {
          m.listeners.push(v);
        },
      };
      (G.T !== null ? s(!0) : (m.isTransition = !1),
        n(m),
        (s = e.pending),
        s === null
          ? ((m.next = e.pending = m), Ah(e, m))
          : ((m.next = s.next), (e.pending = s.next = m)));
    }
  }
  function Ah(t, e) {
    var s = e.action,
      n = e.payload,
      f = t.state;
    if (e.isTransition) {
      var m = G.T,
        v = {};
      G.T = v;
      try {
        var S = s(f, n),
          C = G.S;
        (C !== null && C(v, S), Eh(t, e, S));
      } catch (q) {
        er(t, e, q);
      } finally {
        (m !== null && v.types !== null && (m.types = v.types), (G.T = m));
      }
    } else
      try {
        ((m = s(f, n)), Eh(t, e, m));
      } catch (q) {
        er(t, e, q);
      }
  }
  function Eh(t, e, s) {
    s !== null && typeof s == "object" && typeof s.then == "function"
      ? s.then(
          function (n) {
            Rh(t, e, n);
          },
          function (n) {
            return er(t, e, n);
          },
        )
      : Rh(t, e, s);
  }
  function Rh(t, e, s) {
    ((e.status = "fulfilled"),
      (e.value = s),
      Ch(e),
      (t.state = s),
      (e = t.pending),
      e !== null &&
        ((s = e.next),
        s === e ? (t.pending = null) : ((s = s.next), (e.next = s), Ah(t, s))));
  }
  function er(t, e, s) {
    var n = t.pending;
    if (((t.pending = null), n !== null)) {
      n = n.next;
      do ((e.status = "rejected"), (e.reason = s), Ch(e), (e = e.next));
      while (e !== n);
    }
    t.action = null;
  }
  function Ch(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Dh(t, e) {
    return e;
  }
  function Nh(t, e) {
    if (Ht) {
      var s = It.formState;
      if (s !== null) {
        t: {
          var n = St;
          if (Ht) {
            if (Pt) {
              e: {
                for (var f = Pt, m = Sa; f.nodeType !== 8;) {
                  if (!m) {
                    f = null;
                    break e;
                  }
                  if (((f = Ta(f.nextSibling)), f === null)) {
                    f = null;
                    break e;
                  }
                }
                ((m = f.data), (f = m === "F!" || m === "F" ? f : null));
              }
              if (f) {
                ((Pt = Ta(f.nextSibling)), (n = f.data === "F!"));
                break t;
              }
            }
            Ms(n);
          }
          n = !1;
        }
        n && (e = s[0]);
      }
    }
    return (
      (s = Ue()),
      (s.memoizedState = s.baseState = e),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Dh,
        lastRenderedState: e,
      }),
      (s.queue = n),
      (s = Fh.bind(null, St, n)),
      (n.dispatch = s),
      (n = tr(!1)),
      (m = or.bind(null, St, !1, n.queue)),
      (n = Ue()),
      (f = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = f),
      (s = vm.bind(null, St, f, m, s)),
      (f.dispatch = s),
      (n.memoizedState = t),
      [e, s, !1]
    );
  }
  function Oh(t) {
    var e = fe();
    return zh(e, $t, t);
  }
  function zh(t, e, s) {
    if (
      ((e = Ic(t, e, Dh)[0]),
      (t = Il(ss)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var n = Hn(e);
      } catch (v) {
        throw v === qi ? Ll : v;
      }
    else n = e;
    e = fe();
    var f = e.queue,
      m = f.dispatch;
    return (
      s !== e.memoizedState &&
        ((St.flags |= 2048),
        Vi(9, { destroy: void 0 }, Mm.bind(null, f, s), null)),
      [n, m, t]
    );
  }
  function Mm(t, e) {
    t.action = e;
  }
  function Hh(t) {
    var e = fe(),
      s = $t;
    if (s !== null) return zh(e, s, t);
    (fe(), (e = e.memoizedState), (s = fe()));
    var n = s.queue.dispatch;
    return ((s.memoizedState = t), [e, n, !1]);
  }
  function Vi(t, e, s, n) {
    return (
      (t = { tag: t, create: s, deps: n, inst: e, next: null }),
      (e = St.updateQueue),
      e === null && ((e = Fl()), (St.updateQueue = e)),
      (s = e.lastEffect),
      s === null
        ? (e.lastEffect = t.next = t)
        : ((n = s.next), (s.next = t), (t.next = n), (e.lastEffect = t)),
      t
    );
  }
  function jh() {
    return fe().memoizedState;
  }
  function Pl(t, e, s, n) {
    var f = Ue();
    ((St.flags |= t),
      (f.memoizedState = Vi(
        1 | e,
        { destroy: void 0 },
        s,
        n === void 0 ? null : n,
      )));
  }
  function to(t, e, s, n) {
    var f = fe();
    n = n === void 0 ? null : n;
    var m = f.memoizedState.inst;
    $t !== null && n !== null && Kc(n, $t.memoizedState.deps)
      ? (f.memoizedState = Vi(e, m, s, n))
      : ((St.flags |= t), (f.memoizedState = Vi(1 | e, m, s, n)));
  }
  function Bh(t, e) {
    Pl(8390656, 8, t, e);
  }
  function ar(t, e) {
    to(2048, 8, t, e);
  }
  function km(t) {
    St.flags |= 4;
    var e = St.updateQueue;
    if (e === null) ((e = Fl()), (St.updateQueue = e), (e.events = [t]));
    else {
      var s = e.events;
      s === null ? (e.events = [t]) : s.push(t);
    }
  }
  function _h(t) {
    var e = fe().memoizedState;
    return (
      km({ ref: e, nextImpl: t }),
      function () {
        if ((Gt & 2) !== 0) throw Error(l(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Uh(t, e) {
    return to(4, 2, t, e);
  }
  function qh(t, e) {
    return to(4, 4, t, e);
  }
  function Xh(t, e) {
    if (typeof e == "function") {
      t = t();
      var s = e(t);
      return function () {
        typeof s == "function" ? s() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function Gh(t, e, s) {
    ((s = s != null ? s.concat([t]) : null), to(4, 4, Xh.bind(null, e, t), s));
  }
  function sr() {}
  function Lh(t, e) {
    var s = fe();
    e = e === void 0 ? null : e;
    var n = s.memoizedState;
    return e !== null && Kc(e, n[1]) ? n[0] : ((s.memoizedState = [t, e]), t);
  }
  function Yh(t, e) {
    var s = fe();
    e = e === void 0 ? null : e;
    var n = s.memoizedState;
    if (e !== null && Kc(e, n[1])) return n[0];
    if (((n = t()), ci)) {
      gs(!0);
      try {
        t();
      } finally {
        gs(!1);
      }
    }
    return ((s.memoizedState = [n, e]), n);
  }
  function ir(t, e, s) {
    return s === void 0 || ((as & 1073741824) !== 0 && (Ot & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = s), (t = V0()), (St.lanes |= t), (Cs |= t), s);
  }
  function Vh(t, e, s, n) {
    return sa(s, e)
      ? s
      : Gi.current !== null
        ? ((t = ir(t, s, n)), sa(t, e) || (be = !0), t)
        : (as & 42) === 0 || ((as & 1073741824) !== 0 && (Ot & 261930) === 0)
          ? ((be = !0), (t.memoizedState = s))
          : ((t = V0()), (St.lanes |= t), (Cs |= t), e);
  }
  function Qh(t, e, s, n, f) {
    var m = at.p;
    at.p = m !== 0 && 8 > m ? m : 8;
    var v = G.T,
      S = {};
    ((G.T = S), or(t, !1, e, s));
    try {
      var C = f(),
        q = G.S;
      if (
        (q !== null && q(S, C),
        C !== null && typeof C == "object" && typeof C.then == "function")
      ) {
        var K = pm(C, n);
        jn(t, e, K, ra(t));
      } else jn(t, e, n, ra(t));
    } catch (W) {
      jn(t, e, { then: function () {}, status: "rejected", reason: W }, ra());
    } finally {
      ((at.p = m),
        v !== null && S.types !== null && (v.types = S.types),
        (G.T = v));
    }
  }
  function wm() {}
  function nr(t, e, s, n) {
    if (t.tag !== 5) throw Error(l(476));
    var f = Kh(t).queue;
    Qh(
      t,
      f,
      e,
      gt,
      s === null
        ? wm
        : function () {
            return (Zh(t), s(n));
          },
    );
  }
  function Kh(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: gt,
      baseState: gt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ss,
        lastRenderedState: gt,
      },
      next: null,
    };
    var s = {};
    return (
      (e.next = {
        memoizedState: s,
        baseState: s,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ss,
          lastRenderedState: s,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Zh(t) {
    var e = Kh(t);
    (e.next === null && (e = t.alternate.memoizedState),
      jn(t, e.next.queue, {}, ra()));
  }
  function lr() {
    return Re(In);
  }
  function Jh() {
    return fe().memoizedState;
  }
  function $h() {
    return fe().memoizedState;
  }
  function Sm(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var s = ra();
          t = Ss(s);
          var n = xs(e, t, s);
          (n !== null && ($e(n, e, s), Dn(n, e, s)),
            (e = { cache: jc() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function xm(t, e, s) {
    var n = ra();
    ((s = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      eo(t)
        ? Wh(e, s)
        : ((s = xc(t, e, s, n)), s !== null && ($e(s, t, n), Ih(s, e, n))));
  }
  function Fh(t, e, s) {
    var n = ra();
    jn(t, e, s, n);
  }
  function jn(t, e, s, n) {
    var f = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (eo(t)) Wh(e, f);
    else {
      var m = t.alternate;
      if (
        t.lanes === 0 &&
        (m === null || m.lanes === 0) &&
        ((m = e.lastRenderedReducer), m !== null)
      )
        try {
          var v = e.lastRenderedState,
            S = m(v, s);
          if (((f.hasEagerState = !0), (f.eagerState = S), sa(S, v)))
            return (jl(t, e, f, 0), It === null && Hl(), !1);
        } catch {}
      if (((s = xc(t, e, f, n)), s !== null))
        return ($e(s, t, n), Ih(s, e, n), !0);
    }
    return !1;
  }
  function or(t, e, s, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: qr(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      eo(t))
    ) {
      if (e) throw Error(l(479));
    } else ((e = xc(t, s, n, 2)), e !== null && $e(e, t, 2));
  }
  function eo(t) {
    var e = t.alternate;
    return t === St || (e !== null && e === St);
  }
  function Wh(t, e) {
    Li = Jl = !0;
    var s = t.pending;
    (s === null ? (e.next = e) : ((e.next = s.next), (s.next = e)),
      (t.pending = e));
  }
  function Ih(t, e, s) {
    if ((s & 4194048) !== 0) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (s |= n), (e.lanes = s), af(t, s));
    }
  }
  var Bn = {
    readContext: Re,
    use: Wl,
    useCallback: oe,
    useContext: oe,
    useEffect: oe,
    useImperativeHandle: oe,
    useLayoutEffect: oe,
    useInsertionEffect: oe,
    useMemo: oe,
    useReducer: oe,
    useRef: oe,
    useState: oe,
    useDebugValue: oe,
    useDeferredValue: oe,
    useTransition: oe,
    useSyncExternalStore: oe,
    useId: oe,
    useHostTransitionStatus: oe,
    useFormState: oe,
    useActionState: oe,
    useOptimistic: oe,
    useMemoCache: oe,
    useCacheRefresh: oe,
  };
  Bn.useEffectEvent = oe;
  var Ph = {
      readContext: Re,
      use: Wl,
      useCallback: function (t, e) {
        return ((Ue().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: Re,
      useEffect: Bh,
      useImperativeHandle: function (t, e, s) {
        ((s = s != null ? s.concat([t]) : null),
          Pl(4194308, 4, Xh.bind(null, e, t), s));
      },
      useLayoutEffect: function (t, e) {
        return Pl(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        Pl(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var s = Ue();
        e = e === void 0 ? null : e;
        var n = t();
        if (ci) {
          gs(!0);
          try {
            t();
          } finally {
            gs(!1);
          }
        }
        return ((s.memoizedState = [n, e]), n);
      },
      useReducer: function (t, e, s) {
        var n = Ue();
        if (s !== void 0) {
          var f = s(e);
          if (ci) {
            gs(!0);
            try {
              s(e);
            } finally {
              gs(!1);
            }
          }
        } else f = e;
        return (
          (n.memoizedState = n.baseState = f),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: f,
          }),
          (n.queue = t),
          (t = t.dispatch = xm.bind(null, St, t)),
          [n.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = Ue();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = tr(t);
        var e = t.queue,
          s = Fh.bind(null, St, e);
        return ((e.dispatch = s), [t.memoizedState, s]);
      },
      useDebugValue: sr,
      useDeferredValue: function (t, e) {
        var s = Ue();
        return ir(s, t, e);
      },
      useTransition: function () {
        var t = tr(!1);
        return (
          (t = Qh.bind(null, St, t.queue, !0, !1)),
          (Ue().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, s) {
        var n = St,
          f = Ue();
        if (Ht) {
          if (s === void 0) throw Error(l(407));
          s = s();
        } else {
          if (((s = e()), It === null)) throw Error(l(349));
          (Ot & 127) !== 0 || Mh(n, e, s);
        }
        f.memoizedState = s;
        var m = { value: s, getSnapshot: e };
        return (
          (f.queue = m),
          Bh(wh.bind(null, n, m, t), [t]),
          (n.flags |= 2048),
          Vi(9, { destroy: void 0 }, kh.bind(null, n, m, s, e), null),
          s
        );
      },
      useId: function () {
        var t = Ue(),
          e = It.identifierPrefix;
        if (Ht) {
          var s = Ga,
            n = Xa;
          ((s = (n & ~(1 << (32 - aa(n) - 1))).toString(32) + s),
            (e = "_" + e + "R_" + s),
            (s = $l++),
            0 < s && (e += "H" + s.toString(32)),
            (e += "_"));
        } else ((s = bm++), (e = "_" + e + "r_" + s.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: lr,
      useFormState: Nh,
      useActionState: Nh,
      useOptimistic: function (t) {
        var e = Ue();
        e.memoizedState = e.baseState = t;
        var s = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = s),
          (e = or.bind(null, St, !0, s)),
          (s.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Wc,
      useCacheRefresh: function () {
        return (Ue().memoizedState = Sm.bind(null, St));
      },
      useEffectEvent: function (t) {
        var e = Ue(),
          s = { impl: t };
        return (
          (e.memoizedState = s),
          function () {
            if ((Gt & 2) !== 0) throw Error(l(440));
            return s.impl.apply(void 0, arguments);
          }
        );
      },
    },
    cr = {
      readContext: Re,
      use: Wl,
      useCallback: Lh,
      useContext: Re,
      useEffect: ar,
      useImperativeHandle: Gh,
      useInsertionEffect: Uh,
      useLayoutEffect: qh,
      useMemo: Yh,
      useReducer: Il,
      useRef: jh,
      useState: function () {
        return Il(ss);
      },
      useDebugValue: sr,
      useDeferredValue: function (t, e) {
        var s = fe();
        return Vh(s, $t.memoizedState, t, e);
      },
      useTransition: function () {
        var t = Il(ss)[0],
          e = fe().memoizedState;
        return [typeof t == "boolean" ? t : Hn(t), e];
      },
      useSyncExternalStore: vh,
      useId: Jh,
      useHostTransitionStatus: lr,
      useFormState: Oh,
      useActionState: Oh,
      useOptimistic: function (t, e) {
        var s = fe();
        return Th(s, $t, t, e);
      },
      useMemoCache: Wc,
      useCacheRefresh: $h,
    };
  cr.useEffectEvent = _h;
  var t0 = {
    readContext: Re,
    use: Wl,
    useCallback: Lh,
    useContext: Re,
    useEffect: ar,
    useImperativeHandle: Gh,
    useInsertionEffect: Uh,
    useLayoutEffect: qh,
    useMemo: Yh,
    useReducer: Pc,
    useRef: jh,
    useState: function () {
      return Pc(ss);
    },
    useDebugValue: sr,
    useDeferredValue: function (t, e) {
      var s = fe();
      return $t === null ? ir(s, t, e) : Vh(s, $t.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Pc(ss)[0],
        e = fe().memoizedState;
      return [typeof t == "boolean" ? t : Hn(t), e];
    },
    useSyncExternalStore: vh,
    useId: Jh,
    useHostTransitionStatus: lr,
    useFormState: Hh,
    useActionState: Hh,
    useOptimistic: function (t, e) {
      var s = fe();
      return $t !== null
        ? Th(s, $t, t, e)
        : ((s.baseState = t), [t, s.queue.dispatch]);
    },
    useMemoCache: Wc,
    useCacheRefresh: $h,
  };
  t0.useEffectEvent = _h;
  function rr(t, e, s, n) {
    ((e = t.memoizedState),
      (s = s(n, e)),
      (s = s == null ? e : b({}, e, s)),
      (t.memoizedState = s),
      t.lanes === 0 && (t.updateQueue.baseState = s));
  }
  var ur = {
    enqueueSetState: function (t, e, s) {
      t = t._reactInternals;
      var n = ra(),
        f = Ss(n);
      ((f.payload = e),
        s != null && (f.callback = s),
        (e = xs(t, f, n)),
        e !== null && ($e(e, t, n), Dn(e, t, n)));
    },
    enqueueReplaceState: function (t, e, s) {
      t = t._reactInternals;
      var n = ra(),
        f = Ss(n);
      ((f.tag = 1),
        (f.payload = e),
        s != null && (f.callback = s),
        (e = xs(t, f, n)),
        e !== null && ($e(e, t, n), Dn(e, t, n)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var s = ra(),
        n = Ss(s);
      ((n.tag = 2),
        e != null && (n.callback = e),
        (e = xs(t, n, s)),
        e !== null && ($e(e, t, s), Dn(e, t, s)));
    },
  };
  function e0(t, e, s, n, f, m, v) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(n, m, v)
        : e.prototype && e.prototype.isPureReactComponent
          ? !wn(s, n) || !wn(f, m)
          : !0
    );
  }
  function a0(t, e, s, n) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(s, n),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(s, n),
      e.state !== t && ur.enqueueReplaceState(e, e.state, null));
  }
  function ri(t, e) {
    var s = e;
    if ("ref" in e) {
      s = {};
      for (var n in e) n !== "ref" && (s[n] = e[n]);
    }
    if ((t = t.defaultProps)) {
      s === e && (s = b({}, s));
      for (var f in t) s[f] === void 0 && (s[f] = t[f]);
    }
    return s;
  }
  function s0(t) {
    zl(t);
  }
  function i0(t) {
    console.error(t);
  }
  function n0(t) {
    zl(t);
  }
  function ao(t, e) {
    try {
      var s = t.onUncaughtError;
      s(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function l0(t, e, s) {
    try {
      var n = t.onCaughtError;
      n(s.value, {
        componentStack: s.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (f) {
      setTimeout(function () {
        throw f;
      });
    }
  }
  function fr(t, e, s) {
    return (
      (s = Ss(s)),
      (s.tag = 3),
      (s.payload = { element: null }),
      (s.callback = function () {
        ao(t, e);
      }),
      s
    );
  }
  function o0(t) {
    return ((t = Ss(t)), (t.tag = 3), t);
  }
  function c0(t, e, s, n) {
    var f = s.type.getDerivedStateFromError;
    if (typeof f == "function") {
      var m = n.value;
      ((t.payload = function () {
        return f(m);
      }),
        (t.callback = function () {
          l0(e, s, n);
        }));
    }
    var v = s.stateNode;
    v !== null &&
      typeof v.componentDidCatch == "function" &&
      (t.callback = function () {
        (l0(e, s, n),
          typeof f != "function" &&
            (Ds === null ? (Ds = new Set([this])) : Ds.add(this)));
        var S = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: S !== null ? S : "",
        });
      });
  }
  function Tm(t, e, s, n, f) {
    if (
      ((s.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((e = s.alternate),
        e !== null && Bi(e, s, f, !0),
        (s = na.current),
        s !== null)
      ) {
        switch (s.tag) {
          case 31:
          case 13:
            return (
              xa === null ? go() : s.alternate === null && ce === 0 && (ce = 3),
              (s.flags &= -257),
              (s.flags |= 65536),
              (s.lanes = f),
              n === Yl
                ? (s.flags |= 16384)
                : ((e = s.updateQueue),
                  e === null ? (s.updateQueue = new Set([n])) : e.add(n),
                  Br(t, n, f)),
              !1
            );
          case 22:
            return (
              (s.flags |= 65536),
              n === Yl
                ? (s.flags |= 16384)
                : ((e = s.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (s.updateQueue = e))
                    : ((s = e.retryQueue),
                      s === null ? (e.retryQueue = new Set([n])) : s.add(n)),
                  Br(t, n, f)),
              !1
            );
        }
        throw Error(l(435, s.tag));
      }
      return (Br(t, n, f), go(), !1);
    }
    if (Ht)
      return (
        (e = na.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = f),
            n !== Dc && ((t = Error(l(422), { cause: n })), Tn(Ma(t, s))))
          : (n !== Dc && ((e = Error(l(423), { cause: n })), Tn(Ma(e, s))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (f &= -f),
            (t.lanes |= f),
            (n = Ma(n, s)),
            (f = fr(t.stateNode, n, f)),
            Gc(t, f),
            ce !== 4 && (ce = 2)),
        !1
      );
    var m = Error(l(520), { cause: n });
    if (
      ((m = Ma(m, s)),
      Vn === null ? (Vn = [m]) : Vn.push(m),
      ce !== 4 && (ce = 2),
      e === null)
    )
      return !0;
    ((n = Ma(n, s)), (s = e));
    do {
      switch (s.tag) {
        case 3:
          return (
            (s.flags |= 65536),
            (t = f & -f),
            (s.lanes |= t),
            (t = fr(s.stateNode, n, t)),
            Gc(s, t),
            !1
          );
        case 1:
          if (
            ((e = s.type),
            (m = s.stateNode),
            (s.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (m !== null &&
                  typeof m.componentDidCatch == "function" &&
                  (Ds === null || !Ds.has(m)))))
          )
            return (
              (s.flags |= 65536),
              (f &= -f),
              (s.lanes |= f),
              (f = o0(f)),
              c0(f, t, s, n),
              Gc(s, f),
              !1
            );
      }
      s = s.return;
    } while (s !== null);
    return !1;
  }
  var hr = Error(l(461)),
    be = !1;
  function Ce(t, e, s, n) {
    e.child = t === null ? hh(e, null, s, n) : oi(e, t.child, s, n);
  }
  function r0(t, e, s, n, f) {
    s = s.render;
    var m = e.ref;
    if ("ref" in n) {
      var v = {};
      for (var S in n) S !== "ref" && (v[S] = n[S]);
    } else v = n;
    return (
      si(e),
      (n = Zc(t, e, s, v, m, f)),
      (S = Jc()),
      t !== null && !be
        ? ($c(t, e, f), is(t, e, f))
        : (Ht && S && Rc(e), (e.flags |= 1), Ce(t, e, n, f), e.child)
    );
  }
  function u0(t, e, s, n, f) {
    if (t === null) {
      var m = s.type;
      return typeof m == "function" &&
        !Tc(m) &&
        m.defaultProps === void 0 &&
        s.compare === null
        ? ((e.tag = 15), (e.type = m), f0(t, e, m, n, f))
        : ((t = _l(s.type, null, n, e, e.mode, f)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((m = t.child), !Mr(t, f))) {
      var v = m.memoizedProps;
      if (
        ((s = s.compare), (s = s !== null ? s : wn), s(v, n) && t.ref === e.ref)
      )
        return is(t, e, f);
    }
    return (
      (e.flags |= 1),
      (t = Ia(m, n)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function f0(t, e, s, n, f) {
    if (t !== null) {
      var m = t.memoizedProps;
      if (wn(m, n) && t.ref === e.ref)
        if (((be = !1), (e.pendingProps = n = m), Mr(t, f)))
          (t.flags & 131072) !== 0 && (be = !0);
        else return ((e.lanes = t.lanes), is(t, e, f));
    }
    return dr(t, e, s, n, f);
  }
  function h0(t, e, s, n) {
    var f = n.children,
      m = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((m = m !== null ? m.baseLanes | s : s), t !== null)) {
          for (n = e.child = t.child, f = 0; n !== null;)
            ((f = f | n.lanes | n.childLanes), (n = n.sibling));
          n = f & ~m;
        } else ((n = 0), (e.child = null));
        return d0(t, e, m, s, n);
      }
      if ((s & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Gl(e, m !== null ? m.cachePool : null),
          m !== null ? gh(e, m) : Yc(),
          ph(e));
      else
        return (
          (n = e.lanes = 536870912),
          d0(t, e, m !== null ? m.baseLanes | s : s, s, n)
        );
    } else
      m !== null
        ? (Gl(e, m.cachePool), gh(e, m), As(), (e.memoizedState = null))
        : (t !== null && Gl(e, null), Yc(), As());
    return (Ce(t, e, f, s), e.child);
  }
  function _n(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function d0(t, e, s, n, f) {
    var m = _c();
    return (
      (m = m === null ? null : { parent: ge._currentValue, pool: m }),
      (e.memoizedState = { baseLanes: s, cachePool: m }),
      t !== null && Gl(e, null),
      Yc(),
      ph(e),
      t !== null && Bi(t, e, n, !0),
      (e.childLanes = f),
      null
    );
  }
  function so(t, e) {
    return (
      (e = no({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function m0(t, e, s) {
    return (
      oi(e, t.child, null, s),
      (t = so(e, e.pendingProps)),
      (t.flags |= 2),
      la(e),
      (e.memoizedState = null),
      t
    );
  }
  function Am(t, e, s) {
    var n = e.pendingProps,
      f = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (Ht) {
        if (n.mode === "hidden")
          return ((t = so(e, n)), (e.lanes = 536870912), _n(null, t));
        if (
          (Qc(e),
          (t = Pt)
            ? ((t = A1(t, Sa)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: ys !== null ? { id: Xa, overflow: Ga } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (s = Wf(t)),
                (s.return = e),
                (e.child = s),
                (Ee = e),
                (Pt = null)))
            : (t = null),
          t === null)
        )
          throw Ms(e);
        return ((e.lanes = 536870912), null);
      }
      return so(e, n);
    }
    var m = t.memoizedState;
    if (m !== null) {
      var v = m.dehydrated;
      if ((Qc(e), f))
        if (e.flags & 256) ((e.flags &= -257), (e = m0(t, e, s)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(l(558));
      else if (
        (be || Bi(t, e, s, !1), (f = (s & t.childLanes) !== 0), be || f)
      ) {
        if (
          ((n = It),
          n !== null && ((v = sf(n, s)), v !== 0 && v !== m.retryLane))
        )
          throw ((m.retryLane = v), Ps(t, v), $e(n, t, v), hr);
        (go(), (e = m0(t, e, s)));
      } else
        ((t = m.treeContext),
          (Pt = Ta(v.nextSibling)),
          (Ee = e),
          (Ht = !0),
          (vs = null),
          (Sa = !1),
          t !== null && th(e, t),
          (e = so(e, n)),
          (e.flags |= 4096));
      return e;
    }
    return (
      (t = Ia(t.child, { mode: n.mode, children: n.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function io(t, e) {
    var s = e.ref;
    if (s === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof s != "function" && typeof s != "object") throw Error(l(284));
      (t === null || t.ref !== s) && (e.flags |= 4194816);
    }
  }
  function dr(t, e, s, n, f) {
    return (
      si(e),
      (s = Zc(t, e, s, n, void 0, f)),
      (n = Jc()),
      t !== null && !be
        ? ($c(t, e, f), is(t, e, f))
        : (Ht && n && Rc(e), (e.flags |= 1), Ce(t, e, s, f), e.child)
    );
  }
  function g0(t, e, s, n, f, m) {
    return (
      si(e),
      (e.updateQueue = null),
      (s = yh(e, n, s, f)),
      bh(t),
      (n = Jc()),
      t !== null && !be
        ? ($c(t, e, m), is(t, e, m))
        : (Ht && n && Rc(e), (e.flags |= 1), Ce(t, e, s, m), e.child)
    );
  }
  function p0(t, e, s, n, f) {
    if ((si(e), e.stateNode === null)) {
      var m = Oi,
        v = s.contextType;
      (typeof v == "object" && v !== null && (m = Re(v)),
        (m = new s(n, m)),
        (e.memoizedState =
          m.state !== null && m.state !== void 0 ? m.state : null),
        (m.updater = ur),
        (e.stateNode = m),
        (m._reactInternals = e),
        (m = e.stateNode),
        (m.props = n),
        (m.state = e.memoizedState),
        (m.refs = {}),
        qc(e),
        (v = s.contextType),
        (m.context = typeof v == "object" && v !== null ? Re(v) : Oi),
        (m.state = e.memoizedState),
        (v = s.getDerivedStateFromProps),
        typeof v == "function" && (rr(e, s, v, n), (m.state = e.memoizedState)),
        typeof s.getDerivedStateFromProps == "function" ||
          typeof m.getSnapshotBeforeUpdate == "function" ||
          (typeof m.UNSAFE_componentWillMount != "function" &&
            typeof m.componentWillMount != "function") ||
          ((v = m.state),
          typeof m.componentWillMount == "function" && m.componentWillMount(),
          typeof m.UNSAFE_componentWillMount == "function" &&
            m.UNSAFE_componentWillMount(),
          v !== m.state && ur.enqueueReplaceState(m, m.state, null),
          On(e, n, m, f),
          Nn(),
          (m.state = e.memoizedState)),
        typeof m.componentDidMount == "function" && (e.flags |= 4194308),
        (n = !0));
    } else if (t === null) {
      m = e.stateNode;
      var S = e.memoizedProps,
        C = ri(s, S);
      m.props = C;
      var q = m.context,
        K = s.contextType;
      ((v = Oi), typeof K == "object" && K !== null && (v = Re(K)));
      var W = s.getDerivedStateFromProps;
      ((K =
        typeof W == "function" ||
        typeof m.getSnapshotBeforeUpdate == "function"),
        (S = e.pendingProps !== S),
        K ||
          (typeof m.UNSAFE_componentWillReceiveProps != "function" &&
            typeof m.componentWillReceiveProps != "function") ||
          ((S || q !== v) && a0(e, m, n, v)),
        (ws = !1));
      var X = e.memoizedState;
      ((m.state = X),
        On(e, n, m, f),
        Nn(),
        (q = e.memoizedState),
        S || X !== q || ws
          ? (typeof W == "function" && (rr(e, s, W, n), (q = e.memoizedState)),
            (C = ws || e0(e, s, C, n, X, q, v))
              ? (K ||
                  (typeof m.UNSAFE_componentWillMount != "function" &&
                    typeof m.componentWillMount != "function") ||
                  (typeof m.componentWillMount == "function" &&
                    m.componentWillMount(),
                  typeof m.UNSAFE_componentWillMount == "function" &&
                    m.UNSAFE_componentWillMount()),
                typeof m.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof m.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = n),
                (e.memoizedState = q)),
            (m.props = n),
            (m.state = q),
            (m.context = v),
            (n = C))
          : (typeof m.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1)));
    } else {
      ((m = e.stateNode),
        Xc(t, e),
        (v = e.memoizedProps),
        (K = ri(s, v)),
        (m.props = K),
        (W = e.pendingProps),
        (X = m.context),
        (q = s.contextType),
        (C = Oi),
        typeof q == "object" && q !== null && (C = Re(q)),
        (S = s.getDerivedStateFromProps),
        (q =
          typeof S == "function" ||
          typeof m.getSnapshotBeforeUpdate == "function") ||
          (typeof m.UNSAFE_componentWillReceiveProps != "function" &&
            typeof m.componentWillReceiveProps != "function") ||
          ((v !== W || X !== C) && a0(e, m, n, C)),
        (ws = !1),
        (X = e.memoizedState),
        (m.state = X),
        On(e, n, m, f),
        Nn());
      var Y = e.memoizedState;
      v !== W ||
      X !== Y ||
      ws ||
      (t !== null && t.dependencies !== null && ql(t.dependencies))
        ? (typeof S == "function" && (rr(e, s, S, n), (Y = e.memoizedState)),
          (K =
            ws ||
            e0(e, s, K, n, X, Y, C) ||
            (t !== null && t.dependencies !== null && ql(t.dependencies)))
            ? (q ||
                (typeof m.UNSAFE_componentWillUpdate != "function" &&
                  typeof m.componentWillUpdate != "function") ||
                (typeof m.componentWillUpdate == "function" &&
                  m.componentWillUpdate(n, Y, C),
                typeof m.UNSAFE_componentWillUpdate == "function" &&
                  m.UNSAFE_componentWillUpdate(n, Y, C)),
              typeof m.componentDidUpdate == "function" && (e.flags |= 4),
              typeof m.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof m.componentDidUpdate != "function" ||
                (v === t.memoizedProps && X === t.memoizedState) ||
                (e.flags |= 4),
              typeof m.getSnapshotBeforeUpdate != "function" ||
                (v === t.memoizedProps && X === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = Y)),
          (m.props = n),
          (m.state = Y),
          (m.context = C),
          (n = K))
        : (typeof m.componentDidUpdate != "function" ||
            (v === t.memoizedProps && X === t.memoizedState) ||
            (e.flags |= 4),
          typeof m.getSnapshotBeforeUpdate != "function" ||
            (v === t.memoizedProps && X === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1));
    }
    return (
      (m = n),
      io(t, e),
      (n = (e.flags & 128) !== 0),
      m || n
        ? ((m = e.stateNode),
          (s =
            n && typeof s.getDerivedStateFromError != "function"
              ? null
              : m.render()),
          (e.flags |= 1),
          t !== null && n
            ? ((e.child = oi(e, t.child, null, f)),
              (e.child = oi(e, null, s, f)))
            : Ce(t, e, s, f),
          (e.memoizedState = m.state),
          (t = e.child))
        : (t = is(t, e, f)),
      t
    );
  }
  function b0(t, e, s, n) {
    return (ei(), (e.flags |= 256), Ce(t, e, s, n), e.child);
  }
  var mr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function gr(t) {
    return { baseLanes: t, cachePool: lh() };
  }
  function pr(t, e, s) {
    return ((t = t !== null ? t.childLanes & ~s : 0), e && (t |= ca), t);
  }
  function y0(t, e, s) {
    var n = e.pendingProps,
      f = !1,
      m = (e.flags & 128) !== 0,
      v;
    if (
      ((v = m) ||
        (v =
          t !== null && t.memoizedState === null ? !1 : (ue.current & 2) !== 0),
      v && ((f = !0), (e.flags &= -129)),
      (v = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (Ht) {
        if (
          (f ? Ts(e) : As(),
          (t = Pt)
            ? ((t = A1(t, Sa)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: ys !== null ? { id: Xa, overflow: Ga } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (s = Wf(t)),
                (s.return = e),
                (e.child = s),
                (Ee = e),
                (Pt = null)))
            : (t = null),
          t === null)
        )
          throw Ms(e);
        return (Ir(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      var S = n.children;
      return (
        (n = n.fallback),
        f
          ? (As(),
            (f = e.mode),
            (S = no({ mode: "hidden", children: S }, f)),
            (n = ti(n, f, s, null)),
            (S.return = e),
            (n.return = e),
            (S.sibling = n),
            (e.child = S),
            (n = e.child),
            (n.memoizedState = gr(s)),
            (n.childLanes = pr(t, v, s)),
            (e.memoizedState = mr),
            _n(null, n))
          : (Ts(e), br(e, S))
      );
    }
    var C = t.memoizedState;
    if (C !== null && ((S = C.dehydrated), S !== null)) {
      if (m)
        e.flags & 256
          ? (Ts(e), (e.flags &= -257), (e = yr(t, e, s)))
          : e.memoizedState !== null
            ? (As(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (As(),
              (S = n.fallback),
              (f = e.mode),
              (n = no({ mode: "visible", children: n.children }, f)),
              (S = ti(S, f, s, null)),
              (S.flags |= 2),
              (n.return = e),
              (S.return = e),
              (n.sibling = S),
              (e.child = n),
              oi(e, t.child, null, s),
              (n = e.child),
              (n.memoizedState = gr(s)),
              (n.childLanes = pr(t, v, s)),
              (e.memoizedState = mr),
              (e = _n(null, n)));
      else if ((Ts(e), Ir(S))) {
        if (((v = S.nextSibling && S.nextSibling.dataset), v)) var q = v.dgst;
        ((v = q),
          (n = Error(l(419))),
          (n.stack = ""),
          (n.digest = v),
          Tn({ value: n, source: null, stack: null }),
          (e = yr(t, e, s)));
      } else if (
        (be || Bi(t, e, s, !1), (v = (s & t.childLanes) !== 0), be || v)
      ) {
        if (
          ((v = It),
          v !== null && ((n = sf(v, s)), n !== 0 && n !== C.retryLane))
        )
          throw ((C.retryLane = n), Ps(t, n), $e(v, t, n), hr);
        (Wr(S) || go(), (e = yr(t, e, s)));
      } else
        Wr(S)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = C.treeContext),
            (Pt = Ta(S.nextSibling)),
            (Ee = e),
            (Ht = !0),
            (vs = null),
            (Sa = !1),
            t !== null && th(e, t),
            (e = br(e, n.children)),
            (e.flags |= 4096));
      return e;
    }
    return f
      ? (As(),
        (S = n.fallback),
        (f = e.mode),
        (C = t.child),
        (q = C.sibling),
        (n = Ia(C, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = C.subtreeFlags & 65011712),
        q !== null ? (S = Ia(q, S)) : ((S = ti(S, f, s, null)), (S.flags |= 2)),
        (S.return = e),
        (n.return = e),
        (n.sibling = S),
        (e.child = n),
        _n(null, n),
        (n = e.child),
        (S = t.child.memoizedState),
        S === null
          ? (S = gr(s))
          : ((f = S.cachePool),
            f !== null
              ? ((C = ge._currentValue),
                (f = f.parent !== C ? { parent: C, pool: C } : f))
              : (f = lh()),
            (S = { baseLanes: S.baseLanes | s, cachePool: f })),
        (n.memoizedState = S),
        (n.childLanes = pr(t, v, s)),
        (e.memoizedState = mr),
        _n(t.child, n))
      : (Ts(e),
        (s = t.child),
        (t = s.sibling),
        (s = Ia(s, { mode: "visible", children: n.children })),
        (s.return = e),
        (s.sibling = null),
        t !== null &&
          ((v = e.deletions),
          v === null ? ((e.deletions = [t]), (e.flags |= 16)) : v.push(t)),
        (e.child = s),
        (e.memoizedState = null),
        s);
  }
  function br(t, e) {
    return (
      (e = no({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function no(t, e) {
    return ((t = ia(22, t, null, e)), (t.lanes = 0), t);
  }
  function yr(t, e, s) {
    return (
      oi(e, t.child, null, s),
      (t = br(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function v0(t, e, s) {
    t.lanes |= e;
    var n = t.alternate;
    (n !== null && (n.lanes |= e), zc(t.return, e, s));
  }
  function vr(t, e, s, n, f, m) {
    var v = t.memoizedState;
    v === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: s,
          tailMode: f,
          treeForkCount: m,
        })
      : ((v.isBackwards = e),
        (v.rendering = null),
        (v.renderingStartTime = 0),
        (v.last = n),
        (v.tail = s),
        (v.tailMode = f),
        (v.treeForkCount = m));
  }
  function M0(t, e, s) {
    var n = e.pendingProps,
      f = n.revealOrder,
      m = n.tail;
    n = n.children;
    var v = ue.current,
      S = (v & 2) !== 0;
    if (
      (S ? ((v = (v & 1) | 2), (e.flags |= 128)) : (v &= 1),
      st(ue, v),
      Ce(t, e, n, s),
      (n = Ht ? xn : 0),
      !S && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && v0(t, s, e);
        else if (t.tag === 19) v0(t, s, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (f) {
      case "forwards":
        for (s = e.child, f = null; s !== null;)
          ((t = s.alternate),
            t !== null && Zl(t) === null && (f = s),
            (s = s.sibling));
        ((s = f),
          s === null
            ? ((f = e.child), (e.child = null))
            : ((f = s.sibling), (s.sibling = null)),
          vr(e, !1, f, s, m, n));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (s = null, f = e.child, e.child = null; f !== null;) {
          if (((t = f.alternate), t !== null && Zl(t) === null)) {
            e.child = f;
            break;
          }
          ((t = f.sibling), (f.sibling = s), (s = f), (f = t));
        }
        vr(e, !0, s, null, m, n);
        break;
      case "together":
        vr(e, !1, null, null, void 0, n);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function is(t, e, s) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Cs |= e.lanes),
      (s & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Bi(t, e, s, !1), (s & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(l(153));
    if (e.child !== null) {
      for (
        t = e.child, s = Ia(t, t.pendingProps), e.child = s, s.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (s = s.sibling = Ia(t, t.pendingProps)),
          (s.return = e));
      s.sibling = null;
    }
    return e.child;
  }
  function Mr(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && ql(t)));
  }
  function Em(t, e, s) {
    switch (e.tag) {
      case 3:
        (we(e, e.stateNode.containerInfo),
          ks(e, ge, t.memoizedState.cache),
          ei());
        break;
      case 27:
      case 5:
        rn(e);
        break;
      case 4:
        we(e, e.stateNode.containerInfo);
        break;
      case 10:
        ks(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), Qc(e), null);
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (Ts(e), (e.flags |= 128), null)
            : (s & e.child.childLanes) !== 0
              ? y0(t, e, s)
              : (Ts(e), (t = is(t, e, s)), t !== null ? t.sibling : null);
        Ts(e);
        break;
      case 19:
        var f = (t.flags & 128) !== 0;
        if (
          ((n = (s & e.childLanes) !== 0),
          n || (Bi(t, e, s, !1), (n = (s & e.childLanes) !== 0)),
          f)
        ) {
          if (n) return M0(t, e, s);
          e.flags |= 128;
        }
        if (
          ((f = e.memoizedState),
          f !== null &&
            ((f.rendering = null), (f.tail = null), (f.lastEffect = null)),
          st(ue, ue.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), h0(t, e, s, e.pendingProps));
      case 24:
        ks(e, ge, t.memoizedState.cache);
    }
    return is(t, e, s);
  }
  function k0(t, e, s) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) be = !0;
      else {
        if (!Mr(t, s) && (e.flags & 128) === 0) return ((be = !1), Em(t, e, s));
        be = (t.flags & 131072) !== 0;
      }
    else ((be = !1), Ht && (e.flags & 1048576) !== 0 && Pf(e, xn, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (((t = ni(e.elementType)), (e.type = t), typeof t == "function"))
            Tc(t)
              ? ((n = ri(t, n)), (e.tag = 1), (e = p0(null, e, t, n, s)))
              : ((e.tag = 0), (e = dr(null, e, t, n, s)));
          else {
            if (t != null) {
              var f = t.$$typeof;
              if (f === _) {
                ((e.tag = 11), (e = r0(null, e, t, n, s)));
                break t;
              } else if (f === R) {
                ((e.tag = 14), (e = u0(null, e, t, n, s)));
                break t;
              }
            }
            throw ((e = ut(t) || t), Error(l(306, e, "")));
          }
        }
        return e;
      case 0:
        return dr(t, e, e.type, e.pendingProps, s);
      case 1:
        return ((n = e.type), (f = ri(n, e.pendingProps)), p0(t, e, n, f, s));
      case 3:
        t: {
          if ((we(e, e.stateNode.containerInfo), t === null))
            throw Error(l(387));
          n = e.pendingProps;
          var m = e.memoizedState;
          ((f = m.element), Xc(t, e), On(e, n, null, s));
          var v = e.memoizedState;
          if (
            ((n = v.cache),
            ks(e, ge, n),
            n !== m.cache && Hc(e, [ge], s, !0),
            Nn(),
            (n = v.element),
            m.isDehydrated)
          )
            if (
              ((m = { element: n, isDehydrated: !1, cache: v.cache }),
              (e.updateQueue.baseState = m),
              (e.memoizedState = m),
              e.flags & 256)
            ) {
              e = b0(t, e, n, s);
              break t;
            } else if (n !== f) {
              ((f = Ma(Error(l(424)), e)), Tn(f), (e = b0(t, e, n, s)));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Pt = Ta(t.firstChild),
                  Ee = e,
                  Ht = !0,
                  vs = null,
                  Sa = !0,
                  s = hh(e, null, n, s),
                  e.child = s;
                s;
              )
                ((s.flags = (s.flags & -3) | 4096), (s = s.sibling));
          else {
            if ((ei(), n === f)) {
              e = is(t, e, s);
              break t;
            }
            Ce(t, e, n, s);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          io(t, e),
          t === null
            ? (s = O1(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = s)
              : Ht ||
                ((s = e.type),
                (t = e.pendingProps),
                (n = wo(rt.current).createElement(s)),
                (n[Ae] = e),
                (n[Ye] = t),
                De(n, s, t),
                Se(n),
                (e.stateNode = n))
            : (e.memoizedState = O1(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          rn(e),
          t === null &&
            Ht &&
            ((n = e.stateNode = C1(e.type, e.pendingProps, rt.current)),
            (Ee = e),
            (Sa = !0),
            (f = Pt),
            Hs(e.type) ? ((Pr = f), (Pt = Ta(n.firstChild))) : (Pt = f)),
          Ce(t, e, e.pendingProps.children, s),
          io(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            Ht &&
            ((f = n = Pt) &&
              ((n = sg(n, e.type, e.pendingProps, Sa)),
              n !== null
                ? ((e.stateNode = n),
                  (Ee = e),
                  (Pt = Ta(n.firstChild)),
                  (Sa = !1),
                  (f = !0))
                : (f = !1)),
            f || Ms(e)),
          rn(e),
          (f = e.type),
          (m = e.pendingProps),
          (v = t !== null ? t.memoizedProps : null),
          (n = m.children),
          Jr(f, m) ? (n = null) : v !== null && Jr(f, v) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((f = Zc(t, e, ym, null, null, s)), (In._currentValue = f)),
          io(t, e),
          Ce(t, e, n, s),
          e.child
        );
      case 6:
        return (
          t === null &&
            Ht &&
            ((t = s = Pt) &&
              ((s = ig(s, e.pendingProps, Sa)),
              s !== null
                ? ((e.stateNode = s), (Ee = e), (Pt = null), (t = !0))
                : (t = !1)),
            t || Ms(e)),
          null
        );
      case 13:
        return y0(t, e, s);
      case 4:
        return (
          we(e, e.stateNode.containerInfo),
          (n = e.pendingProps),
          t === null ? (e.child = oi(e, null, n, s)) : Ce(t, e, n, s),
          e.child
        );
      case 11:
        return r0(t, e, e.type, e.pendingProps, s);
      case 7:
        return (Ce(t, e, e.pendingProps, s), e.child);
      case 8:
        return (Ce(t, e, e.pendingProps.children, s), e.child);
      case 12:
        return (Ce(t, e, e.pendingProps.children, s), e.child);
      case 10:
        return (
          (n = e.pendingProps),
          ks(e, e.type, n.value),
          Ce(t, e, n.children, s),
          e.child
        );
      case 9:
        return (
          (f = e.type._context),
          (n = e.pendingProps.children),
          si(e),
          (f = Re(f)),
          (n = n(f)),
          (e.flags |= 1),
          Ce(t, e, n, s),
          e.child
        );
      case 14:
        return u0(t, e, e.type, e.pendingProps, s);
      case 15:
        return f0(t, e, e.type, e.pendingProps, s);
      case 19:
        return M0(t, e, s);
      case 31:
        return Am(t, e, s);
      case 22:
        return h0(t, e, s, e.pendingProps);
      case 24:
        return (
          si(e),
          (n = Re(ge)),
          t === null
            ? ((f = _c()),
              f === null &&
                ((f = It),
                (m = jc()),
                (f.pooledCache = m),
                m.refCount++,
                m !== null && (f.pooledCacheLanes |= s),
                (f = m)),
              (e.memoizedState = { parent: n, cache: f }),
              qc(e),
              ks(e, ge, f))
            : ((t.lanes & s) !== 0 && (Xc(t, e), On(e, null, null, s), Nn()),
              (f = t.memoizedState),
              (m = e.memoizedState),
              f.parent !== n
                ? ((f = { parent: n, cache: n }),
                  (e.memoizedState = f),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = f),
                  ks(e, ge, n))
                : ((n = m.cache),
                  ks(e, ge, n),
                  n !== f.cache && Hc(e, [ge], s, !0))),
          Ce(t, e, e.pendingProps.children, s),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(l(156, e.tag));
  }
  function ns(t) {
    t.flags |= 4;
  }
  function kr(t, e, s, n, f) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (f & 335544128) === f))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (J0()) t.flags |= 8192;
        else throw ((li = Yl), Uc);
    } else t.flags &= -16777217;
  }
  function w0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !_1(e)))
      if (J0()) t.flags |= 8192;
      else throw ((li = Yl), Uc);
  }
  function lo(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? tf() : 536870912), (t.lanes |= e), (Ji |= e)));
  }
  function Un(t, e) {
    if (!Ht)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var s = null; e !== null;)
            (e.alternate !== null && (s = e), (e = e.sibling));
          s === null ? (t.tail = null) : (s.sibling = null);
          break;
        case "collapsed":
          s = t.tail;
          for (var n = null; s !== null;)
            (s.alternate !== null && (n = s), (s = s.sibling));
          n === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function te(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      s = 0,
      n = 0;
    if (e)
      for (var f = t.child; f !== null;)
        ((s |= f.lanes | f.childLanes),
          (n |= f.subtreeFlags & 65011712),
          (n |= f.flags & 65011712),
          (f.return = t),
          (f = f.sibling));
    else
      for (f = t.child; f !== null;)
        ((s |= f.lanes | f.childLanes),
          (n |= f.subtreeFlags),
          (n |= f.flags),
          (f.return = t),
          (f = f.sibling));
    return ((t.subtreeFlags |= n), (t.childLanes = s), e);
  }
  function Rm(t, e, s) {
    var n = e.pendingProps;
    switch ((Cc(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (te(e), null);
      case 1:
        return (te(e), null);
      case 3:
        return (
          (s = e.stateNode),
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          es(ge),
          re(),
          s.pendingContext &&
            ((s.context = s.pendingContext), (s.pendingContext = null)),
          (t === null || t.child === null) &&
            (ji(e)
              ? ns(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Nc())),
          te(e),
          null
        );
      case 26:
        var f = e.type,
          m = e.memoizedState;
        return (
          t === null
            ? (ns(e),
              m !== null ? (te(e), w0(e, m)) : (te(e), kr(e, f, null, n, s)))
            : m
              ? m !== t.memoizedState
                ? (ns(e), te(e), w0(e, m))
                : (te(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== n && ns(e),
                te(e),
                kr(e, f, t, n, s)),
          null
        );
      case 27:
        if (
          (bl(e),
          (s = rt.current),
          (f = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== n && ns(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(l(166));
            return (te(e), null);
          }
          ((t = ct.current),
            ji(e) ? eh(e) : ((t = C1(f, n, s)), (e.stateNode = t), ns(e)));
        }
        return (te(e), null);
      case 5:
        if ((bl(e), (f = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== n && ns(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(l(166));
            return (te(e), null);
          }
          if (((m = ct.current), ji(e))) eh(e);
          else {
            var v = wo(rt.current);
            switch (m) {
              case 1:
                m = v.createElementNS("http://www.w3.org/2000/svg", f);
                break;
              case 2:
                m = v.createElementNS("http://www.w3.org/1998/Math/MathML", f);
                break;
              default:
                switch (f) {
                  case "svg":
                    m = v.createElementNS("http://www.w3.org/2000/svg", f);
                    break;
                  case "math":
                    m = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      f,
                    );
                    break;
                  case "script":
                    ((m = v.createElement("div")),
                      (m.innerHTML = "<script><\/script>"),
                      (m = m.removeChild(m.firstChild)));
                    break;
                  case "select":
                    ((m =
                      typeof n.is == "string"
                        ? v.createElement("select", { is: n.is })
                        : v.createElement("select")),
                      n.multiple
                        ? (m.multiple = !0)
                        : n.size && (m.size = n.size));
                    break;
                  default:
                    m =
                      typeof n.is == "string"
                        ? v.createElement(f, { is: n.is })
                        : v.createElement(f);
                }
            }
            ((m[Ae] = e), (m[Ye] = n));
            t: for (v = e.child; v !== null;) {
              if (v.tag === 5 || v.tag === 6) m.appendChild(v.stateNode);
              else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
                ((v.child.return = v), (v = v.child));
                continue;
              }
              if (v === e) break t;
              for (; v.sibling === null;) {
                if (v.return === null || v.return === e) break t;
                v = v.return;
              }
              ((v.sibling.return = v.return), (v = v.sibling));
            }
            e.stateNode = m;
            t: switch ((De(m, f, n), f)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && ns(e);
          }
        }
        return (
          te(e),
          kr(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, s),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && ns(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(l(166));
          if (((t = rt.current), ji(e))) {
            if (
              ((t = e.stateNode),
              (s = e.memoizedProps),
              (n = null),
              (f = Ee),
              f !== null)
            )
              switch (f.tag) {
                case 27:
                case 5:
                  n = f.memoizedProps;
              }
            ((t[Ae] = e),
              (t = !!(
                t.nodeValue === s ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                y1(t.nodeValue, s)
              )),
              t || Ms(e, !0));
          } else
            ((t = wo(t).createTextNode(n)), (t[Ae] = e), (e.stateNode = t));
        }
        return (te(e), null);
      case 31:
        if (((s = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((n = ji(e)), s !== null)) {
            if (t === null) {
              if (!n) throw Error(l(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(l(557));
              t[Ae] = e;
            } else
              (ei(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (te(e), (t = !1));
          } else
            ((s = Nc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = s),
              (t = !0));
          if (!t) return e.flags & 256 ? (la(e), e) : (la(e), null);
          if ((e.flags & 128) !== 0) throw Error(l(558));
        }
        return (te(e), null);
      case 13:
        if (
          ((n = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((f = ji(e)), n !== null && n.dehydrated !== null)) {
            if (t === null) {
              if (!f) throw Error(l(318));
              if (
                ((f = e.memoizedState),
                (f = f !== null ? f.dehydrated : null),
                !f)
              )
                throw Error(l(317));
              f[Ae] = e;
            } else
              (ei(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (te(e), (f = !1));
          } else
            ((f = Nc()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = f),
              (f = !0));
          if (!f) return e.flags & 256 ? (la(e), e) : (la(e), null);
        }
        return (
          la(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = s), e)
            : ((s = n !== null),
              (t = t !== null && t.memoizedState !== null),
              s &&
                ((n = e.child),
                (f = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (f = n.alternate.memoizedState.cachePool.pool),
                (m = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (m = n.memoizedState.cachePool.pool),
                m !== f && (n.flags |= 2048)),
              s !== t && s && (e.child.flags |= 8192),
              lo(e, e.updateQueue),
              te(e),
              null)
        );
      case 4:
        return (re(), t === null && Yr(e.stateNode.containerInfo), te(e), null);
      case 10:
        return (es(e.type), te(e), null);
      case 19:
        if ((Z(ue), (n = e.memoizedState), n === null)) return (te(e), null);
        if (((f = (e.flags & 128) !== 0), (m = n.rendering), m === null))
          if (f) Un(n, !1);
          else {
            if (ce !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((m = Zl(t)), m !== null)) {
                  for (
                    e.flags |= 128,
                      Un(n, !1),
                      t = m.updateQueue,
                      e.updateQueue = t,
                      lo(e, t),
                      e.subtreeFlags = 0,
                      t = s,
                      s = e.child;
                    s !== null;
                  )
                    (Ff(s, t), (s = s.sibling));
                  return (
                    st(ue, (ue.current & 1) | 2),
                    Ht && Pa(e, n.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            n.tail !== null &&
              ta() > fo &&
              ((e.flags |= 128), (f = !0), Un(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!f)
            if (((t = Zl(m)), t !== null)) {
              if (
                ((e.flags |= 128),
                (f = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                lo(e, t),
                Un(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !m.alternate &&
                  !Ht)
              )
                return (te(e), null);
            } else
              2 * ta() - n.renderingStartTime > fo &&
                s !== 536870912 &&
                ((e.flags |= 128), (f = !0), Un(n, !1), (e.lanes = 4194304));
          n.isBackwards
            ? ((m.sibling = e.child), (e.child = m))
            : ((t = n.last),
              t !== null ? (t.sibling = m) : (e.child = m),
              (n.last = m));
        }
        return n.tail !== null
          ? ((t = n.tail),
            (n.rendering = t),
            (n.tail = t.sibling),
            (n.renderingStartTime = ta()),
            (t.sibling = null),
            (s = ue.current),
            st(ue, f ? (s & 1) | 2 : s & 1),
            Ht && Pa(e, n.treeForkCount),
            t)
          : (te(e), null);
      case 22:
      case 23:
        return (
          la(e),
          Vc(),
          (n = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== n && (e.flags |= 8192)
            : n && (e.flags |= 8192),
          n
            ? (s & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (te(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : te(e),
          (s = e.updateQueue),
          s !== null && lo(e, s.retryQueue),
          (s = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (s = t.memoizedState.cachePool.pool),
          (n = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          n !== s && (e.flags |= 2048),
          t !== null && Z(ii),
          null
        );
      case 24:
        return (
          (s = null),
          t !== null && (s = t.memoizedState.cache),
          e.memoizedState.cache !== s && (e.flags |= 2048),
          es(ge),
          te(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(l(156, e.tag));
  }
  function Cm(t, e) {
    switch ((Cc(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          es(ge),
          re(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (bl(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((la(e), e.alternate === null)) throw Error(l(340));
          ei();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (la(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(l(340));
          ei();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (Z(ue), null);
      case 4:
        return (re(), null);
      case 10:
        return (es(e.type), null);
      case 22:
      case 23:
        return (
          la(e),
          Vc(),
          t !== null && Z(ii),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (es(ge), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function S0(t, e) {
    switch ((Cc(e), e.tag)) {
      case 3:
        (es(ge), re());
        break;
      case 26:
      case 27:
      case 5:
        bl(e);
        break;
      case 4:
        re();
        break;
      case 31:
        e.memoizedState !== null && la(e);
        break;
      case 13:
        la(e);
        break;
      case 19:
        Z(ue);
        break;
      case 10:
        es(e.type);
        break;
      case 22:
      case 23:
        (la(e), Vc(), t !== null && Z(ii));
        break;
      case 24:
        es(ge);
    }
  }
  function qn(t, e) {
    try {
      var s = e.updateQueue,
        n = s !== null ? s.lastEffect : null;
      if (n !== null) {
        var f = n.next;
        s = f;
        do {
          if ((s.tag & t) === t) {
            n = void 0;
            var m = s.create,
              v = s.inst;
            ((n = m()), (v.destroy = n));
          }
          s = s.next;
        } while (s !== f);
      }
    } catch (S) {
      Qt(e, e.return, S);
    }
  }
  function Es(t, e, s) {
    try {
      var n = e.updateQueue,
        f = n !== null ? n.lastEffect : null;
      if (f !== null) {
        var m = f.next;
        n = m;
        do {
          if ((n.tag & t) === t) {
            var v = n.inst,
              S = v.destroy;
            if (S !== void 0) {
              ((v.destroy = void 0), (f = e));
              var C = s,
                q = S;
              try {
                q();
              } catch (K) {
                Qt(f, C, K);
              }
            }
          }
          n = n.next;
        } while (n !== m);
      }
    } catch (K) {
      Qt(e, e.return, K);
    }
  }
  function x0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var s = t.stateNode;
      try {
        mh(e, s);
      } catch (n) {
        Qt(t, t.return, n);
      }
    }
  }
  function T0(t, e, s) {
    ((s.props = ri(t.type, t.memoizedProps)), (s.state = t.memoizedState));
    try {
      s.componentWillUnmount();
    } catch (n) {
      Qt(t, e, n);
    }
  }
  function Xn(t, e) {
    try {
      var s = t.ref;
      if (s !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof s == "function" ? (t.refCleanup = s(n)) : (s.current = n);
      }
    } catch (f) {
      Qt(t, e, f);
    }
  }
  function La(t, e) {
    var s = t.ref,
      n = t.refCleanup;
    if (s !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (f) {
          Qt(t, e, f);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof s == "function")
        try {
          s(null);
        } catch (f) {
          Qt(t, e, f);
        }
      else s.current = null;
  }
  function A0(t) {
    var e = t.type,
      s = t.memoizedProps,
      n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          s.autoFocus && n.focus();
          break t;
        case "img":
          s.src ? (n.src = s.src) : s.srcSet && (n.srcset = s.srcSet);
      }
    } catch (f) {
      Qt(t, t.return, f);
    }
  }
  function wr(t, e, s) {
    try {
      var n = t.stateNode;
      (Wm(n, t.type, s, e), (n[Ye] = e));
    } catch (f) {
      Qt(t, t.return, f);
    }
  }
  function E0(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Hs(t.type)) ||
      t.tag === 4
    );
  }
  function Sr(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || E0(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && Hs(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function xr(t, e, s) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((t = t.stateNode),
        e
          ? (s.nodeType === 9
              ? s.body
              : s.nodeName === "HTML"
                ? s.ownerDocument.body
                : s
            ).insertBefore(t, e)
          : ((e =
              s.nodeType === 9
                ? s.body
                : s.nodeName === "HTML"
                  ? s.ownerDocument.body
                  : s),
            e.appendChild(t),
            (s = s._reactRootContainer),
            s != null || e.onclick !== null || (e.onclick = Fa)));
    else if (
      n !== 4 &&
      (n === 27 && Hs(t.type) && ((s = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (xr(t, e, s), t = t.sibling; t !== null;)
        (xr(t, e, s), (t = t.sibling));
  }
  function oo(t, e, s) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((t = t.stateNode), e ? s.insertBefore(t, e) : s.appendChild(t));
    else if (
      n !== 4 &&
      (n === 27 && Hs(t.type) && (s = t.stateNode), (t = t.child), t !== null)
    )
      for (oo(t, e, s), t = t.sibling; t !== null;)
        (oo(t, e, s), (t = t.sibling));
  }
  function R0(t) {
    var e = t.stateNode,
      s = t.memoizedProps;
    try {
      for (var n = t.type, f = e.attributes; f.length;)
        e.removeAttributeNode(f[0]);
      (De(e, n, s), (e[Ae] = t), (e[Ye] = s));
    } catch (m) {
      Qt(t, t.return, m);
    }
  }
  var ls = !1,
    ye = !1,
    Tr = !1,
    C0 = typeof WeakSet == "function" ? WeakSet : Set,
    xe = null;
  function Dm(t, e) {
    if (((t = t.containerInfo), (Kr = Co), (t = Gf(t)), yc(t))) {
      if ("selectionStart" in t)
        var s = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          s = ((s = t.ownerDocument) && s.defaultView) || window;
          var n = s.getSelection && s.getSelection();
          if (n && n.rangeCount !== 0) {
            s = n.anchorNode;
            var f = n.anchorOffset,
              m = n.focusNode;
            n = n.focusOffset;
            try {
              (s.nodeType, m.nodeType);
            } catch {
              s = null;
              break t;
            }
            var v = 0,
              S = -1,
              C = -1,
              q = 0,
              K = 0,
              W = t,
              X = null;
            e: for (;;) {
              for (
                var Y;
                W !== s || (f !== 0 && W.nodeType !== 3) || (S = v + f),
                  W !== m || (n !== 0 && W.nodeType !== 3) || (C = v + n),
                  W.nodeType === 3 && (v += W.nodeValue.length),
                  (Y = W.firstChild) !== null;
              )
                ((X = W), (W = Y));
              for (;;) {
                if (W === t) break e;
                if (
                  (X === s && ++q === f && (S = v),
                  X === m && ++K === n && (C = v),
                  (Y = W.nextSibling) !== null)
                )
                  break;
                ((W = X), (X = W.parentNode));
              }
              W = Y;
            }
            s = S === -1 || C === -1 ? null : { start: S, end: C };
          } else s = null;
        }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (
      Zr = { focusedElem: t, selectionRange: s }, Co = !1, xe = e;
      xe !== null;
    )
      if (
        ((e = xe), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = e), (xe = t));
      else
        for (; xe !== null;) {
          switch (((e = xe), (m = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (s = 0; s < t.length; s++)
                  ((f = t[s]), (f.ref.impl = f.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && m !== null) {
                ((t = void 0),
                  (s = e),
                  (f = m.memoizedProps),
                  (m = m.memoizedState),
                  (n = s.stateNode));
                try {
                  var ft = ri(s.type, f);
                  ((t = n.getSnapshotBeforeUpdate(ft, m)),
                    (n.__reactInternalSnapshotBeforeUpdate = t));
                } catch (yt) {
                  Qt(s, s.return, yt);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (s = t.nodeType), s === 9)
                )
                  Fr(t);
                else if (s === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Fr(t);
                      break;
                    default:
                      t.textContent = "";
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
              if ((t & 1024) !== 0) throw Error(l(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (xe = t));
            break;
          }
          xe = e.return;
        }
  }
  function D0(t, e, s) {
    var n = s.flags;
    switch (s.tag) {
      case 0:
      case 11:
      case 15:
        (cs(t, s), n & 4 && qn(5, s));
        break;
      case 1:
        if ((cs(t, s), n & 4))
          if (((t = s.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (v) {
              Qt(s, s.return, v);
            }
          else {
            var f = ri(s.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(f, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (v) {
              Qt(s, s.return, v);
            }
          }
        (n & 64 && x0(s), n & 512 && Xn(s, s.return));
        break;
      case 3:
        if ((cs(t, s), n & 64 && ((t = s.updateQueue), t !== null))) {
          if (((e = null), s.child !== null))
            switch (s.child.tag) {
              case 27:
              case 5:
                e = s.child.stateNode;
                break;
              case 1:
                e = s.child.stateNode;
            }
          try {
            mh(t, e);
          } catch (v) {
            Qt(s, s.return, v);
          }
        }
        break;
      case 27:
        e === null && n & 4 && R0(s);
      case 26:
      case 5:
        (cs(t, s), e === null && n & 4 && A0(s), n & 512 && Xn(s, s.return));
        break;
      case 12:
        cs(t, s);
        break;
      case 31:
        (cs(t, s), n & 4 && z0(t, s));
        break;
      case 13:
        (cs(t, s),
          n & 4 && H0(t, s),
          n & 64 &&
            ((t = s.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((s = qm.bind(null, s)), ng(t, s)))));
        break;
      case 22:
        if (((n = s.memoizedState !== null || ls), !n)) {
          ((e = (e !== null && e.memoizedState !== null) || ye), (f = ls));
          var m = ye;
          ((ls = n),
            (ye = e) && !m ? rs(t, s, (s.subtreeFlags & 8772) !== 0) : cs(t, s),
            (ls = f),
            (ye = m));
        }
        break;
      case 30:
        break;
      default:
        cs(t, s);
    }
  }
  function N0(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), N0(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && ec(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var ie = null,
    Qe = !1;
  function os(t, e, s) {
    for (s = s.child; s !== null;) (O0(t, e, s), (s = s.sibling));
  }
  function O0(t, e, s) {
    if (ea && typeof ea.onCommitFiberUnmount == "function")
      try {
        ea.onCommitFiberUnmount(un, s);
      } catch {}
    switch (s.tag) {
      case 26:
        (ye || La(s, e),
          os(t, e, s),
          s.memoizedState
            ? s.memoizedState.count--
            : s.stateNode && ((s = s.stateNode), s.parentNode.removeChild(s)));
        break;
      case 27:
        ye || La(s, e);
        var n = ie,
          f = Qe;
        (Hs(s.type) && ((ie = s.stateNode), (Qe = !1)),
          os(t, e, s),
          $n(s.stateNode),
          (ie = n),
          (Qe = f));
        break;
      case 5:
        ye || La(s, e);
      case 6:
        if (
          ((n = ie),
          (f = Qe),
          (ie = null),
          os(t, e, s),
          (ie = n),
          (Qe = f),
          ie !== null)
        )
          if (Qe)
            try {
              (ie.nodeType === 9
                ? ie.body
                : ie.nodeName === "HTML"
                  ? ie.ownerDocument.body
                  : ie
              ).removeChild(s.stateNode);
            } catch (m) {
              Qt(s, e, m);
            }
          else
            try {
              ie.removeChild(s.stateNode);
            } catch (m) {
              Qt(s, e, m);
            }
        break;
      case 18:
        ie !== null &&
          (Qe
            ? ((t = ie),
              x1(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                s.stateNode,
              ),
              an(t))
            : x1(ie, s.stateNode));
        break;
      case 4:
        ((n = ie),
          (f = Qe),
          (ie = s.stateNode.containerInfo),
          (Qe = !0),
          os(t, e, s),
          (ie = n),
          (Qe = f));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Es(2, s, e), ye || Es(4, s, e), os(t, e, s));
        break;
      case 1:
        (ye ||
          (La(s, e),
          (n = s.stateNode),
          typeof n.componentWillUnmount == "function" && T0(s, e, n)),
          os(t, e, s));
        break;
      case 21:
        os(t, e, s);
        break;
      case 22:
        ((ye = (n = ye) || s.memoizedState !== null), os(t, e, s), (ye = n));
        break;
      default:
        os(t, e, s);
    }
  }
  function z0(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        an(t);
      } catch (s) {
        Qt(e, e.return, s);
      }
    }
  }
  function H0(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        an(t);
      } catch (s) {
        Qt(e, e.return, s);
      }
  }
  function Nm(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new C0()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new C0()),
          e
        );
      default:
        throw Error(l(435, t.tag));
    }
  }
  function co(t, e) {
    var s = Nm(t);
    e.forEach(function (n) {
      if (!s.has(n)) {
        s.add(n);
        var f = Xm.bind(null, t, n);
        n.then(f, f);
      }
    });
  }
  function Ke(t, e) {
    var s = e.deletions;
    if (s !== null)
      for (var n = 0; n < s.length; n++) {
        var f = s[n],
          m = t,
          v = e,
          S = v;
        t: for (; S !== null;) {
          switch (S.tag) {
            case 27:
              if (Hs(S.type)) {
                ((ie = S.stateNode), (Qe = !1));
                break t;
              }
              break;
            case 5:
              ((ie = S.stateNode), (Qe = !1));
              break t;
            case 3:
            case 4:
              ((ie = S.stateNode.containerInfo), (Qe = !0));
              break t;
          }
          S = S.return;
        }
        if (ie === null) throw Error(l(160));
        (O0(m, v, f),
          (ie = null),
          (Qe = !1),
          (m = f.alternate),
          m !== null && (m.return = null),
          (f.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (j0(e, t), (e = e.sibling));
  }
  var za = null;
  function j0(t, e) {
    var s = t.alternate,
      n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Ke(e, t),
          Ze(t),
          n & 4 && (Es(3, t, t.return), qn(3, t), Es(5, t, t.return)));
        break;
      case 1:
        (Ke(e, t),
          Ze(t),
          n & 512 && (ye || s === null || La(s, s.return)),
          n & 64 &&
            ls &&
            ((t = t.updateQueue),
            t !== null &&
              ((n = t.callbacks),
              n !== null &&
                ((s = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = s === null ? n : s.concat(n))))));
        break;
      case 26:
        var f = za;
        if (
          (Ke(e, t),
          Ze(t),
          n & 512 && (ye || s === null || La(s, s.return)),
          n & 4)
        ) {
          var m = s !== null ? s.memoizedState : null;
          if (((n = t.memoizedState), s === null))
            if (n === null)
              if (t.stateNode === null) {
                t: {
                  ((n = t.type),
                    (s = t.memoizedProps),
                    (f = f.ownerDocument || f));
                  e: switch (n) {
                    case "title":
                      ((m = f.getElementsByTagName("title")[0]),
                        (!m ||
                          m[dn] ||
                          m[Ae] ||
                          m.namespaceURI === "http://www.w3.org/2000/svg" ||
                          m.hasAttribute("itemprop")) &&
                          ((m = f.createElement(n)),
                          f.head.insertBefore(
                            m,
                            f.querySelector("head > title"),
                          )),
                        De(m, n, s),
                        (m[Ae] = t),
                        Se(m),
                        (n = m));
                      break t;
                    case "link":
                      var v = j1("link", "href", f).get(n + (s.href || ""));
                      if (v) {
                        for (var S = 0; S < v.length; S++)
                          if (
                            ((m = v[S]),
                            m.getAttribute("href") ===
                              (s.href == null || s.href === ""
                                ? null
                                : s.href) &&
                              m.getAttribute("rel") ===
                                (s.rel == null ? null : s.rel) &&
                              m.getAttribute("title") ===
                                (s.title == null ? null : s.title) &&
                              m.getAttribute("crossorigin") ===
                                (s.crossOrigin == null ? null : s.crossOrigin))
                          ) {
                            v.splice(S, 1);
                            break e;
                          }
                      }
                      ((m = f.createElement(n)),
                        De(m, n, s),
                        f.head.appendChild(m));
                      break;
                    case "meta":
                      if (
                        (v = j1("meta", "content", f).get(
                          n + (s.content || ""),
                        ))
                      ) {
                        for (S = 0; S < v.length; S++)
                          if (
                            ((m = v[S]),
                            m.getAttribute("content") ===
                              (s.content == null ? null : "" + s.content) &&
                              m.getAttribute("name") ===
                                (s.name == null ? null : s.name) &&
                              m.getAttribute("property") ===
                                (s.property == null ? null : s.property) &&
                              m.getAttribute("http-equiv") ===
                                (s.httpEquiv == null ? null : s.httpEquiv) &&
                              m.getAttribute("charset") ===
                                (s.charSet == null ? null : s.charSet))
                          ) {
                            v.splice(S, 1);
                            break e;
                          }
                      }
                      ((m = f.createElement(n)),
                        De(m, n, s),
                        f.head.appendChild(m));
                      break;
                    default:
                      throw Error(l(468, n));
                  }
                  ((m[Ae] = t), Se(m), (n = m));
                }
                t.stateNode = n;
              } else B1(f, t.type, t.stateNode);
            else t.stateNode = H1(f, n, t.memoizedProps);
          else
            m !== n
              ? (m === null
                  ? s.stateNode !== null &&
                    ((s = s.stateNode), s.parentNode.removeChild(s))
                  : m.count--,
                n === null
                  ? B1(f, t.type, t.stateNode)
                  : H1(f, n, t.memoizedProps))
              : n === null &&
                t.stateNode !== null &&
                wr(t, t.memoizedProps, s.memoizedProps);
        }
        break;
      case 27:
        (Ke(e, t),
          Ze(t),
          n & 512 && (ye || s === null || La(s, s.return)),
          s !== null && n & 4 && wr(t, t.memoizedProps, s.memoizedProps));
        break;
      case 5:
        if (
          (Ke(e, t),
          Ze(t),
          n & 512 && (ye || s === null || La(s, s.return)),
          t.flags & 32)
        ) {
          f = t.stateNode;
          try {
            Ti(f, "");
          } catch (ft) {
            Qt(t, t.return, ft);
          }
        }
        (n & 4 &&
          t.stateNode != null &&
          ((f = t.memoizedProps), wr(t, f, s !== null ? s.memoizedProps : f)),
          n & 1024 && (Tr = !0));
        break;
      case 6:
        if ((Ke(e, t), Ze(t), n & 4)) {
          if (t.stateNode === null) throw Error(l(162));
          ((n = t.memoizedProps), (s = t.stateNode));
          try {
            s.nodeValue = n;
          } catch (ft) {
            Qt(t, t.return, ft);
          }
        }
        break;
      case 3:
        if (
          ((To = null),
          (f = za),
          (za = So(e.containerInfo)),
          Ke(e, t),
          (za = f),
          Ze(t),
          n & 4 && s !== null && s.memoizedState.isDehydrated)
        )
          try {
            an(e.containerInfo);
          } catch (ft) {
            Qt(t, t.return, ft);
          }
        Tr && ((Tr = !1), B0(t));
        break;
      case 4:
        ((n = za),
          (za = So(t.stateNode.containerInfo)),
          Ke(e, t),
          Ze(t),
          (za = n));
        break;
      case 12:
        (Ke(e, t), Ze(t));
        break;
      case 31:
        (Ke(e, t),
          Ze(t),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), co(t, n))));
        break;
      case 13:
        (Ke(e, t),
          Ze(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (s !== null && s.memoizedState !== null) &&
            (uo = ta()),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), co(t, n))));
        break;
      case 22:
        f = t.memoizedState !== null;
        var C = s !== null && s.memoizedState !== null,
          q = ls,
          K = ye;
        if (
          ((ls = q || f),
          (ye = K || C),
          Ke(e, t),
          (ye = K),
          (ls = q),
          Ze(t),
          n & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = f ? e._visibility & -2 : e._visibility | 1,
              f && (s === null || C || ls || ye || ui(t)),
              s = null,
              e = t;
            ;
          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (s === null) {
                C = s = e;
                try {
                  if (((m = C.stateNode), f))
                    ((v = m.style),
                      typeof v.setProperty == "function"
                        ? v.setProperty("display", "none", "important")
                        : (v.display = "none"));
                  else {
                    S = C.stateNode;
                    var W = C.memoizedProps.style,
                      X =
                        W != null && W.hasOwnProperty("display")
                          ? W.display
                          : null;
                    S.style.display =
                      X == null || typeof X == "boolean" ? "" : ("" + X).trim();
                  }
                } catch (ft) {
                  Qt(C, C.return, ft);
                }
              }
            } else if (e.tag === 6) {
              if (s === null) {
                C = e;
                try {
                  C.stateNode.nodeValue = f ? "" : C.memoizedProps;
                } catch (ft) {
                  Qt(C, C.return, ft);
                }
              }
            } else if (e.tag === 18) {
              if (s === null) {
                C = e;
                try {
                  var Y = C.stateNode;
                  f ? T1(Y, !0) : T1(C.stateNode, !1);
                } catch (ft) {
                  Qt(C, C.return, ft);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null;) {
              if (e.return === null || e.return === t) break t;
              (s === e && (s = null), (e = e.return));
            }
            (s === e && (s = null),
              (e.sibling.return = e.return),
              (e = e.sibling));
          }
        n & 4 &&
          ((n = t.updateQueue),
          n !== null &&
            ((s = n.retryQueue),
            s !== null && ((n.retryQueue = null), co(t, s))));
        break;
      case 19:
        (Ke(e, t),
          Ze(t),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), co(t, n))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (Ke(e, t), Ze(t));
    }
  }
  function Ze(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var s, n = t.return; n !== null;) {
          if (E0(n)) {
            s = n;
            break;
          }
          n = n.return;
        }
        if (s == null) throw Error(l(160));
        switch (s.tag) {
          case 27:
            var f = s.stateNode,
              m = Sr(t);
            oo(t, m, f);
            break;
          case 5:
            var v = s.stateNode;
            s.flags & 32 && (Ti(v, ""), (s.flags &= -33));
            var S = Sr(t);
            oo(t, S, v);
            break;
          case 3:
          case 4:
            var C = s.stateNode.containerInfo,
              q = Sr(t);
            xr(t, q, C);
            break;
          default:
            throw Error(l(161));
        }
      } catch (K) {
        Qt(t, t.return, K);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function B0(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (B0(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function cs(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (D0(t, e.alternate, e), (e = e.sibling));
  }
  function ui(t) {
    for (t = t.child; t !== null;) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Es(4, e, e.return), ui(e));
          break;
        case 1:
          La(e, e.return);
          var s = e.stateNode;
          (typeof s.componentWillUnmount == "function" && T0(e, e.return, s),
            ui(e));
          break;
        case 27:
          $n(e.stateNode);
        case 26:
        case 5:
          (La(e, e.return), ui(e));
          break;
        case 22:
          e.memoizedState === null && ui(e);
          break;
        case 30:
          ui(e);
          break;
        default:
          ui(e);
      }
      t = t.sibling;
    }
  }
  function rs(t, e, s) {
    for (s = s && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
      var n = e.alternate,
        f = t,
        m = e,
        v = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          (rs(f, m, s), qn(4, m));
          break;
        case 1:
          if (
            (rs(f, m, s),
            (n = m),
            (f = n.stateNode),
            typeof f.componentDidMount == "function")
          )
            try {
              f.componentDidMount();
            } catch (q) {
              Qt(n, n.return, q);
            }
          if (((n = m), (f = n.updateQueue), f !== null)) {
            var S = n.stateNode;
            try {
              var C = f.shared.hiddenCallbacks;
              if (C !== null)
                for (f.shared.hiddenCallbacks = null, f = 0; f < C.length; f++)
                  dh(C[f], S);
            } catch (q) {
              Qt(n, n.return, q);
            }
          }
          (s && v & 64 && x0(m), Xn(m, m.return));
          break;
        case 27:
          R0(m);
        case 26:
        case 5:
          (rs(f, m, s), s && n === null && v & 4 && A0(m), Xn(m, m.return));
          break;
        case 12:
          rs(f, m, s);
          break;
        case 31:
          (rs(f, m, s), s && v & 4 && z0(f, m));
          break;
        case 13:
          (rs(f, m, s), s && v & 4 && H0(f, m));
          break;
        case 22:
          (m.memoizedState === null && rs(f, m, s), Xn(m, m.return));
          break;
        case 30:
          break;
        default:
          rs(f, m, s);
      }
      e = e.sibling;
    }
  }
  function Ar(t, e) {
    var s = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (s = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== s && (t != null && t.refCount++, s != null && An(s)));
  }
  function Er(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && An(t)));
  }
  function Ha(t, e, s, n) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (_0(t, e, s, n), (e = e.sibling));
  }
  function _0(t, e, s, n) {
    var f = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Ha(t, e, s, n), f & 2048 && qn(9, e));
        break;
      case 1:
        Ha(t, e, s, n);
        break;
      case 3:
        (Ha(t, e, s, n),
          f & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && An(t))));
        break;
      case 12:
        if (f & 2048) {
          (Ha(t, e, s, n), (t = e.stateNode));
          try {
            var m = e.memoizedProps,
              v = m.id,
              S = m.onPostCommit;
            typeof S == "function" &&
              S(
                v,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (C) {
            Qt(e, e.return, C);
          }
        } else Ha(t, e, s, n);
        break;
      case 31:
        Ha(t, e, s, n);
        break;
      case 13:
        Ha(t, e, s, n);
        break;
      case 23:
        break;
      case 22:
        ((m = e.stateNode),
          (v = e.alternate),
          e.memoizedState !== null
            ? m._visibility & 2
              ? Ha(t, e, s, n)
              : Gn(t, e)
            : m._visibility & 2
              ? Ha(t, e, s, n)
              : ((m._visibility |= 2),
                Qi(t, e, s, n, (e.subtreeFlags & 10256) !== 0 || !1)),
          f & 2048 && Ar(v, e));
        break;
      case 24:
        (Ha(t, e, s, n), f & 2048 && Er(e.alternate, e));
        break;
      default:
        Ha(t, e, s, n);
    }
  }
  function Qi(t, e, s, n, f) {
    for (
      f = f && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var m = t,
        v = e,
        S = s,
        C = n,
        q = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          (Qi(m, v, S, C, f), qn(8, v));
          break;
        case 23:
          break;
        case 22:
          var K = v.stateNode;
          (v.memoizedState !== null
            ? K._visibility & 2
              ? Qi(m, v, S, C, f)
              : Gn(m, v)
            : ((K._visibility |= 2), Qi(m, v, S, C, f)),
            f && q & 2048 && Ar(v.alternate, v));
          break;
        case 24:
          (Qi(m, v, S, C, f), f && q & 2048 && Er(v.alternate, v));
          break;
        default:
          Qi(m, v, S, C, f);
      }
      e = e.sibling;
    }
  }
  function Gn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var s = t,
          n = e,
          f = n.flags;
        switch (n.tag) {
          case 22:
            (Gn(s, n), f & 2048 && Ar(n.alternate, n));
            break;
          case 24:
            (Gn(s, n), f & 2048 && Er(n.alternate, n));
            break;
          default:
            Gn(s, n);
        }
        e = e.sibling;
      }
  }
  var Ln = 8192;
  function Ki(t, e, s) {
    if (t.subtreeFlags & Ln)
      for (t = t.child; t !== null;) (U0(t, e, s), (t = t.sibling));
  }
  function U0(t, e, s) {
    switch (t.tag) {
      case 26:
        (Ki(t, e, s),
          t.flags & Ln &&
            t.memoizedState !== null &&
            bg(s, za, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        Ki(t, e, s);
        break;
      case 3:
      case 4:
        var n = za;
        ((za = So(t.stateNode.containerInfo)), Ki(t, e, s), (za = n));
        break;
      case 22:
        t.memoizedState === null &&
          ((n = t.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = Ln), (Ln = 16777216), Ki(t, e, s), (Ln = n))
            : Ki(t, e, s));
        break;
      default:
        Ki(t, e, s);
    }
  }
  function q0(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function Yn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var s = 0; s < e.length; s++) {
          var n = e[s];
          ((xe = n), G0(n, t));
        }
      q0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (X0(t), (t = t.sibling));
  }
  function X0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Yn(t), t.flags & 2048 && Es(9, t, t.return));
        break;
      case 3:
        Yn(t);
        break;
      case 12:
        Yn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), ro(t))
          : Yn(t);
        break;
      default:
        Yn(t);
    }
  }
  function ro(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var s = 0; s < e.length; s++) {
          var n = e[s];
          ((xe = n), G0(n, t));
        }
      q0(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (Es(8, e, e.return), ro(e));
          break;
        case 22:
          ((s = e.stateNode),
            s._visibility & 2 && ((s._visibility &= -3), ro(e)));
          break;
        default:
          ro(e);
      }
      t = t.sibling;
    }
  }
  function G0(t, e) {
    for (; xe !== null;) {
      var s = xe;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Es(8, s, e);
          break;
        case 23:
        case 22:
          if (s.memoizedState !== null && s.memoizedState.cachePool !== null) {
            var n = s.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          An(s.memoizedState.cache);
      }
      if (((n = s.child), n !== null)) ((n.return = s), (xe = n));
      else
        t: for (s = t; xe !== null;) {
          n = xe;
          var f = n.sibling,
            m = n.return;
          if ((N0(n), n === s)) {
            xe = null;
            break t;
          }
          if (f !== null) {
            ((f.return = m), (xe = f));
            break t;
          }
          xe = m;
        }
    }
  }
  var Om = {
      getCacheForType: function (t) {
        var e = Re(ge),
          s = e.data.get(t);
        return (s === void 0 && ((s = t()), e.data.set(t, s)), s);
      },
      cacheSignal: function () {
        return Re(ge).controller.signal;
      },
    },
    zm = typeof WeakMap == "function" ? WeakMap : Map,
    Gt = 0,
    It = null,
    Ct = null,
    Ot = 0,
    Vt = 0,
    oa = null,
    Rs = !1,
    Zi = !1,
    Rr = !1,
    us = 0,
    ce = 0,
    Cs = 0,
    fi = 0,
    Cr = 0,
    ca = 0,
    Ji = 0,
    Vn = null,
    Je = null,
    Dr = !1,
    uo = 0,
    L0 = 0,
    fo = 1 / 0,
    ho = null,
    Ds = null,
    ve = 0,
    Ns = null,
    $i = null,
    fs = 0,
    Nr = 0,
    Or = null,
    Y0 = null,
    Qn = 0,
    zr = null;
  function ra() {
    return (Gt & 2) !== 0 && Ot !== 0 ? Ot & -Ot : G.T !== null ? qr() : nf();
  }
  function V0() {
    if (ca === 0)
      if ((Ot & 536870912) === 0 || Ht) {
        var t = Ml;
        ((Ml <<= 1), (Ml & 3932160) === 0 && (Ml = 262144), (ca = t));
      } else ca = 536870912;
    return ((t = na.current), t !== null && (t.flags |= 32), ca);
  }
  function $e(t, e, s) {
    (((t === It && (Vt === 2 || Vt === 9)) || t.cancelPendingCommit !== null) &&
      (Fi(t, 0), Os(t, Ot, ca, !1)),
      hn(t, s),
      ((Gt & 2) === 0 || t !== It) &&
        (t === It &&
          ((Gt & 2) === 0 && (fi |= s), ce === 4 && Os(t, Ot, ca, !1)),
        Ya(t)));
  }
  function Q0(t, e, s) {
    if ((Gt & 6) !== 0) throw Error(l(327));
    var n = (!s && (e & 127) === 0 && (e & t.expiredLanes) === 0) || fn(t, e),
      f = n ? Bm(t, e) : jr(t, e, !0),
      m = n;
    do {
      if (f === 0) {
        Zi && !n && Os(t, e, 0, !1);
        break;
      } else {
        if (((s = t.current.alternate), m && !Hm(s))) {
          ((f = jr(t, e, !1)), (m = !1));
          continue;
        }
        if (f === 2) {
          if (((m = e), t.errorRecoveryDisabledLanes & m)) var v = 0;
          else
            ((v = t.pendingLanes & -536870913),
              (v = v !== 0 ? v : v & 536870912 ? 536870912 : 0));
          if (v !== 0) {
            e = v;
            t: {
              var S = t;
              f = Vn;
              var C = S.current.memoizedState.isDehydrated;
              if ((C && (Fi(S, v).flags |= 256), (v = jr(S, v, !1)), v !== 2)) {
                if (Rr && !C) {
                  ((S.errorRecoveryDisabledLanes |= m), (fi |= m), (f = 4));
                  break t;
                }
                ((m = Je),
                  (Je = f),
                  m !== null &&
                    (Je === null ? (Je = m) : Je.push.apply(Je, m)));
              }
              f = v;
            }
            if (((m = !1), f !== 2)) continue;
          }
        }
        if (f === 1) {
          (Fi(t, 0), Os(t, e, 0, !0));
          break;
        }
        t: {
          switch (((n = t), (m = f), m)) {
            case 0:
            case 1:
              throw Error(l(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Os(n, e, ca, !Rs);
              break t;
            case 2:
              Je = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((e & 62914560) === e && ((f = uo + 300 - ta()), 10 < f)) {
            if ((Os(n, e, ca, !Rs), wl(n, 0, !0) !== 0)) break t;
            ((fs = e),
              (n.timeoutHandle = w1(
                K0.bind(
                  null,
                  n,
                  s,
                  Je,
                  ho,
                  Dr,
                  e,
                  ca,
                  fi,
                  Ji,
                  Rs,
                  m,
                  "Throttled",
                  -0,
                  0,
                ),
                f,
              )));
            break t;
          }
          K0(n, s, Je, ho, Dr, e, ca, fi, Ji, Rs, m, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Ya(t);
  }
  function K0(t, e, s, n, f, m, v, S, C, q, K, W, X, Y) {
    if (
      ((t.timeoutHandle = -1),
      (W = e.subtreeFlags),
      W & 8192 || (W & 16785408) === 16785408)
    ) {
      ((W = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Fa,
      }),
        U0(e, m, W));
      var ft =
        (m & 62914560) === m ? uo - ta() : (m & 4194048) === m ? L0 - ta() : 0;
      if (((ft = yg(W, ft)), ft !== null)) {
        ((fs = m),
          (t.cancelPendingCommit = ft(
            t1.bind(null, t, e, m, s, n, f, v, S, C, K, W, null, X, Y),
          )),
          Os(t, m, v, !q));
        return;
      }
    }
    t1(t, e, m, s, n, f, v, S, C);
  }
  function Hm(t) {
    for (var e = t; ;) {
      var s = e.tag;
      if (
        (s === 0 || s === 11 || s === 15) &&
        e.flags & 16384 &&
        ((s = e.updateQueue), s !== null && ((s = s.stores), s !== null))
      )
        for (var n = 0; n < s.length; n++) {
          var f = s[n],
            m = f.getSnapshot;
          f = f.value;
          try {
            if (!sa(m(), f)) return !1;
          } catch {
            return !1;
          }
        }
      if (((s = e.child), e.subtreeFlags & 16384 && s !== null))
        ((s.return = e), (e = s));
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function Os(t, e, s, n) {
    ((e &= ~Cr),
      (e &= ~fi),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      n && (t.warmLanes |= e),
      (n = t.expirationTimes));
    for (var f = e; 0 < f;) {
      var m = 31 - aa(f),
        v = 1 << m;
      ((n[m] = -1), (f &= ~v));
    }
    s !== 0 && ef(t, s, e);
  }
  function mo() {
    return (Gt & 6) === 0 ? (Kn(0), !1) : !0;
  }
  function Hr() {
    if (Ct !== null) {
      if (Vt === 0) var t = Ct.return;
      else ((t = Ct), (ts = ai = null), Fc(t), (Xi = null), (Rn = 0), (t = Ct));
      for (; t !== null;) (S0(t.alternate, t), (t = t.return));
      Ct = null;
    }
  }
  function Fi(t, e) {
    var s = t.timeoutHandle;
    (s !== -1 && ((t.timeoutHandle = -1), tg(s)),
      (s = t.cancelPendingCommit),
      s !== null && ((t.cancelPendingCommit = null), s()),
      (fs = 0),
      Hr(),
      (It = t),
      (Ct = s = Ia(t.current, null)),
      (Ot = e),
      (Vt = 0),
      (oa = null),
      (Rs = !1),
      (Zi = fn(t, e)),
      (Rr = !1),
      (Ji = ca = Cr = fi = Cs = ce = 0),
      (Je = Vn = null),
      (Dr = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n;) {
        var f = 31 - aa(n),
          m = 1 << f;
        ((e |= t[f]), (n &= ~m));
      }
    return ((us = e), Hl(), s);
  }
  function Z0(t, e) {
    ((St = null),
      (G.H = Bn),
      e === qi || e === Ll
        ? ((e = rh()), (Vt = 3))
        : e === Uc
          ? ((e = rh()), (Vt = 4))
          : (Vt =
              e === hr
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (oa = e),
      Ct === null && ((ce = 1), ao(t, Ma(e, t.current))));
  }
  function J0() {
    var t = na.current;
    return t === null
      ? !0
      : (Ot & 4194048) === Ot
        ? xa === null
        : (Ot & 62914560) === Ot || (Ot & 536870912) !== 0
          ? t === xa
          : !1;
  }
  function $0() {
    var t = G.H;
    return ((G.H = Bn), t === null ? Bn : t);
  }
  function F0() {
    var t = G.A;
    return ((G.A = Om), t);
  }
  function go() {
    ((ce = 4),
      Rs || ((Ot & 4194048) !== Ot && na.current !== null) || (Zi = !0),
      ((Cs & 134217727) === 0 && (fi & 134217727) === 0) ||
        It === null ||
        Os(It, Ot, ca, !1));
  }
  function jr(t, e, s) {
    var n = Gt;
    Gt |= 2;
    var f = $0(),
      m = F0();
    ((It !== t || Ot !== e) && ((ho = null), Fi(t, e)), (e = !1));
    var v = ce;
    t: do
      try {
        if (Vt !== 0 && Ct !== null) {
          var S = Ct,
            C = oa;
          switch (Vt) {
            case 8:
              (Hr(), (v = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              na.current === null && (e = !0);
              var q = Vt;
              if (((Vt = 0), (oa = null), Wi(t, S, C, q), s && Zi)) {
                v = 0;
                break t;
              }
              break;
            default:
              ((q = Vt), (Vt = 0), (oa = null), Wi(t, S, C, q));
          }
        }
        (jm(), (v = ce));
        break;
      } catch (K) {
        Z0(t, K);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (ts = ai = null),
      (Gt = n),
      (G.H = f),
      (G.A = m),
      Ct === null && ((It = null), (Ot = 0), Hl()),
      v
    );
  }
  function jm() {
    for (; Ct !== null;) W0(Ct);
  }
  function Bm(t, e) {
    var s = Gt;
    Gt |= 2;
    var n = $0(),
      f = F0();
    It !== t || Ot !== e
      ? ((ho = null), (fo = ta() + 500), Fi(t, e))
      : (Zi = fn(t, e));
    t: do
      try {
        if (Vt !== 0 && Ct !== null) {
          e = Ct;
          var m = oa;
          e: switch (Vt) {
            case 1:
              ((Vt = 0), (oa = null), Wi(t, e, m, 1));
              break;
            case 2:
            case 9:
              if (oh(m)) {
                ((Vt = 0), (oa = null), I0(e));
                break;
              }
              ((e = function () {
                ((Vt !== 2 && Vt !== 9) || It !== t || (Vt = 7), Ya(t));
              }),
                m.then(e, e));
              break t;
            case 3:
              Vt = 7;
              break t;
            case 4:
              Vt = 5;
              break t;
            case 7:
              oh(m)
                ? ((Vt = 0), (oa = null), I0(e))
                : ((Vt = 0), (oa = null), Wi(t, e, m, 7));
              break;
            case 5:
              var v = null;
              switch (Ct.tag) {
                case 26:
                  v = Ct.memoizedState;
                case 5:
                case 27:
                  var S = Ct;
                  if (v ? _1(v) : S.stateNode.complete) {
                    ((Vt = 0), (oa = null));
                    var C = S.sibling;
                    if (C !== null) Ct = C;
                    else {
                      var q = S.return;
                      q !== null ? ((Ct = q), po(q)) : (Ct = null);
                    }
                    break e;
                  }
              }
              ((Vt = 0), (oa = null), Wi(t, e, m, 5));
              break;
            case 6:
              ((Vt = 0), (oa = null), Wi(t, e, m, 6));
              break;
            case 8:
              (Hr(), (ce = 6));
              break t;
            default:
              throw Error(l(462));
          }
        }
        _m();
        break;
      } catch (K) {
        Z0(t, K);
      }
    while (!0);
    return (
      (ts = ai = null),
      (G.H = n),
      (G.A = f),
      (Gt = s),
      Ct !== null ? 0 : ((It = null), (Ot = 0), Hl(), ce)
    );
  }
  function _m() {
    for (; Ct !== null && !l2();) W0(Ct);
  }
  function W0(t) {
    var e = k0(t.alternate, t, us);
    ((t.memoizedProps = t.pendingProps), e === null ? po(t) : (Ct = e));
  }
  function I0(t) {
    var e = t,
      s = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = g0(s, e, e.pendingProps, e.type, void 0, Ot);
        break;
      case 11:
        e = g0(s, e, e.pendingProps, e.type.render, e.ref, Ot);
        break;
      case 5:
        Fc(e);
      default:
        (S0(s, e), (e = Ct = Ff(e, us)), (e = k0(s, e, us)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? po(t) : (Ct = e));
  }
  function Wi(t, e, s, n) {
    ((ts = ai = null), Fc(e), (Xi = null), (Rn = 0));
    var f = e.return;
    try {
      if (Tm(t, f, e, s, Ot)) {
        ((ce = 1), ao(t, Ma(s, t.current)), (Ct = null));
        return;
      }
    } catch (m) {
      if (f !== null) throw ((Ct = f), m);
      ((ce = 1), ao(t, Ma(s, t.current)), (Ct = null));
      return;
    }
    e.flags & 32768
      ? (Ht || n === 1
          ? (t = !0)
          : Zi || (Ot & 536870912) !== 0
            ? (t = !1)
            : ((Rs = t = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = na.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        P0(e, t))
      : po(e);
  }
  function po(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        P0(e, Rs);
        return;
      }
      t = e.return;
      var s = Rm(e.alternate, e, us);
      if (s !== null) {
        Ct = s;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        Ct = e;
        return;
      }
      Ct = e = t;
    } while (e !== null);
    ce === 0 && (ce = 5);
  }
  function P0(t, e) {
    do {
      var s = Cm(t.alternate, t);
      if (s !== null) {
        ((s.flags &= 32767), (Ct = s));
        return;
      }
      if (
        ((s = t.return),
        s !== null &&
          ((s.flags |= 32768), (s.subtreeFlags = 0), (s.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        Ct = t;
        return;
      }
      Ct = t = s;
    } while (t !== null);
    ((ce = 6), (Ct = null));
  }
  function t1(t, e, s, n, f, m, v, S, C) {
    t.cancelPendingCommit = null;
    do bo();
    while (ve !== 0);
    if ((Gt & 6) !== 0) throw Error(l(327));
    if (e !== null) {
      if (e === t.current) throw Error(l(177));
      if (
        ((m = e.lanes | e.childLanes),
        (m |= Sc),
        p2(t, s, m, v, S, C),
        t === It && ((Ct = It = null), (Ot = 0)),
        ($i = e),
        (Ns = t),
        (fs = s),
        (Nr = m),
        (Or = f),
        (Y0 = n),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Gm(yl, function () {
              return (n1(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (n = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || n)
      ) {
        ((n = G.T), (G.T = null), (f = at.p), (at.p = 2), (v = Gt), (Gt |= 4));
        try {
          Dm(t, e, s);
        } finally {
          ((Gt = v), (at.p = f), (G.T = n));
        }
      }
      ((ve = 1), e1(), a1(), s1());
    }
  }
  function e1() {
    if (ve === 1) {
      ve = 0;
      var t = Ns,
        e = $i,
        s = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || s) {
        ((s = G.T), (G.T = null));
        var n = at.p;
        at.p = 2;
        var f = Gt;
        Gt |= 4;
        try {
          j0(e, t);
          var m = Zr,
            v = Gf(t.containerInfo),
            S = m.focusedElem,
            C = m.selectionRange;
          if (
            v !== S &&
            S &&
            S.ownerDocument &&
            Xf(S.ownerDocument.documentElement, S)
          ) {
            if (C !== null && yc(S)) {
              var q = C.start,
                K = C.end;
              if ((K === void 0 && (K = q), "selectionStart" in S))
                ((S.selectionStart = q),
                  (S.selectionEnd = Math.min(K, S.value.length)));
              else {
                var W = S.ownerDocument || document,
                  X = (W && W.defaultView) || window;
                if (X.getSelection) {
                  var Y = X.getSelection(),
                    ft = S.textContent.length,
                    yt = Math.min(C.start, ft),
                    Wt = C.end === void 0 ? yt : Math.min(C.end, ft);
                  !Y.extend && yt > Wt && ((v = Wt), (Wt = yt), (yt = v));
                  var H = qf(S, yt),
                    N = qf(S, Wt);
                  if (
                    H &&
                    N &&
                    (Y.rangeCount !== 1 ||
                      Y.anchorNode !== H.node ||
                      Y.anchorOffset !== H.offset ||
                      Y.focusNode !== N.node ||
                      Y.focusOffset !== N.offset)
                  ) {
                    var U = W.createRange();
                    (U.setStart(H.node, H.offset),
                      Y.removeAllRanges(),
                      yt > Wt
                        ? (Y.addRange(U), Y.extend(N.node, N.offset))
                        : (U.setEnd(N.node, N.offset), Y.addRange(U)));
                  }
                }
              }
            }
            for (W = [], Y = S; (Y = Y.parentNode);)
              Y.nodeType === 1 &&
                W.push({ element: Y, left: Y.scrollLeft, top: Y.scrollTop });
            for (
              typeof S.focus == "function" && S.focus(), S = 0;
              S < W.length;
              S++
            ) {
              var $ = W[S];
              (($.element.scrollLeft = $.left), ($.element.scrollTop = $.top));
            }
          }
          ((Co = !!Kr), (Zr = Kr = null));
        } finally {
          ((Gt = f), (at.p = n), (G.T = s));
        }
      }
      ((t.current = e), (ve = 2));
    }
  }
  function a1() {
    if (ve === 2) {
      ve = 0;
      var t = Ns,
        e = $i,
        s = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || s) {
        ((s = G.T), (G.T = null));
        var n = at.p;
        at.p = 2;
        var f = Gt;
        Gt |= 4;
        try {
          D0(t, e.alternate, e);
        } finally {
          ((Gt = f), (at.p = n), (G.T = s));
        }
      }
      ve = 3;
    }
  }
  function s1() {
    if (ve === 4 || ve === 3) {
      ((ve = 0), o2());
      var t = Ns,
        e = $i,
        s = fs,
        n = Y0;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (ve = 5)
        : ((ve = 0), ($i = Ns = null), i1(t, t.pendingLanes));
      var f = t.pendingLanes;
      if (
        (f === 0 && (Ds = null),
        Po(s),
        (e = e.stateNode),
        ea && typeof ea.onCommitFiberRoot == "function")
      )
        try {
          ea.onCommitFiberRoot(un, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((e = G.T), (f = at.p), (at.p = 2), (G.T = null));
        try {
          for (var m = t.onRecoverableError, v = 0; v < n.length; v++) {
            var S = n[v];
            m(S.value, { componentStack: S.stack });
          }
        } finally {
          ((G.T = e), (at.p = f));
        }
      }
      ((fs & 3) !== 0 && bo(),
        Ya(t),
        (f = t.pendingLanes),
        (s & 261930) !== 0 && (f & 42) !== 0
          ? t === zr
            ? Qn++
            : ((Qn = 0), (zr = t))
          : (Qn = 0),
        Kn(0));
    }
  }
  function i1(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), An(e)));
  }
  function bo() {
    return (e1(), a1(), s1(), n1());
  }
  function n1() {
    if (ve !== 5) return !1;
    var t = Ns,
      e = Nr;
    Nr = 0;
    var s = Po(fs),
      n = G.T,
      f = at.p;
    try {
      ((at.p = 32 > s ? 32 : s), (G.T = null), (s = Or), (Or = null));
      var m = Ns,
        v = fs;
      if (((ve = 0), ($i = Ns = null), (fs = 0), (Gt & 6) !== 0))
        throw Error(l(331));
      var S = Gt;
      if (
        ((Gt |= 4),
        X0(m.current),
        _0(m, m.current, v, s),
        (Gt = S),
        Kn(0, !1),
        ea && typeof ea.onPostCommitFiberRoot == "function")
      )
        try {
          ea.onPostCommitFiberRoot(un, m);
        } catch {}
      return !0;
    } finally {
      ((at.p = f), (G.T = n), i1(t, e));
    }
  }
  function l1(t, e, s) {
    ((e = Ma(s, e)),
      (e = fr(t.stateNode, e, 2)),
      (t = xs(t, e, 2)),
      t !== null && (hn(t, 2), Ya(t)));
  }
  function Qt(t, e, s) {
    if (t.tag === 3) l1(t, t, s);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          l1(e, t, s);
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Ds === null || !Ds.has(n)))
          ) {
            ((t = Ma(s, t)),
              (s = o0(2)),
              (n = xs(e, s, 2)),
              n !== null && (c0(s, n, e, t), hn(n, 2), Ya(n)));
            break;
          }
        }
        e = e.return;
      }
  }
  function Br(t, e, s) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new zm();
      var f = new Set();
      n.set(e, f);
    } else ((f = n.get(e)), f === void 0 && ((f = new Set()), n.set(e, f)));
    f.has(s) ||
      ((Rr = !0), f.add(s), (t = Um.bind(null, t, e, s)), e.then(t, t));
  }
  function Um(t, e, s) {
    var n = t.pingCache;
    (n !== null && n.delete(e),
      (t.pingedLanes |= t.suspendedLanes & s),
      (t.warmLanes &= ~s),
      It === t &&
        (Ot & s) === s &&
        (ce === 4 || (ce === 3 && (Ot & 62914560) === Ot && 300 > ta() - uo)
          ? (Gt & 2) === 0 && Fi(t, 0)
          : (Cr |= s),
        Ji === Ot && (Ji = 0)),
      Ya(t));
  }
  function o1(t, e) {
    (e === 0 && (e = tf()), (t = Ps(t, e)), t !== null && (hn(t, e), Ya(t)));
  }
  function qm(t) {
    var e = t.memoizedState,
      s = 0;
    (e !== null && (s = e.retryLane), o1(t, s));
  }
  function Xm(t, e) {
    var s = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode,
          f = t.memoizedState;
        f !== null && (s = f.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(l(314));
    }
    (n !== null && n.delete(e), o1(t, s));
  }
  function Gm(t, e) {
    return $o(t, e);
  }
  var yo = null,
    Ii = null,
    _r = !1,
    vo = !1,
    Ur = !1,
    zs = 0;
  function Ya(t) {
    (t !== Ii &&
      t.next === null &&
      (Ii === null ? (yo = Ii = t) : (Ii = Ii.next = t)),
      (vo = !0),
      _r || ((_r = !0), Ym()));
  }
  function Kn(t, e) {
    if (!Ur && vo) {
      Ur = !0;
      do
        for (var s = !1, n = yo; n !== null;) {
          if (t !== 0) {
            var f = n.pendingLanes;
            if (f === 0) var m = 0;
            else {
              var v = n.suspendedLanes,
                S = n.pingedLanes;
              ((m = (1 << (31 - aa(42 | t) + 1)) - 1),
                (m &= f & ~(v & ~S)),
                (m = m & 201326741 ? (m & 201326741) | 1 : m ? m | 2 : 0));
            }
            m !== 0 && ((s = !0), f1(n, m));
          } else
            ((m = Ot),
              (m = wl(
                n,
                n === It ? m : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (m & 3) === 0 || fn(n, m) || ((s = !0), f1(n, m)));
          n = n.next;
        }
      while (s);
      Ur = !1;
    }
  }
  function Lm() {
    c1();
  }
  function c1() {
    vo = _r = !1;
    var t = 0;
    zs !== 0 && Pm() && (t = zs);
    for (var e = ta(), s = null, n = yo; n !== null;) {
      var f = n.next,
        m = r1(n, e);
      (m === 0
        ? ((n.next = null),
          s === null ? (yo = f) : (s.next = f),
          f === null && (Ii = s))
        : ((s = n), (t !== 0 || (m & 3) !== 0) && (vo = !0)),
        (n = f));
    }
    ((ve !== 0 && ve !== 5) || Kn(t), zs !== 0 && (zs = 0));
  }
  function r1(t, e) {
    for (
      var s = t.suspendedLanes,
        n = t.pingedLanes,
        f = t.expirationTimes,
        m = t.pendingLanes & -62914561;
      0 < m;
    ) {
      var v = 31 - aa(m),
        S = 1 << v,
        C = f[v];
      (C === -1
        ? ((S & s) === 0 || (S & n) !== 0) && (f[v] = g2(S, e))
        : C <= e && (t.expiredLanes |= S),
        (m &= ~S));
    }
    if (
      ((e = It),
      (s = Ot),
      (s = wl(
        t,
        t === e ? s : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (n = t.callbackNode),
      s === 0 ||
        (t === e && (Vt === 2 || Vt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && Fo(n),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((s & 3) === 0 || fn(t, s)) {
      if (((e = s & -s), e === t.callbackPriority)) return e;
      switch ((n !== null && Fo(n), Po(s))) {
        case 2:
        case 8:
          s = Iu;
          break;
        case 32:
          s = yl;
          break;
        case 268435456:
          s = Pu;
          break;
        default:
          s = yl;
      }
      return (
        (n = u1.bind(null, t)),
        (s = $o(s, n)),
        (t.callbackPriority = e),
        (t.callbackNode = s),
        e
      );
    }
    return (
      n !== null && n !== null && Fo(n),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function u1(t, e) {
    if (ve !== 0 && ve !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var s = t.callbackNode;
    if (bo() && t.callbackNode !== s) return null;
    var n = Ot;
    return (
      (n = wl(
        t,
        t === It ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (Q0(t, n, e),
          r1(t, ta()),
          t.callbackNode != null && t.callbackNode === s
            ? u1.bind(null, t)
            : null)
    );
  }
  function f1(t, e) {
    if (bo()) return null;
    Q0(t, e, !0);
  }
  function Ym() {
    eg(function () {
      (Gt & 6) !== 0 ? $o(Wu, Lm) : c1();
    });
  }
  function qr() {
    if (zs === 0) {
      var t = _i;
      (t === 0 && ((t = vl), (vl <<= 1), (vl & 261888) === 0 && (vl = 256)),
        (zs = t));
    }
    return zs;
  }
  function h1(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Al("" + t);
  }
  function d1(t, e) {
    var s = e.ownerDocument.createElement("input");
    return (
      (s.name = e.name),
      (s.value = e.value),
      t.id && s.setAttribute("form", t.id),
      e.parentNode.insertBefore(s, e),
      (t = new FormData(t)),
      s.parentNode.removeChild(s),
      t
    );
  }
  function Vm(t, e, s, n, f) {
    if (e === "submit" && s && s.stateNode === f) {
      var m = h1((f[Ye] || null).action),
        v = n.submitter;
      v &&
        ((e = (e = v[Ye] || null)
          ? h1(e.formAction)
          : v.getAttribute("formAction")),
        e !== null && ((m = e), (v = null)));
      var S = new Dl("action", "action", null, n, f);
      t.push({
        event: S,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (zs !== 0) {
                  var C = v ? d1(f, v) : new FormData(f);
                  nr(
                    s,
                    { pending: !0, data: C, method: f.method, action: m },
                    null,
                    C,
                  );
                }
              } else
                typeof m == "function" &&
                  (S.preventDefault(),
                  (C = v ? d1(f, v) : new FormData(f)),
                  nr(
                    s,
                    { pending: !0, data: C, method: f.method, action: m },
                    m,
                    C,
                  ));
            },
            currentTarget: f,
          },
        ],
      });
    }
  }
  for (var Xr = 0; Xr < wc.length; Xr++) {
    var Gr = wc[Xr],
      Qm = Gr.toLowerCase(),
      Km = Gr[0].toUpperCase() + Gr.slice(1);
    Oa(Qm, "on" + Km);
  }
  (Oa(Vf, "onAnimationEnd"),
    Oa(Qf, "onAnimationIteration"),
    Oa(Kf, "onAnimationStart"),
    Oa("dblclick", "onDoubleClick"),
    Oa("focusin", "onFocus"),
    Oa("focusout", "onBlur"),
    Oa(cm, "onTransitionRun"),
    Oa(rm, "onTransitionStart"),
    Oa(um, "onTransitionCancel"),
    Oa(Zf, "onTransitionEnd"),
    Si("onMouseEnter", ["mouseout", "mouseover"]),
    Si("onMouseLeave", ["mouseout", "mouseover"]),
    Si("onPointerEnter", ["pointerout", "pointerover"]),
    Si("onPointerLeave", ["pointerout", "pointerover"]),
    $s(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    $s(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    $s("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    $s(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    $s(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    $s(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Zn =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Zm = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Zn),
    );
  function m1(t, e) {
    e = (e & 4) !== 0;
    for (var s = 0; s < t.length; s++) {
      var n = t[s],
        f = n.event;
      n = n.listeners;
      t: {
        var m = void 0;
        if (e)
          for (var v = n.length - 1; 0 <= v; v--) {
            var S = n[v],
              C = S.instance,
              q = S.currentTarget;
            if (((S = S.listener), C !== m && f.isPropagationStopped()))
              break t;
            ((m = S), (f.currentTarget = q));
            try {
              m(f);
            } catch (K) {
              zl(K);
            }
            ((f.currentTarget = null), (m = C));
          }
        else
          for (v = 0; v < n.length; v++) {
            if (
              ((S = n[v]),
              (C = S.instance),
              (q = S.currentTarget),
              (S = S.listener),
              C !== m && f.isPropagationStopped())
            )
              break t;
            ((m = S), (f.currentTarget = q));
            try {
              m(f);
            } catch (K) {
              zl(K);
            }
            ((f.currentTarget = null), (m = C));
          }
      }
    }
  }
  function Dt(t, e) {
    var s = e[tc];
    s === void 0 && (s = e[tc] = new Set());
    var n = t + "__bubble";
    s.has(n) || (g1(e, t, 2, !1), s.add(n));
  }
  function Lr(t, e, s) {
    var n = 0;
    (e && (n |= 4), g1(s, t, n, e));
  }
  var Mo = "_reactListening" + Math.random().toString(36).slice(2);
  function Yr(t) {
    if (!t[Mo]) {
      ((t[Mo] = !0),
        cf.forEach(function (s) {
          s !== "selectionchange" && (Zm.has(s) || Lr(s, !1, t), Lr(s, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Mo] || ((e[Mo] = !0), Lr("selectionchange", !1, e));
    }
  }
  function g1(t, e, s, n) {
    switch (V1(e)) {
      case 2:
        var f = kg;
        break;
      case 8:
        f = wg;
        break;
      default:
        f = iu;
    }
    ((s = f.bind(null, e, s, t)),
      (f = void 0),
      !rc ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (f = !0),
      n
        ? f !== void 0
          ? t.addEventListener(e, s, { capture: !0, passive: f })
          : t.addEventListener(e, s, !0)
        : f !== void 0
          ? t.addEventListener(e, s, { passive: f })
          : t.addEventListener(e, s, !1));
  }
  function Vr(t, e, s, n, f) {
    var m = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (;;) {
        if (n === null) return;
        var v = n.tag;
        if (v === 3 || v === 4) {
          var S = n.stateNode.containerInfo;
          if (S === f) break;
          if (v === 4)
            for (v = n.return; v !== null;) {
              var C = v.tag;
              if ((C === 3 || C === 4) && v.stateNode.containerInfo === f)
                return;
              v = v.return;
            }
          for (; S !== null;) {
            if (((v = Mi(S)), v === null)) return;
            if (((C = v.tag), C === 5 || C === 6 || C === 26 || C === 27)) {
              n = m = v;
              continue t;
            }
            S = S.parentNode;
          }
        }
        n = n.return;
      }
    Mf(function () {
      var q = m,
        K = oc(s),
        W = [];
      t: {
        var X = Jf.get(t);
        if (X !== void 0) {
          var Y = Dl,
            ft = t;
          switch (t) {
            case "keypress":
              if (Rl(s) === 0) break t;
            case "keydown":
            case "keyup":
              Y = X2;
              break;
            case "focusin":
              ((ft = "focus"), (Y = dc));
              break;
            case "focusout":
              ((ft = "blur"), (Y = dc));
              break;
            case "beforeblur":
            case "afterblur":
              Y = dc;
              break;
            case "click":
              if (s.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Y = Sf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = R2;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = Y2;
              break;
            case Vf:
            case Qf:
            case Kf:
              Y = N2;
              break;
            case Zf:
              Y = Q2;
              break;
            case "scroll":
            case "scrollend":
              Y = A2;
              break;
            case "wheel":
              Y = Z2;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = z2;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Tf;
              break;
            case "toggle":
            case "beforetoggle":
              Y = $2;
          }
          var yt = (e & 4) !== 0,
            Wt = !yt && (t === "scroll" || t === "scrollend"),
            H = yt ? (X !== null ? X + "Capture" : null) : X;
          yt = [];
          for (var N = q, U; N !== null;) {
            var $ = N;
            if (
              ((U = $.stateNode),
              ($ = $.tag),
              ($ !== 5 && $ !== 26 && $ !== 27) ||
                U === null ||
                H === null ||
                (($ = gn(N, H)), $ != null && yt.push(Jn(N, $, U))),
              Wt)
            )
              break;
            N = N.return;
          }
          0 < yt.length &&
            ((X = new Y(X, ft, null, s, K)),
            W.push({ event: X, listeners: yt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((X = t === "mouseover" || t === "pointerover"),
            (Y = t === "mouseout" || t === "pointerout"),
            X &&
              s !== lc &&
              (ft = s.relatedTarget || s.fromElement) &&
              (Mi(ft) || ft[vi]))
          )
            break t;
          if (
            (Y || X) &&
            ((X =
              K.window === K
                ? K
                : (X = K.ownerDocument)
                  ? X.defaultView || X.parentWindow
                  : window),
            Y
              ? ((ft = s.relatedTarget || s.toElement),
                (Y = q),
                (ft = ft ? Mi(ft) : null),
                ft !== null &&
                  ((Wt = r(ft)),
                  (yt = ft.tag),
                  ft !== Wt || (yt !== 5 && yt !== 27 && yt !== 6)) &&
                  (ft = null))
              : ((Y = null), (ft = q)),
            Y !== ft)
          ) {
            if (
              ((yt = Sf),
              ($ = "onMouseLeave"),
              (H = "onMouseEnter"),
              (N = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((yt = Tf),
                ($ = "onPointerLeave"),
                (H = "onPointerEnter"),
                (N = "pointer")),
              (Wt = Y == null ? X : mn(Y)),
              (U = ft == null ? X : mn(ft)),
              (X = new yt($, N + "leave", Y, s, K)),
              (X.target = Wt),
              (X.relatedTarget = U),
              ($ = null),
              Mi(K) === q &&
                ((yt = new yt(H, N + "enter", ft, s, K)),
                (yt.target = U),
                (yt.relatedTarget = Wt),
                ($ = yt)),
              (Wt = $),
              Y && ft)
            )
              e: {
                for (yt = Jm, H = Y, N = ft, U = 0, $ = H; $; $ = yt($)) U++;
                $ = 0;
                for (var pt = N; pt; pt = yt(pt)) $++;
                for (; 0 < U - $;) ((H = yt(H)), U--);
                for (; 0 < $ - U;) ((N = yt(N)), $--);
                for (; U--;) {
                  if (H === N || (N !== null && H === N.alternate)) {
                    yt = H;
                    break e;
                  }
                  ((H = yt(H)), (N = yt(N)));
                }
                yt = null;
              }
            else yt = null;
            (Y !== null && p1(W, X, Y, yt, !1),
              ft !== null && Wt !== null && p1(W, Wt, ft, yt, !0));
          }
        }
        t: {
          if (
            ((X = q ? mn(q) : window),
            (Y = X.nodeName && X.nodeName.toLowerCase()),
            Y === "select" || (Y === "input" && X.type === "file"))
          )
            var qt = zf;
          else if (Nf(X))
            if (Hf) qt = nm;
            else {
              qt = sm;
              var mt = am;
            }
          else
            ((Y = X.nodeName),
              !Y ||
              Y.toLowerCase() !== "input" ||
              (X.type !== "checkbox" && X.type !== "radio")
                ? q && nc(q.elementType) && (qt = zf)
                : (qt = im));
          if (qt && (qt = qt(t, q))) {
            Of(W, qt, s, K);
            break t;
          }
          (mt && mt(t, X, q),
            t === "focusout" &&
              q &&
              X.type === "number" &&
              q.memoizedProps.value != null &&
              ic(X, "number", X.value));
        }
        switch (((mt = q ? mn(q) : window), t)) {
          case "focusin":
            (Nf(mt) || mt.contentEditable === "true") &&
              ((Ci = mt), (vc = q), (Sn = null));
            break;
          case "focusout":
            Sn = vc = Ci = null;
            break;
          case "mousedown":
            Mc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Mc = !1), Lf(W, s, K));
            break;
          case "selectionchange":
            if (om) break;
          case "keydown":
          case "keyup":
            Lf(W, s, K);
        }
        var At;
        if (gc)
          t: {
            switch (t) {
              case "compositionstart":
                var zt = "onCompositionStart";
                break t;
              case "compositionend":
                zt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                zt = "onCompositionUpdate";
                break t;
            }
            zt = void 0;
          }
        else
          Ri
            ? Cf(t, s) && (zt = "onCompositionEnd")
            : t === "keydown" &&
              s.keyCode === 229 &&
              (zt = "onCompositionStart");
        (zt &&
          (Af &&
            s.locale !== "ko" &&
            (Ri || zt !== "onCompositionStart"
              ? zt === "onCompositionEnd" && Ri && (At = kf())
              : ((bs = K),
                (uc = "value" in bs ? bs.value : bs.textContent),
                (Ri = !0))),
          (mt = ko(q, zt)),
          0 < mt.length &&
            ((zt = new xf(zt, t, null, s, K)),
            W.push({ event: zt, listeners: mt }),
            At
              ? (zt.data = At)
              : ((At = Df(s)), At !== null && (zt.data = At)))),
          (At = W2 ? I2(t, s) : P2(t, s)) &&
            ((zt = ko(q, "onBeforeInput")),
            0 < zt.length &&
              ((mt = new xf("onBeforeInput", "beforeinput", null, s, K)),
              W.push({ event: mt, listeners: zt }),
              (mt.data = At))),
          Vm(W, t, q, s, K));
      }
      m1(W, e);
    });
  }
  function Jn(t, e, s) {
    return { instance: t, listener: e, currentTarget: s };
  }
  function ko(t, e) {
    for (var s = e + "Capture", n = []; t !== null;) {
      var f = t,
        m = f.stateNode;
      if (
        ((f = f.tag),
        (f !== 5 && f !== 26 && f !== 27) ||
          m === null ||
          ((f = gn(t, s)),
          f != null && n.unshift(Jn(t, f, m)),
          (f = gn(t, e)),
          f != null && n.push(Jn(t, f, m))),
        t.tag === 3)
      )
        return n;
      t = t.return;
    }
    return [];
  }
  function Jm(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function p1(t, e, s, n, f) {
    for (var m = e._reactName, v = []; s !== null && s !== n;) {
      var S = s,
        C = S.alternate,
        q = S.stateNode;
      if (((S = S.tag), C !== null && C === n)) break;
      ((S !== 5 && S !== 26 && S !== 27) ||
        q === null ||
        ((C = q),
        f
          ? ((q = gn(s, m)), q != null && v.unshift(Jn(s, q, C)))
          : f || ((q = gn(s, m)), q != null && v.push(Jn(s, q, C)))),
        (s = s.return));
    }
    v.length !== 0 && t.push({ event: e, listeners: v });
  }
  var $m = /\r\n?/g,
    Fm = /\u0000|\uFFFD/g;
  function b1(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        $m,
        `
`,
      )
      .replace(Fm, "");
  }
  function y1(t, e) {
    return ((e = b1(e)), b1(t) === e);
  }
  function Ft(t, e, s, n, f, m) {
    switch (s) {
      case "children":
        typeof n == "string"
          ? e === "body" || (e === "textarea" && n === "") || Ti(t, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            e !== "body" &&
            Ti(t, "" + n);
        break;
      case "className":
        xl(t, "class", n);
        break;
      case "tabIndex":
        xl(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        xl(t, s, n);
        break;
      case "style":
        yf(t, n, m);
        break;
      case "data":
        if (e !== "object") {
          xl(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || s !== "href")) {
          t.removeAttribute(s);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          t.removeAttribute(s);
          break;
        }
        ((n = Al("" + n)), t.setAttribute(s, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            s,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof m == "function" &&
            (s === "formAction"
              ? (e !== "input" && Ft(t, e, "name", f.name, f, null),
                Ft(t, e, "formEncType", f.formEncType, f, null),
                Ft(t, e, "formMethod", f.formMethod, f, null),
                Ft(t, e, "formTarget", f.formTarget, f, null))
              : (Ft(t, e, "encType", f.encType, f, null),
                Ft(t, e, "method", f.method, f, null),
                Ft(t, e, "target", f.target, f, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(s);
          break;
        }
        ((n = Al("" + n)), t.setAttribute(s, n));
        break;
      case "onClick":
        n != null && (t.onclick = Fa);
        break;
      case "onScroll":
        n != null && Dt("scroll", t);
        break;
      case "onScrollEnd":
        n != null && Dt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(l(61));
          if (((s = n.__html), s != null)) {
            if (f.children != null) throw Error(l(60));
            t.innerHTML = s;
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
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
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((s = Al("" + n)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", s));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? t.setAttribute(s, "" + n)
          : t.removeAttribute(s);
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
        n && typeof n != "function" && typeof n != "symbol"
          ? t.setAttribute(s, "")
          : t.removeAttribute(s);
        break;
      case "capture":
      case "download":
        n === !0
          ? t.setAttribute(s, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? t.setAttribute(s, n)
            : t.removeAttribute(s);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? t.setAttribute(s, n)
          : t.removeAttribute(s);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? t.removeAttribute(s)
          : t.setAttribute(s, n);
        break;
      case "popover":
        (Dt("beforetoggle", t), Dt("toggle", t), Sl(t, "popover", n));
        break;
      case "xlinkActuate":
        $a(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        $a(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        $a(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        $a(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        $a(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        $a(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        $a(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        $a(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        $a(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        Sl(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < s.length) ||
          (s[0] !== "o" && s[0] !== "O") ||
          (s[1] !== "n" && s[1] !== "N")) &&
          ((s = x2.get(s) || s), Sl(t, s, n));
    }
  }
  function Qr(t, e, s, n, f, m) {
    switch (s) {
      case "style":
        yf(t, n, m);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(l(61));
          if (((s = n.__html), s != null)) {
            if (f.children != null) throw Error(l(60));
            t.innerHTML = s;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? Ti(t, n)
          : (typeof n == "number" || typeof n == "bigint") && Ti(t, "" + n);
        break;
      case "onScroll":
        n != null && Dt("scroll", t);
        break;
      case "onScrollEnd":
        n != null && Dt("scrollend", t);
        break;
      case "onClick":
        n != null && (t.onclick = Fa);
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
        if (!rf.hasOwnProperty(s))
          t: {
            if (
              s[0] === "o" &&
              s[1] === "n" &&
              ((f = s.endsWith("Capture")),
              (e = s.slice(2, f ? s.length - 7 : void 0)),
              (m = t[Ye] || null),
              (m = m != null ? m[s] : null),
              typeof m == "function" && t.removeEventListener(e, m, f),
              typeof n == "function")
            ) {
              (typeof m != "function" &&
                m !== null &&
                (s in t
                  ? (t[s] = null)
                  : t.hasAttribute(s) && t.removeAttribute(s)),
                t.addEventListener(e, n, f));
              break t;
            }
            s in t
              ? (t[s] = n)
              : n === !0
                ? t.setAttribute(s, "")
                : Sl(t, s, n);
          }
    }
  }
  function De(t, e, s) {
    switch (e) {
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
        (Dt("error", t), Dt("load", t));
        var n = !1,
          f = !1,
          m;
        for (m in s)
          if (s.hasOwnProperty(m)) {
            var v = s[m];
            if (v != null)
              switch (m) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  f = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(l(137, e));
                default:
                  Ft(t, e, m, v, s, null);
              }
          }
        (f && Ft(t, e, "srcSet", s.srcSet, s, null),
          n && Ft(t, e, "src", s.src, s, null));
        return;
      case "input":
        Dt("invalid", t);
        var S = (m = v = f = null),
          C = null,
          q = null;
        for (n in s)
          if (s.hasOwnProperty(n)) {
            var K = s[n];
            if (K != null)
              switch (n) {
                case "name":
                  f = K;
                  break;
                case "type":
                  v = K;
                  break;
                case "checked":
                  C = K;
                  break;
                case "defaultChecked":
                  q = K;
                  break;
                case "value":
                  m = K;
                  break;
                case "defaultValue":
                  S = K;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (K != null) throw Error(l(137, e));
                  break;
                default:
                  Ft(t, e, n, K, s, null);
              }
          }
        mf(t, m, S, C, q, v, f, !1);
        return;
      case "select":
        (Dt("invalid", t), (n = v = m = null));
        for (f in s)
          if (s.hasOwnProperty(f) && ((S = s[f]), S != null))
            switch (f) {
              case "value":
                m = S;
                break;
              case "defaultValue":
                v = S;
                break;
              case "multiple":
                n = S;
              default:
                Ft(t, e, f, S, s, null);
            }
        ((e = m),
          (s = v),
          (t.multiple = !!n),
          e != null ? xi(t, !!n, e, !1) : s != null && xi(t, !!n, s, !0));
        return;
      case "textarea":
        (Dt("invalid", t), (m = f = n = null));
        for (v in s)
          if (s.hasOwnProperty(v) && ((S = s[v]), S != null))
            switch (v) {
              case "value":
                n = S;
                break;
              case "defaultValue":
                f = S;
                break;
              case "children":
                m = S;
                break;
              case "dangerouslySetInnerHTML":
                if (S != null) throw Error(l(91));
                break;
              default:
                Ft(t, e, v, S, s, null);
            }
        pf(t, n, f, m);
        return;
      case "option":
        for (C in s)
          s.hasOwnProperty(C) &&
            ((n = s[C]), n != null) &&
            (C === "selected"
              ? (t.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Ft(t, e, C, n, s, null));
        return;
      case "dialog":
        (Dt("beforetoggle", t),
          Dt("toggle", t),
          Dt("cancel", t),
          Dt("close", t));
        break;
      case "iframe":
      case "object":
        Dt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Zn.length; n++) Dt(Zn[n], t);
        break;
      case "image":
        (Dt("error", t), Dt("load", t));
        break;
      case "details":
        Dt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (Dt("error", t), Dt("load", t));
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
        for (q in s)
          if (s.hasOwnProperty(q) && ((n = s[q]), n != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(137, e));
              default:
                Ft(t, e, q, n, s, null);
            }
        return;
      default:
        if (nc(e)) {
          for (K in s)
            s.hasOwnProperty(K) &&
              ((n = s[K]), n !== void 0 && Qr(t, e, K, n, s, void 0));
          return;
        }
    }
    for (S in s)
      s.hasOwnProperty(S) && ((n = s[S]), n != null && Ft(t, e, S, n, s, null));
  }
  function Wm(t, e, s, n) {
    switch (e) {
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
        var f = null,
          m = null,
          v = null,
          S = null,
          C = null,
          q = null,
          K = null;
        for (Y in s) {
          var W = s[Y];
          if (s.hasOwnProperty(Y) && W != null)
            switch (Y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = W;
              default:
                n.hasOwnProperty(Y) || Ft(t, e, Y, null, n, W);
            }
        }
        for (var X in n) {
          var Y = n[X];
          if (((W = s[X]), n.hasOwnProperty(X) && (Y != null || W != null)))
            switch (X) {
              case "type":
                m = Y;
                break;
              case "name":
                f = Y;
                break;
              case "checked":
                q = Y;
                break;
              case "defaultChecked":
                K = Y;
                break;
              case "value":
                v = Y;
                break;
              case "defaultValue":
                S = Y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Y != null) throw Error(l(137, e));
                break;
              default:
                Y !== W && Ft(t, e, X, Y, n, W);
            }
        }
        sc(t, v, S, C, q, K, m, f);
        return;
      case "select":
        Y = v = S = X = null;
        for (m in s)
          if (((C = s[m]), s.hasOwnProperty(m) && C != null))
            switch (m) {
              case "value":
                break;
              case "multiple":
                Y = C;
              default:
                n.hasOwnProperty(m) || Ft(t, e, m, null, n, C);
            }
        for (f in n)
          if (
            ((m = n[f]),
            (C = s[f]),
            n.hasOwnProperty(f) && (m != null || C != null))
          )
            switch (f) {
              case "value":
                X = m;
                break;
              case "defaultValue":
                S = m;
                break;
              case "multiple":
                v = m;
              default:
                m !== C && Ft(t, e, f, m, n, C);
            }
        ((e = S),
          (s = v),
          (n = Y),
          X != null
            ? xi(t, !!s, X, !1)
            : !!n != !!s &&
              (e != null ? xi(t, !!s, e, !0) : xi(t, !!s, s ? [] : "", !1)));
        return;
      case "textarea":
        Y = X = null;
        for (S in s)
          if (
            ((f = s[S]),
            s.hasOwnProperty(S) && f != null && !n.hasOwnProperty(S))
          )
            switch (S) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ft(t, e, S, null, n, f);
            }
        for (v in n)
          if (
            ((f = n[v]),
            (m = s[v]),
            n.hasOwnProperty(v) && (f != null || m != null))
          )
            switch (v) {
              case "value":
                X = f;
                break;
              case "defaultValue":
                Y = f;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(l(91));
                break;
              default:
                f !== m && Ft(t, e, v, f, n, m);
            }
        gf(t, X, Y);
        return;
      case "option":
        for (var ft in s)
          ((X = s[ft]),
            s.hasOwnProperty(ft) &&
              X != null &&
              !n.hasOwnProperty(ft) &&
              (ft === "selected"
                ? (t.selected = !1)
                : Ft(t, e, ft, null, n, X)));
        for (C in n)
          ((X = n[C]),
            (Y = s[C]),
            n.hasOwnProperty(C) &&
              X !== Y &&
              (X != null || Y != null) &&
              (C === "selected"
                ? (t.selected =
                    X && typeof X != "function" && typeof X != "symbol")
                : Ft(t, e, C, X, n, Y)));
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
        for (var yt in s)
          ((X = s[yt]),
            s.hasOwnProperty(yt) &&
              X != null &&
              !n.hasOwnProperty(yt) &&
              Ft(t, e, yt, null, n, X));
        for (q in n)
          if (
            ((X = n[q]),
            (Y = s[q]),
            n.hasOwnProperty(q) && X !== Y && (X != null || Y != null))
          )
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (X != null) throw Error(l(137, e));
                break;
              default:
                Ft(t, e, q, X, n, Y);
            }
        return;
      default:
        if (nc(e)) {
          for (var Wt in s)
            ((X = s[Wt]),
              s.hasOwnProperty(Wt) &&
                X !== void 0 &&
                !n.hasOwnProperty(Wt) &&
                Qr(t, e, Wt, void 0, n, X));
          for (K in n)
            ((X = n[K]),
              (Y = s[K]),
              !n.hasOwnProperty(K) ||
                X === Y ||
                (X === void 0 && Y === void 0) ||
                Qr(t, e, K, X, n, Y));
          return;
        }
    }
    for (var H in s)
      ((X = s[H]),
        s.hasOwnProperty(H) &&
          X != null &&
          !n.hasOwnProperty(H) &&
          Ft(t, e, H, null, n, X));
    for (W in n)
      ((X = n[W]),
        (Y = s[W]),
        !n.hasOwnProperty(W) ||
          X === Y ||
          (X == null && Y == null) ||
          Ft(t, e, W, X, n, Y));
  }
  function v1(t) {
    switch (t) {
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
  function Im() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, s = performance.getEntriesByType("resource"), n = 0;
        n < s.length;
        n++
      ) {
        var f = s[n],
          m = f.transferSize,
          v = f.initiatorType,
          S = f.duration;
        if (m && S && v1(v)) {
          for (v = 0, S = f.responseEnd, n += 1; n < s.length; n++) {
            var C = s[n],
              q = C.startTime;
            if (q > S) break;
            var K = C.transferSize,
              W = C.initiatorType;
            K &&
              v1(W) &&
              ((C = C.responseEnd), (v += K * (C < S ? 1 : (S - q) / (C - q))));
          }
          if ((--n, (e += (8 * (m + v)) / (f.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var Kr = null,
    Zr = null;
  function wo(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function M1(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function k1(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Jr(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var $r = null;
  function Pm() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === $r
        ? !1
        : (($r = t), !0)
      : (($r = null), !1);
  }
  var w1 = typeof setTimeout == "function" ? setTimeout : void 0,
    tg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    S1 = typeof Promise == "function" ? Promise : void 0,
    eg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof S1 < "u"
          ? function (t) {
              return S1.resolve(null).then(t).catch(ag);
            }
          : w1;
  function ag(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Hs(t) {
    return t === "head";
  }
  function x1(t, e) {
    var s = e,
      n = 0;
    do {
      var f = s.nextSibling;
      if ((t.removeChild(s), f && f.nodeType === 8))
        if (((s = f.data), s === "/$" || s === "/&")) {
          if (n === 0) {
            (t.removeChild(f), an(e));
            return;
          }
          n--;
        } else if (
          s === "$" ||
          s === "$?" ||
          s === "$~" ||
          s === "$!" ||
          s === "&"
        )
          n++;
        else if (s === "html") $n(t.ownerDocument.documentElement);
        else if (s === "head") {
          ((s = t.ownerDocument.head), $n(s));
          for (var m = s.firstChild; m;) {
            var v = m.nextSibling,
              S = m.nodeName;
            (m[dn] ||
              S === "SCRIPT" ||
              S === "STYLE" ||
              (S === "LINK" && m.rel.toLowerCase() === "stylesheet") ||
              s.removeChild(m),
              (m = v));
          }
        } else s === "body" && $n(t.ownerDocument.body);
      s = f;
    } while (s);
    an(e);
  }
  function T1(t, e) {
    var s = t;
    t = 0;
    do {
      var n = s.nextSibling;
      if (
        (s.nodeType === 1
          ? e
            ? ((s._stashedDisplay = s.style.display),
              (s.style.display = "none"))
            : ((s.style.display = s._stashedDisplay || ""),
              s.getAttribute("style") === "" && s.removeAttribute("style"))
          : s.nodeType === 3 &&
            (e
              ? ((s._stashedText = s.nodeValue), (s.nodeValue = ""))
              : (s.nodeValue = s._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((s = n.data), s === "/$")) {
          if (t === 0) break;
          t--;
        } else (s !== "$" && s !== "$?" && s !== "$~" && s !== "$!") || t++;
      s = n;
    } while (s);
  }
  function Fr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var s = e;
      switch (((e = e.nextSibling), s.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Fr(s), ec(s));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (s.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(s);
    }
  }
  function sg(t, e, s, n) {
    for (; t.nodeType === 1;) {
      var f = s;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (n) {
        if (!t[dn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((m = t.getAttribute("rel")),
                m === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                m !== f.rel ||
                t.getAttribute("href") !==
                  (f.href == null || f.href === "" ? null : f.href) ||
                t.getAttribute("crossorigin") !==
                  (f.crossOrigin == null ? null : f.crossOrigin) ||
                t.getAttribute("title") !== (f.title == null ? null : f.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((m = t.getAttribute("src")),
                (m !== (f.src == null ? null : f.src) ||
                  t.getAttribute("type") !== (f.type == null ? null : f.type) ||
                  t.getAttribute("crossorigin") !==
                    (f.crossOrigin == null ? null : f.crossOrigin)) &&
                  m &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var m = f.name == null ? null : "" + f.name;
        if (f.type === "hidden" && t.getAttribute("name") === m) return t;
      } else return t;
      if (((t = Ta(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function ig(t, e, s) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !s) ||
        ((t = Ta(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function A1(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Ta(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Wr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ir(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function ng(t, e) {
    var s = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || s.readyState !== "loading") e();
    else {
      var n = function () {
        (e(), s.removeEventListener("DOMContentLoaded", n));
      };
      (s.addEventListener("DOMContentLoaded", n), (t._reactRetry = n));
    }
  }
  function Ta(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Pr = null;
  function E1(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var s = t.data;
        if (s === "/$" || s === "/&") {
          if (e === 0) return Ta(t.nextSibling);
          e--;
        } else
          (s !== "$" && s !== "$!" && s !== "$?" && s !== "$~" && s !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function R1(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var s = t.data;
        if (s === "$" || s === "$!" || s === "$?" || s === "$~" || s === "&") {
          if (e === 0) return t;
          e--;
        } else (s !== "/$" && s !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function C1(t, e, s) {
    switch (((e = wo(s)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(l(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(l(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(l(454));
        return t;
      default:
        throw Error(l(451));
    }
  }
  function $n(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    ec(t);
  }
  var Aa = new Map(),
    D1 = new Set();
  function So(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var hs = at.d;
  at.d = { f: lg, r: og, D: cg, C: rg, L: ug, m: fg, X: dg, S: hg, M: mg };
  function lg() {
    var t = hs.f(),
      e = mo();
    return t || e;
  }
  function og(t) {
    var e = ki(t);
    e !== null && e.tag === 5 && e.type === "form" ? Zh(e) : hs.r(t);
  }
  var Pi = typeof document > "u" ? null : document;
  function N1(t, e, s) {
    var n = Pi;
    if (n && typeof e == "string" && e) {
      var f = ya(e);
      ((f = 'link[rel="' + t + '"][href="' + f + '"]'),
        typeof s == "string" && (f += '[crossorigin="' + s + '"]'),
        D1.has(f) ||
          (D1.add(f),
          (t = { rel: t, crossOrigin: s, href: e }),
          n.querySelector(f) === null &&
            ((e = n.createElement("link")),
            De(e, "link", t),
            Se(e),
            n.head.appendChild(e))));
    }
  }
  function cg(t) {
    (hs.D(t), N1("dns-prefetch", t, null));
  }
  function rg(t, e) {
    (hs.C(t, e), N1("preconnect", t, e));
  }
  function ug(t, e, s) {
    hs.L(t, e, s);
    var n = Pi;
    if (n && t && e) {
      var f = 'link[rel="preload"][as="' + ya(e) + '"]';
      e === "image" && s && s.imageSrcSet
        ? ((f += '[imagesrcset="' + ya(s.imageSrcSet) + '"]'),
          typeof s.imageSizes == "string" &&
            (f += '[imagesizes="' + ya(s.imageSizes) + '"]'))
        : (f += '[href="' + ya(t) + '"]');
      var m = f;
      switch (e) {
        case "style":
          m = tn(t);
          break;
        case "script":
          m = en(t);
      }
      Aa.has(m) ||
        ((t = b(
          {
            rel: "preload",
            href: e === "image" && s && s.imageSrcSet ? void 0 : t,
            as: e,
          },
          s,
        )),
        Aa.set(m, t),
        n.querySelector(f) !== null ||
          (e === "style" && n.querySelector(Fn(m))) ||
          (e === "script" && n.querySelector(Wn(m))) ||
          ((e = n.createElement("link")),
          De(e, "link", t),
          Se(e),
          n.head.appendChild(e)));
    }
  }
  function fg(t, e) {
    hs.m(t, e);
    var s = Pi;
    if (s && t) {
      var n = e && typeof e.as == "string" ? e.as : "script",
        f =
          'link[rel="modulepreload"][as="' + ya(n) + '"][href="' + ya(t) + '"]',
        m = f;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          m = en(t);
      }
      if (
        !Aa.has(m) &&
        ((t = b({ rel: "modulepreload", href: t }, e)),
        Aa.set(m, t),
        s.querySelector(f) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (s.querySelector(Wn(m))) return;
        }
        ((n = s.createElement("link")),
          De(n, "link", t),
          Se(n),
          s.head.appendChild(n));
      }
    }
  }
  function hg(t, e, s) {
    hs.S(t, e, s);
    var n = Pi;
    if (n && t) {
      var f = wi(n).hoistableStyles,
        m = tn(t);
      e = e || "default";
      var v = f.get(m);
      if (!v) {
        var S = { loading: 0, preload: null };
        if ((v = n.querySelector(Fn(m)))) S.loading = 5;
        else {
          ((t = b({ rel: "stylesheet", href: t, "data-precedence": e }, s)),
            (s = Aa.get(m)) && tu(t, s));
          var C = (v = n.createElement("link"));
          (Se(C),
            De(C, "link", t),
            (C._p = new Promise(function (q, K) {
              ((C.onload = q), (C.onerror = K));
            })),
            C.addEventListener("load", function () {
              S.loading |= 1;
            }),
            C.addEventListener("error", function () {
              S.loading |= 2;
            }),
            (S.loading |= 4),
            xo(v, e, n));
        }
        ((v = { type: "stylesheet", instance: v, count: 1, state: S }),
          f.set(m, v));
      }
    }
  }
  function dg(t, e) {
    hs.X(t, e);
    var s = Pi;
    if (s && t) {
      var n = wi(s).hoistableScripts,
        f = en(t),
        m = n.get(f);
      m ||
        ((m = s.querySelector(Wn(f))),
        m ||
          ((t = b({ src: t, async: !0 }, e)),
          (e = Aa.get(f)) && eu(t, e),
          (m = s.createElement("script")),
          Se(m),
          De(m, "link", t),
          s.head.appendChild(m)),
        (m = { type: "script", instance: m, count: 1, state: null }),
        n.set(f, m));
    }
  }
  function mg(t, e) {
    hs.M(t, e);
    var s = Pi;
    if (s && t) {
      var n = wi(s).hoistableScripts,
        f = en(t),
        m = n.get(f);
      m ||
        ((m = s.querySelector(Wn(f))),
        m ||
          ((t = b({ src: t, async: !0, type: "module" }, e)),
          (e = Aa.get(f)) && eu(t, e),
          (m = s.createElement("script")),
          Se(m),
          De(m, "link", t),
          s.head.appendChild(m)),
        (m = { type: "script", instance: m, count: 1, state: null }),
        n.set(f, m));
    }
  }
  function O1(t, e, s, n) {
    var f = (f = rt.current) ? So(f) : null;
    if (!f) throw Error(l(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof s.precedence == "string" && typeof s.href == "string"
          ? ((e = tn(s.href)),
            (s = wi(f).hoistableStyles),
            (n = s.get(e)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              s.set(e, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          s.rel === "stylesheet" &&
          typeof s.href == "string" &&
          typeof s.precedence == "string"
        ) {
          t = tn(s.href);
          var m = wi(f).hoistableStyles,
            v = m.get(t);
          if (
            (v ||
              ((f = f.ownerDocument || f),
              (v = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              m.set(t, v),
              (m = f.querySelector(Fn(t))) &&
                !m._p &&
                ((v.instance = m), (v.state.loading = 5)),
              Aa.has(t) ||
                ((s = {
                  rel: "preload",
                  as: "style",
                  href: s.href,
                  crossOrigin: s.crossOrigin,
                  integrity: s.integrity,
                  media: s.media,
                  hrefLang: s.hrefLang,
                  referrerPolicy: s.referrerPolicy,
                }),
                Aa.set(t, s),
                m || gg(f, t, s, v.state))),
            e && n === null)
          )
            throw Error(l(528, ""));
          return v;
        }
        if (e && n !== null) throw Error(l(529, ""));
        return null;
      case "script":
        return (
          (e = s.async),
          (s = s.src),
          typeof s == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = en(s)),
              (s = wi(f).hoistableScripts),
              (n = s.get(e)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                s.set(e, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(l(444, t));
    }
  }
  function tn(t) {
    return 'href="' + ya(t) + '"';
  }
  function Fn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function z1(t) {
    return b({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function gg(t, e, s, n) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (n.loading = 1)
      : ((e = t.createElement("link")),
        (n.preload = e),
        e.addEventListener("load", function () {
          return (n.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (n.loading |= 2);
        }),
        De(e, "link", s),
        Se(e),
        t.head.appendChild(e));
  }
  function en(t) {
    return '[src="' + ya(t) + '"]';
  }
  function Wn(t) {
    return "script[async]" + t;
  }
  function H1(t, e, s) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + ya(s.href) + '"]');
          if (n) return ((e.instance = n), Se(n), n);
          var f = b({}, s, {
            "data-href": s.href,
            "data-precedence": s.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (t.ownerDocument || t).createElement("style")),
            Se(n),
            De(n, "style", f),
            xo(n, s.precedence, t),
            (e.instance = n)
          );
        case "stylesheet":
          f = tn(s.href);
          var m = t.querySelector(Fn(f));
          if (m) return ((e.state.loading |= 4), (e.instance = m), Se(m), m);
          ((n = z1(s)),
            (f = Aa.get(f)) && tu(n, f),
            (m = (t.ownerDocument || t).createElement("link")),
            Se(m));
          var v = m;
          return (
            (v._p = new Promise(function (S, C) {
              ((v.onload = S), (v.onerror = C));
            })),
            De(m, "link", n),
            (e.state.loading |= 4),
            xo(m, s.precedence, t),
            (e.instance = m)
          );
        case "script":
          return (
            (m = en(s.src)),
            (f = t.querySelector(Wn(m)))
              ? ((e.instance = f), Se(f), f)
              : ((n = s),
                (f = Aa.get(m)) && ((n = b({}, s)), eu(n, f)),
                (t = t.ownerDocument || t),
                (f = t.createElement("script")),
                Se(f),
                De(f, "link", n),
                t.head.appendChild(f),
                (e.instance = f))
          );
        case "void":
          return null;
        default:
          throw Error(l(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((n = e.instance), (e.state.loading |= 4), xo(n, s.precedence, t));
    return e.instance;
  }
  function xo(t, e, s) {
    for (
      var n = s.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        f = n.length ? n[n.length - 1] : null,
        m = f,
        v = 0;
      v < n.length;
      v++
    ) {
      var S = n[v];
      if (S.dataset.precedence === e) m = S;
      else if (m !== f) break;
    }
    m
      ? m.parentNode.insertBefore(t, m.nextSibling)
      : ((e = s.nodeType === 9 ? s.head : s), e.insertBefore(t, e.firstChild));
  }
  function tu(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function eu(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var To = null;
  function j1(t, e, s) {
    if (To === null) {
      var n = new Map(),
        f = (To = new Map());
      f.set(s, n);
    } else ((f = To), (n = f.get(s)), n || ((n = new Map()), f.set(s, n)));
    if (n.has(t)) return n;
    for (
      n.set(t, null), s = s.getElementsByTagName(t), f = 0;
      f < s.length;
      f++
    ) {
      var m = s[f];
      if (
        !(
          m[dn] ||
          m[Ae] ||
          (t === "link" && m.getAttribute("rel") === "stylesheet")
        ) &&
        m.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var v = m.getAttribute(e) || "";
        v = t + v;
        var S = n.get(v);
        S ? S.push(m) : n.set(v, [m]);
      }
    }
    return n;
  }
  function B1(t, e, s) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        s,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function pg(t, e, s) {
    if (s === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function _1(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function bg(t, e, s, n) {
    if (
      s.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (s.state.loading & 4) === 0
    ) {
      if (s.instance === null) {
        var f = tn(n.href),
          m = e.querySelector(Fn(f));
        if (m) {
          ((e = m._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = Ao.bind(t)), e.then(t, t)),
            (s.state.loading |= 4),
            (s.instance = m),
            Se(m));
          return;
        }
        ((m = e.ownerDocument || e),
          (n = z1(n)),
          (f = Aa.get(f)) && tu(n, f),
          (m = m.createElement("link")),
          Se(m));
        var v = m;
        ((v._p = new Promise(function (S, C) {
          ((v.onload = S), (v.onerror = C));
        })),
          De(m, "link", n),
          (s.instance = m));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(s, e),
        (e = s.state.preload) &&
          (s.state.loading & 3) === 0 &&
          (t.count++,
          (s = Ao.bind(t)),
          e.addEventListener("load", s),
          e.addEventListener("error", s)));
    }
  }
  var au = 0;
  function yg(t, e) {
    return (
      t.stylesheets && t.count === 0 && Ro(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (s) {
            var n = setTimeout(function () {
              if ((t.stylesheets && Ro(t, t.stylesheets), t.unsuspend)) {
                var m = t.unsuspend;
                ((t.unsuspend = null), m());
              }
            }, 6e4 + e);
            0 < t.imgBytes && au === 0 && (au = 62500 * Im());
            var f = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Ro(t, t.stylesheets), t.unsuspend))
                ) {
                  var m = t.unsuspend;
                  ((t.unsuspend = null), m());
                }
              },
              (t.imgBytes > au ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = s),
              function () {
                ((t.unsuspend = null), clearTimeout(n), clearTimeout(f));
              }
            );
          }
        : null
    );
  }
  function Ao() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Ro(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var Eo = null;
  function Ro(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Eo = new Map()),
        e.forEach(vg, t),
        (Eo = null),
        Ao.call(t)));
  }
  function vg(t, e) {
    if (!(e.state.loading & 4)) {
      var s = Eo.get(t);
      if (s) var n = s.get(null);
      else {
        ((s = new Map()), Eo.set(t, s));
        for (
          var f = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            m = 0;
          m < f.length;
          m++
        ) {
          var v = f[m];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") &&
            (s.set(v.dataset.precedence, v), (n = v));
        }
        n && s.set(null, n);
      }
      ((f = e.instance),
        (v = f.getAttribute("data-precedence")),
        (m = s.get(v) || n),
        m === n && s.set(null, f),
        s.set(v, f),
        this.count++,
        (n = Ao.bind(this)),
        f.addEventListener("load", n),
        f.addEventListener("error", n),
        m
          ? m.parentNode.insertBefore(f, m.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(f, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var In = {
    $$typeof: A,
    Provider: null,
    Consumer: null,
    _currentValue: gt,
    _currentValue2: gt,
    _threadCount: 0,
  };
  function Mg(t, e, s, n, f, m, v, S, C) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Wo(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Wo(0)),
      (this.hiddenUpdates = Wo(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = f),
      (this.onCaughtError = m),
      (this.onRecoverableError = v),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = C),
      (this.incompleteTransitions = new Map()));
  }
  function U1(t, e, s, n, f, m, v, S, C, q, K, W) {
    return (
      (t = new Mg(t, e, s, v, C, q, K, W, S)),
      (e = 1),
      m === !0 && (e |= 24),
      (m = ia(3, null, null, e)),
      (t.current = m),
      (m.stateNode = t),
      (e = jc()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (m.memoizedState = { element: n, isDehydrated: s, cache: e }),
      qc(m),
      t
    );
  }
  function q1(t) {
    return t ? ((t = Oi), t) : Oi;
  }
  function X1(t, e, s, n, f, m) {
    ((f = q1(f)),
      n.context === null ? (n.context = f) : (n.pendingContext = f),
      (n = Ss(e)),
      (n.payload = { element: s }),
      (m = m === void 0 ? null : m),
      m !== null && (n.callback = m),
      (s = xs(t, n, e)),
      s !== null && ($e(s, t, e), Dn(s, t, e)));
  }
  function G1(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var s = t.retryLane;
      t.retryLane = s !== 0 && s < e ? s : e;
    }
  }
  function su(t, e) {
    (G1(t, e), (t = t.alternate) && G1(t, e));
  }
  function L1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ps(t, 67108864);
      (e !== null && $e(e, t, 67108864), su(t, 67108864));
    }
  }
  function Y1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ra();
      e = Io(e);
      var s = Ps(t, e);
      (s !== null && $e(s, t, e), su(t, e));
    }
  }
  var Co = !0;
  function kg(t, e, s, n) {
    var f = G.T;
    G.T = null;
    var m = at.p;
    try {
      ((at.p = 2), iu(t, e, s, n));
    } finally {
      ((at.p = m), (G.T = f));
    }
  }
  function wg(t, e, s, n) {
    var f = G.T;
    G.T = null;
    var m = at.p;
    try {
      ((at.p = 8), iu(t, e, s, n));
    } finally {
      ((at.p = m), (G.T = f));
    }
  }
  function iu(t, e, s, n) {
    if (Co) {
      var f = nu(n);
      if (f === null) (Vr(t, e, n, Do, s), Q1(t, n));
      else if (xg(f, t, e, s, n)) n.stopPropagation();
      else if ((Q1(t, n), e & 4 && -1 < Sg.indexOf(t))) {
        for (; f !== null;) {
          var m = ki(f);
          if (m !== null)
            switch (m.tag) {
              case 3:
                if (((m = m.stateNode), m.current.memoizedState.isDehydrated)) {
                  var v = Js(m.pendingLanes);
                  if (v !== 0) {
                    var S = m;
                    for (S.pendingLanes |= 2, S.entangledLanes |= 2; v;) {
                      var C = 1 << (31 - aa(v));
                      ((S.entanglements[1] |= C), (v &= ~C));
                    }
                    (Ya(m), (Gt & 6) === 0 && ((fo = ta() + 500), Kn(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((S = Ps(m, 2)), S !== null && $e(S, m, 2), mo(), su(m, 2));
            }
          if (((m = nu(n)), m === null && Vr(t, e, n, Do, s), m === f)) break;
          f = m;
        }
        f !== null && n.stopPropagation();
      } else Vr(t, e, n, null, s);
    }
  }
  function nu(t) {
    return ((t = oc(t)), lu(t));
  }
  var Do = null;
  function lu(t) {
    if (((Do = null), (t = Mi(t)), t !== null)) {
      var e = r(t);
      if (e === null) t = null;
      else {
        var s = e.tag;
        if (s === 13) {
          if (((t = u(e)), t !== null)) return t;
          t = null;
        } else if (s === 31) {
          if (((t = d(e)), t !== null)) return t;
          t = null;
        } else if (s === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((Do = t), null);
  }
  function V1(t) {
    switch (t) {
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
        switch (c2()) {
          case Wu:
            return 2;
          case Iu:
            return 8;
          case yl:
          case r2:
            return 32;
          case Pu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ou = !1,
    js = null,
    Bs = null,
    _s = null,
    Pn = new Map(),
    tl = new Map(),
    Us = [],
    Sg =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Q1(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        js = null;
        break;
      case "dragenter":
      case "dragleave":
        Bs = null;
        break;
      case "mouseover":
      case "mouseout":
        _s = null;
        break;
      case "pointerover":
      case "pointerout":
        Pn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        tl.delete(e.pointerId);
    }
  }
  function el(t, e, s, n, f, m) {
    return t === null || t.nativeEvent !== m
      ? ((t = {
          blockedOn: e,
          domEventName: s,
          eventSystemFlags: n,
          nativeEvent: m,
          targetContainers: [f],
        }),
        e !== null && ((e = ki(e)), e !== null && L1(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        f !== null && e.indexOf(f) === -1 && e.push(f),
        t);
  }
  function xg(t, e, s, n, f) {
    switch (e) {
      case "focusin":
        return ((js = el(js, t, e, s, n, f)), !0);
      case "dragenter":
        return ((Bs = el(Bs, t, e, s, n, f)), !0);
      case "mouseover":
        return ((_s = el(_s, t, e, s, n, f)), !0);
      case "pointerover":
        var m = f.pointerId;
        return (Pn.set(m, el(Pn.get(m) || null, t, e, s, n, f)), !0);
      case "gotpointercapture":
        return (
          (m = f.pointerId),
          tl.set(m, el(tl.get(m) || null, t, e, s, n, f)),
          !0
        );
    }
    return !1;
  }
  function K1(t) {
    var e = Mi(t.target);
    if (e !== null) {
      var s = r(e);
      if (s !== null) {
        if (((e = s.tag), e === 13)) {
          if (((e = u(s)), e !== null)) {
            ((t.blockedOn = e),
              lf(t.priority, function () {
                Y1(s);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = d(s)), e !== null)) {
            ((t.blockedOn = e),
              lf(t.priority, function () {
                Y1(s);
              }));
            return;
          }
        } else if (e === 3 && s.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function No(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var s = nu(t.nativeEvent);
      if (s === null) {
        s = t.nativeEvent;
        var n = new s.constructor(s.type, s);
        ((lc = n), s.target.dispatchEvent(n), (lc = null));
      } else return ((e = ki(s)), e !== null && L1(e), (t.blockedOn = s), !1);
      e.shift();
    }
    return !0;
  }
  function Z1(t, e, s) {
    No(t) && s.delete(e);
  }
  function Tg() {
    ((ou = !1),
      js !== null && No(js) && (js = null),
      Bs !== null && No(Bs) && (Bs = null),
      _s !== null && No(_s) && (_s = null),
      Pn.forEach(Z1),
      tl.forEach(Z1));
  }
  function Oo(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      ou ||
        ((ou = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, Tg)));
  }
  var zo = null;
  function J1(t) {
    zo !== t &&
      ((zo = t),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        zo === t && (zo = null);
        for (var e = 0; e < t.length; e += 3) {
          var s = t[e],
            n = t[e + 1],
            f = t[e + 2];
          if (typeof n != "function") {
            if (lu(n || s) === null) continue;
            break;
          }
          var m = ki(s);
          m !== null &&
            (t.splice(e, 3),
            (e -= 3),
            nr(m, { pending: !0, data: f, method: s.method, action: n }, n, f));
        }
      }));
  }
  function an(t) {
    function e(C) {
      return Oo(C, t);
    }
    (js !== null && Oo(js, t),
      Bs !== null && Oo(Bs, t),
      _s !== null && Oo(_s, t),
      Pn.forEach(e),
      tl.forEach(e));
    for (var s = 0; s < Us.length; s++) {
      var n = Us[s];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Us.length && ((s = Us[0]), s.blockedOn === null);)
      (K1(s), s.blockedOn === null && Us.shift());
    if (((s = (t.ownerDocument || t).$$reactFormReplay), s != null))
      for (n = 0; n < s.length; n += 3) {
        var f = s[n],
          m = s[n + 1],
          v = f[Ye] || null;
        if (typeof m == "function") v || J1(s);
        else if (v) {
          var S = null;
          if (m && m.hasAttribute("formAction")) {
            if (((f = m), (v = m[Ye] || null))) S = v.formAction;
            else if (lu(f) !== null) continue;
          } else S = v.action;
          (typeof S == "function" ? (s[n + 1] = S) : (s.splice(n, 3), (n -= 3)),
            J1(s));
        }
      }
  }
  function $1() {
    function t(m) {
      m.canIntercept &&
        m.info === "react-transition" &&
        m.intercept({
          handler: function () {
            return new Promise(function (v) {
              return (f = v);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (f !== null && (f(), (f = null)), n || setTimeout(s, 20));
    }
    function s() {
      if (!n && !navigation.transition) {
        var m = navigation.currentEntry;
        m &&
          m.url != null &&
          navigation.navigate(m.url, {
            state: m.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        f = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(s, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            f !== null && (f(), (f = null)));
        }
      );
    }
  }
  function cu(t) {
    this._internalRoot = t;
  }
  ((Ho.prototype.render = cu.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(l(409));
      var s = e.current,
        n = ra();
      X1(s, n, t, e, null, null);
    }),
    (Ho.prototype.unmount = cu.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (X1(t.current, 2, null, t, null, null), mo(), (e[vi] = null));
        }
      }));
  function Ho(t) {
    this._internalRoot = t;
  }
  Ho.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = nf();
      t = { blockedOn: null, target: t, priority: e };
      for (var s = 0; s < Us.length && e !== 0 && e < Us[s].priority; s++);
      (Us.splice(s, 0, t), s === 0 && K1(t));
    }
  };
  var F1 = a.version;
  if (F1 !== "19.2.6") throw Error(l(527, F1, "19.2.6"));
  at.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(l(188))
        : ((t = Object.keys(t).join(",")), Error(l(268, t)));
    return (
      (t = g(e)),
      (t = t !== null ? y(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Ag = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: G,
    reconcilerVersion: "19.2.6",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var jo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!jo.isDisabled && jo.supportsFiber)
      try {
        ((un = jo.inject(Ag)), (ea = jo));
      } catch {}
  }
  return (
    (sl.createRoot = function (t, e) {
      if (!o(t)) throw Error(l(299));
      var s = !1,
        n = "",
        f = s0,
        m = i0,
        v = n0;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (s = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (f = e.onUncaughtError),
          e.onCaughtError !== void 0 && (m = e.onCaughtError),
          e.onRecoverableError !== void 0 && (v = e.onRecoverableError)),
        (e = U1(t, 1, !1, null, null, s, n, null, f, m, v, $1)),
        (t[vi] = e.current),
        Yr(t),
        new cu(e)
      );
    }),
    (sl.hydrateRoot = function (t, e, s) {
      if (!o(t)) throw Error(l(299));
      var n = !1,
        f = "",
        m = s0,
        v = i0,
        S = n0,
        C = null;
      return (
        s != null &&
          (s.unstable_strictMode === !0 && (n = !0),
          s.identifierPrefix !== void 0 && (f = s.identifierPrefix),
          s.onUncaughtError !== void 0 && (m = s.onUncaughtError),
          s.onCaughtError !== void 0 && (v = s.onCaughtError),
          s.onRecoverableError !== void 0 && (S = s.onRecoverableError),
          s.formState !== void 0 && (C = s.formState)),
        (e = U1(t, 1, !0, e, s ?? null, n, f, C, m, v, S, $1)),
        (e.context = q1(null)),
        (s = e.current),
        (n = ra()),
        (n = Io(n)),
        (f = Ss(n)),
        (f.callback = null),
        xs(s, f, n),
        (s = n),
        (e.current.lanes = s),
        hn(e, s),
        Ya(e),
        (t[vi] = e.current),
        Yr(t),
        new Ho(e)
      );
    }),
    (sl.version = "19.2.6"),
    sl
  );
}
var ld;
function Bg() {
  if (ld) return fu.exports;
  ld = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (a) {
        console.error(a);
      }
  }
  return (c(), (fu.exports = jg()), fu.exports);
}
var _g = Bg();
const Q = (c, a, i) => (c < a ? a : c > i ? i : c),
  gu = (c, a, i) => c + (a - c) * i,
  se = (c, a) => ((c % a) + a) % a;
function Ja(c) {
  let a = c >>> 0;
  const i = () => {
    a = (a + 1831565813) >>> 0;
    let l = a;
    return (
      (l = Math.imul(l ^ (l >>> 15), l | 1)),
      (l ^= l + Math.imul(l ^ (l >>> 7), l | 61)),
      ((l ^ (l >>> 14)) >>> 0) / 4294967296
    );
  };
  return {
    next: i,
    range: (l, o) => l + i() * (o - l),
    int: (l, o) => Math.floor(l + i() * (o - l + 1)),
    pick: (l) => l[Math.floor(i() * l.length)],
    chance: (l) => i() < l,
  };
}
function J(c, a, i = 0) {
  let l =
    (Math.imul(c | 0, 374761393) +
      Math.imul(a | 0, 668265263) +
      Math.imul(i, 1442695041)) |
    0;
  return (
    (l = Math.imul(l ^ (l >>> 13), 1274126177)),
    ((l ^ (l >>> 16)) >>> 0) / 4294967296
  );
}
function ae(c, a, i = 0, l = 0) {
  const o = Math.floor(c),
    r = Math.floor(a),
    u = c - o,
    d = a - r,
    h = l ? se(o, l) : o,
    g = l ? se(o + 1, l) : o + 1,
    y = u * u * (3 - 2 * u),
    b = d * d * (3 - 2 * d);
  return gu(
    gu(J(h, r, i), J(g, r, i), y),
    gu(J(h, r + 1, i), J(g, r + 1, i), y),
    b,
  );
}
const Ug = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
  Le = (c, a) => (Ug[((a & 3) << 2) | (c & 3)] + 0.5) / 16,
  Kt = (c, a) => c + Math.random() * (a - c);
function Vu(c, a, i, l, o, r = []) {
  const u = c.createStereoPanner();
  ((u.pan.value = Math.max(-1, Math.min(1, o))),
    i.connect(u).connect(l),
    (a.onended = () => {
      (u.disconnect(), a.disconnect(), r.forEach((d) => d.disconnect()));
    }));
}
function pu(c, a, i) {
  const l = Math.floor(c.sampleRate * i),
    o = Math.floor(c.sampleRate * 0.5),
    r = new Float32Array(l + o);
  let u = 0,
    d = 0,
    h = 0,
    g = 0;
  for (let p = 0; p < r.length; p++) {
    const M = Math.random() * 2 - 1;
    a === "white"
      ? (r[p] = M * 0.5)
      : a === "pink"
        ? ((u = 0.99765 * u + M * 0.099046),
          (d = 0.963 * d + M * 0.2965164),
          (h = 0.57 * h + M * 1.0526913),
          (r[p] = (u + d + h + M * 0.1848) * 0.16))
        : ((g = (g + 0.02 * M) / 1.02), (r[p] = g * 3));
  }
  const y = c.createBuffer(1, l, c.sampleRate),
    b = y.getChannelData(0);
  b.set(r.subarray(0, l));
  for (let p = 0; p < o; p++) {
    const M = p / o;
    b[p] = r[p] * Math.sqrt(M) + r[l + p] * Math.sqrt(1 - M);
  }
  return y;
}
function qg(c) {
  const a = Math.floor(c.sampleRate * 2.2),
    i = c.createBuffer(2, a, c.sampleRate);
  for (let l = 0; l < 2; l++) {
    const o = i.getChannelData(l);
    let r = 0;
    for (let u = 0; u < a; u++) {
      const d = u / a;
      ((r += (Math.random() * 2 - 1 - r) * (0.5 - d * 0.4)),
        (o[u] = r * Math.pow(1 - d, 3.2) * 0.5));
    }
  }
  return i;
}
function Ge(c, a, i, l, o, r, u, d = "sine") {
  const h = c.createOscillator(),
    g = c.createGain();
  ((h.type = d), h.frequency.setValueAtTime(u[0][1], i));
  for (const [y, b] of u) h.frequency.linearRampToValueAtTime(b, i + y * l);
  (g.gain.setValueAtTime(0, i),
    g.gain.linearRampToValueAtTime(o, i + Math.min(0.02, l * 0.25)),
    g.gain.linearRampToValueAtTime(o * 0.7, i + l * 0.6),
    g.gain.linearRampToValueAtTime(0, i + l),
    h.connect(g),
    Vu(c, h, g, a, r, [g]),
    h.start(i),
    h.stop(i + l + 0.02));
}
function Xg(c, a) {
  const i = Kt(-0.9, 0.9),
    l = Kt(0.03, 0.085);
  let o = c.currentTime + 0.02;
  const r = Math.floor(Math.random() * 5);
  if (r === 0) {
    const u = Kt(3e3, 3900),
      d = Math.floor(Kt(5, 10));
    for (let h = 0; h < d; h++) {
      const g = u * Kt(0.82, 1.2),
        y = Kt(0.05, 0.11);
      (Ge(c, a, o, y, l, i, [
        [0, g * 1.15],
        [0.5, g * 0.92],
        [1, g],
      ]),
        (o += y + Kt(0.015, 0.05)));
    }
  } else if (r === 1) {
    const u = Kt(3100, 3700);
    for (const [d, h] of [
      [1, 0.34],
      [0.86, 0.36],
      [0.86, 0.3],
    ].slice(0, Math.random() < 0.5 ? 2 : 3))
      (Ge(c, a, o, h, l * 0.8, i, [
        [0, u * d * 1.01],
        [1, u * d * 0.99],
      ]),
        (o += h + 0.07));
  } else if (r === 2) {
    const u = Kt(3600, 4600),
      d = Math.floor(Kt(2, 5));
    for (let h = 0; h < d; h++)
      (Ge(c, a, o, 0.075, l, i, [
        [0, u * 0.8],
        [0.35, u * 1.18],
        [1, u * 0.75],
      ]),
        (o += Kt(0.16, 0.34)));
  } else if (r === 3) {
    const u = Kt(2700, 3400),
      d = Math.floor(Kt(9, 16));
    for (let h = 0; h < d; h++)
      (Ge(c, a, o, 0.04, l * (0.5 + h / d / 2), i, [
        [0, u + h * 22],
        [1, u * 0.88 + h * 22],
      ]),
        (o += 0.062));
  } else {
    let u = Kt(1700, 2200);
    const d = Math.floor(Kt(3, 6));
    for (let h = 0; h < d; h++) {
      const g =
          u * [0.84, 1.12, 1.26, 0.94, 0.75][Math.floor(Math.random() * 5)],
        y = Kt(0.11, 0.26);
      (Ge(c, a, o, y, l * 0.95, i, [
        [0, u],
        [0.4, g],
        [1, g * 0.98],
      ]),
        (u = Math.min(2900, Math.max(1500, g))),
        (o += y + Kt(0.02, 0.08)));
    }
  }
}
function Gg(c, a) {
  const i = Kt(-0.8, 0.8),
    l = Kt(400, 470);
  let o = c.currentTime + 0.02;
  for (const [r, u, d] of [
    [0.24, 0.1, 1],
    [0.5, 0.14, 1.09],
    [0.34, 0.12, 1],
    [0.24, 0.1, 0.97],
    [0.28, 0, 0.95],
  ])
    (Ge(c, a, o, r, 0.085, i, [
      [0, l * d * 0.95],
      [0.3, l * d],
      [1, l * d * 0.96],
    ]),
      (o += r + u));
}
function Lg(c, a) {
  const i = Kt(-0.9, 0.9),
    l = Kt(330, 385),
    o = Kt(0.1, 0.16);
  let r = c.currentTime + 0.02;
  const u =
    Math.random() < 0.5
      ? [
          [0.42, 0.5],
          [0.16, 0.09],
          [0.16, 0.09],
          [0.72, 0],
        ]
      : [
          [0.3, 0.24],
          [0.3, 0.42],
          [0.75, 0],
        ];
  for (const [d, h] of u)
    (Ge(c, a, r, d, o, i, [
      [0, l * 0.93],
      [0.25, l],
      [0.7, l * 0.985],
      [1, l * 0.9],
    ]),
      (r += d + h));
}
function Yg(c, a, i, l, o) {
  const r = c.createOscillator(),
    u = c.createGain();
  r.frequency.value = i * Kt(0.995, 1.005);
  const d = c.currentTime + Kt(0, 0.03),
    h = Math.random() < 0.7 ? 3 : 4;
  u.gain.setValueAtTime(0, d);
  for (let g = 0; g < h; g++) {
    const y = d + g * 0.043;
    (u.gain.setValueAtTime(0, y),
      u.gain.linearRampToValueAtTime(o * (0.7 + g * 0.12), y + 0.011),
      u.gain.linearRampToValueAtTime(0, y + 0.031));
  }
  (r.connect(u),
    Vu(c, r, u, a, l, [u]),
    r.start(d),
    r.stop(d + h * 0.043 + 0.02));
}
function pi(c, a, i, l) {
  const o = c.createBufferSource(),
    r = c.createBiquadFilter(),
    u = c.createGain();
  ((o.buffer = i),
    (r.type = l.type),
    (r.frequency.value = l.freq),
    (r.Q.value = l.q));
  const d = c.currentTime + 0.005 + (l.delay ?? 0);
  (u.gain.setValueAtTime(0, d),
    u.gain.linearRampToValueAtTime(l.level, d + l.attack),
    u.gain.exponentialRampToValueAtTime(1e-4, d + l.length),
    o.connect(r).connect(u),
    Vu(c, o, u, a, l.pan, [r, u]),
    o.start(d, Math.random() * (i.duration - l.length - 0.1)),
    o.stop(d + l.length + 0.02));
}
function Vg(c, a, i, l, o) {
  const r = Kt(0.8, 1.15) * (l ? 1.5 : 1);
  (pi(c, a, i, {
    length: l ? 0.1 : 0.13,
    attack: 0.006,
    level: 0.34 * r,
    freq: Kt(150, 210),
    q: 0.8,
    type: "lowpass",
    pan: o,
  }),
    pi(c, a, i, {
      delay: 0.012,
      length: Kt(0.09, 0.15),
      attack: 0.018,
      level: 0.05 * r,
      freq: Kt(2100, 3300),
      q: 0.7,
      type: "bandpass",
      pan: o,
    }),
    Math.random() < 0.5 &&
      pi(c, a, i, {
        delay: 0.03,
        length: 0.05,
        attack: 0.003,
        level: 0.022 * r,
        freq: Kt(5200, 6800),
        q: 9,
        type: "bandpass",
        pan: o,
      }));
}
const Hu = [
    "wind",
    "leaves",
    "water",
    "birds",
    "forest",
    "crickets",
    "insects",
    "owl",
    "torch",
  ],
  Xs = [
    [3.8, 0.45, 0.2, 0.55, 0, 0.35, 0.85, 0.7, 0.8, 1],
    [5, 0.4, 0.25, 0.6, 0.3, 0.45, 0.4, 0.35, 0.15, 0.8],
    [6, 0.45, 0.4, 0.65, 0.75, 0.4, 0.08, 0.1, 0, 0.45],
    [7.5, 0.6, 0.65, 0.7, 1, 0.2, 0, 0, 0, 0.2],
    [12, 0.75, 0.8, 0.7, 0.85, 0.15, 0, 0, 0, 0.15],
    [16, 0.7, 0.75, 0.7, 0.7, 0.3, 0, 0.05, 0, 0.2],
    [18, 0.45, 0.45, 0.65, 0.3, 0.85, 0.12, 0.2, 0, 0.55],
    [19.4, 0.4, 0.3, 0.6, 0.05, 0.75, 0.6, 0.5, 0.2, 0.9],
    [20.8, 0.45, 0.2, 0.55, 0, 0.35, 1, 0.75, 1, 1],
  ];
function Qg(c, a = {}) {
  let i = Xs.length - 1;
  for (let d = 0; d < Xs.length; d++) c >= Xs[d][0] && (i = d);
  c < Xs[0][0] && (i = Xs.length - 1);
  const l = Xs[i],
    o = Xs[(i + 1) % Xs.length],
    r = (o[0] - l[0] + 24) % 24,
    u = Q(((c - l[0] + 24) % 24) / r, 0, 1);
  return (
    Hu.forEach((d, h) => (a[d] = l[h + 1] + (o[h + 1] - l[h + 1]) * u)),
    a
  );
}
const Lt = (c, a) => c + Math.random() * (a - c);
class Kg {
  constructor(a, i) {
    ((this.ctx = a), (this.white = pu(a, "white", 5)));
    const l = pu(a, "pink", 11),
      o = pu(a, "brown", 13);
    for (const d of Hu) {
      const h = a.createGain();
      ((h.gain.value = 0), h.connect(i), (this.bus[d] = h));
    }
    const r = a.createConvolver();
    r.buffer = qg(a);
    const u = a.createGain();
    ((u.gain.value = 0.9),
      r.connect(u).connect(i),
      (this.distant = r),
      this.bus.birds.connect(this.send(0.35)),
      this.bus.owl.connect(this.send(1.1)),
      this.bus.forest.connect(this.send(0.7)),
      this.bed(l, "wind", "lowpass", 0.6, [0.12, 0.42], [260, 760], [3, 7]),
      this.bed(o, "wind", "lowpass", 0.5, [0.15, 0.4], [120, 260], [4, 9]),
      this.bed(
        this.white,
        "leaves",
        "bandpass",
        0.5,
        [0.008, 0.05],
        [2600, 4800],
        [1.4, 4],
      ),
      this.bed(
        l,
        "water",
        "bandpass",
        1.1,
        [0.05, 0.13],
        [420, 900],
        [0.8, 2.4],
      ),
      this.bed(o, "forest", "bandpass", 0.7, [0.15, 0.35], [240, 420], [4, 8]),
      this.bed(
        this.white,
        "insects",
        "bandpass",
        16,
        [0.012, 0.045],
        [5200, 6100],
        [2, 5],
      ),
      this.bed(
        this.white,
        "torch",
        "bandpass",
        0.8,
        [0.006, 0.018],
        [500, 1100],
        [0.3, 0.9],
      ));
  }
  ctx;
  white;
  bus = {};
  mix = {};
  nextFade = 0;
  distant;
  beds = [];
  timers = { bird: 1.2, dove: 6, owl: 5, rustle: 2, lap: 1, pop: 0.2 };
  crickets = Array.from({ length: 5 }, (a, i) => ({
    pitch: 3900 + i * 210 + Lt(-60, 60),
    pan: -0.85 + i * 0.42,
    level: Lt(0.02, 0.045),
    period: Lt(0.55, 1.05),
    next: Lt(0, 1),
    rest: 0,
  }));
  send(a) {
    const i = this.ctx.createGain();
    return ((i.gain.value = a), i.connect(this.distant), i);
  }
  bed(a, i, l, o, r, u, d) {
    const h = this.ctx.createBufferSource();
    ((h.buffer = a), (h.loop = !0));
    const g = this.ctx.createBiquadFilter();
    ((g.type = l), (g.Q.value = o), (g.frequency.value = (u[0] + u[1]) / 2));
    const y = this.ctx.createGain();
    ((y.gain.value = r[0]),
      h.connect(g).connect(y).connect(this.bus[i]),
      h.start(0, Math.random() * a.duration),
      this.beds.push({
        gain: y.gain,
        freq: g.frequency,
        level: r,
        range: u,
        every: d,
        next: 0,
      }));
  }
  update(a, i, l, o = !1, r = 1) {
    const { ctx: u, bus: d } = this,
      h = u.currentTime,
      g = Qg(i, this.mix);
    if (
      ((g.torch *= l),
      (g.birds *= r),
      (g.crickets *= r),
      (g.insects *= r),
      (g.owl *= r),
      o || h >= this.nextFade)
    ) {
      this.nextFade = h + 0.1;
      for (const b of Hu)
        o ? (d[b].gain.value = g[b]) : d[b].gain.setTargetAtTime(g[b], h, 0.58);
    }
    for (const b of this.beds)
      ((b.next -= a),
        !(b.next > 0) &&
          ((b.next = Lt(b.every[0], b.every[1])),
          b.gain.setTargetAtTime(Lt(b.level[0], b.level[1]), h, b.next * 0.45),
          b.freq.setTargetAtTime(Lt(b.range[0], b.range[1]), h, b.next * 0.5)));
    const y = this.timers;
    if (
      ((y.bird -= a) <= 0 &&
        ((y.bird = Lt(0.9, 4.2) / Math.max(0.12, g.birds)),
        g.birds > 0.03 && Xg(u, d.birds)),
      (y.dove -= a) <= 0 &&
        ((y.dove = Lt(11, 26)),
        g.forest > 0.4 && g.crickets < 0.7 && Gg(u, d.forest)),
      (y.owl -= a) <= 0 && ((y.owl = Lt(16, 38)), g.owl > 0.25 && Lg(u, d.owl)),
      (y.rustle -= a) <= 0 &&
        ((y.rustle = Lt(2.5, 8)),
        pi(u, d.leaves, this.white, {
          length: Lt(0.6, 1.6),
          attack: Lt(0.2, 0.5),
          level: Lt(0.02, 0.06),
          freq: Lt(2800, 5200),
          q: 0.6,
          type: "bandpass",
          pan: Lt(-0.8, 0.8),
        })),
      (y.lap -= a) <= 0 &&
        ((y.lap = Lt(0.7, 2.8)),
        pi(u, d.water, this.white, {
          length: Lt(0.25, 0.7),
          attack: Lt(0.06, 0.2),
          level: Lt(0.02, 0.06),
          freq: Lt(500, 1300),
          q: 2.2,
          type: "bandpass",
          pan: Lt(-0.7, 0.7),
        })),
      g.torch > 0.05 &&
        (y.pop -= a) <= 0 &&
        ((y.pop = Math.random() < 0.3 ? Lt(0.02, 0.07) : Lt(0.12, 0.8)),
        pi(u, d.torch, this.white, {
          length: Lt(0.012, 0.04),
          attack: 0.002,
          level: Lt(0.03, 0.14),
          freq: Lt(1200, 4200),
          q: 1.5,
          type: "bandpass",
          pan: Lt(-0.25, 0.25),
        })),
      g.crickets > 0.03)
    )
      for (const b of this.crickets)
        (b.next -= a) > 0 ||
          ((b.next = b.period * Lt(0.94, 1.06)),
          b.rest > 0
            ? b.rest--
            : (Yg(u, d.crickets, b.pitch, b.pan, b.level),
              Math.random() < 0.07 && (b.rest = Math.floor(Lt(3, 12)))));
  }
}
const Zg = {
  coin: 0.13,
  upgrade: 0.8,
  guard: 0.32,
  sword: 0.26,
  charge: 0.75,
  wave: 0.75,
  hit: 0.12,
  break: 0.2,
  perfect: 0.6,
  guardBreak: 1,
  milestone: 1.5,
  chop: 0.45,
  mine: 0.48,
  build: 0.38,
  farm: 0.85,
  bow: 0.22,
  guardHit: 0.2,
  enemyAttack: 0.24,
  wallHit: 0.26,
  wallBreak: 0.65,
  enemyDie: 0.22,
  knightHit: 0.32,
  raidWarn: 3,
  dawnReward: 2,
  demonEmerge: 0.5,
  demonStep: 0.34,
  growl: 1.6,
  smash: 0.7,
  commanderRoar: 2.2,
  wallBreach: 1.2,
  moraleBreak: 2,
  warlockPulse: 2.4,
  bossRoar: 2.6,
  castleHit: 0.5,
  bossPhase: 1.6,
  rumble: 2.6,
  crack: 1.4,
  riftOpen: 2.2,
  fireErupt: 1.5,
  riftClose: 2.4,
};
class Jg {
  constructor(a, i, l) {
    ((this.ctx = a), (this.out = i), (this.noise = l));
  }
  ctx;
  out;
  noise;
  next = {};
  play(a) {
    const { ctx: i, out: l } = this,
      o = i.currentTime + 0.008;
    if (o < (this.next[a] ?? 0)) return;
    this.next[a] = o + Zg[a];
    const r = 0.97 + Math.random() * 0.06,
      u = (h, g, y, b, p = g) => {
        Ge(i, l, o + h, y, b, 0, [
          [0, g],
          [1, p],
        ]);
      },
      d = (h, g, y, b, p = 0.005) => {
        pi(i, l, this.noise, {
          delay: h,
          length: y,
          attack: p,
          level: b,
          freq: g * r,
          q: 0.75,
          type: "bandpass",
          pan: 0,
        });
      };
    switch (a) {
      case "coin":
        (u(0, 1318, 0.082, 0.075),
          u(0.056, 1976, 0.19, 0.053),
          u(0.058, 3952, 0.1, 0.009));
        break;
      case "guard":
        (d(0, 890, 0.12, 0.34),
          u(0, 361 * r, 0.13, 0.063, 330),
          u(0, 1840 * r, 0.22, 0.025));
        break;
      case "sword":
        (d(0, 3700, 0.22, 0.13, 0.024),
          d(0.025, 880, 0.21, 0.26, 0.037),
          u(0.02, 510 * r, 0.11, 0.042, 190));
        break;
      case "charge":
        (u(0, 220, 0.44, 0.065, 660),
          u(0.11, 660, 0.34, 0.04, 1320),
          d(0.01, 2800, 0.45, 0.07, 0.38));
        break;
      case "wave":
        (d(0, 900, 0.47, 0.29, 0.042),
          u(0, 230, 0.32, 0.16, 66),
          u(0.07, 988, 0.38, 0.035),
          u(0.41, 147, 0.22, 0.08, 58),
          d(0.41, 650, 0.25, 0.13));
        break;
      case "break":
        (d(0.02, 2100, 0.16, 0.24),
          d(0.07, 1470, 0.19, 0.16),
          d(0.12, 780, 0.15, 0.13),
          u(0, 165, 0.1, 0.085, 85));
        break;
      case "hit":
        (d(0.02, 450, 0.12, 0.29), u(0.01, 180 * r, 0.12, 0.11, 87));
        break;
      case "upgrade":
        for (const [h, g] of [392, 494, 587, 784, 988, 1175].entries())
          (u(h * 0.189, g, 0.42, 0.07),
            u(h * 0.189, g * 2, 0.25, 0.024),
            h < 4 && d(h * 0.189, 560, 0.14, 0.13));
        break;
      case "chop":
        (d(0, 620, 0.09, 0.14, 0.004), u(0, 155 * r, 0.09, 0.055, 92));
        break;
      case "mine":
        (u(0, 2180 * r, 0.14, 0.032, 1980), d(0.01, 1450, 0.09, 0.11, 0.004));
        break;
      case "build":
        (d(0, 740, 0.08, 0.13, 0.004), u(0.01, 290 * r, 0.08, 0.048, 210));
        break;
      case "farm":
        d(0, 2400, 0.16, 0.045, 0.03);
        break;
      case "bow":
        (u(0, 240 * r, 0.09, 0.045, 420), d(0.015, 2900, 0.14, 0.085, 0.015));
        break;
      case "guardHit":
        (d(0, 1300, 0.13, 0.22, 0.004), u(0, 920 * r, 0.18, 0.05, 640));
        break;
      case "enemyAttack":
        (d(0, 420, 0.15, 0.16, 0.018), u(0, 140 * r, 0.14, 0.06, 78));
        break;
      case "wallHit":
        (d(0, 280, 0.18, 0.25, 0.006), u(0, 118 * r, 0.16, 0.095, 62));
        break;
      case "wallBreak":
        (d(0, 320, 0.35, 0.3, 0.01),
          d(0.09, 920, 0.26, 0.18, 0.01),
          u(0, 96, 0.34, 0.11, 44));
        break;
      case "enemyDie":
        (d(0, 520, 0.22, 0.14, 0.015), u(0, 210 * r, 0.24, 0.075, 64));
        break;
      case "knightHit":
        (d(0, 620, 0.16, 0.25, 0.005), u(0, 260 * r, 0.16, 0.085, 110));
        break;
      case "raidWarn":
        (Ge(
          i,
          l,
          o,
          1.35,
          0.09,
          0,
          [
            [0, 146],
            [0.15, 148],
            [1, 144],
          ],
          "triangle",
        ),
          Ge(
            i,
            l,
            o + 0.06,
            1.3,
            0.055,
            0,
            [
              [0, 220],
              [1, 216],
            ],
            "sawtooth",
          ));
        break;
      case "dawnReward":
        for (const [h, g] of [523, 659, 784, 1046].entries())
          u(h * 0.14, g, 0.45, 0.065);
        break;
      case "demonEmerge":
        (d(0, 320, 0.4, 0.3, 0.05),
          d(0.05, 1500, 0.3, 0.14, 0.03),
          u(0, 120 * r, 0.42, 0.13, 58),
          u(0.16, 260 * r, 0.3, 0.06, 96));
        break;
      case "demonStep":
        (d(0, 190, 0.14, 0.22, 0.006), u(0, 72 * r, 0.16, 0.1, 44));
        break;
      case "growl":
        (Ge(
          i,
          l,
          o,
          0.85,
          0.055,
          0,
          [
            [0, 96],
            [0.35, 128],
            [1, 74],
          ],
          "sawtooth",
        ),
          d(0.02, 420, 0.6, 0.055, 0.24));
        break;
      case "smash":
        (d(0, 150, 0.4, 0.36, 0.008),
          d(0.04, 620, 0.28, 0.2, 0.01),
          u(0, 58, 0.4, 0.16, 34),
          d(0.12, 1400, 0.22, 0.12));
        break;
      case "rumble":
        (d(0, 78, 1.5, 0.3, 0.42),
          d(0.1, 132, 1.3, 0.16, 0.5),
          u(0, 44, 1.4, 0.1, 38));
        break;
      case "crack":
        (d(0, 900, 0.2, 0.22, 0.006),
          d(0.05, 2400, 0.16, 0.13, 0.004),
          u(0.02, 165 * r, 0.18, 0.1, 88));
        break;
      case "riftOpen":
        (d(0, 260, 0.7, 0.32, 0.1),
          u(0, 96, 0.62, 0.14, 150),
          u(0.2, 320, 0.5, 0.07, 620),
          d(0.3, 1800, 0.4, 0.1, 0.16));
        break;
      case "fireErupt":
        (d(0, 1100, 0.42, 0.2, 0.05),
          d(0.04, 520, 0.34, 0.16, 0.03),
          u(0.02, 210 * r, 0.3, 0.075, 120));
        break;
      case "riftClose":
        (d(0, 420, 0.9, 0.2, 0.3),
          u(0, 150, 0.8, 0.1, 52),
          d(0.3, 820, 0.3, 0.08, 0.12));
        break;
      case "commanderRoar":
        (Ge(
          i,
          l,
          o,
          1.15,
          0.11,
          0,
          [
            [0, 82],
            [0.3, 118],
            [0.75, 60],
            [1, 44],
          ],
          "sawtooth",
        ),
          Ge(
            i,
            l,
            o + 0.05,
            0.9,
            0.06,
            0,
            [
              [0, 164],
              [0.4, 210],
              [1, 96],
            ],
            "square",
          ),
          d(0, 300, 0.9, 0.16, 0.18),
          d(0.12, 1100, 0.4, 0.1, 0.03),
          u(0.05, 56, 1, 0.12, 40));
        break;
      case "wallBreach":
        (d(0, 340, 0.4, 0.32, 0.01),
          d(0.07, 1050, 0.3, 0.2, 0.01),
          u(0, 88, 0.42, 0.13, 40),
          d(0.2, 640, 0.5, 0.14, 0.03),
          d(0.34, 420, 0.4, 0.1, 0.05));
        break;
      case "perfect":
        (u(0, 1244, 0.16, 0.085),
          u(0.02, 1864, 0.28, 0.05),
          d(0, 900, 0.1, 0.14, 0.004));
        break;
      case "guardBreak":
        (d(0, 300, 0.24, 0.26, 0.01), u(0, 140, 0.3, 0.1, 70));
        break;
      case "milestone":
        (u(0, 659, 0.3, 0.06), u(0.1, 988, 0.4, 0.05));
        break;
      case "moraleBreak":
        (Ge(
          i,
          l,
          o,
          0.9,
          0.07,
          0,
          [
            [0, 220],
            [0.45, 120],
            [1, 62],
          ],
          "sawtooth",
        ),
          Ge(
            i,
            l,
            o + 0.12,
            0.7,
            0.04,
            0,
            [
              [0, 300],
              [1, 90],
            ],
            "triangle",
          ),
          d(0.05, 520, 0.5, 0.07, 0.2));
        break;
    }
  }
}
class $g {
  volume = 0.6;
  muted = !1;
  ctx = null;
  master = null;
  ambience = null;
  steps = null;
  effects = null;
  onVisibility = () => {
    document.hidden ? this.ctx?.suspend() : this.ctx?.resume();
  };
  get active() {
    return this.ctx?.state === "running";
  }
  get output() {
    return this.ctx && this.master
      ? { ctx: this.ctx, node: this.master }
      : null;
  }
  unlock() {
    if (this.ctx) {
      this.ctx.state === "suspended" && !document.hidden && this.ctx.resume();
      return;
    }
    if (!(typeof AudioContext > "u"))
      try {
        const a = new AudioContext(),
          i = a.createDynamicsCompressor();
        ((i.threshold.value = -14),
          (i.ratio.value = 6),
          (this.master = a.createGain()),
          (this.master.gain.value = 0),
          i.connect(this.master).connect(a.destination),
          (this.steps = a.createGain()),
          (this.steps.gain.value = 0.5),
          this.steps.connect(i),
          (this.ambience = new Kg(a, i)),
          (this.effects = new Jg(a, i, this.ambience.white)),
          (this.ctx = a),
          a.resume(),
          this.applyVolume(1.2),
          document.addEventListener("visibilitychange", this.onVisibility));
      } catch {
        this.ctx = null;
      }
  }
  setVolume(a) {
    ((this.volume = Q(a, 0, 1)), this.applyVolume(0.05));
  }
  setMuted(a) {
    ((this.muted = a), this.applyVolume(0.08));
  }
  update(a) {
    this.active &&
      this.ambience.update(
        a.dt,
        a.hour,
        a.torchPresence,
        !1,
        a.wildlifeScale ?? 1,
      );
  }
  play(a) {
    !this.muted && this.volume > 0 && this.effects?.play(a);
  }
  footstep(a, i) {
    !this.active ||
      this.muted ||
      Math.abs(i) > 2 ||
      ((this.steps.gain.value = 0.5 * Q(2 - Math.abs(i), 0, 1)),
      Vg(this.ctx, this.steps, this.ambience.white, a, i * 0.6));
  }
  destroy() {
    (document.removeEventListener("visibilitychange", this.onVisibility),
      this.ctx?.close(),
      (this.ctx = null),
      (this.effects = this.ambience = this.master = this.steps = null));
  }
  applyVolume(a) {
    if (!this.ctx || !this.master) return;
    const i = this.muted ? 0 : this.volume * this.volume * 1.6;
    this.master.gain.setTargetAtTime(i, this.ctx.currentTime, a);
  }
}
class Fg {
  scatterTimer = 0;
  get birdScatterBoost() {
    return this.scatterTimer > 0 ? 1 + this.scatterTimer * 1.4 : 1;
  }
  triggerCombatDisturbance() {
    this.scatterTimer = Math.min(2.5, this.scatterTimer + 1.2);
  }
  update(a) {
    this.scatterTimer = Math.max(0, this.scatterTimer - a);
  }
  wildlifeScale(a) {
    return a ? 0.35 : 1;
  }
}
const I = {
    minX: MIN_X,
    width: MAX_X,
    castleX: 1600,
    castleClearance: 170,
    bankDepth: 22,
    seed: 1187,
  },
  il = { targetHeight: 330, targetWidth: 360, zoomInSteps: 3, keySpeed: 190 },
  He = {
    mountainFar: 0.05,
    mountainMid: 0.1,
    mountainNear: 0.18,
    forestFar: 0.3,
    forestMid: 0.46,
    forestNear: 0.68,
    brush: 0.86,
    foreground: 1.28,
  },
  ke = {
    farm: {
      kind: "farm",
      label: "Farm",
      width: 64,
      height: 34,
      role: "farmer",
      levels: [
        {
          name: "Wheat Patch",
          cost: { coins: 15, wood: 10 },
          maxHp: 90,
          buildSeconds: 6,
          slots: 1,
          summary: "+5 Food, +2 Pop",
        },
        {
          name: "Homestead Farm",
          cost: { coins: 30, wood: 18, stone: 6 },
          maxHp: 140,
          buildSeconds: 8,
          slots: 2,
          summary: "+8 Food, +4 Pop",
        },
        {
          name: "Royal Granary Farm",
          cost: { coins: 55, wood: 26, stone: 14 },
          maxHp: 200,
          buildSeconds: 10,
          slots: 2,
          summary: "+12 Food, +6 Pop",
        },
      ],
    },
    lumber: {
      kind: "lumber",
      label: "Lumber Camp",
      width: 58,
      height: 46,
      role: "lumberjack",
      levels: [
        {
          name: "Woodcutter Shed",
          cost: { coins: 15, wood: 8 },
          maxHp: 100,
          buildSeconds: 6,
          slots: 1,
          summary: "+5 Wood/trip",
        },
        {
          name: "Sawmill Camp",
          cost: { coins: 28, wood: 14, stone: 8 },
          maxHp: 150,
          buildSeconds: 8,
          slots: 2,
          summary: "+8 Wood/trip",
        },
        {
          name: "Timber Yard",
          cost: { coins: 50, wood: 20, stone: 16 },
          maxHp: 210,
          buildSeconds: 10,
          slots: 2,
          summary: "+12 Wood/trip",
        },
      ],
    },
    quarry: {
      kind: "quarry",
      label: "Stone Quarry",
      width: 60,
      height: 48,
      role: "worker",
      levels: [
        {
          name: "Stone Pit",
          cost: { coins: 18, wood: 14 },
          maxHp: 120,
          buildSeconds: 7,
          slots: 1,
          summary: "+4 Stone/trip",
        },
        {
          name: "Masons Quarry",
          cost: { coins: 34, wood: 20, stone: 8 },
          maxHp: 180,
          buildSeconds: 9,
          slots: 2,
          summary: "+7 Stone/trip",
        },
        {
          name: "Deep Quarry",
          cost: { coins: 60, wood: 24, stone: 18 },
          maxHp: 250,
          buildSeconds: 11,
          slots: 2,
          summary: "+10 Stone/trip",
        },
      ],
    },
    archerTower: {
      kind: "archerTower",
      label: "Archer Tower",
      width: 40,
      height: 86,
      role: "archer",
      levels: [
        {
          name: "Timber Tower",
          cost: { coins: 20, wood: 16, stone: 4 },
          maxHp: 140,
          buildSeconds: 7,
          slots: 1,
          summary: "1 Archer, 190 rng",
        },
        {
          name: "Stone Watchtower",
          cost: { coins: 38, wood: 12, stone: 18 },
          maxHp: 240,
          buildSeconds: 9,
          slots: 2,
          summary: "2 Archers, 235 rng",
        },
        {
          name: "Royal Bastion",
          cost: { coins: 68, wood: 16, stone: 30 },
          maxHp: 360,
          buildSeconds: 11,
          slots: 2,
          summary: "2 Archers, 280 rng",
        },
      ],
    },
    guardPost: {
      kind: "guardPost",
      label: "Guard Post",
      width: 54,
      height: 48,
      role: "guard",
      levels: [
        {
          name: "Watch Tent",
          cost: { coins: 20, wood: 12, stone: 6 },
          maxHp: 130,
          buildSeconds: 7,
          slots: 1,
          summary: "1 Guard patrol",
        },
        {
          name: "Stone Barracks",
          cost: { coins: 40, wood: 14, stone: 18 },
          maxHp: 220,
          buildSeconds: 9,
          slots: 2,
          summary: "2 Guards, +armor",
        },
        {
          name: "Knights Hall",
          cost: { coins: 70, wood: 18, stone: 30 },
          maxHp: 320,
          buildSeconds: 11,
          slots: 3,
          summary: "3 Guards, elite",
        },
      ],
    },
    storage: {
      kind: "storage",
      label: "Storage",
      width: 58,
      height: 48,
      role: null,
      levels: [
        {
          name: "Timber Barn",
          cost: { coins: 18, wood: 14, stone: 4 },
          maxHp: 130,
          buildSeconds: 6,
          slots: 0,
          summary: "+60W +50S +50F cap",
        },
        {
          name: "Stone Storehouse",
          cost: { coins: 36, wood: 16, stone: 16 },
          maxHp: 220,
          buildSeconds: 8,
          slots: 0,
          summary: "+120W +100S +100F",
        },
        {
          name: "Royal Vault",
          cost: { coins: 64, wood: 20, stone: 28 },
          maxHp: 320,
          buildSeconds: 10,
          slots: 0,
          summary: "+180W +150S +150F",
        },
      ],
    },
    workshop: {
      kind: "workshop",
      label: "Workshop",
      width: 60,
      height: 52,
      role: "worker",
      levels: [
        {
          name: "Smithy Forge",
          cost: { coins: 24, wood: 14, stone: 10 },
          maxHp: 140,
          buildSeconds: 7,
          slots: 1,
          summary: "Unlocks T1-2 Gear",
        },
        {
          name: "Master Foundry",
          cost: { coins: 50, wood: 18, stone: 22 },
          maxHp: 230,
          buildSeconds: 9,
          slots: 1,
          summary: "Unlocks T3 Gear",
        },
        {
          name: "Royal Armory",
          cost: { coins: 85, wood: 22, stone: 34 },
          maxHp: 330,
          buildSeconds: 11,
          slots: 1,
          summary: "+40% build/repair",
        },
      ],
    },
    wall: {
      kind: "wall",
      label: "Wall",
      width: 30,
      height: 60,
      role: null,
      levels: [
        {
          name: "Wooden Wall",
          cost: { coins: 12, wood: 14 },
          maxHp: 130,
          buildSeconds: 5,
          slots: 0,
          summary: "Blocks raiders (130 HP)",
        },
        {
          name: "Stone Wall",
          cost: { coins: 25, wood: 8, stone: 18 },
          maxHp: 270,
          buildSeconds: 7,
          slots: 0,
          summary: "Fortified (270 HP)",
        },
        {
          name: "Reinforced Wall",
          cost: { coins: 45, wood: 10, stone: 32 },
          maxHp: 460,
          buildSeconds: 9,
          slots: 0,
          summary: "Bastion (460 HP)",
        },
      ],
    },
  },
  hi = [
    "farm",
    "lumber",
    "quarry",
    "storage",
    "workshop",
    "guardPost",
    "archerTower",
    "wall",
  ],
  od = ["wall", "archerTower"],
  cd = ["archerTower", "guardPost", "wall"],
  fl = [
    {
      id: "wall_w",
      x: I.castleX - 824,
      side: "west",
      recommended: "wall",
      allowed: od,
    },
    {
      id: "tower_w",
      x: I.castleX - 736,
      side: "west",
      recommended: "archerTower",
      allowed: cd,
    },
    {
      id: "quarry_w",
      x: I.castleX - 656,
      side: "west",
      recommended: "quarry",
      allowed: hi,
    },
    {
      id: "farm_w",
      x: I.castleX - 548,
      side: "west",
      recommended: "farm",
      allowed: hi,
    },
    {
      id: "inner_w",
      x: I.castleX - 270,
      side: "west",
      recommended: "storage",
      allowed: hi,
    },
    {
      id: "inner_e",
      x: I.castleX + 298,
      side: "east",
      recommended: "workshop",
      allowed: hi,
    },
    {
      id: "lumber_e",
      x: I.castleX + 500,
      side: "east",
      recommended: "lumber",
      allowed: hi,
    },
    {
      id: "guard_e",
      x: I.castleX + 668,
      side: "east",
      recommended: "guardPost",
      allowed: hi,
    },
    {
      id: "farm_e",
      x: I.castleX + 780,
      side: "east",
      recommended: "farm",
      allowed: hi,
    },
    {
      id: "tower_e",
      x: I.castleX + 966,
      side: "east",
      recommended: "archerTower",
      allowed: cd,
    },
    {
      id: "wall_e",
      x: I.castleX + 1072,
      side: "east",
      recommended: "wall",
      allowed: od,
    },
  ],
  Wg = [190, 235, 280],
  Ig = [16, 22, 30];
class Pg {
  map = new Map();
  onSound = () => {};
  get all() {
    return Array.from(this.map.values());
  }
  atSite(a) {
    return this.map.get(a);
  }
  siteById(a) {
    return fl.find((i) => i.id === a);
  }
  hitTest(a, i) {
    for (const l of fl) {
      const o = this.map.get(l.id),
        r = o ? Math.max(20, ke[o.kind].width * 0.52) : 18,
        u = o ? ke[o.kind].height + 8 : 28;
      if (Math.abs(a - l.x) <= r && i >= -4 && i <= u) return l;
    }
    return null;
  }
  nearestSite(a, i = 75) {
    let l = null,
      o = i;
    for (const r of fl) {
      const u = Math.abs(a - r.x);
      u < o && ((o = u), (l = r));
    }
    return l;
  }
  get workshopLevel() {
    let a = 0;
    for (const i of this.map.values())
      i.kind === "workshop" &&
        i.progress >= 1 &&
        !i.ruined &&
        (a = Math.max(a, i.level));
    return a;
  }
  get storageLevelsTotal() {
    let a = 0;
    for (const i of this.map.values())
      i.kind === "storage" && i.progress >= 1 && !i.ruined && (a += i.level);
    return a;
  }
  get farmLevelsTotal() {
    let a = 0;
    for (const i of this.map.values())
      i.kind === "farm" && i.progress >= 1 && !i.ruined && (a += i.level);
    return a;
  }
  get buildSpeedBonus() {
    return this.workshopLevel >= 3 ? 1.4 : this.workshopLevel >= 1 ? 1.15 : 1;
  }
  operational(a) {
    const i = [];
    for (const l of this.map.values())
      l.progress >= 1 && !l.ruined && (!a || l.kind === a) && i.push(l);
    return i;
  }
  wallsOn(a) {
    return this.operational("wall")
      .filter((i) => i.side === a)
      .sort((i, l) => (a === "west" ? i.x - l.x : l.x - i.x));
  }
  constructing() {
    return this.all.filter((a) => a.progress < 1 && !a.ruined);
  }
  damaged() {
    return this.all.filter(
      (a) => (a.ruined || a.hp < a.maxHp) && a.progress >= 1,
    );
  }
  depositX(a, i) {
    let l = i,
      o = Math.abs(a - i);
    for (const r of this.operational("storage")) {
      const u = Math.abs(a - r.x);
      u < o && ((o = u), (l = r.x));
    }
    return l;
  }
  build(a, i, l) {
    const o = this.siteById(a);
    if (!o || this.map.has(a) || !o.allowed.includes(i)) return !1;
    const r = ke[i].levels[0];
    return l(r.cost)
      ? (this.map.set(a, {
          siteId: a,
          x: o.x,
          side: o.side,
          kind: i,
          level: 1,
          hp: Math.round(r.maxHp * 0.4),
          maxHp: r.maxHp,
          progress: 0.05,
          ruined: !1,
          hitFlash: 0,
          destroyAge: 0,
          dustPhase: 0,
        }),
        this.onSound("build"),
        !0)
      : !1;
  }
  upgrade(a, i) {
    const l = this.map.get(a);
    if (!l || l.ruined || l.progress < 1) return !1;
    const o = ke[l.kind].levels[l.level];
    return !o || !i(o.cost)
      ? !1
      : (l.level++,
        (l.maxHp = o.maxHp),
        (l.hp = Math.max(l.hp, Math.round(o.maxHp * 0.65))),
        (l.progress = 0.2),
        this.onSound("upgrade"),
        !0);
  }
  repairCost(a) {
    const i = a.ruined ? 0.6 : Q((a.maxHp - a.hp) / a.maxHp, 0.15, 0.7),
      l = ke[a.kind].levels[a.level - 1].cost,
      o = Math.max(2, Math.ceil((l.wood ?? 6) * i * 0.6)),
      r =
        (l.stone ?? 0) > 0
          ? Math.max(1, Math.ceil((l.stone ?? 0) * i * 0.5))
          : 0;
    return r > 0 ? { wood: o, stone: r } : { wood: o };
  }
  repair(a, i) {
    const l = this.map.get(a);
    return !l || (!l.ruined && l.hp >= l.maxHp) || !i(this.repairCost(l))
      ? !1
      : ((l.ruined = !1),
        (l.hp = l.maxHp),
        (l.destroyAge = 0),
        l.progress < 1 && (l.progress = 1),
        this.onSound("build"),
        !0);
  }
  workOn(a, i) {
    if (!a.ruined)
      if (a.progress < 1) {
        const l = ke[a.kind].levels[a.level - 1].buildSeconds;
        ((a.progress = Math.min(
          1,
          a.progress + (i * 2.2 * this.buildSpeedBonus) / l,
        )),
          (a.hp = Math.min(
            a.maxHp,
            Math.round(a.maxHp * (0.4 + 0.6 * a.progress)),
          )),
          (a.dustPhase += i),
          a.progress >= 1 && ((a.hp = a.maxHp), this.onSound("upgrade")));
      } else
        a.hp < a.maxHp &&
          ((a.hp = Math.min(a.maxHp, a.hp + i * 16 * this.buildSpeedBonus)),
          (a.dustPhase += i));
  }
  damage(a, i) {
    return a.ruined || i <= 0
      ? !1
      : ((a.hp = Math.max(0, a.hp - i)),
        (a.hitFlash = 0.25),
        a.hp <= 0
          ? ((a.ruined = !0),
            (a.destroyAge = 0.01),
            this.onSound("wallBreak"),
            !0)
          : (this.onSound("wallHit"), !1));
  }
  update(a) {
    for (const i of this.map.values())
      if (
        ((i.hitFlash = Math.max(0, i.hitFlash - a)),
        i.ruined &&
          i.destroyAge > 0 &&
          (i.destroyAge = Math.min(2, i.destroyAge + a)),
        !i.ruined && i.progress < 1)
      ) {
        const l = ke[i.kind].levels[i.level - 1].buildSeconds;
        ((i.progress = Math.min(
          1,
          i.progress + (a * 0.35 * this.buildSpeedBonus) / l,
        )),
          (i.hp = Math.min(
            i.maxHp,
            Math.round(i.maxHp * (0.4 + 0.6 * i.progress)),
          )),
          (i.dustPhase += a * 0.4),
          i.progress >= 1 && ((i.hp = i.maxHp), this.onSound("upgrade")));
      }
  }
  restore(a) {
    if ((this.map.clear(), !!Array.isArray(a)))
      for (const i of a) {
        if (!i || typeof i.siteId != "string") continue;
        const l = this.siteById(i.siteId),
          o = ke[i.kind];
        if (!l || !o || !l.allowed.includes(i.kind)) continue;
        const r = Q(Math.floor(Number(i.level) || 1), 1, o.levels.length),
          u = o.levels[r - 1].maxHp,
          d = !!i.ruined || Number(i.hp) <= 0,
          h = d ? 0 : Q(Math.round(Number(i.hp) || u), 1, u),
          g = Q(Number(i.progress) || 1, 0.05, 1);
        this.map.set(l.id, {
          siteId: l.id,
          x: l.x,
          side: l.side,
          kind: i.kind,
          level: r,
          hp: h,
          maxHp: u,
          progress: g,
          ruined: d,
          hitFlash: 0,
          destroyAge: d ? 2 : 0,
          dustPhase: 0,
        });
      }
  }
  snapshot() {
    return this.all.map((a) => ({
      siteId: a.siteId,
      kind: a.kind,
      level: a.level,
      hp: Math.round(a.hp),
      progress: Math.round(a.progress * 100) / 100,
      ruined: a.ruined || void 0,
    }));
  }
}
class tp {
  x = I.castleX;
  targetX = I.castleX;
  velocity = 0;
  base = 3;
  zoomOffset = 0;
  scale = 3;
  viewWidth = 0;
  dragging = !1;
  glide = null;
  glideVelocity = 0;
  get targetScale() {
    return Math.max(1, this.base + this.zoomOffset);
  }
  get zoom() {
    return this.zoomOffset;
  }
  get canZoomIn() {
    return this.zoomOffset < il.zoomInSteps;
  }
  get canZoomOut() {
    return this.zoomOffset > -1 && this.base + this.zoomOffset > 1;
  }
  resize(a, i) {
    ((this.viewWidth = a),
      (this.base = Math.max(
        1,
        Math.round(Math.min(i / il.targetHeight, a / il.targetWidth)),
      )),
      this.setZoom(this.zoomOffset),
      (this.scale = this.targetScale),
      this.clampX());
  }
  setZoom(a) {
    const i = Math.max(-1, 1 - this.base);
    this.zoomOffset = Q(Math.round(a), i, il.zoomInSteps);
  }
  get following() {
    return this.glide?.until === "released";
  }
  get worldWidth() {
    return this.viewWidth / this.scale;
  }
  follow(a) {
    (this.following || (this.glideVelocity = 0),
      (this.velocity = 0),
      (this.glide = { to: a, until: "released" }));
  }
  glideTo(a) {
    ((this.velocity = 0),
      (this.glideVelocity = 0),
      (this.glide = { to: () => a, until: "arrival" }));
  }
  release() {
    ((this.glide = null), (this.targetX = this.x));
  }
  jumpTo(a) {
    ((this.glide = null),
      (this.velocity = 0),
      (this.targetX = a),
      this.clampX(),
      (this.x = this.targetX));
  }
  pan(a) {
    ((this.targetX += a / this.scale),
      (this.x = this.targetX),
      this.clampX(),
      (this.x = this.targetX));
  }
  fling(a) {
    this.velocity = a / this.scale;
  }
  stop() {
    ((this.velocity = 0), (this.targetX = this.x));
  }
  home() {
    (this.glideTo(I.castleX), (this.zoomOffset = 0));
  }
  update(a, i) {
    (i && ((this.velocity = 0), (this.targetX += i * il.keySpeed * a)),
      !this.dragging &&
        Math.abs(this.velocity) > 1 &&
        ((this.targetX += this.velocity * a),
        (this.velocity *= Math.exp(-4 * a))),
      this.glide
        ? ((this.targetX = this.glide.to()),
          this.clampX(),
          this.smoothDamp(a),
          this.glide.until === "arrival" &&
            Math.abs(this.targetX - this.x) < 0.5 &&
            this.release())
        : this.clampX(),
      this.glide ||
        (this.x += (this.targetX - this.x) * (1 - Math.exp(-10 * a))),
      Math.abs(this.targetX - this.x) < 0.3 && (this.x = this.targetX));
    const l = this.targetScale;
    ((this.scale += (l - this.scale) * (1 - Math.exp(-12 * a))),
      Math.abs(l - this.scale) < 0.015 && (this.scale = l));
  }
  smoothDamp(a) {
    if (a <= 0) return;
    const i = 0.42,
      l = 1100,
      o = 2 / i,
      r = o * a,
      u = 1 / (1 + r + 0.48 * r * r + 0.235 * r * r * r),
      d = Q(this.x - this.targetX, -l * i, l * i),
      h = this.x - d,
      g = (this.glideVelocity + o * d) * a;
    ((this.glideVelocity = (this.glideVelocity - o * g) * u),
      (this.x = h + (d + g) * u));
  }
  clampX() {
    const a = this.viewWidth / this.scale / 2;
    a * 2 >= I.width - I.minX
      ? (this.targetX = (I.minX + I.width) / 2)
      : (this.targetX = Q(this.targetX, I.minX + a, I.width - a));
  }
}
const Da = {
  spawnX: I.castleX - 8,
  walkSpeed: 38,
  runSpeed: 94,
  turnTime: 0.24,
  margin: 40,
};
class ep {
  x = Da.spawnX;
  facing = 1;
  running = !1;
  target = null;
  turnLeft = 0;
  locked = !1;
  get moving() {
    return !this.locked && this.target !== null && this.turnLeft <= 0;
  }
  moveTo(a, i) {
    const l = Q(a, I.minX + Da.margin, I.width - Da.margin);
    return (
      (this.running = i),
      Math.abs(l - this.x) < 1
        ? ((this.target = null), l)
        : ((this.target = l), this.face(l), l)
    );
  }
  face(a) {
    const i = a > this.x ? 1 : -1;
    i !== this.facing &&
      ((this.facing = i),
      (this.turnLeft =
        Da.turnTime - this.turnLeft * (this.turnLeft > 0 ? 1 : 0)));
  }
  update(a) {
    if (this.locked) return 0;
    if (this.turnLeft > 0)
      return ((this.turnLeft = Math.max(0, this.turnLeft - a)), 0);
    if (this.target === null) return 0;
    const i = (this.running ? Da.runSpeed : Da.walkSpeed) * a,
      l = Math.abs(this.target - this.x);
    return i >= l
      ? ((this.x = this.target), (this.target = null), l)
      : ((this.x += i * this.facing), i);
  }
}
let ap = (c, a) => {
  const i = document.createElement("canvas");
  return ((i.width = c), (i.height = a), i);
};
function ms(c, a) {
  return ap(Math.max(1, Math.ceil(c)), Math.max(1, Math.ceil(a)));
}
function Ua(c) {
  const a = c.getContext("2d");
  return ((a.imageSmoothingEnabled = !1), a);
}
function z(c, a = 255) {
  const i = parseInt(c.slice(1), 16);
  return ((a << 24) | ((i & 255) << 16) | (i & 65280) | (i >> 16)) >>> 0;
}
function ma(c, a, i) {
  const l = (c & 255) + ((a & 255) - (c & 255)) * i,
    o = ((c >>> 8) & 255) + (((a >>> 8) & 255) - ((c >>> 8) & 255)) * i,
    r = ((c >>> 16) & 255) + (((a >>> 16) & 255) - ((c >>> 16) & 255)) * i;
  return (
    (((c >>> 24) << 24) |
      (Math.round(r) << 16) |
      (Math.round(o) << 8) |
      Math.round(l)) >>>
    0
  );
}
class dt {
  constructor(a, i, l = !1) {
    ((this.w = a),
      (this.h = i),
      (this.wrap = l),
      (this.data = new Uint32Array(a * i)));
  }
  w;
  h;
  wrap;
  data;
  index(a, i) {
    return (
      (a = Math.floor(a)),
      (i = Math.floor(i)),
      this.wrap && (a = ((a % this.w) + this.w) % this.w),
      a < 0 || i < 0 || a >= this.w || i >= this.h ? -1 : i * this.w + a
    );
  }
  set(a, i, l) {
    const o = this.index(a, i);
    o >= 0 && (this.data[o] = l);
  }
  get(a, i) {
    const l = this.index(a, i);
    return l >= 0 ? this.data[l] : 0;
  }
  rect(a, i, l, o, r) {
    for (let u = 0; u < o; u++)
      for (let d = 0; d < l; d++) this.set(a + d, i + u, r);
  }
  disc(a, i, l, o) {
    for (let r = -l; r <= l; r++)
      for (let u = -l; u <= l; u++)
        u * u + r * r <= l * l + l * 0.6 && this.set(a + u, i + r, o);
  }
  line(a, i, l, o, r, u = 1) {
    const d = Math.max(Math.abs(l - a), Math.abs(o - i), 1);
    for (let h = 0; h <= d; h++) {
      const g = Math.round(a + ((l - a) * h) / d),
        y = Math.round(i + ((o - i) * h) / d);
      this.rect(g, y, u, u, r);
    }
  }
  outline(a) {
    const i = this.data.slice(),
      { w: l, h: o } = this;
    for (let r = 0; r < o; r++)
      for (let u = 0; u < l; u++) {
        const d = r * l + u;
        i[d] ||
          (((u > 0 && i[d - 1]) ||
            (u < l - 1 && i[d + 1]) ||
            (r > 0 && i[d - l]) ||
            (r < o - 1 && i[d + l])) &&
            (this.data[d] = a));
      }
  }
  toSurface() {
    const a = ms(this.w, this.h),
      i = Ua(a),
      l = i.createImageData(this.w, this.h);
    return (
      new Uint32Array(l.data.buffer).set(this.data),
      i.putImageData(l, 0, 0),
      a
    );
  }
}
const sp = ["#3f74b8", "#5590cc", "#72abd9", "#9cc8e3", "#c9e0e6", "#eee8d4"];
z("#a9c8df");
const Fe = {
    oak: ["#17302b", "#23472f", "#346138", "#4f7f3c", "#759e43", "#a6bd55"].map(
      (c) => z(c),
    ),
    olive: [
      "#24301f",
      "#3a4a27",
      "#56662d",
      "#7a8434",
      "#a1a23f",
      "#cbbd58",
    ].map((c) => z(c)),
    autumn: [
      "#3b2426",
      "#5e342a",
      "#87482b",
      "#b06530",
      "#d28a38",
      "#ebb552",
    ].map((c) => z(c)),
    pine: [
      "#0f2429",
      "#163431",
      "#1f4737",
      "#2d5d3d",
      "#447544",
      "#6a934e",
    ].map((c) => z(c)),
  },
  ip = ["#1f161b", "#3a2627", "#573a2e", "#7a5539"].map((c) => z(c)),
  kt = [
    "#3d3847",
    "#5d5561",
    "#837778",
    "#a89a8b",
    "#c8b89c",
    "#e2d3b0",
    "#f3e8c8",
  ].map((c) => z(c)),
  da = ["#172238", "#213757", "#2e5274", "#41718c", "#6196a0", "#91bbb2"].map(
    (c) => z(c),
  ),
  tt = ["#22151a", "#412520", "#65392a", "#8b5635", "#b07a45"].map((c) => z(c)),
  ht = ["#8a5a24", "#c8902f", "#f2c84b", "#fff0a8"].map((c) => z(c)),
  Te = ["#4f1426", "#8a1f2d", "#bd3434", "#e25c45"].map((c) => z(c)),
  ga = ["#c4561f", "#f08c2e", "#ffc450", "#fff1a6"].map((c) => z(c)),
  dl = [
    "#1d3626",
    "#2d5130",
    "#447033",
    "#628e37",
    "#88aa3f",
    "#b6c755",
    "#dfe27d",
  ].map((c) => z(c)),
  rl = ["#1d1418", "#31201f", "#492e26", "#64402d", "#815636", "#9e7045"].map(
    (c) => z(c),
  ),
  Jt = ["#2b2a35", "#47444f", "#696369", "#918885", "#bbb1a1"].map((c) => z(c)),
  sn = [
    [3, -14, -3, -14, -30, 0, 3, 0],
    [5, -20, -2, -15, -64, 0, 3, 0],
    [1, -26, -5, -22, -102, -1, 4, 0],
    [-5, -27, -9, -22, -126, -2, 5, 0],
    [4, -26, -1, -21, -63, 1, 8, 46],
    [10, -20, 5, -20, -9, 4, 11, 78],
    [9, -16, 4, -17, 18, 4, 11, 70],
    [8, -13, 3, -15, 29, 3, 8, 34],
    [6, -13, 1, -15, 16, 2, 6, 0],
    [3, -14, -2, -15, -5, 1, 4, 0],
    [0, -13, -4, -16, 28, 0, 3, 0],
  ],
  np = [
    sn[0],
    sn[1],
    [6, -25, -2, -21, -76, 0, 4, 0],
    [4, -28, -3, -24, -88, -1, 5, 0],
    [4, -29, -3, -25, -92, -1, 7, 0],
    [4, -29, -3, -25, -92, -1, 9, 0],
    [6, -27, 0, -24, -66, 1, 11, 38],
    [10, -21, 4, -22, -16, 4, 14, 89],
    [11, -19, 5, -19, -4, 5, 14, 100],
    [11, -18, 5, -19, 0, 5, 13, 50],
    [10, -18, 4, -19, 1, 4, 12, 20],
    [9, -17, 3, -18, 3, 3, 10, 0],
    [8, -15, 2, -17, 6, 2, 8, 0],
    sn[8],
    sn[9],
    sn[10],
  ];
function lp(c, a) {
  const [i, l, o, r, u, d, h, g] = (c === "royal" ? np : sn)[a];
  return {
    hx: i,
    hy: l,
    ex: o,
    ey: r,
    angle: u,
    lean: d,
    flow: h,
    arc: g,
    royal: c === "royal",
    frame: a,
  };
}
const ju = z("#b6d5eb"),
  Ls = z("#fffef8"),
  op = z("#6dddfc"),
  cp = z("#3658ae"),
  rd = z("#151c30"),
  rp = [da[3], z("#7095b8"), ht[1], z("#3ea9e0")],
  up = [ju, z("#d8eeff"), ht[2], z("#a8f2ff")],
  fp = [Ls, Ls, ht[3], z("#fff9cc")];
function hp(c, a, i, l, o = 0) {
  const { hx: r, hy: u, angle: d, arc: h, royal: g, frame: y } = l,
    b = a + r,
    p = i + u,
    M = Math.PI / 180,
    k = Math.cos(d * M),
    w = Math.sin(d * M),
    T = g && y >= 2 && y <= 11,
    D = (T ? 22 : 19) + (o >= 2 ? 2 : 0) - (o === 0 ? 4 : 0);
  if (h)
    for (let R = h; R > 0; R--) {
      const E = 1 - R / h,
        j = (d - R) * M,
        F = Math.round(b - 8 * k + Math.cos(j) * (D + 8)),
        lt = Math.round(p - 8 * w + Math.sin(j) * (D + 8)),
        nt = Math.ceil(E * (g ? 5 : 3));
      for (let P = 0; P <= nt; P++) {
        if (R % 4 && (E < 0.2 || (P === nt && E < 0.5))) continue;
        const ut =
          P === 0
            ? Ls
            : P === 1
              ? g || o >= 2
                ? ht[2]
                : ju
              : z(g || o >= 3 ? "#59eaff" : "#add5ef", 155);
        c.set(
          F - Math.round(P * Math.cos(j)),
          lt - Math.round(P * Math.sin(j)),
          ut,
        );
      }
    }
  const B = new dt(c.w, c.h),
    A = (R, E, j) => {
      B.set(Math.round(b + k * R - w * E), Math.round(p + w * R + k * E), j);
    },
    _ = rp[o] ?? da[3],
    V = up[o] ?? ju,
    L = fp[o] ?? Ls;
  for (let R = -4; R < D; R += 0.45) {
    const E = R < 3;
    R > D - 2
      ? A(R, 0, Ls)
      : (A(R, 1, E ? tt[2] : T ? op : _),
        A(R, 0, E ? tt[3] : T ? Ls : V),
        o === 0 && !T ? 0 : A(R, -1, E ? tt[1] : T ? ht[3] : L),
        o >= 3 && !E && R > 5 && R < D - 4 && Math.round(R * 2) % 7 === 0 && A(R, 0, op));
  }
  {
    const gh = [2, 3, 4, 5][o] ?? 3;
    for (let R = -gh; R <= gh; R++) {
      const ed = Math.abs(R) === gh;
      if (o === 0) (A(2, R, me[1]), A(3, R, me[2]));
      else if (o === 1) (A(2, R, me[2]), A(3, R, me[3]), A(4, R, ed ? me[2] : me[1]));
      else {
        (A(2, R, ht[0]), A(3, R, ht[2]));
        A(4, R, ed ? ht[2] : Math.abs(R) < 2 ? cp : rd);
      }
      if (o >= 3 && Math.abs(R) >= 3) A(1, R, ht[1]);
    }
  }
  for (let R = -1; R <= 1; R++) A(-4, R, o === 0 ? me[2] : o === 1 ? me[3] : ht[2]);
  if (
    (A(3, 0, ht[3]),
    B.outline(rd),
    B.data.forEach((R, E) => {
      R && (c.data[E] = R);
    }),
    T && y <= 6)
  ) {
    const R = y === 5 ? 5 : y === 4 ? 3 : 2;
    for (let E = -R; E <= R; E++)
      (A(D - 1, E, E % 2 ? ht[3] : Ls), A(D - 1 + E, 0, Ls));
  }
}
const Zt = { w: 72, h: 58, anchorX: 36 },
  ds = {
    stand: { row: 0, frames: 8 },
    idle: { row: 1, frames: 16 },
    walk: { row: 2, frames: 8 },
    run: { row: 3, frames: 8 },
    turn: { row: 4, frames: 3 },
    guard: { row: 5, frames: 8 },
    attack: { row: 6, frames: 11 },
    royal: { row: 7, frames: 16 },
  },
  Bu = 8,
  dp = 16,
  Ys = z("#161a2c"),
  me = {
    k: Ys,
    1: z("#44506e"),
    2: z("#7585a3"),
    3: z("#b0bfd2"),
    4: z("#eef4f8"),
    b: z("#17244f"),
    B: z("#26407f"),
    c: z("#4569b4"),
    g: z("#f2c84b"),
    G: z("#b8802c"),
    v: z("#0a0c16"),
    l: z("#8b5635"),
    L: z("#5a3526"),
    d: z("#33201c"),
  },
  mp = {
    side: [
      "...kkkkkk...",
      "..k344332k..",
      ".k34433221k.",
      ".k34433222k.",
      ".kgggggggggk",
      ".k322kvvvvvv",
      ".k321k33322k",
      ".k322k32322k",
      ".k221k33321k",
      "..k21k3221k.",
      "..kk1kkkkk..",
      "...kkk......",
    ],
    quarter: [
      "...kkkkkk...",
      "..k344332k..",
      ".k34443321k.",
      ".k34443321k.",
      ".kggggggggk.",
      ".k3kvvvgvvk.",
      ".k3k333g32k.",
      ".k2k313g12k.",
      ".k2k333g32k.",
      "..k1k33g2k..",
      "...kkkkkk...",
      "....kkk.....",
    ],
    front: [
      "...kkkkkk...",
      "..k344332k..",
      ".k34433221k.",
      ".k34433221k.",
      ".kggggggggk.",
      ".kvvvggvvvk.",
      ".k333gg221k.",
      ".k313gg211k.",
      ".k333gg221k.",
      "..k33gg21k..",
      "...kkkkkk...",
      "....kkkk....",
    ],
  },
  ud = {
    side: [
      "..kkkkkk..",
      ".k344332k.",
      "k34cBBb32k",
      "k3cBBBbb2k",
      "kkcBgBbb1k",
      ".kcgggbbk.",
      ".kcBgBbbk.",
      ".kcBBBbbk.",
      ".kLlglLLk.",
      ".k3cBBb2k.",
      "k3cBBBbb2k",
      "kkcBkkbbkk",
    ],
    front: [
      "..kkkkkkkk..",
      ".k33444332k.",
      "k34cBBBBb32k",
      "k43cBBBBb21k",
      "kk2cBggBb1kk",
      "..kcggggbk..",
      "..kcBggBbk..",
      "..kcBBBBbk..",
      "..kLlggLLk..",
      ".k3cBBBBb2k.",
      ".k3cBBBBb2k.",
      ".kkcBkkBbkk.",
    ],
  },
  bu = [
    "kkkkkkkkk",
    "k4433332k",
    "k3ccgBb2k",
    "k3cBgBb2k",
    "k3gggggGk",
    "k3cBgBb2k",
    "k3cBgBb1k",
    ".k3BgB1k.",
    "..k3g1k..",
    "...kkk...",
  ],
  gp = [
    "....kkkkk....",
    "..kk44433kk..",
    "kk44ggggg33kk",
    "k43cBBgBBb32k",
    "k3ccBBgBBbb2k",
    "k3cBgggggBb2k",
    "k3ccBBgBBbb2k",
    "k3cBBBgBBbb1k",
    "k3cBBBgBBbb1k",
    ".k3cBBgBbb1k.",
    ".k3BBBgbbb1k.",
    "..k3cbgbb1k..",
    "...k3Bgb1k...",
    "....k3g1k....",
    ".....kkk.....",
  ],
  nl = {
    view: "side",
    head: "side",
    legs: [-0.16, 0, 0.2, 0.05],
    arm: -0.08,
    elbow: 0.25,
    lean: 0,
    lift: 0,
    breath: 0,
    flow: 2.5,
    ripple: 1,
    phase: 0,
  };
function ll(c, a, i, l, o = 0, r = me) {
  a.forEach((u, d) => {
    const h = Math.round(o * (1 - d / a.length));
    for (let g = 0; g < u.length; g++)
      u[g] !== "." && c.set(i + g + h, l + d, r[u[g]]);
  });
}
function fd(c, a, i) {
  const l = (o) => {
    for (let r = 0; r < a.length - 1; r++) {
      const [u, d] = a[r],
        [h, g] = a[r + 1],
        y = Math.max(1, Math.ceil(Math.max(Math.abs(h - u), Math.abs(g - d))));
      for (let b = 0; b <= y; b++)
        o(Math.round(u + ((h - u) * b) / y), Math.round(d + ((g - d) * b) / y));
    }
  };
  (l((o, r) => c.rect(o - 2, r - 1, 5, 3, Ys)),
    l((o, r) => i.forEach((u, d) => c.set(o - 1 + d, r, u))));
}
function pp(c, a, i, l, o, pal = Te, wf = 1) {
  const r = new dt(c.w, c.h),
    u = o.view === "front",
    d = l - i - 1,
    h = u ? 0 : o.flow * 0.088;
  let g = a,
    y = i;
  const b = 0.4;
  for (let p = 0; p < d; p += b) {
    const M = p / d,
      k = Math.sin(M * 5.5 - o.phase) * o.ripple * M * 0.22,
      w = h * (0.75 + M * 0.4) + k;
    ((g -= Math.sin(w) * b), (y += Math.cos(w) * b));
    const T = wf * (u ? 11 + M * 6 : o.view === "quarter" ? 8 + M * 5 : 5 + M * 5.5),
      D = w * Math.min(1, M * 2);
    for (let B = -T / 2; B <= T / 2; B += b) {
      const A = B / T + 0.5,
        _ = Math.sin(A * 8.5 + M * 2.4 - o.phase);
      let V = _ > 0.45 ? 3 : _ > -0.35 ? 2 : 1;
      M > 0.93 && (V = Math.max(0, V - 1));
      const L = Math.min(l - 1, y - Math.sin(D) * B);
      r.set(g + Math.cos(D) * B, L, pal[V]);
    }
  }
  (r.outline(Ys),
    r.data.forEach((p, M) => {
      p && (c.data[M] = p);
    }));
}
function bp(c) {
  const a = { ...me };
  (c.armor >= 1 && ((a[3] = z("#c5d4e6")), (a[4] = z("#f6fbff"))),
    c.armor >= 2 &&
      ((a.B = z("#2b4b9c")), (a.c = z("#5d8ae0")), (a.g = z("#ffe066"))),
    c.armor >= 3 &&
      ((a[2] = z("#8ea0be")),
      (a[3] = z("#dce6f2")),
      (a.B = z("#7e1d36")),
      (a.c = z("#cc3c48")),
      (a.g = z("#fff08a"))));
  const i = { ...me };
  (c.shield >= 1 && ((i[3] = z("#d5e2f0")), (i[4] = z("#ffffff"))),
    c.shield >= 2 &&
      ((i[3] = z("#f2c84b")),
      (i[4] = z("#fff5b0")),
      (i.B = z("#7d1c32")),
      (i.c = z("#c93842"))),
    c.shield >= 3 &&
      ((i[3] = z("#ffd95c")),
      (i[4] = z("#fffbe0")),
      (i.B = z("#1f4d9e")),
      (i.c = z("#5ce0ff")),
      (i.g = z("#fff6aa"))));
  const l = c.armor >= 3 ? z("#ffd95c") : c.armor >= 2 ? z("#e24a42") : me.c,
    o = c.armor >= 3 ? z("#d08b28") : c.armor >= 2 ? z("#941e2e") : me.B;
  return { armorMap: a, shieldMap: i, plumeTop: l, plumeBot: o };
}
function yp(c, a) {
  const i = new dt(Zt.w, Zt.h),
    l = kgArmorPalette(a),
    o = kgShieldPalette(a),
    LS = kgLimb(a),
    cape = kgCape(a),
    plume = kgPlume(a),
    d = Zt.h - 1,
    h = Zt.anchorX,
    g = 6,
    y = 6,
    b = (E, j, F) => {
      const lt = Math.sin(E) * g,
        nt = Math.cos(E) * g,
        P = E - j;
      return {
        offset: F,
        kx: lt,
        ky: nt,
        fx: lt + Math.sin(P) * y,
        fy: nt + Math.cos(P) * y,
        tilt: P,
      };
    },
    p = c.view === "side" ? 1 : c.view === "quarter" ? 2 : 3,
    M = b(c.legs[0], c.legs[1], -p),
    k = b(c.legs[2], c.legs[3], p),
    w = Math.round(d - 1 - Math.max(M.fy, k.fy) - c.lift),
    TG = kgTorso(a, c.view === "front"),
    T = TG.rows,
    D = h - T[0].length / 2,
    B = w - 9 + c.breath,
    A = B - 10,
    shSide = kgShield(a.shield, 9, 10),
    shGuard = kgShield(a.shield, 13, 15),
    patch = (pt, ox, oy, pal, lean, hh) =>
      pt &&
      pt.forEach(([px, py, rows]) =>
        ll(i, rows, ox + px, oy + py, lean * (1 - py / hh), pal),
      );
  cape &&
    pp(
      i,
      h - (c.view === "side" ? 2 : 0) + Math.round(c.lean),
      B + 1,
      cape.len ? Math.min(d - 1, B + 1 + cape.len) : d - 1,
      c,
      cape.pal,
      cape.width,
    );
  const _ = (E, j) => {
    const F = h + E.offset,
      lt = j ? LS.legBack : LS.leg,
      nt = Math.round(F + E.fx),
      P = Math.round(w + E.fy);
    (fd(
      i,
      [
        [F, w],
        [F + E.kx, w + E.ky],
        [nt, P - 1],
      ],
      lt,
    ),
      i.rect(F + E.kx - 1, w + E.ky - 1, 3, 2, j ? lt[1] : LS.knee));
    const ut = c.view === "front" ? 1 : 2,
      xt = E.tilt < -0.75 ? 1 : 0;
    (i.rect(nt - 2, P - 3, 5, 5, Ys),
      i.rect(nt + 1, P - 1 + xt, ut + 2, 3, Ys),
      i.rect(nt - 1, P - 2, 3, 3, j ? LS.boot[2] : LS.boot[1]),
      i.rect(nt - 1, P, ut + 3, 1, j ? LS.boot[2] : LS.boot[2]),
      i.set(nt - 1, P - 2, j ? LS.boot[1] : LS.bootTop),
      !j && i.set(nt, P - 1, LS.boot[0]));
  };
  (_(k, !0),
    c.view === "side" &&
      !c.brace &&
      ll(
        i,
        shSide,
        h + 2 + Math.round(c.lean),
        B + 3 + Math.round(Math.sin(c.arm) * 1.5),
        0,
        o,
      ),
    _(M, !1),
    ll(i, T, D, B, c.lean, l),
    patch(TG.patch, D, B, l, c.lean, 12));
  const V = h - 6 + Math.round(c.lean);
  if (plume) {
    const L = Math.sin(c.phase) * 0.8,
      N = Math.round(9 * plume.long);
    for (let E = 0; E < N; E++) {
      const j = V + (c.head === "front" ? 6 : 7 - E),
        F = A - 2 + Math.round((E * E) / (14 + c.flow) + (E > 4 ? L : 0));
      if (c.head === "front" && E > 4) break;
      const lt = c.head === "front" ? A - 3 + E : F;
      i.rect(j - 1, lt - 1, 3, 4, Ys);
    }
    for (let E = 0; E < N; E++) {
      if (c.head === "front") {
        E < 4 && i.rect(V + 6, A - 3 + E, 1, 1, E < 2 ? plume.top : plume.bot);
        continue;
      }
      const j = A - 2 + Math.round((E * E) / (14 + c.flow) + (E > 4 ? L : 0));
      (i.set(V + 7 - E, j, plume.top), i.set(V + 7 - E, j + 1, plume.bot));
    }
  }
  const HG = kgHead(a, c.head);
  (ll(i, HG.rows, V, A, 0, l), patch(HG.patch, V, A, l, 0, 12));
  const R = (E, j, F) => {
    const lt = c.blade ? h + c.blade.ex : E + Math.sin(j) * 5,
      nt = c.blade ? d + c.blade.ey : B + 3 + Math.cos(j) * 5,
      P = j + F,
      ut = c.blade ? h + c.blade.hx : Math.round(lt + Math.sin(P) * 4),
      xt = c.blade ? d + c.blade.hy : Math.round(nt + Math.cos(P) * 4);
    (fd(
      i,
      [
        [E, B + 3],
        [lt, nt],
        [ut, xt],
      ],
      LS.arm,
    ),
      kgShoulder(i, E, B + 1, LS.shoulder, l),
      c.blade && hp(i, h, d, c.blade, a.sword),
      i.rect(ut - 2, xt - 1, 5, 4, Ys),
      i.rect(ut - 1, xt, 3, 2, LS.hand[0]),
      i.rect(ut - 1, xt + 1, 3, 1, LS.hand[1]),
      a.armor >= 2 && i.rect(ut - 1, xt - 1, 3, 1, LS.cuff));
  };
  if (
    (c.view === "side"
      ? R(h - 3 + Math.round(c.lean * 0.7), c.arm, c.elbow)
      : (R(h - 6, -0.1, 0.15),
        ll(i, shSide, h + (c.view === "front" ? 2 : 3), B + 3, 0, o)),
    c.brace)
  ) {
    const E = c.brace >= 0.6 ? shGuard : shSide,
      j = Math.round(c.brace * 4),
      F = Math.round(c.brace * 8);
    ll(i, E, h + 2 + j, B + 3 - F, 0, o);
  }
  return i;
}
// ---- shoulder piece by material (kit bonus-aware via style name) ----
function kgShoulder(s, x, y, style, pal) {
  const O = Ys;
  if (style === "cloth") {
    s.rect(x - 1, y + 1, 4, 3, O);
    s.rect(x - 1 + 1, y + 1 + 1, 3, 1, pal.W);
    s.rect(x - 1 + 1, y + 1 + 2, 3, 1, pal.w);
    return;
  }
  s.rect(x - 2, y, 5, 4, O);
  if (style === "leather") {
    s.rect(x - 2 + 1, y + 1, 4, 1, pal.q);
    s.rect(x - 2 + 1, y + 2, 4, 2, pal.l);
    s.set(x, y + 2, pal.r);
  } else if (style === "steel") {
    s.rect(x - 1, y + 1, 4, 1, pal.n);
    s.rect(x - 1, y + 2, 4, 2, pal.m);
    s.set(x + 1, y + 2, pal.r);
    s.set(x + 2, y + 3, pal.o);
  } else if (style === "plate") {
    s.rect(x - 1, y + 1, 4, 1, pal[4]);
    s.rect(x - 1, y + 2, 4, 1, pal[3]);
    s.rect(x - 1, y + 3, 4, 1, pal[2]);
    s.set(x + 2, y + 2, pal[2]);
  } else {
    // royal: layered gold-rimmed pauldron with spike
    s.rect(x - 3, y - 1, 7, 6, O);
    s.rect(x - 2, y, 5, 1, pal.g);
    s.rect(x - 2, y + 1, 5, 1, pal[4]);
    s.rect(x - 2, y + 2, 5, 1, pal[3]);
    s.rect(x - 2, y + 3, 5, 1, pal.G);
    s.rect(x - 1, y + 4, 3, 1, pal[2]);
    s.set(x, y - 2, O);
    s.set(x, y - 1, pal.g);
    s.set(x, y + 2, pal.c);
  }
}
const kgShCache = {};
function kgShield(t, w, h) {
  const k = t + ":" + w + ":" + h;
  return kgShCache[k] || (kgShCache[k] = kgShieldRaw(t, w, h));
}
const ol = Math.PI * 2;
function hd(c, a, i, l = 0) {
  return [Math.cos(c) * a + l, 0.08 + Math.max(0, -Math.sin(c)) * i];
}
function vp(c, a) {
  const i = ds[c].frames,
    l = a / i;
  if (c === "guard") {
    const r = [0.13, 0.44, 0.76, 1, 1, 0.98, 0.94, 0.98][a];
    return {
      ...nl,
      brace: r,
      lean: r * 1.6,
      breath: a === 6 ? 1 : 0,
      arm: 0.15 + r,
      elbow: 1.15 * r,
      flow: 4,
      phase: ((a - 3) * ol) / 5,
      legs: [-0.25 - 0.25 * r, 0.16, 0.23 + 0.52 * r, 0.38 * r],
    };
  }
  if (c === "attack" || c === "royal") {
    const r = lp(c, a),
      u = Math.max(0, r.lean / 5);
    return {
      ...nl,
      blade: r,
      lean: r.lean,
      flow: r.flow,
      phase: l * ol,
      legs: [-0.16 - u * 0.4, 0.08, 0.24 + 0.52 * u, 0.26 * u],
    };
  }
  if (c === "walk" || c === "run") {
    const r = c === "run",
      u = l * ol,
      [d, h] = hd(u, r ? 0.78 : 0.44, r ? 1.75 : 0.95, r ? 0.12 : 0),
      [g, y] = hd(u + Math.PI, r ? 0.78 : 0.44, r ? 1.75 : 0.95, r ? 0.12 : 0);
    return {
      ...nl,
      legs: [d, h, g, y],
      arm: -Math.cos(u) * (r ? 0.95 : 0.5),
      elbow: r ? 1.25 : 0.35,
      lean: r ? 2.6 : 0.7,
      lift: r ? Math.max(0, Math.cos(u * 2 + 0.5)) * 2 : 0,
      flow: r ? 12 : 5.5,
      ripple: r ? 2 : 1.4,
      phase: u,
    };
  }
  if (c === "turn")
    return {
      ...nl,
      view: a === 1 ? "front" : "quarter",
      head: a === 1 ? "front" : "quarter",
      legs: [-0.05, 0.05, 0.05, 0.05],
      flow: 1.5,
      phase: a,
    };
  const o = { ...nl, breath: l > 0.35 && l < 0.8 ? 1 : 0, phase: l * ol };
  if (c === "idle") {
    const r = a < 3 || a > 13 ? "side" : a < 5 || a > 11 ? "quarter" : "front";
    return {
      ...o,
      head: r,
      breath: a % 8 > 2 && a % 8 < 7 ? 1 : 0,
      phase: (a / 8) * ol,
      arm: -0.08 + (a > 4 && a < 12 ? 0.12 : 0),
    };
  }
  return o;
}
function Qd(c = { sword: 0, shield: 0, armor: 0 }) {
  const a = new dt(Zt.w * dp, Zt.h * Bu * 2);
  for (const i of Object.keys(ds)) {
    const { row: l, frames: o } = ds[i];
    for (let r = 0; r < o; r++) {
      const u = yp(vp(i, r), c);
      for (let d = 0; d < Zt.h; d++)
        for (let h = 0; h < Zt.w; h++) {
          const g = u.data[d * Zt.w + h];
          if (!g) continue;
          const y = Q(Zt.anchorX * 2 - h, 0, Zt.w - 1),
            b = i === "turn" && r === 2;
          (a.set(r * Zt.w + (b ? y : h), l * Zt.h + d, g),
            a.set(r * Zt.w + (b ? h : y), (l + Bu) * Zt.h + d, g));
        }
    }
  }
  return a.toSurface();
}
const de = {
    guard: { raise: 0.15, lower: 0.11 },
    attack: { duration: 0.62, hit: 0.29, reach: 34 },
    heavy: { duration: 0.88, hit: 0.44, reach: 42 },
    royal: { duration: 1.04, hit: 0.47, reach: 118, travel: 0.42, cooldown: 6 },
    dodge: { duration: 0.34, invuln: 0.22, distance: 58 },
    practice: { approach: 22, restore: 18, hitsToBreak: 2 },
  },
  je = {
    max: 100,
    regen: 26,
    regenGuard: 9,
    lightCost: 12,
    heavyCost: 25,
    dodgeCost: 22,
    royalCost: 35,
    exhaustLock: 30,
    heavyDamage: 2.2,
    heavyKnockback: 175,
  },
  di = {
    window: 0.85,
    steps: 3,
    stepBonus: 1.12,
    finisherBonus: 1.75,
    finisherReach: 18,
    finisherKnockback: 160,
  },
  Mp = [
    { x: I.castleX + 199, kind: "target" },
    { x: I.castleX + 244, kind: "crate" },
    { x: I.castleX - 403, kind: "target" },
    { x: I.castleX - 437, kind: "crate" },
    { x: I.castleX - 773, kind: "crate" },
    { x: I.castleX + 618, kind: "crate" },
    { x: I.castleX + 925, kind: "target" },
    { x: I.castleX - 1245, kind: "target" },
    { x: I.castleX + 1502, kind: "crate" },
  ];
function kp(c) {
  return c.kind === "overlord"
    ? 120
    : c.kind === "commander"
      ? 92
      : c.kind === "brute"
        ? 80
        : 44;
}
function wp(c) {
  return c === "heavy" ? "attack" : c === "dodge" ? "run" : c;
}
class Sp {
  action = null;
  elapsed = 0;
  cooldown = 0;
  direction = 1;
  stamina = je.max;
  comboStep = 0;
  comboTimer = 0;
  held = !1;
  lowering = 0;
  reached = new Set();
  reachedEnemies = new Set();
  onSound = () => {};
  onCombatNoise = () => {};
  onDodge = () => {};
  onExhausted = () => {};
  staminaMult = 1;
  queued = null;
  guardLock = 0;
  get guardRaised() {
    return this.action === "guard" && this.held;
  }
  objects = Mp.map((a) => ({
    ...a,
    damage: 0,
    rest: 0,
    recoil: 0,
    direction: 1,
  }));
  get wave() {
    return this.action !== "royal"
      ? -1
      : (this.elapsed - de.royal.hit) / de.royal.travel;
  }
  get waveDistance() {
    return 20 + Q(this.wave, 0, 1) * (de.royal.reach - 20);
  }
  get maxStamina() {
    return Math.round(je.max * this.staminaMult);
  }
  get exhausted() {
    return this.stamina < je.exhaustLock;
  }
  drainBlockStamina(a) {
    return this.stamina < a
      ? ((this.action = null),
        (this.held = !1),
        (this.guardLock = 0.65),
        this.onSound("guardBreak"),
        !1)
      : ((this.stamina = Math.max(0, this.stamina - a)), !0);
  }
  objectAt(a, i) {
    return this.objects.find(
      (l) =>
        !l.rest &&
        Math.abs(a - l.x) < 14 &&
        i >= -3 &&
        i < (l.kind === "target" ? 41 : 26),
    );
  }
  guard(a, i) {
    ((this.held = a),
      a &&
        this.action === null &&
        ((this.action = "guard"),
        (this.direction = i),
        (this.elapsed = this.lowering = 0),
        this.onSound("guard")));
  }
  affordable(a) {
    return this.stamina < a
      ? ((!this.exhausted || this.stamina < je.exhaustLock) &&
          this.onExhausted(),
        !1)
      : !0;
  }
  strike(a, i, l = de.royal.cooldown) {
    return this.action && this.action !== "guard" && this.action !== "dodge"
      ? de[this.action].duration - this.elapsed <= 0.22 && a !== "royal"
        ? ((this.queued = a), !0)
        : !1
      : (this.action && !(this.action === "guard" && !this.held)) ||
          (a === "royal" && this.cooldown > 0) ||
          (a === "royal" && !this.affordable(je.royalCost)) ||
          (a === "heavy" && !this.affordable(je.heavyCost)) ||
          (a === "attack" && !this.affordable(je.lightCost))
        ? !1
        : (a === "attack"
            ? (this.comboStep =
                this.comboTimer > 0 && this.comboStep < di.steps
                  ? this.comboStep + 1
                  : 1)
            : this.action !== "guard" && (this.comboStep = 0),
          (this.comboTimer = a === "attack" ? di.window : 0),
          (this.action = a),
          (this.direction = i),
          (this.elapsed = 0),
          this.reached.clear(),
          this.reachedEnemies.clear(),
          (this.stamina = Math.max(
            0,
            this.stamina -
              (a === "attack"
                ? je.lightCost
                : a === "heavy"
                  ? je.heavyCost
                  : je.royalCost),
          )),
          a === "royal" && ((this.cooldown = l), this.onSound("charge")),
          !0);
  }
  dodge(a, i) {
    return (this.action && !(this.action === "guard" && !this.held)) ||
      !this.affordable(je.dodgeCost)
      ? !1
      : ((this.action = "dodge"),
        (this.direction = a),
        (this.comboStep = 0),
        (this.comboTimer = 0),
        (this.elapsed = 0),
        this.reached.clear(),
        this.reachedEnemies.clear(),
        (this.stamina = Math.max(0, this.stamina - je.dodgeCost)),
        this.onDodge(a),
        !0);
  }
  reset() {
    ((this.action = null),
      (this.elapsed = 0),
      (this.comboStep = 0),
      (this.comboTimer = 0),
      (this.stamina = this.maxStamina),
      (this.cooldown = 0),
      (this.held = !1),
      (this.queued = null),
      (this.guardLock = 0));
  }
  frame(a) {
    if (!this.action) return 0;
    if (this.action === "guard") {
      const { raise: i, lower: l } = de.guard;
      return this.lowering
        ? Math.max(0, 2 - Math.floor((this.lowering / l) * 3))
        : this.elapsed < i
          ? Math.floor((this.elapsed / i) * 3)
          : 3 + (Math.floor((this.elapsed - i) * 6) % (a - 3));
    }
    return Math.min(
      a - 1,
      Math.floor((this.elapsed * a) / de[this.action].duration),
    );
  }
  update(a, i, l, o, r = 24, u = 55, d = de.royal.cooldown) {
    const h = d;
    ((this.cooldown = Math.max(0, this.cooldown - a)),
      (this.comboTimer = Math.max(0, this.comboTimer - a)),
      this.comboTimer === 0 && this.action !== "attack" && (this.comboStep = 0),
      (this.guardLock = Math.max(0, this.guardLock - a)));
    const g = this.action === "guard" && this.held ? je.regenGuard : je.regen;
    this.action !== "royal" &&
      (this.stamina = Math.min(this.maxStamina, this.stamina + g * a));
    for (const w of this.objects)
      ((w.recoil = Math.max(0, w.recoil - a)),
        w.rest > 0 &&
          ((w.rest = Math.max(0, w.rest - a)), w.rest || (w.damage = 0)));
    if (this.action === null) return;
    const y = this.elapsed;
    if (((this.elapsed += a), this.action === "guard")) {
      (this.held
        ? (this.lowering = 0)
        : this.elapsed >= de.guard.raise + 0.06 && (this.lowering += a),
        this.lowering >= de.guard.lower && (this.action = null));
      return;
    }
    if (this.action === "dodge") {
      this.elapsed >= de.dodge.duration && (this.action = null);
      return;
    }
    const b = de[this.action],
      p = this.action === "royal",
      M = this.action === "heavy";
    if (
      (y < b.hit &&
        this.elapsed >= b.hit &&
        (this.onSound(p ? "wave" : "sword"), this.onCombatNoise()),
      this.elapsed >= b.hit && y < b.hit + (p ? de.royal.travel : 0.09))
    ) {
      const w = !p && !M && this.comboStep >= di.steps;
      let T = p ? this.waveDistance : M ? de.heavy.reach : b.reach;
      w && (T += di.finisherReach);
      const D = p
          ? u
          : M
            ? r * je.heavyDamage
            : r *
              (w
                ? di.finisherBonus
                : Math.pow(di.stepBonus, Math.max(0, this.comboStep - 1))),
        B = p ? 175 : M ? je.heavyKnockback : w ? di.finisherKnockback : 110;
      for (const A of this.objects) {
        const _ = (A.x - i) * this.direction;
        A.rest ||
          _ < -4 ||
          _ > T ||
          this.reached.has(A) ||
          (this.reached.add(A),
          (A.recoil = 0.48),
          (A.direction = this.direction),
          A.kind === "crate" &&
            ((A.damage += p ? de.practice.hitsToBreak : M ? 2 : 1),
            A.damage >= de.practice.hitsToBreak &&
              (A.rest = de.practice.restore)),
          this.onSound(A.rest ? "break" : "hit"));
      }
      if (o)
        for (const A of o.list) {
          if (A.dead || this.reachedEnemies.has(A.id)) continue;
          const _ = (A.x - i) * this.direction;
          if (_ < -8 || _ > T + 8) continue;
          this.reachedEnemies.add(A.id);
          const V = !p && (w ? Math.random() < 0.35 : Math.random() < 0.08);
          (o.damageEnemy(A, V ? Math.round(D * 1.4) : D, this.direction, p, B),
            V && o.addPopup(A.x, kp(A), "CRIT!", "#ffd85a"));
        }
    }
    if (this.elapsed >= b.duration) {
      if (((this.action = null), this.queued)) {
        const w = this.queued;
        if (((this.queued = null), this.strike(w, l, k()))) return;
      }
      this.held && this.guard(!0, l);
    }
    function k() {
      return h;
    }
  }
  refillStamina() {
    this.stamina = this.maxStamina;
  }
}
const xp = { walk: 20.5, run: 47 },
  yu = 5;
class Tp {
  clip = "stand";
  frame = 0;
  phase = 0;
  still = 0;
  update(a, i, l, o) {
    if (o.action)
      return (
        (this.clip = wp(o.action) ?? "idle"),
        (this.frame = o.frame(ds[this.clip].frames)),
        (this.still = 0),
        !1
      );
    if (i.turnLeft > 0) {
      this.clip = "turn";
      const d = 1 - i.turnLeft / Da.turnTime;
      return (
        (this.frame = 2 - Math.min(2, Math.floor(d * 3))),
        (this.phase = 0),
        (this.still = 0),
        !1
      );
    }
    if (i.moving) {
      const d = i.running ? "run" : "walk",
        h = this.clip !== "walk" && this.clip !== "run";
      ((this.clip = d), (this.still = 0), h && (this.phase = 0.1));
      const g = Math.floor(this.phase * 2);
      this.phase += l / xp[d];
      const y = Math.floor(this.phase * 2) !== g;
      return (
        (this.phase %= 1),
        (this.frame = Math.floor(this.phase * ds[d].frames)),
        y
      );
    }
    this.still += a;
    const r = ds.idle.frames / 5,
      u = this.still % (yu + r);
    return (
      (this.clip = u < yu ? "stand" : "idle"),
      (this.frame =
        this.clip === "stand"
          ? Math.floor(u * 6) % ds.stand.frames
          : Math.min(ds.idle.frames - 1, Math.floor((u - yu) * 5))),
      !1
    );
  }
}
const _u = {
    sword: [
      { name: "Iron Blade", desc: "24 dmg / 55 wave", cost: {}, workshop: 0 },
      {
        name: "Tempered Steel",
        desc: "34 dmg / 76 wave",
        cost: { coins: 22, wood: 6, stone: 8 },
        workshop: 1,
      },
      {
        name: "Sunforged Blade",
        desc: "46 dmg / 102 wave",
        cost: { coins: 45, wood: 10, stone: 18 },
        workshop: 1,
      },
      {
        name: "Royal Runeblade",
        desc: "62 dmg / 132 wave",
        cost: { coins: 85, wood: 14, stone: 30 },
        workshop: 2,
      },
    ],
    shield: [
      { name: "Oak Buckler", desc: "75% block / 3 poise", cost: {}, workshop: 0 },
      {
        name: "Iron Kite",
        desc: "82% block / 5 poise",
        cost: { coins: 20, wood: 10, stone: 6 },
        workshop: 1,
      },
      {
        name: "Gilded Bulwark",
        desc: "88% block / 7 poise",
        cost: { coins: 42, wood: 14, stone: 16 },
        workshop: 1,
      },
      {
        name: "Royal Aegis",
        desc: "94% block / 10 poise",
        cost: { coins: 75, wood: 18, stone: 28 },
        workshop: 2,
      },
    ],
    armor: [
      {
        name: "Padded Gambeson",
        desc: "100 HP / 0% resist",
        cost: {},
        workshop: 0,
      },
      {
        name: "Studded Leather Harness",
        desc: "130 HP / 12% resist",
        cost: { coins: 25, stone: 10, food: 6 },
        workshop: 1,
      },
      {
        name: "Chainmail & Plate Hauberk",
        desc: "160 HP / 22% resist",
        cost: { coins: 50, stone: 20, food: 10 },
        workshop: 1,
      },
      {
        name: "Sovereign Royal Plate",
        desc: "195 HP / 32% resist",
        cost: { coins: 90, stone: 34, food: 15 },
        workshop: 2,
      },
    ],
    mastery: [
      { name: "Royal Strike I", desc: "6.0s cooldown", cost: {}, workshop: 0 },
      {
        name: "Royal Strike II",
        desc: "5.0s cooldown",
        cost: { coins: 24, food: 10 },
        workshop: 1,
      },
      {
        name: "Royal Strike III",
        desc: "4.0s cooldown",
        cost: { coins: 48, food: 16, stone: 10 },
        workshop: 1,
      },
      {
        name: "Royal Strike IV",
        desc: "3.2s cooldown",
        cost: { coins: 80, food: 22, stone: 20 },
        workshop: 2,
      },
    ],
  },
  Ap = [24, 34, 46, 62],
  Ep = [55, 76, 102, 132],
  Rp = [0.75, 0.82, 0.88, 0.94],
  Cp = [3, 5, 7, 10],
  dd = [100, 130, 160, 195],
  Dp = [0, 0.12, 0.22, 0.32],
  Np = [6, 5, 4, 3.2];
class qo {
  sword = 0;
  shield = 0;
  armor = 0;
  mastery = 0;
  hp = dd[0];
  hurtTimer = 0;
  invuln = 0;
  respawnTimer = 0;
  poiseUsed = 0;
  regenDelay = 0;
  visualVersion = 0;
  cores = 0;
  static MAX_CORES = 3;
  get maxHp() {
    return dd[this.armor] + this.cores * 14;
  }
  get swordDamage() {
    return Ap[this.sword];
  }
  get waveDamage() {
    return Ep[this.sword];
  }
  get blockReduction() {
    return Rp[this.shield];
  }
  get maxPoise() {
    return Cp[this.shield];
  }
  get armorResist() {
    return Dp[this.armor];
  }
  get royalCooldown() {
    return Math.max(2.2, Np[this.mastery] - this.cores * 0.25);
  }
  grantCore() {
    return this.cores >= qo.MAX_CORES
      ? !1
      : (this.cores++, (this.hp = Math.min(this.maxHp, this.hp + 14)), !0);
  }
  get dead() {
    return this.respawnTimer > 0;
  }
  tier(a) {
    return this[a];
  }
  nextTier(a) {
    return _u[a][this[a] + 1] ?? null;
  }
  upgrade(a, i, l) {
    const o = this.nextTier(a);
    if (!o || i < o.workshop || !l(o.cost)) return !1;
    const r = this.maxHp;
    return (
      this[a]++,
      a === "armor" &&
        (this.hp = Math.min(this.maxHp, this.hp + (this.maxHp - r))),
      a !== "mastery" && this.visualVersion++,
      !0
    );
  }
  takeDamage(a, i) {
    if (this.dead || this.invuln > 0)
      return { lost: 0, blocked: !1, killed: !1 };
    if (((this.regenDelay = 4.5), i && this.poiseUsed < this.maxPoise)) {
      this.poiseUsed++;
      const o = Math.max(1, Math.round(a * (1 - this.blockReduction)));
      return (
        (this.hp = Math.max(1, this.hp - o)),
        (this.invuln = 0.45),
        { lost: o, blocked: !0, killed: !1 }
      );
    }
    const l = Math.max(1, Math.round(a * (1 - this.armorResist)));
    return (
      (this.hp = Math.max(0, this.hp - l)),
      (this.hurtTimer = 0.35),
      (this.invuln = 0.85),
      this.hp <= 0
        ? ((this.respawnTimer = 2.6), { lost: l, blocked: !1, killed: !0 })
        : { lost: l, blocked: !1, killed: !1 }
    );
  }
  update(a, i, l) {
    if (
      ((this.hurtTimer = Math.max(0, this.hurtTimer - a)),
      (this.invuln = Math.max(0, this.invuln - a)),
      (this.regenDelay = Math.max(0, this.regenDelay - a)),
      this.poiseUsed > 0 &&
        this.regenDelay <= 0 &&
        (this.poiseUsed = Math.max(0, this.poiseUsed - a * 1.5)),
      this.respawnTimer > 0)
    )
      return (
        (this.respawnTimer = Math.max(0, this.respawnTimer - a)),
        this.respawnTimer === 0
          ? ((this.hp = this.maxHp),
            (this.invuln = 2),
            (this.poiseUsed = 0),
            !0)
          : !1
      );
    if (this.hp < this.maxHp && this.regenDelay <= 0) {
      const o = i && !l ? 8 : l ? 1.5 : 3.5;
      this.hp = Math.min(this.maxHp, this.hp + o * a);
    }
    return !1;
  }
  restore(a) {
    if (!a) return;
    const i = (o) =>
        typeof o == "number" && Number.isInteger(o) ? Q(o, 0, 3) : 0,
      l = `${this.sword}:${this.shield}:${this.armor}`;
    ((this.sword = i(a.sword)),
      (this.shield = i(a.shield)),
      (this.armor = i(a.armor)),
      (this.mastery = i(a.mastery)),
      (this.cores =
        typeof a.cores == "number" && Number.isInteger(a.cores)
          ? Q(a.cores, 0, qo.MAX_CORES)
          : 0),
      (this.hp =
        typeof a.hp == "number" && Number.isFinite(a.hp) && a.hp > 0
          ? Q(Math.round(a.hp), 1, this.maxHp)
          : this.maxHp),
      (this.respawnTimer = 0),
      (this.invuln = 0),
      l !== `${this.sword}:${this.shield}:${this.armor}` &&
        this.visualVersion++);
  }
  snapshot() {
    return {
      hp: Math.round(this.hp),
      sword: this.sword,
      shield: this.shield,
      armor: this.armor,
      mastery: this.mastery,
      cores: this.cores,
    };
  }
}
class Op {
  controller = new ep();
  animator = new Tp();
  combat = new Sp();
  stats = new qo();
  practice = null;
  chasedEnemy = null;
  pose = null;
  previousRow = -1;
  previousFrame = -1;
  previousVisual = -1;
  dashActive = !1;
  onFootstep = () => {};
  constructor() {
    this.combat.onDodge = (a) => {
      ((this.controller.turnLeft = 0),
        this.controller.moveTo(
          Q(
            this.controller.x + a * de.dodge.distance,
            I.minX + Da.margin,
            I.width - Da.margin,
          ),
          !0,
        ),
        (this.controller.running = !0),
        (this.dashActive = !0),
        (this.stats.invuln = Math.max(this.stats.invuln, de.dodge.invuln)),
        (this.practice = null),
        (this.chasedEnemy = null));
    };
  }
  get x() {
    return this.controller.x;
  }
  get guarding() {
    return this.combat.action === "guard";
  }
  moveTo(a, i, l = null, o = null) {
    if (this.stats.dead) return this.x;
    if (((this.practice = l), (this.chasedEnemy = o), o)) {
      const r = o.x < this.x ? -1 : 1;
      ((a = Math.abs(o.x - this.x) <= 26 ? this.x : o.x - r * 24),
        a === this.x && this.controller.face(o.x));
    } else if (l) {
      const r = l.x < this.x ? -1 : 1;
      ((a =
        Math.abs(l.x - this.x) <= de.practice.approach
          ? this.x
          : l.x - r * de.practice.approach),
        a === this.x && this.controller.face(l.x));
    }
    return this.controller.moveTo(a, i);
  }
  guard(a) {
    if (this.stats.dead) {
      this.combat.guard(!1, this.controller.facing);
      return;
    }
    this.combat.guard(a, this.controller.facing);
  }
  strike(a) {
    if (this.stats.dead) return !1;
    const i = this.combat.strike(
      a,
      this.controller.facing,
      this.stats.royalCooldown,
    );
    return (i && ((this.practice = null), (this.chasedEnemy = null)), i);
  }
  dodge() {
    if (this.stats.dead) return !1;
    const a = this.combat.dodge(this.controller.facing, this.controller.facing);
    return (a && ((this.practice = null), (this.chasedEnemy = null)), a);
  }
  update(a, i) {
    const l = this.controller;
    if (this.stats.dead) {
      ((l.locked = !0),
        (l.target = null),
        (this.practice = null),
        (this.chasedEnemy = null),
        (this.dashActive = !1),
        this.combat.reset());
      return;
    }
    if (this.chasedEnemy)
      if (this.chasedEnemy.dead) ((this.chasedEnemy = null), (l.target = null));
      else {
        const r = this.chasedEnemy.x - this.x;
        Math.abs(r) <= 28
          ? (l.face(this.chasedEnemy.x),
            (l.target = null),
            l.turnLeft || (this.strike("attack"), (this.chasedEnemy = null)))
          : l.moveTo(this.chasedEnemy.x - Math.sign(r) * 22, !0);
      }
    (this.combat.update(
      a,
      this.x,
      l.facing,
      i,
      this.stats.swordDamage,
      this.stats.waveDamage,
    ),
      this.dashActive &&
        this.combat.action === null &&
        ((this.dashActive = !1), (l.target = null)),
      (l.locked =
        this.combat.action !== null && this.combat.action !== "dodge"));
    const o = l.update(a);
    (this.practice &&
      !l.locked &&
      !l.turnLeft &&
      l.target === null &&
      (this.practice.rest || this.strike("attack"), (this.practice = null)),
      this.animator.update(a, l, o, this.combat) && this.onFootstep(l.running));
  }
  draw(a, i, l, o, r) {
    const { clip: u, frame: d } = this.animator,
      h = this.combat.action ? this.combat.direction : this.controller.facing,
      g = ds[u].row + (h < 0 ? Bu : 0),
      y =
        this.previousRow !== g ||
        this.previousFrame !== d ||
        this.previousVisual !== this.stats.visualVersion;
    if ((this.pose || (this.pose = ms(Zt.w, Zt.h)), y)) {
      const b = Ua(this.pose);
      (b.clearRect(0, 0, Zt.w, Zt.h),
        b.drawImage(i, d * Zt.w, g * Zt.h, Zt.w, Zt.h, 0, 0, Zt.w, Zt.h),
        (this.previousRow = g),
        (this.previousFrame = d),
        (this.previousVisual = this.stats.visualVersion));
    }
    if (this.stats.dead) {
      ((a.globalAlpha = 0.45),
        a.drawImage(
          r.lit(this.pose, "knight", y),
          l - Zt.anchorX,
          o - Zt.h + 7,
        ),
        (a.globalAlpha = 1));
      return;
    }
    (this.stats.invuln > 0 &&
      Math.floor(this.stats.invuln * 18) % 2 === 0 &&
      this.stats.hurtTimer > 0 &&
      (a.globalAlpha = 0.65),
      a.drawImage(r.lit(this.pose, "knight", y), l - Zt.anchorX, o - Zt.h + 1),
      (a.globalAlpha = 1));
  }
}
class zp {
  arrows = [];
  fire(a) {
    const i = a.target.x - a.fromX,
      l = Math.max(18, Math.abs(i)),
      o = Math.min(0.82, Math.max(0.2, l / 285)),
      r = 260,
      u = i / o,
      d = (16 - a.fromY - 0.5 * r * o * o) / o;
    (this.arrows.length > 40 && this.arrows.shift(),
      this.arrows.push({
        x: a.fromX,
        y: a.fromY,
        vx: u,
        vy: d,
        damage: a.damage,
        age: 0,
        facing: i >= 0 ? 1 : -1,
      }));
  }
  update(a, i) {
    for (let o = this.arrows.length - 1; o >= 0; o--) {
      const r = this.arrows[o];
      ((r.age += a), (r.x += r.vx * a), (r.y += r.vy * a), (r.vy -= 260 * a));
      let u = null;
      for (const d of i.list)
        if (!d.dead && Math.abs(d.x - r.x) <= 14 && r.y >= 0 && r.y <= 44) {
          u = d;
          break;
        }
      u
        ? (i.damageEnemy(u, r.damage, r.facing, !1, 40),
          this.arrows.splice(o, 1))
        : (r.y <= 0 || r.age >= 1.6) && this.arrows.splice(o, 1);
    }
  }
  clear() {
    this.arrows.length = 0;
  }
}
const jt = {
  initial: { wood: 24, stone: 12, food: 18 },
  baseCap: { wood: 80, stone: 60, food: 60 },
  castleCapBonus: { wood: 30, stone: 25, food: 20 },
  storageCapBonus: { wood: 60, stone: 50, food: 50 },
  yields: {
    lumber: [5, 8, 12],
    quarry: [4, 7, 10],
    farmFood: [5, 8, 12],
    farmDawnCoins: [6, 11, 18],
  },
  dawnBaseCoins: 12,
  dawnWaveCoins: 6,
  basePop: 6,
  popPerCastleLevel: 4,
  popPerFarmLevel: 2,
  maxPopHardCap: 24,
};
function Hp(c, a, i) {
  const l = [];
  return (
    (c.coins ?? 0) > a && l.push(`${(c.coins ?? 0) - a} Coins`),
    (c.wood ?? 0) > i.wood && l.push(`${(c.wood ?? 0) - i.wood} Wood`),
    (c.stone ?? 0) > i.stone && l.push(`${(c.stone ?? 0) - i.stone} Stone`),
    (c.food ?? 0) > i.food && l.push(`${(c.food ?? 0) - i.food} Food`),
    l.length ? `Need ${l.join(", ")}` : ""
  );
}
class jp {
  constructor(a) {
    this.kingdom = a;
  }
  kingdom;
  bag = { ...jt.initial };
  caps = { ...jt.baseCap };
  get coins() {
    return this.kingdom.coins;
  }
  get wood() {
    return this.bag.wood;
  }
  get stone() {
    return this.bag.stone;
  }
  get food() {
    return this.bag.food;
  }
  get capacity() {
    return this.caps;
  }
  updateCaps(a, i) {
    const l = Math.max(0, a - 1);
    ((this.caps.wood =
      jt.baseCap.wood +
      l * jt.castleCapBonus.wood +
      i * jt.storageCapBonus.wood),
      (this.caps.stone =
        jt.baseCap.stone +
        l * jt.castleCapBonus.stone +
        i * jt.storageCapBonus.stone),
      (this.caps.food =
        jt.baseCap.food +
        l * jt.castleCapBonus.food +
        i * jt.storageCapBonus.food),
      (this.bag.wood = Q(this.bag.wood, 0, this.caps.wood)),
      (this.bag.stone = Q(this.bag.stone, 0, this.caps.stone)),
      (this.bag.food = Q(this.bag.food, 0, this.caps.food)));
  }
  canAfford(a) {
    return (
      this.kingdom.coins >= (a.coins ?? 0) &&
      this.bag.wood >= (a.wood ?? 0) &&
      this.bag.stone >= (a.stone ?? 0) &&
      this.bag.food >= (a.food ?? 0)
    );
  }
  missing(a) {
    return Hp(a, this.kingdom.coins, this.bag);
  }
  spend(a) {
    return this.canAfford(a)
      ? (a.coins && this.kingdom.spendCoins(a.coins),
        a.wood && (this.bag.wood = Math.max(0, this.bag.wood - a.wood)),
        a.stone && (this.bag.stone = Math.max(0, this.bag.stone - a.stone)),
        a.food && (this.bag.food = Math.max(0, this.bag.food - a.food)),
        !0)
      : !1;
  }
  addCoins(a) {
    a > 0 && this.kingdom.addCoins(Math.floor(a));
  }
  deposit(a, i) {
    if (i <= 0) return 0;
    const l = this.bag[a];
    return (
      (this.bag[a] = Q(l + Math.floor(i), 0, this.caps[a])),
      this.bag[a] - l
    );
  }
  restore(a, i = 1) {
    if (!a) {
      const o = Math.max(0, i - 1);
      this.bag = {
        wood: Q(jt.initial.wood + o * 12, 0, this.caps.wood),
        stone: Q(jt.initial.stone + o * 10, 0, this.caps.stone),
        food: Q(jt.initial.food + o * 8, 0, this.caps.food),
      };
      return;
    }
    const l = (o, r, u) =>
      typeof o == "number" && Number.isFinite(o) && o >= 0
        ? Q(Math.floor(o), 0, u)
        : r;
    this.bag = {
      wood: l(a.wood, jt.initial.wood, this.caps.wood),
      stone: l(a.stone, jt.initial.stone, this.caps.stone),
      food: l(a.food, jt.initial.food, this.caps.food),
    };
  }
  snapshot() {
    return { wood: this.bag.wood, stone: this.bag.stone, food: this.bag.food };
  }
}
const qe = {
    imp: {
      kind: "imp",
      label: "Ash Imp",
      role: "swarm",
      maxHp: 34,
      speed: 62,
      damage: 6,
      wallDamage: 7,
      resistance: 0,
      knockbackResist: 0,
      reach: 18,
      attackPeriod: 0.85,
      bounty: 3,
      width: 30,
      height: 30,
      emergeSeconds: 0.85,
    },
    raider: {
      kind: "raider",
      label: "Hell Raider",
      role: "breacher",
      maxHp: 84,
      speed: 40,
      damage: 13,
      wallDamage: 18,
      resistance: 0.14,
      knockbackResist: 0.3,
      reach: 25,
      attackPeriod: 1.15,
      bounty: 6,
      width: 44,
      height: 54,
      emergeSeconds: 1.15,
      stomps: !0,
    },
    brute: {
      kind: "brute",
      label: "Infernal Brute",
      role: "siege",
      maxHp: 215,
      speed: 24,
      damage: 22,
      wallDamage: 44,
      resistance: 0.3,
      knockbackResist: 0.72,
      reach: 32,
      attackPeriod: 1.7,
      bounty: 12,
      width: 62,
      height: 76,
      emergeSeconds: 1.55,
      smash: !0,
      stomps: !0,
    },
    stalker: {
      kind: "stalker",
      label: "Cinder Stalker",
      role: "flanker",
      maxHp: 46,
      speed: 92,
      damage: 9,
      wallDamage: 5,
      resistance: 0.05,
      knockbackResist: 0.1,
      reach: 18,
      attackPeriod: 0.7,
      bounty: 5,
      width: 34,
      height: 46,
      emergeSeconds: 0.8,
      bypass: !0,
    },
    commander: {
      kind: "commander",
      label: "Infernal Commander",
      role: "commander",
      maxHp: 320,
      speed: 30,
      damage: 26,
      wallDamage: 36,
      resistance: 0.22,
      knockbackResist: 0.5,
      reach: 34,
      attackPeriod: 1.5,
      bounty: 25,
      width: 70,
      height: 88,
      emergeSeconds: 1.8,
      smash: !0,
      stomps: !0,
      elite: !0,
      roars: !0,
    },
    warlock: {
      kind: "warlock",
      label: "Abyssal Warlock",
      role: "support",
      maxHp: 70,
      speed: 24,
      damage: 10,
      wallDamage: 6,
      resistance: 0.1,
      knockbackResist: 0.15,
      reach: 30,
      attackPeriod: 2.2,
      bounty: 26,
      width: 44,
      height: 58,
      emergeSeconds: 1.3,
      support: !0,
    },
    overlord: {
      kind: "overlord",
      label: "The Abyssal Overlord",
      role: "commander",
      maxHp: 950,
      speed: 20,
      damage: 26,
      wallDamage: 60,
      resistance: 0.35,
      knockbackResist: 0.92,
      reach: 62,
      attackPeriod: 2.6,
      bounty: 220,
      width: 118,
      height: 128,
      emergeSeconds: 2.6,
      smash: !0,
      stomps: !0,
      elite: !0,
      roars: !0,
      boss: !0,
    },
  },
  Bp = { small: 1.6, medium: 1, large: 0.85, ancient: 0.55 },
  fa = [
    { id: "rift_w1", x: PORTAL_WEST_X, side: "west", size: "large" },
    { id: "rift_e1", x: PORTAL_EAST_X, side: "east", size: "large" },
  ],
  Ca = {
    dormantEnd: 17,
    awakeningEnd: 18.2,
    openingEnd: 19.5,
    closingEnd: 6.4,
    retreatHour: 4.9,
  };
const riftIdFor = (id) =>
  typeof id != "string" || !id
    ? id
    : id === "rift_abyss" || id.startsWith("rift_w") || id === "west"
      ? "rift_w1"
      : "rift_e1";
function Kd(c) {
  return c >= Ca.openingEnd || c < Ca.retreatHour
    ? "active"
    : c >= Ca.retreatHour && c < Ca.closingEnd
      ? "closing"
      : c >= Ca.closingEnd && c < Ca.dormantEnd
        ? "dormant"
        : c >= Ca.dormantEnd && c < Ca.awakeningEnd
          ? "awakening"
          : "opening";
}
const Zd = {
    scout: "Scout Raid",
    swarm: "Swarm Assault",
    westSiege: "Western Siege",
    eastSiege: "Eastern Siege",
    twoFront: "Two-Front Assault",
    heavy: "Heavy Siege",
    commander: "Commander Invasion",
    abyssal: "Abyssal Awakening",
  },
  We = {
    story: { label: "Story", budget: 0.8, damage: 0.85, recovery: 1.5 },
    kingdom: { label: "Kingdom", budget: 1, damage: 1, recovery: 1 },
    infernal: { label: "Infernal", budget: 1.2, damage: 1.15, recovery: 0.75 },
  };
function _p(c, a) {
  if (c <= 2) return "scout";
  const i = (c * 37 + a * 11) % 100;
  return c >= 10 && i >= 97
    ? "abyssal"
    : c >= 7 && i >= 88
      ? "commander"
      : c >= 6 && i >= 70
        ? "twoFront"
        : c >= 5 && i >= 58
          ? "heavy"
          : i >= 38
            ? "swarm"
            : i >= 19
              ? "westSiege"
              : "eastSiege";
}
const vu = (c) => Array.from({ length: c }, () => "imp");
function md(c, a, i = "kingdom") {
  const l = Math.max(1, Math.round(c + (a - 1) * 1.3));
  let o = 1,
    r = vu(3);
  if (c <= 2) ((o = 1), (r = vu(c === 1 ? 3 : 4)));
  else if (c <= 4)
    ((o = 2), (r = ["imp", "imp", "raider", "imp", "raider", "imp"]));
  else if (c <= 6)
    ((o = 3),
      (r = [
        "imp",
        "imp",
        "raider",
        "raider",
        "imp",
        "raider",
        "brute",
        "imp",
        "raider",
        "imp",
      ]));
  else {
    o = 4;
    const p = Math.min(4, 2 + Math.floor((l - 7) / 3)),
      M = Math.min(8, 4 + Math.floor((l - 7) / 2)),
      k = Math.min(6, 3 + Math.floor((l - 7) / 2));
    r = [
      ...vu(k),
      ...Array.from({ length: M }, () => "raider"),
      ...Array.from({ length: p }, () => "brute"),
    ];
  }
  const u = [...r];
  (c >= 4 && u.push("stalker", "stalker"),
    c >= 5 && u.push("warlock"),
    c >= 7 && u.push("commander"));
  const h = Math.max(3, Math.round(18 * We[i].budget)),
    g = _p(c, a),
    first = g === "eastSiege" || (g !== "westSiege" && c % 2 === 0) ? "rift_e1" : "rift_w1",
    y = [first, first === "rift_w1" ? "rift_e1" : "rift_w1"].slice(0, Math.min(o, fa.length));
  return {
    riftIds: y,
    composition: u.slice(0, h),
    siegeType: g,
  };
}
function gd(c) {
  const a = c.composition.length,
    i = Math.max(1, Math.round(a * 0.34)),
    l = Math.max(1, Math.round(a * 0.66));
  return {
    awakening: c.composition.slice(0, i),
    assault: c.composition.slice(i, l),
    siege: c.composition.slice(l),
  };
}
function pd(c, a, i) {
  switch (c) {
    case "dormant":
      return a < 0.13 ? "dormant" : "recovery";
    case "awakening":
      return a < 0.25 ? "vibration" : "crackPropagation";
    case "opening":
      return a < 0.45
        ? "partialOpening"
        : a < 0.62
          ? "lavaExposure"
          : "fireEruption";
    case "active":
      return i ? "demonEmergence" : a < 0.9 ? "fireEruption" : "activeInvasion";
    case "closing":
      return a > 0.4 ? "cooling" : "closing";
  }
}
const Up = {
    dormant: 0.1,
    awakening: 0.42,
    opening: 0.82,
    active: 1,
    closing: 0.3,
  },
  qp = {
    dormant: 0.1,
    awakening: 0.45,
    opening: 0.85,
    active: 1,
    closing: 0.28,
  },
  Ne = (c, a) => c + Math.random() * (a - c);
class Xp {
  states = new Map();
  open = new Map();
  glow = new Map();
  tremor = new Map();
  scorch = new Map();
  rumbleTimer = 0;
  crackTimer = 0;
  lastLifecycle = "dormant";
  lastStages = new Map();
  spawningFlag = !1;
  setSpawning(a) {
    this.spawningFlag = a;
  }
  gates = new Set();
  shakePower = 0;
  darkness = 0;
  growth = 0;
  setDarkness(day, besieged, snap = !1) {
    this.darkness = Q((day - 1) / 9 + (besieged ? 0.1 : 0), 0, 1);
    snap && (this.growth = this.darkness);
  }
  onSound = () => {};
  constructor() {
    for (const a of fa)
      (this.states.set(a.id, "dormant"),
        this.open.set(a.id, 0.1),
        this.glow.set(a.id, 0.1),
        this.tremor.set(a.id, 0),
        this.scorch.set(a.id, 0),
        this.lastStages.set(a.id, "dormant"));
  }
  requestShake(a) {
    this.shakePower = Math.min(1, Math.max(this.shakePower, a));
  }
  get shake() {
    return this.shakePower;
  }
  get skyDarken() {
    let a = 0;
    for (const i of fa)
      this.gates.has(i.id) && (a = Math.max(a, this.glow.get(i.id) ?? 0));
    return Q(a * 0.5, 0, 1);
  }
  scorchAt(a) {
    let i = 0;
    for (const l of fa) {
      const o = this.open.get(l.id) ?? 0;
      if (o < 0.3) continue;
      const r = l.size === "large" ? 74 : l.size === "medium" ? 56 : 40,
        u = Math.abs(a - l.x);
      u < r && (i = Math.max(i, o * (1 - u / r)));
    }
    return Q(i, 0, 1);
  }
  activeGates() {
    return fa.filter((a) => this.gates.has(a.id));
  }
  byId(a) {
    const l = riftIdFor(a);
    return fa.find((i) => i.id === l);
  }
  erupt(a, i, l) {
    const o = a.size === "large" ? 26 : a.size === "medium" ? 20 : 14,
      r = a.x + ((l % 3) - 1) * o * 0.55,
      u =
        i === "brute"
          ? 1
          : i === "commander"
            ? 1.1
            : i === "raider"
              ? 0.7
              : 0.45;
    for (let d = 0; d < 14; d++) this.spawn(a, "flame", u);
    for (let d = 0; d < 10; d++) this.spawn(a, "ember", u);
    for (let d = 0; d < 5; d++) this.spawn(a, "debris", u);
    for (let d = 0; d < 4; d++) this.spawn(a, "smoke", u);
    if (i === "commander") for (let d = 0; d < 8; d++) this.spawn(a, "ash", u);
    return (
      i === "brute" || i === "commander"
        ? this.requestShake(0.85)
        : i === "raider" && this.requestShake(0.4),
      r
    );
  }
  spawn(a, i, l) {
    const o = this.particles[i];
    o.length >= Gp[i] && o.shift();
    const r = Math.round((a.size === "large" ? 34 : a.size === "medium" ? 27 : 19) * (1 + this.growth * 0.6)),
      u = i === "debris" ? 2 : i === "ember" ? Ne(-60 - this.growth * 70, -2) : -2;
    o.push({
      x: a.x + Ne(-r, r),
      y: u,
      vx:
        (i === "debris"
          ? Ne(-34, 34)
          : i === "ash"
            ? Ne(-4, 4)
            : i === "smoke"
              ? Ne(-7, 7)
              : Ne(-16, 16)) *
        (0.7 + l * 0.5),
      vy:
        i === "debris"
          ? -Ne(120, 230)
          : i === "smoke"
            ? -Ne(10, 22)
            : i === "ash"
              ? -Ne(5, 15)
              : -Ne(30, 72) * (0.6 + l),
      age: 0,
      life:
        i === "debris"
          ? Ne(0.6, 1)
          : i === "ash"
            ? Ne(2.4, 4)
            : i === "smoke"
              ? Ne(1.4, 2.4)
              : i === "flame"
                ? Ne(0.4, 0.9)
                : Ne(0.6, 1.2),
      kind: i,
      size: i === "smoke" ? Math.round(Ne(2, 4)) : 1,
    });
  }
  particles = { ember: [], smoke: [], debris: [], flame: [], ash: [] };
  update(a, i, l) {
    this.growth += (this.darkness - this.growth) * Math.min(1, a * 0.6);
    const o = Kd(i);
    (o !== this.lastLifecycle &&
      (o === "awakening" && this.onSound("rumble"),
      o === "opening" && this.onSound("crack"),
      o === "active" && this.onSound("riftOpen"),
      o === "closing" && this.onSound("riftClose"),
      (this.lastLifecycle = o)),
      l || this.gates.clear());
    for (const r of fa) {
      const u = this.gates.has(r.id),
        d = o === "active" && !u ? "opening" : o;
      this.states.set(r.id, d);
      const h = Up[d],
        g = qp[d],
        y = (d === "awakening" || d === "closing" ? 0.5 : 1.6) * Bp[r.size];
      (this.open.set(
        r.id,
        Q(
          (this.open.get(r.id) ?? 0) + (h - (this.open.get(r.id) ?? 0)) * y * a,
          0,
          1,
        ),
      ),
        this.glow.set(
          r.id,
          Q(
            (this.glow.get(r.id) ?? 0) +
              (g - (this.glow.get(r.id) ?? 0)) * y * a,
            0,
            1,
          ),
        ));
      const p =
        d === "awakening" || d === "opening"
          ? d === "opening"
            ? 1
            : 0.55
          : d === "active"
            ? 0.35
            : 0;
      this.tremor.set(
        r.id,
        Q(
          (this.tremor.get(r.id) ?? 0) +
            (p - (this.tremor.get(r.id) ?? 0)) * 2 * a,
          0,
          1,
        ),
      );
      const M = d === "active" ? 1 : d === "opening" ? 0.55 : 0,
        k = d === "dormant" ? 0.05 : d === "closing" ? 0.12 : 0.4;
      this.scorch.set(
        r.id,
        Q(
          (this.scorch.get(r.id) ?? 0) +
            (M - (this.scorch.get(r.id) ?? 0)) * k * a,
          0,
          1,
        ),
      );
      const w = pd(d, this.open.get(r.id) ?? 0, this.spawningFlag && u);
      w !== this.lastStages.get(r.id) &&
        (w === "crackPropagation" && this.onSound("crack"),
        w === "lavaExposure" && this.onSound("rumble"),
        w === "fireEruption" &&
          this.lastStages.get(r.id) === "lavaExposure" &&
          this.onSound("fireErupt"),
        this.lastStages.set(r.id, w));
      const T = this.glow.get(r.id) ?? 0;
      (T > 0.2 && Math.random() < a * (8 + T * 26) && this.spawn(r, "ember", T),
        T > 0.45 &&
          Math.random() < a * (2 + T * 7) &&
          this.spawn(r, "flame", T),
        T > 0.35 &&
          Math.random() < a * (1.5 + T * 5) &&
          this.spawn(r, "smoke", T),
        T > 0.5 &&
          Math.random() < a * (0.6 + T * 2) &&
          this.spawn(r, "ash", T * 0.6),
        this.tremor.get(r.id) > 0.3 &&
          Math.random() < a * 3.2 &&
          this.spawn(r, "debris", 0.5));
    }
    ((o === "awakening" || o === "opening") &&
      ((this.rumbleTimer -= a),
      this.rumbleTimer <= 0 &&
        ((this.rumbleTimer = Ne(2.4, 4.6)), this.onSound("rumble"))),
      (o === "opening" || o === "active") &&
        ((this.crackTimer -= a),
        this.crackTimer <= 0 &&
          ((this.crackTimer = Ne(1.6, 3.4)),
          this.onSound(o === "active" ? "fireErupt" : "crack"))));
    for (const r of Object.keys(this.particles)) {
      const u = this.particles[r];
      for (let d = u.length - 1; d >= 0; d--) {
        const h = u[d];
        ((h.age += a),
          (h.x += h.vx * a),
          (h.y += h.vy * a),
          r === "debris"
            ? (h.vy += 330 * a)
            : r === "ember" || r === "flame"
              ? (h.vy += 42 * a)
              : r === "ash"
                ? (h.vy += 2 * a)
                : (h.vy += 5 * a),
          h.kind === "ember" && (h.vx += Math.sin(h.age * 9 + h.x) * 12 * a),
          h.kind === "ash" && (h.vx += Math.sin(h.age * 1.7 + h.x) * 6 * a),
          h.kind === "debris" && (h.vx *= 1 - 0.4 * a),
          (h.age >= h.life || (h.kind === "debris" && h.y > 60)) &&
            u.splice(d, 1));
      }
    }
    this.shakePower = Math.max(0, this.shakePower - a * 2.6);
  }
  designate(a) {
    this.gates.clear();
    for (const i of a) {
      const l = riftIdFor(i);
      this.states.has(l) && this.gates.add(l);
    }
  }
  emergenceX(a, i) {
    const l = a.size === "large" ? 30 : a.size === "medium" ? 24 : 16;
    return a.x + (((i % 3) - 1) * l) / 1.6;
  }
  view() {
    return fa.map((a, i) => ({
      ...a,
      variant: i,
      state: this.states.get(a.id) ?? "dormant",
      stage: pd(
        this.states.get(a.id) ?? "dormant",
        this.open.get(a.id) ?? 0.1,
        this.spawningFlag && this.gates.has(a.id),
      ),
      open: this.open.get(a.id) ?? 0.1,
      growth: this.growth,
      intensity: this.glow.get(a.id) ?? 0.1,
      tremor: this.tremor.get(a.id) ?? 0,
      scorch: this.scorch.get(a.id) ?? 0,
    }));
  }
  get openCount() {
    return fa.filter((a) => {
      const i = this.states.get(a.id) ?? "dormant";
      return i === "opening" || i === "active";
    }).length;
  }
  restore(a) {
    if (Array.isArray(a) && a.length) {
      const i = new Set(a.map((l) => l.id));
      for (const l of fa)
        i.has(l.id) || a.push({ id: l.id, x: l.x, size: l.size, side: l.side });
    }
    for (const i of fa)
      (this.states.set(i.id, "dormant"),
        this.open.set(i.id, 0.1),
        this.glow.set(i.id, 0.1),
        this.tremor.set(i.id, 0),
        this.scorch.set(i.id, 0),
        this.lastStages.set(i.id, "dormant"));
    this.gates.clear();
    for (const i of Object.keys(this.particles)) this.particles[i].length = 0;
    ((this.shakePower = 0), (this.lastLifecycle = "dormant"));
  }
  snapshot() {
    return fa.map((a) => ({ id: a.id, x: a.x, size: a.size, side: a.side }));
  }
}
const Gp = { ember: 130, smoke: 70, debris: 46, flame: 60, ash: 70 };
function Lp(c) {
  return c.bossPhase > 0;
}
const bd = ["#c8b89c", "#8a6a52", "#5a4238"],
  Yp = { assault: 5.2, siege: 6.4 },
  vt = (c, a) => c + Math.random() * (a - c),
  yd = { awakening: "AWAKENING", assault: "ASSAULT", siege: "SIEGE" };
class Vp {
  list = [];
  popups = [];
  sparks = [];
  smoke = [];
  rifts = new Xp();
  day = 1;
  raidsSurvived = 0;
  lastRaidDay = 0;
  commanders = 0;
  rewardedDay = 0;
  nextId = 1;
  spawnQueue = [];
  spawned = 0;
  defeated = 0;
  waveTotal = 0;
  plan = null;
  stage = null;
  stageTimer = 0;
  phase = "calm";
  warnedDay = 0;
  prevHour = 8.6;
  difficulty = "kingdom";
  directorTimer = 0;
  siegeType = null;
  bossId = null;
  bossDefeatedTonight = !1;
  pendingBoss = !1;
  restoredBossHp = null;
  squadFallback = !1;
  onSound = () => {};
  onBounty = () => {};
  onDawn = () => {};
  onKnightHit = () => {};
  onStage = () => {};
  onCastleHit = () => {};
  onBossDefeated = () => {};
  onMorale = () => {};
  onKill = () => {};
  onStrike = () => {};
  forcedSiege = null;
  breachedTonight = !1;
  get difficultySetting() {
    return this.difficulty;
  }
  setDifficulty(a) {
    this.difficulty = a;
  }
  get active() {
    return this.phase === "emerging" || this.phase === "defend";
  }
  get invasionStage() {
    return this.active ? this.stage : null;
  }
  get status() {
    const a = this.list.filter((r) => !r.dead).length + this.spawnQueue.length,
      i = this.rifts.activeGates(),
      l = [];
    if (
      this.phase === "trembling" ||
      this.phase === "opening" ||
      this.phase === "emerging"
    )
      for (const r of i)
        l.push({ side: r.side, label: yd[this.stage ?? "awakening"] });
    const o =
      this.bossId !== null
        ? this.list.find((r) => r.id === this.bossId && !r.dead)
        : void 0;
    return {
      phase: this.phase,
      night: this.day,
      stage: this.active ? this.stage : null,
      siegeType: this.active ? this.siegeType : null,
      riftsOpen: this.rifts.openCount,
      activeRifts: i.length,
      remaining: a,
      total: this.waveTotal,
      defeated: this.defeated,
      warnings: l,
      boss: o
        ? {
            name: qe.overlord.label,
            hp: Math.round(o.hp),
            maxHp: o.maxHp,
            phase: o.bossPhase,
          }
        : null,
    };
  }
  enemyAt(a, i) {
    for (const l of this.list) {
      if (l.dead || l.state === "emerge" || l.state === "retreat") continue;
      const o = qe[l.kind];
      if (Math.abs(a - l.x) <= o.width * 0.55 && i >= -4 && i <= o.height + 6)
        return l;
    }
    return null;
  }
  damageEnemy(a, i, l, o = !1, r = 120) {
    if (a.dead || a.state === "emerge") return !1;
    const u = qe[a.kind],
      d = a.vulnerable > 0,
      h = d ? 0 : o ? u.resistance * 0.45 : u.resistance,
      g = Math.max(1, Math.round(i * (1 - h)));
    ((a.hp = Math.max(0, a.hp - g)),
      (a.hitFlash = 0.16),
      (a.aggroTimer = Math.max(a.aggroTimer, 4.5)));
    const y = r * (1 - u.knockbackResist);
    if (
      ((a.vx = l * y), y > 45 && a.state !== "dying" && a.state !== "retreat")
    ) {
      const b = u.boss
        ? d
          ? 0.35
          : 0.04
        : a.kind === "brute" || a.kind === "commander"
          ? 0.1
          : 0.22;
      ((a.staggerTimer = Math.max(a.staggerTimer, b)), (a.state = "stagger"));
    }
    if (
      (this.addPopup(a.x, u.height + 4, `-${g}`, o ? "#ffe14a" : "#ffb04a"),
      this.burstSparks(
        a.x,
        u.height * 0.55,
        l,
        o ? "#ffd85a" : "#ff7a2a",
        o ? 10 : 6,
      ),
      !a.dead &&
        a.kind === "stalker" &&
        !a.fled &&
        a.hp > 0 &&
        a.hp <= u.maxHp * 0.28)
    )
      return (
        (a.fled = !0),
        (a.state = "retreat"),
        this.addPopup(a.x, u.height + 12, "!", "#ff9df2"),
        !1
      );
    if (a.hp <= 0) {
      ((a.dead = !0),
        (a.state = "dying"),
        (a.deathAge = 0),
        this.defeated++,
        this.onKill(a.kind),
        this.onStrike(a, g, !0),
        this.onSound("enemyDie"),
        this.onBounty(a.x, u.bounty),
        this.addPopup(a.x, u.height + 14, `+${u.bounty}`, "#ffdf66"),
        this.burstSparks(a.x, u.height * 0.5, l, "#ff6c1c", 9),
        this.burstSparks(a.x, u.height * 0.5, l, "#ffd85a", 5));
      for (let b = 0; b < 6; b++)
        this.puff(
          a.x + vt(-8, 8),
          vt(6, u.height * 0.7),
          vt(4, 12),
          vt(1.5, 2.6),
          3,
        );
      if (
        (a.kind === "commander" && this.commanderFall(a),
        u.boss && this.bossId === a.id)
      ) {
        ((this.bossId = null),
          this.bossDefeatedTonight ||
            ((this.bossDefeatedTonight = !0),
            this.onSound("bossPhase"),
            this.onMorale("bossSlain"),
            this.onBossDefeated()));
        for (let b = 0; b < 30; b++)
          this.burstSparks(
            a.x + vt(-50, 50),
            vt(10, 110),
            Math.random() < 0.5 ? -1 : 1,
            "#ff6c1c",
            1,
          );
        for (let b = 0; b < 16; b++)
          this.puff(a.x + vt(-46, 46), vt(10, 110), vt(-18, 18), vt(1.6, 3), 5);
        (this.rifts.requestShake(1),
          this.addPopup(a.x, u.height + 20, "THE OVERLORD FALLS", "#ffdf66"));
      }
      return !0;
    }
    return (this.onStrike(a, g, !1), this.onSound("hit"), !1);
  }
  commanderFall(a) {
    (this.onSound("moraleBreak"), this.onMorale?.("commanderSlain"));
    for (const i of this.list)
      i.dead ||
        i === a ||
        Math.abs(i.x - a.x) > 170 ||
        (i.state !== "emerge" &&
          i.state !== "retreat" &&
          ((i.staggerTimer = Math.max(i.staggerTimer, 0.5)),
          (i.state = "stagger")));
    for (let i = 0; i < 22; i++)
      this.burstSparks(
        a.x + vt(-30, 30),
        vt(20, 80),
        Math.random() < 0.5 ? -1 : 1,
        "#ff6c1c",
        1,
      );
    for (let i = 0; i < 10; i++)
      this.puff(a.x + vt(-26, 26), vt(10, 70), vt(-16, 16), vt(1.4, 2.6), 4);
    (this.rifts.requestShake(0.9),
      this.addPopup(a.x, qe.commander.height + 18, "FALLEN", "#ffdf66"));
  }
  addPopup(a, i, l, o) {
    (this.popups.length > 28 && this.popups.shift(),
      this.popups.push({ x: a, y: i, text: l, colour: o, age: 0 }));
  }
  burstSparks(a, i, l, o, r) {
    for (let u = 0; u < r; u++) {
      this.sparks.length > 110 && this.sparks.shift();
      const d = (Math.random() - 0.5) * 85;
      this.sparks.push({
        x: a,
        y: i,
        vx: l * (28 + Math.random() * 55) + d * 0.4,
        vy: -30 - Math.random() * 55,
        colour: u % 3 === 0 ? "#fff2a6" : o,
        age: 0,
        life: 0.28 + Math.random() * 0.24,
      });
    }
  }
  puff(a, i, l, o, r = 2) {
    (this.smoke.length > 70 && this.smoke.shift(),
      this.smoke.push({
        x: a,
        y: i,
        vx: l,
        vy: -vt(6, 18),
        age: 0,
        life: o,
        size: r,
      }));
  }
  startInvasion(a) {
    ((this.lastRaidDay = this.day),
      (this.phase = "emerging"),
      (this.spawnQueue.length = 0),
      (this.spawned = 0),
      (this.defeated = 0),
      (this.stageTimer = 0),
      (this.pendingBoss = !1),
      (this.bossDefeatedTonight = !1),
      (this.restoredBossHp = null),
      (this.squadFallback = !1),
      (this.breachedTonight = !1));
    const i = md(this.day, a, this.difficulty);
    if (
      (this.forcedSiege &&
        ((i.siegeType = this.forcedSiege), (this.forcedSiege = null)),
      (this.plan = i),
      (this.siegeType = i.siegeType),
      this.rifts.designate(i.riftIds),
      (this.waveTotal = i.composition.length),
      this.buildSquads(i.composition),
      i.siegeType === "abyssal")
    ) {
      const l = this.rifts.byId("rift_abyss");
      l &&
        (this.rifts.designate([...i.riftIds, l.id]),
        (this.waveTotal += 1),
        (this.bossDefeatedTonight = !1),
        (this.pendingBoss = !0));
    }
    (this.enterStage("awakening"), this.onSound("raidWarn"));
  }
  buildSquads(a) {
    let i = [],
      l = [];
    const o = new Map();
    let r = 0;
    for (const u of a) {
      let d;
      (u === "imp" || u === "stalker"
        ? ((d = "swarm"), i.push(u), i.length >= 4 && (i = []))
        : u === "brute"
          ? (d = "siege")
          : u === "commander" || u === "overlord"
            ? (d = "command")
            : u === "warlock"
              ? (d = "support")
              : ((d = "assault"), l.push(u), l.length >= 3 && (l = [])),
        o.set(r, d),
        r++);
    }
    this.queueSquadOf = o;
  }
  queueSquadOf = new Map();
  enterStage(a) {
    ((this.stage = a), (this.stageTimer = 0), this.onStage(a));
    const i = gd(this.plan),
      l = this.rifts.activeGates(),
      o = a === "awakening" ? 0.8 : a === "assault" ? 1.3 : 1.6,
      r = a === "awakening" ? 2 : a === "assault" ? 1.7 : 2.3;
    i[a].forEach((u, d) => {
      const h = l[d % Math.max(1, l.length)];
      this.spawnQueue.push({
        kind: u,
        riftId: h.id,
        delay: o + d * r,
        index: this.spawned + d,
      });
    });
  }
  spawnDemon(a, i, l) {
    const o = this.rifts.byId(i);
    if (!o) return;
    const r = qe[a],
      u = this.rifts.erupt(o, a, l);
    (this.onSound(a === "overlord" ? "bossRoar" : "demonEmerge"),
      a === "commander" &&
        (this.commanders++,
        this.addPopup(u, r.height + 26, "THE COMMANDER", "#ffdf66")));
    const d = this.queueSquadOf.get(l) ?? (r.support ? "support" : "assault"),
      h = {
        id: this.nextId++,
        kind: a,
        role: r.role,
        x: u,
        vx: 0,
        facing: o.side === "west" ? 1 : -1,
        side: o.side,
        riftId: i,
        hp: r.maxHp,
        maxHp: r.maxHp,
        state: "emerge",
        dead: !1,
        deathAge: 0,
        hitFlash: 0,
        attackTimer: 0.5,
        staggerTimer: 0,
        animTime: vt(0, 4),
        emergeAge: 0,
        landingAge: 0,
        roarAge: 0,
        aggroTimer: 0,
        fled: !1,
        stepTimer: 0,
        growlTimer: vt(2, 7),
        windup: 0,
        buff: 0,
        vulnerable: 0,
        squad: d,
        bossPhase: r.boss ? 1 : 0,
        shockTimer: 6,
        castPending: "",
      };
    (r.boss &&
      ((this.bossId = h.id),
      (h.state = "emerge"),
      this.addPopup(u, r.height + 40, "THE ABYSSAL OVERLORD", "#ff5a3a"),
      this.rifts.requestShake(1)),
      this.list.push(h),
      this.spawned++);
  }
  auraBoost(a) {
    let i = 1;
    if ((a.buff > 0 && (i += 0.25), a.kind === "commander" || Lp(a))) return i;
    for (const l of this.list)
      if (!(l.dead || l.kind !== "commander") && Math.abs(l.x - a.x) <= 120) {
        i += 0.2;
        break;
      }
    return i;
  }
  hasCommander() {
    return this.list.some((a) => !a.dead && a.kind === "commander");
  }
  separate(a) {
    const i = this.list.filter(
      (l) => !l.dead && l.state !== "emerge" && l.state !== "dying",
    );
    for (let l = 0; l < i.length; l++)
      for (let o = l + 1; o < i.length; o++) {
        const r = i[l],
          u = i[o],
          d = (qe[r.kind].width + qe[u.kind].width) * 0.31 + 5,
          h = u.x - r.x,
          g = Math.abs(h);
        if (g >= d || g < 0.01) continue;
        const y = ((d - g) / d) * 26 * a,
          b = Math.sign(h) || (r.id < u.id ? 1 : -1);
        ((r.x = Q(r.x - b * y, I.minX + 24, I.width - 24)),
          (u.x = Q(u.x + b * y, I.minX + 24, I.width - 24)));
      }
  }
  update(a, i, l, o, r, u, d) {
    for (let b = this.popups.length - 1; b >= 0; b--)
      ((this.popups[b].age += a),
        (this.popups[b].y += a * 18),
        this.popups[b].age >= 0.85 && this.popups.splice(b, 1));
    for (let b = this.sparks.length - 1; b >= 0; b--) {
      const p = this.sparks[b];
      ((p.age += a),
        (p.x += p.vx * a),
        (p.y += p.vy * a),
        (p.vy += 170 * a),
        p.age >= p.life && this.sparks.splice(b, 1));
    }
    for (let b = this.smoke.length - 1; b >= 0; b--) {
      const p = this.smoke[b];
      ((p.age += a),
        (p.x += p.vx * a),
        (p.y += p.vy * a),
        p.age >= p.life && this.smoke.splice(b, 1));
    }
    const h = Kd(i),
      g = this.prevHour < Ca.retreatHour && i >= Ca.retreatHour,
      y = h === "active";
    if (((this.prevHour = i), g)) {
      const b = this.lastRaidDay === this.day;
      if (this.phase === "emerging" || this.phase === "defend") {
        for (const p of this.list) p.dead || (p.state = "retreat");
        ((this.spawnQueue.length = 0),
          (this.phase = "calm"),
          (this.stage = null));
      } else this.phase === "victory" && (this.phase = "calm");
      (this.day++,
        this.rewardedDay !== this.day &&
          ((this.rewardedDay = this.day), this.onDawn(this.day, b)));
    }
    ((this.phase === "calm" || this.phase === "victory") &&
      (h === "awakening" && this.warnedDay !== this.day
        ? ((this.warnedDay = this.day), (this.phase = "trembling"))
        : h === "opening" && (this.phase = "opening")),
      y && this.lastRaidDay < this.day
        ? this.startInvasion(l)
        : this.phase === "emerging" &&
          this.spawnQueue.length === 0 &&
          (this.phase = "defend"),
      this.rifts.setSpawning(this.spawnQueue.length > 0 && this.active),
      this.rifts.setDarkness(this.day, this.active),
      this.rifts.update(a, i, this.active));
    for (let b = this.spawnQueue.length - 1; b >= 0; b--) {
      const p = this.spawnQueue[b];
      ((p.delay -= a),
        p.delay <= 0 &&
          (this.spawnQueue.splice(b, 1),
          this.spawnDemon(p.kind, p.riftId, p.index)));
    }
    if (this.pendingBoss && this.stage === "siege" && this.phase === "defend") {
      this.pendingBoss = !1;
      const b = this.rifts.byId("rift_abyss");
      if (
        b &&
        (this.spawnDemon("overlord", b.id, this.spawned),
        this.restoredBossHp !== null)
      ) {
        const p = this.list.find((M) => M.id === this.bossId);
        (p && (p.hp = Q(this.restoredBossHp, 1, p.maxHp)),
          (this.restoredBossHp = null));
      }
    }
    if (
      (this.phase === "emerging" || this.phase === "defend") &&
      this.spawnQueue.length === 0 &&
      this.stage &&
      this.stage !== "siege" &&
      ((this.stageTimer += a),
      this.stageTimer >= Yp[this.stage === "awakening" ? "assault" : "siege"])
    ) {
      const b = this.stage === "awakening" ? "assault" : "siege";
      if (
        (this.enterStage(b),
        (this.phase = "emerging"),
        this.onSound("raidWarn"),
        this.addPopup(I.castleX, 96, yd[b], "#ff9884"),
        this.pendingBoss && b === "siege")
      ) {
        this.pendingBoss = !1;
        const p = this.rifts.byId("rift_abyss");
        if (
          p &&
          (this.spawnDemon("overlord", p.id, this.spawned),
          this.restoredBossHp !== null)
        ) {
          const M = this.list.find((k) => k.id === this.bossId);
          (M && (M.hp = Q(this.restoredBossHp, 1, M.maxHp)),
            (this.restoredBossHp = null));
        }
      }
    }
    ((this.directorTimer -= a),
      this.directorTimer <= 0 &&
        this.active &&
        ((this.directorTimer = 2.5), this.directorTick()),
      this.separate(a));
    for (let b = this.list.length - 1; b >= 0; b--) {
      const p = this.list[b];
      if (
        (Number.isFinite(p.aggroTimer) || (p.aggroTimer = 0),
        Number.isFinite(p.roarAge) || (p.roarAge = 0),
        (p.role = p.role ?? qe[p.kind].role),
        p.dead)
      ) {
        ((p.deathAge += a), p.deathAge >= 0.75 && this.list.splice(b, 1));
        continue;
      }
      ((p.hitFlash = Math.max(0, p.hitFlash - a)),
        (p.aggroTimer = Math.max(0, p.aggroTimer - a)),
        (p.animTime += a),
        (p.buff = Math.max(0, p.buff - a)),
        (p.vulnerable = Math.max(0, p.vulnerable - a)),
        (p.windup = Math.max(0, p.windup - a)),
        p.attackTimer > 0 && (p.attackTimer -= a),
        p.vx !== 0 &&
          ((p.x = Q(p.x + p.vx * a, I.minX + 24, I.width - 24)),
          (p.vx *= Math.exp(-8 * a)),
          Math.abs(p.vx) < 2 && (p.vx = 0)));
      const M = qe[p.kind];
      p.state === "march" && !M.support && !M.boss && (p.attackTimer = Math.max(p.attackTimer, windupFor(p.kind, M.attackPeriod)));
      if (p.state === "emerge") {
        if (((p.emergeAge += a), p.emergeAge >= M.emergeSeconds)) {
          ((p.state = "landing"),
            (p.landingAge = 0),
            this.rifts.requestShake(M.smash ? 0.9 : 0.35));
          for (let E = 0; E < (M.smash ? 12 : 6); E++)
            this.burstSparks(
              p.x + vt(-14, 14),
              4,
              Math.random() < 0.5 ? -1 : 1,
              bd[E % bd.length],
              1,
            );
          for (let E = 0; E < 4; E++)
            this.puff(
              p.x + vt(-12, 12),
              vt(2, 8),
              vt(-10, 10),
              vt(1, 2),
              M.smash ? 4 : 2,
            );
          M.roars &&
            ((p.state = "roar"),
            (p.roarAge = 0),
            this.onSound(M.boss ? "bossRoar" : "commanderRoar"),
            this.rifts.requestShake(1),
            M.boss && this.onMorale("bossArrives"));
        }
        continue;
      }
      if (p.state === "roar") {
        ((p.roarAge += a),
          (p.facing = I.castleX >= p.x ? 1 : -1),
          p.roarAge >= 1.2 && ((p.state = "landing"), (p.landingAge = 0)));
        continue;
      }
      if (p.state === "landing") {
        ((p.landingAge += a),
          (p.facing = I.castleX >= p.x ? 1 : -1),
          p.landingAge >= 0.5 && (p.state = "march"));
        continue;
      }
      if (p.staggerTimer > 0) {
        ((p.staggerTimer = Math.max(0, p.staggerTimer - a)),
          p.staggerTimer === 0 && (p.state = "march"));
        continue;
      }
      if (p.state === "retreat") {
        const E = this.rifts.byId(p.riftId || p.side),
          j = E ? E.x : p.side === "west" ? I.minX + 30 : I.width - 30;
        ((p.facing = j >= p.x ? 1 : -1),
          (p.x = Q(p.x + p.facing * M.speed * 1.3 * marchHaste(p.x) * a, I.minX + 24, I.width - 24)),
          Math.abs(p.x - j) < 16 &&
            (this.list.splice(b, 1),
            p.kind === "stalker" && this.addPopup(p.x, 30, "fled", "#c8b8d8")));
        continue;
      }
      if (
        (M.stomps &&
          p.state === "march" &&
          ((p.stepTimer -= a),
          p.stepTimer <= 0 &&
            ((p.stepTimer = M.smash ? 0.85 : 0.55), this.onSound("demonStep"))),
        (p.growlTimer -= a),
        p.growlTimer <= 0 &&
          ((p.growlTimer = vt(6, 15) * (p.kind === "commander" ? 0.6 : 1)),
          this.onSound(p.kind === "commander" ? "commanderRoar" : "growl")),
        M.support)
      ) {
        this.warlockAI(p, a, M, o, r, d);
        continue;
      }
      if (M.boss) {
        this.bossAI(p, a, o, r, u);
        continue;
      }
      const k = this.auraBoost(p),
        w = M.speed * k,
        T = this.findBlockingWall(p, u),
        D = r ? 9999 : Math.abs(o - p.x),
        B = T !== null && Math.sign(o - T.x) !== Math.sign(p.x - T.x),
        A = this.findVillagerTarget(p, d, T);
      if (T && Math.abs(T.x - p.x) <= M.reach + 10) {
        if (
          ((p.facing = T.x >= p.x ? 1 : -1),
          (p.state = "attack"),
          p.attackTimer <= 0)
        ) {
          p.attackTimer = M.attackPeriod * (k > 1 ? 0.85 : 1);
          const E = u.damage(T, M.wallDamage);
          if (
            (this.burstSparks(T.x - p.facing * 10, 24, -p.facing, "#e8b06a", 5),
            this.addPopup(T.x, 42, `-${M.wallDamage}`, "#ff9878"),
            M.smash)
          ) {
            (this.onSound("smash"), this.rifts.requestShake(0.75));
            for (let j = 0; j < 6; j++)
              this.puff(
                T.x + vt(-14, 14),
                vt(2, 10),
                vt(-14, 14),
                vt(0.9, 1.6),
                3,
              );
          }
          E && this.wallBreached(T, p);
        }
        continue;
      }
      if (!B && D <= M.reach + 4) {
        if (
          ((p.facing = o >= p.x ? 1 : -1),
          (p.state = "attack"),
          p.attackTimer <= 0)
        ) {
          ((p.attackTimer = M.attackPeriod * (k > 1 ? 0.85 : 1)),
            this.onSound("enemyAttack"));
          const E = Math.round(
            M.damage *
              We[this.difficulty].damage *
              (k > 1 ? 1.12 : 1) *
              (p.buff > 0 ? 1.15 : 1),
          );
          this.onKnightHit(p, E);
        }
        continue;
      }
      if (A && Math.abs(A.x - p.x) <= M.reach + 2) {
        if (
          ((p.facing = A.x >= p.x ? 1 : -1),
          (p.state = "attack"),
          p.attackTimer <= 0)
        ) {
          ((p.attackTimer = M.attackPeriod), this.onSound("enemyAttack"));
          const E = A.role === "guard" ? Math.round(M.damage * 0.72) : M.damage;
          ((A.hitDir = p.facing), d.damageVillager(A, E),
            this.burstSparks(A.x, 18, p.facing, "#ff8b6b", 4));
        }
        continue;
      }
      const _ = this.findBlockingStructure(p, u);
      if (_ && Math.abs(_.x - p.x) <= M.reach + 14 && M.role !== "swarm") {
        if (
          ((p.facing = _.x >= p.x ? 1 : -1),
          (p.state = "attack"),
          p.attackTimer <= 0)
        ) {
          p.attackTimer = M.attackPeriod;
          const E = u.damage(_, Math.round(M.wallDamage * 0.7));
          (this.burstSparks(_.x, 22, -p.facing, "#e8b06a", 4),
            E && this.wallBreached(_, p));
        }
        continue;
      }
      let V = I.castleX,
        L = 1;
      if (T) V = T.x;
      else if (p.kind === "stalker" && A) V = A.x;
      else if (this.castleInRange(p)) {
        this.castleAI(p, M);
        continue;
      }
      if (this.squadFallback && p.squad === "swarm" && p.aggroTimer <= 0) {
        const E = this.rifts.byId(p.riftId);
        E && (V = E.x + (p.x > E.x ? 26 : -26));
      } else
        this.hasCommander() && p.kind !== "commander"
          ? (V = this.commanderGoal(p))
          : !B && (D < 120 || p.aggroTimer > 0) && M.role !== "swarm"
            ? (V = o)
            : A && (V = A.x);
      p.kind === "commander" &&
        (L = this.list.some(
          (j) =>
            !j.dead &&
            j !== p &&
            Math.abs(j.x - p.x) < 60 &&
            this.towardCastle(j.x, p.x),
        )
          ? 0.45
          : 1);
      const R = Math.sin(p.animTime * 2.2 + p.id * 1.7) * 7;
      ((p.facing = V >= p.x ? 1 : -1),
        (p.state = "march"),
        (p.x = Q(p.x + (p.facing * w * L * marchHaste(p.x) + R) * a, I.minX + 32, I.width - 32)));
    }
    this.active &&
      this.stage === "siege" &&
      !this.pendingBoss &&
      this.spawnQueue.length === 0 &&
      this.list.every((b) => b.dead) &&
      ((this.phase = "victory"),
      this.raidsSurvived++,
      this.onMorale("invasionWon"));
  }
  towardCastle(a, i) {
    return Math.abs(a - I.castleX) < Math.abs(i - I.castleX);
  }
  commanderGoal(a) {
    const i = this.list.find((l) => !l.dead && l.kind === "commander");
    return i
      ? this.towardCastle(a.x, i.x)
        ? I.castleX
        : i.x + Math.sign(I.castleX - i.x) * 40
      : I.castleX;
  }
  wallBreached(a, i) {
    ((this.breachedTonight = !0),
      this.onMorale("breach"),
      this.onSound("wallBreach"),
      this.rifts.requestShake(0.95),
      this.addPopup(a.x, 52, "BREACH!", "#ffdf66"));
    for (let l = 0; l < 10; l++)
      this.puff(a.x + vt(-18, 18), vt(2, 26), vt(-20, 20), vt(0.8, 1.5), 3);
    this.burstSparks(a.x, 30, -i.facing, "#e8b06a", 12);
    for (const l of this.list)
      l.dead ||
        l === i ||
        l.state === "emerge" ||
        l.state === "retreat" ||
        (Math.abs(l.x - a.x) < 150 &&
          (l.attackTimer = Math.min(l.attackTimer, 0.15)));
  }
  castleInRange(a) {
    return Math.abs(a.x - I.castleX) <= 56;
  }
  castleAI(a, i) {
    if (
      ((a.facing = I.castleX >= a.x ? 1 : -1),
      (a.state = "attack"),
      a.attackTimer <= 0)
    ) {
      a.attackTimer = i.attackPeriod;
      const l = Math.max(2, Math.round(i.wallDamage * 0.55));
      (this.onCastleHit(l),
        this.onSound("castleHit"),
        this.burstSparks(
          I.castleX - a.facing * 40,
          60,
          -a.facing,
          "#e8b06a",
          6,
        ),
        this.addPopup(I.castleX, 88, `-${l}`, "#ff9878"),
        this.rifts.requestShake(0.5));
    }
  }
  warlockAI(a, i, l, o, r, u) {
    a.shockTimer -= i;
    const d = Math.sign(I.castleX - a.x) || 1,
      h = this.list.filter(
        (k) =>
          !k.dead &&
          k !== a &&
          !qe[k.kind].support &&
          k.state !== "emerge" &&
          k.state !== "dying",
      ),
      g = h.filter((k) => Math.abs(k.x - a.x) <= 130);
    if (a.windup > 0) {
      if (
        ((a.vulnerable = Math.max(a.vulnerable, 0.25)),
        (a.state = "attack"),
        (a.facing = d),
        a.windup - i <= 0)
      ) {
        a.castPending = "";
        for (const k of g)
          ((k.buff = 5),
            this.burstSparks(k.x, qe[k.kind].height * 0.6, 0, "#c084fc", 2));
        (this.onSound("warlockPulse"),
          this.addPopup(a.x, l.height + 14, "EMPOWERED", "#c084fc"));
      }
      return;
    }
    if (a.castPending === "pulse") {
      a.windup = 1;
      return;
    }
    if (a.shockTimer <= 0 && g.length >= 2) {
      ((a.shockTimer = 8), (a.castPending = "pulse"), (a.windup = 1));
      return;
    }
    if ((r ? 9999 : Math.abs(o - a.x)) <= l.reach + 4) {
      ((a.facing = o >= a.x ? 1 : -1),
        (a.state = "attack"),
        a.attackTimer <= 0 &&
          ((a.attackTimer = l.attackPeriod),
          this.onSound("enemyAttack"),
          this.onKnightHit(
            a,
            Math.round(l.damage * We[this.difficulty].damage),
          )));
      return;
    }
    const b = this.findVillagerTarget(a, u, null);
    if (b && Math.abs(b.x - a.x) <= l.reach + 2) {
      ((a.facing = b.x >= a.x ? 1 : -1),
        (a.state = "attack"),
        a.attackTimer <= 0 &&
          ((a.attackTimer = l.attackPeriod),
          this.onSound("enemyAttack"),
          u.damageVillager(
            b,
            Math.round(l.damage * We[this.difficulty].damage),
          )));
      return;
    }
    const p = h.length
        ? h.reduce((k, w) =>
            Math.abs(w.x - I.castleX) < Math.abs(k.x - I.castleX) ? w : k,
          )
        : null,
      M = p ? p.x - d * 74 : I.castleX - d * 110;
    ((a.facing = M >= a.x ? 1 : -1),
      (a.state = "march"),
      (a.x = Q(a.x + a.facing * l.speed * 0.9 * marchHaste(a.x) * i, I.minX + 32, I.width - 32)));
  }
  bossAI(a, i, l, o, r) {
    const u = qe.overlord,
      d = a.hp / a.maxHp;
    if (
      (a.bossPhase === 1 && d <= 0.65
        ? ((a.bossPhase = 2),
          this.onSound("bossPhase"),
          this.addPopup(a.x, u.height + 30, "THE BURNING CORE", "#ff8c26"),
          this.rifts.requestShake(0.8))
        : a.bossPhase === 2 &&
          d <= 0.3 &&
          ((a.bossPhase = 3),
          this.onSound("bossPhase"),
          this.addPopup(a.x, u.height + 30, "THE LAST INFERNO", "#ff5a3a"),
          this.rifts.requestShake(0.9)),
      a.windup > 0)
    ) {
      if (((a.state = "attack"), a.windup - i <= 0 && a.castPending)) {
        const b = a.castPending;
        if (((a.castPending = ""), b === "melee")) {
          this.onSound("enemyAttack");
          const p = Math.round(
            u.damage *
              We[this.difficulty].damage *
              (a.bossPhase >= 3 ? 1.3 : 1),
          );
          Math.abs(l - a.x) <= u.reach + 10 && !o && this.onKnightHit(a, p);
          const M = this.findBlockingWall(a, r);
          if (M && Math.abs(M.x - a.x) <= u.reach + 12) {
            const k = r.damage(M, u.wallDamage);
            (this.burstSparks(M.x, 30, -a.facing, "#e8b06a", 8),
              k && this.wallBreached(M, a));
          }
          a.bossPhase >= 3 &&
            ((a.vulnerable = 1.5),
            this.addPopup(a.x, u.height + 16, "CORE EXPOSED", "#ffd85a"));
        } else if (b === "shock") {
          (this.onSound("smash"), this.rifts.requestShake(1));
          for (let p = 0; p < 22; p++)
            this.burstSparks(
              a.x + vt(-120, 120),
              vt(2, 14),
              Math.random() < 0.5 ? -1 : 1,
              "#e8b06a",
              1,
            );
          for (let p = 0; p < 8; p++)
            this.puff(
              a.x + vt(-110, 110),
              vt(2, 10),
              vt(-16, 16),
              vt(0.8, 1.5),
              3,
            );
          (Math.abs(l - a.x) <= 150 &&
            !o &&
            (this.onKnightHit(a, Math.round(30 * We[this.difficulty].damage)),
            this.addPopup(l, 40, "SHOCKWAVE", "#ff9878")),
            a.bossPhase >= 3 && (a.vulnerable = 1.5));
        } else if (b === "inferno") {
          (this.onSound("fireErupt"), this.rifts.requestShake(0.7));
          for (let p = 0; p < 26; p++)
            this.burstSparks(
              a.x + vt(-130, 130),
              vt(2, 46),
              Math.random() < 0.5 ? -1 : 1,
              "#ff6c1c",
              1,
            );
          for (let p = 0; p < 8; p++)
            this.puff(
              a.x + vt(-120, 120),
              vt(4, 30),
              vt(-14, 14),
              vt(1, 1.8),
              4,
            );
          Math.abs(l - a.x) <= 110 &&
            !o &&
            this.onKnightHit(a, Math.round(18 * We[this.difficulty].damage));
        }
      }
      return;
    }
    if (
      ((a.attackTimer -= i),
      (a.shockTimer -= i),
      a.bossPhase >= 2 &&
        ((a.infernoTimer = (a.infernoTimer ?? 5) - i), a.infernoTimer <= 0))
    ) {
      ((a.infernoTimer = 5.5),
        (a.castPending = "inferno"),
        (a.windup = 1),
        this.addPopup(a.x, u.height + 16, "INFERNO RISING", "#ff8c26"));
      return;
    }
    if (a.shockTimer <= 0) {
      ((a.shockTimer = 9),
        (a.castPending = "shock"),
        (a.windup = 0.8),
        this.addPopup(a.x, u.height + 16, "SHOCKWAVE INCOMING", "#ffd85a"));
      return;
    }
    const h = this.findBlockingWall(a, r);
    if (h && Math.abs(h.x - a.x) <= u.reach + 12) {
      a.attackTimer <= 0 &&
        ((a.attackTimer = u.attackPeriod * (a.bossPhase >= 2 ? 0.8 : 1)),
        (a.castPending = "melee"),
        (a.windup = 0.6),
        (a.facing = h.x >= a.x ? 1 : -1));
      return;
    }
    if (!o && Math.abs(l - a.x) <= u.reach + 8) {
      a.attackTimer <= 0 &&
        ((a.attackTimer = u.attackPeriod * (a.bossPhase >= 2 ? 0.8 : 1)),
        (a.castPending = "melee"),
        (a.windup = 0.6),
        (a.facing = l >= a.x ? 1 : -1));
      return;
    }
    (u.stomps &&
      ((a.stepTimer -= i),
      a.stepTimer <= 0 &&
        ((a.stepTimer = 1.05),
        this.onSound("demonStep"),
        this.rifts.requestShake(0.5))),
      (a.growlTimer -= i),
      a.growlTimer <= 0 && ((a.growlTimer = 9), this.onSound("bossRoar")));
    const g = h ? h.x : (this.castleInRange(a), I.castleX),
      y = u.speed * (a.bossPhase >= 3 ? 1.3 : 1);
    ((a.facing = g >= a.x ? 1 : -1),
      (a.state = "march"),
      (a.x = Q(a.x + a.facing * y * marchHaste(a.x) * i, I.minX + 32, I.width - 32)));
  }
  directorTick() {
    const a = this.list.filter((l) => !l.dead && l.state !== "emerge").length,
      i = this.squadFallback;
    ((this.squadFallback =
      this.waveTotal > 6 && a > 0 && a < this.waveTotal * 0.22),
      this.squadFallback &&
        !i &&
        this.addPopup(I.castleX, 108, "THE HORDE WAVERS", "#c8b8d8"));
  }
  findBlockingWall(a, i) {
    if (a.kind === "stalker") return null;
    let l = null,
      o = 1 / 0;
    for (const r of i.operational("wall")) {
      const u = Math.sign(I.castleX - a.x);
      if (u !== 0 && Math.sign(r.x - a.x) !== u && Math.abs(r.x - a.x) > 22)
        continue;
      const d = Math.abs(r.x - a.x);
      d < o && ((o = d), (l = r));
    }
    return l;
  }
  findBlockingStructure(a, i) {
    let l = null,
      o = 38;
    for (const r of i.operational()) {
      if (r.kind === "wall" || r.kind === "archerTower") continue;
      const u = Math.abs(r.x - a.x);
      u < o && ((o = u), (l = r));
    }
    return l;
  }
  findVillagerTarget(a, i, l) {
    let o = a.kind === "stalker" ? 175 : 110,
      r = null;
    for (const u of i.list) {
      if (
        u.yOffset > 12 ||
        u.state === "shelter" ||
        (l &&
          a.kind !== "stalker" &&
          Math.sign(u.x - l.x) !== Math.sign(a.x - l.x))
      )
        continue;
      const d =
        Math.abs(u.x - a.x) - (a.kind === "imp" && u.role !== "guard" ? 20 : 0);
      d < o && ((o = d), (r = u));
    }
    return r;
  }
  restore(a, i = 1) {
    ((this.list.length = 0),
      (this.spawnQueue.length = 0),
      (this.popups.length = 0),
      (this.sparks.length = 0),
      (this.smoke.length = 0),
      this.rifts.restore(a?.rifts),
      (this.day = a && Number.isInteger(a.day) && a.day >= 1 ? a.day : 1),
      (this.raidsSurvived =
        a && Number.isInteger(a.raidsSurvived) && a.raidsSurvived >= 0
          ? a.raidsSurvived
          : 0),
      (this.lastRaidDay =
        a && Number.isInteger(a.lastRaidDay) && a.lastRaidDay >= 0
          ? a.lastRaidDay
          : 0),
      (this.rewardedDay =
        a && Number.isInteger(a.rewardedDay) ? a.rewardedDay : 0),
      (this.commanders =
        a && Number.isInteger(a.commanders) && a.commanders >= 0
          ? a.commanders
          : 0),
      (this.prevHour =
        typeof a?.hour == "number" && Number.isFinite(a.hour) ? a.hour : 8.6),
      (this.phase = "calm"),
      (this.spawned = 0),
      (this.defeated = 0),
      (this.waveTotal = 0),
      (this.stage = null),
      (this.plan = null),
      (this.stageTimer = 0));
    this.rifts.setDarkness(this.day, !1, !0);
    const l = this.prevHour;
    if (
      a?.invasion &&
      Array.isArray(a.demons) &&
      a.demons.length > 0 &&
      (l >= Ca.openingEnd || l < Ca.retreatHour)
    ) {
      const r = a.invasion;
      ((this.waveTotal = Math.max(1, Math.round(r.total) || 0)),
        (this.spawned = Math.max(0, Math.round(r.spawned) || a.demons.length)),
        (this.defeated = Math.max(0, Math.round(r.defeated) || 0)),
        this.rifts.designate(r.riftIds),
        (this.siegeType = r.siegeType ?? "swarm"),
        (this.lastRaidDay = this.day),
        (this.phase = "defend"),
        (r.siegeType === "abyssal" || r.riftIds.includes("rift_abyss")) &&
          ((this.pendingBoss = !a.boss?.hp),
          (this.restoredBossHp =
            typeof a.boss?.hp == "number" ? a.boss.hp : null)));
      for (const k of a.demons) {
        if (!(k.k in qe)) continue;
        const w = qe[k.k];
        this.list.push({
          id: this.nextId++,
          kind: k.k,
          role: w.role,
          x: Q(k.x, I.minX + 32, I.width - 32),
          vx: 0,
          facing: k.f === 1 ? 1 : -1,
          side: k.s,
          riftId: "",
          hp: Q(Math.round(k.hp) || w.maxHp, 1, w.maxHp),
          maxHp: w.maxHp,
          state: "march",
          dead: !1,
          deathAge: 0,
          hitFlash: 0,
          attackTimer: 0.5,
          staggerTimer: 0,
          animTime: vt(0, 4),
          emergeAge: w.emergeSeconds,
          landingAge: 0.5,
          roarAge: 0,
          aggroTimer: 0,
          fled: !1,
          stepTimer: 0,
          growlTimer: vt(3, 9),
          windup: 0,
          buff: 0,
          vulnerable: 0,
          squad: w.support
            ? "support"
            : w.role === "swarm"
              ? "swarm"
              : w.role === "siege"
                ? "siege"
                : "assault",
          bossPhase: w.boss ? 1 : 0,
          shockTimer: 6,
          castPending: "",
        });
      }
      const u = md(this.day, i);
      this.plan = u;
      const d = gd(u),
        h = this.rifts.activeGates(),
        g = {
          awakening: d.awakening.length,
          assault: d.assault.length,
          siege: d.siege.length,
        },
        y = this.spawned;
      let b =
        y < g.awakening
          ? "awakening"
          : y < g.awakening + g.assault
            ? "assault"
            : "siege";
      this.stage = b;
      const p = { awakening: 0, assault: 0, siege: 0 };
      for (const k of ["awakening", "assault", "siege"]) {
        if (k === b) break;
        p[k] = g[k];
      }
      const M = y - p.awakening - p.assault;
      d[b].slice(Math.max(0, M)).forEach((k, w) => {
        const T = h[w % Math.max(1, h.length)];
        T &&
          this.spawnQueue.push({
            kind: k,
            riftId: T.id,
            delay: 1.2 + w * 2,
            index: y + w,
          });
      });
    } else this.rifts.restore(a?.rifts);
  }
  snapshot(a, i = 1) {
    const l = this.active;
    return {
      day: this.day,
      hour: Math.round(a * 100) / 100,
      raidsSurvived: this.raidsSurvived,
      lastRaidDay: this.lastRaidDay,
      rewardedDay: this.rewardedDay,
      commanders: this.commanders,
      rifts: this.rifts.snapshot(),
      invasion: l
        ? {
            riftIds: this.rifts.activeGates().map((o) => o.id),
            spawned: this.spawned,
            defeated: this.defeated,
            total: this.waveTotal,
            stage: this.stage ?? void 0,
            siegeType: this.siegeType ?? void 0,
          }
        : void 0,
      boss: (() => {
        const o =
          this.bossId !== null
            ? this.list.find((r) => r.id === this.bossId && !r.dead)
            : void 0;
        return o ? { hp: Math.round(o.hp) } : void 0;
      })(),
      demons: l
        ? this.list
            .filter((o) => !o.dead && o.state !== "emerge")
            .map((o) => ({
              k: o.kind,
              x: Math.round(o.x),
              hp: Math.round(o.hp),
              f: o.facing,
              s: o.side,
            }))
        : void 0,
    };
  }
}
const vd = { mouse: 5, touch: 11 },
  Qp = 330,
  Kp = 34,
  Zp = 600;
class Jp {
  constructor(a, i, l) {
    ((this.camera = i), (this.events = l));
    const o = (h, g, y, b) => {
        (h.addEventListener(g, y, b),
          this.dispose.push(() => h.removeEventListener(g, y, b)));
      },
      r = () => window.devicePixelRatio || 1,
      u = (h) => {
        const g = h.key.toLowerCase();
        return h.code.startsWith("Key") && !/^[a-z]$/.test(g)
          ? h.code.slice(3).toLowerCase()
          : g;
      };
    (o(window, "keydown", (h) => {
      if (h.ctrlKey || h.metaKey || h.altKey) return;
      const g = u(h);
      if (!(
        h.target instanceof HTMLInputElement &&
        (g.startsWith("arrow") || g === "home")
      ))
        if (["arrowleft", "arrowright", "a", "d"].includes(g))
          (this.keys.add(g),
            h.repeat || this.events.onManualCamera(),
            h.preventDefault());
        else if (g === "+" || g === "=" || g === "w" || g === "arrowup")
          this.zoomBy(1);
        else if (g === "-" || g === "s" || g === "arrowdown") this.zoomBy(-1);
        else {
          if (h.repeat) return;
          g === "q"
            ? this.events.onGuard(!0)
            : g === "e" ||
                (g === " " && !(h.target instanceof HTMLButtonElement))
              ? (h.preventDefault(), this.events.onCommand("attack"))
              : g === "r"
                ? this.events.onCommand("royal")
                : g === "x"
                  ? this.events.onCommand("heavy")
                  : g === "c"
                    ? this.events.onCommand("dodge")
                    : g === "u"
                      ? this.events.onCommand("upgrade")
                      : g === "b"
                        ? this.events.onCommand("build")
                        : g === "enter" &&
                            !(h.target instanceof HTMLButtonElement)
                          ? this.events.onCommand("confirm")
                          : g === "?" || g === "h"
                            ? this.events.onCommand("help")
                            : g === "escape"
                              ? this.events.onCommand("close")
                              : g === "home" || g === "0"
                                ? this.events.onCommand("castle")
                                : g === "f"
                                  ? this.events.onCommand("follow")
                                  : g === "k"
                                    ? this.events.onCommand("knight")
                                    : g === "m"
                                      ? this.events.onCommand("mute")
                                      : g === "p" &&
                                        this.events.onCommand("pause");
        }
    }),
      o(window, "keyup", (h) => {
        const g = u(h);
        (this.keys.delete(g), g === "q" && this.events.onGuard(!1));
      }),
      o(window, "blur", () => {
        (this.keys.clear(),
          this.pointers.clear(),
          (this.camera.dragging = !1),
          (this.press = null),
          this.events.onGuard(!1),
          (this.buttonDirection = 0));
      }),
      o(a, "pointerdown", (h) => {
        (h.pointerType === "mouse" && h.button !== 0) ||
          (a.setPointerCapture(h.pointerId),
          this.pointers.set(h.pointerId, { x: h.clientX, y: h.clientY }),
          (this.dragVelocity = 0),
          (this.lastMove = h.timeStamp),
          this.pointers.size === 1
            ? (this.press = {
                x: h.clientX,
                y: h.clientY,
                at: h.timeStamp,
                slop: h.pointerType === "mouse" ? vd.mouse : vd.touch,
              })
            : ((this.press = null),
              (this.lastTap.at = -1e9),
              (this.pinchStart = this.pinchDistance()),
              (this.pinchZoom = this.camera.zoom)));
      }),
      o(a, "pointermove", (h) => {
        const g = this.pointers.get(h.pointerId);
        if (!g) return;
        if (this.press) {
          if (
            Math.hypot(h.clientX - this.press.x, h.clientY - this.press.y) <
            this.press.slop
          )
            return;
          ((this.press = null), (this.lastTap.at = -1e9));
        }
        const y = (h.clientX - g.x) * r();
        if (
          (this.pointers.set(h.pointerId, { x: h.clientX, y: h.clientY }),
          this.pointers.size >= 2)
        ) {
          const p = this.pinchDistance() / Math.max(1, this.pinchStart);
          (this.camera.setZoom(this.pinchZoom + Math.round(Math.log2(p) * 2.5)),
            this.events.onChange());
          return;
        }
        (this.camera.dragging ||
          ((this.camera.dragging = !0),
          this.events.onManualCamera(),
          this.camera.stop()),
          this.camera.pan(-y));
        const b = Math.max(8, h.timeStamp - this.lastMove) / 1e3;
        ((this.dragVelocity = this.dragVelocity * 0.4 + (-y / b) * 0.6),
          (this.lastMove = h.timeStamp));
      }));
    const d = (h, g) => {
      if (!this.pointers.delete(h.pointerId) || this.pointers.size) return;
      const y = this.press;
      if (((this.press = null), this.camera.dragging)) {
        ((this.camera.dragging = !1),
          !g &&
            h.timeStamp - this.lastMove < 90 &&
            this.camera.fling(this.dragVelocity));
        return;
      }
      if (
        g ||
        !y ||
        h.timeStamp - y.at > Zp ||
        Math.hypot(h.clientX - y.x, h.clientY - y.y) >= y.slop
      )
        return;
      const b = this.lastTap,
        p =
          h.timeStamp - b.at < Qp &&
          Math.hypot(h.clientX - b.x, h.clientY - b.y) < Kp;
      this.lastTap = { x: h.clientX, y: h.clientY, at: h.timeStamp };
      const M = a.getBoundingClientRect();
      this.events.onTap(
        (h.clientX - M.left) * r(),
        (h.clientY - M.top) * r(),
        p,
      );
    };
    (o(a, "pointerup", (h) => d(h, !1)),
      o(a, "pointercancel", (h) => d(h, !0)),
      o(a, "lostpointercapture", (h) => d(h, !0)),
      o(
        a,
        "wheel",
        (h) => {
          if (
            (h.preventDefault(),
            Math.abs(h.deltaX) > Math.abs(h.deltaY) || h.shiftKey)
          ) {
            (this.events.onManualCamera(),
              this.camera.pan((h.deltaX || h.deltaY) * r()));
            return;
          }
          ((this.wheelAccum += h.deltaY * (h.deltaMode === 1 ? 33 : 1)),
            Math.abs(this.wheelAccum) >= 60 &&
              (this.zoomBy(this.wheelAccum < 0 ? 1 : -1),
              (this.wheelAccum = 0)));
        },
        { passive: !1 },
      ));
  }
  camera;
  events;
  keys = new Set();
  pointers = new Map();
  press = null;
  lastTap = { x: 0, y: 0, at: -1e9 };
  lastMove = 0;
  dragVelocity = 0;
  pinchStart = 0;
  pinchZoom = 0;
  wheelAccum = 0;
  dispose = [];
  buttonDirection = 0;
  get direction() {
    const a = this.keys.has("a") || this.keys.has("arrowleft") ? 1 : 0;
    return (
      (this.keys.has("d") || this.keys.has("arrowright") ? 1 : 0) - a ||
      this.buttonDirection
    );
  }
  zoomBy(a) {
    (this.camera.setZoom(this.camera.zoom + a), this.events.onChange());
  }
  pinchDistance() {
    const [a, i] = [...this.pointers.values()];
    return Math.hypot(a.x - i.x, a.y - i.y);
  }
  destroy() {
    this.dispose.forEach((a) => a());
  }
}
const Lo = [
    "clouds",
    "mountainFar",
    "mountainMid",
    "mountainNear",
    "forestFar",
    "forestMid",
    "forestNear",
    "trees",
    "castle",
    "terrain",
    "foreground",
    "knight",
    "fish",
    "fog",
  ],
  $p = ["#ffffff", "#ffffff", 0],
  Md = {
    sky: sp,
    grades: Object.fromEntries(Lo.map((c) => [c, $p])),
    mist: "#cbe0e4",
    waterTint: "#153c58",
    glint: "#b8dbe6",
    sun: "#fffdf0",
    mistAlpha: 1,
    fog: 0,
    stars: 0,
    night: 0,
    daylight: 1,
    ember: 0,
  },
  kd = {
    sky: ["#070e2a", "#0c173b", "#13244f", "#1d3666", "#2a4c7b", "#3d6890"],
    grades: {
      clouds: ["#56699c", "#1c2f62", 0.3],
      mountainFar: ["#5870a8", "#223a6e", 0.25],
      mountainMid: ["#4c639c", "#1b3164", 0.28],
      mountainNear: ["#46608f", "#142750", 0.35],
      forestFar: ["#3f5c86", "#14284f", 0.4],
      forestMid: ["#3a5880", "#0f2145", 0.4],
      forestNear: ["#3b5a80", "#0c1c3d", 0.36],
      trees: ["#4c6c94", "#0f2246", 0.26],
      castle: ["#7f8fc2", "#24376e", 0.16],
      terrain: ["#6a88b0", "#16294f", 0.16],
      foreground: ["#35507a", "#0a1836", 0.4],
      knight: ["#a3b1dc", "#33488a", 0.1],
      fish: ["#abc6f0", "#12386a", 0.16],
      fog: ["#5d7cae", "#5d7cae", 0],
    },
    mist: "#4d6fa0",
    waterTint: "#0a1c42",
    glint: "#a9c8f2",
    sun: "#ffb070",
    mistAlpha: 0.7,
    fog: 0.12,
    stars: 1,
    night: 1,
    daylight: 0,
    ember: 0,
  },
  Fp = [
    { hour: 3.9, ...kd },
    {
      hour: 5.2,
      sky: ["#28306b", "#434a8e", "#6a65a9", "#9983b8", "#cda2b9", "#f0c4b4"],
      grades: {
        clouds: ["#a79cce", "#c08cb4", 0.16],
        mountainFar: ["#9d9bd2", "#a88cbc", 0.24],
        mountainMid: ["#8585c0", "#7f74ae", 0.26],
        mountainNear: ["#7378b0", "#5f5f9c", 0.28],
        forestFar: ["#7079ac", "#6c68a2", 0.32],
        forestMid: ["#66739f", "#4c5188", 0.3],
        forestNear: ["#65759e", "#363f72", 0.24],
        trees: ["#7584ae", "#30386a", 0.18],
        castle: ["#a7a3d0", "#6a5c98", 0.14],
        terrain: ["#8d99bd", "#3f4474", 0.13],
        foreground: ["#596a94", "#1c2450", 0.3],
        knight: ["#b8b6e0", "#6a5c98", 0.08],
        fish: ["#b2baea", "#44488d", 0.12],
        fog: ["#cdbbdc", "#cdbbdc", 0],
      },
      mist: "#c0a9cf",
      waterTint: "#262f66",
      glint: "#e2c5dc",
      sun: "#ffc48c",
      mistAlpha: 1.7,
      fog: 0.75,
      stars: 0.35,
      night: 0.6,
      daylight: 0.25,
      ember: 0.35,
    },
    {
      hour: 6.9,
      sky: ["#4a70b4", "#7d92c8", "#b9a2c6", "#efb0a6", "#ffc288", "#ffe3a0"],
      grades: {
        clouds: ["#ffd3c0", "#ffb08c", 0.2],
        mountainFar: ["#f2c4c4", "#ffb79a", 0.22],
        mountainMid: ["#d3adbc", "#e09c9c", 0.2],
        mountainNear: ["#c7a7a8", "#c48e8a", 0.18],
        forestFar: ["#dcb9a0", "#e8a884", 0.2],
        forestMid: ["#dbbb98", "#cc9474", 0.15],
        forestNear: ["#e2c096", "#a87858", 0.1],
        trees: ["#f3cc9c", "#a86844", 0.07],
        castle: ["#ffdcb4", "#ff9c64", 0.08],
        terrain: ["#f6d4a6", "#a86844", 0.05],
        foreground: ["#b39a94", "#4c3450", 0.16],
        knight: ["#ffe0c0", "#ff9c64", 0.05],
        fish: ["#ffebcc", "#ec9876", 0.06],
        fog: ["#ffdcbc", "#ffdcbc", 0],
      },
      mist: "#ffd2b0",
      waterTint: "#4a4a70",
      glint: "#ffdfae",
      sun: "#fff2c4",
      mistAlpha: 1.5,
      fog: 0.6,
      stars: 0,
      night: 0.22,
      daylight: 0.8,
      ember: 0.8,
    },
    { hour: 8.8, ...Md },
    { hour: 12.5, ...Md },
    {
      hour: 16,
      sky: ["#467ab8", "#689dcb", "#95bfd6", "#c8d5cb", "#f0deb2", "#ffd995"],
      grades: {
        clouds: ["#fff0d2", "#ffdca0", 0.12],
        mountainFar: ["#fbe6cc", "#ffd8a4", 0.12],
        mountainMid: ["#f4deba", "#eac490", 0.1],
        mountainNear: ["#f6deb0", "#dcb478", 0.09],
        forestFar: ["#ffe6ac", "#e8c078", 0.1],
        forestMid: ["#ffe6a6", "#d8a850", 0.07],
        forestNear: ["#ffe4a2", "#c89040", 0.05],
        trees: ["#ffe6a6", "#e0a040", 0.05],
        castle: ["#ffeac0", "#ffb860", 0.07],
        terrain: ["#ffe8ae", "#e0a040", 0.04],
        foreground: ["#e8cca0", "#503828", 0.06],
        knight: ["#fff0d0", "#ffb860", 0.05],
        fish: ["#fff2d9", "#f5b77a", 0.05],
        fog: ["#ffe8bc", "#ffe8bc", 0],
      },
      mist: "#f4e0b8",
      waterTint: "#33506a",
      glint: "#ffeab0",
      sun: "#fff6cc",
      mistAlpha: 1,
      fog: 0,
      stars: 0,
      night: 0.08,
      daylight: 1,
      ember: 0.3,
    },
    {
      hour: 18.1,
      sky: ["#3b3d80", "#6d4e94", "#af6090", "#e87a68", "#ffa256", "#ffd47c"],
      grades: {
        clouds: ["#ffb09c", "#ff8468", 0.26],
        mountainFar: ["#dc96a6", "#e87c74", 0.26],
        mountainMid: ["#b07c9e", "#a85c80", 0.26],
        mountainNear: ["#9a7090", "#7c4672", 0.24],
        forestFar: ["#b88088", "#a4586c", 0.26],
        forestMid: ["#ac7c7a", "#7c4460", 0.22],
        forestNear: ["#b48272", "#5c3450", 0.18],
        trees: ["#d49672", "#6a3048", 0.13],
        castle: ["#f0b094", "#d05c50", 0.12],
        terrain: ["#dca680", "#7c3c48", 0.1],
        foreground: ["#805c74", "#2c1a40", 0.28],
        knight: ["#f6c4ac", "#e07050", 0.08],
        fish: ["#ffcfb5", "#963f62", 0.1],
        fog: ["#f0a490", "#f0a490", 0],
      },
      mist: "#f0a08c",
      waterTint: "#46305e",
      glint: "#ffc890",
      sun: "#ffe29a",
      mistAlpha: 1.1,
      fog: 0.15,
      stars: 0.04,
      night: 0.45,
      daylight: 0.45,
      ember: 1,
    },
    {
      hour: 19.4,
      sky: ["#1a2356", "#2e3372", "#524486", "#80568c", "#b06c84", "#d8917c"],
      grades: {
        clouds: ["#8c7cb0", "#8c5488", 0.24],
        mountainFar: ["#8478b0", "#6c5088", 0.28],
        mountainMid: ["#6c6ca4", "#483c74", 0.3],
        mountainNear: ["#606696", "#362f62", 0.32],
        forestFar: ["#606890", "#3a3060", 0.36],
        forestMid: ["#566488", "#281f4c", 0.34],
        forestNear: ["#566684", "#1f1b42", 0.3],
        trees: ["#687898", "#241c44", 0.22],
        castle: ["#9e98c0", "#4a3870", 0.15],
        terrain: ["#8290aa", "#2e264e", 0.14],
        foreground: ["#485478", "#140f30", 0.36],
        knight: ["#b8b4d8", "#4a3870", 0.08],
        fish: ["#b9b5e4", "#313e81", 0.16],
        fog: ["#8c78a8", "#8c78a8", 0],
      },
      mist: "#8a6f9c",
      waterTint: "#1f2354",
      glint: "#d8b4cc",
      sun: "#ffa860",
      mistAlpha: 0.9,
      fog: 0.15,
      stars: 0.5,
      night: 0.85,
      daylight: 0.08,
      ember: 0.4,
    },
    { hour: 20.8, ...kd },
  ],
  hl = 7,
  Bo = 0,
  Jd = 18,
  ul = Jd + Lo.length * hl,
  gi = ul + 12,
  wd = gi + 6,
  Sd = Object.fromEntries(Lo.map((c, a) => [c, Jd + a * hl])),
  _o = (c) => [1, 3, 5].map((a) => parseInt(c.slice(a, a + 2), 16));
function Wp(c) {
  const a = [
    ...c.sky.flatMap(_o),
    ...Lo.flatMap((i) => [
      ..._o(c.grades[i][0]),
      ..._o(c.grades[i][1]),
      c.grades[i][2] * 255,
    ]),
    ...[c.mist, c.waterTint, c.glint, c.sun].flatMap(_o),
    c.mistAlpha,
    c.fog,
    c.stars,
    c.night,
    c.daylight,
    c.ember,
  ];
  return Float32Array.from(a);
}
const Gs = Fp.map((c) => ({ hour: c.hour, values: Wp(c) }));
class Ip {
  values = new Float32Array(wd);
  sunProgress = 0;
  moonProgress = 0;
  skyVersion = 0;
  skyApplied = new Float32Array(18).fill(-99);
  cache = new Map();
  queue = [];
  cursor = 0;
  frame = 0;
  get mistAlpha() {
    return this.values[gi];
  }
  get fog() {
    return this.values[gi + 1];
  }
  get stars() {
    return this.values[gi + 2];
  }
  get night() {
    return this.values[gi + 3];
  }
  get daylight() {
    return this.values[gi + 4];
  }
  get ember() {
    return this.values[gi + 5];
  }
  get mistColour() {
    return this.css(ul);
  }
  get waterColour() {
    return this.css(ul + 3);
  }
  get glintColour() {
    return this.css(ul + 6);
  }
  get sunColour() {
    return this.css(ul + 9);
  }
  update(a) {
    this.frame++;
    const i = a.hour;
    ((this.sunProgress = a.sunProgress), (this.moonProgress = a.moonProgress));
    let l = Gs.length - 1;
    for (let g = 0; g < Gs.length; g++) i >= Gs[g].hour && (l = g);
    i < Gs[0].hour && (l = Gs.length - 1);
    const o = Gs[l],
      r = Gs[(l + 1) % Gs.length],
      u = (r.hour - o.hour + 24) % 24,
      d = Q(((i - o.hour + 24) % 24) / u, 0, 1),
      h = d * d * (3 - 2 * d);
    for (let g = 0; g < wd; g++)
      this.values[g] = o.values[g] + (r.values[g] - o.values[g]) * h;
    for (let g = 0; g < 18; g++)
      if (Math.abs(this.values[Bo + g] - this.skyApplied[g]) > 0.9) {
        (this.skyApplied.set(this.values.subarray(Bo, Bo + 18)),
          this.skyVersion++);
        break;
      }
    this.refresh(a.gliding ? 56e4 : 26e4);
  }
  skyStops() {
    return Array.from({ length: 6 }, (a, i) => {
      const l = Bo + i * 3,
        o = this.values;
      return (
        ((255 << 24) |
          (Math.round(o[l + 2]) << 16) |
          (Math.round(o[l + 1]) << 8) |
          Math.round(o[l])) >>>
        0
      );
    });
  }
  lit(a, i, l = !1) {
    let o = this.cache.get(a);
    return (
      o ||
        ((o = {
          src: a,
          out: a,
          offset: Sd[i],
          applied: new Float32Array(hl),
          lastSeen: -2,
        }),
        o.applied.set([255, 255, 255, 255, 255, 255, 0]),
        this.cache.set(a, o),
        this.queue.push(o)),
      (l || (o.lastSeen < this.frame - 1 && this.stale(o))) && this.regrade(o),
      (o.lastSeen = this.frame),
      o.out
    );
  }
  litColour(a, i) {
    const l = Sd[i],
      o = this.values,
      r = o[l + 6] / 255,
      u = (d, h) =>
        Math.round(((d * o[l + h]) / 255) * (1 - r) + o[l + 3 + h] * r);
    return `rgb(${u(a & 255, 0)},${u((a >>> 8) & 255, 1)},${u((a >>> 16) & 255, 2)})`;
  }
  css(a) {
    const i = this.values;
    return `rgb(${Math.round(i[a])},${Math.round(i[a + 1])},${Math.round(i[a + 2])})`;
  }
  stale(a) {
    for (let i = 0; i < hl; i++)
      if (Math.abs(this.values[a.offset + i] - a.applied[i]) > 1.2) return !0;
    return a.out !== a.src && this.neutral(a.offset);
  }
  neutral(a) {
    const i = this.values;
    return (
      i[a] > 254.5 && i[a + 1] > 254.5 && i[a + 2] > 254.5 && i[a + 6] < 0.5
    );
  }
  refresh(a) {
    for (let i = 0; i < this.queue.length && a > 0; i++) {
      this.cursor = (this.cursor + 1) % this.queue.length;
      const l = this.queue[this.cursor];
      l.lastSeen < this.frame - 1 ||
        !this.stale(l) ||
        (this.regrade(l), (a -= l.src.width * l.src.height));
    }
  }
  regrade(a) {
    const { src: i, offset: l } = a;
    if ((a.applied.set(this.values.subarray(l, l + hl)), this.neutral(l))) {
      a.out = i;
      return;
    }
    a.out === i && (a.out = ms(i.width, i.height));
    const o = Ua(a.out),
      { width: r, height: u } = i;
    ((o.globalAlpha = 1),
      (o.globalCompositeOperation = "copy"),
      o.drawImage(i, 0, 0),
      (o.globalCompositeOperation = "multiply"),
      (o.fillStyle = this.css(l)),
      o.fillRect(0, 0, r, u),
      (o.globalCompositeOperation = "source-over"),
      (o.globalAlpha = this.values[l + 6] / 255),
      (o.fillStyle = this.css(l + 3)),
      o.fillRect(0, 0, r, u),
      (o.globalAlpha = 1),
      (o.globalCompositeOperation = "destination-in"),
      o.drawImage(i, 0, 0),
      (o.globalCompositeOperation = "source-over"));
  }
}
const $d = {
    async read(c) {
      try {
        return localStorage.getItem(`emberwatch:${c}`);
      } catch {
        return null;
      }
    },
    async write(c, a) {
      try {
        localStorage.setItem(`emberwatch:${c}`, a);
      } catch {}
    },
  },
  ml = () => window.desktop?.saves ?? $d;
function Pp(c) {
  if (!c) return null;
  try {
    const a = JSON.parse(c);
    if (
      !a ||
      (a.version !== 1 && a.version !== 2 && a.version !== 3) ||
      !a.settings ||
      typeof a.settings.zoom != "number" ||
      !Number.isFinite(a.settings.zoom)
    )
      return null;
    const l = {
      version: 3,
      settings: {
        zoom: Math.round(a.settings.zoom),
        ...(typeof a.settings.volume == "number" &&
        Number.isFinite(a.settings.volume)
          ? { volume: a.settings.volume }
          : {}),
        ...(typeof a.settings.muted == "boolean"
          ? { muted: a.settings.muted }
          : {}),
        ...(typeof a.settings.follow == "boolean"
          ? { follow: a.settings.follow }
          : {}),
      },
    };
    return (
      a.kingdom && typeof a.kingdom == "object" && (l.kingdom = a.kingdom),
      (a.version === 2 || a.version === 3) &&
        (a.resources &&
          typeof a.resources == "object" &&
          (l.resources = a.resources),
        Array.isArray(a.buildings) && (l.buildings = a.buildings),
        Array.isArray(a.villagers) && (l.villagers = a.villagers),
        a.player && typeof a.player == "object" && (l.player = a.player),
        a.world && typeof a.world == "object" && (l.world = a.world),
        Array.isArray(a.rifts) && (l.rifts = a.rifts),
        a.version === 3 &&
          a.survival &&
          typeof a.survival == "object" &&
          (l.survival = a.survival)),
      l
    );
  } catch {
    return null;
  }
}
async function t4(c = "profile") {
  try {
    const a = await ml().read(c);
    return Pp(a);
  } catch {
    return null;
  }
}
let Mu = Promise.resolve();
function e4(c, a = "profile") {
  const i = JSON.stringify({ ...c, version: 3 }),
    l = ml();
  return l === $d
    ? l.write(a, i)
    : ((Mu = Mu.then(() => l.write(a, i)).catch((o) => {
        console.warn("Could not write Emberwatch save", o);
      })),
      Mu);
}
async function a4(c = "profile") {
  try {
    const a = await ml().read(c);
    a && (await ml().write(`${c}-backup-${Date.now()}`, a));
  } catch {}
}
async function s4(c, a, i = "profile") {
  await ml().write(i, JSON.stringify({ version: 3, settings: c, survival: a }));
}
const i4 = [
    [-1385, 10],
    [-1362, 10],
    [-1150, 5],
    [-909, 5],
    [-887, 5],
    [-702, 10],
    [-495, 5],
    [-472, 5],
    [-346, 10],
    [-193, 10],
    [-170, 10],
    [104, 10],
    [127, 10],
    [150, 10],
    [413, 5],
    [436, 5],
    [566, 10],
    [842, 5],
    [865, 5],
    [1008, 10],
    [1281, 5],
    [1304, 5],
    [1430, 10],
  ],
  n4 = [
    [-1525, 35],
    [-1032, 30],
    [-610, 35],
    [-115, 30],
    [363, 30],
    [717, 35],
    [1140, 30],
    [1530, 35],
  ];
function xd(c, a) {
  return c.map(([i, l]) => ({
    id: `${a}:${i}`,
    x: I.castleX + i,
    value: l,
    kind: a,
  }));
}
const Uu = [...xd(i4, "coin"), ...xd(n4, "cache")].sort((c, a) => c.x - a.x),
  Fd = 0.95;
class l4 {
  taken = new Set();
  bursts = [];
  has(a) {
    return this.taken.has(a.id);
  }
  get ids() {
    return Array.from(this.taken);
  }
  restore(a) {
    ((this.taken = new Set(
      Uu.filter((i) => a.includes(i.id)).map((i) => i.id),
    )),
      (this.bursts.length = 0));
  }
  update(a, i, l) {
    for (let r = this.bursts.length - 1; r >= 0; r--)
      (this.bursts[r].age += a) >= Fd && this.bursts.splice(r, 1);
    let o = 0;
    for (const r of Uu) {
      const u = r.kind === "coin" ? 10 : 15;
      r.x < Math.min(i, l) - u ||
        r.x > Math.max(i, l) + u ||
        this.has(r) ||
        (this.taken.add(r.id),
        this.bursts.push({ item: r, age: 0 }),
        (o += r.value));
    }
    return o;
  }
}
const Vs = [
    { name: "Watchtower", cost: 30 },
    { name: "Stone Outpost", cost: 90 },
    { name: "Fortified Keep", cost: 200 },
    { name: "Royal Castle", cost: null },
  ],
  o4 = 1.45,
  c4 = 84;
class r4 {
  treasures = new l4();
  tier = 1;
  balance = 0;
  progress = 1;
  get level() {
    return this.tier;
  }
  get coins() {
    return this.balance;
  }
  get cost() {
    return Vs[this.tier - 1].cost;
  }
  get building() {
    return this.progress < 1;
  }
  addCoins(a) {
    a > 0 && Number.isFinite(a) && (this.balance += Math.floor(a));
  }
  spendCoins(a) {
    return a <= 0 || !Number.isFinite(a) || a > this.balance
      ? !1
      : ((this.balance -= Math.floor(a)), !0);
  }
  near(a) {
    return Math.abs(a - I.castleX) <= c4;
  }
  upgrade(a) {
    const i = this.cost;
    return !this.near(a) || this.building || i === null || i > this.balance
      ? !1
      : ((this.balance -= i), this.tier++, (this.progress = 0), !0);
  }
  update(a, i, l) {
    this.progress = Math.min(1, this.progress + a / o4);
    const o = this.treasures.update(a, i, l);
    return ((this.balance += o), o);
  }
  restore(a) {
    !a ||
      !Number.isInteger(a.level) ||
      a.level < 1 ||
      a.level > Vs.length ||
      !Number.isSafeInteger(a.coins) ||
      a.coins < 0 ||
      !Array.isArray(a.collected) ||
      ((this.tier = a.level),
      (this.balance = a.coins),
      this.treasures.restore(a.collected),
      (this.progress = 1));
  }
  snapshot() {
    return {
      level: this.level,
      coins: this.coins,
      collected: this.treasures.ids,
    };
  }
}
const Xo = [
    { id: "firstNight", label: "First Night Survived" },
    { id: "firstWall", label: "First Wall Defended" },
    { id: "firstCommander", label: "First Commander Slain" },
    { id: "firstBoss", label: "The Overlord Falls" },
    { id: "sevenNights", label: "Seven Nights Survived" },
    { id: "castleMax", label: "Castle Fully Built" },
  ],
  u4 = {
    breach: [-9, -8],
    commanderSlain: [8, 12],
    bossSlain: [22, 26],
    bossArrives: [-14, -10],
    invasionWon: [12, 10],
  },
  f4 = (c) => c === "story" || c === "kingdom" || c === "infernal",
  ku = (c, a, i, l) =>
    typeof c == "number" && Number.isFinite(c) ? Q(c, i, l) : a;
class gl {
  castleHp = 1;
  castleMax = 1;
  civilian = 70;
  soldier = 70;
  difficulty = "kingdom";
  shake = !0;
  defeated = !1;
  stats = { demons: 0, coins: 0, buildings: 0, bosses: 0 };
  milestones = new Set();
  bossRewards = [];
  static maxFor(a) {
    return 180 + Math.max(1, a) * 70;
  }
  setLevel(a) {
    const i = gl.maxFor(a);
    if (this.castleMax <= 1) {
      ((this.castleMax = i), (this.castleHp = i));
      return;
    }
    if (i === this.castleMax) return;
    const l = this.castleHp / this.castleMax;
    ((this.castleMax = i),
      (this.castleHp = Math.max(1, Math.round(i * Math.max(l, 0.2)))));
  }
  hitCastle(a) {
    if (this.defeated) return !1;
    const i = Math.max(1, Math.round(a * We[this.difficulty].damage));
    return (
      (this.castleHp = Math.max(0, this.castleHp - i)),
      (this.civilian = Q(this.civilian - 0.8, 0, 100)),
      (this.soldier = Q(this.soldier - 0.4, 0, 100)),
      this.castleHp <= 0 && (this.defeated = !0),
      this.defeated
    );
  }
  heal(a) {
    this.defeated ||
      (this.castleHp = Math.min(this.castleMax, this.castleHp + a));
  }
  morale(a) {
    const [i, l] = u4[a];
    ((this.civilian = Q(this.civilian + i, 0, 100)),
      (this.soldier = Q(this.soldier + l, 0, 100)));
  }
  rally(a = 0.7) {
    this.soldier = Q(this.soldier + a, 0, 100);
  }
  update(a, i, l) {
    if (this.defeated) return;
    const o = We[this.difficulty].recovery;
    if (i) this.civilian = Q(this.civilian - a * 0.05, 0, 100);
    else {
      const r = l > 0 ? 80 : 45;
      ((this.civilian = this.towards(this.civilian, r, a * 0.45 * o)),
        (this.soldier = this.towards(this.soldier, 75, a * 0.35 * o)),
        this.heal(a * 1.4 * o * (0.7 + (this.civilian / 100) * 0.6)));
    }
  }
  towards(a, i, l) {
    return a < i ? Math.min(i, a + l) : Math.max(i, a - l);
  }
  get soldierFactor() {
    return 0.85 + (this.soldier / 100) * 0.3;
  }
  get hesitates() {
    return this.soldier < 25 && Math.random() < 0.3;
  }
  get civilianFactor() {
    return 0.9 + (this.civilian / 100) * 0.2;
  }
  dawnRepair() {
    const a = 0.3 * We[this.difficulty].recovery;
    this.heal(Math.round(this.castleMax * a));
  }
  claimBossReward(a) {
    return this.bossRewards.includes(a)
      ? !1
      : (this.bossRewards.push(a), this.stats.bosses++, !0);
  }
  unlock(a) {
    return this.milestones.has(a)
      ? null
      : (this.milestones.add(a), Xo.find((i) => i.id === a).label);
  }
  snapshot() {
    return {
      castleFrac: Math.round((this.castleHp / this.castleMax) * 1e3) / 1e3,
      civilian: Math.round(this.civilian),
      soldier: Math.round(this.soldier),
      difficulty: this.difficulty,
      shake: this.shake,
      stats: { ...this.stats },
      milestones: [...this.milestones],
      bossRewards: [...this.bossRewards],
    };
  }
  restore(a, i) {
    ((this.defeated = !1), (this.castleMax = gl.maxFor(i)));
    const l = ku(a?.castleFrac, 1, 0, 1);
    ((this.castleHp = Math.max(
      1,
      Math.round(this.castleMax * Math.max(l, 0.25)),
    )),
      (this.civilian = ku(a?.civilian, 70, 0, 100)),
      (this.soldier = ku(a?.soldier, 70, 0, 100)),
      f4(a?.difficulty) && (this.difficulty = a.difficulty),
      typeof a?.shake == "boolean" && (this.shake = a.shake));
    const o = a?.stats,
      r = (u) =>
        typeof u == "number" && Number.isFinite(u) && u >= 0
          ? Math.floor(u)
          : 0;
    ((this.stats = {
      demons: r(o?.demons),
      coins: r(o?.coins),
      buildings: r(o?.buildings),
      bosses: r(o?.bosses),
    }),
      this.milestones.clear());
    for (const u of Array.isArray(a?.milestones) ? a.milestones : [])
      Xo.some((d) => d.id === u) && this.milestones.add(u);
    this.bossRewards.length = 0;
    for (const u of Array.isArray(a?.bossRewards) ? a.bossRewards : [])
      Number.isInteger(u) &&
        u > 0 &&
        !this.bossRewards.includes(u) &&
        this.bossRewards.push(u);
  }
}
const Va = z("#2b2231"),
  h4 = z("#2a2340");
function Yo(c, a, i) {
  const l = new dt(c, a),
    o = Ja(i),
    r = [],
    u = [],
    d = [],
    h = a,
    g = (R, E, j, F, lt) => {
      for (let nt = E; nt < E + F; nt++)
        for (let P = R; P < R + j; P++)
          l.get(P, nt) && l.set(P, nt, ma(l.get(P, nt), h4, lt));
    },
    y = (R, E, j, F, lt, nt = 0) => {
      for (let P = 0; P < F; P++) {
        const ut = E + P,
          xt = Math.floor(ut / 5);
        for (let G = 0; G < j; G++) {
          const at = R + G,
            gt = at + (xt % 2) * 5 + Math.floor(J(xt, 0, 2) * 4),
            Et = Math.floor(gt / 9),
            Ut = G / Math.max(1, j - 1),
            O = (Le(at, ut) - 0.5) * 0.12;
          let Z = 4 + nt;
          if (lt) {
            const rt = Ut + O;
            Z +=
              rt < 0.08
                ? 0
                : rt < 0.4
                  ? 1
                  : rt < 0.68
                    ? 0
                    : rt < 0.86
                      ? -1
                      : -2;
          } else G === 0 ? (Z += 1) : G >= j - 2 && (Z -= 1);
          const st = J(Et, xt, 11);
          st > 0.84 ? (Z += 1) : st < 0.16 && (Z -= 1);
          const ct = ut % 5 === 4,
            ot = gt % 9 === 0;
          (ct || ot ? (Z -= 1) : ut % 5 === 0 && st > 0.45 && (Z += 0.5),
            ae(at / 9, ut / 7, 5) > 0.66 && (Z -= Le(at, ut) > 0.45 ? 1 : 0),
            ut > h - 16 && ae(at / 5, ut / 4, 8) > 0.45 && (Z -= 1),
            l.set(at, ut, kt[Q(Math.round(Z), 0, 6)]));
        }
      }
      (l.rect(R - 1, E, 1, F, Va), l.rect(R + j, E, 1, F, Va));
    },
    b = (R, E, j, F = 0) => {
      (y(R - 2, E, j + 4, 7, !1, F),
        l.rect(R - 2, E, j + 4, 1, kt[Q(6 + F, 0, 6)]),
        l.rect(R - 2, E + 6, j + 4, 1, kt[Q(1 + F, 0, 6)]));
      for (let P = R; P < R + j; P += 6)
        l.rect(P, E + 7, 2, 3, kt[Q(2 + F, 0, 6)]);
      const lt = Math.floor((j + 4 + 4) / 9),
        nt = Math.floor((j + 4 - (lt * 9 - 4)) / 2);
      for (let P = 0; P < lt; P++) {
        const ut = R - 2 + nt + P * 9;
        (y(ut, E - 6, 5, 6, !1, F),
          l.rect(ut - 1, E - 7, 7, 1, Va),
          l.rect(ut, E - 6, 5, 1, kt[Q(6 + F, 0, 6)]));
      }
    },
    p = (R, E, j, F) => {
      const lt = Math.floor(E / 4),
        nt = R + (lt % 2) * 3;
      let P = j < 0.22 ? 4 : j < 0.5 ? 3 : j < 0.76 ? 2 : 1;
      return (
        E % 4 === 3 || nt % 6 === 0
          ? (P -= 1)
          : E % 4 === 0 && j < 0.6 && (P += 1),
        J(Math.floor(nt / 6), lt, 17) > 0.86 && (P += j < 0.5 ? 1 : -1),
        da[Q(P + F, 0, 5)]
      );
    },
    M = (R, E) => {
      (l.rect(R, E - 8, 1, 9, Va),
        l.disc(R, E - 3, 1, ht[2]),
        l.set(R - 1, E - 4, ht[3]));
    },
    k = (R, E, j, F, lt = 0) => {
      for (let nt = 0; nt < F; nt++) {
        const P = (nt + 1) / F,
          ut = Math.max(
            0,
            Math.round(j * Math.pow(P, 1.12) + (P > 0.9 ? (P - 0.9) * 30 : 0)),
          ),
          xt = E - F + nt;
        for (let G = -ut; G <= ut; G++)
          l.set(R + G, xt, p(R + G, xt, (G + ut) / Math.max(1, ut * 2), lt));
        (l.set(R - ut - 1, xt, Va), l.set(R + ut + 1, xt, Va));
      }
      (l.rect(R - j - 4, E, j * 2 + 9, 2, da[0]),
        l.rect(R - j - 3, E, j, 1, da[4]),
        M(R, E - F));
    },
    w = (R, E, j, F) => {
      (l.rect(R - 1, E, j + 2, F + 1, Va),
        l.rect(R, E - 1, j, 1, Va),
        l.rect(R - 1, E - 2, j + 2, 1, kt[6]),
        l.rect(R - 2, E + F + 1, j + 4, 2, kt[6]),
        l.rect(R - 1, E + F + 3, j + 3, 1, kt[2]));
      for (let lt = 0; lt < F; lt++)
        for (let nt = 0; nt < j; nt++) {
          if (lt === 0 && (nt === 0 || nt === j - 1) && j > 2) continue;
          const P = lt / F;
          l.set(R + nt, E + lt, ga[P > 0.65 ? 3 : P > 0.3 ? 2 : 1]);
        }
      (j >= 4 &&
        (l.rect(R + Math.floor(j / 2), E, 1, F, tt[1]),
        l.rect(R, E + Math.floor(F * 0.45), j, 1, tt[1])),
        r.push({ x: R + j / 2, y: E + F / 2, w: j, h: F }));
    },
    T = (R, E) => {
      (l.rect(R, E, 2, 7, Va),
        l.rect(R - 1, E + 2, 4, 1, Va),
        l.rect(R - 1, E + 7, 4, 1, kt[6]));
    },
    D = (R, E, j, F) => {
      (l.rect(R, E - j, 1, j, tt[1]),
        l.disc(R, E - j - 1, 1, ht[2]),
        u.push({
          x: R + 1,
          y: E - j + 1,
          length: F,
          size: Math.round(F * 0.5),
        }));
    },
    B = (R, E, j) => {
      l.rect(R - 2, E - 2, 15, 2, tt[2]);
      for (let nt = 0; nt < j; nt++)
        for (let P = 0; P < 11; P++) {
          if (nt > j - 6 && Math.abs(P - 5) < nt - (j - 6)) continue;
          let ut = Te[P < 3 ? 3 : P < 8 ? 2 : 1];
          ((P === 0 || P === 10) && (ut = ht[1]), l.set(R + P, E + nt, ut));
        }
      const F = R + 5,
        lt = E + Math.floor(j * 0.42);
      (l.disc(F, lt, 2, ht[2]),
        l.rect(F, lt + 2, 1, 4, ht[2]),
        l.set(F - 3, lt - 5, ht[3]),
        l.set(F, lt - 6, ht[3]),
        l.set(F + 3, lt - 5, ht[3]),
        l.rect(F - 3, lt - 4, 7, 1, ht[2]));
    },
    A = (R, E, j, F) => {
      const lt = Fe.oak;
      for (let nt = 0; nt < j * F * 0.55; nt++) {
        const P = o.next() * 2 - 1,
          ut = o.next() ** 1.7;
        if (Math.abs(P) > 1 - ut * 0.8 + ae(nt / 9, 0, 3) * 0.3) continue;
        const xt = Math.round(R + (P * j) / 2),
          G = Math.round(E - ut * F);
        if (!l.get(xt, G)) continue;
        const at = lt[o.int(1, 4)];
        (l.set(xt, G, at), l.set(xt + 1, G, at), l.set(xt, G + 1, lt[0]));
      }
    },
    _ = (R) => {
      const E = h - 38,
        j = 15;
      for (let F = E - j - 5; F < h; F++)
        for (let lt = R - j - 5; lt <= R + j + 5; lt++) {
          const nt = lt - R,
            P = Math.min(0, F - E),
            ut = Math.sqrt(nt * nt + P * P);
          if (!(ut > j + 4.5))
            if (ut > j) {
              const xt =
                F < E
                  ? Math.floor((Math.atan2(P, nt) + Math.PI) * 4.5)
                  : Math.floor(F / 6);
              l.set(lt, F, ut > j + 3.5 ? kt[1] : kt[xt % 2 ? 6 : 4]);
            } else {
              const G = Math.hypot(nt * 1.2, F - h + 4) + (Le(lt, F) - 0.5) * 6;
              l.set(
                lt,
                F,
                G < 9 ? ga[1] : G < 15 ? ga[0] : G < 22 ? tt[1] : tt[0],
              );
            }
        }
      for (let F = R - 12; F <= R + 12; F += 4) {
        const lt = E - Math.floor(Math.sqrt(j * j - (F - R) ** 2));
        (l.rect(F, lt, 1, E - lt - 2, Jt[2]), l.set(F, E - 2, Jt[4]));
      }
      for (const F of [E - 10, E - 4]) l.rect(R - 13, F, 27, 1, Jt[1]);
      r.push({ x: R, y: h - 12, w: 20, h: 20 });
      for (const F of [R - j - 9, R + j + 9])
        (l.rect(F, h - 36, 2, 7, tt[1]),
          l.rect(F - 1, h - 37, 4, 2, Jt[1]),
          d.push({ x: F + 1, y: h - 39 }));
    },
    V = [];
  return {
    b: l,
    rng: o,
    G: h,
    windows: r,
    flags: u,
    torches: d,
    chimneys: V,
    masonry: y,
    merlons: b,
    cone: k,
    finial: M,
    shingle: p,
    windowAt: w,
    slit: T,
    flag: D,
    banner: B,
    darken: g,
    ivy: A,
    gate: _,
    finish: () => {
      const R = new dt(c, a),
        E = new Set(ga);
      return (
        l.data.forEach((j, F) => {
          E.has(j) && (R.data[F] = j);
        }),
        {
          emissive: R.toSurface(),
          surface: l.toSurface(),
          width: c,
          height: a,
          windows: r,
          flags: u,
          torches: d,
          chimneys: V,
        }
      );
    },
  };
}
function d4() {
  const {
    b: c,
    rng: a,
    G: i,
    chimneys: l,
    masonry: o,
    merlons: r,
    cone: u,
    finial: d,
    shingle: h,
    windowAt: g,
    slit: y,
    flag: b,
    banner: p,
    darken: M,
    ivy: k,
    gate: w,
    finish: T,
  } = Yo(300, 210, 9);
  (o(66, 92, 24, i - 92, !0, -1),
    r(66, 92, 24, -1),
    u(78, 84, 13, 30, -1),
    y(77, 101),
    o(208, 82, 26, i - 82, !0, -1),
    r(208, 82, 26, -1),
    u(221, 74, 14, 36, -1),
    y(220, 92),
    b(221, 37, 14, 18),
    o(160, 56, 30, i - 56, !0, -1),
    r(160, 56, 30, -1),
    u(175, 48, 17, 40),
    g(172, 68, 5, 10),
    M(160, 65, 30, 2, 0.3),
    b(175, 9, 8, 26),
    o(100, 86, 72, i - 86, !1, 0));
  const D = 46,
    B = 88;
  for (let L = D; L <= B; L++) {
    const R = (L - D) / (B - D),
      E = Math.round(R * 42);
    for (let j = -E; j <= E; j++)
      c.set(136 + j, L, h(136 + j, L, j < 0 ? 0.35 : 0.68, 0));
    (c.rect(136 - E - 2, L, 3, 1, da[5]), c.rect(136 + E, L, 3, 1, da[0]));
  }
  (c.rect(92, B + 1, 89, 2, da[0]),
    M(100, B + 3, 72, 3, 0.35),
    d(136, D),
    o(129, 66, 15, 15, !1, 1));
  for (let L = 0; L < 9; L++)
    c.rect(136 - L - 1, 58 + L, L * 2 + 3, 1, L % 4 === 3 ? da[1] : da[3]);
  (g(134, 69, 5, 8),
    o(111, 52, 9, 24, !1, -1),
    c.rect(109, 50, 13, 3, kt[2]),
    l.push({ x: 115, y: 48 }));
  for (const L of [108, 122, 147, 160]) g(L, 98, 4, 9);
  (o(36, 138, 228, i - 138, !1, 0), r(36, 138, 228));
  for (const L of [68, 84, 210, 226]) y(L, 154);
  (c.rect(36, 170, 228, 2, kt[5]), c.rect(36, 172, 228, 1, kt[2]));
  const A = (L, R, E, j) => {
    (M(L + R, 146, 9, i - 146, 0.32),
      o(L, E, R, i - E, !0, 0),
      o(L - 3, i - 20, R + 6, 20, !0, -1),
      c.rect(L - 3, i - 21, R + 6, 1, kt[5]),
      r(L, E, R),
      M(L, E + 10, R, 2, 0.28));
    const F = L + Math.floor(R / 2);
    (u(F, E - 8, Math.floor(R / 2) - 1, j),
      g(F - 2, E + 18, 5, 11),
      g(F - 2, E + 46, 5, 9),
      y(F - 10, E + 34),
      y(F + 9, E + 62),
      b(F, E - 8 - j - 6, 10, 22));
  };
  (A(20, 40, 104, 42),
    A(238, 42, 94, 48),
    M(175, 144, 10, i - 144, 0.3),
    o(116, 122, 48, i - 122, !1, 1),
    r(116, 122, 48));
  for (const L of [102, 158])
    (o(L, 116, 20, i - 116, !0, 0),
      r(L, 116, 20),
      u(L + 10, 108, 11, 28),
      g(L + 8, 132, 4, 8),
      y(L + 9, 156));
  w(140);
  const _ = 140,
    V = 15;
  (p(_ - 5, 131, 20),
    p(196, 147, 24),
    p(91, 147, 24),
    k(26, i, 26, 64),
    k(78, i, 30, 30),
    k(188, i, 16, 46),
    k(276, i, 18, 34));
  for (let L = 12; L < 290; L += a.int(3, 7)) {
    if (Math.abs(L - _) < V + 4) continue;
    const R = a.int(1, 3);
    (c.disc(L, i - 2, R, Jt[a.int(1, 3)]),
      c.rect(L - 1, i - 2 - R, 2, 1, Jt[4]));
  }
  return T();
}
const ee = [...tt, z("#cf9554"), z("#f5c879")],
  m4 = ["#301924", "#54232a", "#813635", "#b35332", "#df793c", "#ffc264"].map(
    (c) => z(c),
  ),
  ha = tt[0];
function Qu(c) {
  const { b: a, G: i, windows: l, torches: o, rng: r, finial: u } = c;
  function d(k, w, T, D = 6, B = !1) {
    const A = w + (B ? 6 : 0);
    a.rect(k - 1, A, D + 2, T - A, ha);
    for (let _ = 0; _ < D; _++) {
      const V = B ? Math.abs((D >> 1) - _) * 2 : 0,
        L = (_ < 2 ? 4 : _ >= D - 2 ? 2 : 3) + (J(k, 0) > 0.68 ? 1 : 0);
      for (let R = w + V; R < T; R++) {
        const E = J(k + _, R >> 2),
          j = E < 0.12 ? -1 : E > 0.85 ? 1 : 0;
        a.set(
          k + _,
          R,
          ee[R < w + V + 2 ? 5 : Q(L + j - (R > i - 7 ? 1 : 0), 1, 5)],
        );
      }
    }
  }
  function h(k, w, T, D = 4) {
    (a.rect(k - 1, w - 1, T + 2, D + 3, ha),
      a.rect(k, w, T, D, ee[3]),
      a.rect(k, w, T, 1, ee[5]),
      a.rect(k, w + D - 1, T, 1, ee[2]));
    for (let B = 2; B < T - 3; B += r.int(4, 10))
      a.rect(k + B, w + 1, 3, 1, r.pick([ee[2], ee[4]]));
    for (const B of [k + 1, k + T - 4])
      (a.rect(B, w, 3, D, Jt[1]),
        a.rect(B, w, 3, 1, Jt[3]),
        a.set(B + 1, w + 2, kt[5]));
  }
  function g(k, w, T, D) {
    (a.line(k - 2, w - 2, k + T - 2, w + D - 2, ha, 5),
      a.line(k - 1, w - 1, k + T - 1, w + D - 1, ee[3], 3),
      a.line(k - 1, w - 1, k + T - 1, w + D - 1, ee[5]));
  }
  function y(k, w, T, D = i) {
    for (let A = 0; A < w; A++) {
      const _ = k + A * 6,
        V = D - T + r.int(-2, 2);
      d(_, V + 6, D, 5);
      for (let L = 0; L < 7; L++) {
        const R = L >> 1;
        (a.rect(_ + 2 - R, V + L, R * 2 + 1, 1, ha),
          a.rect(_ + 2 - R, V + L, R + 1, 1, L < 5 ? ee[5] : ee[4]),
          R && a.rect(_ + 3, V + L, R, 1, ee[2]));
      }
    }
    const B = w * 6;
    (h(k - 1, D - T + 11, B + 1, 3), T > 24 && h(k - 1, D - 10, B + 1, 3));
    for (let A = k; A < k + B; A += 18)
      (a.rect(A, D - T + 9, 3, 7, ee[1]),
        a.line(A, D - T + 9, A + 2, D - T + 14, ee[5]),
        a.set(A + 1, D - T + 11, kt[5]));
  }
  function b(k, w, T, D, B = !1) {
    const A = B ? da : m4;
    for (let _ = 0; _ < D; _++) {
      const V = (_ + 1) / D,
        L = Math.round(T * (0.09 + 0.91 * V ** 1.35)),
        R = Math.floor(_ / 4);
      for (let E = -L; E <= L; E++) {
        const j = E + L + (R % 2) * 3,
          F = J(Math.floor(j / 6), R, 12);
        let lt = E < -L * 0.36 ? 4 : E < L * 0.52 ? 3 : 2;
        (F < 0.18 && lt--,
          F > 0.8 && lt++,
          (_ % 4 === 3 || j % 6 === 0) && lt--,
          _ % 4 === 0 && E < 0 && lt++,
          a.set(k + E, w + _, A[Q(lt, 0, 5)]));
      }
      (a.rect(k - L - 2, w + _, 2, 1, ha),
        a.rect(k - L, w + _, 2, 1, A[5]),
        a.rect(k + L, w + _, 2, 1, ha),
        a.set(k - Math.round(L * 0.36), w + _, A[4]));
    }
    h(k - T, w + D, T * 2 + 1);
    for (let _ = -T + 4; _ < T; _ += 7)
      (a.rect(k + _, w + D + 4, 3, 3, ha), a.set(k + _, w + D + 4, ee[4]));
    (a.rect(k - 5, w - 2, 11, 3, A[1]),
      a.rect(k - 5, w - 2, 9, 1, A[5]),
      u(k, w));
  }
  function p(k, w, T) {
    const D = k - T,
      B = T * 2 + 1;
    a.rect(D, w, B, 36, ha);
    for (let A = -1; A <= 1; A++) {
      const _ = k + A * (T - 13);
      (a.rect(_ - 6, w + 6, 13, 13, ee[1]),
        a.rect(_ - 5, w + 8, 11, 10, ga[0]),
        a.rect(_ - 5, w + 10, 11, 8, ga[1]),
        a.rect(_ - 4, w + 12, 9, 6, ga[2]),
        a.rect(_ - 1, w + 8, 2, 12, ee[1]),
        a.rect(_ - 6, w + 11, 13, 1, ee[1]),
        l.push({ x: _, y: w + 14, w: 9, h: 10 }));
    }
    for (const A of [-1, 1]) {
      const _ = k + A * (T - 3);
      (g(_, w + 14, -A * 10, -11),
        d(_ - 2, w, w + 34, 5),
        d(k + A * 10 - 2, w, w + 30, 4));
    }
    a.rect(D - 2, w + 22, B + 4, 11, ee[2]);
    for (let A = -T; A <= T; A += 4)
      (a.rect(k + A, w + 22, 3, 11, r.pick([ee[3], ee[2], ee[4]])),
        a.set(k + A + 1, w + 25, ee[5]));
    for (let A = 0; A <= 6; A++)
      d(D - 4 + Math.round(((B + 4) * A) / 6), w + 16, w + 34, 4);
    (h(D - 5, w + 18, B + 10, 3), h(D - 5, w + 32, B + 10, 5));
  }
  function M(k) {
    a.rect(k - 16, i - 44, 33, 44, ha);
    for (let w = -14; w <= 14; w++) {
      const T = i - 42 + Math.max(0, Math.abs(w) - 8);
      for (let D = T; D < i; D++) {
        const B = Math.hypot(w, (i - D) * 0.72) + J(w, D) * 2;
        a.set(k + w, D, B < 12 ? ga[0] : B < 17 ? ee[2] : B < 22 ? ee[1] : ha);
      }
    }
    for (const w of [-1, 1]) {
      const T = k + w * 19;
      d(T - 4, i - 52, i, 8);
      for (const D of [i - 44, i - 11])
        (a.rect(T - 5, D, 10, 4, Jt[0]),
          a.rect(T - 5, D, 10, 1, Jt[2]),
          a.set(T - 3, D + 1, Jt[4]),
          a.set(T + 2, D + 1, Jt[3]));
      (a.rect(T - 1, i - 30, 2, 9, ha),
        a.rect(T - 2, i - 31, 5, 3, Jt[1]),
        o.push({ x: T, y: i - 33 }));
    }
    (h(k - 26, i - 49, 53, 5), l.push({ x: k, y: i - 16, w: 16, h: 24 }));
  }
  return {
    post: d,
    beam: h,
    brace: g,
    stockade: y,
    roof: b,
    lookout: p,
    simpleGate: M,
  };
}
function g4() {
  const c = Yo(182, 143, 81),
    { b: a, G: i, flag: l, banner: o, ivy: r, chimneys: u } = c,
    {
      post: d,
      beam: h,
      brace: g,
      stockade: y,
      lookout: b,
      roof: p,
      simpleGate: M,
    } = Qu(c),
    k = 87;
  (a.rect(21, i - 42, 48, 35, ee[1]), a.rect(34, i - 68, 10, 24, ha));
  for (let w = 0; w < 18; w += 3)
    (a.rect(35, i - 67 + w, 8, 2, kt[w % 2 ? 3 : 2]),
      a.rect(35, i - 67 + w, w % 2 ? 3 : 5, 2, kt[4]));
  (a.rect(32, i - 69, 14, 3, Jt[1]),
    a.rect(33, i - 69, 11, 1, Jt[4]),
    u.push({ x: 38, y: i - 70 }));
  for (let w = 0; w < 17; w++) {
    const T = 36 - w;
    a.rect(T - 1, i - 57 + w, 49, 1, ha);
    for (let D = 0; D < 46; D++) {
      const B = (D + T + 3 * (w >> 2)) % 6,
        A = w % 4 === 3 || B === 0 ? 0 : B < 3 ? 2 : 1;
      a.set(T + D, i - 57 + w, da[A + 1 + (J(D >> 2, w >> 2) > 0.75 ? 1 : 0)]);
    }
  }
  (h(16, i - 40, 53), y(6, 11, 34), y(111, 11, 35));
  for (const w of [9, 52, 126, 166])
    (d(w, i - 41, i, 7, !0), h(w - 1, i - 30, 9, 3));
  for (const w of [-1, 1]) {
    const T = k + w * 27;
    (d(T - 4, 72, i, 8),
      g(T, i - 60, 10 * w, -11),
      g(T, i - 24, w * 10, 22),
      h(T - 5, i - 40, 10));
  }
  (g(k - 21, i - 70, 43, 24),
    g(k + 21, i - 70, -43, 24),
    M(k),
    b(k, 47, 32),
    p(k, 20, 39, 28),
    l(k, 20, 17, 27),
    o(k - 5, 69, 22));
  for (const [w, T] of [
    [14, 20],
    [55, 34],
    [114, 26],
    [160, 17],
  ])
    r(w, i - 1, 13, T);
  for (const w of [55, 109])
    for (let T = 0; T < 8; T++) {
      const D = 82 + Math.floor(J(T, w) * 4);
      (a.set(w + T, D, Fe.oak[3 + (T % 3)]), a.set(w + T, D + 1, Fe.oak[1]));
    }
  return c.finish();
}
function p4() {
  const c = Yo(208, 162, 12),
    {
      b: a,
      G: i,
      masonry: l,
      merlons: o,
      gate: r,
      slit: u,
      ivy: d,
      flag: h,
      banner: g,
    } = c,
    { stockade: y, lookout: b, roof: p, brace: M, beam: k } = Qu(c),
    w = 100;
  (l(12, i - 38, 184, 38, !1, -1), y(13, 30, 23, i - 34));
  for (const T of [6, 175])
    (l(T, i - 63, 25, 63, !0),
      o(T, i - 64, 25),
      u(T + 12, i - 49),
      g(T + 7, i - 33, 23));
  for (const T of [-1, 1]) {
    const D = w + T * 49;
    (u(D, i - 28), M(w + T * 25, i - 63, T * 14, -19));
  }
  (l(w - 32, i - 89, 65, 89, !0),
    a.rect(w - 32, i - 75, 65, 3, kt[2]),
    l(w - 38, i - 17, 77, 17, !1, -1));
  for (const T of [w - 33, w + 27]) l(T, i - 74, 7, 74, !1);
  return (
    k(w - 35, i - 72, 71),
    r(w),
    b(w, 52, 34),
    p(w, 22, 43, 31, !0),
    h(w, 22, 18, 28),
    g(w - 5, 75, 24),
    d(15, i - 1, 20, 26),
    d(72, i - 1, 19, 21),
    d(189, i - 1, 20, 38),
    c.finish()
  );
}
function b4() {
  const c = Yo(246, 185, 43),
    {
      b: a,
      G: i,
      masonry: l,
      merlons: o,
      gate: r,
      slit: u,
      ivy: d,
      flag: h,
      banner: g,
      windowAt: y,
      cone: b,
      darken: p,
    } = c,
    { roof: M } = Qu(c);
  (l(79, 56, 80, i - 56, !1),
    l(76, 58, 8, i - 58, !0),
    l(154, 58, 8, i - 58, !0),
    o(79, 56, 80),
    M(119, 20, 46, 31, !0),
    h(119, 20, 17, 28));
  for (const k of [89, 103, 131, 145]) y(k, 73, 5, 12);
  (g(114, 68, 24), l(31, i - 57, 182, 57, !1, -1), o(31, i - 57, 182));
  for (const k of [56, 76, 166, 186]) u(k, i - 42);
  a.rect(32, i - 24, 180, 1, kt[5]);
  for (const [k, w] of [
    [14, 92],
    [196, 86],
  ])
    (p(k + 36, 136, 7, 49, 0.42),
      l(k, w, 36, i - w, !0),
      l(k - 2, i - 18, 40, 18, !0, -1),
      o(k, w, 36),
      b(k + 18, w - 8, 18, 36),
      h(k + 18, w - 44, 14, 19),
      y(k + 15, w + 15, 6, 11),
      u(k + 6, w + 37),
      u(k + 28, w + 37),
      g(k + 13, w + 36, 28));
  (l(85, 106, 69, i - 106, !1, 1), o(85, 106, 69));
  for (const k of [84, 143]) (l(k, 113, 11, i - 113, !0), u(k + 4, 121));
  (a.rect(111, 118, 17, 3, kt[2]), a.rect(113, 117, 13, 2, ht[2]));
  for (const k of [113, 118, 123]) a.rect(k, 114, 3, 3, ht[1]);
  return (
    r(119),
    d(23, i - 1, 16, 35),
    d(76, i - 1, 15, 25),
    d(184, i - 1, 25, 39),
    d(226, i - 1, 15, 21),
    c.finish()
  );
}
const y4 = [g4, p4, b4, d4],
  qu = z("#4a2419"),
  wu = z("#bc601b"),
  v4 = z("#f4961f"),
  Su = z("#ffd33c"),
  xu = z("#fff6a8");
function M4(c) {
  const a = new dt(13, 13),
    i = [5, 5, 4, 2, 1, 2, 4, 5][c],
    l = c < 4 ? -1 : 1;
  for (let o = -5; o <= 5; o++) {
    const r = Math.round(i * Math.sqrt(1 - (o / 5.5) ** 2));
    for (let u = -r; u <= r; u++) {
      const d = Math.abs(u) === r || Math.abs(o) === 5;
      let h = u + o < 0 ? Su : v4;
      (d
        ? (h = o + u < 0 ? xu : wu)
        : Math.abs(u) === r - 1 || Math.abs(o) === 4
          ? (h = o + u < 0 ? wu : Su)
          : Math.abs(u - l) + Math.abs(o) === 2 && i >= 4 && (h = xu),
        i === 1 && (h = u < 0 ? xu : u === 0 ? Su : wu),
        a.set(u + 6, o + 6, h));
    }
  }
  return (a.outline(qu), a.toSurface());
}
function Td(c) {
  const a = new dt(27, 23),
    i = c ? 1 : 5;
  a.rect(2, 12, 23, 10, tt[2]);
  for (let l = 2; l < 25; l++)
    for (let o = 12; o < 21; o++) {
      const r = (o === 16 || o === 20 ? 1 : 2) + (J(l >> 2, o) > 0.6 ? 1 : 0);
      a.set(l, o, tt[r]);
    }
  (a.rect(1, i + 2, 25, 6, tt[2]),
    a.rect(3, i, 21, 3, tt[4]),
    a.rect(2, i + 1, 23, 1, ht[1]),
    a.rect(1, i + 5, 25, 1, tt[1]));
  for (const l of [3, 21]) {
    (a.rect(l - 1, i + 2, 5, 20 - i, tt[1]),
      a.rect(l, i, 3, 21 - i, ht[0]),
      a.rect(l, i + 1, 2, 19 - i, ht[1]),
      a.rect(l, i, 2, 3, ht[2]));
    for (const o of [i + 3, 16, 19]) a.set(l + 1, o, ht[3]);
  }
  return (
    c &&
      (a.rect(4, 4, 19, 7, tt[0]),
      a.rect(4, 10, 19, 2, tt[1]),
      a.set(6, 10, ht[1]),
      a.set(7, 10, ht[2])),
    a.rect(1, 11, 25, 3, qu),
    a.rect(2, 11, 23, 1, ht[2]),
    a.rect(2, 12, 23, 1, ht[0]),
    a.rect(10, 10, 7, 7, tt[0]),
    a.rect(11, 10, 5, 6, c ? ht[0] : ht[2]),
    a.rect(11, 10, 5, 1, ht[3]),
    a.rect(13, 12, 1, 3, qu),
    a.outline(tt[0]),
    a.toSurface()
  );
}
function k4() {
  const c = new dt(31, 39),
    a = Ja(608),
    i = z("#ebaf5d");
  for (const l of [-1, 1])
    (c.line(13, 8, 13 + l * 10, 34, tt[1], 4),
      c.line(13, 8, 13 + l * 10, 34, tt[4], 2),
      c.line(14, 8, 14 + l * 10, 34, tt[3]));
  (c.rect(6, 28, 19, 4, tt[2]), c.rect(6, 28, 19, 1, tt[4]));
  for (const l of [8, 22]) c.set(l, 29, kt[4]);
  for (let l = 0; l < 70; l++) {
    const o = a.range(0, Math.PI * 2),
      r = Math.cos(o),
      u = Math.sin(o),
      d = a.int(11, 14);
    c.line(
      15 + r * 10,
      15 + u * 10,
      15 + r * d,
      15 + u * d,
      a.pick([tt[3], ht[1], i]),
    );
  }
  return (
    c.disc(16, 15, 11, tt[2]),
    c.disc(15, 14, 11, tt[4]),
    c.disc(15, 14, 10, i),
    c.disc(15, 14, 9, tt[1]),
    c.disc(15, 14, 8, kt[6]),
    c.disc(15, 14, 6, Te[2]),
    c.disc(15, 14, 4, kt[6]),
    c.disc(15, 14, 2, Te[2]),
    c.set(14, 13, Te[3]),
    c.outline(tt[0]),
    c.toSurface()
  );
}
function Ad(c) {
  const a = new dt(24, 23);
  a.rect(1, 1, 22, 21, tt[1]);
  for (let i = 2; i < 22; i++)
    for (let l = 2; l < 21; l++)
      (i - 1) % 5 !== 0 && a.set(i, l, tt[J(i, l >> 2, 90) < 0.3 ? 3 : 2]);
  for (const i of [0, 1, 2])
    (a.line(3 + i, 4, 18 + i, 18, tt[4 - i], 2),
      a.line(18 + i, 4, 3 + i, 18, tt[4 - i], 2));
  for (const i of [1, 19]) {
    (a.rect(1, i, 22, 3, tt[3]), a.rect(1, i, 22, 1, kt[4]));
    for (const l of [1, 19])
      (a.rect(l, i, 4, 3, Jt[1]),
        a.rect(l, i, 3, 1, Jt[3]),
        a.set(l + 1, i + 1, kt[5]));
  }
  if (c)
    for (const [i, l, o, r] of [
      [14, 1, 11, 6],
      [11, 6, 14, 10],
      [14, 10, 8, 15],
      [9, 14, 11, 21],
      [11, 12, 18, 16],
    ])
      (a.line(i - 1, l, o - 1, r, tt[4]), a.line(i, l, o, r, tt[0], 2));
  return (a.outline(tt[0]), a.toSurface());
}
const Tu = [
  z("#3363cc", 146),
  z("#299fea", 190),
  z("#61e6ff"),
  z("#cefbff"),
  z("#fffdea"),
  ht[2],
];
function w4(c) {
  const a = new dt(46, 47),
    i = [11, 16, 21, 22, 22, 22, 22, 21, 19, 15][c];
  for (let l = -i; l <= i; l++) {
    const o = Math.abs(l / i),
      r = Math.round(38 - o * o * 16),
      u = Math.ceil((1 - o ** 1.6) * (9 + J(l >> 1, c) * 15));
    for (let d = 0; d < u + 2; d++) {
      const h =
        d === 0 ? 5 : d <= 2 ? 4 : d < 5 ? 3 : d < 8 ? 2 : d < 12 ? 1 : 0;
      (d > 7 && J(d >> 1, l, c) < 0.17) || a.set(r - d, l + 23, Tu[h]);
    }
    (J(l, c) > 0.69 && a.rect(r - u - 7, l + 23, 5, 1, Tu[2]),
      (l + c) % 5 === 0 && a.set(r + 2, l + 23, Tu[4]));
  }
  return a.toSurface();
}
const S4 = [
    ["#27364b", "#864434", "#d27238", "#ffbd65", "#ffe5a3"],
    ["#122d40", "#195569", "#3a8d98", "#7ac8c7", "#cff8d9"],
    ["#242d47", "#3d5673", "#768c9d", "#bcc9c2", "#fff1ce"],
    ["#382946", "#b54a32", "#eb8839", "#f6ce78", "#fff2c6"],
  ].map((c) => c.map((a) => z(a))),
  x4 = [
    [
      "........21......",
      "......1122211...",
      ".....122332221..",
      "...122333442331.",
      "..22232343333031",
      "....23334433332.",
      ".....144444442..",
      ".......21.12....",
    ],
    [
      ".......1......",
      ".....1211.....",
      "....12321211..",
      "..12323123331.",
      "..223332333031",
      "....233334332.",
      ".....144441...",
      ".......12.....",
    ],
    [
      ".....1.....",
      "...112211..",
      "..12333301.",
      "...23334431",
      "....144411.",
      "......1....",
    ],
    [
      "..........21........",
      ".......21222........",
      ".....13314441311....",
      "....12224144122131..",
      "...2321344412223421.",
      "..224433314434441031",
      "....443321443344332.",
      ".....3444344223342..",
      ".......231444441....",
      "............22......",
    ],
  ];
function T4() {
  return x4.map((c, a) => {
    const i = S4[a];
    return [0, -1, -1, 0, 1, 1].map((l, o) => {
      const r = new dt(c[0].length + 2, c.length + 2),
        u = Math.floor(c.length / 2) + 1;
      c.forEach((h, g) => {
        for (let y = 0; y < h.length; y++)
          h[y] !== "." && r.set(y + 2, g + 1, i[+h[y]]);
      });
      const d = a === 2 ? 1 : a === 3 ? 3 : 2;
      for (let h = 0; h < 5; h++) {
        const g = u + Math.round((1 - h / 4) * l),
          y = Math.max(0, d - (h >> 1));
        (r.rect(
          h + (o % 3 === 2 ? 1 : 0),
          g - y,
          1,
          y * 2 + 1,
          i[h % 2 ? 1 : 2],
        ),
          a === 3 && h < 2 && r.set(h, g, 0));
      }
      return (
        r.rect(r.w - 7, u + 1 + Math.max(0, l), 2, 1, i[1]),
        r.toSurface()
      );
    });
  });
}
const A4 = Array.from({ length: 33 }, (c, a) => ({
  x: I.castleX + (a - 16) * 99 + J(a, 1) * 25,
  kind: a % 8 === 0 ? 3 : (a + Math.floor(J(a, 2) * 2)) % 3,
  radius: 26 + J(a, 5) * 48,
  pace: 0.16 + J(a, 6) * 0.28,
  phase: J(a, 4) * 6.28,
  depth: a % 8 === 0 ? 0.78 : 0.28 + J(a, 7) * 0.5,
  interval: 12 + J(a, 8) * 19,
  feed: a === 15 ? 10 + J(a, 8) * 19 : J(a, 9) * 16,
}));
function Uo(c, a) {
  const i = c.phase + a * c.pace;
  return c.x + c.radius * Math.sin(i + 0.24 * Math.sin(3 * i + c.phase));
}
function E4(c, a, i, l, o) {
  const r = Math.floor(l * 14),
    u = 4 + r,
    d = Math.floor(u / 9);
  ((c.globalAlpha = Math.max(0, 0.86 - r / 23)),
    (c.fillStyle = o),
    c.fillRect(a - u, i + 2, 4, 1),
    c.fillRect(a + u - 3, i + 2, 4, 1),
    c.fillRect(a - (u >> 1), i + d + 3, u, 1),
    c.fillRect(a - (u >> 1), i + 1 - d, u - 1, 1));
}
function R4(c, a, i, l, o, r, u) {
  if (!(r < 14)) {
    for (const d of A4) {
      if (d.x + l < -100 || d.x + l > c.canvas.width + 100) continue;
      const h = Uo(d, u),
        g = Uo(d, u + 0.04) < h ? -1 : 1,
        y = u * (5 + 12 * d.pace) + d.phase,
        b = a[d.kind][Math.floor(y) % 6],
        p = se(u + d.feed + 2, d.interval) - 2,
        M = Math.max(0, 1 - Math.abs(p) / 1.7),
        k = (r - 13) * d.depth + Math.sin(y / 7) * 2.5,
        w = Q(k * (1 - M * M * (3 - 2 * M)), 0, r - b.height - 2),
        T = o + 1 + Math.round(w);
      (c.save(),
        c.translate(Math.round(h + l), T),
        c.scale(g, 1),
        (c.globalAlpha = 0.96 - d.depth * 0.21 + i.night * 0.09),
        c.drawImage(i.lit(b, "fish"), -(b.width >> 1), 0),
        c.restore());
      const D = se(u + d.phase * 4, 6);
      if (D < 1.9 && w > 5) {
        c.fillStyle = i.glintColour;
        for (let B = 0; B < 3; B++) {
          const A = (D - B * 0.31) * 14;
          if (A < 0 || A > w) continue;
          const _ = Math.round(
              Uo(d, u - A / 14) + l + g * (b.width >> 1) + Math.sin(A / 4),
            ),
            V = T - Math.round(A);
          ((c.globalAlpha = 0.65 * (1 - A / w)),
            c.fillRect(_, V, 1, 1),
            B === 0 && c.fillRect(_ + 1, V + 1, 1, 1));
        }
        c.globalAlpha = 1;
      }
      p >= 0 &&
        p < 1.4 &&
        E4(c, Math.round(l + Uo(d, u - p)), o, p, i.glintColour);
    }
    c.globalAlpha = 1;
  }
}
const C4 = [
    ["##......#", ".##....##", "..##..##.", "...####.."],
    ["", "##.....##", ".###..##.", "...####.."],
    ["", "", "###...###", "..#####.."],
    ["", "", "", "#########"],
    ["", "", "", "..#####..", "###....##"],
    ["", "", "", "...###...", "..##.##..", ".##...##."],
  ],
  D4 = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1];
function N4() {
  return C4.map((c) => {
    const a = new dt(10, 7),
      i = z("#233753");
    return (
      c.forEach((l, o) => {
        for (let r = 0; r < l.length; r++)
          l[r] === "#" && a.set(r, o, o === 3 ? i : z("#314d69"));
      }),
      a.rect(4, 3, 3, 1, i),
      a.rect(3, 4, 3, 1, z("#607893")),
      a.set(6, 2, i),
      a.toSurface()
    );
  });
}
function O4(c, a, i, l, o, r, u, d = 1) {
  if (!(u < 0.01))
    for (let h = 0; h < 2; h++) {
      const g = h ? 49 : 33,
        y = r * (d > 1.05 ? 1.35 : 1) + (h ? 34 : 14),
        b = Math.floor(y / g),
        p = b * 3 + h,
        M = p === 0 ? 26 : 18 + 12 * J(p, 523),
        k = se(y, g) / M;
      if (k > 1) continue;
      const w = (h + b) % 2 ? -1 : 1,
        T = p === 0 ? 6 : 3 + Math.floor(5 * J(p, 528)),
        D = 115 + T * 6,
        B = -D + k * (i + 2 * D) - (o - I.castleX) * 0.03 * w,
        A = 218 + Math.max(0, l - 300) * 0.43,
        _ = Math.min(l * 0.8, A - h * 31) + Math.sin(k * 6 + p) * 13;
      (c.save(),
        w < 0 && (c.translate(i, 0), c.scale(-1, 1)),
        (c.globalAlpha = u * (h ? 0.6 : 0.95)));
      for (let V = 0; V < T; V++) {
        const L = V % 2 ? -1 : 1,
          R = Math.ceil(V / 2),
          E = Math.round(B - R * 17 - J(p, V + 1) * 10 + Math.sin(r + V) * 2),
          j = Math.round(
            l - _ + L * R * (6 + J(V, p) * 4) + Math.sin(r * 1.3 + V) * 4,
          ),
          F = se(r * (12 + 4 * J(V, p)) + V * 7, 34),
          lt = F >= 30 ? 3 : D4[Math.floor(F) % 10];
        c.drawImage(a[lt], E, j);
      }
      c.restore();
    }
}
function Xe(c, a, i, l = 6) {
  const o = new dt(c * 2 + 1, c * 2 + 1);
  for (let r = -c; r <= c; r++)
    for (let u = -c; u <= c; u++) {
      const d = Math.sqrt(u * u + r * r) / c;
      if (d >= 1) continue;
      const h = (1 - d) * (1 - d) * l,
        g = Math.floor(h) + (h % 1 > Le(u + c, r + c) ? 1 : 0);
      g > 0 && o.set(u + c, r + c, z(a, Math.round((g / l) * i * 255)));
    }
  return o.toSurface();
}
class z4 {
  sunHalo = Xe(95, "#fff0c2", 0.75, 12);
  sunCore = Xe(22, "#fffbea", 1, 5);
  window = Xe(11, "#ffab45", 0.42, 5);
  gate = Xe(30, "#ff9836", 0.4, 7);
  torch = Xe(16, "#ffa033", 0.6, 6);
  moonHalo = Xe(64, "#9fc0f4", 0.5, 8);
  ember = Xe(230, "#ff7a38", 0.62, 14);
  lantern = Xe(30, "#ff9434", 0.5, 7);
  hearth = Xe(72, "#ff8a30", 0.42, 9);
  firefly = Xe(6, "#c8f060", 0.75, 4);
  vignette = null;
  vignetteAge = 0;
  shafts = ms(820, 270);
  lastShafts = "";
  emberGlow(a, i, l, o) {
    o < 0.02 ||
      ((a.globalCompositeOperation = "lighter"),
      (a.globalAlpha = o),
      a.drawImage(this.ember, i - 230, l - 230),
      (a.globalAlpha = 1),
      (a.globalCompositeOperation = "source-over"));
  }
  moon(a, i, l, o, r) {
    ((a.globalAlpha = r),
      a.drawImage(this.moonHalo, l - 64, o - 64),
      a.drawImage(i, l - (i.width >> 1), o - (i.height >> 1)),
      (a.globalAlpha = 1));
  }
  sun(a, i, l, o) {
    (a.drawImage(this.sunHalo, i - 95, l - 95),
      a.drawImage(this.sunCore, i - 22, l - 22),
      (a.fillStyle = o));
    for (let r = -9; r <= 9; r++) {
      const u = Math.round(Math.sqrt(90 - r * r));
      a.fillRect(i - u, l + r, u * 2 + 1, 1);
    }
  }
  rays(a, i, l, o, r, u, d, h) {
    if (d < 0.03) return;
    const g = Math.min(this.shafts.height, o - l),
      y = `${Math.floor(r * 8)}:${g}:${u}:${Math.round(h * 180)}`;
    if (y !== this.lastShafts) {
      this.lastShafts = y;
      const b = Ua(this.shafts);
      (b.clearRect(0, 0, this.shafts.width, this.shafts.height),
        (b.fillStyle = u),
        [
          [0.35, 26],
          [0.68, 14],
          [1, 40],
          [1.45, 20],
        ].forEach(([M, k], w) => {
          b.globalAlpha = (0.14 + 0.08 * Math.sin(r * 0.35 + w * 2.1)) * d;
          for (let T = 12; T < g; T++) {
            const D = Math.round(k * (0.25 + T / 220));
            b.fillRect(32 + Math.round((T / M) * Math.abs(h) - D / 2), T, D, 1);
          }
        }));
    }
    (a.save(),
      (a.globalCompositeOperation = "soft-light"),
      a.translate(i, l),
      h < 0 && a.scale(-1, 1),
      a.drawImage(this.shafts, -32, 0),
      a.restore());
  }
  torchesOnly(a, i, l, o, r, u) {
    i.forEach((d, h) => {
      const g = Math.round(l + d.x),
        y = Math.round(o + d.y),
        b = Math.floor(r * 11 + h * 3 + l * 0.1) % 3;
      ((a.fillStyle = "#e8601f"),
        a.fillRect(g - 2, y - 2, 4, 4),
        (a.fillStyle = "#ffb83d"),
        a.fillRect(g - 1, y - 3 - (b === 1 ? 2 : b === 2 ? 1 : 0), 2, 4),
        (a.fillStyle = "#fff3b0"),
        a.fillRect(g - 1, y, 2, 2),
        a.save(),
        (a.globalCompositeOperation = "lighter"),
        (a.globalAlpha =
          (0.55 + 0.25 * Math.sin(r * 12 + h * 4)) * (0.45 + 0.55 * u)),
        a.drawImage(this.torch, g - 16, y - 16),
        u > 0.15 &&
          ((a.globalAlpha *= u * 0.65),
          a.drawImage(this.lantern, g - 30, y - 30)),
        a.restore());
    });
  }
  castleLights(a, i, l, o, r, u) {
    (a.save(),
      (a.globalCompositeOperation = "lighter"),
      i.windows.forEach((d, h) => {
        const g = Math.round(l + d.x),
          y = Math.round(o + d.y);
        a.globalAlpha =
          0.55 +
          0.12 * Math.sin(r * 2.3 + h * 1.9) +
          0.06 * Math.sin(r * 9 + h);
        const b = d.w > 10 ? this.gate : this.window;
        if (
          (a.drawImage(b, g - (b.width >> 1), y - (b.height >> 1)), u > 0.03)
        ) {
          const p = d.w > 10 ? this.hearth : this.lantern;
          ((a.globalAlpha *= u * 0.8),
            a.drawImage(p, g - (p.width >> 1), y - (p.height >> 1)));
        }
      }),
      a.restore(),
      i.torches.forEach((d, h) => {
        const g = Math.round(l + d.x),
          y = Math.round(o + d.y),
          b = Math.floor(r * 11 + h * 3) % 3;
        ((a.fillStyle = "#e8601f"),
          a.fillRect(g - 2, y - 2, 4, 4),
          (a.fillStyle = "#ffb83d"),
          a.fillRect(g - 1, y - 3 - (b === 1 ? 2 : b === 2 ? 1 : 0), 2, 4),
          (a.fillStyle = "#fff3b0"),
          a.fillRect(g - 1, y, 2, 2),
          a.save(),
          (a.globalCompositeOperation = "lighter"),
          (a.globalAlpha =
            0.7 + 0.25 * Math.sin(r * 13 + h * 5) * Math.sin(r * 7)),
          a.drawImage(this.torch, g - 16, y - 16),
          (a.globalAlpha *= u),
          a.drawImage(this.hearth, g - 72, y - 72),
          a.restore());
      }));
  }
  shadow(a, i, l, o, r = 1) {
    a.fillStyle = "#132430";
    for (let u = 0; u < 4; u++) {
      a.globalAlpha = (0.34 - u * 0.07) * r;
      const d = Math.round(o * (1 - u * 0.07));
      a.fillRect(Math.round(i - d / 2), l + u, d, 1);
    }
    a.globalAlpha = 1;
  }
  contactShadow(a, i, l, o, r, u) {
    ((a.fillStyle = "#0e1a28"),
      (a.globalAlpha = 0.42 * u),
      a.fillRect(i - 8, l, 17, 1),
      (a.globalAlpha = 0.28 * u),
      a.fillRect(i - 10, l + 1, 21, 1),
      a.fillRect(i - 6, l + 2, 13, 1));
    const d = Math.round(6 + r * 30);
    ((a.globalAlpha = 0.2 * u),
      a.fillRect(o >= 0 ? i + 8 : i - 8 - d, l, d, 2),
      (a.globalAlpha = 1));
  }
  grade(a, i, l) {
    const o =
      !this.vignette || this.vignette.width !== i || this.vignette.height !== l;
    if (
      ((this.vignetteAge = o ? this.vignetteAge + 1 : 0),
      !this.vignette || this.vignetteAge > 20)
    ) {
      this.vignetteAge = 0;
      const r = new dt(i, l);
      for (let u = 0; u < l; u++)
        for (let d = 0; d < i; d++) {
          const h = (d / i - 0.5) * 2,
            g = (u / l - 0.5) * 2,
            y = Math.max(0, h * h * 0.7 + g * g * 0.55 - 0.45) * 8,
            b = Math.floor(y) + (y % 1 > Le(d, u) ? 1 : 0);
          b && r.set(d, u, z("#0d1a33", Math.min(110, b * 16)));
        }
      ((this.vignette = ms(i, l)),
        Ua(this.vignette).drawImage(r.toSurface(), 0, 0));
    }
    a.drawImage(this.vignette, 0, 0, i, l);
  }
}
const Pe = z("#1b1523"),
  Qa = ["#8e6022", "#c88d2c", "#eebc45", "#ffe784"].map((c) => z(c));
function Qs(c, a = [], i = [], l = []) {
  const o = new dt(c.w, c.h),
    r = new Set(ga);
  return (
    c.data.forEach((u, d) => {
      r.has(u) && (o.data[d] = u);
    }),
    {
      surface: c.toSurface(),
      emissive: o.toSurface(),
      width: c.w,
      height: c.h,
      torches: a,
      flags: i,
      chimneys: l,
    }
  );
}
function Oe(c, a, i, l, o, r = 0) {
  c.rect(a - 1, i - 1, l + 2, o + 2, Pe);
  for (let u = 0; u < o; u++) {
    const d = i + u,
      h = Math.floor(d / 5);
    for (let g = 0; g < l; g++) {
      const y = a + g,
        b = y + (h % 2) * 4;
      let p = 3 + r + (g < 2 ? 1 : g > l - 3 ? -1 : 0);
      const M = J(Math.floor(b / 7), h, 19);
      (M > 0.78 ? p++ : M < 0.2 && p--,
        (d % 5 === 4 || b % 7 === 0) && p--,
        c.set(y, d, kt[Q(p, 0, 6)]));
    }
  }
}
function le(c, a, i, l, o, r = !1) {
  c.rect(a - 1, i - 1, l + 2, o + 2, Pe);
  for (let u = 0; u < o; u++)
    for (let d = 0; d < l; d++) {
      let g = (r ? d % 5 === 0 : u % 4 === 0)
        ? 1
        : 2 + (J((a + d) >> 2, (i + u) >> 2, 7) > 0.62 ? 1 : 0);
      (u === 0 && (g = Math.min(4, g + 1)),
        d > l - 3 && (g = Math.max(1, g - 1)),
        c.set(a + d, i + u, tt[Q(g, 0, 4)]));
    }
}
function cn(c, a, i, l, o, r) {
  const u = r ? da : [tt[0], tt[1], Te[1], tt[3], tt[4], ht[2]];
  for (let d = 0; d < o; d++) {
    const h = (d + 1) / o,
      g = Math.round(l * (0.14 + 0.86 * h)),
      y = i + d;
    for (let b = -g; b <= g; b++) {
      const p = b < -g * 0.2 ? 4 : b < g * 0.4 ? 3 : 2,
        M = y % 3 === 2 || (b + g + (y >> 1) * 2) % 5 === 0 ? -1 : 0;
      c.set(a + b, y, u[Q(p + M, 0, u.length - 1)]);
    }
    (c.set(a - g - 1, y, Pe), c.set(a + g + 1, y, Pe));
  }
  (c.rect(a - l - 1, i + o, l * 2 + 3, 2, Pe),
    c.rect(a - l, i + o, l * 2 + 1, 1, u[1]));
}
function pa(c, a, i, l) {
  (c.rect(a - 1, i + 1, 3, 5, tt[1]),
    c.rect(a - 2, i, 5, 2, Jt[1]),
    c.set(a, i - 1, ga[2]),
    l.push({ x: a, y: i - 1 }));
}
function bi(c, a, i, l, o) {
  c.rect(a - 1, i - 1, l + 2, o + 2, Pe);
  for (let r = 0; r < o; r++)
    for (let u = 0; u < l; u++) c.set(a + u, i + r, ga[r > o * 0.5 ? 2 : 1]);
  l >= 4 && c.rect(a + (l >> 1), i, 1, o, tt[1]);
}
function H4(c) {
  const a = new dt(68, 42),
    i = a.h,
    l = [];
  for (let r = 3; r < 65; r++)
    for (let u = i - 7; u < i; u++)
      a.set(r, u, rl[(r + u) % 4 === 0 ? 1 : 2 + (u === i - 7 ? 1 : 0)]);
  for (const r of [5, 22, 44, 62]) le(a, r, i - 15, 3, 14, !0);
  (le(a, 5, i - 12, 59, 2), le(a, 5, i - 8, 59, 2));
  const o = c === 1 ? 14 : c === 2 ? 22 : 28;
  for (let r = 0; r < o; r++) {
    const u = 8 + Math.floor((r * 51) / o),
      d = 9 + (r % 4) + c * 2;
    for (let h = 0; h < d; h++) {
      const g = h > d - 4 ? 1 : 0;
      a.set(
        u + g,
        i - 6 - h,
        h < 4 ? dl[3] : Qa[h > d - 3 ? 3 : h > d - 5 ? 2 : 1],
      );
    }
    (a.set(u + 1, i - 6 - d, Qa[3]), a.set(u + 2, i - 5 - d, Qa[2]));
  }
  return (
    c === 1
      ? (le(a, 33, i - 26, 2, 20, !0),
        le(a, 26, i - 20, 16, 2),
        a.rect(30, i - 22, 8, 7, Te[1]),
        a.disc(34, i - 25, 3, Qa[2]),
        a.rect(30, i - 28, 9, 2, tt[3]))
      : (c >= 3 ? Oe(a, 7, i - 25, 22, 24) : le(a, 7, i - 23, 20, 22, !0),
        cn(a, 17, i - 35, 14, 12, c >= 3),
        bi(a, 14, i - 18, 5, 6),
        pa(a, 29, i - 18, l),
        a.rect(45, i - 13, 14, 8, Qa[1]),
        a.rect(46, i - 13, 12, 2, Qa[3]),
        a.rect(48, i - 18, 9, 6, Qa[2]),
        a.rect(49, i - 18, 7, 2, Qa[3])),
    Qs(a, l)
  );
}
function j4(c) {
  const a = new dt(62, 50),
    i = a.h,
    l = [];
  (c >= 3 && Oe(a, 8, i - 22, 30, 21, -1),
    le(a, 8, i - 26, 28, 25, !0),
    cn(a, 22, i - 39, 18, 13, c >= 2),
    a.rect(14, i - 18, 14, 17, tt[0]),
    a.rect(15, i - 17, 12, 15, tt[1]),
    bi(a, 16, i - 15, 5, 6),
    pa(a, 35, i - 20, l));
  const o = c === 1 ? 2 : c === 2 ? 3 : 4;
  for (let r = 0; r < o; r++)
    for (let u = 0; u < o - r + 1; u++) {
      const d = 39 + u * 5 + r * 2,
        h = i - 4 - r * 4;
      (a.disc(d, h, 2, tt[3]), a.set(d, h, ht[2]), a.set(d - 2, h, Pe));
    }
  return (
    le(a, 48, i - 10, 8, 9, !0),
    a.rect(48, i - 10, 8, 2, ht[2]),
    a.line(51, i - 17, 54, i - 10, tt[4]),
    a.rect(49, i - 16, 4, 3, kt[5]),
    Qs(a, l)
  );
}
function B4(c) {
  const a = new dt(64, 52),
    i = a.h,
    l = [];
  for (let r = 5; r < 42; r++) {
    const u = Math.round(
      18 + Math.sin((r - 5) * 0.09) * 10 + (J(r, 3) - 0.5) * 4,
    );
    for (let d = i - u; d < i; d++) {
      const h = d < i - u + 3 ? 4 : r < 20 ? 3 : 2;
      a.set(r, d, Jt[Q(h - (J(r >> 1, d >> 1) < 0.25 ? 1 : 0), 0, 4)]);
    }
  }
  (a.line(22, i - 36 - c * 3, 12, i - 1, tt[3], 3),
    a.line(22, i - 36 - c * 3, 34, i - 1, tt[2], 3),
    le(a, 16, i - 36 - c * 3, 28, 3),
    a.line(38, i - 33 - c * 3, 38, i - 16, kt[4]));
  const o = c + 2;
  for (let r = 0; r < o; r++) {
    const u = 40 + (r % 2) * 10,
      d = i - 8 - Math.floor(r / 2) * 7;
    Oe(a, u, d, 9, 6, 1);
  }
  return (pa(a, 22, i - 22, l), Qs(a, l));
}
function _4(c) {
  const a = c === 1 ? 66 : c === 2 ? 78 : 90,
    i = new dt(44, a),
    l = i.h,
    o = 22,
    r = [],
    u = [],
    d = l - (c === 1 ? 36 : c === 2 ? 46 : 54);
  if (c === 1) {
    (le(i, 10, d, 4, l - d - 1, !0),
      le(i, 30, d, 4, l - d - 1, !0),
      i.line(13, l - 2, 31, d + 6, tt[2], 2),
      i.line(31, l - 2, 13, d + 6, tt[3], 2));
    for (let h = d + 6; h < l - 2; h += 5) i.rect(19, h, 6, 1, tt[4]);
    le(i, 6, d - 5, 32, 7);
    for (let h = 7; h <= 35; h += 7) le(i, h, d - 10, 4, 6, !0);
    pa(i, 35, d - 1, r);
  } else {
    (Oe(i, 9, d, 26, l - d - 1, c === 3 ? 1 : 0),
      i.rect(18, l - 15, 8, 14, tt[1]),
      i.rect(21, d + 14, 2, 7, Pe),
      Oe(i, 5, d - 7, 34, 8, 1));
    for (const h of [5, 13, 21, 29, 35]) Oe(i, h, d - 12, 4, 5, 1);
    (c >= 3 &&
      (i.rect(18, d + 4, 8, 14, Te[2]),
      i.rect(21, d + 7, 2, 6, ht[2]),
      le(i, 9, d - 26, 2, 16, !0),
      le(i, 33, d - 26, 2, 16, !0),
      cn(i, o, d - 35, 17, 10, !0),
      i.rect(o, d - 43, 1, 8, tt[1]),
      u.push({ x: o + 1, y: d - 42, length: 13, size: 7 })),
      pa(i, 7, d - 12, r),
      pa(i, 37, d - 12, r));
  }
  return Qs(i, r, u);
}
function U4(c) {
  const a = new dt(58, 52),
    i = a.h,
    l = [],
    o = [];
  if (c === 1) {
    for (let r = 0; r < 26; r++) {
      const u = Math.round(5 + r * 0.65);
      for (let d = -u; d <= u; d++) {
        const h = Math.abs(d) % 6 < 2 ? 3 : 2;
        a.set(24 + d, i - 28 + r, Te[d > u * 0.4 ? 1 : h]);
      }
      (a.set(24 - u - 1, i - 28 + r, Pe), a.set(24 + u + 1, i - 28 + r, Pe));
    }
    (a.rect(20, i - 16, 8, 15, tt[0]),
      a.rect(24, i - 38, 1, 10, tt[1]),
      o.push({ x: 25, y: i - 37, length: 12, size: 6 }));
  } else
    (Oe(a, 8, i - 28, 34, 27, c === 3 ? 1 : 0),
      cn(a, 25, i - 41, 20, 13, !0),
      a.rect(19, i - 17, 11, 16, tt[1]),
      bi(a, 11, i - 22, 5, 6),
      bi(a, 33, i - 22, 5, 6),
      c >= 3 &&
        (a.rect(25, i - 50, 1, 9, tt[1]),
        o.push({ x: 26, y: i - 49, length: 14, size: 7 })));
  le(a, 43, i - 18, 11, 17);
  for (const r of [45, 48, 51])
    (a.rect(r, i - 26, 1, 22, tt[4]), a.rect(r - 1, i - 28, 3, 3, kt[6]));
  return (
    a.disc(48, i - 10, 4, z("#26407f")),
    a.rect(47, i - 12, 2, 5, ht[2]),
    pa(a, 7, i - 19, l),
    Qs(a, l, o)
  );
}
function q4(c) {
  const a = new dt(62, 52),
    i = a.h,
    l = [];
  return (
    c === 1
      ? le(a, 8, i - 28, 42, 27, !0)
      : Oe(a, 7, i - 30, 44, 29, c === 3 ? 1 : 0),
    cn(a, 29, i - 43 - (c - 1) * 2, 25, 14, c >= 2),
    le(a, 20, i - 20, 18, 19, !0),
    a.rect(28, i - 20, 2, 19, Pe),
    a.rect(22, i - 13, 14, 2, c >= 3 ? ht[2] : Jt[2]),
    bi(a, 11, i - 23, 5, 5),
    bi(a, 42, i - 23, 5, 5),
    le(a, 46, i - 10, 9, 9),
    a.disc(11, i - 4, 4, Qa[2]),
    a.disc(16, i - 3, 3, Qa[1]),
    pa(a, 53, i - 21, l),
    Qs(a, l)
  );
}
function X4(c) {
  const a = new dt(64, 56),
    i = a.h,
    l = [],
    o = [{ x: 15, y: i - 48 }];
  (Oe(a, 11, i - 47, 9, 46, -1),
    c === 1
      ? le(a, 18, i - 27, 34, 26, !0)
      : Oe(a, 18, i - 29, 36, 28, c === 3 ? 1 : 0),
    cn(a, 35, i - 41 - (c - 1) * 2, 22, 13, c >= 2),
    a.rect(23, i - 16, 13, 14, Pe));
  for (let r = i - 14; r < i - 3; r++)
    for (let u = 25; u < 34; u++)
      a.set(u, r, ga[r > i - 8 ? 3 : r > i - 11 ? 2 : 0]);
  return (
    l.push({ x: 29, y: i - 9 }),
    a.rect(47, i - 7, 10, 6, Jt[1]),
    a.rect(45, i - 10, 14, 3, Jt[3]),
    a.rect(46, i - 10, 11, 1, kt[6]),
    c >= 2 && bi(a, 41, i - 22, 6, 7),
    c >= 3 &&
      (a.rect(32, i - 31, 7, 5, ht[2]), a.rect(34, i - 33, 3, 2, ht[3])),
    pa(a, 55, i - 20, l),
    Qs(a, l, [], o)
  );
}
function G4(c) {
  const a = c === 1 ? 50 : c === 2 ? 58 : 66,
    i = new dt(34, a),
    l = i.h,
    o = [],
    r = [];
  if (c === 1) {
    for (let u = 5; u < 29; u += 5)
      (le(i, u, l - 36, 4, 35, !0),
        i.rect(u, l - 40, 4, 4, tt[4]),
        i.rect(u + 1, l - 42, 2, 2, ht[2]));
    (i.rect(4, l - 26, 26, 3, Jt[1]),
      i.rect(4, l - 12, 26, 3, Jt[1]),
      pa(i, 17, l - 32, o));
  } else if (c === 2) {
    (Oe(i, 5, l - 42, 24, 41, 0), Oe(i, 3, l - 45, 28, 5, 1));
    for (const u of [4, 12, 20, 26]) Oe(i, u, l - 50, 4, 5, 1);
    (i.rect(16, l - 30, 2, 8, Pe), pa(i, 17, l - 48, o));
  } else {
    (Oe(i, 4, l - 50, 26, 49, 1),
      Oe(i, 2, l - 16, 30, 15, -1),
      Oe(i, 2, l - 53, 30, 6, 1));
    for (const u of [3, 11, 19, 27]) Oe(i, u, l - 59, 4, 6, 1);
    (i.rect(13, l - 40, 8, 16, Te[2]),
      i.rect(16, l - 36, 2, 8, ht[2]),
      i.rect(4, l - 22, 26, 2, Jt[3]),
      pa(i, 8, l - 57, o),
      pa(i, 26, l - 57, o),
      i.rect(17, l - 65, 1, 7, tt[1]),
      r.push({ x: 18, y: l - 64, length: 12, size: 6 }));
  }
  return Qs(i, o, r);
}
function Au(c) {
  const a = new dt(38, 20),
    i = a.h,
    l = c === 1 ? tt : kt;
  for (let o = 0; o < 16; o++) {
    const r = 4 + ((o * 19) % 28),
      u = 2 + (o % 3);
    a.disc(r, i - 3 - (o % 4), u, l[Q(1 + (o % 3), 0, l.length - 1)]);
  }
  return (
    a.line(8, i - 2, 16, i - 13, tt[3], 2),
    a.line(28, i - 2, 21, i - 11, c === 1 ? tt[2] : kt[4], 2),
    a.outline(Pe),
    a.toSurface()
  );
}
function L4(c) {
  const a = new dt(22, 24),
    i = a.h;
  (le(a, 9, i - 18, 4, 17, !0), le(a, 3, i - 21, 16, 10));
  const l =
    c === "wall" || c === "archerTower"
      ? Te[2]
      : c === "farm"
        ? ht[2]
        : c === "lumber"
          ? Fe.oak[4]
          : c === "quarry"
            ? kt[5]
            : c === "workshop"
              ? ga[2]
              : ht[3];
  return (
    a.rect(7, i - 18, 8, 4, l),
    a.set(10, i - 17, ht[3]),
    a.set(11, i - 16, ht[3]),
    a.toSurface()
  );
}
function Y4() {
  const c = [
      "farm",
      "lumber",
      "quarry",
      "archerTower",
      "guardPost",
      "storage",
      "workshop",
      "wall",
    ],
    a = {},
    i = {};
  for (const l of c) {
    const o =
      l === "farm"
        ? H4
        : l === "lumber"
          ? j4
          : l === "quarry"
            ? B4
            : l === "archerTower"
              ? _4
              : l === "guardPost"
                ? U4
                : l === "storage"
                  ? q4
                  : l === "workshop"
                    ? X4
                    : G4;
    ((a[l] = [o(1), o(2), o(3)]), (i[l] = L4(l)));
  }
  return { buildings: a, markers: i, ruins: [Au(1), Au(2), Au(3)] };
}
const nn = { w: 30, h: 34, anchorX: 15 },
  Ed = z("#161a2c"),
  cl = [z("#c98d68"), z("#efc19d")],
  V4 = {
    worker: { tunic: [tt[2], tt[3]], hat: [tt[1], tt[4]], accent: kt[5] },
    lumberjack: {
      tunic: [Fe.oak[2], Fe.oak[3]],
      hat: [Te[1], Te[2]],
      accent: tt[4],
    },
    farmer: {
      tunic: [z("#a67b34"), z("#dbb256")],
      hat: [ht[1], ht[2]],
      accent: z("#e8e1c8"),
    },
    archer: {
      tunic: [Fe.pine[2], Fe.pine[3]],
      hat: [Fe.pine[1], Fe.pine[3]],
      accent: tt[4],
    },
    guard: {
      tunic: [z("#1d3266"), z("#3659a3")],
      hat: [kt[3], kt[6]],
      accent: ht[2],
    },
  };
function Q4(c, a, i) {
  const l = new dt(nn.w, nn.h),
    o = nn.anchorX,
    r = nn.h - 1,
    u = V4[c],
    d = a === "walk" || a === "carry" ? [-3, 0, 3, 0][i % 4] : 0,
    h =
      (a === "walk" || a === "carry") && i % 2 === 1
        ? -1
        : a === "idle" && i >= 2
          ? 1
          : 0,
    g = a === "work" ? [0, -4, 4, 1][i % 4] : 0,
    y = r - 18 + h;
  (l.rect(o - 2 - Math.round(d * 0.7), r - 7, 3, 6, tt[1]),
    l.rect(o - 2 - Math.round(d * 0.7), r - 2, 4, 2, tt[0]),
    l.rect(o + Math.round(d * 0.7), r - 7, 3, 6, c === "guard" ? kt[3] : tt[2]),
    l.rect(o + Math.round(d * 0.7), r - 2, 4, 2, tt[1]),
    (c === "archer" || c === "guard") &&
      (l.rect(o - 6, y + 1, 4, 11, c === "guard" ? Te[1] : Fe.pine[1]),
      l.rect(o - 5, y + 2, 2, 9, c === "guard" ? Te[2] : Fe.pine[2])),
    l.rect(o - 4, y, 8, 10, u.tunic[0]),
    l.rect(o - 3, y + 1, 5, 8, u.tunic[1]),
    l.rect(o - 4, y + 7, 8, 2, tt[1]),
    l.set(o, y + 7, u.accent),
    l.rect(o - 3, y - 1, 6, 2, tt[1]),
    l.rect(o - 3, y - 6, 6, 5, cl[1]),
    l.rect(o - 3, y - 6, 2, 5, cl[0]),
    l.set(o + 1, y - 4, Ed),
    l.set(o + 1, y - 2, cl[0]),
    c === "farmer"
      ? (l.rect(o - 6, y - 7, 12, 2, u.hat[1]),
        l.rect(o - 4, y - 9, 8, 2, u.hat[1]),
        l.rect(o - 3, y - 9, 5, 1, ht[3]),
        l.rect(o - 4, y - 7, 8, 1, Te[2]))
      : c === "guard"
        ? (l.rect(o - 4, y - 9, 8, 4, u.hat[0]),
          l.rect(o - 3, y - 9, 5, 2, u.hat[1]),
          l.rect(o - 4, y - 5, 9, 1, ht[2]))
        : c === "archer"
          ? (l.rect(o - 5, y - 8, 9, 3, u.hat[0]),
            l.rect(o - 4, y - 9, 7, 2, u.hat[1]),
            l.rect(o - 6, y - 6, 3, 5, u.hat[0]))
          : (l.rect(o - 4, y - 8, 8, 3, u.hat[0]),
            l.rect(o - 3, y - 9, 6, 2, u.hat[1]),
            l.rect(o - 3, y - 5, 1, 3, tt[1])));
  const b = o + 2,
    p = y + 3;
  if (a === "carry") {
    l.rect(b - 1, p - 2, 4, 3, cl[1]);
    const M = c === "lumberjack" ? tt[3] : c === "farmer" ? ht[2] : kt[4];
    (l.rect(o + 2, p - 5, 6, 5, M), l.rect(o + 3, p - 5, 4, 2, ht[3]));
  } else if (c === "archer") {
    const M = a === "work" && (i === 1 || i === 2) ? 1 : 0;
    (l.rect(b, p, 4, 2, cl[1]),
      l.line(o + 6, y - 2, o + 8, y + 4, tt[4]),
      l.line(o + 8, y + 4, o + 6, y + 10, tt[4]),
      l.line(o + 6 - M, y - 1, o + 6 - M, y + 9, kt[6]),
      M && l.rect(o + 4, y + 4, 7, 1, kt[6]));
  } else if (c === "guard") {
    const M = a === "work" && i === 2 ? 4 : 0;
    (l.rect(o + 3, y + 1, 5, 8, z("#26407f")),
      l.rect(o + 5, y + 2, 1, 6, ht[2]),
      l.rect(o + 4, y + 4, 3, 1, ht[2]),
      l.line(o - 2 + M, y + 3, o + 10 + M, y + 1, tt[4]),
      l.rect(o + 10 + M, y, 3, 2, kt[6]));
  } else
    c === "lumberjack"
      ? (l.line(b, p + 1, b + 5 + g, p - 5 + Math.abs(g), tt[4]),
        l.rect(b + 4 + g, p - 7 + Math.abs(g), 4, 4, kt[5]))
      : c === "farmer"
        ? (l.line(b, p + 2, b + 6 + g, p - 2 + g, tt[4]),
          l.rect(b + 5 + g, p - 3 + g, 4, 2, kt[5]))
        : (l.line(b, p + 1, b + 5 + g, p - 4 + Math.abs(g), tt[4]),
          l.rect(b + 4 + g, p - 6 + Math.abs(g), 4, 3, Jt[3]));
  return (l.outline(Ed), l);
}
function K4() {
  const c = ["worker", "lumberjack", "farmer", "archer", "guard", "merchant", "civilian"],
    a = ["idle", "walk", "work", "carry"],
    i = {};
  for (const l of c) {
    for (let v = 0; v < hsVariants[l]; v++) {
      const set = {};
      for (const o of a) {
        const r = [],
          u = [];
        for (let d = 0; d < 4; d++) {
          const h = hsMake(dt, l, o, d, v);
          r.push(h.toSurface());
          const g = new dt(h.w, h.h);
          for (let y = 0; y < h.h; y++)
            for (let b = 0; b < h.w; b++) {
              const p = h.data[y * h.w + b];
              p && g.set(h.w - 1 - b, y, p);
            }
          u.push(g.toSurface());
        }
        set[o] = { right: r, left: u };
      }
      i[l + "#" + v] = set;
      v === 0 && (i[l] = set);
    }
  }
  return i;
}
const qa = z("#0d0810"),
  it = [z("#2a0f14"), z("#481a1c"), z("#6e2624"), z("#93372c"), z("#b5482f")],
  bt = [z("#120e18"), z("#221b2e"), z("#38304a"), z("#554b6b"), z("#7b6f92")],
  Mt = [
    z("#7d2410"),
    z("#c03c0e"),
    z("#ff6c1c"),
    z("#ffa32a"),
    z("#ffd85a"),
    z("#fff2a6"),
  ],
  Ie = [z("#3a2a2a"), z("#6b5145"), z("#a58a6c"), z("#e2cca0")],
  he = [z("#1a141c"), z("#352a3a"), z("#4a3a52"), z("#6a5470"), z("#8a6f96")],
  Na = {
    imp: z("#ffb03a"),
    raider: z("#ff6b26"),
    brute: z("#ff2e46"),
    stalker: z("#ff7ad0"),
    warlock: z("#c084fc"),
    commander: z("#fff04a"),
    overlord: z("#ff2536"),
  },
  Be = [z("#3a1440"), z("#5c1f56"), z("#8a35a8"), z("#c084fc")],
  Ks = {
    imp: { w: 36, h: 34, anchorX: 18 },
    raider: { w: 54, h: 60, anchorX: 27 },
    brute: { w: 76, h: 82, anchorX: 38 },
    stalker: { w: 42, h: 50, anchorX: 21 },
    warlock: { w: 44, h: 64, anchorX: 22 },
    commander: { w: 74, h: 92, anchorX: 37 },
    overlord: { w: 132, h: 138, anchorX: 66 },
  };
function Rd(c) {
  const a = new dt(c.w, c.h);
  for (let i = 0; i < c.h; i++)
    for (let l = 0; l < c.w; l++) {
      const o = c.data[i * c.w + l];
      o && a.set(c.w - 1 - l, i, o);
    }
  return a;
}
function Za(c, a, i, l, o, r = 0.55) {
  for (let u = 0; u < o; u++) {
    const d = u / o,
      h = Math.round(a + l * (u * 0.55 + d * d * o * r)),
      g = Math.round(i - u * 1.15 + d * d * 2.2),
      y = Math.max(1, Math.round(3 * (1 - d)));
    for (let b = 0; b <= y; b++)
      c.set(
        h + b * l,
        g,
        b === 0 ? Mt[0] : Ie[2 - Math.min(2, Math.floor(d * 3))],
      );
  }
}
function Bt(c, a, i, l, o, r) {
  for (let u = -1; u <= 1; u++)
    for (let d = 0; d < o; d++) {
      const h = Math.round(a + l * d),
        g = Math.round(i + u * (1 + d * 0.35) - d * 0.35);
      c.set(h, g, d > o - 3 ? Mt[3] : r);
    }
}
function Ka(c, a, i) {
  for (let l = 0; l < i.length - 1; l++) {
    const [o, r] = i[l],
      [u, d] = i[l + 1],
      h = Math.max(1, Math.ceil(Math.max(Math.abs(u - o), Math.abs(d - r))));
    for (let g = 0; g <= h; g++) {
      const y = Math.round(o + ((u - o) * g) / h),
        b = Math.round(r + ((d - r) * g) / h),
        p = J(y, b, 71);
      (c.set(y, b, p > 0.72 ? Mt[3] : p > 0.3 ? Mt[2] : Mt[1]),
        c.set(y, b + 1, Mt[0]),
        a.set(y, b, p > 0.72 ? Mt[4] : Mt[2]));
    }
  }
}
function pl(c, a, i) {
  for (const [l, o] of a) (c.set(l, o, i), c.set(l, o + 1, i));
}
function yi(c, a) {
  return (
    c.outline(qa),
    a.data.forEach((i, l) => {
      i && (c.data[l] = i);
    }),
    {
      right: c.toSurface(),
      left: Rd(c).toSurface(),
      emissiveRight: a.toSurface(),
      emissiveLeft: Rd(a).toSurface(),
    }
  );
}
function Z4(c, a) {
  const { w: i, h: l, anchorX: o } = Ks.imp,
    r = new dt(i, l),
    u = new dt(i, l),
    d = l - 1,
    h = c === "march" ? [0, -2, 0, -1][a % 4] : 0,
    g = c === "attack" ? [-3, -5, 6, 2][a % 4] : 0,
    y = c === "die" ? a * 5 + 3 : 0,
    b = d - 21 + h + y,
    p = c === "march" ? [-3, 0, 3, 0][a % 4] : c === "attack" ? 2 : 0;
  (r.line(o - 3, d - 11, o - 4 - p, d - 5, it[1], 3),
    r.line(o - 4 - p, d - 5, o - 3 - p, d - 1, it[0], 2),
    r.line(o + 3, d - 11, o + 3 + p, d - 5, it[2], 3),
    r.line(o + 3 + p, d - 5, o + 4 + p, d - 1, it[1], 2),
    Bt(r, o - 4 - p, d - 1, -1, 3, it[0]),
    Bt(r, o + 4 + p, d - 1, 1, 3, it[1]),
    r.disc(o, b + 6, 6, it[1]),
    r.disc(o - 1, b + 5, 5, it[2]),
    r.rect(o - 4, b + 9, 9, 3, it[0]));
  for (let k = 0; k < 4; k++) r.set(o - 4 + k * 3, b + 2 - (k % 2), Mt[0]);
  if (
    (Ka(r, u, [
      [o - 2, b + 4],
      [o + 1, b + 6],
      [o + 3, b + 8],
    ]),
    r.line(o - 6, b + 3, o - 10, b + 7 - (a % 2), it[0], 2),
    r.line(o + 6, b + 3, o + 10, b + 7, it[1], 2),
    r.disc(o + 1, b - 2, 5, it[2]),
    r.rect(o - 2, b - 1, 7, 4, it[1]),
    Za(r, o - 3, b - 5, -1, 7, 0.8),
    Za(r, o + 5, b - 5, 1, 7, 0.8),
    r.line(o - 5, b - 1, o - 8, b - 4, it[3], 2),
    r.line(o + 7, b - 1, o + 10, b - 4, it[3], 2),
    c === "attack" || c === "emerge")
  ) {
    r.rect(o + 2, b + 1, 5, 3, qa);
    for (let k = 0; k < 3; k++) r.set(o + 3 + k, b + 1, Ie[3]);
    u.rect(o + 3, b + 2, 3, 1, Mt[3]);
  } else r.rect(o + 2, b + 2, 4, 1, qa);
  pl(u, [[o + 2, b - 3]], Na.imp);
  const M = b + 6 + (c === "attack" ? 0 : 1);
  return (
    c === "emerge"
      ? (r.line(o - 4, b + 8, o - 8, b - 4, it[2], 3),
        r.line(o + 5, b + 8, o + 9, b - 3, it[2], 3),
        Bt(r, o - 9, b - 6, -1, 5, it[3]),
        Bt(r, o + 8, b - 5, 1, 5, it[3]))
      : c === "die"
        ? (r.line(o - 4, b + 8, o - 8, b + 12, it[1], 3),
          r.line(o + 5, b + 8, o + 9, b + 11, it[1], 3))
        : (r.line(o - 3, M, o - 8 + g, M + 2, it[2], 3),
          r.line(o + 4, M, o + 9 + g, M + 1, it[2], 3),
          Bt(r, o - 9 + g, M + 1, -1, 4, it[3]),
          Bt(r, o + 10 + g, M, 1, 4, it[3])),
    yi(r, u)
  );
}
function J4(c, a) {
  const { w: i, h: l, anchorX: o } = Ks.raider,
    r = new dt(i, l),
    u = new dt(i, l),
    d = l - 1,
    h = c === "march" ? [-4, 0, 4, 0][a % 4] : c === "attack" ? 2 : 0,
    g = c === "attack" ? [-7, -9, 10, 3][a % 4] : 0,
    y = c === "die" ? a * 6 + 3 : 0,
    b = c === "march" && a % 2 ? -1 : 0,
    p = d - 40 + b + y;
  (r.line(o - 4, d - 19, o - 6 - h, d - 6, it[1], 4),
    r.line(o - 6 - h, d - 6, o - 5 - h, d - 1, it[0], 3),
    r.line(o + 4, d - 19, o + 5 + h, d - 6, it[2], 4),
    r.line(o + 5 + h, d - 6, o + 6 + h, d - 1, it[1], 3),
    Bt(r, o - 6 - h, d - 1, -1, 4, it[0]),
    Bt(r, o + 6 + h, d - 1, 1, 4, it[1]));
  const M = Math.sin(a * 1.6) * 3;
  (r.line(o - 8, p + 12, o - 15, p + 6 + M, it[1], 3),
    r.set(o - 16, p + 5 + M, Mt[2]),
    r.set(o - 16, p + 6 + M, Mt[2]),
    r.rect(o - 8, p + 2, 17, 16, it[1]),
    r.rect(o - 7, p + 3, 14, 12, it[2]),
    r.rect(o - 9, p, 19, 6, bt[1]),
    r.rect(o - 8, p + 1, 16, 3, bt[2]),
    r.disc(o - 8, p + 2, 5, bt[2]),
    r.disc(o + 9, p + 2, 5, bt[2]),
    r.disc(o - 8, p + 1, 3, bt[3]));
  for (const k of [-1, 1])
    (r.line(o + k * 10, p - 1, o + k * 13, p - 6, bt[4], 2),
      r.set(o + k * 13, p - 6, Mt[2]));
  if (
    (Ka(r, u, [
      [o - 2, p + 5],
      [o + 1, p + 8],
      [o - 1, p + 12],
    ]),
    Ka(r, u, [
      [o + 4, p + 6],
      [o + 6, p + 10],
    ]),
    r.rect(o - 2, p + 16, 5, 2, bt[1]),
    r.disc(o + 1, p - 6, 6, it[2]),
    r.rect(o - 3, p - 4, 9, 5, it[1]),
    Za(r, o - 4, p - 9, -1, 12, 0.95),
    Za(r, o + 6, p - 9, 1, 12, 0.95),
    r.rect(o - 1, p - 12, 5, 3, bt[2]),
    c === "attack" || c === "emerge")
  ) {
    r.rect(o + 1, p - 3, 7, 4, qa);
    for (let k = 0; k < 4; k++) r.set(o + 2 + k, p - 3, Ie[3]);
    u.rect(o + 2, p - 2, 5, 1, Mt[3]);
  } else r.rect(o + 2, p - 2, 5, 1, qa);
  return (
    pl(u, [[o + 2, p - 8]], Na.raider),
    c === "emerge"
      ? (r.line(o - 6, p + 12, o - 12, p - 6, it[2], 4),
        r.line(o + 7, p + 12, o + 13, p - 5, it[2], 4),
        Bt(r, o - 13, p - 8, -1, 6, it[3]),
        Bt(r, o + 12, p - 7, 1, 6, it[3]))
      : c === "die"
        ? (r.line(o - 6, p + 12, o - 11, p + 20, it[1], 4),
          r.line(o + 7, p + 12, o + 12, p + 18, it[1], 4))
        : (r.line(o - 6, p + 6, o - 11 + Math.round(g * 0.4), p + 14, it[2], 4),
          r.line(
            o + 7,
            p + 6,
            o + 13 + g,
            p + 12 + Math.round(g * 0.5),
            it[2],
            4,
          ),
          Bt(r, o - 12 + Math.round(g * 0.4), p + 14, -1, 5, it[3]),
          Bt(r, o + 14 + g, p + 12 + Math.round(g * 0.5), 1, 5, it[3])),
    yi(r, u)
  );
}
function $4(c, a) {
  const { w: i, h: l, anchorX: o } = Ks.brute,
    r = new dt(i, l),
    u = new dt(i, l),
    d = l - 1,
    h = c === "march" ? [-5, 0, 5, 0][a % 4] : c === "attack" ? 3 : 0,
    g = c === "attack" ? [-10, -16, 14, 4][a % 4] : 0,
    y = c === "die" ? a * 8 + 4 : 0,
    b = d - 56 + y;
  (r.rect(o - 13 + Math.round(h * 0.6), d - 26, 11, 25, bt[1]),
    r.rect(o - 12 + Math.round(h * 0.6), d - 24, 5, 21, bt[2]),
    r.rect(o + 3 + Math.round(h * 0.6), d - 26, 11, 25, bt[1]),
    r.rect(o + 4 + Math.round(h * 0.6), d - 24, 5, 21, bt[2]),
    r.rect(o - 15 + Math.round(h * 0.6), d - 4, 14, 4, bt[0]),
    r.rect(o + 2 + Math.round(h * 0.6), d - 4, 14, 4, bt[0]));
  for (const p of [-1, 1]) r.set(o + p * 9 + Math.round(h * 0.6), d - 2, Mt[2]);
  (r.line(o - 12, b + 22, o - 24, b + 12 + Math.sin(a * 1.3) * 4, it[1], 4),
    r.line(o - 22, b + 14, o - 27, b + 9, bt[2], 2),
    r.set(o - 28, b + 8, Mt[3]),
    r.rect(o - 16, b + 2, 33, 26, it[1]),
    r.rect(o - 15, b + 4, 30, 20, it[2]),
    r.rect(o - 18, b - 2, 37, 10, bt[1]),
    r.rect(o - 16, b - 1, 32, 5, bt[2]),
    r.rect(o - 17, b + 22, 35, 5, bt[0]),
    r.rect(o - 10, b + 24, 21, 3, Mt[0]));
  for (const p of [-1, 1])
    (r.disc(o + p * 15, b + 3, 8, bt[2]),
      r.disc(o + p * 15, b + 1, 5, bt[3]),
      r.line(o + p * 18, b - 1, o + p * 24, b - 10, bt[4], 3),
      r.set(o + p * 24, b - 10, Mt[3]),
      r.line(o + p * 20, b - 3, o + p * 22, b - 8, Mt[2]));
  if (
    (Ka(r, u, [
      [o - 6, b + 6],
      [o - 1, b + 11],
      [o + 3, b + 8],
      [o + 6, b + 14],
    ]),
    Ka(r, u, [
      [o - 10, b + 14],
      [o - 4, b + 18],
      [o + 2, b + 16],
      [o + 8, b + 21],
    ]),
    Ka(r, u, [
      [o + 9, b + 5],
      [o + 12, b + 12],
    ]),
    r.disc(o + 2, b - 8, 8, it[2]),
    r.rect(o - 4, b - 6, 13, 7, it[1]),
    Za(r, o - 6, b - 13, -1, 17, 1.15),
    Za(r, o + 9, b - 13, 1, 17, 1.15),
    r.rect(o - 2, b - 18, 9, 4, bt[2]),
    r.rect(o - 1, b - 21, 6, 3, Mt[1]),
    u.rect(o - 1, b - 20, 6, 1, Mt[3]),
    c === "attack" || c === "emerge")
  ) {
    r.rect(o - 1, b - 4, 11, 5, qa);
    for (let p = 0; p < 5; p++) r.set(o + p, b - 4, Ie[3]);
    u.rect(o, b - 3, 8, 1, Mt[3]);
  } else r.rect(o, b - 3, 8, 1, qa);
  return (
    pl(u, [[o + 1, b - 10]], Na.brute),
    c === "emerge"
      ? (r.line(o - 14, b + 10, o - 24, b - 12, it[2], 6),
        r.line(o + 15, b + 10, o + 25, b - 10, it[2], 6),
        Bt(r, o - 25, b - 16, -1, 9, it[4]),
        Bt(r, o + 24, b - 14, 1, 9, it[4]))
      : c === "attack"
        ? (r.line(
            o - 14,
            b + 6,
            o - 22 + Math.round(g * 0.4),
            b - 14 + g,
            it[2],
            6,
          ),
          r.line(
            o + 15,
            b + 6,
            o + 23 - Math.round(g * 0.4),
            b - 14 + g,
            it[2],
            6,
          ),
          Bt(r, o - 22 + Math.round(g * 0.4), b - 18 + g, -1, 9, it[4]),
          Bt(r, o + 23 - Math.round(g * 0.4), b - 18 + g, 1, 9, it[4]))
        : c === "die"
          ? (r.line(o - 14, b + 10, o - 20, b + 26, it[1], 6),
            r.line(o + 15, b + 10, o + 21, b + 24, it[1], 6))
          : (r.line(o - 14, b + 8, o - 21, b + 22, it[2], 6),
            r.line(o + 15, b + 8, o + 22, b + 22, it[2], 6),
            Bt(r, o - 22, b + 22, -1, 8, it[4]),
            Bt(r, o + 23, b + 22, 1, 8, it[4])),
    yi(r, u)
  );
}
function F4(c, a) {
  const { w: i, h: l, anchorX: o } = Ks.stalker,
    r = new dt(i, l),
    u = new dt(i, l),
    d = l - 1,
    h = c === "march" ? [-5, 0, 5, 0][a % 4] : c === "attack" ? 3 : 0,
    g = c === "attack" ? [-4, -6, 9, 2][a % 4] : 0,
    y = c === "die" ? a * 6 + 3 : 0,
    b = c === "emerge" ? 4 : 0,
    p = d - 30 + y - b;
  if (
    (r.line(o - 3, d - 14, o - 5 - h, d - 4, he[1], 2),
    r.line(o - 5 - h, d - 4, o - 4 - h, d - 1, he[0], 2),
    r.line(o + 3, d - 14, o + 4 + h, d - 4, he[2], 2),
    r.line(o + 4 + h, d - 4, o + 5 + h, d - 1, he[1], 2),
    Bt(r, o - 5 - h, d - 1, -1, 3, he[0]),
    Bt(r, o + 5 + h, d - 1, 1, 3, he[1]),
    r.rect(o - 6, p + 2, 13, 16, he[1]),
    r.rect(o - 5, p + 3, 11, 12, he[2]),
    Ka(r, u, [
      [o - 1, p + 4],
      [o + 1, p + 8],
      [o - 1, p + 12],
    ]),
    r.rect(o - 3, p + 16, 7, 2, he[0]),
    r.disc(o + 1, p - 4, 5, he[2]),
    r.rect(o - 2, p - 3, 7, 4, he[1]),
    Za(r, o - 4, p - 7, -1, 6, 0.5),
    Za(r, o + 6, p - 7, 1, 6, 0.5),
    c === "attack" || c === "emerge" || c === "roar")
  ) {
    r.rect(o + 1, p - 1, 6, 3, qa);
    for (let k = 0; k < 3; k++) r.set(o + 2 + k, p - 1, Ie[3]);
    u.rect(o + 2, p, 4, 1, Mt[3]);
  } else r.rect(o + 1, p, 5, 1, qa);
  pl(u, [[o + 2, p - 5]], Na.stalker);
  const M = p + 6;
  return (
    c === "emerge"
      ? (r.line(o - 5, p + 8, o - 11, p - 4, he[2], 3),
        r.line(o + 5, p + 8, o + 11, p - 4, he[2], 3),
        Bt(r, o - 12, p - 6, -1, 6, he[3]),
        Bt(r, o + 11, p - 6, 1, 6, he[3]))
      : c === "die"
        ? (r.line(o - 5, p + 8, o - 9, p + 14, he[1], 3),
          r.line(o + 5, p + 8, o + 10, p + 13, he[1], 3))
        : (r.line(o - 4, M, o - 12 + g, M + 3, he[2], 3),
          r.line(o + 4, M, o + 12 + g, M + 2, he[2], 3),
          Bt(r, o - 13 + g, M + 2, -1, 6, he[3]),
          Bt(r, o + 13 + g, M + 1, 1, 6, he[3])),
    yi(r, u)
  );
}
function W4(c, a) {
  const { w: i, h: l, anchorX: o } = Ks.commander,
    r = new dt(i, l),
    u = new dt(i, l),
    d = l - 1,
    h = c === "march" ? [-6, 0, 6, 0][a % 4] : c === "attack" ? 4 : 0,
    g = c === "attack" || c === "roar" ? [-12, -20, 16, 5][a % 4] : 0,
    y = c === "die" ? a * 8 + 4 : 0,
    b = c === "roar" ? Math.abs((a % 2) * 2 - 1) * 4 : 0,
    p = d - 64 + y;
  (r.rect(o - 16 + Math.round(h * 0.6), d - 30, 14, 29, bt[1]),
    r.rect(o - 15 + Math.round(h * 0.6), d - 28, 6, 25, bt[2]),
    r.rect(o + 3 + Math.round(h * 0.6), d - 30, 14, 29, bt[1]),
    r.rect(o + 4 + Math.round(h * 0.6), d - 28, 6, 25, bt[2]));
  for (const M of [-1, 1])
    r.set(o + M * 10 + Math.round(h * 0.6), d - 2, Mt[2]);
  (r.rect(o - 20, p + 2, 41, 32, it[1]),
    r.rect(o - 19, p + 4, 38, 24, it[2]),
    r.rect(o - 22, p - 4, 45, 12, bt[1]),
    r.rect(o - 20, p - 3, 40, 6, bt[2]),
    r.rect(o - 21, p + 28, 43, 6, bt[0]),
    r.disc(o + 1, p + 12, 7, bt[2]),
    r.disc(o + 1, p + 12, 5, Mt[2]),
    u.disc(o + 1, p + 12, 4, Na.commander),
    r.disc(o + 1, p + 12, 3, Mt[4]));
  for (const M of [-1, 1])
    (r.disc(o + M * 17, p + 4, 9, bt[2]),
      r.disc(o + M * 17, p + 2, 6, bt[3]),
      r.line(o + M * 20, p - 1, o + M * 28, p - 12, bt[4], 3),
      r.set(o + M * 28, p - 12, Mt[3]));
  (Ka(r, u, [
    [o - 8, p + 6],
    [o - 2, p + 12],
    [o + 4, p + 8],
  ]),
    Ka(r, u, [
      [o + 6, p + 14],
      [o + 10, p + 20],
      [o + 6, p + 26],
    ]),
    Ka(r, u, [
      [o - 12, p + 16],
      [o - 6, p + 22],
    ]),
    r.disc(o + 2, p - 10, 9, it[2]),
    r.rect(o - 5, p - 8, 15, 7, it[1]),
    Za(r, o - 8, p - 16, -1, 20, 1.3),
    Za(r, o + 11, p - 16, 1, 20, 1.3),
    r.rect(o - 3, p - 24, 11, 5, bt[2]));
  for (let M = -1; M <= 1; M++)
    r.line(o + M * 4, p - 24, o + M * 5, p - 32, bt[3], 2);
  if (c === "attack" || c === "emerge" || c === "roar") {
    r.rect(o, p - 5 + (c === "roar" ? -b : 0), 13, 5 + b, qa);
    for (let M = 0; M < 5; M++)
      r.set(o + 1 + M, p - 5 + (c === "roar" ? -b : 0), Ie[3]);
    u.rect(o + 2, p - 4, 9, 1, Mt[3]);
  } else r.rect(o + 1, p - 4, 10, 1, qa);
  if (
    (pl(
      u,
      [
        [o + 2, p - 12],
        [o + 6, p - 12],
      ],
      Na.commander,
    ),
    c === "emerge" || c === "roar")
  ) {
    (r.line(o - 16, p + 10, o - 28, p - 18 + g, it[2], 7),
      r.line(o + 17, p + 10, o + 29, p - 18 + g, it[2], 7),
      Bt(r, o - 29, p - 22 + g, -1, 10, it[4]),
      Bt(r, o + 28, p - 22 + g, 1, 10, it[4]));
    for (let M = 0; M < 4; M++) {
      const k = (M / 4) * Math.PI * 2 + a * 0.4;
      u.set(
        o + 1 + Math.round(Math.cos(k) * 16),
        p + 12 + Math.round(Math.sin(k) * 12),
        Na.commander,
      );
    }
  } else
    c === "attack"
      ? (r.line(
          o - 16,
          p + 6,
          o - 26 + Math.round(g * 0.4),
          p - 16 + g,
          it[2],
          7,
        ),
        r.line(
          o + 17,
          p + 6,
          o + 27 - Math.round(g * 0.4),
          p - 16 + g,
          it[2],
          7,
        ),
        Bt(r, o - 27 + Math.round(g * 0.4), p - 20 + g, -1, 10, it[4]),
        Bt(r, o + 28 - Math.round(g * 0.4), p - 20 + g, 1, 10, it[4]))
      : c === "die"
        ? (r.line(o - 16, p + 10, o - 24, p + 30, it[1], 7),
          r.line(o + 17, p + 10, o + 25, p + 28, it[1], 7))
        : (r.line(o - 16, p + 9, o - 24, p + 26, it[2], 7),
          r.line(o + 17, p + 9, o + 25, p + 26, it[2], 7),
          Bt(r, o - 25, p + 26, -1, 9, it[4]),
          Bt(r, o + 26, p + 26, 1, 9, it[4]));
  return yi(r, u);
}
function I4(c, a) {
  const { w: i, h: l, anchorX: o } = Ks.warlock,
    r = new dt(i, l),
    u = new dt(i, l),
    d = l - 1,
    h = c === "march" ? [-2, 0, 2, 0][a % 4] : c === "die" ? a * 6 : 0,
    g = c === "attack" || c === "roar",
    y = g ? [-10, -16, 18, 6][a % 4] : 0,
    b = c === "die" ? a * 10 + 3 : 0,
    p = d - 52 + b;
  (r.rect(o - 12 + h, p + 18, 24, 26, Be[0]),
    r.rect(o - 10 + h, p + 20, 16, 22, Be[1]),
    r.rect(o - 12 + h, d - 6, 24, 4, Be[0]),
    r.rect(o - 9 + h, p + 34, 18, 10, Be[0]),
    r.rect(o - 9 + h, p + 2, 18, 18, Be[1]),
    r.rect(o - 6 + h, p - 6, 12, 10, Be[1]),
    r.rect(o - 5 + h, p - 10, 10, 5, Be[2]),
    r.rect(o - 4 + h, p + 8, 8, 8, z("#0d0810")),
    u.set(o - 3 + h, p + 11, Na.warlock),
    u.set(o + 2 + h, p + 11, Na.warlock));
  for (let w = 0; w < 3; w++) {
    const T = p + 22 + w * 6;
    (u.set(o - 2 + h, T, c === "die" ? Be[1] : Be[3]),
      u.set(o + 1 + h, T + 2, c === "die" ? Be[1] : Be[3]),
      u.set(o - 5 + h, T + 3, c === "die" ? Be[1] : Be[2]));
  }
  const M = o + 13 + h,
    k = p + 2 - Math.round(y * 0.6);
  if (
    (r.line(M, p + 40, M, k, it[1], 3),
    u.disc(M, k - 3, g ? 4 : 3, Na.warlock),
    u.set(M + 1, k - 6, Mt[5]),
    g)
  ) {
    if (
      (r.line(
        o - 12,
        p + 20,
        o - 20 + Math.round(y * 0.3),
        p + 4 + y,
        Be[1],
        4,
      ),
      Bt(r, o - 21 + Math.round(y * 0.3), p + y, -1, 7, Ie[3]),
      c === "attack")
    )
      for (let w = 0; w < 8; w++) {
        const T = (w / 8) * Math.PI * 2 + a * 0.6;
        u.set(
          o + Math.round(Math.cos(T) * 16),
          d - 4 + Math.round(Math.sin(T) * 4),
          Be[3],
        );
      }
  } else
    (r.line(o - 11, p + 22, o - 15 + h, p + 40, Be[1], 4),
      Bt(r, o - 16 + h, p + 44, -1, 6, Ie[3]));
  return (
    c !== "die" && a % 2 === 0 && u.set(o + 5 + h, d - 2, Mt[2]),
    yi(r, u)
  );
}
function P4(c, a) {
  const { w: i, h: l, anchorX: o } = Ks.overlord,
    r = new dt(i, l),
    u = new dt(i, l),
    d = l - 1,
    h = c === "march" ? [-8, 0, 8, 0][a % 4] : c === "attack" ? 6 : 0,
    g = c === "attack" || c === "roar" ? [-18, -30, 26, 8][a % 4] : 0,
    y = c === "die" ? a * 14 + 6 : 0,
    b = c === "roar" ? Math.abs((a % 2) * 2 - 1) * 6 : 0,
    p = d - 104 + y;
  (r.rect(o - 34 + Math.round(h * 0.6), d - 52, 28, 51, bt[0]),
    r.rect(o - 31 + Math.round(h * 0.6), d - 48, 18, 45, bt[1]),
    r.rect(o + 8 + Math.round(h * 0.6), d - 52, 28, 51, bt[0]),
    r.rect(o + 11 + Math.round(h * 0.6), d - 48, 18, 45, bt[1]),
    r.rect(o - 30 + Math.round(h * 0.6), d - 30, 20, 4, Mt[2]),
    r.rect(o + 12 + Math.round(h * 0.6), d - 30, 20, 4, Mt[2]),
    r.rect(o - 40, p + 26, 80, 34, bt[0]),
    r.rect(o - 34, p + 30, 68, 26, bt[1]),
    r.rect(o - 48, p + 22, 22, 20, bt[1]),
    r.rect(o + 26, p + 22, 22, 20, bt[1]),
    r.line(o - 30, p + 34, o - 12, p + 44, Mt[2], 2),
    r.line(o + 12, p + 36, o + 30, p + 46, Mt[2], 2),
    r.line(o - 44, p + 30, o - 40, p + 48, Mt[1], 2),
    r.line(o + 44, p + 30, o + 40, p + 48, Mt[1], 2));
  const M = c === "die" ? 4 : 7 + (a % 4 >= 2 ? 2 : 0);
  (u.disc(o, p + 42, M, Mt[3]),
    u.disc(o, p + 42, Math.max(2, M - 3), Mt[5]),
    u.set(o - M - 1, p + 42, Mt[2]),
    u.set(o + M + 1, p + 42, Mt[2]),
    r.rect(o - 16, p + 2, 32, 24, bt[1]),
    r.rect(o - 12, p + 6, 24, 14, bt[2]),
    r.rect(o - 14, p - 6, 8, 10, bt[1]),
    r.rect(o - 4, p - 12, 8, 16, bt[1]),
    r.rect(o + 6, p - 6, 8, 10, bt[1]),
    u.rect(o - 9, p + 10 + Math.round(b * 0.4), 6, 2, Na.overlord),
    u.rect(o + 3, p + 10 + Math.round(b * 0.4), 6, 2, Na.overlord),
    b &&
      (r.rect(o - 7, p + 18, 14, 4 + b, z("#0d0810")),
      u.rect(o - 5, p + 19, 10, b, Mt[3])),
    r.line(o - 16, p + 2, o - 44, p - 18, Ie[1], 5),
    r.line(o + 16, p + 2, o + 44, p - 18, Ie[1], 5),
    r.line(o - 44, p - 18, o - 50, p - 30, Ie[2], 4),
    r.line(o + 44, p - 18, o + 50, p - 30, Ie[2], 4));
  const k = c === "attack" ? p + 44 + g : p + 44;
  return (
    r.line(o - 38, p + 30, o - 48 + Math.round(g * 0.3), k, bt[1], 8),
    r.line(o + 38, p + 30, o + 48 - Math.round(g * 0.3), k, bt[1], 8),
    Bt(r, o - 50 + Math.round(g * 0.3), k + 6, -1, 16, Ie[2]),
    Bt(r, o + 50 - Math.round(g * 0.3), k + 6, 1, 16, Ie[2]),
    c !== "die" &&
      a % 4 === 3 &&
      (r.rect(o - 48, p + 22, 8, 8, bt[0]),
      r.rect(o + 40, p + 22, 8, 8, bt[0]),
      u.set(o - 44, p + 20, Mt[2]),
      u.set(o + 44, p + 20, Mt[2])),
    c !== "die" &&
      (u.set(o - 28 + a, p - 2, Mt[2]),
      u.set(o + 30 - a, p + 4, Mt[1]),
      a % 2 === 0 && u.set(o + 1, p - 16, Mt[3])),
    yi(r, u)
  );
}
const t3 = {
  imp: Z4,
  raider: J4,
  brute: $4,
  stalker: F4,
  warlock: I4,
  commander: W4,
  overlord: P4,
};
function e3() {
  const c = [
      "imp",
      "raider",
      "brute",
      "stalker",
      "warlock",
      "commander",
      "overlord",
    ],
    a = ["march", "attack", "die", "emerge", "roar"],
    i = {};
  for (const l of c) {
    i[l] = {};
    for (const o of a)
      i[l][o] = Array.from(
        { length: o === "emerge" ? 3 : o === "die" ? 2 : 4 },
        (r, u) => t3[l](o, u),
      );
  }
  return i;
}
function c3() {
  return {
    wide: Xe(96, "#ff5a1e", 0.5, 11),
    mid: Xe(52, "#ff7a24", 0.6, 8),
    core: Xe(28, "#ffb03a", 0.85, 6),
  };
}
function r3(c, a, i, l) {
  const o = new dt(c, a),
    r = 26;
  for (let u = 0; u < a; u++) {
    const d = Q(u / i, 0, 1) * r;
    for (let h = 0; h < c; h++) {
      const g = d - Math.floor(d),
        b =
          ((Math.floor(d) + (g > 0.6 && (g - 0.6) / 0.4 > Le(h, u) ? 1 : 0)) /
            r) *
          (l.length - 1),
        p = Math.min(Math.floor(b), l.length - 2);
      o.set(h, u, ma(l[p], l[p + 1], b - p));
    }
  }
  return o.toSurface();
}
function u3(c, a) {
  const i = Ja(c),
    l = Math.round(a * 0.46) + 8,
    o = new dt(a, l),
    r = l - 5,
    u = [],
    d = 9 + Math.floor(a / 12);
  for (let g = 0; g < d; g++) {
    const y = (g + i.next()) / d,
      b = Math.sin(Math.PI * Q(y, 0.05, 0.95)),
      p = Math.max(4, b * a * i.range(0.08, 0.19)),
      M = Q(y * a, p + 1, a - p - 1),
      k = r - p * i.range(0.35, 0.8) - i.next() * b * l * 0.22;
    u.push([M, Math.max(p + 1, k), p]);
  }
  const h = ["#9dbcd9", "#bcd3e6", "#dce8ee", "#f3f4ec", "#fffbee"].map((g) =>
    z(g),
  );
  for (let g = 0; g < l; g++)
    for (let y = 0; y < a; y++) {
      let b = -1,
        p = 0;
      for (const [D, B, A] of u) {
        const _ = y - D,
          V = g - B,
          L = _ * _ + V * V;
        if (L >= A * A) continue;
        const R = Math.sqrt(A * A - L),
          E = R + B * 0.35;
        E > b && ((b = E), (p = (-_ * 0.5 - V * 0.75 + R * 0.35) / A));
      }
      if (b < 0 || g > r + Math.round(ae(y / 9, 0, c) * 3)) continue;
      const M = (r - g) / (l * 0.6),
        k = p * 0.55 + M * 0.75 + (ae(y / 5, g / 4, c) - 0.5) * 0.28,
        w = Q(k * 4.2, 0, 3.999),
        T =
          Math.floor(w) +
          (w % 1 > 0.7 && (w % 1) - 0.7 > Le(y, g) * 0.3 ? 1 : 0);
      o.set(y, g, h[Math.min(4, T)]);
    }
  return o.toSurface();
}
const ln = 768;
function Nd(c, a) {
  const i = new dt(ln, a);
  for (let l = 0; l < a; l++)
    for (let o = 0; o < ln; o++) {
      const r =
          ae(o / 48, l / 12, c, ln / 48) * 0.65 +
          ae(o / 16, l / 5, c + 1, ln / 16) * 0.35,
        u = l / a,
        d = Math.sin(Math.PI * Math.min(1, u * 0.62 + 0.02)) * 1.25,
        h = Q((r - 0.36) * 2.6 * d, 0, 1) * 6,
        g = Math.floor(h) + (h % 1 > Le(o, l) ? 1 : 0);
      g && i.set(o, l, z("#ffffff", g * 24));
    }
  return i.toSurface();
}
const f3 = 11;
function h3() {
  const c = f3,
    a = new dt(c * 2 + 1, c * 2 + 1),
    i = ["#5b6f9e", "#a9bad6", "#d3dfec", "#eef4f4", "#fffdf0"].map((o) =>
      z(o),
    ),
    l = [
      [-3, -4, 2.6],
      [3, 1, 3.2],
      [-4, 4, 2.2],
      [4, -5, 1.6],
      [0, 7, 1.7],
    ];
  for (let o = -c; o <= c; o++)
    for (let r = -c; r <= c; r++) {
      if (r * r + o * o > c * c + 4) continue;
      let u = 3.4 - (r + o) * 0.06;
      for (const [h, g, y] of l)
        (r - h) ** 2 + (o - g) ** 2 < y * y && (u -= 1.2);
      ((r + 13) ** 2 + (o + 5) ** 2 > 22.5 * 22.5 && (u = 0),
        a.set(
          r + c,
          o + c,
          i[Q(Math.floor(u + Le(r + c, o + c) * 0.5), 0, 4)],
        ));
    }
  return a.toSurface();
}
const Yt = 1024;
function Ru(c) {
  const a = Ja(c.seed),
    i = c.height,
    l = new dt(Yt, i, !0),
    o = Array.from({ length: c.peaks }, (M, k) => ({
      x: ((k + a.range(0.15, 0.85)) / c.peaks) * Yt,
      h: a.range(c.minPeak, c.maxPeak),
      l: a.range(0.75, 1.25),
      r: a.range(0.75, 1.25),
    })),
    r = new Float32Array(Yt);
  for (let M = 0; M < Yt; M++) {
    let k = i * 0.22 + ae(M / 64, 0, c.seed, Yt / 64) * i * 0.12;
    for (const w of o) {
      let T = se(M - w.x + Yt / 2, Yt) - Yt / 2;
      T = T < 0 ? -T / w.l : T / w.r;
      const D = w.h - T * 0.72 + Math.max(0, 14 - T) * 0.25;
      k = Math.max(k, D);
    }
    ((k +=
      (ae(M / 16, 3, c.seed, Yt / 16) - 0.5) * 13 +
      (ae(M / 4, 7, c.seed, Yt / 4) - 0.5) * 4),
      (r[M] = Q(k, 4, i - 2)));
  }
  const u = (M) => r[se(Math.round(M), Yt)],
    [d, h, g, y] = c.rock.map((M) => z(M)),
    b = c.snow?.map((M) => z(M)),
    p = z(c.fog);
  for (let M = 0; M < Yt; M++) {
    const k = i - u(M);
    for (let w = Math.floor(k); w < i; w++) {
      const T = w - k,
        D = i - w,
        B =
          (ae(M / 11, w / 11, c.seed + 5) - 0.5) * 22 +
          (ae(M / 4, w / 5, c.seed + 9) - 0.5) * 6,
        A = M + B,
        _ = u(A + T * 0.42 + 4) - u(A + T * 0.42 - 4),
        V = u(A - T * 0.55 + 7) - u(A - T * 0.55 - 7),
        R = (T < 26 ? _ : _ * 0.5 + V * 0.5) > 0.4,
        E = ae((M + w * 0.8) / 7, (w - M * 0.3) / 3, c.seed + 2);
      let j = R ? (E > 0.74 ? y : g) : E < 0.3 ? d : h;
      if ((R && E < 0.2 && (j = h), T < 1.5 && (j = R ? y : g), b)) {
        const nt =
          c.snowLine +
          (ae(M / 7, w / 13, c.seed + 3) - 0.5) * 34 +
          (R ? -5 : 7);
        D > nt && (j = R ? b[0] : b[1]);
      }
      const F = Q(1 - D / c.fogDepth, 0, 1) * 7,
        lt = Math.floor(F) + (F % 1 > Le(M, w) ? 1 : 0);
      l.set(M, w, ma(j, p, (lt / 7) * 0.94));
    }
  }
  return l.toSurface();
}
const Cu = {
    far: {
      seed: 31,
      height: 190,
      peaks: 5,
      minPeak: 105,
      maxPeak: 182,
      rock: ["#7396bd", "#7e9fc4", "#98b6d2", "#adc7dc"],
      snow: ["#eef3f2", "#b5cbe0"],
      snowLine: 122,
      fog: "#c3dae2",
      fogDepth: 105,
    },
    mid: {
      seed: 72,
      height: 150,
      peaks: 7,
      minPeak: 65,
      maxPeak: 135,
      rock: ["#4d6b94", "#58779e", "#7794b1", "#8ea9be"],
      snow: ["#dbe7ea", "#94afc9"],
      snowLine: 108,
      fog: "#b0cbda",
      fogDepth: 88,
    },
    near: {
      seed: 118,
      height: 108,
      peaks: 9,
      minPeak: 45,
      maxPeak: 92,
      rock: ["#385269", "#426075", "#567681", "#6b8a89"],
      snow: null,
      snowLine: 999,
      fog: "#94b4bd",
      fogDepth: 68,
    },
  },
  Od = (c, a, i) => (a === void 0 || i <= 0 ? c : c.map((l) => ma(l, a, i)));
function Du(c, a, i, l, o, r, u) {
  for (let d = -l - 2; d <= l + 2; d++)
    for (let h = -l - 2; h <= l + 2; h++) {
      const g = Math.round(a + h),
        y = Math.round(i + d),
        b = (ae(g / 2.2, y / 2.2, u) - 0.5) * Math.min(5, l * 0.7);
      if (Math.sqrt(h * h + d * d * 1.25) > l + b) continue;
      const M = (-h * 0.55 - d * 0.85) / l,
        k = J((g + (y >> 1)) >> 1, y >> 1, u) - 0.5,
        w = 2.1 + M * 1.75 + r + k * 1.5,
        T = Q(Math.floor(w + Le(g, y) * 0.5), 0, o.length - 1);
      c.set(g, y, o[T]);
    }
}
function Nu(c, a, i, l, o, r, u) {
  for (let d = i; d <= l; d++) {
    const h = (d - i) / Math.max(1, l - i),
      g = h > 0.88 ? (h - 0.88) * o * 6 : 0,
      y = Math.max(1, Math.round(o * (0.65 + h * 0.35) + g)),
      b = Math.round(a - y / 2);
    for (let p = 0; p < y; p++) {
      const M = p / y;
      let k = M < 0.25 ? r[2] : M > 0.65 ? r[0] : r[1];
      (J(p, d >> 2, 4) > 0.82 && (k = M < 0.5 ? r[3] : r[0]),
        c.set(b + p, d, k));
    }
  }
  o >= 4 && u.chance(0.8) && c.line(a, i + 8, a - o * 2, i - 4, r[1], 2);
}
function Wd(c) {
  const a = Ja(c.seed),
    i = Math.round(c.height),
    l = c.hazeAmount ?? 0,
    o = Od(Fe[c.leaf], c.haze, l),
    r = Od(ip, c.haze, l);
  if (c.shape === "pine") {
    const w = Math.round(i * 0.56) | 1,
      T = new dt(w + 4, i),
      D = (w + 4) / 2;
    Nu(T, D, Math.round(i * 0.6), i - 1, Math.max(2, Math.round(i / 18)), r, a);
    const B = Math.max(4, Math.round(i / 11)),
      A = i * 0.86;
    for (let _ = B - 1; _ >= 0; _--) {
      const V = (_ + 1) / B,
        L = 2 + (A - 2) * V,
        R = (A / B) * 2.1,
        E = (w / 2) * (0.18 + 0.82 * V) * a.range(0.85, 1.05);
      for (let j = Math.floor(L - R); j <= L + 3; j++) {
        const F = Q((j - (L - R)) / R, 0, 1),
          lt = E * Math.pow(F, 0.85);
        for (let nt = -Math.ceil(lt); nt <= Math.ceil(lt); nt++) {
          const P = Math.round(D + nt),
            ut = (Math.abs(nt) / Math.max(1, E)) * 3,
            xt = ae(P / 1.6, _, c.seed) * 5;
          if (j > L - 3 + ut + xt || Math.abs(nt) > lt - J(P, j, c.seed) * 2)
            continue;
          const G = -nt / Math.max(1, lt),
            at = F > 0.8 ? -1.1 : 0,
            gt = ae((nt < 0 ? P + j : P - j) / 1.7, j / 2.5, c.seed + 1) - 0.5,
            Et = 2 + G * 1.2 + at + gt * 2.4 + (F < 0.45 ? 0.6 : 0);
          T.set(P, j, o[Q(Math.floor(Et + Le(P, j) * 0.5), 0, 5)]);
        }
      }
    }
    return T;
  }
  if (c.shape === "cypress") {
    const w = Math.max(9, Math.round(i * 0.26)),
      T = new dt(w + 6, i),
      D = (w + 6) / 2;
    Nu(T, D, i - 12, i - 1, 3, r, a);
    const B = Math.round(i / 4);
    for (let A = 0; A < B; A++) {
      const _ = A / (B - 1),
        V = Math.max(
          2,
          Math.round((w / 2) * Math.sin(Math.PI * (0.08 + _ * 0.82))),
        );
      Du(T, D + a.range(-1, 1), 4 + _ * (i - 16), V, o, -0.35, c.seed + A);
    }
    return T;
  }
  if (c.shape === "bush") {
    const w = Math.round(i * 1.9),
      T = new dt(w + 8, i + 4);
    for (let D = 0; D < 7; D++) {
      const B = Math.round(i * a.range(0.28, 0.46));
      Du(
        T,
        4 + B + a.next() * Math.max(1, w - B * 2),
        i + 2 - B * 0.7 - a.next() * (i - B * 1.6),
        B,
        o,
        -0.1,
        c.seed + D,
      );
    }
    return T;
  }
  const u = Math.round(i * 0.9),
    d = new dt(u + 10, i),
    h = (u + 10) / 2;
  Nu(d, h, Math.round(i * 0.45), i - 1, Math.max(2, Math.round(i / 12)), r, a);
  const g = u * 0.5,
    y = i * 0.36,
    b = y + 3,
    p = Math.max(3, Math.round(i * 0.13)),
    M = [[h, b, Math.round(p * 1.7)]],
    k = 16 + Math.floor(i / 8);
  for (let w = 0; w < k; w++) {
    const T = a.next() * Math.PI * 2,
      D = Math.sqrt(a.next());
    M.push([
      h + Math.cos(T) * D * (g - p),
      b + Math.sin(T) * D * (y - p * 0.6),
      Math.round(p * a.range(0.75, 1.2)),
    ]);
  }
  return (
    M.sort((w, T) => w[1] - T[1]),
    M.forEach(([w, T, D], B) =>
      Du(
        d,
        w,
        T,
        D,
        o,
        ((h - w) / u) * 0.9 + ((b - T) / i) * 1.6 - 0.15,
        c.seed + B,
      ),
    ),
    d
  );
}
function d3(c, a, i, l) {
  const o = Math.round(i - a.w / 2),
    r = Math.round(l - a.h);
  for (let u = 0; u < a.h; u++)
    for (let d = 0; d < a.w; d++) {
      const h = a.data[u * a.w + d];
      h && c.set(o + d, r + u, h);
    }
}
function Ou(c) {
  const a = Ja(c.seed),
    i = new dt(Yt, c.height, !0),
    l = z(c.haze),
    o = Fe.pine.map((u) => ma(u, l, c.hazeAmount));
  for (let u = 0; u < Yt; u++) {
    const d =
      c.floor +
      ae(u / 32, 1, c.seed, Yt / 32) * 16 +
      ae(u / 4, 2, c.seed, Yt / 4) * 4;
    for (let h = Math.floor(c.height - d); h < c.height; h++) {
      const g = ae(u / 3, h / 3, c.seed, 0),
        y = h - (c.height - d);
      i.set(
        u,
        h,
        o[Q(Math.floor((y < 4 ? 3 : 1.6) + g * 1.6 - y * 0.02), 0, 5)],
      );
    }
  }
  let r = 0;
  for (; r < Yt;) {
    const u = ae(r / 128, 5, c.seed, Yt / 128),
      d = a.next();
    let h = u > 0.52 ? "pine" : "oak";
    d > 0.86
      ? (h = h === "pine" ? "oak" : "pine")
      : d < 0.07 && (h = "cypress");
    const g =
        h === "pine" || h === "cypress"
          ? "pine"
          : a.chance(0.04) && c.hazeAmount > 0.5
            ? "autumn"
            : a.chance(0.35)
              ? "olive"
              : "oak",
      y = a.range(c.treeMin, c.treeMax) * (h === "oak" ? 0.82 : 1),
      b = Wd({
        shape: h,
        leaf: g,
        height: y,
        seed: c.seed * 100 + Math.floor(r),
        haze: l,
        hazeAmount: c.hazeAmount,
      });
    (d3(i, b, r, c.height - a.range(2, c.floor * 0.6)),
      (r += c.spacing * a.range(0.6, 1.35)));
  }
  if (c.mist > 0)
    for (let u = c.height - c.mist; u < c.height; u++) {
      const d = ((u - (c.height - c.mist)) / c.mist) * 6;
      for (let h = 0; h < Yt; h++) {
        const g = u * Yt + h;
        if (!i.data[g]) continue;
        const y = Math.floor(d) + (d % 1 > Le(h, u) ? 1 : 0);
        i.data[g] = ma(i.data[g], l, (y / 6) * 0.55);
      }
    }
  return i.toSurface();
}
const zu = {
    far: {
      seed: 210,
      height: 80,
      treeMin: 26,
      treeMax: 52,
      spacing: 10,
      haze: "#8fb1bd",
      hazeAmount: 0.66,
      floor: 20,
      mist: 40,
    },
    mid: {
      seed: 340,
      height: 100,
      treeMin: 36,
      treeMax: 70,
      spacing: 16,
      haze: "#85aaae",
      hazeAmount: 0.43,
      floor: 17,
      mist: 34,
    },
    near: {
      seed: 470,
      height: 130,
      treeMin: 48,
      treeMax: 98,
      spacing: 34,
      haze: "#7ea19c",
      hazeAmount: 0.2,
      floor: 10,
      mist: 26,
    },
  },
  Id = 6;
function m3() {
  const c = Ja(I.seed),
    a = I.bankDepth,
    i = Id,
    l = new dt(Yt, i + a + 3, !0);
  for (let r = 0; r < Yt; r++)
    for (let u = 0; u < a; u++) {
      const d = ae(r / 8, u / 4, 61, Yt / 8),
        h = 3.4 - u * 0.14 + (d - 0.5) * 2.2 + (J(r, u, 3) - 0.5) * 0.9;
      l.set(r, i + u, rl[Q(Math.floor(h + Le(r, u) * 0.6), 0, 5)]);
    }
  const o = (r, u, d, h) => {
    for (let g = -h - 1; g <= h + 1; g++)
      for (let y = -d - 1; y <= d + 1; y++) {
        const b = (y * y) / (d * d) + (g * g) / (h * h);
        if (!(b > 1.45))
          if (b > 1) l.set(r + y, u + g, rl[0]);
          else {
            const p = -y / d - (g / h) * 1.4;
            l.set(r + y, u + g, Jt[p > 0.9 ? 3 : p > 0 ? 2 : p > -0.9 ? 1 : 0]);
          }
      }
  };
  for (let r = 0; r < 150; r++)
    o(c.int(0, Yt), i + c.int(9, a - 7), c.int(1, 4), c.int(1, 2));
  for (let r = 0; r < Yt; r += c.int(7, 12))
    o(r, i + a - 3 + c.int(-1, 1), c.int(4, 7), c.int(2, 3));
  for (let r = 0; r < Yt; r++) {
    const u =
      4 + Math.floor(ae(r / 5, 0, 13) * 4 + (J(r, 1, 8) > 0.85 ? 2 : 0));
    for (let h = 0; h < u; h++) {
      const g = h === 0 ? 5 : h === 1 ? 4 : h < 3 ? 3 : h < u - 1 ? 2 : 1,
        y = J(r >> 1, h, 21);
      l.set(r, i + h, dl[Q(g + (y > 0.82 ? 1 : y < 0.18 ? -1 : 0), 0, 6)]);
    }
    l.set(r, i + u, rl[0]);
    const d = J(r, 0, 77);
    if (d > 0.55) {
      const h = d > 0.93 ? 3 : d > 0.8 ? 2 : 1;
      for (let g = 1; g <= h; g++) l.set(r, i - g, dl[g === h ? 5 : 4]);
    }
  }
  for (let r = 0; r < 90; r++) {
    let u = c.int(0, Yt),
      d = i + 6;
    const h = c.int(3, 9);
    for (let g = 0; g < h; g++)
      (l.set(u, d++, rl[5]), c.chance(0.4) && (u += c.chance(0.5) ? 1 : -1));
  }
  return l.toSurface();
}
const Pd = 5;
function g3(c, a, i = 0) {
  const l = c === "fern" ? 30 : 22,
    o =
      c === "reed"
        ? 30
        : c === "tall"
          ? 16
          : c === "fern"
            ? 15
            : c === "flower"
              ? 12
              : 9,
    r = z("#0c1c24"),
    u = (h) => ma(dl[h], r, i),
    d = ["#f4efe0", "#f2c84b", "#d9566b", "#8f7fd6"].map((h) => ma(z(h), r, i));
  return Array.from({ length: Pd }, (h, g) => {
    const y = Ja(a),
      b = new dt(l, o),
      p = (g - 2) * (o / 16),
      M = (w, T, D, B, A) => {
        let _ = w;
        for (let V = 0; V < T; V++) {
          const L = V / T;
          ((_ = Math.round(w + (D + p) * L * L)),
            b.set(_, o - 1 - V, V > T - 3 ? A : B));
        }
        return { x: _, y: o - T };
      };
    if (c === "fern") {
      for (let w = 0; w < 9; w++) {
        const T = (w / 8) * 2 - 1,
          D = y.range(8, 13);
        for (let B = 0; B < D; B++) {
          const A = B / D,
            _ = Math.round(l / 2 + T * B + p * A * A),
            V = Math.round(
              o - 1 - Math.sin(A * 2.3) * (o - 4) * (1 - Math.abs(T) * 0.45),
            );
          (b.set(_, V, u(A > 0.6 ? 4 : 3)),
            b.set(_, V + 1, u(2)),
            B % 2 && b.set(_, V + 2, u(1)));
        }
      }
      return b.toSurface();
    }
    const k = c === "reed" ? 9 : c === "tall" ? 11 : 9;
    for (let w = 0; w < k; w++) {
      const T = y.int(5, l - 6),
        D = Math.round(y.range(o * 0.4, o - (c === "flower" ? 4 : 1))),
        B = y.int(2, 3),
        A = M(T, D, y.range(-3, 3), u(B), u(B + 2));
      c === "reed" &&
        w % 3 === 0 &&
        b.rect(A.x, A.y + 2, 2, 5, ma(z("#8a5532"), r, i));
    }
    if (c === "flower") {
      const w = d[a % d.length];
      for (let T = 0; T < 4; T++) {
        const D = M(
          y.int(5, l - 6),
          y.int(5, o - 2),
          y.range(-2, 2),
          u(3),
          u(3),
        );
        (b.set(D.x, D.y - 1, w),
          b.set(D.x - 1, D.y, w),
          b.set(D.x + 1, D.y, w),
          b.set(D.x, D.y + 1, w),
          b.set(D.x, D.y, ma(z("#e99b2d"), r, i)));
      }
    }
    return b.toSurface();
  });
}
function zd(c, a, i = 0) {
  const l = Ja(c),
    o = Math.max(4, Math.round(a * 0.55)),
    r = new dt(a, o),
    u = z("#14202a"),
    d = l.range(0.35, 0.6);
  for (let h = 0; h < a; h++) {
    const g = h / (a - 1),
      y = Math.round(
        o -
          Math.pow(Math.sin(Math.PI * (0.08 + g * 0.84)), 0.6) *
            o *
            (g < d ? 1 : 0.8),
      );
    for (let b = y; b < o; b++) {
      let p = g < d ? 3 : 2;
      (b === y && (p += 1),
        b > o - 3 && (p -= 1),
        l.chance(0.1) && (p -= 1),
        r.set(h, b, ma(Jt[Math.max(0, p)], u, i)));
    }
    l.chance(0.55) && r.set(h, y, ma(dl[3], u, i));
  }
  return (r.outline(ma(Jt[0], u, i)), r.toSurface());
}
const Ba = (c) => Wd(c).toSurface();
function Hd(c, a, i) {
  const l = ms(c.width, c.height),
    o = Ua(l);
  return (
    o.drawImage(c, 0, 0),
    (o.globalCompositeOperation = "source-atop"),
    (o.globalAlpha = i),
    (o.fillStyle = a),
    o.fillRect(0, 0, l.width, l.height),
    l
  );
}
function p3() {
  const c = (a, i, l = 0) =>
    Array.from({ length: i }, (o, r) => g3(a, I.seed + r * 13 + a.length, l));
  return {
    clouds: [150, 110, 84, 190, 62, 128].map((a, i) => u3(400 + i * 7, a)),
    mountains: { far: Ru(Cu.far), mid: Ru(Cu.mid), near: Ru(Cu.near) },
    forests: { far: Ou(zu.far), mid: Ou(zu.mid), near: Ou(zu.near) },
    trees: [
      Ba({ shape: "oak", leaf: "oak", height: 118, seed: 1 }),
      Ba({ shape: "pine", leaf: "pine", height: 126, seed: 2 }),
      Ba({ shape: "oak", leaf: "olive", height: 92, seed: 3 }),
      Ba({ shape: "pine", leaf: "pine", height: 96, seed: 4 }),
      Ba({ shape: "oak", leaf: "autumn", height: 82, seed: 5 }),
      Ba({ shape: "cypress", leaf: "pine", height: 92, seed: 6 }),
    ],
    bushes: [
      Ba({
        shape: "bush",
        leaf: "oak",
        height: 18,
        seed: 11,
        haze: z("#7ea19c"),
        hazeAmount: 0.06,
      }),
      Ba({ shape: "bush", leaf: "olive", height: 14, seed: 12 }),
      Ba({ shape: "bush", leaf: "pine", height: 24, seed: 13 }),
    ],
    foregroundTrees: [
      Hd(
        Ba({ shape: "oak", leaf: "oak", height: 196, seed: 41 }),
        "#0b1a26",
        0.45,
      ),
      Hd(
        Ba({ shape: "pine", leaf: "pine", height: 214, seed: 42 }),
        "#0b1a26",
        0.42,
      ),
    ],
    fog: [Nd(910, 46), Nd(935, 34)],
    moon: h3(),
    fish: T4(),
    birds: N4(),
    knight: Qd(),
    castles: y4.map((a) => a()),
    ...Y4(),
    villagers: K4(),
    enemies: e3(),
    riftGlows: c3(),
    coins: Array.from({ length: 8 }, (a, i) => M4(i)),
    chests: [Td(!1), Td(!0)],
    goldGlow: Xe(14, "#ffb325", 0.66),
    target: k4(),
    crates: [Ad(!1), Ad(!0)],
    wave: Array.from({ length: 10 }, (a, i) => w4(i)),
    waveGlow: Xe(33, "#62d8ff", 0.85),
    terrain: m3(),
    grass: c("grass", 4),
    tall: c("tall", 3),
    flowers: c("flower", 4),
    ferns: c("fern", 2),
    reeds: c("reed", 3, 0.3),
    rocks: [8, 12, 17].map((a, i) => zd(70 + i, a)),
    waterRocks: [22, 36].map((a, i) => zd(90 + i, a, 0.3)),
  };
}
function Vo(c, a) {
  const i = 0.6 + 0.4 * Math.sin(a * 0.23 + c * 0.002);
  return (
    (Math.sin(a * 1.3 - c * 0.018) * 0.65 +
      Math.sin(a * 2.7 - c * 0.047) * 0.35) *
    i
  );
}
function b3(c, a, i, l, o, r) {
  if (r < 0.02) return;
  const u = Math.round((a * i) / 2200);
  for (let d = 0; d < u; d++) {
    const h = 0.6 + J(d, 1) * 0.6,
      g =
        se(
          J(d, 2) * (a + 40) +
            o * (4 + J(d, 3) * 7) -
            l * h +
            Math.sin(o * 0.7 + d) * 8,
          a + 40,
        ) - 20,
      y = i - J(d, 4) * 120 + Math.sin(o * (0.4 + J(d, 5)) + d * 2) * 9,
      b = Math.sin(o * 1.8 + d * 4.1);
    ((c.globalAlpha = (0.25 + Math.max(0, b) * 0.65) * r),
      (c.fillStyle = "#fff4bd"),
      c.fillRect(Math.round(g), Math.round(y), 1, 1),
      b > 0.93 &&
        ((c.globalAlpha = 0.3 * r),
        c.fillRect(Math.round(g) - 1, Math.round(y), 3, 1),
        c.fillRect(Math.round(g), Math.round(y) - 1, 1, 3)));
  }
  c.globalAlpha = 1;
}
function y3(c, a, i, l, o, r) {
  const u = Math.round(a / 34);
  for (let d = 0; d < u; d++) {
    const h = 11 + J(d, 7) * 9,
      g = se(o / h + J(d, 8), 1),
      y =
        se(
          J(d, 9) * (a + 100) + g * 90 - l + Math.sin(g * 22 + d) * 7,
          a + 100,
        ) - 50,
      b = i - 110 + J(d, 10) * 40 + g * (110 - J(d, 10) * 40),
      p = Math.sin(o * 5 + d) > 0;
    ((c.fillStyle = r[d % r.length]),
      c.fillRect(Math.round(y), Math.round(b), p ? 2 : 1, p ? 1 : 2));
  }
}
function v3(c, a, i, l, o, r) {
  const u = Math.round(r * 9);
  for (let d = 0; d < u; d++) {
    const h = 1180 + d * 105 + J(d, 12) * 60,
      g = Math.round(
        h -
          l +
          a / 2 +
          Math.sin(o * 0.5 + d) * 26 +
          Math.sin(o * 1.7 + d * 3) * 6,
      );
    if (g < -5 || g > a + 5) continue;
    const y = Math.round(
        i -
          14 -
          Math.abs(Math.sin(o * 0.9 + d * 2)) * 16 +
          Math.sin(o * 4 + d) * 2,
      ),
      b = Math.sin(o * 16 + d) > 0;
    ((c.fillStyle = d % 2 ? "#fff3c4" : "#f09a4a"),
      c.fillRect(g - (b ? 2 : 1), y - (b ? 0 : 1), b ? 2 : 1, 2),
      c.fillRect(g + 1, y - (b ? 0 : 1), b ? 2 : 1, 2),
      (c.fillStyle = "#3a2627"),
      c.fillRect(g, y, 1, 2));
  }
}
function t2(c, a, i, l, o, r) {
  for (let u = 0; u < 14; u++) {
    const d = se(l * 0.13 + u / 14, 1),
      h = a + d * d * 38 + Math.sin(d * 9 + u) * 2 + Vo(a, l) * d * 5,
      g = i - d * 42,
      y = Math.round(1 + d * 3.5);
    ((c.globalAlpha = (1 - d) * 0.55),
      (c.fillStyle = d < 0.4 ? o : r),
      c.fillRect(
        Math.round(h) - y,
        Math.round(g) - y + 1,
        y * 2 + 1,
        y * 2 - 1,
      ),
      c.fillRect(
        Math.round(h) - y + 1,
        Math.round(g) - y,
        y * 2 - 1,
        y * 2 + 1,
      ));
  }
  c.globalAlpha = 1;
}
function M3(c, a, i, l, o, r) {
  if (r < 0.02) return;
  const u = Math.round((a * i) / 620);
  for (let d = 0; d < u; d++) {
    const h = Math.round(
        se(J(d, 51) * (a + 20) + se(l + 12, 24) * 7, a + 20) - 10,
      ),
      g = J(d, 52),
      y = Math.round(g * g * i),
      b = J(d, 53),
      p = 0.62 + 0.38 * Math.sin(o * (0.7 + J(d, 54) * 2.4) + d * 5);
    ((c.globalAlpha = r * p * (1 - (y / i) * 0.7) * (0.45 + b * 0.55)),
      (c.fillStyle =
        d % 9 === 0 ? "#ffdcb4" : d % 5 === 0 ? "#a8c8ff" : "#f4f8ff"),
      c.fillRect(h, y, 1, 1),
      b > 0.95 &&
        ((c.globalAlpha *= 0.5),
        c.fillRect(h - 1, y, 3, 1),
        c.fillRect(h, y - 1, 1, 3)));
  }
  c.globalAlpha = 1;
}
function k3(c, a, i, l, o, r, u) {
  if (r < 0.01) return;
  const d = u.width >> 1;
  ((c.globalCompositeOperation = "lighter"), (c.fillStyle = "#fbffa2"));
  for (const h of [0.73, 1.05]) {
    const g = (a / 2 + 30) / h,
      y = Math.ceil((l + g) / 34);
    for (let b = Math.floor((l - g) / 34); b <= y; b++) {
      const p = 139 + b * 2 + (h > 1 ? 1 : 0),
        M = J(b, p) * Math.PI * 2,
        k = o * (0.27 + J(4, p) * 0.3),
        w = Math.round(
          (b * 34 + J(p, 4) * 30 - l) * h +
            a / 2 +
            (ae(k, 0, p) - 0.5) * 33 +
            Math.sin(M + k * 2.6) * 5,
        ),
        T = Math.min(
          i - 3,
          Math.round(
            i -
              10 -
              (h > 1 ? 46 : 94) * J(p, 5) ** 1.4 +
              (ae(k, 2, p) - 0.5) * 20 +
              Math.cos(M + k * 4) * 3,
          ),
        ),
        D = 0.53 + 0.37 * Math.sin(k * 2.7 + M) + 0.1 * Math.sin(k * 1.8 + p);
      ((c.globalAlpha = D * r * (h > 1 ? 0.9 : 0.62)),
        c.drawImage(u, w - d, T - d),
        c.fillRect(w, T, 1, 1));
    }
  }
  ((c.globalAlpha = 1), (c.globalCompositeOperation = "source-over"));
}
function Ku(c, a, i, l, o, r, u, d) {
  for (let h = 0; h < l; h++) {
    const g = h / l,
      y = Math.sin(h * 0.42 - r * 6.5 + u),
      b = Math.round(y * g * 3 + g * g * (2 - Vo(u * 100, r) * 2)),
      p = Math.max(2, Math.round(o * (1 - g * 0.45))),
      M = Math.cos(h * 0.42 - r * 6.5 + u),
      k = g > 0.74 ? Math.round((g - 0.74) * 3 * p) : 0;
    if (((c.fillStyle = d[M > 0.35 ? 3 : M < -0.35 ? 1 : 2]), k > 0)) {
      const w = Math.max(1, Math.round((p - k) / 2));
      (c.fillRect(a + h, i + b, 1, w), c.fillRect(a + h, i + b + p - w, 1, w));
    } else c.fillRect(a + h, i + b, 1, p);
    (k === 0 &&
      h > 1 &&
      ((c.fillStyle = d[4]),
      c.fillRect(a + h, i + b + Math.floor(p / 2), 1, 1)),
      (c.fillStyle = d[0]),
      c.fillRect(a + h, i + b + p, 1, 1));
  }
}
function jd(c, a, i, l, o, r, u) {
  const h = Math.sin(o * 1.1 + r) * 0.6 + Vo(r * 90, o) * 0.6;
  for (let g = 0; g < a.height; g += 5) {
    const y = Math.min(5, a.height - g),
      b = Math.max(0, 1 - g / (a.height * 0.75)),
      p = Math.sin(o * 2.4 + g * 0.23 + r) * 0.35,
      M = Math.round((h + p) * u * b);
    c.drawImage(a, 0, g, a.width, y, i + M, l + g, a.width, y);
  }
}
function w3() {
  const c = Ja(I.seed + 5),
    a = (l, o, r, u, d) => {
      const h = [];
      for (let g = l; g < o; g += c.range(r[0], r[1])) {
        const y = {
          x: g,
          variant: c.int(0, u - 1),
          flip: c.chance(0.5),
          phase: c.next() * 6.28,
          dy: c.int(0, 2),
        };
        (!d || d(g)) && h.push(y);
      }
      return h;
    },
    i = (l) => (o) => Math.abs(o - I.castleX) > l;
  return {
    // peaceful vegetation thins out where the forest takes over
    trees: a(I.minX - 300, I.width + 300, [26, 92], 6, (o) => i(I.castleClearance + 40)(o) && forestAt(o) < 0.4),
    bushes: a(I.minX - 300, I.width + 300, [20, 80], 3, (o) => i(120)(o) && forestAt(o) < 0.6),
    grass: a(I.minX, I.width, [5, 24], 4, (o) => forestAt(o) < 0.85),
    tall: a(I.minX, I.width, [40, 150], 3, i(155)),
    flowers: a(I.minX, I.width, [18, 90], 4, (o) => i(18)(o) && forestAt(o) < 0.3),
    ferns: a(I.minX, I.width, [90, 260], 2, i(170)),
    rocks: a(I.minX, I.width, [60, 190], 3, i(160)),
    reeds: a(I.minX - 200, I.width + 500, [30, 130], 3),
    waterRocks: a(I.minX - 200, I.width + 500, [150, 340], 2),
    foregroundTrees: [-840, -350, 345, 700, 1020, 1300].map((l, o) => ({
      x: I.castleX + l,
      variant: o % 2,
      flip: o % 3 === 0,
      phase: o * 1.7,
      dy: 0,
    })),
  };
}
const e2 = 1,
  Bd = ["#.....#", "##...##", ".##.##.", "..###..", "...#..."],
  S3 = ["#...#", ".#.#.", "..#..", ".#.#.", "#...#"];
function x3(c, a, i, l) {
  const o = a.age / e2;
  if (o >= 1) return;
  const r = o > 0.6 ? (1 - o) / 0.4 : 1,
    u = (d, h, g) => {
      for (const [y, b, p] of [
        [0, 1, "#1b1626"],
        [0, 0, g],
      ])
        ((c.fillStyle = p),
          d.forEach((M, k) => {
            for (let w = 0; w < M.length; w++)
              M[w] === "#" &&
                c.fillRect(i - (M.length >> 1) + w + y, h + k + b, 1, 1);
          }));
    };
  if (((c.globalAlpha = r), a.kind === "blocked")) u(S3, l - 12, "#e2806a");
  else {
    const d = l - 13 + Math.round(Math.sin(o * 14) * 1.5);
    (u(Bd, d, "#ffe9a0"), a.kind === "run" && u(Bd, d - 5, "#f2c84b"));
    const h = Math.round(9 - o * 5);
    ((c.fillStyle = "#ffe9a0"),
      c.fillRect(i - h, l, 3, 1),
      c.fillRect(i + h - 2, l, 3, 1),
      c.fillRect(i - h + 3, l + 1, h * 2 - 5, 1));
  }
  c.globalAlpha = 1;
}
const _d = [z("#d8d5d4"), z("#eef0ee")],
  T3 = [...Te, ht[2]];
function A3(c, a, i, l, o, r) {
  const u = l >> 1;
  ((c.fillStyle = "#65392a"),
    c.fillRect(a - u - 2, i - o, 2, o),
    c.fillRect(a + u, i - o, 2, o),
    (c.fillStyle = "#8b5635"));
  for (let h = i - 10; h > i - o; h -= 12) c.fillRect(a - u - 3, h, l + 6, 2);
  const d = Math.floor(r * 12);
  for (let h = 0; h < 8; h++) {
    const g = ((d + h * 3) % 10) / 10,
      y = a + Math.round((J(h, d - Math.floor(g * 10)) - 0.5) * l),
      b = i - 6 - Math.round(g * o * 0.85);
    ((c.globalAlpha = (1 - g) * 0.8),
      (c.fillStyle = h % 2 ? "#e8d6b0" : "#b07a45"),
      c.fillRect(y, b, h % 3 === 0 ? 2 : 1, 1));
  }
  c.globalAlpha = 1;
}
function Ud(c, a, i, l, o, r = 26) {
  const u = Q(l / Math.max(1, o), 0, 1),
    d = a - (r >> 1);
  ((c.fillStyle = "#16101d"),
    c.fillRect(d - 1, i - 1, r + 2, 5),
    (c.fillStyle = "#4a222a"),
    c.fillRect(d, i, r, 3),
    (c.fillStyle = u > 0.6 ? "#65b84f" : u > 0.3 ? "#f0b43c" : "#df4646"),
    c.fillRect(d, i, Math.round(r * u), 3));
}
function E3(c, a, i, l, o, r) {
  if (r > 0.68) return;
  c.fillStyle = "#1b1421";
  const u = r < 0.35 ? 6 : 3;
  for (let d = 0; d < u; d++) {
    const h = a - (l >> 2) + ((d * 11) % Math.max(6, l >> 1)),
      g = i - 6 - ((d * 13) % Math.max(8, o - 10));
    (c.fillRect(h, g, 1, 4),
      c.fillRect(h + 1, g + 3, 2, 1),
      r < 0.35 && c.fillRect(h - 1, g + 1, 1, 3));
  }
}
function R3(c, a, i, l, o, r, u, d, h) {
  const g = T3.map((p) => l.litColour(p, "castle")),
    y = l.litColour(_d[0], "clouds"),
    b = l.litColour(_d[1], "clouds");
  for (const p of fl) {
    const M = r + p.x;
    if (M < -90 || M > c.canvas.width + 90) continue;
    const k = i.atSite(p.id);
    if (!k) {
      const A = a.markers[p.recommended];
      (c.drawImage(l.lit(A, "castle"), M - (A.width >> 1), u - A.height + 2),
        h === p.id &&
          ((c.fillStyle = "#ffe88a"), c.fillRect(M - 10, u + 1, 20, 1)));
      continue;
    }
    if (k.ruined) {
      const A = a.ruins[Q(k.level - 1, 0, 2)];
      if (
        (c.drawImage(l.lit(A, "castle"), M - (A.width >> 1), u - A.height + 2),
        k.destroyAge < 1.2)
      ) {
        const _ = k.destroyAge / 1.2;
        ((c.globalAlpha = (1 - _) * 0.7), (c.fillStyle = "#c8b89c"));
        for (let V = 0; V < 10; V++) {
          const L = Math.round((J(V, k.x) - 0.5) * 44 * _),
            R = Math.round(_ * 26 + J(V, 7) * 14);
          c.fillRect(M + L, u - R, 3, 2);
        }
        c.globalAlpha = 1;
      }
      continue;
    }
    const w = a.buildings[k.kind][Q(k.level - 1, 0, 2)],
      T = k.hitFlash > 0 ? (Math.floor(k.hitFlash * 40) % 2 ? 1 : -1) : 0,
      D = M - (w.width >> 1) + T,
      B = u - w.height + 2;
    if (k.progress < 1) {
      const A = Math.max(8, Math.round(w.height * k.progress));
      (c.save(),
        c.beginPath(),
        c.rect(D - 2, u + 2 - A, w.width + 4, A + 2),
        c.clip(),
        c.drawImage(l.lit(w.surface, "castle"), D, B),
        c.restore(),
        A3(c, M, u + 1, w.width, Math.max(18, A + 8), k.dustPhase),
        Ud(c, M, u - A - 12, Math.round(k.progress * 100), 100, 24));
      continue;
    }
    (c.drawImage(l.lit(w.surface, "castle"), D, B),
      c.drawImage(w.emissive, D, B));
    for (const A of w.chimneys) t2(c, D + A.x, B + A.y, d, y, b);
    (w.flags.forEach((A, _) =>
      Ku(c, D + A.x, B + A.y, A.length, A.size, d, _ * 1.4 + k.x * 0.01, g),
    ),
      E3(c, M, u, w.width, w.height, k.hp / k.maxHp),
      w.torches.length > 0 && o.torchesOnly(c, w.torches, D, B, d, l.night),
      (k.hp < k.maxHp || h === k.siteId) &&
        Ud(c, M, B - 7, k.hp, k.maxHp, Math.min(34, w.width - 6)));
  }
}
const C3 = {
    A: [14, 17, 17, 31, 17, 17, 17],
    B: [30, 17, 17, 30, 17, 17, 30],
    C: [14, 17, 16, 16, 16, 17, 14],
    D: [30, 17, 17, 17, 17, 17, 30],
    E: [31, 16, 16, 30, 16, 16, 31],
    F: [31, 16, 16, 30, 16, 16, 16],
    G: [14, 17, 16, 23, 17, 17, 14],
    H: [17, 17, 17, 31, 17, 17, 17],
    I: [14, 4, 4, 4, 4, 4, 14],
    J: [7, 2, 2, 2, 2, 18, 12],
    K: [17, 18, 20, 24, 20, 18, 17],
    L: [16, 16, 16, 16, 16, 16, 31],
    M: [17, 27, 21, 21, 17, 17, 17],
    N: [17, 25, 25, 21, 19, 19, 17],
    O: [14, 17, 17, 17, 17, 17, 14],
    P: [30, 17, 17, 30, 16, 16, 16],
    Q: [14, 17, 17, 17, 21, 18, 13],
    R: [30, 17, 17, 30, 20, 18, 17],
    S: [15, 16, 16, 14, 1, 1, 30],
    T: [31, 4, 4, 4, 4, 4, 4],
    U: [17, 17, 17, 17, 17, 17, 14],
    V: [17, 17, 17, 17, 17, 10, 4],
    W: [17, 17, 17, 21, 21, 27, 17],
    X: [17, 17, 10, 4, 10, 17, 17],
    Y: [17, 17, 10, 4, 4, 4, 4],
    Z: [31, 1, 2, 4, 8, 16, 31],
    a: [0, 0, 14, 1, 15, 17, 15],
    b: [16, 16, 30, 17, 17, 17, 30],
    c: [0, 0, 15, 16, 16, 16, 15],
    d: [1, 1, 15, 17, 17, 17, 15],
    e: [0, 0, 14, 17, 31, 16, 15],
    f: [6, 8, 28, 8, 8, 8, 8],
    g: [0, 0, 15, 17, 17, 15, 1, 14],
    h: [16, 16, 30, 17, 17, 17, 17],
    i: [4, 0, 12, 4, 4, 4, 14],
    j: [2, 0, 6, 2, 2, 2, 18, 12],
    k: [16, 16, 18, 20, 24, 20, 18],
    l: [12, 4, 4, 4, 4, 4, 14],
    m: [0, 0, 26, 21, 21, 21, 21],
    n: [0, 0, 30, 17, 17, 17, 17],
    o: [0, 0, 14, 17, 17, 17, 14],
    p: [0, 0, 30, 17, 17, 30, 16, 16],
    q: [0, 0, 15, 17, 17, 15, 1, 1],
    r: [0, 0, 22, 25, 16, 16, 16],
    s: [0, 0, 15, 16, 14, 1, 30],
    t: [8, 8, 30, 8, 8, 8, 6],
    u: [0, 0, 17, 17, 17, 17, 15],
    v: [0, 0, 17, 17, 17, 10, 4],
    w: [0, 0, 17, 17, 21, 21, 10],
    x: [0, 0, 17, 10, 4, 10, 17],
    y: [0, 0, 17, 17, 17, 15, 1, 14],
    z: [0, 0, 31, 2, 4, 8, 31],
    0: [14, 17, 19, 21, 25, 17, 14],
    1: [4, 12, 4, 4, 4, 4, 14],
    2: [14, 17, 1, 2, 4, 8, 31],
    3: [30, 1, 1, 14, 1, 1, 30],
    4: [2, 6, 10, 18, 31, 2, 2],
    5: [31, 16, 16, 30, 1, 1, 30],
    6: [14, 16, 16, 30, 17, 17, 14],
    7: [31, 1, 2, 4, 8, 8, 8],
    8: [14, 17, 17, 14, 17, 17, 14],
    9: [14, 17, 17, 15, 1, 1, 14],
    ":": [0, 4, 4, 0, 4, 4],
    ".": [0, 0, 0, 0, 0, 4, 4],
    "+": [0, 4, 4, 31, 4, 4],
    "-": [0, 0, 0, 31],
    "!": [4, 4, 4, 4, 4, 0, 4],
    "?": [14, 17, 1, 2, 4, 0, 4],
    "/": [1, 1, 2, 4, 8, 16, 16],
    "%": [25, 25, 2, 4, 8, 19, 19],
    ",": [0, 0, 0, 0, 0, 4, 4, 8],
    "(": [2, 4, 8, 8, 8, 4, 2],
    ")": [8, 4, 2, 2, 2, 4, 8],
    "&": [12, 18, 18, 12, 21, 18, 13],
  },
  Xu = (c) => (".:, ".includes(c) ? 3 : "iltIf()".includes(c) ? 5 : 6);
function Zu(c) {
  let a = 0;
  for (const i of c) a += Xu(i);
  return a - 1;
}
function _a(c, a, i, l, o) {
  c.fillStyle = o;
  for (const r of a) {
    const u = C3[r],
      d = Xu(r) === 3 ? -2 : "ilI".includes(r) ? -1 : 0;
    if (u)
      for (let h = 0; h < u.length; h++)
        for (let g = 0; g < 5; g++)
          u[h] & (16 >> g) && c.fillRect(i + g + d, l + h, 1, 1);
    i += Xu(r);
  }
}
function D3(c, a, i, l, o, r, u, d) {
  for (const h of i.list) {
    const g = Ks[h.kind],
      y = Math.round(r + h.x);
    if (y < -g.w || y > c.canvas.width + g.w) continue;
    const b = qe[h.kind],
      p = a.enemies[h.kind];
    if (h.state === "emerge") {
      const R = Q(h.emergeAge / b.emergeSeconds, 0, 1),
        P = dmPose(h, b, p, d);
      ((P.T = p.march[0]), (P.set = "march"));
      const T = P.face >= 0 ? P.T.right : P.T.left,
        E = 0.55 + 0.45 * R * R * (3 - 2 * R);
      (c.save(),
        c.translate(y, u),
        c.scale(E, E),
        c.translate(-y, -u),
        (c.globalAlpha = Q(R * 1.5, 0.05, 1)),
        dmDraw(c, o.lit(T, "knight"), y - g.anchorX, u - g.h + 1, g.w, g.h, P),
        c.restore());
      const L = a.riftGlows.core,
        V = Math.round(b.height * 1.5);
      (c.save(),
        (c.globalCompositeOperation = "lighter"),
        (c.globalAlpha = (1 - R) * 0.7),
        c.drawImage(L, y - (V >> 1), u - Math.round(b.height * 0.5) - (V >> 1), V, V),
        (c.fillStyle = "#c04ae0"));
      for (let A = 0; A < 10; A++) {
        const _ = (R * 1.6 + A * 0.1) % 1;
        ((c.globalAlpha = (1 - R) * (1 - _)),
          c.fillRect(Math.round(y + Math.sin(A * 2.4 + R * 7) * b.width * 0.55), Math.round(u - _ * b.height), 2, 3));
      }
      c.restore();
      continue;
    }
    const P = dmPose(h, b, p, d),
      T = P.T,
      D = P.face >= 0 ? T.right : T.left,
      B = P.face >= 0 ? T.emissiveRight : T.emissiveLeft,
      A = y - g.anchorX;
    if (!h.dead) dmShadow(c, y, u, b.width, P);
    if (!h.dead && h.kind === "commander") {
      const R = a.riftGlows.core,
        E = 0.16 + 0.1 * Math.sin(d * 5.2 + h.animTime);
      ((c.globalCompositeOperation = "lighter"),
        (c.globalAlpha = h.state === "roar" ? E * 3 : E));
      const j = Math.round(R.width * (h.state === "roar" ? 2.4 : 1.5));
      (c.drawImage(R, y - (j >> 1), u - (j >> 1) + 2, j, j),
        (c.globalCompositeOperation = "source-over"),
        (c.globalAlpha = 1));
    }
    if (!h.dead && P.aura) {
      const R = a.riftGlows.core,
        E = 0.2 + 0.07 * Math.sin(d * 2.4 + h.animTime) + P.glow * 0.25,
        j = Math.round(R.width * 2.2);
      ((c.globalCompositeOperation = "lighter"),
        (c.globalAlpha = E),
        c.drawImage(R, y - (j >> 1), u - (j >> 1) - 26, j, j),
        (c.globalCompositeOperation = "source-over"),
        (c.globalAlpha = 1));
    }
    const _ = h.dead ? Q(1 - h.deathAge / 0.7, 0, 1) : 1,
      V = h.state === "roar" ? Math.round(Math.sin(d * 60) * 1.5) : 0,
      L = u - g.h + 1;
    if (
      ((c.globalAlpha = _),
      dmDraw(c, o.lit(D, "knight"), A + V, L, g.w, g.h, P),
      h.dead || dmDraw(c, B, A + V, L, g.w, g.h, P),
      (h.hitFlash > 0 || h.state === "roar") &&
        !h.dead &&
        ((c.globalCompositeOperation = "lighter"),
        (c.globalAlpha =
          h.state === "roar" ? 0.28 + 0.14 * Math.sin(d * 24) : 0.6),
        dmDraw(c, D, A + V, L, g.w, g.h, P),
        (c.globalCompositeOperation = "source-over")),
      (c.globalAlpha = 1),
      dmFx(c, h, y, u, P, d),
      !h.dead && h.hp < h.maxHp)
    ) {
      const R =
          h.kind === "commander"
            ? 36
            : h.kind === "brute"
              ? 30
              : h.kind === "raider"
                ? 24
                : h.kind === "stalker"
                  ? 20
                  : 18,
        E = y - (R >> 1),
        j = u - b.height - 6 - Math.round(P.hover);
      ((c.fillStyle = "#16101d"),
        c.fillRect(E - 1, j - 1, R + 2, 4),
        (c.fillStyle = "#521a28"),
        c.fillRect(E, j, R, 2),
        (c.fillStyle = h.kind === "commander" ? "#ffd85a" : "#ff5f4a"),
        c.fillRect(E, j, Math.round((R * h.hp) / h.maxHp), 2),
        h.kind === "commander" &&
          ((c.fillStyle = "#ffdf66"), c.fillRect(y - 1, j - 4, 3, 2)));
    }
  }
  for (const h of l.arrows) {
    const g = Math.round(r + h.x),
      y = Math.round(u - h.y);
    if (g < -20 || g > c.canvas.width + 20) continue;
    const b = Q(Math.round(-h.vy / 85), -2, 2);
    ((c.fillStyle = "#161a2c"),
      c.fillRect(g - 4, y - 1, 9, 3),
      (c.fillStyle = "#b07a45"),
      c.fillRect(g - 3, y, 6, 1),
      (c.fillStyle = "#eef4f8"),
      c.fillRect(g + h.facing * 3, y + b, 2, 1),
      (c.fillStyle = "#f2c84b"),
      c.fillRect(g - h.facing * 3, y - b, 2, 1));
  }
  for (const h of i.sparks) {
    const g = Math.round(r + h.x),
      y = Math.round(u - h.y);
    ((c.globalAlpha = Q(1 - h.age / h.life, 0, 1)),
      (c.fillStyle = h.colour),
      c.fillRect(g, y, 2, 2));
  }
  for (const h of i.smoke) {
    const g = Math.round(r + h.x),
      y = Math.round(u - h.y),
      b = Q(1 - h.age / h.life, 0, 1);
    ((c.globalAlpha = b * 0.42),
      (c.fillStyle = o.night > 0.4 ? "#241422" : "#4a3a44"));
    const p = h.size + Math.round(h.age * 2);
    c.fillRect(g - (p >> 1), y - (p >> 1), p, p - 1);
  }
  c.globalAlpha = 1;
  for (const h of i.popups) {
    const g = Math.round(r + h.x) - (Zu(h.text) >> 1),
      y = Math.round(u - h.y);
    ((c.globalAlpha = Q(1 - h.age / 0.85, 0, 1)),
      _a(c, h.text, g - 1, y, "#170f1d"),
      _a(c, h.text, g + 1, y, "#170f1d"),
      _a(c, h.text, g, y + 1, "#170f1d"),
      _a(c, h.text, g, y, h.colour));
  }
  c.globalAlpha = 1;
}
function j3(c, a, i, l, o) {
  let r = 0;
  for (const h of a.view()) h.open > 0.5 && (r = Math.max(r, h.intensity));
  if (r < 0.25) return;
  const u = 34,
    d = c.canvas.width;
  c.fillStyle = o > 0.4 ? "#4a3a44" : "#8a7a72";
  for (let h = 0; h < u; h++) {
    const g = l * (5 + J(h, 3) * 7) + Math.sin(l * 0.9 + h) * 22,
      y = Math.round((J(h, 5) * d * 1.7 + g) % d),
      b = Math.round((J(h, 7) * i + l * (11 + J(h, 9) * 9)) % i);
    ((c.globalAlpha = r * (0.14 + J(h, 11) * 0.16)),
      c.fillRect(y, b, 1, 1),
      J(h, 13) > 0.8 && c.fillRect(y + 1, b + 1, 1, 1));
  }
  c.globalAlpha = 1;
}
function B3(c, a, i, l, o, r) {
  for (const u of a.view()) {
    const d = u.intensity;
    if (d < 0.3 || u.open < 0.35) continue;
    const h = Math.round(i + u.x);
    if (h < -80 || h > c.canvas.width + 80) continue;
    const g = Math.round(
        38 * (1 + (u.growth ?? 0) * 0.7) *
          (0.5 + d * 0.5),
      ),
      y = Math.min(12, Math.max(4, o - 2));
    for (let b = 0; b < y; b++) {
      const p = l + 1 + b,
        M = Math.round(Math.sin(r * 2.4 + b * 1.4 + u.variant) * (1 + b * 0.5)),
        k = Math.max(
          6,
          Math.round(g * (1 - b / y) * (0.7 + 0.3 * Math.sin(r * 3.7 + b))),
        );
      ((c.globalAlpha = d * 0.3 * (1 - b / y)),
        (c.fillStyle =
          b % 3 === 0 ? "#e04a90" : b % 3 === 1 ? "#a02ac0" : "#5a1890"),
        c.fillRect(h - (k >> 1) + M, p, k, 1));
    }
  }
  c.globalAlpha = 1;
}
const qd = [z("#d8d5d4"), z("#eef0ee")],
  a2 = [...Te, ht[2]];
function _3(c, a) {
  const i = ms(320, 216),
    l = Ua(i),
    o = 160 - (c.width >> 1),
    r = 216 - c.height;
  l.drawImage(c.surface, o, r);
  const u = a2.map(
    (d) => `rgb(${d & 255},${(d >>> 8) & 255},${(d >>> 16) & 255})`,
  );
  for (const d of c.flags) Ku(l, d.x + o, d.y + r, d.length, d.size, 0.8, 0, u);
  ((a.width = 160), (a.height = 108), Ua(a).drawImage(i, 0, 0, 160, 108));
}
function Xd(c, a, i, l, o, r) {
  const u = l - (a.width >> 1),
    d = o - a.height + 1;
  (c.drawImage(i.lit(a.surface, "castle"), u, d),
    c.drawImage(a.emissive, u, d));
  const h = i.litColour(qd[0], "clouds"),
    g = i.litColour(qd[1], "clouds");
  for (const b of a.chimneys) t2(c, u + b.x, d + b.y, r, h, g);
  const y = a2.map((b) => i.litColour(b, "castle"));
  a.flags.forEach((b, p) =>
    Ku(c, u + b.x, d + b.y, b.length, b.size, r, p * 1.3, y),
  );
}
function U3(c, a, i, l, o, r, u, d) {
  const h = a[i.level - 1];
  if (Math.abs(r - c.canvas.width / 2) > c.canvas.width / 2 + h.width / 2 + 80)
    return;
  if (!i.building) {
    Xd(c, h, l, r, u, d);
    return;
  }
  const g = a[i.level - 2],
    y = Math.min(1, i.progress * 1.16),
    b = Math.round((h.height + 12) * y * y * (3 - 2 * y)),
    p = u + 1 - b;
  for (const k of [g, h])
    (c.save(),
      c.beginPath(),
      c.rect(0, p, c.canvas.width, k === g ? -320 : 320),
      c.clip(),
      Xd(c, k, l, r, u, d),
      o.castleLights(c, k, r - (k.width >> 1), u + 1 - k.height, d, l.night),
      c.restore());
  const M = Math.floor(i.progress * 32);
  for (let k = 0; k < 88; k++) {
    const w = (M + k) % 10,
      T = Math.round(r + (J(k, M - w) - 0.5) * h.width * (1.1 - 0.77 * y)),
      D = Math.min(u, p + Math.round(J(k, 9) * 28) - w * 3);
    ((c.globalAlpha = Q(
      Math.min(1 - w * 0.1, i.progress * 10, (1 - i.progress) * 6),
      0,
      1,
    )),
      (c.fillStyle = k % 3 ? "#ffd355" : "#fffbc0"),
      k % 8 === 0 && c.fillRect(T - 2, D, 5, 1),
      c.fillRect(T, D - 1, 1, k % 8 === 0 ? 5 : 2));
  }
  c.globalAlpha = 1;
}
function q3(c, a, i, l) {
  ((c.fillStyle = "#fffbc9"),
    c.fillRect(a - l, i, 2 * l + 1, 1),
    c.fillRect(a, i - l, 1, 2 * l + 1));
}
function X3(c, a, i, l, o, r, u) {
  for (const d of Uu) {
    const h = d.x + o;
    if (h < -24 || h > c.canvas.width + 24) continue;
    const g = i.has(d),
      y = J(d.x, 15);
    if (d.kind === "cache") {
      const k = l.lit(a.chests[g ? 1 : 0], "castle");
      if ((c.drawImage(k, h - 13, r - 21), g)) continue;
    } else if (g) continue;
    const b =
        d.kind === "cache"
          ? 18
          : 17 + Math.round(2 * Math.sin(u * 2.4 + d.x * 0.07)),
      p = r - b;
    if (
      ((c.globalAlpha =
        0.52 + 0.35 * l.night + 0.12 * Math.sin(u * 2.2 + y * 6)),
      (c.globalCompositeOperation = "lighter"),
      c.drawImage(a.goldGlow, h - 14, p - 14),
      (c.globalCompositeOperation = "source-over"),
      (c.globalAlpha = 1),
      d.kind === "coin")
    ) {
      const k = Math.floor((u * 9 + y * 6) % 14);
      c.drawImage(a.coins[k < 8 ? k : 0], h - 6, p - 6);
    }
    const M = Math.floor((u * 8 + y * 18) % 18);
    M <= 4 &&
      q3(c, h + (d.kind === "cache" ? 7 : 4), p - 5, 2 - Math.abs(M - 2));
  }
}
function G3(c, a, i, l) {
  for (const { item: o, age: r } of a.bursts) {
    const u = Math.floor((r / Fd) * 20) / 20,
      d = o.x + i,
      h = l - 40 - Math.round(16 * (1 - (1 - u) ** 3));
    c.globalAlpha = Math.min(1, (1 - u) * 3);
    for (let b = 0; b < 10; b++) {
      const p = (J(b, o.x) - 0.5) * u * 45,
        M = u * (J(b, 82) * 29 + 38) - u ** 2 * 55;
      ((c.fillStyle = b % 2 ? "#ffe78c" : "#ffa539"),
        c.fillRect(d + Math.round(p), l - 20 - Math.round(M), (b % 2) + 1, 2));
    }
    const g = `+${o.value}`,
      y = d - (Zu(g) >> 1);
    (_a(c, g, y - 1, h, "#512318"),
      _a(c, g, y + 1, h, "#512318"),
      _a(c, g, y, h - 1, "#512318"),
      _a(c, g, y, h + 1, "#512318"),
      _a(c, g, y, h, "#ffed84"));
  }
  c.globalAlpha = 1;
}
function L3(c, a, i, l, o, r) {
  for (const u of l.objects) {
    const d = o + u.x;
    if (d < -36 || d > c.canvas.width + 36 || u.rest > 0) continue;
    const h = i.lit(
        u.kind === "target" ? a.target : a.crates[u.damage ? 1 : 0],
        "castle",
      ),
      g = d - (h.width >> 1),
      y = r + 1 - h.height;
    if (u.recoil > 0) {
      const b =
        [2, 4, 4, 1, -2, -2, 0, 1, 0, 0][Math.floor((0.48 - u.recoil) * 20)] *
        u.direction;
      for (let p = 0; p < h.height; p += 2) {
        const M = Math.round((1 - p / h.height) * b);
        c.drawImage(h, 0, p, h.width, 2, g + M, y + p, h.width, 2);
      }
    } else c.drawImage(h, g, y);
  }
}
function Y3(c, a, i, l) {
  const o = Math.floor((0.48 - a.recoil) * 30) / 14,
    r = l - (a.kind === "target" ? 24 : 13);
  for (let u = 0; u < (a.rest ? 28 : 12); u++) {
    const d = J(u, a.x) - 0.5,
      h = Math.round((d * 52 + a.direction * 8) * o),
      g = Math.round(o * (40 * o - 13 - 35 * J(u, 13)));
    if (r + g > l || (o > 0.7 && u % 2)) continue;
    const y = a.rest && u % 2;
    ((c.fillStyle = y ? "#643124" : "#ffe783"),
      c.fillRect(i + h, r + g, y ? 4 : 1, y ? 3 : 2),
      (c.fillStyle = y ? "#d68d4a" : "#fff8ca"),
      c.fillRect(i + h, r + g, y ? 3 : 1, 1));
  }
  if (o < 0.42) {
    const u = Math.round(2 + Math.sin(o * 7) * 8);
    ((c.fillStyle = "#fff5bd"),
      c.fillRect(i - u, r - 1, u * 2 + 1, 2),
      c.fillRect(i, r - u, 1, u * 2 + 1),
      c.fillRect(i - 2, r - 2, 5, 5));
  }
}
function V3(c, a, i, l, o, r) {
  for (const M of i.objects) M.recoil > 0 && Y3(c, M, M.x + o, r);
  if (i.action !== "royal") return;
  const u = i.wave,
    d = i.direction,
    h = Math.floor(i.elapsed * 24),
    g = u < 0,
    y = l + d * (g ? 3 : Math.round(i.waveDistance)),
    b = r - (g ? 39 : 21),
    p = Q(g ? i.elapsed / 0.42 : 1 - (u - 0.95) * 2.6, 0, 1);
  if (
    ((c.globalCompositeOperation = "lighter"),
    (c.globalAlpha = 0.86 * p),
    c.drawImage(a.waveGlow, y - 33, b - 33),
    (c.globalCompositeOperation = "source-over"),
    (c.globalAlpha = p),
    u >= 0 && u < 1)
  ) {
    const M = a.wave[Math.min(9, Math.floor(u * 10))];
    (c.save(),
      c.translate(y, b),
      c.scale(d, 1),
      c.drawImage(M, -36, -23),
      c.restore());
  }
  for (let M = 0; M < 21; M++) {
    const k = ((h + M) % 11) / 11,
      w = g ? (1 - k) * 17 : k * (32 + 27 * J(M, 44)),
      T = g
        ? Math.cos(M * 1.7) * w
        : u < 1
          ? -w
          : Math.sin(M * 19) * (u - 1) * 44,
      D = g ? Math.sin(M * 1.7) * w : Math.cos(M * 11) * (17 + k * 3);
    ((c.fillStyle = M % 2 === 0 ? "#ffea88" : "#89edff"),
      c.fillRect(
        y + Math.round(T) * d,
        b + Math.round(D),
        g ? 1 : (M % 4) + 1,
        1,
      ));
  }
  if (u >= 1) {
    const M = Math.round(p * 14);
    ((c.fillStyle = "#fffcca"),
      c.fillRect(y - M, b - 1, 2 * M + 1, 2),
      c.fillRect(y - 1, b - M, 2, 2 * M + 1));
  }
  c.globalAlpha = 1;
}
function Q3(c) {
  return c.state === "carry"
    ? "carry"
    : c.state === "work" || c.state === "attack"
      ? "work"
      : c.state === "move" || c.state === "patrol" || c.state === "flee"
        ? "walk"
        : "idle";
}
const hsAmb = [
  { role: "merchant", v: 0, base: I.castleX + 118, amp: 30, sp: 0.12, ph: 0 },
  { role: "civilian", v: 0, base: I.castleX - 98, amp: 38, sp: 0.1, ph: 2 },
  { role: "civilian", v: 1, base: I.castleX + 52, amp: 52, sp: 0.085, ph: 4 },
  { role: "civilian", v: 2, base: I.castleX - 160, amp: 28, sp: 0.14, ph: 1 },
];
function K3(c, a, i, l, o, r, t = 0, nEn = 0) {
  const now = performance.now(),
    drawH = (set, anim, fr, face, x, gy, P, alpha) => {
      const b = a.villagers[set] || a.villagers[set.split("#")[0]],
        p = face >= 0 ? b[anim].right[fr] : b[anim].left[fr];
      c.globalAlpha = alpha;
      dmDraw(c, l.lit(p, "knight"), x - nn.anchorX, gy - nn.h, nn.w, nn.h, P);
      c.globalAlpha = 1;
    },
    flat = { sx: 1, sy: 1, dx: 0, dy: 0, shear: 0 };
  if (i.corpses)
    for (let k = i.corpses.length - 1; k >= 0; k--) {
      const u = i.corpses[k],
        age = (now - u.t0) / 1000;
      if (age > 1.15) {
        i.corpses.splice(k, 1);
        continue;
      }
      const d = Math.round(o + u.x);
      if (d < -32 || d > c.canvas.width + 32) continue;
      const e = Q(age / 0.45, 0, 1),
        s = e * e * (3 - 2 * e);
      drawH(
        u.role + "#" + hsVariant(u.role, u.id),
        "idle",
        0,
        u.facing,
        d,
        r + 1,
        { sx: 1 + 0.12 * s, sy: 1 - 0.55 * s, dx: u.hitDir * 5 * s, dy: 0, shear: u.hitDir * 9 * s },
        Q(1 - (age - 0.6) / 0.5, 0, 1),
      );
    }
  for (const u of i.list) {
    const d = Math.round(o + u.x);
    if (d < -32 || d > c.canvas.width + 32) continue;
    const h = Q3(u),
      flee = u.state === "flee",
      moving = h === "walk" || h === "carry";
    u._d === void 0 && ((u._d = 0), (u._lx = u.x));
    u._d += Math.abs(u.x - u._lx);
    u._lx = u.x;
    const y = moving
        ? Math.floor(u._d / (flee ? 14 : 11)) % 4
        : Math.floor(u.animTime * (h === "work" ? 7 : 3)) % 4,
      M = r - u.yOffset + 1,
      hurt = u.hurtTimer > 0 ? u.hurtTimer / 0.25 : 0,
      hd = u.hitDir || -u.facing,
      P = {
        sx: 1,
        sy: 1 - 0.05 * hurt,
        dx: hd * 2 * hurt,
        dy: flee && y % 2 ? -1 : 0,
        shear: (flee ? u.facing * 2.6 : moving ? u.facing * 0.8 : 0) + hd * 3 * hurt,
      };
    if (
      (u.yOffset === 0 &&
        ((c.fillStyle = "#101a28"),
        (c.globalAlpha = 0.32),
        c.fillRect(d - 5, r, 11, 2),
        (c.globalAlpha = 1)),
      drawH(
        u.role + "#" + hsVariant(u.role, u.id),
        h,
        y,
        u.facing,
        d,
        M,
        P,
        u.hurtTimer > 0 && Math.floor(u.hurtTimer * 24) % 2 === 0 ? 0.65 : 1,
      ),
      u.state === "work" && y === 2 && (u.role === "lumberjack" || u.role === "worker"))
    ) {
      const smith = u.role === "worker" && hsVariant("worker", u.id) === 1;
      for (let k = 0; k < (smith ? 5 : 3); k++) {
        const w = d + u.facing * (7 + k * 2),
          T = M - 12 - Math.round(J(k, Math.floor(u.animTime * 8)) * (smith ? 9 : 6));
        c.fillStyle = smith ? (k % 2 ? "#ffd85a" : "#ff8c26") : u.role === "lumberjack" ? "#c89048" : "#d8d4cc";
        c.fillRect(w, T, smith ? 1 : 2, 1);
      }
    }
    (u.alertTimer > 0 &&
      (u.state === "flee" || u.state === "attack") &&
      ((c.fillStyle = u.state === "flee" ? "#ff6b52" : "#ffe066"),
      c.fillRect(d, M - 31, 2, 4),
      c.fillRect(d, M - 26, 1, 1)),
      u.hp < u.maxHp &&
        ((c.fillStyle = "#16101d"),
        c.fillRect(d - 8, M - 29, 16, 4),
        (c.fillStyle = "#5ad460"),
        c.fillRect(d - 7, M - 28, Math.round((14 * u.hp) / u.maxHp), 2)));
  }
  // ambient townsfolk: merchants and civilians go about their day
  const fade = nEn ? 0 : Q((0.55 - l.night) / 0.15, 0, 1);
  if (fade > 0)
    for (const n of hsAmb) {
      const ang = t * n.sp + n.ph,
        s = Math.sin(ang) * 1.6,
        pos = n.base + n.amp * Q(s, -0.8, 0.8),
        d = Math.round(o + pos);
      if (d < -32 || d > c.canvas.width + 32) continue;
      const walking = Math.abs(s) < 0.8,
        face = walking ? Math.sign(Math.cos(ang)) || 1 : Math.sign(Math.sin(n.ph + 1)) || 1,
        fr = walking ? Math.floor(Math.abs(pos) / 3.6) % 4 : Math.floor(t * 2.5 + n.ph) % 4;
      ((c.fillStyle = "#101a28"),
        (c.globalAlpha = 0.3 * fade),
        c.fillRect(d - 5, r, 11, 2),
        (c.globalAlpha = 1),
        drawH(n.role + "#" + n.v, walking ? "walk" : "idle", fr, face, d, r + 1, { ...flat, shear: walking ? face * 0.6 : 0 }, fade));
    }
}
class Z3 {
  mirror = ms(1, 1);
  draw(a, i, l, o, r, u, d, h, g) {
    const y = o - r;
    if (y <= 0) return;
    const b = Math.min(r, Math.ceil(y * 1.55) + 2);
    ((this.mirror.width !== l || this.mirror.height !== b) &&
      ((this.mirror.width = l), (this.mirror.height = b)),
      Ua(this.mirror).drawImage(i, 0, r - b, l, b, 0, 0, l, b));
    const M = h.waterColour;
    ((a.fillStyle = M), a.fillRect(0, r, l, y));
    for (let D = 0; D < y; D++) {
      const B = Math.max(0, b - 1 - Math.floor(D * 1.55)),
        A = 0.4 + D * 0.035,
        _ = Math.round(
          Math.sin(d * 2.1 + D * 0.75) * A +
            Math.sin(d * 1.2 - D * 0.29) * A * 0.6,
        );
      a.drawImage(this.mirror, 0, B, l, 1, _, r + D, l, 1);
    }
    a.fillStyle = M;
    const k = 9;
    for (let D = 0; D < y; D += k)
      ((a.globalAlpha = Math.min(0.74, 0.3 + (D / k) * 0.075)),
        a.fillRect(0, r + D, l, k));
    const w = h.glintColour;
    ((a.globalAlpha = 0.65), (a.fillStyle = w), a.fillRect(0, r, l, 1));
    const T = Math.round((l * y) / 380);
    for (let D = 0; D < T; D++) {
      const B = Math.floor(J(D, 31) ** 1.2 * (y - 2)) + 2,
        A = 2 + J(D, 32) * 5,
        _ = 1 + (B / y) * 0.25,
        V = Math.round(se(J(D, 33) * (l + 60) + d * A - u * _, l + 60) - 30),
        L = Math.sin(d * (0.8 + J(D, 34) * 1.6) + D);
      L < 0 ||
        ((a.globalAlpha = L * 0.55),
        (a.fillStyle = D % 7 === 0 ? g.colour : w),
        a.fillRect(V, r + B, 2 + Math.floor(J(D, 35) * (3 + B * 0.1)), 1));
    }
    if (g.strength > 0.03) {
      a.fillStyle = g.colour;
      const D = Math.min(150, Math.round(y * 1.1));
      for (let B = 0; B < D; B++) {
        const A = 3 + Math.floor(J(B, 61) * (y - 3)),
          _ = 5 + A * 0.24,
          V = (J(B, 62) + J(B, 63) - 1) * _,
          L = Math.sin(d * (1.1 + J(B, 64) * 2) + B * 3.7);
        if (L < -0.25) continue;
        a.globalAlpha = (0.35 + L * 0.5) * g.strength;
        const R = 2 + Math.floor(J(B, 65) * (3 + A * 0.09));
        a.fillRect(
          Math.round(g.x + V + Math.sin(d * 0.9 + A) * 1.5 - R / 2),
          r + A,
          R,
          1,
        );
      }
    }
    a.globalAlpha = 1;
  }
}
const J3 = 74;
function Gu(c) {
  const a = 0.745 - 0.065 * Q((c - 375) / 150, 0, 1);
  return Math.round(c * a);
}
const $3 = ["#d28a38", "#a6bd55", "#759e43", "#ebb552"].map((c) => z(c));
class F3 {
  assets = p3();
  layout = w3();
  lighting = new z4();
  water = new Z3();
  skyTile = null;
  skyPattern = null;
  skyVersion = -1;
  grassBack = this.layout.grass.filter((a, i) => i % 4 !== 0);
  grassFront = this.layout.grass.filter((a, i) => i % 4 === 0);
  knightVisual = 0;
  castlePreview(a, i) {
    _3(this.assets.castles[i - 1], a);
  }
  castleSize(a) {
    return this.assets.castles[a - 1];
  }
  render(a, i) {
    const { t: l, light: o, knight: r, kingdom: u } = i,
      d = Ua(a),
      h = a.width,
      g = a.height,
      y = Gu(g),
      b = i.shake ?? 0,
      p = Math.round(i.camX + (b > 0.02 ? Math.sin(l * 61) * b * 2.4 : 0)),
      M = this.assets,
      k = this.layout,
      w = (ot, rt) => o.lit(ot, rt);
    (this.sky(d, h, g, y, o), M3(d, h, y - 30, i.hour, l, o.stars));
    const T = (p - I.castleX) * 0.012,
      D = Math.min(245, y - 36),
      B = (ot) => Math.round(h * (0.02 + 0.96 * ot) - T),
      A = (ot) =>
        Math.round(
          y - 16 - Math.pow(Math.max(0, Math.sin(Math.PI * ot)), 0.8) * D,
        ),
      _ = o.sunProgress,
      V = Q(Math.min(_, 1 - _) * 16, 0, 1),
      L = V > 0,
      R = B(Q(_, 0, 1)),
      E = A(Q(_, 0, 1)),
      j = o.moonProgress,
      F = j < 1,
      lt = B(j),
      nt = A(j);
    (this.lighting.emberGlow(d, R, Math.min(y - 40, E + 20), o.ember),
      F &&
        this.lighting.moon(d, M.moon, lt, nt, Q(Math.min(j, 1 - j) * 14, 0, 1)),
      L &&
        ((d.globalAlpha = V),
        this.lighting.sun(d, R, E, o.sunColour),
        (d.globalAlpha = 1)));
    for (let ot = y - 320, rt = 1; ot > -40; ot -= 135, rt++)
      this.clouds(d, o, h, p, l, ot, 0.01, 1.5 + rt * 0.6, rt * 2, 0.75);
    (this.clouds(d, o, h, p, l, y - 196, 0.02, 2.2, 0, 0.92),
      this.strip(
        d,
        w(M.mountains.far, "mountainFar"),
        h,
        p,
        He.mountainFar,
        y - 8,
        190,
      ),
      this.clouds(d, o, h, p, l, y - 118, 0.07, 4.5, 3, 0.72),
      O4(d, M.birds, h, y, p, l, o.daylight, i.birdScatter ?? 1),
      this.strip(
        d,
        w(M.mountains.mid, "mountainMid"),
        h,
        p,
        He.mountainMid,
        y - 4,
        610,
      ),
      this.mist(d, h, y - 58, 46, 0.2 * o.mistAlpha, o.mistColour),
      this.strip(
        d,
        w(M.mountains.near, "mountainNear"),
        h,
        p,
        He.mountainNear,
        y,
        87,
      ),
      drawRidge(d, p, y, l),
      this.lighting.emberGlow(d, R, Math.min(y - 40, E + 20), o.ember * 0.3),
      this.strip(d, w(M.forests.far, "forestFar"), h, p, He.forestFar, y, 0),
      this.mist(d, h, y - 30, 30, 0.16 * o.mistAlpha, o.mistColour),
      this.fogBank(d, o, 0, h, p, l, He.forestFar, y + 4, 3.2, 0.9),
      this.strip(
        d,
        w(M.forests.mid, "forestMid"),
        h,
        p,
        He.forestMid,
        y + 1,
        300,
      ),
      this.clearing(d, h, y, p, o.mistColour),
      this.strip(
        d,
        w(M.forests.near, "forestNear"),
        h,
        p,
        He.forestNear,
        y + 6,
        520,
        p,
      ),
      this.fogBank(d, o, 1, h, p, l, He.forestNear, y + 4, 5, 0.75),
      drawForestBack(d, o, p, y));
    for (const ot of k.trees) {
      const rt = M.trees[ot.variant],
        Tt = this.screenX(ot.x, p, He.brush, h);
      Tt + rt.width < -10 ||
        Tt - rt.width > h + 10 ||
        jd(
          d,
          w(rt, "trees"),
          Tt - (rt.width >> 1),
          y - rt.height + 2 + ot.dy,
          l,
          ot.phase,
          2.2,
        );
    }
    this.props(d, o, "trees", k.bushes, M.bushes, p, He.brush, h, y + 3);
    const P = this.castleSize(u.level),
      ut = Math.round(h / 2) - p,
      xt = ut + I.castleX,
      G = xt - (P.width >> 1),
      at = y - P.height + 1;
    (U3(d, M.castles, u, o, this.lighting, xt, y, l),
      this.strip(
        d,
        w(M.terrain, "terrain"),
        h,
        p,
        1,
        y - Id + M.terrain.height,
        0,
      ));
    const gt = F ? Q(Math.sin(Math.PI * j) * 3, 0, 1) : 0,
      Et = (1 - _ * 2) * V + (1 - j * 2) * gt,
      Ut = Math.pow(Math.abs(Et), 2.5),
      O = 0.6 + 0.4 * V,
      Z = (ot, rt, Tt) => {
        const we = Ut * Tt * 0.75;
        this.lighting.shadow(
          d,
          ot + Math.sign(Et) * we * 0.5 + Et * 12,
          y,
          rt + we,
          O,
        );
      };
    Z(xt, P.width - 6, P.height - 20);
    for (const ot of k.trees) {
      const rt = this.screenX(ot.x, p, He.brush, h);
      rt > -130 && rt < h + 130 && Z(rt, M.trees[ot.variant].width * 0.7, 80);
    }
    const wdc = {
      ut, y, t: l, w: h, h: g, bank: I.bankDepth, castleX: I.castleX,
      rifts: fa.map((q) => q.x), kx: r.x, daylight: o.daylight, night: o.night,
      enemies: i.enemies ? i.enemies.list.some((e) => !e.dead) : !1, rain: wdRain(l),
    };
    (wdTrack(r.x, r.controller.facing, r.controller.running, l), wdGround(d, o, wdc));
    drawForestFloor(d, o, ut, y, l, I.bankDepth);
    if (i.rifts) {
      const ot = i.rifts.skyDarken;
      (ot > 0.02 &&
        ((d.globalAlpha = ot * 0.22),
        (d.fillStyle = "#140520"),
        d.fillRect(0, 0, h, y),
        (d.globalAlpha = 1)),
        drawPortals(d, o, i.rifts, ut, y, l));
    }
    (this.props(d, o, "terrain", k.rocks, M.rocks, p, 1, h, y + 2),
      this.plants(d, o, "terrain", k.ferns, M.ferns, p, 1, h, y + 2, l),
      this.plants(d, o, "terrain", k.tall, M.tall, p, 1, h, y + 2, l),
      this.plants(d, o, "terrain", this.grassBack, M.grass, p, 1, h, y + 2, l),
      this.plants(d, o, "terrain", k.flowers, M.flowers, p, 1, h, y + 2, l),
      wdSurface(d, o, wdc),
      !u.building &&
        G < h + 80 &&
        G + P.width > -80 &&
        this.lighting.castleLights(d, P, G, at, l, o.night),
      i.buildings &&
        R3(
          d,
          M,
          i.buildings,
          o,
          this.lighting,
          ut,
          y,
          l,
          i.selectedSiteId ?? null,
        ),
      X3(d, M, u.treasures, o, ut, y, l),
      L3(d, M, o, r.combat, ut, y),
      i.villagers && K3(d, M, i.villagers, o, ut, y, l, i.enemies ? i.enemies.list.filter((e) => !e.dead).length : 0),
      r.stats.visualVersion !== this.knightVisual &&
        ((this.knightVisual = r.stats.visualVersion),
        (M.knight = Qd({
          sword: r.stats.sword,
          shield: r.stats.shield,
          armor: r.stats.armor,
        }))),
      i.marker && x3(d, i.marker, this.screenX(i.marker.x, p, 1, h), y));
    const st = this.screenX(r.x, p, 1, h);
    (st > -40 &&
      st < h + 40 &&
      (this.lighting.contactShadow(d, st, y + 1, Et, Ut, O),
      r.draw(d, M.knight, st, y + 1, o)),
      i.enemies && i.defense && D3(d, M, i.enemies, i.defense, o, ut, y, l),
      this.plants(d, o, "terrain", this.grassFront, M.grass, p, 1, h, y + 3, l),
      V3(d, M, r.combat, st, ut, y),
      i.rifts && drawPortalFronts(d, i.rifts, ut, y, l),
      v3(d, h, y, p, l, o.daylight),
      k3(
        d,
        h,
        y,
        p,
        l,
        Q((o.night - 0.45) * 1.8, 0, 1),
        this.lighting.firefly,
      ));
    const ct = y + I.bankDepth;
    (this.water.draw(d, a, h, g, ct, p, l, o, {
      x: gt > 0 ? lt : R,
      strength: gt * 0.95 + V * (0.25 + o.ember * 0.6),
      colour: gt > 0 ? "#e4efff" : o.sunColour,
    }),
      R4(d, M.fish, o, ut, ct, g - ct, l),
      i.rifts && B3(d, i.rifts, ut, ct, g - ct, l),
      this.props(
        d,
        o,
        "foreground",
        k.waterRocks,
        M.waterRocks,
        p,
        He.foreground,
        h,
        g - 4,
      ),
      this.plants(
        d,
        o,
        "foreground",
        k.reeds,
        M.reeds,
        p,
        He.foreground,
        h,
        g + 2,
        l,
      ));
    drawForestFront(d, o, p, y, st, l);
    for (const ot of k.foregroundTrees) {
      const rt = M.foregroundTrees[ot.variant],
        Tt = this.screenX(ot.x, p, He.foreground, h);
      Tt + rt.width < 0 ||
        Tt - rt.width > h ||
        ((d.globalAlpha = Q(
          (Math.abs(Tt - st) - rt.width * 0.2) / (rt.width * 0.45),
          0.3,
          1,
        )),
        jd(
          d,
          w(rt, "foreground"),
          Tt - (rt.width >> 1),
          g - rt.height + J3,
          l,
          ot.phase,
          3,
        ),
        (d.globalAlpha = 1));
    }
    if (
      (y3(
        d,
        h,
        y,
        p,
        l,
        $3.map((ot) => o.litColour(ot, "trees")),
      ),
      b3(d, h, y, p, l, o.daylight),
      i.rifts && j3(d, i.rifts, y, l, o.night),
      L)
    ) {
      const ot = Q(Math.min(_, 1 - _) * 10, 0, 1) * (0.9 + o.ember * 0.7);
      this.lighting.rays(
        d,
        R,
        E,
        y + 4,
        l,
        o.sunColour,
        ot,
        Q(Et * 2.2, -1, 1),
      );
    }
    (drawWildsAtmosphere(d, p, y, l), wdWeather(d, o, wdc), this.lighting.grade(d, h, g), G3(d, u.treasures, ut, y));
  }
  sky(a, i, l, o, r) {
    ((!this.skyTile ||
      this.skyTile.height !== l ||
      this.skyVersion !== r.skyVersion) &&
      ((this.skyTile = r3(4, l, o - 40, r.skyStops())),
      (this.skyPattern = a.createPattern(this.skyTile, "repeat")),
      (this.skyVersion = r.skyVersion)),
      (a.fillStyle = this.skyPattern),
      a.fillRect(0, 0, i, l));
  }
  fogBank(a, i, l, o, r, u, d, h, g, y) {
    if (i.fog < 0.02) return;
    const b = i.lit(this.assets.fog[l], "fog");
    a.globalAlpha = Math.min(1, i.fog * y);
    const p = se(Math.round(r * d - u * g), ln);
    for (let M = -p; M < o; M += ln) a.drawImage(b, M, h - b.height);
    a.globalAlpha = 1;
  }
  screenX(a, i, l, o) {
    return Math.round((a - i) * l + o / 2);
  }
  strip(a, i, l, o, r, u, d, h) {
    const g = se(Math.round(o * r - l / 2 + d), Yt);
    if (h === void 0) {
      for (let p = -g; p < l; p += Yt) a.drawImage(i, p, u - i.height);
      return;
    }
    const y = this.screenX(I.castleX, h, He.forestNear, l),
      b = 16;
    for (let p = -se(g, b); p < l; p += b) {
      const M = Math.abs(p + b / 2 - y),
        k = Math.round(Q((210 - M) / 80, 0, 1) * 58),
        w = se(p + g, Yt);
      a.drawImage(i, w, 0, b, i.height, p, u - i.height + k, b, i.height);
    }
  }
  clearing(a, i, l, o, r) {
    const u = this.screenX(I.castleX, o, He.forestMid, i);
    ((a.fillStyle = r), (a.globalAlpha = 0.055));
    for (let d = 0; d < 5; d++) {
      const h = 200 - d * 24;
      a.fillRect(u - h, l - 24 - d * 7, h * 2, 24 + d * 7);
    }
    a.globalAlpha = 1;
  }
  mist(a, i, l, o, r, u) {
    a.fillStyle = u;
    const d = 5;
    for (let h = 0; h < d; h++)
      ((a.globalAlpha = (r * (h + 1)) / d),
        a.fillRect(0, l + Math.round((h * o) / d), i, Math.ceil(o / d)));
    a.globalAlpha = 1;
  }
  clouds(a, i, l, o, r, u, d, h, g, y) {
    const b = this.assets.clouds,
      p = Math.max(960, l + 240),
      M = Math.ceil(p / 175);
    a.globalAlpha = y;
    for (let k = 0; k < M; k++) {
      const w = b[(k + g) % b.length],
        T = se((k * p) / M + g * 61 + r * h - o * d, p) - 200,
        D = [0, 26, -14, 14, -4, 34][(k + g) % 6];
      a.drawImage(
        i.lit(w, "clouds"),
        Math.round(T),
        Math.round(u + D - w.height / 2),
      );
    }
    a.globalAlpha = 1;
  }
  props(a, i, l, o, r, u, d, h, g) {
    for (const y of o) {
      const b = r[y.variant % r.length],
        p = this.screenX(y.x, u, d, h) - (b.width >> 1);
      p > h || p + b.width < 0 || a.drawImage(i.lit(b, l), p, g - b.height);
    }
  }
  plants(a, i, l, o, r, u, d, h, g, y) {
    for (const b of o) {
      const p = r[b.variant % r.length],
        M = this.screenX(b.x, u, d, h) - (p[0].width >> 1);
      if (M > h || M + p[0].width < 0) continue;
      const k = Q(Math.round(Vo(b.x, y) * 2.4 + 2), 0, Pd - 1);
      a.drawImage(i.lit(p[k], l), M, g - p[k].height);
    }
  }
}
const Me = {
    cycleSeconds: 900,
    startHour: 8.6,
    speeds: [1, 2, 4],
    previewSeconds: 2.6,
    sunrise: 5.7,
    sunset: 18.8,
    moonrise: 18.9,
    moonset: 5.5,
  },
  Go = [
    { id: "dawn", label: "Dawn", from: 4.5, preview: 5.2 },
    { id: "sunrise", label: "Sunrise", from: 6, preview: 6.9 },
    { id: "morning", label: "Morning", from: 8, preview: 9.6 },
    { id: "afternoon", label: "Afternoon", from: 12.5, preview: 16 },
    { id: "sunset", label: "Sunset", from: 17, preview: 18.1 },
    { id: "night", label: "Night", from: 19.5, preview: 23 },
  ];
function W3(c) {
  let a = "night";
  for (const i of Go) c >= i.from && (a = i.id);
  return a;
}
class I3 {
  hour = Me.startHour;
  paused = !1;
  speed = 1;
  glide = null;
  get stage() {
    return W3(this.hour);
  }
  get gliding() {
    return this.glide !== null;
  }
  update(a) {
    if (this.glide) {
      const i = this.glide;
      i.t = Math.min(1, i.t + a / Me.previewSeconds);
      const l = i.t * i.t * (3 - 2 * i.t);
      ((this.hour = se(i.from + i.span * l, 24)),
        i.t >= 1 && (this.glide = null));
      return;
    }
    this.paused ||
      (this.hour = se(this.hour + (a * this.speed * 24) / Me.cycleSeconds, 24));
  }
  glideTo(a) {
    this.glide = { from: this.hour, span: se(a - this.hour, 24), t: 0 };
  }
  get sunProgress() {
    return (this.hour - Me.sunrise) / (Me.sunset - Me.sunrise);
  }
  get moonProgress() {
    return se(this.hour - Me.moonrise, 24) / se(Me.moonset - Me.moonrise, 24);
  }
}
const _e = {
    worker: {
      role: "worker",
      label: "Worker",
      desc: "Builds, repairs, quarries",
      cost: { coins: 10, food: 4 },
      speed: 44,
      maxHp: 45,
      combat: !1,
    },
    lumberjack: {
      role: "lumberjack",
      label: "Lumberjack",
      desc: "Chops trees for wood",
      cost: { coins: 12, food: 5 },
      speed: 44,
      maxHp: 50,
      combat: !1,
    },
    farmer: {
      role: "farmer",
      label: "Farmer",
      desc: "Grows food & dawn tax",
      cost: { coins: 12, food: 5 },
      speed: 42,
      maxHp: 45,
      combat: !1,
    },
    archer: {
      role: "archer",
      label: "Archer",
      desc: "Shoots foes from towers",
      cost: { coins: 18, food: 6, wood: 4 },
      speed: 48,
      maxHp: 55,
      combat: !0,
    },
    guard: {
      role: "guard",
      label: "Guard",
      desc: "Patrols & blocks walls",
      cost: { coins: 20, food: 6, wood: 4 },
      speed: 46,
      maxHp: 95,
      combat: !0,
    },
  },
  P3 = ["worker", "lumberjack", "farmer", "archer", "guard"];
class t5 {
  list = [];
  nextId = 1;
  onSound = () => {};
  onArrow = () => {};
  onDeposit = () => {};
  onGuardStrike = () => {};
  constructor() {
    this.seedPioneers();
  }
  seedPioneers() {
    ((this.list.length = 0),
      (this.nextId = 1),
      this.spawn("worker", I.castleX - 38),
      this.spawn("worker", I.castleX + 44));
  }
  maxPopulation(a, i) {
    return Math.min(
      jt.maxPopHardCap,
      jt.basePop + (a - 1) * jt.popPerCastleLevel + i * jt.popPerFarmLevel,
    );
  }
  count(a) {
    return a ? this.list.filter((i) => i.role === a).length : this.list.length;
  }
  assignedCount(a) {
    return this.list.filter((i) => i.siteId === a).length;
  }
  recruit(a, i, l, o) {
    if (this.list.length >= i || !l(_e[a].cost)) return null;
    const r = this.spawn(a, I.castleX + (this.list.length % 2 ? 18 : -18));
    return (this.assignBestSite(r, o), r);
  }
  reassignWorker(a, i, l) {
    const o =
      this.list.find((u) => u.role === "worker" && !u.siteId) ??
      this.list.find((u) => u.role === "worker");
    if (!o) return !1;
    const r = {
      coins: Math.max(0, (_e[a].cost.coins ?? 0) - 6),
      wood: _e[a].cost.wood,
    };
    return i(r)
      ? ((o.role = a),
        (o.maxHp = _e[a].maxHp),
        (o.hp = o.maxHp),
        (o.carry = null),
        (o.siteId = null),
        this.assignBestSite(o, l),
        !0)
      : !1;
  }
  spawn(a, i, l = null, o) {
    const r = o ?? this.nextId++;
    this.nextId = Math.max(this.nextId, r + 1);
    const u = _e[a],
      d = {
        id: r,
        role: a,
        x: Q(i, I.minX + 60, I.width - 60),
        yOffset: 0,
        facing: r % 2 ? 1 : -1,
        state: "idle",
        siteId: l,
        hp: u.maxHp,
        maxHp: u.maxHp,
        carry: null,
        workTimer: 0,
        attackCooldown: 0,
        animTime: r * 0.7,
        hurtTimer: 0,
        alertTimer: 0,
        slotOffset: ((r * 11) % 21) - 10,
        patrolDir: r % 2 ? 1 : -1,
      };
    return (this.list.push(d), d);
  }
  assignBestSite(a, i) {
    if (a.siteId) {
      const o = i.atSite(a.siteId);
      if (o && !o.ruined && o.progress >= 1 && ke[o.kind].role === a.role)
        return;
      a.siteId = null;
    }
    const l = i.operational().filter((o) => {
      if (ke[o.kind].role !== a.role) return !1;
      const r = ke[o.kind].levels[o.level - 1].slots;
      return this.assignedCount(o.siteId) < r;
    });
    l.length !== 0 &&
      (l.sort((o, r) => Math.abs(o.x - a.x) - Math.abs(r.x - a.x)),
      (a.siteId = l[0].siteId));
  }
  damageVillager(a, i) {
    if (
      ((a.hp = Math.max(0, a.hp - i)),
      (a.hurtTimer = 0.25),
      (a.alertTimer = 2),
      a.hp <= 0)
    ) {
      ((this.corpses ??= []).push({ x: a.x, facing: a.facing, role: a.role, id: a.id, hitDir: a.hitDir || -a.facing, t0: performance.now() }),
        this.corpses.length > 12 && this.corpses.shift());
      const l = this.list.indexOf(a);
      return (l >= 0 && this.list.splice(l, 1), !0);
    }
    return !1;
  }
  moveToward(a, i, l, o = 1) {
    const r = i - a.x;
    return Math.abs(r) <= 2.5
      ? ((a.x = i), !0)
      : ((a.facing = r > 0 ? 1 : -1),
        (a.x = Q(a.x + a.facing * _e[a.role].speed * o * l, I.minX + 56, I.width - 56)),
        !1);
  }
  update(a, i, l, o, r, u) {
    const h = i >= 17.4 || i < 4.8 || l,
      g = o.constructing(),
      y = o.damaged().filter((b) => !b.ruined);
    for (const b of this.list) {
      ((b.animTime += a),
        (b.hurtTimer = Math.max(0, b.hurtTimer - a)),
        (b.alertTimer = Math.max(0, b.alertTimer - a)),
        (b.attackCooldown = Math.max(0, b.attackCooldown - a)),
        (b.yOffset = 0),
        this.assignBestSite(b, o));
      const p = this.findNearestEnemy(b.x, u, 130);
      if (!_e[b.role].combat && (p || h)) {
        p && (b.alertTimer = 1.6);
        const M = I.castleX + Q(b.slotOffset * 3.4, -44, 44),
          k = p ? 1.45 : 1.15;
        if (this.moveToward(b, M, a, k)) {
          if (b.carry) {
            const w = r.deposit(b.carry.kind, b.carry.amount);
            (w > 0 && this.onDeposit(b.x, b.carry.kind, w), (b.carry = null));
          }
          ((b.state = p ? "flee" : "shelter"),
            (b.hp = Math.min(b.maxHp, b.hp + a * 4)));
        } else b.state = p ? "flee" : "move";
        continue;
      }
      if (b.role === "archer") {
        this.updateArcher(b, a, h, o, u);
        continue;
      }
      if (b.role === "guard") {
        this.updateGuard(b, a, h, o, u);
        continue;
      }
      if (b.carry) {
        const M = o.depositX(b.x, I.castleX) + b.slotOffset * 0.5;
        if (((b.state = "carry"), this.moveToward(b, M, a))) {
          const k = r.deposit(b.carry.kind, b.carry.amount);
          (k > 0 && this.onDeposit(M, b.carry.kind, k),
            (b.carry = null),
            (b.state = "idle"));
        }
        continue;
      }
      b.role === "worker"
        ? this.updateWorker(b, a, g, y, o)
        : b.role === "lumberjack"
          ? this.updateLumberjack(b, a, o)
          : b.role === "farmer" && this.updateFarmer(b, a, o);
    }
  }
  updateWorker(a, i, l, o, r) {
    if (l.length > 0) {
      const h = l.reduce((y, b) =>
          Math.abs(b.x - a.x) < Math.abs(y.x - a.x) ? b : y,
        ),
        g = h.x + (a.slotOffset >= 0 ? 14 : -14);
      this.moveToward(a, g, i, 1.1)
        ? ((a.facing = h.x >= a.x ? 1 : -1),
          (a.state = "work"),
          r.workOn(h, i),
          (a.workTimer += i),
          a.workTimer >= 0.72 && ((a.workTimer = 0), this.onSound("build")))
        : (a.state = "move");
      return;
    }
    if (o.length > 0) {
      const h = o.reduce((y, b) =>
          Math.abs(b.x - a.x) < Math.abs(y.x - a.x) ? b : y,
        ),
        g = h.x + (a.slotOffset >= 0 ? 12 : -12);
      this.moveToward(a, g, i)
        ? ((a.facing = h.x >= a.x ? 1 : -1),
          (a.state = "work"),
          r.workOn(h, i),
          (a.workTimer += i),
          a.workTimer >= 0.78 && ((a.workTimer = 0), this.onSound("build")))
        : (a.state = "move");
      return;
    }
    const u = a.siteId ? r.atSite(a.siteId) : void 0;
    if (u && u.kind === "quarry" && u.progress >= 1 && !u.ruined) {
      const h = u.x + (a.slotOffset >= 0 ? 10 : -10);
      this.moveToward(a, h, i)
        ? ((a.facing = u.x >= a.x ? 1 : -1),
          (a.state = "work"),
          (a.workTimer += i),
          Math.floor((a.workTimer - i) / 0.85) !==
            Math.floor(a.workTimer / 0.85) && this.onSound("mine"),
          a.workTimer >= 4.2 &&
            ((a.workTimer = 0),
            (a.carry = {
              kind: "stone",
              amount: jt.yields.quarry[u.level - 1],
            }),
            (a.state = "carry")))
        : (a.state = "move");
      return;
    }
    const d =
      I.castleX + a.slotOffset * 4.5 + Math.sin(a.animTime * 0.25 + a.id) * 28;
    Math.abs(d - a.x) > 8
      ? (this.moveToward(a, d, i, 0.55), (a.state = "move"))
      : (a.state = "idle");
  }
  updateLumberjack(a, i, l) {
    const o = a.siteId ? l.atSite(a.siteId) : l.operational("lumber")[0],
      r = o
        ? o.x + (o.side === "east" ? 34 : -34) + a.slotOffset * 0.5
        : I.castleX + 260 + a.slotOffset,
      u = o ? jt.yields.lumber[o.level - 1] : 3;
    this.moveToward(a, r, i)
      ? ((a.facing = r >= (o?.x ?? I.castleX) ? 1 : -1),
        (a.state = "work"),
        (a.workTimer += i),
        Math.floor((a.workTimer - i) / 0.78) !==
          Math.floor(a.workTimer / 0.78) && this.onSound("chop"),
        a.workTimer >= 3.8 &&
          ((a.workTimer = 0),
          (a.carry = { kind: "wood", amount: u }),
          (a.state = "carry")))
      : (a.state = "move");
  }
  updateFarmer(a, i, l) {
    const o = a.siteId ? l.atSite(a.siteId) : l.operational("farm")[0];
    if (!o) {
      const u = I.castleX - 58 + a.slotOffset * 2;
      this.moveToward(a, u, i, 0.6) ? (a.state = "idle") : (a.state = "move");
      return;
    }
    const r = o.x + Math.sin(a.animTime * 0.6 + a.id) * 18;
    if (Math.abs(r - a.x) > 22) {
      (this.moveToward(a, o.x + a.slotOffset, i), (a.state = "move"));
      return;
    }
    (this.moveToward(a, r, i, 0.45),
      (a.state = "work"),
      (a.workTimer += i),
      Math.floor((a.workTimer - i) / 1.4) !== Math.floor(a.workTimer / 1.4) &&
        this.onSound("farm"),
      a.workTimer >= 4.4 &&
        ((a.workTimer = 0),
        (a.carry = { kind: "food", amount: jt.yields.farmFood[o.level - 1] }),
        (a.state = "carry")));
  }
  updateArcher(a, i, l, o, r) {
    const u = a.siteId ? o.atSite(a.siteId) : void 0,
      d =
        u && u.kind === "archerTower" && u.progress >= 1 && !u.ruined
          ? u
          : null;
    let h = I.castleX + (a.id % 2 ? 78 : -78) + a.slotOffset,
      g = 175,
      y = 14,
      b = 0;
    if (d)
      ((h = d.x + (a.slotOffset >= 0 ? 5 : -5)),
        (g = Wg[d.level - 1]),
        (y = Ig[d.level - 1]),
        (b = d.level === 1 ? 36 : d.level === 2 ? 46 : 54));
    else {
      const p = a.id % 2 ? "east" : "west",
        M = o.wallsOn(p)[0];
      M && (h = M.x + (p === "east" ? -24 : 24) + a.slotOffset * 0.4);
    }
    if (this.moveToward(a, h, i, l ? 1.2 : 0.95)) {
      a.yOffset = b;
      const p = this.findNearestEnemy(a.x, r, g);
      p
        ? ((a.facing = p.x >= a.x ? 1 : -1),
          (a.state = "attack"),
          (a.alertTimer = 1),
          a.attackCooldown <= 0 &&
            ((a.attackCooldown = d
              ? Math.max(0.85, 1.35 - d.level * 0.14)
              : 1.4),
            this.onArrow({
              fromX: a.x + a.facing * 5,
              fromY: b + 18,
              target: p,
              damage: y,
            }),
            this.onSound("bow")))
        : ((a.state = "defend"),
          (a.facing = a.x >= I.castleX ? 1 : -1),
          l || (a.hp = Math.min(a.maxHp, a.hp + i * 3)));
    } else a.state = "move";
  }
  updateGuard(a, i, l, o, r) {
    const u = a.siteId ? o.atSite(a.siteId) : void 0,
      d =
        u && u.kind === "guardPost" && u.progress >= 1 && !u.ruined ? u : null,
      h = d ? d.side : a.id % 2 ? "east" : "west",
      g = o.wallsOn(h)[0],
      y = g
        ? g.x + (h === "east" ? -18 : 18)
        : d
          ? d.x
          : I.castleX + (h === "east" ? 115 : -115),
      b = l ? 160 : 120,
      p = this.findNearestEnemy(a.x, r, b) ?? this.findNearestEnemy(y, r, 130);
    if (p) {
      a.alertTimer = 1.2;
      const w = p.x - a.x;
      if (Math.abs(w) <= 22) {
        if (
          ((a.facing = w >= 0 ? 1 : -1),
          (a.state = "attack"),
          a.attackCooldown <= 0)
        ) {
          a.attackCooldown = 0.92;
          const T = d ? (d.level - 1) * 5 : 0;
          (this.onGuardStrike(a, p, 14 + T), this.onSound("guardHit"));
        }
      } else {
        const T =
          g &&
          Math.sign(p.x - g.x) === (h === "east" ? 1 : -1) &&
          Math.abs(p.x - g.x) > 26
            ? y
            : p.x - Math.sign(w) * 18;
        this.moveToward(a, T, i, 1.15)
          ? (a.state = "defend")
          : (a.state = "move");
      }
      return;
    }
    const M = l ? 16 : 42,
      k = y + a.patrolDir * M + a.slotOffset * 0.4;
    (this.moveToward(a, k, i, l ? 0.7 : 0.55)
      ? ((a.patrolDir = a.patrolDir === 1 ? -1 : 1),
        (a.state = l ? "defend" : "patrol"))
      : (a.state = "patrol"),
      l || (a.hp = Math.min(a.maxHp, a.hp + i * 5)));
  }
  findNearestEnemy(a, i, l) {
    let o = null,
      r = l;
    for (const u of i) {
      if (u.dead) continue;
      const d = Math.abs(u.x - a);
      d < r && ((r = d), (o = u));
    }
    return o;
  }
  restore(a) {
    if (!Array.isArray(a) || a.length === 0) {
      this.seedPioneers();
      return;
    }
    ((this.list.length = 0), (this.nextId = 1));
    for (const i of a) {
      if (!i || !(i.role in _e)) continue;
      const l =
          typeof i.x == "number" && Number.isFinite(i.x) ? i.x : I.castleX,
        o = typeof i.siteId == "string" ? i.siteId : null,
        r =
          typeof i.id == "number" && Number.isInteger(i.id) && i.id > 0
            ? i.id
            : void 0;
      this.spawn(i.role, l, o, r);
    }
    this.list.length === 0 && this.seedPioneers();
  }
  snapshot() {
    return this.list.map((a) => ({
      id: a.id,
      role: a.role,
      siteId: a.siteId,
      x: Math.round(a.x),
    }));
  }
}
const Lu = {
    canZoomIn: !0,
    canZoomOut: !0,
    hour: Me.startHour,
    day: 1,
    stage: "morning",
    paused: !1,
    speed: 1,
    follow: !0,
    muted: !1,
    volume: 0.6,
    level: 1,
    coins: 0,
    wood: jt.initial.wood,
    stone: jt.initial.stone,
    food: jt.initial.food,
    caps: { ...jt.baseCap },
    pop: 2,
    maxPop: jt.basePop,
    roles: { worker: 2, lumberjack: 0, farmer: 0, archer: 0, guard: 0 },
    hp: 100,
    maxHp: 100,
    dead: !1,
    gear: { sword: 0, shield: 0, armor: 0, mastery: 0 },
    workshopLevel: 0,
    raid: {
      phase: "calm",
      night: 1,
      stage: null,
      siegeType: null,
      riftsOpen: 0,
      activeRifts: 0,
      remaining: 0,
      total: 0,
      defeated: 0,
      warnings: [],
      boss: null,
    },
    survival: {
      castleHp: 250,
      castleMax: 250,
      civilian: 70,
      soldier: 70,
      difficulty: "kingdom",
      shake: !0,
      defeated: !1,
      summaryReady: !1,
      milestones: [],
      cores: 0,
      stats: {
        demons: 0,
        coins: 0,
        buildings: 0,
        bosses: 0,
        nights: 0,
        commanders: 0,
      },
    },
    menu: !0,
    hasSave: !1,
    near: !0,
    building: !1,
    action: null,
    cooldown: 0,
    maxCooldown: 6,
    stamina: 100,
    maxStamina: 100,
    combo: 0,
    exhausted: !1,
    panel: null,
    tab: "castle",
    selectedSiteId: null,
    notice: null,
    revision: 0,
  },
  Gd = 46,
  e5 = 26;
class a5 {
  constructor(a, i, l) {
    ((this.canvas = a),
      (this.onState = i),
      (this.onPin = l),
      (this.scene = {
        camX: this.camera.x,
        t: 0,
        hour: this.cycle.hour,
        light: this.light,
        knight: this.knight,
        kingdom: this.kingdom,
        marker: null,
        buildings: this.buildings,
        villagers: this.villagers,
        enemies: this.enemies,
        defense: this.defense,
        rifts: this.enemies.rifts,
        selectedSiteId: null,
        birdScatter: 1,
        shake: 0,
      }),
      (this.input = new Jp(a, this.camera, {
        onChange: () => this.changed(),
        onTap: (r, u, d) => this.tap(r, u, d),
        onManualCamera: () => this.camera.release(),
        onGuard: (r) => this.guard(r),
        onCommand: (r) => {
          r === "follow"
            ? this.toggleFollow()
            : r === "knight"
              ? this.returnToKnight()
              : r === "mute"
                ? this.setMuted(!this.audio.muted && this.audio.volume > 0)
                : r === "pause"
                  ? this.togglePause()
                  : r === "attack" || r === "royal"
                    ? this.strike(r)
                    : r === "heavy"
                      ? this.strike("heavy")
                      : r === "dodge"
                        ? this.knight.dodge()
                        : r === "upgrade" || r === "help"
                          ? this.togglePanel(r)
                          : r === "build"
                            ? this.inspectNearestSite()
                            : r === "confirm"
                              ? this.panel === "upgrade" &&
                                this.tab === "castle" &&
                                (this.shown.near
                                  ? this.upgrade()
                                  : this.runToGate())
                              : r === "close"
                                ? this.closePanel()
                                : this.home();
        },
      })),
      this.wireCallbacks(),
      this.wireSurvival(),
      window.addEventListener("pointerdown", this.unlock, !0),
      window.addEventListener("pointerup", this.unlock, !0),
      window.addEventListener("keydown", this.unlock, !0),
      (this.observer = new ResizeObserver(() => this.resize())),
      this.observer.observe(a),
      this.canvas.getContext("2d", { alpha: !1 }),
      this.view.getContext("2d", { alpha: !1 }),
      this.light.update(this.cycle),
      this.syncCaps(),
      this.survival.setLevel(this.kingdom.level));
    window.__emberwatchGame = this; // debug/test handle
    let o = location.hash === "#test";
    try {
      (sessionStorage.getItem("emberwatch:skipMenu") && (o = !0),
        sessionStorage.removeItem("emberwatch:skipMenu"));
    } catch {}
    ((this.menuOpen = !o),
      this.resize(),
      t4().then((r) => {
        this.disposed ||
          ((this.hasSaved = !!r),
          r && this.applySave(r),
          (this.ready = !0),
          this.emit());
      }),
      (this.frame = requestAnimationFrame(this.loop)));
  }
  canvas;
  onState;
  onPin;
  cycle = new I3();
  knight = new Op();
  audio = new $g();
  wildlife = new Fg();
  camera = new tp();
  kingdom = new r4();
  resources = new jp(this.kingdom);
  buildings = new Pg();
  villagers = new t5();
  enemies = new Vp();
  defense = new zp();
  survival = new gl();
  light = new Ip();
  renderer = new F3();
  input;
  view = ms(1, 1);
  observer;
  marker = null;
  follow = !0;
  scene;
  frame = 0;
  last = 0;
  disposed = !1;
  panel = null;
  tab = "castle";
  selectedSiteId = null;
  notice = null;
  noticeTimer = 0;
  revision = 0;
  shown = Lu;
  clockRefresh = 0;
  lastPinKey = "";
  dpr = 1;
  ready = !1;
  menuOpen = !0;
  hasSaved = !1;
  defeatAge = 0;
  summaryReady = !1;
  hitStop = 0;
  autosave = 0;
  notices = [];
  lastCastleBand = 4;
  unlock = () => this.audio.unlock();
  followPoint = () =>
    this.knight.x +
    (this.knight.controller.moving ? this.knight.controller.facing * e5 : 0);
  wireCallbacks() {
    ((this.knight.onFootstep = (a) =>
      this.audio.footstep(
        a,
        (this.knight.x - this.camera.x) / (this.camera.worldWidth / 2),
      )),
      (this.knight.combat.onSound = (a) => this.audio.play(a)),
      (this.knight.combat.onCombatNoise = () =>
        this.wildlife.triggerCombatDisturbance()),
      (this.enemies.rifts.onSound = (a) => this.audio.play(a)),
      (this.buildings.onSound = (a) => {
        (this.audio.play(a), this.revision++);
      }),
      (this.villagers.onSound = (a) => this.audio.play(a)),
      (this.villagers.onArrow = (a) => this.defense.fire(a)),
      (this.villagers.onDeposit = (a, i, l) => {
        const o = i === "wood" ? `+${l}W` : i === "stone" ? `+${l}S` : `+${l}F`,
          r = i === "wood" ? "#d9a662" : i === "stone" ? "#d2dce6" : "#f2d665";
        (this.enemies.addPopup(a, 30, o, r), this.changed());
      }),
      (this.villagers.onGuardStrike = (a, i, l) => {
        this.survival.hesitates ||
          (this.enemies.damageEnemy(
            i,
            Math.round(l * this.survival.soldierFactor),
            a.facing,
            !1,
            70,
          ),
          this.wildlife.triggerCombatDisturbance());
      }),
      (this.enemies.onSound = (a) => this.audio.play(a)),
      (this.enemies.onBounty = (a, i) => {
        (this.resources.addCoins(i),
          (this.survival.stats.coins += i),
          this.changed());
      }),
      (this.enemies.onKnightHit = (a, i) => {
        const l =
            (a.x >= this.knight.x ? 1 : -1) === this.knight.controller.facing,
          o = this.knight.guarding && l,
          r = this.knight.stats.takeDamage(i, o);
        (r.blocked
          ? (this.audio.play("guardHit"),
            this.enemies.addPopup(this.knight.x, 38, "BLOCK", "#86e8ff"),
            this.enemies.burstSparks(
              this.knight.x + this.knight.controller.facing * 8,
              22,
              -this.knight.controller.facing,
              "#fff4a8",
              7,
            ),
            (a.vx = -a.facing * 120))
          : r.lost > 0 &&
            (this.audio.play("knightHit"),
            this.enemies.addPopup(this.knight.x, 38, `-${r.lost}`, "#ff6666"),
            this.enemies.burstSparks(this.knight.x, 22, a.facing, "#ff7659", 6),
            r.killed &&
              this.showNotice("Knight fallen! Respawning at castle...")),
          this.emit());
      }),
      (this.enemies.onDawn = (a, i) => {
        const l = this.buildings.operational("farm");
        let o = 0,
          r = 0;
        for (const g of l)
          ((o += jt.yields.farmDawnCoins[g.level - 1]),
            (r += jt.yields.farmFood[g.level - 1]));
        const u = i
            ? jt.dawnBaseCoins + Math.min(a, 6) * jt.dawnWaveCoins
            : Math.round(jt.dawnBaseCoins * 0.5),
          d = Math.round((u + o) * this.survival.civilianFactor);
        (this.resources.addCoins(d),
          (this.survival.stats.coins += d),
          this.survival.dawnRepair(),
          this.checkMilestones());
        const h = r > 0 ? this.resources.deposit("food", r) : 0;
        (this.audio.play("dawnReward"),
          this.showNotice(
            i
              ? `Victory! +${d} Coins${h ? `, +${h} Food` : ""}`
              : `Dawn of Day ${a}: +${d} Coins${h ? `, +${h} Food` : ""}`,
          ),
          this.changed());
      }));
  }
  wireSurvival() {
    const a = this.enemies;
    ((a.onKill = () => {
      (this.survival.stats.demons++, this.survival.rally());
    }),
      (a.onStrike = (i, l, o) => {
        this.knight.combat.action &&
          (this.hitStop = Math.max(
            this.hitStop,
            o ? 0.07 : l >= 30 ? 0.05 : 0.03,
          ));
      }),
      (a.onCastleHit = (i) => {
        const l = this.survival.defeated,
          o = this.survival.hitCastle(i),
          r = Math.ceil((this.survival.castleHp / this.survival.castleMax) * 4);
        (r < this.lastCastleBand &&
          !o &&
          (this.queueNotice(
            r <= 1 ? "THE CASTLE IS CRITICAL" : "THE CASTLE IS UNDER SIEGE",
          ),
          this.audio.play("moraleBreak")),
          (this.lastCastleBand = r),
          o && !l && this.beginDefeat());
      }),
      (a.onMorale = (i) => {
        (this.survival.morale(i),
          i === "breach"
            ? this.queueNotice("DEFENSIVE BREACH")
            : i === "bossArrives"
              ? this.queueNotice("THE ABYSSAL OVERLORD HAS AWAKENED")
              : i === "commanderSlain"
                ? this.milestone("firstCommander")
                : i === "invasionWon" &&
                  (this.queueNotice("THE KINGDOM HAS SURVIVED"),
                  !this.enemies.breachedTonight &&
                    this.buildings.operational("wall").length > 0 &&
                    this.milestone("firstWall"),
                  this.checkMilestones()),
          this.emit());
      }),
      (a.onBossDefeated = () => {
        if (!this.survival.claimBossReward(this.enemies.day)) return;
        const i = 350;
        (this.resources.addCoins(i),
          (this.survival.stats.coins += i),
          this.resources.deposit("wood", 40),
          this.resources.deposit("stone", 40));
        const l = this.knight.stats.grantCore();
        (this.queueNotice(
          l
            ? `OVERLORD SLAIN +${i} COINS & EMBER CORE`
            : `OVERLORD SLAIN +${i} COINS`,
        ),
          this.milestone("firstBoss"),
          this.changed());
      }),
      (a.onStage = (i) => {
        const l = this.enemies.rifts.activeGates(),
          o = new Set(l.map((d) => d.side)),
          r =
            o.size > 1
              ? "BOTH FLANKS"
              : o.has("east")
                ? "THE EAST"
                : "THE WEST",
          u = this.enemies.status.siegeType;
        i === "awakening"
          ? this.queueNotice(
              `RIFT AWAKENING${u ? ` - ${Zd[u].toUpperCase()}` : ""}`,
            )
          : i === "assault"
            ? this.queueNotice(`DEMONS APPROACH FROM ${r}`)
            : this.queueNotice("SIEGE ESCALATION - HOLD THE WALLS");
      }));
  }
  milestone(a) {
    const i = this.survival.unlock(a);
    i &&
      (this.queueNotice(`MILESTONE: ${i.toUpperCase()}`),
      this.audio.play("dawnReward"),
      this.changed());
  }
  checkMilestones() {
    (this.enemies.raidsSurvived >= 1 && this.milestone("firstNight"),
      this.enemies.raidsSurvived >= 7 && this.milestone("sevenNights"),
      this.kingdom.level >= Vs.length && this.milestone("castleMax"));
  }
  queueNotice(a) {
    if (this.notice && this.noticeTimer > 0) {
      this.notices.length < 4 &&
        !this.notices.includes(a) &&
        this.notice !== a &&
        this.notices.push(a);
      return;
    }
    this.showNotice(a);
  }
  beginDefeat() {
    ((this.defeatAge = 0),
      (this.summaryReady = !1),
      (this.panel = null),
      this.camera.home(),
      this.enemies.rifts.requestShake(1),
      this.audio.play("wallBreach"),
      (this.notices.length = 0),
      this.showNotice("THE CASTLE HAS FALLEN"),
      (this.noticeTimer = 6),
      this.emit());
  }
  applySave(a) {
    const i = a.settings;
    (this.kingdom.restore(a.kingdom),
      this.buildings.restore(a.buildings),
      this.syncCaps(),
      this.resources.restore(a.resources, this.kingdom.level),
      this.villagers.restore(a.villagers),
      this.knight.stats.restore(a.player),
      this.enemies.restore(a.world, this.kingdom.level),
      this.survival.restore(a.survival, this.kingdom.level),
      this.enemies.setDifficulty(this.survival.difficulty),
      (this.lastCastleBand = Math.ceil(
        (this.survival.castleHp / this.survival.castleMax) * 4,
      )),
      typeof a.world?.hour == "number" &&
        Number.isFinite(a.world.hour) &&
        (this.cycle.hour = Q(a.world.hour, 0, 23.99)),
      this.camera.setZoom(i.zoom),
      typeof i.volume == "number" &&
        Number.isFinite(i.volume) &&
        this.audio.setVolume(i.volume),
      typeof i.muted == "boolean" && this.audio.setMuted(i.muted),
      typeof i.follow == "boolean" && (this.follow = i.follow),
      this.revision++);
  }
  syncCaps() {
    this.resources.updateCaps(
      this.kingdom.level,
      this.buildings.storageLevelsTotal,
    );
  }
  showNotice(a) {
    ((this.notice = a), (this.noticeTimer = 3.8), this.emit());
  }
  togglePanel(a, i) {
    (i && (this.tab = i),
      (this.panel = a === this.panel && !i ? null : a),
      this.panel !== "site" && (this.selectedSiteId = null),
      this.emit());
  }
  setTab(a) {
    ((this.tab = a),
      (this.panel = "upgrade"),
      (this.selectedSiteId = null),
      this.emit());
  }
  inspectSite(a) {
    this.buildings.siteById(a) &&
      ((this.selectedSiteId = a), (this.panel = "site"), this.emit());
  }
  inspectNearestSite() {
    const a = this.buildings.nearestSite(this.knight.x, 260) ?? fl[4];
    this.inspectSite(a.id);
  }
  closePanel() {
    this.panel &&
      ((this.panel = null), (this.selectedSiteId = null), this.emit());
  }
  previewCastle(a, i) {
    this.renderer.castlePreview(a, i);
  }
  upgrade() {
    if (!this.kingdom.upgrade(this.knight.x)) {
      const a = this.kingdom.cost;
      return (
        a !== null &&
          this.kingdom.coins < a &&
          this.showNotice(`Need ${a - this.kingdom.coins} more Coins`),
        !1
      );
    }
    return (
      this.syncCaps(),
      this.survival.setLevel(this.kingdom.level),
      this.checkMilestones(),
      (this.panel = null),
      this.camera.home(),
      this.audio.play("upgrade"),
      this.changed(),
      !0
    );
  }
  buildAt(a, i) {
    const l = ke[i].levels[0];
    return this.resources.canAfford(l.cost)
      ? this.buildings.build(a, i, (o) => this.resources.spend(o))
        ? (this.syncCaps(),
          this.revision++,
          this.survival.stats.buildings++,
          this.showNotice(`Constructing ${ke[i].label}`),
          this.changed(),
          !0)
        : !1
      : (this.showNotice(this.resources.missing(l.cost)), !1);
  }
  upgradeBuilding(a) {
    const i = this.buildings.atSite(a);
    if (!i || i.progress < 1 || i.ruined) return !1;
    const l = ke[i.kind].levels[i.level];
    return l
      ? this.resources.canAfford(l.cost)
        ? this.buildings.upgrade(a, (o) => this.resources.spend(o))
          ? (this.syncCaps(),
            this.revision++,
            this.showNotice(`Upgrading to ${l.name}`),
            this.changed(),
            !0)
          : !1
        : (this.showNotice(this.resources.missing(l.cost)), !1)
      : !1;
  }
  repairBuilding(a) {
    const i = this.buildings.atSite(a);
    if (!i) return !1;
    const l = this.buildings.repairCost(i);
    return this.resources.canAfford(l)
      ? this.buildings.repair(a, (o) => this.resources.spend(o))
        ? (this.syncCaps(),
          this.revision++,
          this.showNotice(`Repaired ${ke[i.kind].label}`),
          this.changed(),
          !0)
        : !1
      : (this.showNotice(this.resources.missing(l)), !1);
  }
  recruit(a) {
    const i = this.villagers.maxPopulation(
      this.kingdom.level,
      this.buildings.farmLevelsTotal,
    );
    if (this.villagers.count() >= i)
      return (
        this.showNotice(
          "Population cap reached — build Farms or upgrade Castle",
        ),
        !1
      );
    const l = _e[a].cost;
    return this.resources.canAfford(l)
      ? this.villagers.recruit(
          a,
          i,
          (o) => this.resources.spend(o),
          this.buildings,
        )
        ? (this.audio.play("coin"),
          this.showNotice(`Recruited ${_e[a].label}`),
          this.changed(),
          !0)
        : !1
      : (this.showNotice(this.resources.missing(l)), !1);
  }
  reassignWorker(a) {
    return this.villagers.reassignWorker(
      a,
      (i) => this.resources.spend(i),
      this.buildings,
    )
      ? (this.audio.play("build"),
        this.showNotice(`Assigned Worker as ${_e[a].label}`),
        this.changed(),
        !0)
      : (this.showNotice("Need an available Worker and materials"), !1);
  }
  upgradeGear(a) {
    const i = this.knight.stats.nextTier(a);
    return i
      ? this.buildings.workshopLevel < i.workshop
        ? (this.showNotice(`Requires Workshop Lv. ${i.workshop}`), !1)
        : this.resources.canAfford(i.cost)
          ? this.knight.stats.upgrade(a, this.buildings.workshopLevel, (l) =>
              this.resources.spend(l),
            )
            ? (this.audio.play("upgrade"),
              this.showNotice(`Forged ${i.name}`),
              this.changed(),
              !0)
            : !1
          : (this.showNotice(this.resources.missing(i.cost)), !1)
      : !1;
  }
  runToGate() {
    (this.closePanel(),
      this.knight.moveTo(Da.spawnX, !0),
      (this.marker = { x: Da.spawnX, age: 0, kind: "run" }),
      this.camera.home(),
      this.follow && this.camera.follow(this.followPoint),
      this.changed());
  }
  guard(a) {
    (a && this.closePanel(), this.knight.guard(a));
  }
  strike(a) {
    this.closePanel();
    const i = this.knight.strike(a);
    return (i && a === "royal" && this.enemies.rifts.requestShake(0.3), i);
  }
  dodge() {
    return (this.closePanel(), this.knight.dodge());
  }
  zoom(a) {
    this.input.zoomBy(a);
  }
  steer(a) {
    (a && this.camera.release(), (this.input.buttonDirection = a));
  }
  home() {
    (this.closePanel(), this.camera.home(), this.changed());
  }
  returnToKnight() {
    this.follow
      ? this.camera.follow(this.followPoint)
      : this.camera.glideTo(this.knight.x);
  }
  toggleFollow() {
    ((this.follow = !this.follow),
      this.follow
        ? this.camera.follow(this.followPoint)
        : this.camera.release(),
      this.changed());
  }
  togglePause() {
    ((this.cycle.paused = !this.cycle.paused), this.emit());
  }
  cycleSpeed() {
    const a = Me.speeds.indexOf(this.cycle.speed);
    ((this.cycle.speed = Me.speeds[(a + 1) % Me.speeds.length]), this.emit());
  }
  preview(a) {
    this.cycle.glideTo(Go.find((i) => i.id === a).preview);
  }
  setMuted(a) {
    (!a && this.audio.volume === 0 && this.audio.setVolume(Lu.volume),
      this.audio.setMuted(a),
      this.changed());
  }
  setVolume(a) {
    (this.audio.setVolume(a),
      a > 0 && this.audio.muted && this.audio.setMuted(!1),
      this.changed());
  }
  startGame() {
    ((this.menuOpen = !1), this.audio.unlock(), this.emit());
  }
  setDifficulty(a) {
    a in We &&
      ((this.survival.difficulty = a),
      this.enemies.setDifficulty(a),
      this.changed(),
      this.menuOpen ||
        this.showNotice(
          `${We[a].label} difficulty - applies from the next night`,
        ));
  }
  setShake(a) {
    ((this.survival.shake = a), this.changed());
  }
  saveNow() {
    (this.persist(), this.showNotice("Game saved"));
  }
  reloadLatest() {
    this.ready = !1;
    try {
      sessionStorage.setItem("emberwatch:skipMenu", "1");
    } catch {}
    location.reload();
  }
  toMenu() {
    ((this.ready = !1), location.reload());
  }
  async newKingdom() {
    this.ready = !1;
    const a = new gl();
    ((a.difficulty = this.survival.difficulty),
      (a.shake = this.survival.shake),
      a.setLevel(1),
      await a4(),
      await s4(
        {
          zoom: this.camera.zoom,
          volume: this.audio.volume,
          muted: this.audio.muted,
          follow: this.follow,
        },
        a.snapshot(),
      ));
    try {
      sessionStorage.setItem("emberwatch:skipMenu", "1");
    } catch {}
    location.reload();
  }
  destroy() {
    ((this.disposed = !0),
      cancelAnimationFrame(this.frame),
      window.removeEventListener("pointerdown", this.unlock, !0),
      window.removeEventListener("pointerup", this.unlock, !0),
      window.removeEventListener("keydown", this.unlock, !0),
      this.observer.disconnect(),
      this.input.destroy(),
      this.audio.destroy());
  }
  tap(a, i, l) {
    const o = !!this.panel;
    this.closePanel();
    const r = this.camera.scale,
      u = Math.ceil(this.canvas.width / r),
      d = Gu(Math.ceil(this.canvas.height / r)),
      h = i / r,
      g = this.scene.camX + a / r - Math.round(u / 2),
      y = d - h,
      b = this.enemies.enemyAt(g, y);
    if (b) {
      const w = this.knight.moveTo(b.x, !0, null, b);
      ((this.marker = { x: w, age: 0, kind: "run" }),
        this.follow &&
          Math.abs(this.knight.x - this.camera.x) <
            this.camera.worldWidth / 2 &&
          this.camera.follow(this.followPoint));
      return;
    }
    const p = !o && !l ? this.buildings.hitTest(g, y) : null;
    if (p && y > 10) {
      this.inspectSite(p.id);
      return;
    }
    const M = this.renderer.castleSize(this.kingdom.level);
    if (
      !o &&
      h < d - Gd &&
      h > d - M.height &&
      Math.abs(g - I.castleX) < (y > 75 ? M.width * 0.23 : M.width / 2)
    ) {
      this.togglePanel("upgrade", "castle");
      return;
    }
    if (h > d + I.bankDepth || h < d - Gd) {
      h > d && (this.marker = { x: g, age: 0, kind: "blocked" });
      return;
    }
    const k = this.knight.moveTo(g, l, this.knight.combat.objectAt(g, y));
    ((this.marker = { x: k, age: 0, kind: l ? "run" : "walk" }),
      this.follow &&
        Math.abs(this.knight.x - this.camera.x) < this.camera.worldWidth / 2 &&
        this.camera.follow(this.followPoint));
  }
  emit() {
    this.syncCaps();
    const a = {
      worker: this.villagers.count("worker"),
      lumberjack: this.villagers.count("lumberjack"),
      farmer: this.villagers.count("farmer"),
      archer: this.villagers.count("archer"),
      guard: this.villagers.count("guard"),
    };
    ((this.shown = {
      canZoomIn: this.camera.canZoomIn,
      canZoomOut: this.camera.canZoomOut,
      hour: Math.floor(this.cycle.hour * 60) / 60,
      day: this.enemies.day,
      stage: this.cycle.stage,
      paused: this.cycle.paused,
      speed: this.cycle.speed,
      follow: this.follow,
      muted: this.audio.muted,
      volume: this.audio.volume,
      coins: this.kingdom.coins,
      wood: this.resources.wood,
      stone: this.resources.stone,
      food: this.resources.food,
      caps: { ...this.resources.capacity },
      pop: this.villagers.count(),
      maxPop: this.villagers.maxPopulation(
        this.kingdom.level,
        this.buildings.farmLevelsTotal,
      ),
      roles: a,
      hp: Math.round(this.knight.stats.hp),
      maxHp: this.knight.stats.maxHp,
      dead: this.knight.stats.dead,
      gear: {
        sword: this.knight.stats.sword,
        shield: this.knight.stats.shield,
        armor: this.knight.stats.armor,
        mastery: this.knight.stats.mastery,
      },
      workshopLevel: this.buildings.workshopLevel,
      raid: this.enemies.status,
      survival: {
        castleHp: Math.round(this.survival.castleHp),
        castleMax: this.survival.castleMax,
        civilian: Math.round(this.survival.civilian),
        soldier: Math.round(this.survival.soldier),
        difficulty: this.survival.difficulty,
        shake: this.survival.shake,
        defeated: this.survival.defeated,
        summaryReady: this.summaryReady,
        milestones: [...this.survival.milestones],
        cores: this.knight.stats.cores,
        stats: {
          ...this.survival.stats,
          nights: this.enemies.raidsSurvived,
          commanders: this.enemies.commanders,
        },
      },
      menu: this.menuOpen,
      hasSave: this.hasSaved,
      level: this.kingdom.level,
      near: this.kingdom.near(this.knight.x),
      building: this.kingdom.building,
      action: this.knight.combat.action,
      cooldown: Math.ceil(this.knight.combat.cooldown * 5) / 5,
      maxCooldown: this.knight.stats.royalCooldown,
      stamina: Math.round(this.knight.combat.stamina),
      maxStamina: this.knight.combat.maxStamina,
      combo: this.knight.combat.comboStep,
      exhausted: this.knight.combat.exhausted,
      panel: this.panel,
      tab: this.tab,
      selectedSiteId: this.selectedSiteId,
      notice: this.notice,
      revision: this.revision,
    }),
      this.onState(this.shown));
  }
  changed() {
    (this.emit(), this.persist());
  }
  persist() {
    !this.ready ||
      this.survival.defeated ||
      e4({
        version: 3,
        survival: this.survival.snapshot(),
        settings: {
          zoom: this.camera.zoom,
          volume: this.audio.volume,
          muted: this.audio.muted,
          follow: this.follow,
        },
        kingdom: this.kingdom.snapshot(),
        resources: this.resources.snapshot(),
        buildings: this.buildings.snapshot(),
        villagers: this.villagers.snapshot(),
        player: this.knight.stats.snapshot(),
        world: this.enemies.snapshot(this.cycle.hour, this.kingdom.level),
        rifts: this.enemies.rifts.snapshot(),
      });
  }
  resize() {
    const a = window.devicePixelRatio || 1;
    this.dpr = a;
    const i = Math.max(1, Math.round(this.canvas.clientWidth * a)),
      l = Math.max(1, Math.round(this.canvas.clientHeight * a));
    (this.frame && this.canvas.width === i && this.canvas.height === l) ||
      ((this.canvas.width = i),
      (this.canvas.height = l),
      this.camera.resize(i, l),
      this.emit(),
      this.draw());
  }
  loop = (a) => {
    const i = (a - (this.last || a)) / 1e3,
      l = i > 1 ? 0 : Math.min(0.3, i);
    ((this.last = a), (this.scene.t += l));
    let o = 1;
    (this.hitStop > 0 &&
      ((this.hitStop = Math.max(0, this.hitStop - l)), (o = 0.12)),
      this.survival.defeated &&
        ((this.defeatAge += l),
        (o = 0.25),
        !this.summaryReady &&
          this.defeatAge >= 2.6 &&
          ((this.summaryReady = !0), this.emit())));
    const r = this.menuOpen || this.summaryReady,
      u = r ? 0 : l * o;
    if (
      (this.cycle.update(r ? 0 : (i > 1 ? l : i) * o),
      this.light.update(this.cycle),
      this.wildlife.update(r ? 0 : l),
      this.noticeTimer > 0 &&
        ((this.noticeTimer = Math.max(0, this.noticeTimer - l)),
        this.noticeTimer === 0))
    ) {
      this.notice = null;
      const D = this.notices.shift();
      D ? this.showNotice(D) : this.emit();
    }
    !r &&
      this.ready &&
      ((this.autosave += l),
      this.autosave >= 20 && ((this.autosave = 0), this.persist()));
    const d = r ? 0 : Math.max(1, Math.ceil(u * 30)),
      h = d ? u / d : 0;
    let g = 0;
    for (let D = 0; D < d; D++) {
      const B = this.knight.x;
      (this.knight.stats.update(
        h,
        this.kingdom.near(this.knight.x),
        this.enemies.active,
      ) &&
        ((this.knight.controller.x = Da.spawnX),
        (this.knight.controller.target = null),
        this.camera.home(),
        this.showNotice("Respawned at the Castle Gate"),
        this.changed()),
        this.knight.update(h, this.enemies),
        (g += this.kingdom.update(h, B, this.knight.x)),
        this.survival.update(h, this.enemies.active, this.resources.food),
        this.buildings.update(h),
        this.villagers.update(
          h,
          this.cycle.hour,
          this.enemies.active,
          this.buildings,
          this.resources,
          this.enemies.list,
        ),
        this.enemies.update(
          h,
          this.cycle.hour,
          this.kingdom.level,
          this.knight.x,
          this.knight.stats.dead,
          this.buildings,
          this.villagers,
        ),
        this.defense.update(h, this.enemies),
        this.camera.update(h, this.input.direction));
    }
    (g &&
      ((this.survival.stats.coins += Math.max(0, Math.round(g))),
      this.audio.play("coin"),
      this.changed()),
      this.marker && (this.marker.age += l) >= e2 && (this.marker = null));
    const y = Q(1.25 - Math.abs(this.camera.x - I.castleX) / 480, 0, 1);
    this.audio.update({
      dt: l,
      hour: this.cycle.hour,
      torchPresence: y,
      wildlifeScale: this.wildlife.wildlifeScale(this.enemies.active),
    });
    const { shown: b, cycle: p, knight: M, kingdom: k } = this,
      w = this.enemies.status,
      T =
        b.hour !== Math.floor(p.hour * 60) / 60 &&
        (!p.gliding || b.stage !== p.stage || a >= this.clockRefresh);
    (T && (this.clockRefresh = a + 70),
      (T ||
        b.day !== this.enemies.day ||
        b.action !== M.combat.action ||
        b.cooldown !== Math.ceil(M.combat.cooldown * 5) / 5 ||
        b.stamina !== Math.round(M.combat.stamina) ||
        b.combo !== M.combat.comboStep ||
        b.exhausted !== M.combat.exhausted ||
        b.building !== k.building ||
        b.near !== k.near(M.x) ||
        b.hp !== Math.round(M.stats.hp) ||
        b.dead !== M.stats.dead ||
        b.pop !== this.villagers.count() ||
        b.raid.phase !== w.phase ||
        b.raid.stage !== w.stage ||
        b.raid.remaining !== w.remaining ||
        b.raid.defeated !== w.defeated ||
        b.raid.riftsOpen !== w.riftsOpen ||
        b.raid.warnings.length !== w.warnings.length ||
        b.raid.siegeType !== w.siegeType ||
        b.raid.boss?.hp !== w.boss?.hp ||
        b.raid.boss?.phase !== w.boss?.phase ||
        b.survival.castleHp !== Math.round(this.survival.castleHp) ||
        Math.abs(b.survival.civilian - this.survival.civilian) >= 3 ||
        Math.abs(b.survival.soldier - this.survival.soldier) >= 3 ||
        b.revision !== this.revision) &&
        this.emit(),
      this.draw(),
      (this.frame = requestAnimationFrame(this.loop)));
  };
  draw() {
    const a = this.camera.scale,
      i = Math.ceil(this.canvas.width / a),
      l = Math.ceil(this.canvas.height / a);
    (this.view.width !== i || this.view.height !== l) &&
      ((this.view.width = i), (this.view.height = l));
    const o = this.knight.x;
    if (
      ((this.scene.camX = this.camera.following
        ? Math.round(o) - Math.round(o - this.camera.x)
        : Math.round(this.camera.x)),
      (this.scene.hour = this.cycle.hour),
      (this.scene.marker = this.marker),
      (this.scene.selectedSiteId = this.selectedSiteId),
      (this.scene.birdScatter = this.wildlife.birdScatterBoost),
      (this.scene.shake = this.survival.shake ? this.enemies.rifts.shake : 0),
      this.renderer.render(this.view, this.scene),
      Ua(this.canvas).drawImage(
        this.view,
        0,
        0,
        Math.round(i * a),
        Math.round(l * a),
      ),
      this.onPin)
    ) {
      const r = Gu(l);
      let u = null;
      const d = this.buildings.nearestSite(this.knight.x, 58);
      if (d && !this.panel) {
        const g = this.buildings.atSite(d.id),
          y = g ? (g.ruined ? 26 : ke[g.kind].height + 4) : 28,
          b = Math.round(
            ((Math.round(i / 2) + d.x - this.scene.camX) * a) / this.dpr,
          ),
          p = Math.round(((r - y) * a) / this.dpr),
          M = g
            ? g.ruined
              ? "Rebuild"
              : g.hp < g.maxHp
                ? "Repair"
                : ke[g.kind].label
            : "Build";
        u = {
          x: b,
          y: p,
          label: M,
          kind: "site",
          siteId: d.id,
          ready: !g || g.ruined || g.hp < g.maxHp,
        };
      } else if (
        !this.panel &&
        this.kingdom.cost !== null &&
        !this.kingdom.building &&
        (this.kingdom.near(this.knight.x) ||
          this.kingdom.coins >= this.kingdom.cost)
      ) {
        const g = Math.round(
            ((Math.round(i / 2) + I.castleX - this.scene.camX) * a) / this.dpr,
          ),
          y = Math.round(
            ((r - this.renderer.castleSize(this.kingdom.level).height) * a) /
              this.dpr,
          );
        u = {
          x: g,
          y,
          label: "Upgrade",
          kind: "castle",
          ready: this.kingdom.coins >= this.kingdom.cost,
        };
      }
      const h = u ? `${u.x}:${u.y}:${u.label}:${u.ready}` : "none";
      h !== this.lastPinKey && ((this.lastPinKey = h), this.onPin(u));
    }
  }
}
function Ld(c) {
  const a = new dt(23, 23),
    i = ["#170f19", "#4f2922", "#8d5130", "#cd8b4f", "#f6c478", "#ffe8a0"].map(
      (r) => z(r),
    ),
    l = z(c ? "#563036" : "#261b25", 248),
    o = z(c ? "#784128" : "#3c2730");
  for (let r = 0; r < a.h; r++)
    for (let u = 0; u < a.w; u++) {
      const d = Math.min(u, a.w - 1 - u),
        h = Math.min(r, a.h - 1 - r),
        g = Math.min(d, h, Math.floor((d + h - 3) / 2));
      if (g < 0) continue;
      const y = r <= 3 ? 3 : r >= 19 ? 1 : 2;
      let b = l;
      (g === 0 && (b = i[0]),
        g === 1 && (b = i[y + (c ? 1 : 0)]),
        g === 2 && (b = i[c ? 3 : r < 5 ? 2 : 1]),
        g === 3 && (b = i[0]),
        g === 4 && r > 5 && (b = o),
        d + h === 5 && d && h && (b = i[3]),
        d >= 2 && h >= 2 && d + h <= 7 && (b = i[d + h === 5 ? 5 : 3]),
        a.set(u, r, b));
    }
  return `url(${a.toSurface().toDataURL()})`;
}
function s5() {
  const c = document.documentElement.style;
  c.getPropertyValue("--oak") ||
    (c.setProperty("--oak", Ld(!1)), c.setProperty("--oak-lit", Ld(!0)));
}
const i5 = {
    k: "#130f21",
    a: "#45231f",
    b: "#784124",
    c: "#ba661b",
    d: "#f49e24",
    g: "#ffd449",
    l: "#fff59e",
    w: "#fffcec",
    h: "#d0e5f1",
    s: "#98aecb",
    m: "#64779c",
    n: "#364160",
    B: "#202962",
    C: "#314996",
    D: "#4770d0",
    E: "#679cf2",
    F: "#77e5fb",
    H: "#c5ffff",
    r: "#96233a",
    R: "#e34a3a",
    P: "#ff9572",
    u: "#996a56",
    v: "#cf9e70",
    x: "#ecd3a1",
    f: "#4c8f3a",
    F2: "#79bd4e",
  },
  n5 = {
    left: [
      "......##",
      ".....###",
      "....###",
      "...###",
      "..###",
      ".###",
      "..###",
      "...###",
      "....###",
      ".....###",
      "......##",
    ],
    right: [
      ".##",
      ".###",
      "..###",
      "...###",
      "....###",
      ".....###",
      "....###",
      "...###",
      "..###",
      ".###",
      ".##",
    ],
    minus: ["#########", "#########"],
    plus: [
      "...##",
      "...##",
      "...##",
      "########",
      "########",
      "...##",
      "...##",
      "...##",
    ],
    castle: [
      ".....gRRr",
      ".....xRr",
      ".....x",
      ".#.#.#.#.#.",
      ".###.#.###.",
      ".#########.",
      ".u#u###u#u.",
      ".x#x###x#x.",
      ".x##aaa##x.",
      ".x##a.a##x.",
      "x###a.a###x",
    ],
    knight: [
      "..DEEEE",
      ".DCCDDD#",
      "DC..g###s",
      "C..#whhhsn",
      "...whhhssn",
      "..ggggggggg",
      "..#smkkkkk",
      "..#sm#hh##",
      "..hsm#n#n#",
      "...snhssss",
      "...mn.hhsm",
      "....n..nm",
    ],
    follow: [
      "####...####",
      "####...####",
      "##.......##",
      "##.......##",
      "....###",
      "....###",
      "....###",
      "##.......##",
      "##.......##",
      "####...####",
      "####...####",
    ],
    camera: [
      "...####",
      "..##..##",
      ".#########",
      "##.......##",
      "#...###...#",
      "#..#...#..#",
      "#..#...#..#",
      "#...###...#",
      "##.......##",
      ".#########",
    ],
    pause: [
      "###..###",
      "###..###",
      "###..###",
      "###..###",
      "###..###",
      "###..###",
      "###..###",
      "###..###",
    ],
    play: [
      "##",
      "####",
      "######",
      "########",
      "########",
      "######",
      "####",
      "##",
    ],
    sound: [
      ".....#...#",
      "....##....#",
      "...###..#..#",
      "######...#..#",
      "######...#..#",
      "######...#..#",
      "######...#..#",
      "######...#..#",
      "...###..#..#",
      "....##....#",
      ".....#...#",
    ],
    muted: [
      ".....#",
      "....##",
      "...###",
      "######..RR.RR",
      "######...RRR",
      "######....R",
      "######...RRR",
      "######..RR.RR",
      "...###",
      "....##",
      ".....#",
    ],
    help: [
      "..#####",
      ".#######",
      "##.....##",
      "##.....##",
      "......###",
      "....####",
      "...###",
      "...##",
      "",
      "...##",
      "...##",
    ],
    down: ["##.....##", ".##...##", "..##.##", "...###", "....#"],
    close: [
      "##.....##",
      "###...###",
      ".###.###",
      "..#####",
      "...###",
      "..#####",
      ".###.###",
      "###...###",
      "##.....##",
    ],
    dawn: [
      "",
      "....s",
      "",
      ".h.....h",
      "....h",
      "..hhhhh",
      "sssssssss",
      "",
      ".sssssss",
    ],
    sunrise: [
      "....g",
      "...gdg",
      "....g",
      ".d..g..d",
      "...lll",
      "..ggggg",
      "ggggggggg",
      "",
      "ddddddddd",
    ],
    morning: [
      "....g",
      ".g.....g",
      "...ggg",
      "..glllg",
      "g.glllg.g",
      "..ggggg",
      "...ggg",
      ".g.....g",
      "....g",
    ],
    afternoon: [
      "d...g...d",
      ".d.ggg.d",
      "..ggggg",
      ".gglllgg",
      "g.glll.d",
      ".dgggggd",
      "..ddddd",
      ".d.ddd.d",
      "d...d...d",
    ],
    sunset: [
      "",
      "",
      "...PPP",
      "..PdddP",
      ".PRRRRRP",
      "RRRRRRRRR",
      "",
      ".ddddddd",
      "...ggg",
    ],
    night: [
      "..hhh",
      ".hhh...w",
      "hhh",
      "whh",
      "whh.....w",
      "whhh...hh",
      ".whhhhhh",
      "..whhhh",
    ],
    money: [
      ".....aaaaaa",
      "...aaggggggaa",
      "..agllllllggda",
      ".agllgggggggdda",
      ".algddccccddgda",
      "aglgdclgggcdgdda",
      "algdcgglggdcdgda",
      "algdcggllgdcdgda",
      "aggdcgdgggdcdgca",
      "agddcdggggdcdgca",
      ".agdcdggggccdca",
      ".agddccccccdcca",
      "..agddggggddca",
      "...aacddddcaa",
      ".....aaaaaa",
    ],
    tower: [
      ".......gRRRr",
      ".......vRRrr",
      ".......v",
      "......Emm",
      ".....EDCmm",
      "....EDDDCCm",
      "..khnnnnnnnnk",
      "...whhsmhhss",
      "...xhhgaahsv",
      "...xhsllgssv",
      "g..xsssnnssu..g",
      "s.xwwhhhhhsss.s",
      "hxhxhhssxsssvvv",
      "smsx##aaassusmu",
      "hsuxha...asshsv",
      "svuxsa...amussu",
      "uvvvva...auuuuu",
    ],
    hammer: [
      "....kkk",
      "...kwwhkk",
      "..khhhhhskk",
      ".khssshhhssk",
      "..kmnkmhssmk",
      "...k..kgmmk",
      ".....kdcbk",
      "....kgdbk",
      "...kgdbk",
      "..kgdbk",
      ".kdcbk",
      "kdbbk",
      ".kkk",
    ],
    up: [
      "....g",
      "...glg",
      "..glllg",
      ".ggg.ggg",
      "ggg...ggg",
      "....g",
      "...ggg",
      "..ggggg",
      ".ggg.ggg",
      "ddd...ddd",
    ],
    wood: [
      "....kkkkk",
      "...kbbcbvk",
      "..kbcbbvvvk",
      ".kbbcbvllvk",
      "kbbcbvvllvk",
      "kbcbbvvddvk",
      "kbbcbvvddk",
      "kacbbvvck",
      ".kabbvck",
      "..kaakk",
    ],
    stone: [
      "...kkkkk",
      "..kwwhhsk",
      ".kwwhhhsmk",
      "kwhhhssmnk",
      "khhsssmmnk",
      "khssmmnnnk",
      "kssmmnnnnk",
      ".ksmnnnnk",
      "..kkkkkk",
    ],
    food: [
      ".....kkk",
      "....kgllk",
      "...kggldk",
      "..kgglddk",
      ".kgglddk",
      "..kggdk",
      ".kffgdk",
      "kffggk",
      ".kffk",
      "..kk",
    ],
    pop: [
      "...kkkk",
      "..kxxxxk",
      "..kxkkxk",
      "..kxxxxk",
      "...kkkk",
      ".kkCCCCkk",
      "kCCDDDDCCk",
      "kCDDDDDDCk",
      "kCCDDDDCCk",
      ".kkkkkkkk",
    ],
    heart: [
      ".kkk.kkk",
      "kPRRkRRrk",
      "kPPRRRRRk",
      "kPRRRRRrk",
      "kRRRRRRrk",
      ".kRRRRrk",
      "..kRRrk",
      "...krk",
      "....k",
    ],
    skull: [
      "..kkkkkk",
      ".kwwhhssk",
      "kwwhhhsssk",
      "kwkhhhkssk",
      "kwhhhhsssk",
      ".khhkhhsk",
      "..kskskk",
      "..kkkkkk",
    ],
    wall: [
      "kk..kk..kk",
      "khk.khk.khk",
      "khhskhhskhk",
      "ksssssssssk",
      "ksmhssmhssk",
      "kssmmssmmnk",
      "ksmhssmhssk",
      "ksssssssssk",
      "kkkkkkkkkkk",
    ],
    bow: [
      "..kkk",
      ".kdcsk",
      "kdb.sk",
      "kdb..sk",
      "kdb..sk",
      "kdb..sk",
      "kdb.sk",
      ".kdcsk",
      "..kkk",
    ],
    guard: [
      ".......kkkkk",
      ".....kkwlllhkk",
      "...kkwggggggggkk",
      ".kkwlgggdddgddggkk",
      "kwlggdddBBBcccddggk",
      "klgdDEDDDgDCCBBbdgk",
      "kggDEDDDlgDDCCBBdgk",
      "kggEDDDglggCCCBBdgk",
      "kggDDDglgggdCCBBdgk",
      "kggDlllgggggggbBdgk",
      "khgDdddgdddccbBBcgk",
      "kggDDCCggdCBBBBBcck",
      ".kgdCCCggdCBBBBcck",
      ".kggdCCggdCBBBcdgk",
      "..kgdCCggdBBBbcdk",
      "...kgdCggdBBbcdk",
      "....kgdgddBccdk",
      ".....kgddbccdk",
      "......kgggddk",
      ".......kgdck",
      "........kkk",
    ],
    attack: [
      ".................kkk",
      "................khwk",
      "...............khwsk",
      "..............khwsmk",
      ".............khwsmk",
      "............khwsmk",
      "...........khwsmk",
      "..........khwsmk",
      ".........khwsmk",
      "..kkk...khwsmk",
      "..klgkkkhwsmk",
      "..kgggggwsmk",
      "...kcdglgmk",
      "....kkgDgdk",
      ".....kcdggdk",
      "....kRbkccgk",
      "...kRbk..kgk",
      ".kkRbk....k",
      "kggbk",
      "kgdk",
      ".kk",
    ],
    royal: [
      ".........w",
      "....H...FgH...F",
      "........FlF",
      "...E...FhlgF....H",
      ".......Fwlgh",
      ".F...D.FhlgFD....F",
      "...D.CEFhlgFEC.D",
      "..ECBEFhwlgFFECBE",
      "..DFDECFhlgFCEFD",
      "..CDHFCFhlgFCFHD..E",
      "E.CDFHCFhlgFCFFD..C",
      ".CDgFHDhwlgFDHFgDC",
      "..DdgFDhlgghDFgdD",
      "..ECgggglwgggggdE",
      "...FgdgggRgggddgF",
      "..F...ccgggcc..F",
      "...H....gdg....H",
      ".......FgdgF",
      ".....F..lgd..F",
      ".......FCgCF",
      ".........F",
    ],
    bolt: [
      "....ggg",
      "...ggggk",
      "..gggk",
      ".gggllk",
      "gggllk",
      "glllk",
      ".gllk",
      "..glk",
      "..ggk",
      ".ggk",
      ".gk",
      "gk",
      "k",
    ],
    heavy: [
      "........kkkkk",
      ".......kwwllwk",
      "......kwwllwk",
      ".....kwwllwk",
      "....kwwllwk",
      "...kwwllwk",
      "..kwwllwk",
      ".kwwllwk",
      "kwwllwk",
      "kwllwk",
      ".kgggk",
      "..kgdk",
      "...kgdk",
      "..kggddk",
      ".kgdggdk",
      "kddddddk",
      ".kkkkkk",
    ],
    dodge: [
      ".......kkk",
      "....kkkFFHk",
      "..kkFHHFk",
      ".kFHFk",
      "kFFk.....kkk",
      "kFk...kkFHHFk",
      ".k..kFHHFk",
      "...kFHFk",
      "....kkkFHHFk",
      ".......kkFFHk",
      "..........kkk",
    ],
  },
  Ju = "#fff0ce",
  Rt = "#ffcf67",
  _t = ne.memo(function ({ name: a, scale: i = 2, colour: l = Ju }) {
    const o = ne.useRef(null),
      r = n5[a],
      u = Math.max(...r.map((h) => h.length)),
      d = r.length;
    return (
      ne.useLayoutEffect(() => {
        const h = o.current.getContext("2d");
        h.clearRect(0, 0, u, d + 1);
        for (const g of [1, 0])
          r.forEach((y, b) => {
            for (let p = 0; p < y.length; p++)
              y[p] !== "." &&
                ((h.fillStyle = g ? "#110f19" : (i5[y[p]] ?? l)),
                h.fillRect(p, b + g, 1, 1));
          });
      }, [r, u, d, l]),
      x.jsx("canvas", {
        ref: o,
        width: u,
        height: d + 1,
        "aria-hidden": !0,
        className: "pixelated icon",
        style: { width: u * i, height: (d + 1) * i },
      })
    );
  }),
  et = ne.memo(function ({ children: a, scale: i = 2, colour: l = Ju }) {
    const o = ne.useRef(null),
      r = Zu(a);
    return (
      ne.useLayoutEffect(() => {
        const u = o.current.getContext("2d");
        (u.clearRect(0, 0, r, 9), _a(u, a, 0, 1, "#110f19"), _a(u, a, 0, 0, l));
      }, [r, l, a]),
      x.jsxs("span", {
        className: "pixel-text",
        children: [
          x.jsx("span", { className: "sr-only", children: a }),
          x.jsx("canvas", {
            ref: o,
            width: r,
            height: 9,
            "aria-hidden": !0,
            className: "pixelated",
            style: { width: r * i, height: 9 * i },
          }),
        ],
      })
    );
  });
function Nt({
  label: c,
  icon: a,
  pressed: i,
  className: l = "",
  children: o,
  ...r
}) {
  return x.jsxs("button", {
    type: "button",
    className: `pixel-button ${l}`,
    title: c,
    "aria-label": c,
    "aria-pressed": i,
    ...r,
    children: [a && x.jsx(_t, { name: a, colour: i ? Rt : Ju }), o],
  });
}
function l5(c) {
  const a = Math.round(c * 60);
  return `${String(Math.floor(a / 60) % 24).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`;
}
const mi = 38,
  Ra = 19;
function o5({ hour: c }) {
  const a = ne.useRef(null);
  return (
    ne.useLayoutEffect(() => {
      const i = a.current.getContext("2d"),
        l = Q(Math.min(c - 5, 20 - c) / 1.8, 0, 1),
        o =
          Q(1 - Math.abs(c - 6.6) / 1.6, 0, 1) +
          Q(1 - Math.abs(c - 18.2) / 1.6, 0, 1),
        r = (h, g, y) => h.map((b, p) => b + (g[p] - b) * y),
        u = Array.from({ length: 6 }, (h, g) => {
          const y = g / 5,
            b = r(
              r([12, 22, 58], [42, 72, 122], y),
              r([74, 134, 198], [186, 218, 228], y),
              l,
            );
          return `rgb(${r(b, r([112, 78, 142], [255, 164, 88], y), o * 0.85)
            .map(Math.round)
            .join()})`;
        });
      for (let h = 0; h < Ra; h++) {
        const g = (h * 5) / Ra;
        ((i.fillStyle = u[Math.floor(g)]),
          i.fillRect(0, h, mi, 1),
          (i.fillStyle = u[Math.ceil(g)]));
        for (let y = 0; y < mi; y++)
          (g % 1) + Le(y, h) >= 1 && i.fillRect(y, h, 1, 1);
      }
      if (l < 0.5) {
        i.fillStyle = "#e8f0ff";
        for (const [h, g] of [
          [4, 4],
          [11, 2],
          [19, 6],
          [27, 3],
          [34, 7],
          [31, 11],
          [7, 10],
        ])
          i.fillRect(h, g, 1, 1);
      }
      const d = (h, g, y) => {
        if (h < 0 || h > 1) return;
        const b = Math.round(3 + h * (mi - 7)),
          p = Math.round(Ra - 5 - Math.sin(Math.PI * Q(h, 0, 1)) * (Ra - 9));
        ((i.fillStyle = g),
          i.fillRect(b - 1, p - 2, 3, 5),
          i.fillRect(b - 2, p - 1, 5, 3),
          y && ((i.fillStyle = "#24386c"), i.fillRect(b + 1, p - 2, 2, 3)));
      };
      (d(
        ((c - Me.moonrise + 24) % 24) / ((Me.moonset - Me.moonrise + 24) % 24),
        "#eef4ff",
        !0,
      ),
        d((c - Me.sunrise) / (Me.sunset - Me.sunrise), "#fff0a8", !1));
      for (let h = 0; h < mi; h++) {
        const g = Math.round(
          Math.max(
            7 - Math.abs(h - 5),
            4 - Math.abs(h - 15),
            6 - Math.abs(h - 29),
          ),
        );
        ((i.fillStyle = l < 0.5 ? "#232853" : "#6387a6"),
          i.fillRect(h, Ra - 3 - g, 1, Math.max(0, g)),
          (i.fillStyle = l < 0.5 ? "#202146" : "#345d56"),
          i.fillRect(h, Ra - 3 - ((h * 53) % 3), 1, 4));
      }
      ((i.fillStyle = "#1b1626"),
        i.fillRect(0, Ra - 2, mi, 2),
        [
          [14, 6],
          [18, 9],
          [22, 6],
        ].forEach(([h, g]) => i.fillRect(h, Ra - g, 3, g)),
        i.fillRect(14, Ra - 4, 11, 3),
        (i.fillStyle = "#ffc450"),
        i.fillRect(19, Ra - 6, 1, 1));
    }, [c]),
    x.jsx("canvas", {
      ref: a,
      width: mi,
      height: Ra,
      className: "pixelated sky-dial",
      style: { width: mi * 2, height: Ra * 2 },
      "aria-hidden": !0,
    })
  );
}
const c5 = ne.memo(o5),
  r5 = [
    { id: "guard", label: "Guard", key: "Q" },
    { id: "attack", label: "Sword attack", key: "E" },
    { id: "heavy", label: "Heavy attack", key: "X" },
    { id: "dodge", label: "Dodge roll", key: "C" },
    { id: "royal", label: "Royal Strike", key: "R" },
  ];
function u5({ game: c, state: a }) {
  const i = () => c()?.guard(!1),
    l = {
      onPointerDown: (u) => {
        u.button === 0 &&
          (u.currentTarget.setPointerCapture(u.pointerId), c()?.guard(!0));
      },
      onPointerCancel: i,
      onPointerUp: i,
      onLostPointerCapture: i,
      onKeyDown: (u) => {
        (u.key === " " || u.key === "Enter") && c()?.guard(!0);
      },
      onKeyUp: (u) => {
        (u.key === " " || u.key === "Enter") && i();
      },
      onContextMenu: (u) => u.preventDefault(),
      onBlur: i,
    },
    o = Math.max(0, Math.min(100, (a.hp / Math.max(1, a.maxHp)) * 100)),
    r = Math.max(
      0,
      Math.min(100, (a.stamina / Math.max(1, a.maxStamina)) * 100),
    );
  return x.jsxs("div", {
    className: "combat-cluster",
    children: [
      x.jsxs("div", {
        className: "plaque health-bar",
        role: "status",
        "aria-label": `Knight health ${a.hp} of ${a.maxHp}`,
        children: [
          x.jsx(_t, { name: "heart", scale: 2 }),
          x.jsx("span", {
            className: "hp-track",
            children: x.jsx("span", {
              className: `hp-fill ${o < 30 ? "low" : ""}`,
              style: { width: `${o}%` },
            }),
          }),
          x.jsx(et, {
            colour: a.dead ? "#ff8b78" : Rt,
            children: a.dead ? "Fallen" : `${a.hp}/${a.maxHp}`,
          }),
        ],
      }),
      x.jsxs("div", {
        className: "plaque stamina-bar",
        role: "status",
        "aria-label": `Stamina ${a.stamina} of ${a.maxStamina}`,
        children: [
          x.jsx(_t, { name: "bolt", scale: 2 }),
          x.jsx("span", {
            className: "hp-track",
            children: x.jsx("span", {
              className: `hp-fill stamina ${a.exhausted ? "low" : ""}`,
              style: { width: `${r}%` },
            }),
          }),
          x.jsx("span", {
            className: "combo-pips",
            "aria-label": `Combo ${a.combo} of 3`,
            children: [1, 2, 3].map((u) =>
              x.jsx("i", { className: a.combo >= u ? `lit p${u}` : "" }, u),
            ),
          }),
        ],
      }),
      x.jsx("nav", {
        className: "combat-bar",
        "aria-label": "Combat",
        children: r5.map(({ id: u, label: d, key: h }) => {
          const g = u === "royal" ? a.cooldown : 0;
          return x.jsxs(
            Nt,
            {
              label: `${d} (${h})${g ? ` ${Math.ceil(g)}s` : ""}`,
              className: `plaque action ${u}`,
              pressed: a.action === u,
              disabled:
                !!g ||
                a.dead ||
                (a.exhausted &&
                  (u === "heavy" || u === "dodge" || u === "royal")),
              ...(u === "guard"
                ? l
                : {
                    onClick: () =>
                      u === "dodge" ? c()?.dodge() : c()?.strike(u),
                  }),
              children: [
                x.jsx(_t, { name: u }),
                g > 0 &&
                  x.jsxs("span", {
                    className: "cooldown",
                    children: [
                      x.jsx(et, { children: `${Math.ceil(g)}s` }),
                      x.jsx("span", {
                        className: "cooldown-bar",
                        style: {
                          width: `${100 * (1 - g / Math.max(0.1, a.maxCooldown))}%`,
                        },
                      }),
                    ],
                  }),
                x.jsx("span", {
                  className: "shortcut",
                  children: x.jsx(et, { children: h }),
                }),
              ],
            },
            u,
          );
        }),
      }),
    ],
  });
}
function f5({ level: c, game: a }) {
  const i = ne.useRef(null);
  return (
    ne.useLayoutEffect(() => {
      a()?.previewCastle(i.current, c);
    }, [a, c]),
    x.jsx("canvas", {
      ref: i,
      className: "pixelated castle-preview",
      width: 160,
      height: 108,
      "aria-label": `${Vs[c - 1].name} preview`,
    })
  );
}
function on({ cost: c }) {
  const a = [];
  return (
    c.coins && a.push(["money", c.coins]),
    c.wood && a.push(["wood", c.wood]),
    c.stone && a.push(["stone", c.stone]),
    c.food && a.push(["food", c.food]),
    x.jsx("span", {
      className: "cost-pills",
      children: a.map(([i, l]) =>
        x.jsxs(
          "span",
          {
            className: "cost-chip",
            children: [
              x.jsx(_t, { name: i, scale: 1 }),
              x.jsx(et, { scale: 1, colour: Rt, children: String(l) }),
            ],
          },
          i,
        ),
      ),
    })
  );
}
function h5({ game: c, state: a }) {
  const { level: i, near: l, coins: o, building: r } = a,
    u = Vs[i - 1],
    d = Vs[i],
    h = Math.max(0, (u.cost ?? 0) - o),
    g = !r && !!d && !h && l;
  return x.jsxs("div", {
    className: "upgrade-content flex flex-col items-center gap-2.5",
    children: [
      x.jsx(f5, { game: c, level: d ? i + 1 : i }),
      x.jsx(et, { children: d ? `Lv. ${i + 1} ${d.name}` : "Maximum level" }),
      d &&
        x.jsxs(x.Fragment, {
          children: [
            x.jsxs("div", {
              className: "price-row",
              children: [
                x.jsx(et, { children: "Cost" }),
                x.jsx(_t, { name: "money", scale: 1 }),
                x.jsx(et, { colour: Rt, children: String(u.cost) }),
                x.jsx("i", {}),
                x.jsx(et, { children: "Held" }),
                x.jsx(et, { colour: Rt, children: String(o) }),
              ],
            }),
            h > 0 &&
              x.jsx(et, {
                colour: "#ffb891",
                children: `Need ${h} more coins`,
              }),
          ],
        }),
      l
        ? d &&
          x.jsxs(Nt, {
            className: "inset-control primary w-full",
            label: `Upgrade to ${d.name} for ${u.cost} coins`,
            disabled: !g,
            onClick: () => c()?.upgrade(),
            children: [
              x.jsx(_t, { name: "hammer" }),
              x.jsx(et, { children: r ? "Building" : "Upgrade" }),
            ],
          })
        : x.jsxs(Nt, {
            label: "Run to gate",
            className: "inset-control primary w-full",
            onClick: () => c()?.runToGate(),
            children: [
              x.jsx(_t, { name: "knight" }),
              x.jsx(et, { children: "Run to gate" }),
            ],
          }),
    ],
  });
}
function d5({ game: c, state: a }) {
  const i = c(),
    l = a.pop >= a.maxPop;
  return x.jsxs("div", {
    className: "flex flex-col gap-2",
    children: [
      x.jsxs("div", {
        className: "flex items-center justify-between pb-1",
        children: [
          x.jsx(et, { children: `Pop ${a.pop}/${a.maxPop}` }),
          l &&
            x.jsx(et, {
              scale: 1,
              colour: "#ffb891",
              children: "Build Farms/Castle",
            }),
        ],
      }),
      P3.map((o) => {
        const r = _e[o],
          u = i ? i.resources.canAfford(r.cost) : !1,
          d = !l && u;
        return x.jsxs(
          "div",
          {
            className: "list-row",
            children: [
              x.jsxs("div", {
                className: "flex flex-col gap-1",
                children: [
                  x.jsx("div", {
                    className: "flex items-center gap-2",
                    children: x.jsx(et, {
                      colour: Rt,
                      children: `${r.label} (${a.roles[o]})`,
                    }),
                  }),
                  x.jsx(et, { scale: 1, children: r.desc }),
                  x.jsx(on, { cost: r.cost }),
                ],
              }),
              x.jsx(Nt, {
                className: "inset-control primary px-3",
                label: `Recruit ${r.label}`,
                disabled: !d,
                onClick: () => i?.recruit(o),
                children: x.jsx(et, { scale: 1, children: "Hire" }),
              }),
            ],
          },
          o,
        );
      }),
    ],
  });
}
const m5 = [
  { key: "sword", label: "Sword", icon: "attack" },
  { key: "shield", label: "Shield", icon: "guard" },
  { key: "armor", label: "Armor", icon: "knight" },
  { key: "mastery", label: "Royal", icon: "royal" },
];
function g5({ game: c, state: a }) {
  const i = c();
  return x.jsxs("div", {
    className: "flex flex-col gap-2",
    children: [
      x.jsxs("div", {
        className: "flex items-center justify-between pb-1",
        children: [
          x.jsx(et, { children: `HP ${a.hp}/${a.maxHp}` }),
          x.jsx(et, {
            scale: 1,
            colour: a.workshopLevel > 0 ? Rt : "#ffb891",
            children:
              a.workshopLevel > 0
                ? `Workshop Lv.${a.workshopLevel}`
                : "Build Workshop",
          }),
        ],
      }),
      m5.map(({ key: l, label: o, icon: r }) => {
        const u = a.gear[l],
          d = _u[l][u],
          h = _u[l][u + 1],
          g = h ? a.workshopLevel < h.workshop : !1,
          y = h && i ? i.resources.canAfford(h.cost) : !1;
        return x.jsxs(
          "div",
          {
            className: "list-row",
            children: [
              x.jsxs("div", {
                className: "flex flex-col gap-1",
                children: [
                  x.jsxs("div", {
                    className: "flex items-center gap-1.5",
                    children: [
                      x.jsx(_t, { name: r, scale: 1 }),
                      x.jsx(et, { colour: Rt, children: `${o}: ${d.name}` }),
                    ],
                  }),
                  x.jsx(et, {
                    scale: 1,
                    children: h ? `Next: ${h.desc}` : `Max (${d.desc})`,
                  }),
                  h &&
                    (g
                      ? x.jsx(et, {
                          scale: 1,
                          colour: "#ffb891",
                          children: `Needs Workshop Lv.${h.workshop}`,
                        })
                      : x.jsx(on, { cost: h.cost })),
                ],
              }),
              h &&
                x.jsx(Nt, {
                  className: "inset-control primary px-2.5",
                  label: `Upgrade ${o} to ${h.name}`,
                  disabled: g || !y,
                  onClick: () => i?.upgradeGear(l),
                  children: x.jsx(et, { scale: 1, children: "Forge" }),
                }),
            ],
          },
          l,
        );
      }),
    ],
  });
}
function p5({ game: c, state: a }) {
  const i = Vs[a.level - 1];
  return x.jsxs("section", {
    className: "plaque popover upgrade-menu",
    role: "dialog",
    "aria-label": "Kingdom management",
    children: [
      x.jsxs("header", {
        className: "menu-title",
        children: [
          x.jsx(et, {
            colour: Rt,
            children:
              a.tab === "castle"
                ? `Lv. ${a.level} ${i.name}`
                : a.tab === "people"
                  ? "Villagers"
                  : "Knight Gear",
          }),
          x.jsx(Nt, {
            label: "Close castle upgrades",
            icon: "close",
            onClick: () => c()?.closePanel(),
          }),
        ],
      }),
      x.jsx("div", {
        className: "tab-row",
        role: "tablist",
        "aria-label": "Kingdom tabs",
        children: ["castle", "people", "knight"].map((l) =>
          x.jsx(
            Nt,
            {
              role: "tab",
              "aria-selected": a.tab === l,
              pressed: a.tab === l,
              className: "inset-control tab-btn",
              label: `${l} tab`,
              onClick: () => c()?.setTab(l),
              children: x.jsx(et, {
                scale: 2,
                colour: a.tab === l ? Rt : void 0,
                children:
                  l === "castle"
                    ? "Castle"
                    : l === "people"
                      ? "People"
                      : "Knight",
              }),
            },
            l,
          ),
        ),
      }),
      a.tab === "castle" && x.jsx(h5, { game: c, state: a }),
      a.tab === "people" && x.jsx(d5, { game: c, state: a }),
      a.tab === "knight" && x.jsx(g5, { game: c, state: a }),
    ],
  });
}
function b5({ game: c, state: a }) {
  const i = Vs[a.level - 1].cost,
    l = i !== null && a.coins >= i;
  return x.jsxs("section", {
    "aria-label": "Kingdom",
    children: [
      x.jsxs(Nt, {
        className: "plaque kingdom-toggle",
        "aria-expanded": a.panel === "upgrade",
        label: `Castle level ${a.level}. ${a.coins} coins. ${a.wood} wood. ${a.stone} stone. ${a.food} food. Population ${a.pop}/${a.maxPop}. Castle upgrades (U)`,
        onClick: () => c()?.togglePanel("upgrade"),
        children: [
          x.jsxs(
            "span",
            {
              className: "wallet",
              "aria-live": "polite",
              children: [
                x.jsx(_t, { name: "money" }),
                x.jsx(et, { colour: Rt, children: String(a.coins) }),
              ],
            },
            a.coins,
          ),
          x.jsx("i", { className: "rule res-rule" }),
          x.jsxs("span", {
            className: "res-strip",
            "aria-label": "Resources",
            children: [
              x.jsxs("span", {
                className: "res-item",
                title: `Wood ${a.wood}/${a.caps.wood}`,
                children: [
                  x.jsx(_t, { name: "wood", scale: 2 }),
                  x.jsx(et, { children: String(a.wood) }),
                ],
              }),
              x.jsxs("span", {
                className: "res-item",
                title: `Stone ${a.stone}/${a.caps.stone}`,
                children: [
                  x.jsx(_t, { name: "stone", scale: 2 }),
                  x.jsx(et, { children: String(a.stone) }),
                ],
              }),
              x.jsxs("span", {
                className: "res-item",
                title: `Food ${a.food}/${a.caps.food}`,
                children: [
                  x.jsx(_t, { name: "food", scale: 2 }),
                  x.jsx(et, { children: String(a.food) }),
                ],
              }),
              x.jsxs("span", {
                className: "res-item",
                title: `Population ${a.pop}/${a.maxPop}`,
                children: [
                  x.jsx(_t, { name: "pop", scale: 2 }),
                  x.jsx(et, { children: `${a.pop}/${a.maxPop}` }),
                ],
              }),
            ],
          }),
          x.jsx("i", { className: "rule" }),
          x.jsxs("span", {
            className: "level",
            children: [
              x.jsx(_t, { name: "tower" }),
              x.jsx(et, { children: `Lv. ${a.level}` }),
              l &&
                x.jsx("span", {
                  className: "ready-arrow",
                  children: x.jsx(_t, { name: "up", scale: 1 }),
                }),
            ],
          }),
        ],
      }),
      a.panel === "upgrade" && x.jsx(p5, { state: a, game: c }),
    ],
  });
}
const Yd = {
  farm: "food",
  lumber: "wood",
  quarry: "stone",
  archerTower: "bow",
  guardPost: "guard",
  storage: "tower",
  workshop: "hammer",
  wall: "wall",
};
function y5({ game: c, state: a }) {
  const i = c();
  if (a.panel !== "site" || !a.selectedSiteId || !i) return null;
  const l = i.buildings.siteById(a.selectedSiteId);
  if (!l) return null;
  const o = i.buildings.atSite(l.id);
  if (!o) {
    const w = [...l.allowed].sort((T, D) =>
      T === l.recommended ? -1 : D === l.recommended ? 1 : 0,
    );
    return x.jsxs("section", {
      className: "plaque popover site-menu",
      role: "dialog",
      "aria-label": "Build structure",
      children: [
        x.jsxs("header", {
          className: "menu-title",
          children: [
            x.jsx(et, {
              colour: Rt,
              children: l.side === "west" ? "West Plot" : "East Plot",
            }),
            x.jsx(Nt, {
              label: "Close build panel",
              icon: "close",
              onClick: () => i.closePanel(),
            }),
          ],
        }),
        x.jsx("div", {
          className: "site-list flex flex-col gap-2",
          children: w.map((T) => {
            const D = ke[T],
              B = D.levels[0],
              A = i.resources.canAfford(B.cost);
            return x.jsxs(
              "div",
              {
                className: "list-row",
                children: [
                  x.jsxs("div", {
                    className: "flex flex-col gap-1",
                    children: [
                      x.jsxs("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                          x.jsx(_t, { name: Yd[T], scale: 1 }),
                          x.jsx(et, {
                            colour: T === l.recommended ? Rt : void 0,
                            children: D.label,
                          }),
                        ],
                      }),
                      x.jsx(et, { scale: 1, children: B.summary }),
                      x.jsx(on, { cost: B.cost }),
                    ],
                  }),
                  x.jsx(Nt, {
                    className: "inset-control primary px-2.5",
                    label: `Build ${D.label}`,
                    disabled: !A,
                    onClick: () => i.buildAt(l.id, T),
                    children: x.jsx(et, { scale: 1, children: "Build" }),
                  }),
                ],
              },
              T,
            );
          }),
        }),
      ],
    });
  }
  const r = ke[o.kind],
    u = r.levels[o.level - 1],
    d = r.levels[o.level],
    h = i.buildings.repairCost(o),
    g = o.ruined || o.hp < o.maxHp,
    y = g && i.resources.canAfford(h),
    b = !o.ruined && o.progress >= 1 && !!d && i.resources.canAfford(d.cost),
    p = i.villagers.assignedCount(o.siteId),
    M = r.role,
    k =
      M &&
      !o.ruined &&
      o.progress >= 1 &&
      a.pop < a.maxPop &&
      i.resources.canAfford(_e[M].cost);
  return x.jsxs("section", {
    className: "plaque popover site-menu",
    role: "dialog",
    "aria-label": `${r.label} info`,
    children: [
      x.jsxs("header", {
        className: "menu-title",
        children: [
          x.jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              x.jsx(_t, { name: Yd[o.kind], scale: 1 }),
              x.jsx(et, { colour: Rt, children: `Lv.${o.level} ${u.name}` }),
            ],
          }),
          x.jsx(Nt, {
            label: "Close building info",
            icon: "close",
            onClick: () => i.closePanel(),
          }),
        ],
      }),
      x.jsxs("div", {
        className: "flex flex-col gap-2.5",
        children: [
          x.jsxs("div", {
            className: "flex items-center justify-between",
            children: [
              x.jsx(et, {
                scale: 1,
                children: o.ruined
                  ? "Destroyed"
                  : o.progress < 1
                    ? `Building ${Math.round(o.progress * 100)}%`
                    : u.summary,
              }),
              x.jsx(et, {
                scale: 1,
                colour: o.hp < o.maxHp * 0.4 ? "#ff8b78" : Rt,
                children: `HP ${Math.round(o.hp)}/${o.maxHp}`,
              }),
            ],
          }),
          u.slots > 0 &&
            M &&
            x.jsxs("div", {
              className: "list-row",
              children: [
                x.jsxs("div", {
                  className: "flex flex-col gap-1",
                  children: [
                    x.jsx(et, {
                      scale: 1,
                      children: `${_e[M].label}s: ${p}/${u.slots}`,
                    }),
                    x.jsx(on, { cost: _e[M].cost }),
                  ],
                }),
                x.jsx(Nt, {
                  className: "inset-control px-2.5",
                  label: `Hire ${_e[M].label}`,
                  disabled: !k,
                  onClick: () => i.recruit(M),
                  children: x.jsx(et, { scale: 1, children: "Hire" }),
                }),
              ],
            }),
          g &&
            x.jsxs("div", {
              className: "list-row",
              children: [
                x.jsxs("div", {
                  className: "flex flex-col gap-1",
                  children: [
                    x.jsx(et, {
                      scale: 1,
                      colour: "#ffb891",
                      children: o.ruined ? "Rebuild ruins" : "Repair structure",
                    }),
                    x.jsx(on, { cost: h }),
                  ],
                }),
                x.jsx(Nt, {
                  className: "inset-control primary px-2.5",
                  label: `Repair ${r.label}`,
                  disabled: !y,
                  onClick: () => i.repairBuilding(o.siteId),
                  children: x.jsx(et, {
                    scale: 1,
                    children: o.ruined ? "Rebuild" : "Repair",
                  }),
                }),
              ],
            }),
          d &&
            !o.ruined &&
            x.jsxs("div", {
              className: "list-row",
              children: [
                x.jsxs("div", {
                  className: "flex flex-col gap-1",
                  children: [
                    x.jsx(et, {
                      scale: 1,
                      colour: Rt,
                      children: `Next: ${d.name}`,
                    }),
                    x.jsx(et, { scale: 1, children: d.summary }),
                    x.jsx(on, { cost: d.cost }),
                  ],
                }),
                x.jsx(Nt, {
                  className: "inset-control primary px-2.5",
                  label: `Upgrade ${r.label} to ${d.name}`,
                  disabled: !b,
                  onClick: () => i.upgradeBuilding(o.siteId),
                  children: x.jsx(et, { scale: 1, children: "Upgrade" }),
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
const s2 = (c, a) => Math.max(0, Math.min(100, (c / Math.max(1, a)) * 100));
function v5(c) {
  const a = c.raid;
  if (a.boss) return { label: "Extreme", colour: "#ff5a3a" };
  const i =
    a.remaining +
    (a.siegeType === "heavy" ||
    a.siegeType === "commander" ||
    a.siegeType === "abyssal"
      ? 6
      : 0);
  return i >= 14
    ? { label: "Severe", colour: "#ff7659" }
    : i >= 7
      ? { label: "High", colour: "#ffb04a" }
      : { label: "Low", colour: "#a6e06a" };
}
function M5({ state: c }) {
  const a = c.survival,
    i = c.raid.phase !== "calm";
  if (!i && a.castleHp >= a.castleMax) return null;
  const l = s2(a.castleHp, a.castleMax),
    o = v5(c);
  return x.jsxs("div", {
    className: "plaque kingdom-status",
    role: "status",
    "aria-label": `Castle integrity ${a.castleHp} of ${a.castleMax}`,
    children: [
      x.jsx(_t, { name: "castle", scale: 2 }),
      x.jsx("span", {
        className: "hp-track wide",
        children: x.jsx("span", {
          className: `hp-fill castle ${l < 30 ? "low" : ""}`,
          style: { width: `${l}%` },
        }),
      }),
      x.jsx(et, {
        colour: l < 30 ? "#ff8b78" : Rt,
        children: `${a.castleHp}/${a.castleMax}`,
      }),
      x.jsx("span", { className: "status-sep" }),
      x.jsx(_t, { name: "pop", scale: 1 }),
      x.jsx(et, { scale: 1, children: `${a.civilian}%` }),
      x.jsx(_t, { name: "guard", scale: 1 }),
      x.jsx(et, { scale: 1, children: `${a.soldier}%` }),
      i &&
        x.jsxs(x.Fragment, {
          children: [
            x.jsx("span", { className: "status-sep" }),
            x.jsx(et, {
              scale: 1,
              colour: o.colour,
              children: `Threat ${o.label}`,
            }),
          ],
        }),
    ],
  });
}
function k5({ state: c }) {
  const a = c.raid.boss;
  if (!a) return null;
  const i = [
      "",
      "I The Destroyer",
      "II The Burning Core",
      "III The Last Inferno",
    ],
    l = s2(a.hp, a.maxHp);
  return x.jsxs("div", {
    className: "plaque boss-bar",
    role: "status",
    "aria-label": `${a.name} ${a.hp} of ${a.maxHp}`,
    children: [
      x.jsx(et, { colour: "#ff9884", children: a.name }),
      x.jsxs("span", {
        className: "boss-track",
        children: [
          x.jsx("span", { className: "boss-fill", style: { width: `${l}%` } }),
          x.jsx("i", { style: { left: "65%" } }),
          x.jsx("i", { style: { left: "30%" } }),
        ],
      }),
      x.jsx(et, {
        scale: 1,
        colour: Rt,
        children: `Phase ${i[a.phase] ?? a.phase}`,
      }),
    ],
  });
}
function w5(c) {
  const a = c.raid.siegeType;
  return a ? Zd[a] : "";
}
const S5 = ["story", "kingdom", "infernal"],
  x5 = {
    story: "Gentler sieges, faster recovery",
    kingdom: "Balanced survival",
    infernal: "Bigger sieges, slower recovery",
  };
function i2({ game: c, state: a }) {
  return x.jsxs("div", {
    className: "difficulty",
    role: "group",
    "aria-label": "Difficulty",
    children: [
      S5.map((i) =>
        x.jsx(
          Nt,
          {
            label: `${We[i].label} difficulty`,
            className: "inset-control diff-pick",
            pressed: a.survival.difficulty === i,
            onClick: () => c()?.setDifficulty(i),
            children: x.jsx(et, {
              colour: a.survival.difficulty === i ? Rt : void 0,
              children: We[i].label,
            }),
          },
          i,
        ),
      ),
      x.jsx(et, { scale: 1, children: x5[a.survival.difficulty] }),
    ],
  });
}
function T5({ game: c, state: a }) {
  return x.jsxs("div", {
    className: "guide-note settings-extra",
    children: [
      x.jsx(et, { colour: Rt, children: "Difficulty" }),
      x.jsx(i2, { game: c, state: a }),
      x.jsxs("div", {
        className: "flex gap-2",
        children: [
          x.jsx(Nt, {
            label: "Toggle screen shake",
            className: "inset-control grow",
            pressed: a.survival.shake,
            onClick: () => c()?.setShake(!a.survival.shake),
            children: x.jsx(et, {
              children: a.survival.shake ? "Shake on" : "Shake off",
            }),
          }),
          x.jsx(Nt, {
            label: "Save game now",
            className: "inset-control grow",
            onClick: () => c()?.saveNow(),
            children: x.jsx(et, { children: "Save now" }),
          }),
        ],
      }),
      x.jsx(et, {
        scale: 1,
        children: `Milestones ${a.survival.milestones.length}/${Xo.length}`,
      }),
    ],
  });
}
function A5({ game: c, state: a }) {
  return a.menu
    ? x.jsx("div", {
        className: "overlay menu-overlay",
        role: "dialog",
        "aria-label": "Emberwatch main menu",
        children: x.jsxs("div", {
          className: "plaque overlay-card",
          children: [
            x.jsx(et, { scale: 4, colour: "#ff9884", children: "Emberwatch" }),
            x.jsx(et, { colour: Rt, children: "The Age of Darkness" }),
            x.jsx(et, {
              scale: 1,
              children:
                "Hold the kingdom. Close the rifts. Survive until dawn.",
            }),
            x.jsx(i2, { game: c, state: a }),
            x.jsxs("div", {
              className: "overlay-actions",
              children: [
                x.jsxs(Nt, {
                  label: a.hasSave ? "Continue kingdom" : "Begin kingdom",
                  className: "plaque overlay-button ready",
                  onClick: () => c()?.startGame(),
                  children: [
                    x.jsx(_t, { name: "play", colour: Rt }),
                    x.jsx(et, {
                      colour: Rt,
                      children: a.hasSave ? "Continue" : "Begin",
                    }),
                  ],
                }),
                a.hasSave &&
                  x.jsxs(Nt, {
                    label: "New kingdom (old save is backed up)",
                    className: "plaque overlay-button",
                    onClick: () => {
                      c()?.newKingdom();
                    },
                    children: [
                      x.jsx(_t, { name: "hammer" }),
                      x.jsx(et, { children: "New Kingdom" }),
                    ],
                  }),
              ],
            }),
            x.jsx(et, {
              scale: 1,
              children:
                "Tap to walk / E sword / X heavy / C dodge / Q guard / R royal strike",
            }),
          ],
        }),
      })
    : null;
}
function E5({ game: c, state: a }) {
  const i = a.survival;
  if (!i.defeated) return null;
  const l = [
    ["Nights survived", String(i.stats.nights)],
    ["Demons defeated", String(i.stats.demons)],
    ["Coins collected", String(i.stats.coins)],
    ["Buildings constructed", String(i.stats.buildings)],
    ["Commanders faced", String(i.stats.commanders)],
    ["Boss victories", String(i.stats.bosses)],
    ["Milestones", `${i.milestones.length}/${Xo.length}`],
  ];
  return x.jsx("div", {
    className: `overlay defeat-overlay ${i.summaryReady ? "shown" : ""}`,
    role: "dialog",
    "aria-label": "The kingdom has fallen",
    children:
      i.summaryReady &&
      x.jsxs("div", {
        className: "plaque overlay-card",
        children: [
          x.jsx(et, {
            scale: 3,
            colour: "#ff7659",
            children: "The Kingdom Has Fallen",
          }),
          x.jsx(et, {
            scale: 1,
            children:
              "The castle walls are ash. Your saved kingdom was not touched.",
          }),
          x.jsx("div", {
            className: "summary",
            children: l.map(([o, r]) =>
              x.jsxs(
                "div",
                {
                  className: "flex justify-between gap-6 py-1",
                  children: [
                    x.jsx(et, { children: o }),
                    x.jsx(et, { colour: Rt, children: r }),
                  ],
                },
                o,
              ),
            ),
          }),
          x.jsxs("div", {
            className: "overlay-actions",
            children: [
              x.jsxs(Nt, {
                label: "Reload latest save",
                className: "plaque overlay-button ready",
                onClick: () => c()?.reloadLatest(),
                children: [
                  x.jsx(_t, { name: "follow", colour: Rt }),
                  x.jsx(et, { colour: Rt, children: "Reload Save" }),
                ],
              }),
              x.jsxs(Nt, {
                label: "Restart kingdom (old save is backed up)",
                className: "plaque overlay-button",
                onClick: () => {
                  c()?.newKingdom();
                },
                children: [
                  x.jsx(_t, { name: "hammer" }),
                  x.jsx(et, { children: "Restart" }),
                ],
              }),
              x.jsxs(Nt, {
                label: "Return to main menu",
                className: "plaque overlay-button",
                onClick: () => c()?.toMenu(),
                children: [
                  x.jsx(_t, { name: "castle" }),
                  x.jsx(et, { children: "Main Menu" }),
                ],
              }),
            ],
          }),
        ],
      }),
  });
}
function R5({ game: c, state: a }) {
  const i = a.panel === "time",
    l = Go.find((r) => r.id === a.stage).label,
    o = l5(a.hour);
  return x.jsxs("section", {
    "aria-label": "Time of day",
    children: [
      x.jsxs(Nt, {
        className: "plaque time-toggle",
        label: `${l} ${o}. ${i ? "Hide" : "Show"} time controls`,
        "aria-expanded": i,
        onClick: () => c()?.togglePanel("time"),
        children: [
          x.jsx(c5, { hour: a.hour }),
          x.jsx("span", {
            className: "compact-stage",
            children: x.jsx(_t, { name: a.stage }),
          }),
          x.jsxs("span", {
            className: "clock-info",
            children: [
              x.jsx("span", {
                className: "clock-time",
                children: x.jsx(et, { children: `${o}` }),
              }),
              x.jsx("span", {
                className: "clock-stage",
                children: x.jsx(et, {
                  colour: Rt,
                  children: a.paused
                    ? "Paused"
                    : a.speed > 1
                      ? `D${a.day} ${a.speed}x`
                      : `D${a.day} ${l}`,
                }),
              }),
            ],
          }),
          x.jsx("span", {
            className: `disclosure ${i ? "flipped" : ""}`,
            children: x.jsx(_t, { name: "down", scale: 1, colour: Rt }),
          }),
        ],
      }),
      i &&
        x.jsxs("div", {
          className: "plaque popover time-menu",
          "aria-label": "Time controls",
          children: [
            x.jsxs("div", {
              className: "flex justify-between gap-2 pb-2",
              children: [
                x.jsxs(Nt, {
                  className: "inset-control grow",
                  label: a.paused ? "Resume time (P)" : "Pause time (P)",
                  pressed: a.paused,
                  onClick: () => c()?.togglePause(),
                  children: [
                    x.jsx(_t, {
                      name: a.paused ? "play" : "pause",
                      colour: Rt,
                    }),
                    x.jsx(et, { children: a.paused ? "Resume" : "Pause" }),
                  ],
                }),
                x.jsxs(Nt, {
                  label: `Time speed ${a.speed}x. Change speed`,
                  className: "inset-control grow",
                  onClick: () => c()?.cycleSpeed(),
                  children: [
                    x.jsx(et, { children: "Speed" }),
                    x.jsx(et, { colour: Rt, children: `${a.speed}x` }),
                  ],
                }),
              ],
            }),
            x.jsx("div", {
              className: "grid grid-cols-2",
              role: "group",
              "aria-label": "Preview a time of day",
              children: Go.map((r) =>
                x.jsxs(
                  Nt,
                  {
                    className: "stage-pick",
                    label: `Preview ${r.label.toLowerCase()}`,
                    pressed: a.stage === r.id,
                    onClick: () => c()?.preview(r.id),
                    children: [
                      x.jsx(_t, { name: r.id }),
                      x.jsx(et, {
                        colour: a.stage === r.id ? Rt : void 0,
                        children: r.label,
                      }),
                    ],
                  },
                  r.id,
                ),
              ),
            }),
          ],
        }),
    ],
  });
}
function Vd({ game: c, state: a }) {
  const i = a.muted ? 0 : a.volume;
  return x.jsxs("div", {
    className: "volume",
    children: [
      x.jsx("span", {
        className: "volume-track",
        "aria-hidden": !0,
        children: x.jsx("span", { style: { width: `${i * 100}%` } }),
      }),
      x.jsx("input", {
        type: "range",
        min: 0,
        max: 100,
        step: 5,
        value: Math.round(i * 100),
        "aria-label": "Volume",
        title: "Volume",
        className: "pixel-range",
        onChange: (l) => c()?.setVolume(Number(l.target.value) / 100),
      }),
    ],
  });
}
const C5 = [
  ["Walk / Run", "Tap / Twice"],
  ["Camera", "Drag / A D"],
  ["Zoom", "Wheel / Pinch"],
  ["Guard", "Hold Q"],
  ["Sword / Royal", "E / R"],
  ["Kingdom / Build", "U / B"],
  ["Knight / Follow", "K / F"],
  ["Time / Sound", "P / M"],
  ["Heavy / Dodge", "X / C"],
];
function D5({ game: c, state: a }) {
  const i = a.muted || a.volume === 0,
    l = a.panel === "help";
  return x.jsxs("section", {
    className: "settings flex items-center",
    "aria-label": "Sound and controls",
    children: [
      x.jsxs("div", {
        className: "plaque sound-panel flex items-center",
        children: [
          x.jsx(Nt, {
            label: i ? "Unmute (M)" : "Mute (M)",
            pressed: i,
            icon: i ? "muted" : "sound",
            onClick: () => c()?.setMuted(!i),
          }),
          x.jsx(Vd, { game: c, state: a }),
        ],
      }),
      x.jsx(Nt, {
        className: "plaque guide-toggle",
        label: "Controls (H)",
        icon: "help",
        "aria-expanded": l,
        onClick: () => c()?.togglePanel("help"),
      }),
      l &&
        x.jsxs("aside", {
          className: "plaque popover guide-menu",
          "aria-label": "Controls guide",
          children: [
            x.jsxs("header", {
              className: "menu-title",
              children: [
                x.jsx(et, { colour: Rt, children: "Controls" }),
                x.jsx(Nt, {
                  label: "Close controls",
                  icon: "close",
                  onClick: () => c()?.closePanel(),
                }),
              ],
            }),
            x.jsxs("div", {
              className: "guide-volume",
              children: [
                x.jsx(et, { children: "Volume" }),
                x.jsx(Vd, { game: c, state: a }),
              ],
            }),
            C5.map(([o, r]) =>
              x.jsxs(
                "div",
                {
                  className: "flex items-center justify-between py-1.5 gap-3",
                  children: [
                    x.jsx(et, { children: o }),
                    x.jsx(et, { colour: Rt, children: r }),
                  ],
                },
                o,
              ),
            ),
            x.jsxs("div", {
              className: "guide-note",
              children: [
                x.jsx(et, { children: "Tap plots to build & repair." }),
                x.jsx(et, { children: "Defend walls at night." }),
              ],
            }),
            x.jsx(T5, { game: c, state: a }),
          ],
        }),
    ],
  });
}
function N5({ game: c, state: a }) {
  const i = (o) => ({
      onPointerDown: (r) => {
        (r.currentTarget.setPointerCapture(r.pointerId), c()?.steer(o));
      },
      onPointerUp: () => c()?.steer(0),
      onPointerCancel: () => c()?.steer(0),
      onLostPointerCapture: () => c()?.steer(0),
      onKeyDown: (r) => {
        (r.key === " " || r.key === "Enter") && c()?.steer(o);
      },
      onKeyUp: (r) => {
        (r.key === " " || r.key === "Enter") && c()?.steer(0);
      },
      onBlur: () => c()?.steer(0),
    }),
    l = a.panel === "camera";
  return x.jsxs("nav", {
    className: "plaque camera-bar",
    "aria-label": "Camera",
    children: [
      x.jsx(Nt, { label: "Move view left (A)", icon: "left", ...i(-1) }),
      x.jsx(Nt, {
        label: "Camera tools",
        className: "camera-toggle",
        icon: "camera",
        "aria-expanded": l,
        onClick: () => c()?.togglePanel("camera"),
      }),
      x.jsxs("div", {
        className: `camera-tools ${l ? "expanded" : ""}`,
        children: [
          x.jsx(Nt, {
            label: "Zoom out (S)",
            icon: "minus",
            disabled: !a.canZoomOut,
            onClick: () => c()?.zoom(-1),
          }),
          x.jsx("i", { className: "rule" }),
          x.jsx(Nt, {
            label: "View castle (Home)",
            icon: "castle",
            onClick: () => c()?.home(),
          }),
          x.jsx(Nt, {
            label: "Return to knight (K)",
            icon: "knight",
            onClick: () => c()?.returnToKnight(),
          }),
          x.jsx(Nt, {
            label: a.follow ? "Stop following knight (F)" : "Follow knight (F)",
            icon: "follow",
            pressed: a.follow,
            onClick: () => c()?.toggleFollow(),
          }),
          x.jsx("i", { className: "rule" }),
          x.jsx(Nt, {
            label: "Zoom in (W)",
            icon: "plus",
            disabled: !a.canZoomIn,
            onClick: () => c()?.zoom(1),
          }),
        ],
      }),
      x.jsx(Nt, { label: "Move view right (D)", icon: "right", ...i(1) }),
    ],
  });
}
function O5() {
  const c = ne.useRef(null),
    a = ne.useRef(null),
    i = ne.useRef(null),
    l = ne.useRef(null),
    [o, r] = ne.useState(Lu),
    [u, d] = ne.useState("Upgrade"),
    [h, g] = ne.useState(!1),
    [y, b] = ne.useState(!1),
    [p, M] = ne.useState(!0),
    k = ne.useCallback(() => l.current, []);
  (ne.useLayoutEffect(s5, []),
    ne.useEffect(() => {
      const _ = new a5(c.current, r, (L) => {
        i.current = L;
        const R = a.current;
        if (!R || !L) {
          b(!1);
          return;
        }
        ((R.style.left = `${L.x}px`), (R.style.top = `${L.y}px`));
        const E = L.x > 575 && L.x < innerWidth - 350 ? 80 : 150,
          j = L.x >= 72 && L.x <= innerWidth - 72 && L.y >= E;
        ((R.style.visibility = j ? "visible" : "hidden"),
          d(L.label),
          g(L.ready),
          b(j));
      });
      ((l.current = _),
        location.hash === "#test" && Object.assign(window, { emberwatch: _ }));
      const V = window.setTimeout(() => M(!1), 7500);
      return () => {
        (window.clearTimeout(V), _.destroy());
      };
    }, []));
  const w = () => {
      const _ = i.current;
      _ &&
        (_.kind === "site" && _.siteId
          ? k()?.inspectSite(_.siteId)
          : k()?.togglePanel("upgrade", "castle"));
    },
    T = o.raid,
    D = T.phase !== "calm",
    B = {
      trembling: "THE GROUND IS TREMBLING",
      opening: "INFERNAL RIFTS ARE OPENING",
      emerging: "THE DEMONS ARE EMERGING",
      defend: "DEFEND THE KINGDOM",
      victory: "DAWN HAS ARRIVED",
    },
    A = {
      awakening: "STAGE I - AWAKENING",
      assault: "STAGE II - ASSAULT",
      siege: "STAGE III - SIEGE",
    };
  return x.jsxs("main", {
    className: "fixed inset-0 overflow-hidden bg-[#3f74b8]",
    onPointerDownCapture: () => M(!1),
    children: [
      x.jsx("canvas", {
        ref: c,
        className:
          "pixelated block h-full w-full cursor-pointer touch-none active:cursor-grabbing",
        "aria-label":
          "Emberwatch. Click ground to walk, double-click to run, drag to look around. Click plots to build, enemies to engage, or castle to manage the kingdom.",
      }),
      x.jsxs("button", {
        type: "button",
        className: `plaque pixel-button gate-pin ${h ? "ready" : ""}`,
        ref: a,
        title: u === "Upgrade" ? "Castle upgrades (U)" : `${u} (B)`,
        "aria-label": u === "Upgrade" ? "Upgrade castle (U)" : `Inspect ${u}`,
        hidden: !y || !!o.panel,
        onClick: w,
        children: [
          x.jsx(_t, { name: "hammer" }),
          x.jsx(et, { colour: Rt, children: u }),
          x.jsx("span", {
            className: "pin-point",
            children: x.jsx(_t, { name: "down", colour: Rt }),
          }),
        ],
      }),
      x.jsxs("div", {
        className: "hud hud-top",
        children: [
          x.jsxs("div", {
            className: "status flex items-center",
            children: [
              x.jsx(R5, { game: k, state: o }),
              x.jsx(b5, { game: k, state: o }),
              x.jsx(y5, { game: k, state: o }),
            ],
          }),
          x.jsx(D5, { game: k, state: o }),
        ],
      }),
      (D || o.notice) &&
        x.jsxs("div", {
          className: "banner-stack",
          role: "status",
          "aria-live": "polite",
          children: [
            D &&
              x.jsxs("div", {
                className: `plaque wave-banner ${T.phase === "defend" || T.phase === "emerging" ? "danger" : ""}`,
                children: [
                  x.jsx(_t, { name: "skull", scale: 1 }),
                  x.jsxs("span", {
                    className: "wave-text",
                    children: [
                      x.jsx(et, {
                        colour: T.phase === "victory" ? Rt : "#ff9884",
                        children: B[T.phase],
                      }),
                      x.jsx(et, {
                        scale: 1,
                        children: `Night ${T.night}${T.stage ? ` - ${A[T.stage]}` : ""} - Rifts ${T.riftsOpen} - Foes ${T.remaining}/${T.total}`,
                      }),
                      T.siegeType &&
                        x.jsx(et, { scale: 1, colour: Rt, children: w5(o) }),
                      T.warnings.length > 0 &&
                        x.jsx(et, {
                          scale: 1,
                          colour: "#ffd85a",
                          children: `WARNING: ${[...new Set(T.warnings.map((_) => (_.side === "west" ? "West" : "East")))].join(" + ")} rift${T.warnings.length > 1 ? "s" : ""} - ${T.warnings[0].label.toLowerCase()}`,
                        }),
                    ],
                  }),
                ],
              }),
            o.notice &&
              x.jsx("div", {
                className: "plaque notice-banner",
                children: x.jsx(et, { colour: Rt, children: o.notice }),
              }),
          ],
        }),
      x.jsx(M5, { game: k, state: o }),
      x.jsx(k5, { game: k, state: o }),
      x.jsxs("div", {
        className: "hud hud-bottom",
        children: [
          x.jsx(N5, { game: k, state: o }),
          p &&
            x.jsx("div", {
              className: "hint",
              children: x.jsx(et, {
                children:
                  "Click ground to move / Tap plots to build / Hold Q to guard",
              }),
            }),
          x.jsx(u5, { game: k, state: o }),
        ],
      }),
      x.jsx(A5, { game: k, state: o }),
      x.jsx(E5, { game: k, state: o }),
    ],
  });
}
_g.createRoot(document.getElementById("root")).render(
  x.jsx(ne.StrictMode, { children: x.jsx(O5, {}) }),
);
window.__emberwatch = { setWeather: wdSetWx, Qd, makeHuman: (r, a, i, v) => hsMake(dt, r, a, i, v).toSurface(), variants: hsVariants };
