/*
    ╔═══════════════════════════════════════════════════════════════════════════════════════════════════════════════╗
    ║                                                                                                               ║
    ║                     ██████╗██╗     ███████╗ █████╗ ███╗   ██╗███████╗██████╗     ████╗                        ║
    ║                    ██╔════╝██║     ██╔════╝██╔══██╗████╗  ██║██╔════╝██╔══██╗   ██╔═██╗                       ║
    ║                    ██║     ██║     █████╗  ███████║██╔██╗ ██║█████╗  ██║  ██║    ████╔╝██╗                    ║
    ║                    ██║     ██║     ██╔══╝  ██╔══██║██║╚██╗██║██╔══╝  ██║  ██║   ██╔═██╔═╝                     ║
    ║                    ╚██████╗███████╗███████╗██║  ██║██║ ╚████║███████╗██████╔╝   ╚████║██╗                     ║
    ║                     ╚═════╝╚══════╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝╚═════╝     ╚═══╝╚═╝                     ║
    ║                                                                                                               ║
    ║                                      ███████╗██╗██╗  ██╗███████╗██████╗                                       ║
    ║                                      ██╔════╝██║╚██╗██╔╝██╔════╝██╔══██╗                                      ║
    ║                                      █████╗  ██║ ╚███╔╝ █████╗  ██║  ██║                                      ║
    ║                                      ██╔══╝  ██║ ██╔██╗ ██╔══╝  ██║  ██║                                      ║
    ║                                      ██║     ██║██╔╝ ██╗███████╗██████╔╝                                      ║
    ║                                      ╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝╚═════╝                                       ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ║                                               ██████╗ ██╗   ██╗                                               ║
    ║                                               ██╔══██╗╚██╗ ██╔╝                                               ║
    ║                                               ██████╔╝ ╚████╔╝                                                ║
    ║                                               ██╔══██╗  ╚██╔╝                                                 ║
    ║                                               ██████╔╝   ██║                                                  ║
    ║                                               ╚═════╝    ╚═╝                                                  ║
    ║                                                                                                               ║
    ║                             ███████╗ ██████╗ ██╗  ██╗██╗   ██╗    █████╗ ██╗                                  ║
    ║                             ██╔════╝██╔═══██╗╚██╗██╔╝╚██╗ ██╔╝   ██╔══██╗██║                                  ║
    ║                             █████╗  ██║   ██║ ╚███╔╝  ╚████╔╝    ███████║██║                                  ║
    ║                             ██╔══╝  ██║   ██║ ██╔██╗   ╚██╔╝     ██╔══██║██║                                  ║
    ║                             ██║     ╚██████╔╝██╔╝ ██╗   ██║   ██╗██║  ██║███████╗                             ║
    ║                             ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝╚═╝  ╚═╝╚══════╝                             ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ║                     ██████╗  ██████╗ ███████╗████████╗███████╗██████╗    ██████╗ ██╗   ██╗                    ║
    ║                     ██╔══██╗██╔═══██╗██╔════╝╚══██╔══╝██╔════╝██╔══██╗   ██╔══██╗╚██╗ ██╔╝                    ║
    ║                     ██████╔╝██║   ██║███████╗   ██║   █████╗  ██║  ██║   ██████╔╝ ╚████╔╝                     ║
    ║                     ██╔═══╝ ██║   ██║╚════██║   ██║   ██╔══╝  ██║  ██║   ██╔══██╗  ╚██╔╝                      ║
    ║                     ██║     ╚██████╔╝███████║   ██║   ███████╗██████╔╝   ██████╔╝   ██║                       ║
    ║                     ╚═╝      ╚═════╝ ╚══════╝   ╚═╝   ╚══════╝╚═════╝    ╚═════╝    ╚═╝                       ║
    ║                                                                                                               ║
    ║     ███████╗██╗██╗   ██╗███████╗██╗   ██╗ █████╗ ██╗   ██╗██╗     ████████╗   ███╗   ██╗███████╗████████╗     ║
    ║     ██╔════╝██║██║   ██║██╔════╝██║   ██║██╔══██╗██║   ██║██║     ╚══██╔══╝   ████╗  ██║██╔════╝╚══██╔══╝     ║
    ║     █████╗  ██║██║   ██║█████╗  ██║   ██║███████║██║   ██║██║        ██║      ██╔██╗ ██║█████╗     ██║        ║
    ║     ██╔══╝  ██║╚██╗ ██╔╝██╔══╝  ╚██╗ ██╔╝██╔══██║██║   ██║██║        ██║      ██║╚██╗██║██╔══╝     ██║        ║
    ║     ██║     ██║ ╚████╔╝ ███████╗ ╚████╔╝ ██║  ██║╚██████╔╝███████╗   ██║   ██╗██║ ╚████║███████╗   ██║        ║
    ║     ╚═╝     ╚═╝  ╚═══╝  ╚══════╝  ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝   ╚═╝╚═╝  ╚═══╝╚══════╝   ╚═╝        ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ╚═══════════════════════════════════════════════════════════════════════════════════════════════════════════════╝
*/

(function () {
  const c = document.createElement("link").relList;
  if (c && c.supports && c.supports("modulepreload")) return;
  for (const d of document.querySelectorAll('link[rel="modulepreload"]')) f(d);
  new MutationObserver((d) => {
    for (const h of d)
      if (h.type === "childList")
        for (const y of h.addedNodes)
          y.tagName === "LINK" && y.rel === "modulepreload" && f(y);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(d) {
    const h = {};
    return (
      d.integrity && (h.integrity = d.integrity),
      d.referrerPolicy && (h.referrerPolicy = d.referrerPolicy),
      d.crossOrigin === "use-credentials"
        ? (h.credentials = "include")
        : d.crossOrigin === "anonymous"
          ? (h.credentials = "omit")
          : (h.credentials = "same-origin"),
      h
    );
  }
  function f(d) {
    if (d.ep) return;
    d.ep = !0;
    const h = r(d);
    fetch(d.href, h);
  }
})();
var er = { exports: {} },
  Fu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Em;
function Jv() {
  if (Em) return Fu;
  Em = 1;
  var i = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.fragment");
  function r(f, d, h) {
    var y = null;
    if (
      (h !== void 0 && (y = "" + h),
      d.key !== void 0 && (y = "" + d.key),
      "key" in d)
    ) {
      h = {};
      for (var T in d) T !== "key" && (h[T] = d[T]);
    } else h = d;
    return (
      (d = h.ref),
      { $$typeof: i, type: f, key: y, ref: d !== void 0 ? d : null, props: h }
    );
  }
  return ((Fu.Fragment = c), (Fu.jsx = r), (Fu.jsxs = r), Fu);
}
var Am;
function $v() {
  return (Am || ((Am = 1), (er.exports = Jv())), er.exports);
}
var p = $v(),
  lr = { exports: {} },
  Nt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var xm;
function Wv() {
  if (xm) return Nt;
  xm = 1;
  var i = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    f = Symbol.for("react.strict_mode"),
    d = Symbol.for("react.profiler"),
    h = Symbol.for("react.consumer"),
    y = Symbol.for("react.context"),
    T = Symbol.for("react.forward_ref"),
    S = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    E = Symbol.for("react.lazy"),
    C = Symbol.for("react.activity"),
    q = Symbol.iterator;
  function Q(v) {
    return v === null || typeof v != "object"
      ? null
      : ((v = (q && v[q]) || v["@@iterator"]),
        typeof v == "function" ? v : null);
  }
  var k = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    $ = Object.assign,
    bt = {};
  function I(v, M, Z) {
    ((this.props = v),
      (this.context = M),
      (this.refs = bt),
      (this.updater = Z || k));
  }
  ((I.prototype.isReactComponent = {}),
    (I.prototype.setState = function (v, M) {
      if (typeof v != "object" && typeof v != "function" && v != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, v, M, "setState");
    }),
    (I.prototype.forceUpdate = function (v) {
      this.updater.enqueueForceUpdate(this, v, "forceUpdate");
    }));
  function ct() {}
  ct.prototype = I.prototype;
  function tt(v, M, Z) {
    ((this.props = v),
      (this.context = M),
      (this.refs = bt),
      (this.updater = Z || k));
  }
  var lt = (tt.prototype = new ct());
  ((lt.constructor = tt), $(lt, I.prototype), (lt.isPureReactComponent = !0));
  var Y = Array.isArray;
  function X() {}
  var W = { H: null, A: null, T: null, S: null },
    gt = Object.prototype.hasOwnProperty;
  function xt(v, M, Z) {
    var K = Z.ref;
    return {
      $$typeof: i,
      type: v,
      key: M,
      ref: K !== void 0 ? K : null,
      props: Z,
    };
  }
  function Kt(v, M) {
    return xt(v.type, M, v.props);
  }
  function kt(v) {
    return typeof v == "object" && v !== null && v.$$typeof === i;
  }
  function yt(v) {
    var M = { "=": "=0", ":": "=2" };
    return (
      "$" +
      v.replace(/[=:]/g, function (Z) {
        return M[Z];
      })
    );
  }
  var Tt = /\/+/g;
  function ot(v, M) {
    return typeof v == "object" && v !== null && v.key != null
      ? yt("" + v.key)
      : M.toString(36);
  }
  function St(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (
          (typeof v.status == "string"
            ? v.then(X, X)
            : ((v.status = "pending"),
              v.then(
                function (M) {
                  v.status === "pending" &&
                    ((v.status = "fulfilled"), (v.value = M));
                },
                function (M) {
                  v.status === "pending" &&
                    ((v.status = "rejected"), (v.reason = M));
                },
              )),
          v.status)
        ) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function N(v, M, Z, K, nt) {
    var J = typeof v;
    (J === "undefined" || J === "boolean") && (v = null);
    var et = !1;
    if (v === null) et = !0;
    else
      switch (J) {
        case "bigint":
        case "string":
        case "number":
          et = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case i:
            case c:
              et = !0;
              break;
            case E:
              return ((et = v._init), N(et(v._payload), M, Z, K, nt));
          }
      }
    if (et)
      return (
        (nt = nt(v)),
        (et = K === "" ? "." + ot(v, 0) : K),
        Y(nt)
          ? ((Z = ""),
            et != null && (Z = et.replace(Tt, "$&/") + "/"),
            N(nt, M, Z, "", function (Jt) {
              return Jt;
            }))
          : nt != null &&
            (kt(nt) &&
              (nt = Kt(
                nt,
                Z +
                  (nt.key == null || (v && v.key === nt.key)
                    ? ""
                    : ("" + nt.key).replace(Tt, "$&/") + "/") +
                  et,
              )),
            M.push(nt)),
        1
      );
    et = 0;
    var Ct = K === "" ? "." : K + ":";
    if (Y(v))
      for (var dt = 0; dt < v.length; dt++)
        ((K = v[dt]), (J = Ct + ot(K, dt)), (et += N(K, M, Z, J, nt)));
    else if (((dt = Q(v)), typeof dt == "function"))
      for (v = dt.call(v), dt = 0; !(K = v.next()).done;)
        ((K = K.value), (J = Ct + ot(K, dt++)), (et += N(K, M, Z, J, nt)));
    else if (J === "object") {
      if (typeof v.then == "function") return N(St(v), M, Z, K, nt);
      throw (
        (M = String(v)),
        Error(
          "Objects are not valid as a React child (found: " +
            (M === "[object Object]"
              ? "object with keys {" + Object.keys(v).join(", ") + "}"
              : M) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return et;
  }
  function G(v, M, Z) {
    if (v == null) return v;
    var K = [],
      nt = 0;
    return (
      N(v, K, "", "", function (J) {
        return M.call(Z, J, nt++);
      }),
      K
    );
  }
  function V(v) {
    if (v._status === -1) {
      var M = v._result;
      ((M = M()),
        M.then(
          function (Z) {
            (v._status === 0 || v._status === -1) &&
              ((v._status = 1), (v._result = Z));
          },
          function (Z) {
            (v._status === 0 || v._status === -1) &&
              ((v._status = 2), (v._result = Z));
          },
        ),
        v._status === -1 && ((v._status = 0), (v._result = M)));
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var w =
      typeof reportError == "function"
        ? reportError
        : function (v) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var M = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof v == "object" &&
                  v !== null &&
                  typeof v.message == "string"
                    ? String(v.message)
                    : String(v),
                error: v,
              });
              if (!window.dispatchEvent(M)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", v);
              return;
            }
            console.error(v);
          },
    at = {
      map: G,
      forEach: function (v, M, Z) {
        G(
          v,
          function () {
            M.apply(this, arguments);
          },
          Z,
        );
      },
      count: function (v) {
        var M = 0;
        return (
          G(v, function () {
            M++;
          }),
          M
        );
      },
      toArray: function (v) {
        return (
          G(v, function (M) {
            return M;
          }) || []
        );
      },
      only: function (v) {
        if (!kt(v))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return v;
      },
    };
  return (
    (Nt.Activity = C),
    (Nt.Children = at),
    (Nt.Component = I),
    (Nt.Fragment = r),
    (Nt.Profiler = d),
    (Nt.PureComponent = tt),
    (Nt.StrictMode = f),
    (Nt.Suspense = S),
    (Nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W),
    (Nt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (v) {
        return W.H.useMemoCache(v);
      },
    }),
    (Nt.cache = function (v) {
      return function () {
        return v.apply(null, arguments);
      };
    }),
    (Nt.cacheSignal = function () {
      return null;
    }),
    (Nt.cloneElement = function (v, M, Z) {
      if (v == null)
        throw Error(
          "The argument must be a React element, but you passed " + v + ".",
        );
      var K = $({}, v.props),
        nt = v.key;
      if (M != null)
        for (J in (M.key !== void 0 && (nt = "" + M.key), M))
          !gt.call(M, J) ||
            J === "key" ||
            J === "__self" ||
            J === "__source" ||
            (J === "ref" && M.ref === void 0) ||
            (K[J] = M[J]);
      var J = arguments.length - 2;
      if (J === 1) K.children = Z;
      else if (1 < J) {
        for (var et = Array(J), Ct = 0; Ct < J; Ct++)
          et[Ct] = arguments[Ct + 2];
        K.children = et;
      }
      return xt(v.type, nt, K);
    }),
    (Nt.createContext = function (v) {
      return (
        (v = {
          $$typeof: y,
          _currentValue: v,
          _currentValue2: v,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (v.Provider = v),
        (v.Consumer = { $$typeof: h, _context: v }),
        v
      );
    }),
    (Nt.createElement = function (v, M, Z) {
      var K,
        nt = {},
        J = null;
      if (M != null)
        for (K in (M.key !== void 0 && (J = "" + M.key), M))
          gt.call(M, K) &&
            K !== "key" &&
            K !== "__self" &&
            K !== "__source" &&
            (nt[K] = M[K]);
      var et = arguments.length - 2;
      if (et === 1) nt.children = Z;
      else if (1 < et) {
        for (var Ct = Array(et), dt = 0; dt < et; dt++)
          Ct[dt] = arguments[dt + 2];
        nt.children = Ct;
      }
      if (v && v.defaultProps)
        for (K in ((et = v.defaultProps), et))
          nt[K] === void 0 && (nt[K] = et[K]);
      return xt(v, J, nt);
    }),
    (Nt.createRef = function () {
      return { current: null };
    }),
    (Nt.forwardRef = function (v) {
      return { $$typeof: T, render: v };
    }),
    (Nt.isValidElement = kt),
    (Nt.lazy = function (v) {
      return { $$typeof: E, _payload: { _status: -1, _result: v }, _init: V };
    }),
    (Nt.memo = function (v, M) {
      return { $$typeof: m, type: v, compare: M === void 0 ? null : M };
    }),
    (Nt.startTransition = function (v) {
      var M = W.T,
        Z = {};
      W.T = Z;
      try {
        var K = v(),
          nt = W.S;
        (nt !== null && nt(Z, K),
          typeof K == "object" &&
            K !== null &&
            typeof K.then == "function" &&
            K.then(X, w));
      } catch (J) {
        w(J);
      } finally {
        (M !== null && Z.types !== null && (M.types = Z.types), (W.T = M));
      }
    }),
    (Nt.unstable_useCacheRefresh = function () {
      return W.H.useCacheRefresh();
    }),
    (Nt.use = function (v) {
      return W.H.use(v);
    }),
    (Nt.useActionState = function (v, M, Z) {
      return W.H.useActionState(v, M, Z);
    }),
    (Nt.useCallback = function (v, M) {
      return W.H.useCallback(v, M);
    }),
    (Nt.useContext = function (v) {
      return W.H.useContext(v);
    }),
    (Nt.useDebugValue = function () {}),
    (Nt.useDeferredValue = function (v, M) {
      return W.H.useDeferredValue(v, M);
    }),
    (Nt.useEffect = function (v, M) {
      return W.H.useEffect(v, M);
    }),
    (Nt.useEffectEvent = function (v) {
      return W.H.useEffectEvent(v);
    }),
    (Nt.useId = function () {
      return W.H.useId();
    }),
    (Nt.useImperativeHandle = function (v, M, Z) {
      return W.H.useImperativeHandle(v, M, Z);
    }),
    (Nt.useInsertionEffect = function (v, M) {
      return W.H.useInsertionEffect(v, M);
    }),
    (Nt.useLayoutEffect = function (v, M) {
      return W.H.useLayoutEffect(v, M);
    }),
    (Nt.useMemo = function (v, M) {
      return W.H.useMemo(v, M);
    }),
    (Nt.useOptimistic = function (v, M) {
      return W.H.useOptimistic(v, M);
    }),
    (Nt.useReducer = function (v, M, Z) {
      return W.H.useReducer(v, M, Z);
    }),
    (Nt.useRef = function (v) {
      return W.H.useRef(v);
    }),
    (Nt.useState = function (v) {
      return W.H.useState(v);
    }),
    (Nt.useSyncExternalStore = function (v, M, Z) {
      return W.H.useSyncExternalStore(v, M, Z);
    }),
    (Nt.useTransition = function () {
      return W.H.useTransition();
    }),
    (Nt.version = "19.2.4"),
    Nt
  );
}
var zm;
function Tr() {
  return (zm || ((zm = 1), (lr.exports = Wv())), lr.exports);
}
var R = Tr(),
  nr = { exports: {} },
  Iu = {},
  ar = { exports: {} },
  ur = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Nm;
function Fv() {
  return (
    Nm ||
      ((Nm = 1),
      (function (i) {
        function c(N, G) {
          var V = N.length;
          N.push(G);
          t: for (; 0 < V;) {
            var w = (V - 1) >>> 1,
              at = N[w];
            if (0 < d(at, G)) ((N[w] = G), (N[V] = at), (V = w));
            else break t;
          }
        }
        function r(N) {
          return N.length === 0 ? null : N[0];
        }
        function f(N) {
          if (N.length === 0) return null;
          var G = N[0],
            V = N.pop();
          if (V !== G) {
            N[0] = V;
            t: for (var w = 0, at = N.length, v = at >>> 1; w < v;) {
              var M = 2 * (w + 1) - 1,
                Z = N[M],
                K = M + 1,
                nt = N[K];
              if (0 > d(Z, V))
                K < at && 0 > d(nt, Z)
                  ? ((N[w] = nt), (N[K] = V), (w = K))
                  : ((N[w] = Z), (N[M] = V), (w = M));
              else if (K < at && 0 > d(nt, V))
                ((N[w] = nt), (N[K] = V), (w = K));
              else break t;
            }
          }
          return G;
        }
        function d(N, G) {
          var V = N.sortIndex - G.sortIndex;
          return V !== 0 ? V : N.id - G.id;
        }
        if (
          ((i.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var h = performance;
          i.unstable_now = function () {
            return h.now();
          };
        } else {
          var y = Date,
            T = y.now();
          i.unstable_now = function () {
            return y.now() - T;
          };
        }
        var S = [],
          m = [],
          E = 1,
          C = null,
          q = 3,
          Q = !1,
          k = !1,
          $ = !1,
          bt = !1,
          I = typeof setTimeout == "function" ? setTimeout : null,
          ct = typeof clearTimeout == "function" ? clearTimeout : null,
          tt = typeof setImmediate < "u" ? setImmediate : null;
        function lt(N) {
          for (var G = r(m); G !== null;) {
            if (G.callback === null) f(m);
            else if (G.startTime <= N)
              (f(m), (G.sortIndex = G.expirationTime), c(S, G));
            else break;
            G = r(m);
          }
        }
        function Y(N) {
          if ((($ = !1), lt(N), !k))
            if (r(S) !== null) ((k = !0), X || ((X = !0), yt()));
            else {
              var G = r(m);
              G !== null && St(Y, G.startTime - N);
            }
        }
        var X = !1,
          W = -1,
          gt = 5,
          xt = -1;
        function Kt() {
          return bt ? !0 : !(i.unstable_now() - xt < gt);
        }
        function kt() {
          if (((bt = !1), X)) {
            var N = i.unstable_now();
            xt = N;
            var G = !0;
            try {
              t: {
                ((k = !1), $ && (($ = !1), ct(W), (W = -1)), (Q = !0));
                var V = q;
                try {
                  e: {
                    for (
                      lt(N), C = r(S);
                      C !== null && !(C.expirationTime > N && Kt());
                    ) {
                      var w = C.callback;
                      if (typeof w == "function") {
                        ((C.callback = null), (q = C.priorityLevel));
                        var at = w(C.expirationTime <= N);
                        if (((N = i.unstable_now()), typeof at == "function")) {
                          ((C.callback = at), lt(N), (G = !0));
                          break e;
                        }
                        (C === r(S) && f(S), lt(N));
                      } else f(S);
                      C = r(S);
                    }
                    if (C !== null) G = !0;
                    else {
                      var v = r(m);
                      (v !== null && St(Y, v.startTime - N), (G = !1));
                    }
                  }
                  break t;
                } finally {
                  ((C = null), (q = V), (Q = !1));
                }
                G = void 0;
              }
            } finally {
              G ? yt() : (X = !1);
            }
          }
        }
        var yt;
        if (typeof tt == "function")
          yt = function () {
            tt(kt);
          };
        else if (typeof MessageChannel < "u") {
          var Tt = new MessageChannel(),
            ot = Tt.port2;
          ((Tt.port1.onmessage = kt),
            (yt = function () {
              ot.postMessage(null);
            }));
        } else
          yt = function () {
            I(kt, 0);
          };
        function St(N, G) {
          W = I(function () {
            N(i.unstable_now());
          }, G);
        }
        ((i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (N) {
            N.callback = null;
          }),
          (i.unstable_forceFrameRate = function (N) {
            0 > N || 125 < N
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (gt = 0 < N ? Math.floor(1e3 / N) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return q;
          }),
          (i.unstable_next = function (N) {
            switch (q) {
              case 1:
              case 2:
              case 3:
                var G = 3;
                break;
              default:
                G = q;
            }
            var V = q;
            q = G;
            try {
              return N();
            } finally {
              q = V;
            }
          }),
          (i.unstable_requestPaint = function () {
            bt = !0;
          }),
          (i.unstable_runWithPriority = function (N, G) {
            switch (N) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                N = 3;
            }
            var V = q;
            q = N;
            try {
              return G();
            } finally {
              q = V;
            }
          }),
          (i.unstable_scheduleCallback = function (N, G, V) {
            var w = i.unstable_now();
            switch (
              (typeof V == "object" && V !== null
                ? ((V = V.delay),
                  (V = typeof V == "number" && 0 < V ? w + V : w))
                : (V = w),
              N)
            ) {
              case 1:
                var at = -1;
                break;
              case 2:
                at = 250;
                break;
              case 5:
                at = 1073741823;
                break;
              case 4:
                at = 1e4;
                break;
              default:
                at = 5e3;
            }
            return (
              (at = V + at),
              (N = {
                id: E++,
                callback: G,
                priorityLevel: N,
                startTime: V,
                expirationTime: at,
                sortIndex: -1,
              }),
              V > w
                ? ((N.sortIndex = V),
                  c(m, N),
                  r(S) === null &&
                    N === r(m) &&
                    ($ ? (ct(W), (W = -1)) : ($ = !0), St(Y, V - w)))
                : ((N.sortIndex = at),
                  c(S, N),
                  k || Q || ((k = !0), X || ((X = !0), yt()))),
              N
            );
          }),
          (i.unstable_shouldYield = Kt),
          (i.unstable_wrapCallback = function (N) {
            var G = q;
            return function () {
              var V = q;
              q = G;
              try {
                return N.apply(this, arguments);
              } finally {
                q = V;
              }
            };
          }));
      })(ur)),
    ur
  );
}
var Om;
function Iv() {
  return (Om || ((Om = 1), (ar.exports = Fv())), ar.exports);
}
var ir = { exports: {} },
  Be = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Cm;
function Pv() {
  if (Cm) return Be;
  Cm = 1;
  var i = Tr();
  function c(S) {
    var m = "https://react.dev/errors/" + S;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        m += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return (
      "Minified React error #" +
      S +
      "; visit " +
      m +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function r() {}
  var f = {
      d: {
        f: r,
        r: function () {
          throw Error(c(522));
        },
        D: r,
        C: r,
        L: r,
        m: r,
        X: r,
        S: r,
        M: r,
      },
      p: 0,
      findDOMNode: null,
    },
    d = Symbol.for("react.portal");
  function h(S, m, E) {
    var C =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: C == null ? null : "" + C,
      children: S,
      containerInfo: m,
      implementation: E,
    };
  }
  var y = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function T(S, m) {
    if (S === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (Be.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f),
    (Be.createPortal = function (S, m) {
      var E =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(c(299));
      return h(S, m, null, E);
    }),
    (Be.flushSync = function (S) {
      var m = y.T,
        E = f.p;
      try {
        if (((y.T = null), (f.p = 2), S)) return S();
      } finally {
        ((y.T = m), (f.p = E), f.d.f());
      }
    }),
    (Be.preconnect = function (S, m) {
      typeof S == "string" &&
        (m
          ? ((m = m.crossOrigin),
            (m =
              typeof m == "string"
                ? m === "use-credentials"
                  ? m
                  : ""
                : void 0))
          : (m = null),
        f.d.C(S, m));
    }),
    (Be.prefetchDNS = function (S) {
      typeof S == "string" && f.d.D(S);
    }),
    (Be.preinit = function (S, m) {
      if (typeof S == "string" && m && typeof m.as == "string") {
        var E = m.as,
          C = T(E, m.crossOrigin),
          q = typeof m.integrity == "string" ? m.integrity : void 0,
          Q = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        E === "style"
          ? f.d.S(S, typeof m.precedence == "string" ? m.precedence : void 0, {
              crossOrigin: C,
              integrity: q,
              fetchPriority: Q,
            })
          : E === "script" &&
            f.d.X(S, {
              crossOrigin: C,
              integrity: q,
              fetchPriority: Q,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
      }
    }),
    (Be.preinitModule = function (S, m) {
      if (typeof S == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var E = T(m.as, m.crossOrigin);
            f.d.M(S, {
              crossOrigin: E,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
          }
        } else m == null && f.d.M(S);
    }),
    (Be.preload = function (S, m) {
      if (
        typeof S == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var E = m.as,
          C = T(E, m.crossOrigin);
        f.d.L(S, E, {
          crossOrigin: C,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          type: typeof m.type == "string" ? m.type : void 0,
          fetchPriority:
            typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          referrerPolicy:
            typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
          imageSrcSet:
            typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
          imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
          media: typeof m.media == "string" ? m.media : void 0,
        });
      }
    }),
    (Be.preloadModule = function (S, m) {
      if (typeof S == "string")
        if (m) {
          var E = T(m.as, m.crossOrigin);
          f.d.m(S, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: E,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          });
        } else f.d.m(S);
    }),
    (Be.requestFormReset = function (S) {
      f.d.r(S);
    }),
    (Be.unstable_batchedUpdates = function (S, m) {
      return S(m);
    }),
    (Be.useFormState = function (S, m, E) {
      return y.H.useFormState(S, m, E);
    }),
    (Be.useFormStatus = function () {
      return y.H.useHostTransitionStatus();
    }),
    (Be.version = "19.2.4"),
    Be
  );
}
var Mm;
function a0() {
  if (Mm) return ir.exports;
  Mm = 1;
  function i() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (c) {
        console.error(c);
      }
  }
  return (i(), (ir.exports = Pv()), ir.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Dm;
function tg() {
  if (Dm) return Iu;
  Dm = 1;
  var i = Iv(),
    c = Tr(),
    r = a0();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function h(t) {
    var e = t,
      l = t;
    if (t.alternate) for (; e.return;) e = e.return;
    else {
      t = e;
      do ((e = t), (e.flags & 4098) !== 0 && (l = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? l : null;
  }
  function y(t) {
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
  function T(t) {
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
  function S(t) {
    if (h(t) !== t) throw Error(f(188));
  }
  function m(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = h(t)), e === null)) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ;) {
      var a = l.return;
      if (a === null) break;
      var u = a.alternate;
      if (u === null) {
        if (((n = a.return), n !== null)) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === u.child) {
        for (u = a.child; u;) {
          if (u === l) return (S(a), t);
          if (u === n) return (S(a), e);
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== n.return) ((l = a), (n = u));
      else {
        for (var s = !1, o = a.child; o;) {
          if (o === l) {
            ((s = !0), (l = a), (n = u));
            break;
          }
          if (o === n) {
            ((s = !0), (n = a), (l = u));
            break;
          }
          o = o.sibling;
        }
        if (!s) {
          for (o = u.child; o;) {
            if (o === l) {
              ((s = !0), (l = u), (n = a));
              break;
            }
            if (o === n) {
              ((s = !0), (n = u), (l = a));
              break;
            }
            o = o.sibling;
          }
          if (!s) throw Error(f(189));
        }
      }
      if (l.alternate !== n) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function E(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = E(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var C = Object.assign,
    q = Symbol.for("react.element"),
    Q = Symbol.for("react.transitional.element"),
    k = Symbol.for("react.portal"),
    $ = Symbol.for("react.fragment"),
    bt = Symbol.for("react.strict_mode"),
    I = Symbol.for("react.profiler"),
    ct = Symbol.for("react.consumer"),
    tt = Symbol.for("react.context"),
    lt = Symbol.for("react.forward_ref"),
    Y = Symbol.for("react.suspense"),
    X = Symbol.for("react.suspense_list"),
    W = Symbol.for("react.memo"),
    gt = Symbol.for("react.lazy"),
    xt = Symbol.for("react.activity"),
    Kt = Symbol.for("react.memo_cache_sentinel"),
    kt = Symbol.iterator;
  function yt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (kt && t[kt]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Tt = Symbol.for("react.client.reference");
  function ot(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Tt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case $:
        return "Fragment";
      case I:
        return "Profiler";
      case bt:
        return "StrictMode";
      case Y:
        return "Suspense";
      case X:
        return "SuspenseList";
      case xt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case k:
          return "Portal";
        case tt:
          return t.displayName || "Context";
        case ct:
          return (t._context.displayName || "Context") + ".Consumer";
        case lt:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case W:
          return (
            (e = t.displayName || null),
            e !== null ? e : ot(t.type) || "Memo"
          );
        case gt:
          ((e = t._payload), (t = t._init));
          try {
            return ot(t(e));
          } catch {}
      }
    return null;
  }
  var St = Array.isArray,
    N = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    G = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    V = { pending: !1, data: null, method: null, action: null },
    w = [],
    at = -1;
  function v(t) {
    return { current: t };
  }
  function M(t) {
    0 > at || ((t.current = w[at]), (w[at] = null), at--);
  }
  function Z(t, e) {
    (at++, (w[at] = t.current), (t.current = e));
  }
  var K = v(null),
    nt = v(null),
    J = v(null),
    et = v(null);
  function Ct(t, e) {
    switch ((Z(J, e), Z(nt, t), Z(K, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Kh(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = Kh(e)), (t = kh(e, t)));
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
    (M(K), Z(K, t));
  }
  function dt() {
    (M(K), M(nt), M(J));
  }
  function Jt(t) {
    t.memoizedState !== null && Z(et, t);
    var e = K.current,
      l = kh(e, t.type);
    e !== l && (Z(nt, t), Z(K, l));
  }
  function It(t) {
    (nt.current === t && (M(K), M(nt)),
      et.current === t && (M(et), (ku._currentValue = V)));
  }
  var z, L;
  function ut(t) {
    if (z === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((z = (e && e[1]) || ""),
          (L =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      z +
      t +
      L
    );
  }
  var _t = !1;
  function mt(t, e) {
    if (!t || _t) return "";
    _t = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var B = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(B.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(B, []);
                } catch (D) {
                  var O = D;
                }
                Reflect.construct(t, [], B);
              } else {
                try {
                  B.call();
                } catch (D) {
                  O = D;
                }
                t.call(B.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (D) {
                O = D;
              }
              (B = t()) &&
                typeof B.catch == "function" &&
                B.catch(function () {});
            }
          } catch (D) {
            if (D && O && typeof D.stack == "string") return [D.stack, O.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      a &&
        a.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = n.DetermineComponentFrameRoot(),
        s = u[0],
        o = u[1];
      if (s && o) {
        var g = s.split(`
`),
          x = o.split(`
`);
        for (
          a = n = 0;
          n < g.length && !g[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; a < x.length && !x[a].includes("DetermineComponentFrameRoot");)
          a++;
        if (n === g.length || a === x.length)
          for (
            n = g.length - 1, a = x.length - 1;
            1 <= n && 0 <= a && g[n] !== x[a];
          )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (g[n] !== x[a]) {
            if (n !== 1 || a !== 1)
              do
                if ((n--, a--, 0 > a || g[n] !== x[a])) {
                  var U =
                    `
` + g[n].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      U.includes("<anonymous>") &&
                      (U = U.replace("<anonymous>", t.displayName)),
                    U
                  );
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      ((_t = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? ut(l) : "";
  }
  function H(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ut(t.type);
      case 16:
        return ut("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? ut("Suspense Fallback")
          : ut("Suspense");
      case 19:
        return ut("SuspenseList");
      case 0:
      case 15:
        return mt(t.type, !1);
      case 11:
        return mt(t.type.render, !1);
      case 1:
        return mt(t.type, !0);
      case 31:
        return ut("Activity");
      default:
        return "";
    }
  }
  function F(t) {
    try {
      var e = "",
        l = null;
      do ((e += H(t, l)), (l = t), (t = t.return));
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
  var ht = Object.prototype.hasOwnProperty,
    st = i.unstable_scheduleCallback,
    ft = i.unstable_cancelCallback,
    Qt = i.unstable_shouldYield,
    zt = i.unstable_requestPaint,
    Et = i.unstable_now,
    Lt = i.unstable_getCurrentPriorityLevel,
    ie = i.unstable_ImmediatePriority,
    Yt = i.unstable_UserBlockingPriority,
    re = i.unstable_NormalPriority,
    oe = i.unstable_LowPriority,
    Sl = i.unstable_IdlePriority,
    Fe = i.log,
    nn = i.unstable_setDisableYieldValue,
    Ie = null,
    Te = null;
  function Xe(t) {
    if (
      (typeof Fe == "function" && nn(t),
      Te && typeof Te.setStrictMode == "function")
    )
      try {
        Te.setStrictMode(Ie, t);
      } catch {}
  }
  var Ye = Math.clz32 ? Math.clz32 : uu,
    Gc = Math.log,
    au = Math.LN2;
  function uu(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Gc(t) / au) | 0)) | 0);
  }
  var aa = 256,
    Oe = 262144,
    an = 4194304;
  function Nl(t) {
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
  function ua(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0,
      u = t.suspendedLanes,
      s = t.pingedLanes;
    t = t.warmLanes;
    var o = n & 134217727;
    return (
      o !== 0
        ? ((n = o & ~u),
          n !== 0
            ? (a = Nl(n))
            : ((s &= o),
              s !== 0
                ? (a = Nl(s))
                : l || ((l = o & ~t), l !== 0 && (a = Nl(l)))))
        : ((o = n & ~u),
          o !== 0
            ? (a = Nl(o))
            : s !== 0
              ? (a = Nl(s))
              : l || ((l = n & ~t), l !== 0 && (a = Nl(l)))),
      a === 0
        ? 0
        : e !== 0 &&
            e !== a &&
            (e & u) === 0 &&
            ((u = a & -a),
            (l = e & -e),
            u >= l || (u === 32 && (l & 4194048) !== 0))
          ? e
          : a
    );
  }
  function Ol(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ci(t, e) {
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
  function iu() {
    var t = an;
    return ((an <<= 1), (an & 62914560) === 0 && (an = 4194304), t);
  }
  function Ce(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function jl(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function wt(t, e, l, n, a, u) {
    var s = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var o = t.entanglements,
      g = t.expirationTimes,
      x = t.hiddenUpdates;
    for (l = s & ~l; 0 < l;) {
      var U = 31 - Ye(l),
        B = 1 << U;
      ((o[U] = 0), (g[U] = -1));
      var O = x[U];
      if (O !== null)
        for (x[U] = null, U = 0; U < O.length; U++) {
          var D = O[U];
          D !== null && (D.lane &= -536870913);
        }
      l &= ~B;
    }
    (n !== 0 && xe(t, n, 0),
      u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(s & ~e)));
  }
  function xe(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var n = 31 - Ye(e);
    ((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (l & 261930)));
  }
  function Xc(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var n = 31 - Ye(l),
        a = 1 << n;
      ((a & e) | (t[n] & e) && (t[n] |= e), (l &= ~a));
    }
  }
  function cu(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : Qc(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function Qc(t) {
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
  function Vc(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Mr() {
    var t = G.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : vm(t.type));
  }
  function Dr(t, e) {
    var l = G.p;
    try {
      return ((G.p = t), e());
    } finally {
      G.p = l;
    }
  }
  var un = Math.random().toString(36).slice(2),
    Me = "__reactFiber$" + un,
    Qe = "__reactProps$" + un,
    ia = "__reactContainer$" + un,
    Zc = "__reactEvents$" + un,
    B0 = "__reactListeners$" + un,
    L0 = "__reactHandles$" + un,
    Rr = "__reactResources$" + un,
    su = "__reactMarker$" + un;
  function Kc(t) {
    (delete t[Me], delete t[Qe], delete t[Zc], delete t[B0], delete t[L0]);
  }
  function ca(t) {
    var e = t[Me];
    if (e) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[ia] || l[Me])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = tm(t); t !== null;) {
            if ((l = t[Me])) return l;
            t = tm(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function sa(t) {
    if ((t = t[Me] || t[ia])) {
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
  function fu(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function fa(t) {
    var e = t[Rr];
    return (
      e ||
        (e = t[Rr] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function ze(t) {
    t[su] = !0;
  }
  var Ur = new Set(),
    jr = {};
  function Hn(t, e) {
    (ra(t, e), ra(t + "Capture", e));
  }
  function ra(t, e) {
    for (jr[t] = e, t = 0; t < e.length; t++) Ur.add(e[t]);
  }
  var Y0 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Hr = {},
    qr = {};
  function w0(t) {
    return ht.call(qr, t)
      ? !0
      : ht.call(Hr, t)
        ? !1
        : Y0.test(t)
          ? (qr[t] = !0)
          : ((Hr[t] = !0), !1);
  }
  function si(t, e, l) {
    if (w0(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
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
        t.setAttribute(e, "" + l);
      }
  }
  function fi(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + l);
    }
  }
  function Hl(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + n);
    }
  }
  function sl(t) {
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
  function Br(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function G0(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var a = n.get,
        u = n.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return a.call(this);
          },
          set: function (s) {
            ((l = "" + s), u.call(this, s));
          },
        }),
        Object.defineProperty(t, e, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (s) {
            l = "" + s;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function kc(t) {
    if (!t._valueTracker) {
      var e = Br(t) ? "checked" : "value";
      t._valueTracker = G0(t, e, "" + t[e]);
    }
  }
  function Lr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      n = "";
    return (
      t && (n = Br(t) ? (t.checked ? "true" : "false") : t.value),
      (t = n),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  function ri(t) {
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
  var X0 = /[\n"\\]/g;
  function fl(t) {
    return t.replace(X0, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Jc(t, e, l, n, a, u, s, o) {
    ((t.name = ""),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (t.type = s)
        : t.removeAttribute("type"),
      e != null
        ? s === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + sl(e))
          : t.value !== "" + sl(e) && (t.value = "" + sl(e))
        : (s !== "submit" && s !== "reset") || t.removeAttribute("value"),
      e != null
        ? $c(t, s, sl(e))
        : l != null
          ? $c(t, s, sl(l))
          : n != null && t.removeAttribute("value"),
      a == null && u != null && (t.defaultChecked = !!u),
      a != null &&
        (t.checked = a && typeof a != "function" && typeof a != "symbol"),
      o != null &&
      typeof o != "function" &&
      typeof o != "symbol" &&
      typeof o != "boolean"
        ? (t.name = "" + sl(o))
        : t.removeAttribute("name"));
  }
  function Yr(t, e, l, n, a, u, s, o) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) {
        kc(t);
        return;
      }
      ((l = l != null ? "" + sl(l) : ""),
        (e = e != null ? "" + sl(e) : l),
        o || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((n = n ?? a),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (t.checked = o ? t.checked : !!n),
      (t.defaultChecked = !!n),
      s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean" &&
        (t.name = s),
      kc(t));
  }
  function $c(t, e, l) {
    (e === "number" && ri(t.ownerDocument) === t) ||
      t.defaultValue === "" + l ||
      (t.defaultValue = "" + l);
  }
  function oa(t, e, l, n) {
    if (((t = t.options), e)) {
      e = {};
      for (var a = 0; a < l.length; a++) e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        ((a = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== a && (t[l].selected = a),
          a && n && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + sl(l), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === l) {
          ((t[a].selected = !0), n && (t[a].defaultSelected = !0));
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function wr(t, e, l) {
    if (
      e != null &&
      ((e = "" + sl(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + sl(l) : "";
  }
  function Gr(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(f(92));
        if (St(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        l = n;
      }
      (l == null && (l = ""), (e = l));
    }
    ((l = sl(e)),
      (t.defaultValue = l),
      (n = t.textContent),
      n === l && n !== "" && n !== null && (t.value = n),
      kc(t));
  }
  function da(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Q0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Xr(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? n
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : n
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || Q0.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function Qr(t, e, l) {
    if (e != null && typeof e != "object") throw Error(f(62));
    if (((t = t.style), l != null)) {
      for (var n in l)
        !l.hasOwnProperty(n) ||
          (e != null && e.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? t.setProperty(n, "")
            : n === "float"
              ? (t.cssFloat = "")
              : (t[n] = ""));
      for (var a in e)
        ((n = e[a]), e.hasOwnProperty(a) && l[a] !== n && Xr(t, a, n));
    } else for (var u in e) e.hasOwnProperty(u) && Xr(t, u, e[u]);
  }
  function Wc(t) {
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
  var V0 = new Map([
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
    Z0 =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function oi(t) {
    return Z0.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function ql() {}
  var Fc = null;
  function Ic(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var ha = null,
    ma = null;
  function Vr(t) {
    var e = sa(t);
    if (e && (t = e.stateNode)) {
      var l = t[Qe] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Jc(
              t,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (e = l.name),
            l.type === "radio" && e != null)
          ) {
            for (l = t; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + fl("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var a = n[Qe] || null;
                if (!a) throw Error(f(90));
                Jc(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name,
                );
              }
            }
            for (e = 0; e < l.length; e++)
              ((n = l[e]), n.form === t.form && Lr(n));
          }
          break t;
        case "textarea":
          wr(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && oa(t, !!l.multiple, e, !1));
      }
    }
  }
  var Pc = !1;
  function Zr(t, e, l) {
    if (Pc) return t(e, l);
    Pc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (
        ((Pc = !1),
        (ha !== null || ma !== null) &&
          (Ii(), ha && ((e = ha), (t = ma), (ma = ha = null), Vr(e), t)))
      )
        for (e = 0; e < t.length; e++) Vr(t[e]);
    }
  }
  function ru(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[Qe] || null;
    if (n === null) return null;
    l = n[e];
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
    if (l && typeof l != "function") throw Error(f(231, e, typeof l));
    return l;
  }
  var Bl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    ts = !1;
  if (Bl)
    try {
      var ou = {};
      (Object.defineProperty(ou, "passive", {
        get: function () {
          ts = !0;
        },
      }),
        window.addEventListener("test", ou, ou),
        window.removeEventListener("test", ou, ou));
    } catch {
      ts = !1;
    }
  var cn = null,
    es = null,
    di = null;
  function Kr() {
    if (di) return di;
    var t,
      e = es,
      l = e.length,
      n,
      a = "value" in cn ? cn.value : cn.textContent,
      u = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++);
    var s = l - t;
    for (n = 1; n <= s && e[l - n] === a[u - n]; n++);
    return (di = a.slice(t, 1 < n ? 1 - n : void 0));
  }
  function hi(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function mi() {
    return !0;
  }
  function kr() {
    return !1;
  }
  function Ve(t) {
    function e(l, n, a, u, s) {
      ((this._reactName = l),
        (this._targetInst = a),
        (this.type = n),
        (this.nativeEvent = u),
        (this.target = s),
        (this.currentTarget = null));
      for (var o in t)
        t.hasOwnProperty(o) && ((l = t[o]), (this[o] = l ? l(u) : u[o]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? mi
          : kr),
        (this.isPropagationStopped = kr),
        this
      );
    }
    return (
      C(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = mi));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = mi));
        },
        persist: function () {},
        isPersistent: mi,
      }),
      e
    );
  }
  var qn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    yi = Ve(qn),
    du = C({}, qn, { view: 0, detail: 0 }),
    K0 = Ve(du),
    ls,
    ns,
    hu,
    vi = C({}, du, {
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
      getModifierState: us,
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
          : (t !== hu &&
              (hu && t.type === "mousemove"
                ? ((ls = t.screenX - hu.screenX), (ns = t.screenY - hu.screenY))
                : (ns = ls = 0),
              (hu = t)),
            ls);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : ns;
      },
    }),
    Jr = Ve(vi),
    k0 = C({}, vi, { dataTransfer: 0 }),
    J0 = Ve(k0),
    $0 = C({}, du, { relatedTarget: 0 }),
    as = Ve($0),
    W0 = C({}, qn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    F0 = Ve(W0),
    I0 = C({}, qn, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    P0 = Ve(I0),
    ty = C({}, qn, { data: 0 }),
    $r = Ve(ty),
    ey = {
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
    ly = {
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
    ny = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function ay(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = ny[t])
        ? !!e[t]
        : !1;
  }
  function us() {
    return ay;
  }
  var uy = C({}, du, {
      key: function (t) {
        if (t.key) {
          var e = ey[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = hi(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? ly[t.keyCode] || "Unidentified"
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
      getModifierState: us,
      charCode: function (t) {
        return t.type === "keypress" ? hi(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? hi(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    iy = Ve(uy),
    cy = C({}, vi, {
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
    Wr = Ve(cy),
    sy = C({}, du, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: us,
    }),
    fy = Ve(sy),
    ry = C({}, qn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    oy = Ve(ry),
    dy = C({}, vi, {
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
    hy = Ve(dy),
    my = C({}, qn, { newState: 0, oldState: 0 }),
    yy = Ve(my),
    vy = [9, 13, 27, 32],
    is = Bl && "CompositionEvent" in window,
    mu = null;
  Bl && "documentMode" in document && (mu = document.documentMode);
  var gy = Bl && "TextEvent" in window && !mu,
    Fr = Bl && (!is || (mu && 8 < mu && 11 >= mu)),
    Ir = " ",
    Pr = !1;
  function to(t, e) {
    switch (t) {
      case "keyup":
        return vy.indexOf(e.keyCode) !== -1;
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
  function eo(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var ya = !1;
  function py(t, e) {
    switch (t) {
      case "compositionend":
        return eo(e);
      case "keypress":
        return e.which !== 32 ? null : ((Pr = !0), Ir);
      case "textInput":
        return ((t = e.data), t === Ir && Pr ? null : t);
      default:
        return null;
    }
  }
  function by(t, e) {
    if (ya)
      return t === "compositionend" || (!is && to(t, e))
        ? ((t = Kr()), (di = es = cn = null), (ya = !1), t)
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
        return Fr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Sy = {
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
  function lo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Sy[t.type] : e === "textarea";
  }
  function no(t, e, l, n) {
    (ha ? (ma ? ma.push(n) : (ma = [n])) : (ha = n),
      (e = uc(e, "onChange")),
      0 < e.length &&
        ((l = new yi("onChange", "change", null, l, n)),
        t.push({ event: l, listeners: e })));
  }
  var yu = null,
    vu = null;
  function _y(t) {
    wh(t, 0);
  }
  function gi(t) {
    var e = fu(t);
    if (Lr(e)) return t;
  }
  function ao(t, e) {
    if (t === "change") return e;
  }
  var uo = !1;
  if (Bl) {
    var cs;
    if (Bl) {
      var ss = "oninput" in document;
      if (!ss) {
        var io = document.createElement("div");
        (io.setAttribute("oninput", "return;"),
          (ss = typeof io.oninput == "function"));
      }
      cs = ss;
    } else cs = !1;
    uo = cs && (!document.documentMode || 9 < document.documentMode);
  }
  function co() {
    yu && (yu.detachEvent("onpropertychange", so), (vu = yu = null));
  }
  function so(t) {
    if (t.propertyName === "value" && gi(vu)) {
      var e = [];
      (no(e, vu, t, Ic(t)), Zr(_y, e));
    }
  }
  function Ty(t, e, l) {
    t === "focusin"
      ? (co(), (yu = e), (vu = l), yu.attachEvent("onpropertychange", so))
      : t === "focusout" && co();
  }
  function Ey(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return gi(vu);
  }
  function Ay(t, e) {
    if (t === "click") return gi(e);
  }
  function xy(t, e) {
    if (t === "input" || t === "change") return gi(e);
  }
  function zy(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Pe = typeof Object.is == "function" ? Object.is : zy;
  function gu(t, e) {
    if (Pe(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!ht.call(e, a) || !Pe(t[a], e[a])) return !1;
    }
    return !0;
  }
  function fo(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function ro(t, e) {
    var l = fo(t);
    t = 0;
    for (var n; l;) {
      if (l.nodeType === 3) {
        if (((n = t + l.textContent.length), t <= e && n >= e))
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = fo(l);
    }
  }
  function oo(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? oo(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function ho(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = ri(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = ri(t.document);
    }
    return e;
  }
  function fs(t) {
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
  var Ny = Bl && "documentMode" in document && 11 >= document.documentMode,
    va = null,
    rs = null,
    pu = null,
    os = !1;
  function mo(t, e, l) {
    var n =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    os ||
      va == null ||
      va !== ri(n) ||
      ((n = va),
      "selectionStart" in n && fs(n)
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
      (pu && gu(pu, n)) ||
        ((pu = n),
        (n = uc(rs, "onSelect")),
        0 < n.length &&
          ((e = new yi("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: n }),
          (e.target = va))));
  }
  function Bn(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var ga = {
      animationend: Bn("Animation", "AnimationEnd"),
      animationiteration: Bn("Animation", "AnimationIteration"),
      animationstart: Bn("Animation", "AnimationStart"),
      transitionrun: Bn("Transition", "TransitionRun"),
      transitionstart: Bn("Transition", "TransitionStart"),
      transitioncancel: Bn("Transition", "TransitionCancel"),
      transitionend: Bn("Transition", "TransitionEnd"),
    },
    ds = {},
    yo = {};
  Bl &&
    ((yo = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete ga.animationend.animation,
      delete ga.animationiteration.animation,
      delete ga.animationstart.animation),
    "TransitionEvent" in window || delete ga.transitionend.transition);
  function Ln(t) {
    if (ds[t]) return ds[t];
    if (!ga[t]) return t;
    var e = ga[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in yo) return (ds[t] = e[l]);
    return t;
  }
  var vo = Ln("animationend"),
    go = Ln("animationiteration"),
    po = Ln("animationstart"),
    Oy = Ln("transitionrun"),
    Cy = Ln("transitionstart"),
    My = Ln("transitioncancel"),
    bo = Ln("transitionend"),
    So = new Map(),
    hs =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  hs.push("scrollEnd");
  function _l(t, e) {
    (So.set(t, e), Hn(e, [t]));
  }
  var pi =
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
    rl = [],
    pa = 0,
    ms = 0;
  function bi() {
    for (var t = pa, e = (ms = pa = 0); e < t;) {
      var l = rl[e];
      rl[e++] = null;
      var n = rl[e];
      rl[e++] = null;
      var a = rl[e];
      rl[e++] = null;
      var u = rl[e];
      if (((rl[e++] = null), n !== null && a !== null)) {
        var s = n.pending;
        (s === null ? (a.next = a) : ((a.next = s.next), (s.next = a)),
          (n.pending = a));
      }
      u !== 0 && _o(l, a, u);
    }
  }
  function Si(t, e, l, n) {
    ((rl[pa++] = t),
      (rl[pa++] = e),
      (rl[pa++] = l),
      (rl[pa++] = n),
      (ms |= n),
      (t.lanes |= n),
      (t = t.alternate),
      t !== null && (t.lanes |= n));
  }
  function ys(t, e, l, n) {
    return (Si(t, e, l, n), _i(t));
  }
  function Yn(t, e) {
    return (Si(t, null, null, e), _i(t));
  }
  function _o(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, u = t.return; u !== null;)
      ((u.childLanes |= l),
        (n = u.alternate),
        n !== null && (n.childLanes |= l),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (a = !0)),
        (t = u),
        (u = u.return));
    return t.tag === 3
      ? ((u = t.stateNode),
        a &&
          e !== null &&
          ((a = 31 - Ye(l)),
          (t = u.hiddenUpdates),
          (n = t[a]),
          n === null ? (t[a] = [e]) : n.push(e),
          (e.lane = l | 536870912)),
        u)
      : null;
  }
  function _i(t) {
    if (50 < wu) throw ((wu = 0), (xf = null), Error(f(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var ba = {};
  function Dy(t, e, l, n) {
    ((this.tag = t),
      (this.key = l),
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
  function tl(t, e, l, n) {
    return new Dy(t, e, l, n);
  }
  function vs(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function Ll(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = tl(t.tag, e, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = e),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 65011712),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (l.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      (l.refCleanup = t.refCleanup),
      l
    );
  }
  function To(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return (
      l === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = l.childLanes),
          (t.lanes = l.lanes),
          (t.child = l.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = l.memoizedProps),
          (t.memoizedState = l.memoizedState),
          (t.updateQueue = l.updateQueue),
          (t.type = l.type),
          (e = l.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function Ti(t, e, l, n, a, u) {
    var s = 0;
    if (((n = t), typeof t == "function")) vs(t) && (s = 1);
    else if (typeof t == "string")
      s = qv(t, l, K.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case xt:
          return (
            (t = tl(31, l, e, a)),
            (t.elementType = xt),
            (t.lanes = u),
            t
          );
        case $:
          return wn(l.children, a, u, e);
        case bt:
          ((s = 8), (a |= 24));
          break;
        case I:
          return (
            (t = tl(12, l, e, a | 2)),
            (t.elementType = I),
            (t.lanes = u),
            t
          );
        case Y:
          return ((t = tl(13, l, e, a)), (t.elementType = Y), (t.lanes = u), t);
        case X:
          return ((t = tl(19, l, e, a)), (t.elementType = X), (t.lanes = u), t);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case tt:
                s = 10;
                break t;
              case ct:
                s = 9;
                break t;
              case lt:
                s = 11;
                break t;
              case W:
                s = 14;
                break t;
              case gt:
                ((s = 16), (n = null));
                break t;
            }
          ((s = 29),
            (l = Error(f(130, t === null ? "null" : typeof t, ""))),
            (n = null));
      }
    return (
      (e = tl(s, l, e, a)),
      (e.elementType = t),
      (e.type = n),
      (e.lanes = u),
      e
    );
  }
  function wn(t, e, l, n) {
    return ((t = tl(7, t, n, e)), (t.lanes = l), t);
  }
  function gs(t, e, l) {
    return ((t = tl(6, t, null, e)), (t.lanes = l), t);
  }
  function Eo(t) {
    var e = tl(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function ps(t, e, l) {
    return (
      (e = tl(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var Ao = new WeakMap();
  function ol(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Ao.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: F(e) }), Ao.set(t, e), e);
    }
    return { value: t, source: e, stack: F(e) };
  }
  var Sa = [],
    _a = 0,
    Ei = null,
    bu = 0,
    dl = [],
    hl = 0,
    sn = null,
    Cl = 1,
    Ml = "";
  function Yl(t, e) {
    ((Sa[_a++] = bu), (Sa[_a++] = Ei), (Ei = t), (bu = e));
  }
  function xo(t, e, l) {
    ((dl[hl++] = Cl), (dl[hl++] = Ml), (dl[hl++] = sn), (sn = t));
    var n = Cl;
    t = Ml;
    var a = 32 - Ye(n) - 1;
    ((n &= ~(1 << a)), (l += 1));
    var u = 32 - Ye(e) + a;
    if (30 < u) {
      var s = a - (a % 5);
      ((u = (n & ((1 << s) - 1)).toString(32)),
        (n >>= s),
        (a -= s),
        (Cl = (1 << (32 - Ye(e) + a)) | (l << a) | n),
        (Ml = u + t));
    } else ((Cl = (1 << u) | (l << a) | n), (Ml = t));
  }
  function bs(t) {
    t.return !== null && (Yl(t, 1), xo(t, 1, 0));
  }
  function Ss(t) {
    for (; t === Ei;)
      ((Ei = Sa[--_a]), (Sa[_a] = null), (bu = Sa[--_a]), (Sa[_a] = null));
    for (; t === sn;)
      ((sn = dl[--hl]),
        (dl[hl] = null),
        (Ml = dl[--hl]),
        (dl[hl] = null),
        (Cl = dl[--hl]),
        (dl[hl] = null));
  }
  function zo(t, e) {
    ((dl[hl++] = Cl),
      (dl[hl++] = Ml),
      (dl[hl++] = sn),
      (Cl = e.id),
      (Ml = e.overflow),
      (sn = t));
  }
  var De = null,
    ce = null,
    Gt = !1,
    fn = null,
    ml = !1,
    _s = Error(f(519));
  function rn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Su(ol(e, t)), _s);
  }
  function No(t) {
    var e = t.stateNode,
      l = t.type,
      n = t.memoizedProps;
    switch (((e[Me] = t), (e[Qe] = n), l)) {
      case "dialog":
        (Ut("cancel", e), Ut("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        Ut("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Xu.length; l++) Ut(Xu[l], e);
        break;
      case "source":
        Ut("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (Ut("error", e), Ut("load", e));
        break;
      case "details":
        Ut("toggle", e);
        break;
      case "input":
        (Ut("invalid", e),
          Yr(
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
        Ut("invalid", e);
        break;
      case "textarea":
        (Ut("invalid", e), Gr(e, n.value, n.defaultValue, n.children));
    }
    ((l = n.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      n.suppressHydrationWarning === !0 ||
      Vh(e.textContent, l)
        ? (n.popover != null && (Ut("beforetoggle", e), Ut("toggle", e)),
          n.onScroll != null && Ut("scroll", e),
          n.onScrollEnd != null && Ut("scrollend", e),
          n.onClick != null && (e.onclick = ql),
          (e = !0))
        : (e = !1),
      e || rn(t, !0));
  }
  function Oo(t) {
    for (De = t.return; De;)
      switch (De.tag) {
        case 5:
        case 31:
        case 13:
          ml = !1;
          return;
        case 27:
        case 3:
          ml = !0;
          return;
        default:
          De = De.return;
      }
  }
  function Ta(t) {
    if (t !== De) return !1;
    if (!Gt) return (Oo(t), (Gt = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || wf(t.type, t.memoizedProps))),
        (l = !l)),
      l && ce && rn(t),
      Oo(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(f(317));
      ce = Ph(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(f(317));
      ce = Ph(t);
    } else
      e === 27
        ? ((e = ce), An(t.type) ? ((t = Zf), (Zf = null), (ce = t)) : (ce = e))
        : (ce = De ? vl(t.stateNode.nextSibling) : null);
    return !0;
  }
  function Gn() {
    ((ce = De = null), (Gt = !1));
  }
  function Ts() {
    var t = fn;
    return (
      t !== null &&
        (Je === null ? (Je = t) : Je.push.apply(Je, t), (fn = null)),
      t
    );
  }
  function Su(t) {
    fn === null ? (fn = [t]) : fn.push(t);
  }
  var Es = v(null),
    Xn = null,
    wl = null;
  function on(t, e, l) {
    (Z(Es, e._currentValue), (e._currentValue = l));
  }
  function Gl(t) {
    ((t._currentValue = Es.current), M(Es));
  }
  function As(t, e, l) {
    for (; t !== null;) {
      var n = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), n !== null && (n.childLanes |= e))
          : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function xs(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null;) {
      var u = a.dependencies;
      if (u !== null) {
        var s = a.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var o = u;
          u = a;
          for (var g = 0; g < e.length; g++)
            if (o.context === e[g]) {
              ((u.lanes |= l),
                (o = u.alternate),
                o !== null && (o.lanes |= l),
                As(u.return, l, t),
                n || (s = null));
              break t;
            }
          u = o.next;
        }
      } else if (a.tag === 18) {
        if (((s = a.return), s === null)) throw Error(f(341));
        ((s.lanes |= l),
          (u = s.alternate),
          u !== null && (u.lanes |= l),
          As(s, l, t),
          (s = null));
      } else s = a.child;
      if (s !== null) s.return = a;
      else
        for (s = a; s !== null;) {
          if (s === t) {
            s = null;
            break;
          }
          if (((a = s.sibling), a !== null)) {
            ((a.return = s.return), (s = a));
            break;
          }
          s = s.return;
        }
      a = s;
    }
  }
  function Ea(t, e, l, n) {
    t = null;
    for (var a = e, u = !1; a !== null;) {
      if (!u) {
        if ((a.flags & 524288) !== 0) u = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var s = a.alternate;
        if (s === null) throw Error(f(387));
        if (((s = s.memoizedProps), s !== null)) {
          var o = a.type;
          Pe(a.pendingProps.value, s.value) ||
            (t !== null ? t.push(o) : (t = [o]));
        }
      } else if (a === et.current) {
        if (((s = a.alternate), s === null)) throw Error(f(387));
        s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
          (t !== null ? t.push(ku) : (t = [ku]));
      }
      a = a.return;
    }
    (t !== null && xs(e, t, l, n), (e.flags |= 262144));
  }
  function Ai(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Pe(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function Qn(t) {
    ((Xn = t),
      (wl = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function Re(t) {
    return Co(Xn, t);
  }
  function xi(t, e) {
    return (Xn === null && Qn(t), Co(t, e));
  }
  function Co(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), wl === null)) {
      if (t === null) throw Error(f(308));
      ((wl = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else wl = wl.next = e;
    return l;
  }
  var Ry =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, n) {
                  t.push(n);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                }));
            };
          },
    Uy = i.unstable_scheduleCallback,
    jy = i.unstable_NormalPriority,
    pe = {
      $$typeof: tt,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function zs() {
    return { controller: new Ry(), data: new Map(), refCount: 0 };
  }
  function _u(t) {
    (t.refCount--,
      t.refCount === 0 &&
        Uy(jy, function () {
          t.controller.abort();
        }));
  }
  var Tu = null,
    Ns = 0,
    Aa = 0,
    xa = null;
  function Hy(t, e) {
    if (Tu === null) {
      var l = (Tu = []);
      ((Ns = 0),
        (Aa = Df()),
        (xa = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        }));
    }
    return (Ns++, e.then(Mo, Mo), e);
  }
  function Mo() {
    if (--Ns === 0 && Tu !== null) {
      xa !== null && (xa.status = "fulfilled");
      var t = Tu;
      ((Tu = null), (Aa = 0), (xa = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function qy(t, e) {
    var l = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (a) {
          l.push(a);
        },
      };
    return (
      t.then(
        function () {
          ((n.status = "fulfilled"), (n.value = e));
          for (var a = 0; a < l.length; a++) (0, l[a])(e);
        },
        function (a) {
          for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
            (0, l[a])(void 0);
        },
      ),
      n
    );
  }
  var Do = N.S;
  N.S = function (t, e) {
    ((mh = Et()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        Hy(t, e),
      Do !== null && Do(t, e));
  };
  var Vn = v(null);
  function Os() {
    var t = Vn.current;
    return t !== null ? t : ne.pooledCache;
  }
  function zi(t, e) {
    e === null ? Z(Vn, Vn.current) : Z(Vn, e.pool);
  }
  function Ro() {
    var t = Os();
    return t === null ? null : { parent: pe._currentValue, pool: t };
  }
  var za = Error(f(460)),
    Cs = Error(f(474)),
    Ni = Error(f(542)),
    Oi = { then: function () {} };
  function Uo(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function jo(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(ql, ql), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), qo(t), t);
      default:
        if (typeof e.status == "string") e.then(ql, ql);
        else {
          if (((t = ne), t !== null && 100 < t.shellSuspendCounter))
            throw Error(f(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (n) {
                if (e.status === "pending") {
                  var a = e;
                  ((a.status = "fulfilled"), (a.value = n));
                }
              },
              function (n) {
                if (e.status === "pending") {
                  var a = e;
                  ((a.status = "rejected"), (a.reason = n));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), qo(t), t);
        }
        throw ((Kn = e), za);
    }
  }
  function Zn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((Kn = l), za)
        : l;
    }
  }
  var Kn = null;
  function Ho() {
    if (Kn === null) throw Error(f(459));
    var t = Kn;
    return ((Kn = null), t);
  }
  function qo(t) {
    if (t === za || t === Ni) throw Error(f(483));
  }
  var Na = null,
    Eu = 0;
  function Ci(t) {
    var e = Eu;
    return ((Eu += 1), Na === null && (Na = []), jo(Na, t, e));
  }
  function Au(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function Mi(t, e) {
    throw e.$$typeof === q
      ? Error(f(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          f(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function Bo(t) {
    function e(_, b) {
      if (t) {
        var A = _.deletions;
        A === null ? ((_.deletions = [b]), (_.flags |= 16)) : A.push(b);
      }
    }
    function l(_, b) {
      if (!t) return null;
      for (; b !== null;) (e(_, b), (b = b.sibling));
      return null;
    }
    function n(_) {
      for (var b = new Map(); _ !== null;)
        (_.key !== null ? b.set(_.key, _) : b.set(_.index, _), (_ = _.sibling));
      return b;
    }
    function a(_, b) {
      return ((_ = Ll(_, b)), (_.index = 0), (_.sibling = null), _);
    }
    function u(_, b, A) {
      return (
        (_.index = A),
        t
          ? ((A = _.alternate),
            A !== null
              ? ((A = A.index), A < b ? ((_.flags |= 67108866), b) : A)
              : ((_.flags |= 67108866), b))
          : ((_.flags |= 1048576), b)
      );
    }
    function s(_) {
      return (t && _.alternate === null && (_.flags |= 67108866), _);
    }
    function o(_, b, A, j) {
      return b === null || b.tag !== 6
        ? ((b = gs(A, _.mode, j)), (b.return = _), b)
        : ((b = a(b, A)), (b.return = _), b);
    }
    function g(_, b, A, j) {
      var vt = A.type;
      return vt === $
        ? U(_, b, A.props.children, j, A.key)
        : b !== null &&
            (b.elementType === vt ||
              (typeof vt == "object" &&
                vt !== null &&
                vt.$$typeof === gt &&
                Zn(vt) === b.type))
          ? ((b = a(b, A.props)), Au(b, A), (b.return = _), b)
          : ((b = Ti(A.type, A.key, A.props, null, _.mode, j)),
            Au(b, A),
            (b.return = _),
            b);
    }
    function x(_, b, A, j) {
      return b === null ||
        b.tag !== 4 ||
        b.stateNode.containerInfo !== A.containerInfo ||
        b.stateNode.implementation !== A.implementation
        ? ((b = ps(A, _.mode, j)), (b.return = _), b)
        : ((b = a(b, A.children || [])), (b.return = _), b);
    }
    function U(_, b, A, j, vt) {
      return b === null || b.tag !== 7
        ? ((b = wn(A, _.mode, j, vt)), (b.return = _), b)
        : ((b = a(b, A)), (b.return = _), b);
    }
    function B(_, b, A) {
      if (
        (typeof b == "string" && b !== "") ||
        typeof b == "number" ||
        typeof b == "bigint"
      )
        return ((b = gs("" + b, _.mode, A)), (b.return = _), b);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Q:
            return (
              (A = Ti(b.type, b.key, b.props, null, _.mode, A)),
              Au(A, b),
              (A.return = _),
              A
            );
          case k:
            return ((b = ps(b, _.mode, A)), (b.return = _), b);
          case gt:
            return ((b = Zn(b)), B(_, b, A));
        }
        if (St(b) || yt(b))
          return ((b = wn(b, _.mode, A, null)), (b.return = _), b);
        if (typeof b.then == "function") return B(_, Ci(b), A);
        if (b.$$typeof === tt) return B(_, xi(_, b), A);
        Mi(_, b);
      }
      return null;
    }
    function O(_, b, A, j) {
      var vt = b !== null ? b.key : null;
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return vt !== null ? null : o(_, b, "" + A, j);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Q:
            return A.key === vt ? g(_, b, A, j) : null;
          case k:
            return A.key === vt ? x(_, b, A, j) : null;
          case gt:
            return ((A = Zn(A)), O(_, b, A, j));
        }
        if (St(A) || yt(A)) return vt !== null ? null : U(_, b, A, j, null);
        if (typeof A.then == "function") return O(_, b, Ci(A), j);
        if (A.$$typeof === tt) return O(_, b, xi(_, A), j);
        Mi(_, A);
      }
      return null;
    }
    function D(_, b, A, j, vt) {
      if (
        (typeof j == "string" && j !== "") ||
        typeof j == "number" ||
        typeof j == "bigint"
      )
        return ((_ = _.get(A) || null), o(b, _, "" + j, vt));
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case Q:
            return (
              (_ = _.get(j.key === null ? A : j.key) || null),
              g(b, _, j, vt)
            );
          case k:
            return (
              (_ = _.get(j.key === null ? A : j.key) || null),
              x(b, _, j, vt)
            );
          case gt:
            return ((j = Zn(j)), D(_, b, A, j, vt));
        }
        if (St(j) || yt(j))
          return ((_ = _.get(A) || null), U(b, _, j, vt, null));
        if (typeof j.then == "function") return D(_, b, A, Ci(j), vt);
        if (j.$$typeof === tt) return D(_, b, A, xi(b, j), vt);
        Mi(b, j);
      }
      return null;
    }
    function it(_, b, A, j) {
      for (
        var vt = null, Vt = null, rt = b, Mt = (b = 0), qt = null;
        rt !== null && Mt < A.length;
        Mt++
      ) {
        rt.index > Mt ? ((qt = rt), (rt = null)) : (qt = rt.sibling);
        var Zt = O(_, rt, A[Mt], j);
        if (Zt === null) {
          rt === null && (rt = qt);
          break;
        }
        (t && rt && Zt.alternate === null && e(_, rt),
          (b = u(Zt, b, Mt)),
          Vt === null ? (vt = Zt) : (Vt.sibling = Zt),
          (Vt = Zt),
          (rt = qt));
      }
      if (Mt === A.length) return (l(_, rt), Gt && Yl(_, Mt), vt);
      if (rt === null) {
        for (; Mt < A.length; Mt++)
          ((rt = B(_, A[Mt], j)),
            rt !== null &&
              ((b = u(rt, b, Mt)),
              Vt === null ? (vt = rt) : (Vt.sibling = rt),
              (Vt = rt)));
        return (Gt && Yl(_, Mt), vt);
      }
      for (rt = n(rt); Mt < A.length; Mt++)
        ((qt = D(rt, _, Mt, A[Mt], j)),
          qt !== null &&
            (t &&
              qt.alternate !== null &&
              rt.delete(qt.key === null ? Mt : qt.key),
            (b = u(qt, b, Mt)),
            Vt === null ? (vt = qt) : (Vt.sibling = qt),
            (Vt = qt)));
      return (
        t &&
          rt.forEach(function (Cn) {
            return e(_, Cn);
          }),
        Gt && Yl(_, Mt),
        vt
      );
    }
    function pt(_, b, A, j) {
      if (A == null) throw Error(f(151));
      for (
        var vt = null,
          Vt = null,
          rt = b,
          Mt = (b = 0),
          qt = null,
          Zt = A.next();
        rt !== null && !Zt.done;
        Mt++, Zt = A.next()
      ) {
        rt.index > Mt ? ((qt = rt), (rt = null)) : (qt = rt.sibling);
        var Cn = O(_, rt, Zt.value, j);
        if (Cn === null) {
          rt === null && (rt = qt);
          break;
        }
        (t && rt && Cn.alternate === null && e(_, rt),
          (b = u(Cn, b, Mt)),
          Vt === null ? (vt = Cn) : (Vt.sibling = Cn),
          (Vt = Cn),
          (rt = qt));
      }
      if (Zt.done) return (l(_, rt), Gt && Yl(_, Mt), vt);
      if (rt === null) {
        for (; !Zt.done; Mt++, Zt = A.next())
          ((Zt = B(_, Zt.value, j)),
            Zt !== null &&
              ((b = u(Zt, b, Mt)),
              Vt === null ? (vt = Zt) : (Vt.sibling = Zt),
              (Vt = Zt)));
        return (Gt && Yl(_, Mt), vt);
      }
      for (rt = n(rt); !Zt.done; Mt++, Zt = A.next())
        ((Zt = D(rt, _, Mt, Zt.value, j)),
          Zt !== null &&
            (t &&
              Zt.alternate !== null &&
              rt.delete(Zt.key === null ? Mt : Zt.key),
            (b = u(Zt, b, Mt)),
            Vt === null ? (vt = Zt) : (Vt.sibling = Zt),
            (Vt = Zt)));
      return (
        t &&
          rt.forEach(function (kv) {
            return e(_, kv);
          }),
        Gt && Yl(_, Mt),
        vt
      );
    }
    function ee(_, b, A, j) {
      if (
        (typeof A == "object" &&
          A !== null &&
          A.type === $ &&
          A.key === null &&
          (A = A.props.children),
        typeof A == "object" && A !== null)
      ) {
        switch (A.$$typeof) {
          case Q:
            t: {
              for (var vt = A.key; b !== null;) {
                if (b.key === vt) {
                  if (((vt = A.type), vt === $)) {
                    if (b.tag === 7) {
                      (l(_, b.sibling),
                        (j = a(b, A.props.children)),
                        (j.return = _),
                        (_ = j));
                      break t;
                    }
                  } else if (
                    b.elementType === vt ||
                    (typeof vt == "object" &&
                      vt !== null &&
                      vt.$$typeof === gt &&
                      Zn(vt) === b.type)
                  ) {
                    (l(_, b.sibling),
                      (j = a(b, A.props)),
                      Au(j, A),
                      (j.return = _),
                      (_ = j));
                    break t;
                  }
                  l(_, b);
                  break;
                } else e(_, b);
                b = b.sibling;
              }
              A.type === $
                ? ((j = wn(A.props.children, _.mode, j, A.key)),
                  (j.return = _),
                  (_ = j))
                : ((j = Ti(A.type, A.key, A.props, null, _.mode, j)),
                  Au(j, A),
                  (j.return = _),
                  (_ = j));
            }
            return s(_);
          case k:
            t: {
              for (vt = A.key; b !== null;) {
                if (b.key === vt)
                  if (
                    b.tag === 4 &&
                    b.stateNode.containerInfo === A.containerInfo &&
                    b.stateNode.implementation === A.implementation
                  ) {
                    (l(_, b.sibling),
                      (j = a(b, A.children || [])),
                      (j.return = _),
                      (_ = j));
                    break t;
                  } else {
                    l(_, b);
                    break;
                  }
                else e(_, b);
                b = b.sibling;
              }
              ((j = ps(A, _.mode, j)), (j.return = _), (_ = j));
            }
            return s(_);
          case gt:
            return ((A = Zn(A)), ee(_, b, A, j));
        }
        if (St(A)) return it(_, b, A, j);
        if (yt(A)) {
          if (((vt = yt(A)), typeof vt != "function")) throw Error(f(150));
          return ((A = vt.call(A)), pt(_, b, A, j));
        }
        if (typeof A.then == "function") return ee(_, b, Ci(A), j);
        if (A.$$typeof === tt) return ee(_, b, xi(_, A), j);
        Mi(_, A);
      }
      return (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
        ? ((A = "" + A),
          b !== null && b.tag === 6
            ? (l(_, b.sibling), (j = a(b, A)), (j.return = _), (_ = j))
            : (l(_, b), (j = gs(A, _.mode, j)), (j.return = _), (_ = j)),
          s(_))
        : l(_, b);
    }
    return function (_, b, A, j) {
      try {
        Eu = 0;
        var vt = ee(_, b, A, j);
        return ((Na = null), vt);
      } catch (rt) {
        if (rt === za || rt === Ni) throw rt;
        var Vt = tl(29, rt, null, _.mode);
        return ((Vt.lanes = j), (Vt.return = _), Vt);
      } finally {
      }
    };
  }
  var kn = Bo(!0),
    Lo = Bo(!1),
    dn = !1;
  function Ms(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Ds(t, e) {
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
  function hn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function mn(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), ($t & 2) !== 0)) {
      var a = n.pending;
      return (
        a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (n.pending = e),
        (e = _i(t)),
        _o(t, null, l),
        e
      );
    }
    return (Si(t, n, e, l), _i(t));
  }
  function xu(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), Xc(t, l));
    }
  }
  function Rs(t, e) {
    var l = t.updateQueue,
      n = t.alternate;
    if (n !== null && ((n = n.updateQueue), l === n)) {
      var a = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (u === null ? (a = u = s) : (u = u.next = s), (l = l.next));
        } while (l !== null);
        u === null ? (a = u = e) : (u = u.next = e);
      } else a = u = e;
      ((l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: u,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e));
  }
  var Us = !1;
  function zu() {
    if (Us) {
      var t = xa;
      if (t !== null) throw t;
    }
  }
  function Nu(t, e, l, n) {
    Us = !1;
    var a = t.updateQueue;
    dn = !1;
    var u = a.firstBaseUpdate,
      s = a.lastBaseUpdate,
      o = a.shared.pending;
    if (o !== null) {
      a.shared.pending = null;
      var g = o,
        x = g.next;
      ((g.next = null), s === null ? (u = x) : (s.next = x), (s = g));
      var U = t.alternate;
      U !== null &&
        ((U = U.updateQueue),
        (o = U.lastBaseUpdate),
        o !== s &&
          (o === null ? (U.firstBaseUpdate = x) : (o.next = x),
          (U.lastBaseUpdate = g)));
    }
    if (u !== null) {
      var B = a.baseState;
      ((s = 0), (U = x = g = null), (o = u));
      do {
        var O = o.lane & -536870913,
          D = O !== o.lane;
        if (D ? (Ht & O) === O : (n & O) === O) {
          (O !== 0 && O === Aa && (Us = !0),
            U !== null &&
              (U = U.next =
                {
                  lane: 0,
                  tag: o.tag,
                  payload: o.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var it = t,
              pt = o;
            O = e;
            var ee = l;
            switch (pt.tag) {
              case 1:
                if (((it = pt.payload), typeof it == "function")) {
                  B = it.call(ee, B, O);
                  break t;
                }
                B = it;
                break t;
              case 3:
                it.flags = (it.flags & -65537) | 128;
              case 0:
                if (
                  ((it = pt.payload),
                  (O = typeof it == "function" ? it.call(ee, B, O) : it),
                  O == null)
                )
                  break t;
                B = C({}, B, O);
                break t;
              case 2:
                dn = !0;
            }
          }
          ((O = o.callback),
            O !== null &&
              ((t.flags |= 64),
              D && (t.flags |= 8192),
              (D = a.callbacks),
              D === null ? (a.callbacks = [O]) : D.push(O)));
        } else
          ((D = {
            lane: O,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null,
          }),
            U === null ? ((x = U = D), (g = B)) : (U = U.next = D),
            (s |= O));
        if (((o = o.next), o === null)) {
          if (((o = a.shared.pending), o === null)) break;
          ((D = o),
            (o = D.next),
            (D.next = null),
            (a.lastBaseUpdate = D),
            (a.shared.pending = null));
        }
      } while (!0);
      (U === null && (g = B),
        (a.baseState = g),
        (a.firstBaseUpdate = x),
        (a.lastBaseUpdate = U),
        u === null && (a.shared.lanes = 0),
        (bn |= s),
        (t.lanes = s),
        (t.memoizedState = B));
    }
  }
  function Yo(t, e) {
    if (typeof t != "function") throw Error(f(191, t));
    t.call(e);
  }
  function wo(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) Yo(l[t], e);
  }
  var Oa = v(null),
    Di = v(0);
  function Go(t, e) {
    ((t = Wl), Z(Di, t), Z(Oa, e), (Wl = t | e.baseLanes));
  }
  function js() {
    (Z(Di, Wl), Z(Oa, Oa.current));
  }
  function Hs() {
    ((Wl = Di.current), M(Oa), M(Di));
  }
  var el = v(null),
    yl = null;
  function yn(t) {
    var e = t.alternate;
    (Z(ye, ye.current & 1),
      Z(el, t),
      yl === null &&
        (e === null || Oa.current !== null || e.memoizedState !== null) &&
        (yl = t));
  }
  function qs(t) {
    (Z(ye, ye.current), Z(el, t), yl === null && (yl = t));
  }
  function Xo(t) {
    t.tag === 22
      ? (Z(ye, ye.current), Z(el, t), yl === null && (yl = t))
      : vn();
  }
  function vn() {
    (Z(ye, ye.current), Z(el, el.current));
  }
  function ll(t) {
    (M(el), yl === t && (yl = null), M(ye));
  }
  var ye = v(0);
  function Ri(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Qf(l) || Vf(l)))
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
  var Xl = 0,
    Ot = null,
    Pt = null,
    be = null,
    Ui = !1,
    Ca = !1,
    Jn = !1,
    ji = 0,
    Ou = 0,
    Ma = null,
    By = 0;
  function he() {
    throw Error(f(321));
  }
  function Bs(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Pe(t[l], e[l])) return !1;
    return !0;
  }
  function Ls(t, e, l, n, a, u) {
    return (
      (Xl = u),
      (Ot = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (N.H = t === null || t.memoizedState === null ? xd : Ps),
      (Jn = !1),
      (u = l(n, a)),
      (Jn = !1),
      Ca && (u = Vo(e, l, n, a)),
      Qo(t),
      u
    );
  }
  function Qo(t) {
    N.H = Du;
    var e = Pt !== null && Pt.next !== null;
    if (((Xl = 0), (be = Pt = Ot = null), (Ui = !1), (Ou = 0), (Ma = null), e))
      throw Error(f(300));
    t === null ||
      Se ||
      ((t = t.dependencies), t !== null && Ai(t) && (Se = !0));
  }
  function Vo(t, e, l, n) {
    Ot = t;
    var a = 0;
    do {
      if ((Ca && (Ma = null), (Ou = 0), (Ca = !1), 25 <= a))
        throw Error(f(301));
      if (((a += 1), (be = Pt = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((N.H = zd), (u = e(l, n)));
    } while (Ca);
    return u;
  }
  function Ly() {
    var t = N.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Cu(e) : e),
      (t = t.useState()[0]),
      (Pt !== null ? Pt.memoizedState : null) !== t && (Ot.flags |= 1024),
      e
    );
  }
  function Ys() {
    var t = ji !== 0;
    return ((ji = 0), t);
  }
  function ws(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function Gs(t) {
    if (Ui) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      Ui = !1;
    }
    ((Xl = 0), (be = Pt = Ot = null), (Ca = !1), (Ou = ji = 0), (Ma = null));
  }
  function we() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (be === null ? (Ot.memoizedState = be = t) : (be = be.next = t), be);
  }
  function ve() {
    if (Pt === null) {
      var t = Ot.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Pt.next;
    var e = be === null ? Ot.memoizedState : be.next;
    if (e !== null) ((be = e), (Pt = t));
    else {
      if (t === null)
        throw Ot.alternate === null ? Error(f(467)) : Error(f(310));
      ((Pt = t),
        (t = {
          memoizedState: Pt.memoizedState,
          baseState: Pt.baseState,
          baseQueue: Pt.baseQueue,
          queue: Pt.queue,
          next: null,
        }),
        be === null ? (Ot.memoizedState = be = t) : (be = be.next = t));
    }
    return be;
  }
  function Hi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Cu(t) {
    var e = Ou;
    return (
      (Ou += 1),
      Ma === null && (Ma = []),
      (t = jo(Ma, t, e)),
      (e = Ot),
      (be === null ? e.memoizedState : be.next) === null &&
        ((e = e.alternate),
        (N.H = e === null || e.memoizedState === null ? xd : Ps)),
      t
    );
  }
  function qi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Cu(t);
      if (t.$$typeof === tt) return Re(t);
    }
    throw Error(f(438, String(t)));
  }
  function Xs(t) {
    var e = null,
      l = Ot.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var n = Ot.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (e = {
              data: n.data.map(function (a) {
                return a.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = Hi()), (Ot.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++) l[n] = Kt;
    return (e.index++, l);
  }
  function Ql(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Bi(t) {
    var e = ve();
    return Qs(e, Pt, t);
  }
  function Qs(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue,
      u = n.pending;
    if (u !== null) {
      if (a !== null) {
        var s = a.next;
        ((a.next = u.next), (u.next = s));
      }
      ((e.baseQueue = a = u), (n.pending = null));
    }
    if (((u = t.baseState), a === null)) t.memoizedState = u;
    else {
      e = a.next;
      var o = (s = null),
        g = null,
        x = e,
        U = !1;
      do {
        var B = x.lane & -536870913;
        if (B !== x.lane ? (Ht & B) === B : (Xl & B) === B) {
          var O = x.revertLane;
          if (O === 0)
            (g !== null &&
              (g = g.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: x.action,
                  hasEagerState: x.hasEagerState,
                  eagerState: x.eagerState,
                  next: null,
                }),
              B === Aa && (U = !0));
          else if ((Xl & O) === O) {
            ((x = x.next), O === Aa && (U = !0));
            continue;
          } else
            ((B = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null,
            }),
              g === null ? ((o = g = B), (s = u)) : (g = g.next = B),
              (Ot.lanes |= O),
              (bn |= O));
          ((B = x.action),
            Jn && l(u, B),
            (u = x.hasEagerState ? x.eagerState : l(u, B)));
        } else
          ((O = {
            lane: B,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null,
          }),
            g === null ? ((o = g = O), (s = u)) : (g = g.next = O),
            (Ot.lanes |= B),
            (bn |= B));
        x = x.next;
      } while (x !== null && x !== e);
      if (
        (g === null ? (s = u) : (g.next = o),
        !Pe(u, t.memoizedState) && ((Se = !0), U && ((l = xa), l !== null)))
      )
        throw l;
      ((t.memoizedState = u),
        (t.baseState = s),
        (t.baseQueue = g),
        (n.lastRenderedState = u));
    }
    return (a === null && (n.lanes = 0), [t.memoizedState, n.dispatch]);
  }
  function Vs(t) {
    var e = ve(),
      l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch,
      a = l.pending,
      u = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var s = (a = a.next);
      do ((u = t(u, s.action)), (s = s.next));
      while (s !== a);
      (Pe(u, e.memoizedState) || (Se = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, n];
  }
  function Zo(t, e, l) {
    var n = Ot,
      a = ve(),
      u = Gt;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var s = !Pe((Pt || a).memoizedState, l);
    if (
      (s && ((a.memoizedState = l), (Se = !0)),
      (a = a.queue),
      ks(Jo.bind(null, n, a, t), [t]),
      a.getSnapshot !== e || s || (be !== null && be.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        Da(9, { destroy: void 0 }, ko.bind(null, n, a, l, e), null),
        ne === null)
      )
        throw Error(f(349));
      u || (Xl & 127) !== 0 || Ko(n, e, l);
    }
    return l;
  }
  function Ko(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = Ot.updateQueue),
      e === null
        ? ((e = Hi()), (Ot.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function ko(t, e, l, n) {
    ((e.value = l), (e.getSnapshot = n), $o(e) && Wo(t));
  }
  function Jo(t, e, l) {
    return l(function () {
      $o(e) && Wo(t);
    });
  }
  function $o(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Pe(t, l);
    } catch {
      return !0;
    }
  }
  function Wo(t) {
    var e = Yn(t, 2);
    e !== null && $e(e, t, 2);
  }
  function Zs(t) {
    var e = we();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), Jn)) {
        Xe(!0);
        try {
          l();
        } finally {
          Xe(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ql,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Fo(t, e, l, n) {
    return ((t.baseState = l), Qs(t, Pt, typeof n == "function" ? n : Ql));
  }
  function Yy(t, e, l, n, a) {
    if (wi(t)) throw Error(f(485));
    if (((t = e.action), t !== null)) {
      var u = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (s) {
          u.listeners.push(s);
        },
      };
      (N.T !== null ? l(!0) : (u.isTransition = !1),
        n(u),
        (l = e.pending),
        l === null
          ? ((u.next = e.pending = u), Io(e, u))
          : ((u.next = l.next), (e.pending = l.next = u)));
    }
  }
  function Io(t, e) {
    var l = e.action,
      n = e.payload,
      a = t.state;
    if (e.isTransition) {
      var u = N.T,
        s = {};
      N.T = s;
      try {
        var o = l(a, n),
          g = N.S;
        (g !== null && g(s, o), Po(t, e, o));
      } catch (x) {
        Ks(t, e, x);
      } finally {
        (u !== null && s.types !== null && (u.types = s.types), (N.T = u));
      }
    } else
      try {
        ((u = l(a, n)), Po(t, e, u));
      } catch (x) {
        Ks(t, e, x);
      }
  }
  function Po(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            td(t, e, n);
          },
          function (n) {
            return Ks(t, e, n);
          },
        )
      : td(t, e, l);
  }
  function td(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      ed(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), Io(t, l))));
  }
  function Ks(t, e, l) {
    var n = t.pending;
    if (((t.pending = null), n !== null)) {
      n = n.next;
      do ((e.status = "rejected"), (e.reason = l), ed(e), (e = e.next));
      while (e !== n);
    }
    t.action = null;
  }
  function ed(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function ld(t, e) {
    return e;
  }
  function nd(t, e) {
    if (Gt) {
      var l = ne.formState;
      if (l !== null) {
        t: {
          var n = Ot;
          if (Gt) {
            if (ce) {
              e: {
                for (var a = ce, u = ml; a.nodeType !== 8;) {
                  if (!u) {
                    a = null;
                    break e;
                  }
                  if (((a = vl(a.nextSibling)), a === null)) {
                    a = null;
                    break e;
                  }
                }
                ((u = a.data), (a = u === "F!" || u === "F" ? a : null));
              }
              if (a) {
                ((ce = vl(a.nextSibling)), (n = a.data === "F!"));
                break t;
              }
            }
            rn(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return (
      (l = we()),
      (l.memoizedState = l.baseState = e),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ld,
        lastRenderedState: e,
      }),
      (l.queue = n),
      (l = Td.bind(null, Ot, n)),
      (n.dispatch = l),
      (n = Zs(!1)),
      (u = Is.bind(null, Ot, !1, n.queue)),
      (n = we()),
      (a = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = a),
      (l = Yy.bind(null, Ot, a, u, l)),
      (a.dispatch = l),
      (n.memoizedState = t),
      [e, l, !1]
    );
  }
  function ad(t) {
    var e = ve();
    return ud(e, Pt, t);
  }
  function ud(t, e, l) {
    if (
      ((e = Qs(t, e, ld)[0]),
      (t = Bi(Ql)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var n = Cu(e);
      } catch (s) {
        throw s === za ? Ni : s;
      }
    else n = e;
    e = ve();
    var a = e.queue,
      u = a.dispatch;
    return (
      l !== e.memoizedState &&
        ((Ot.flags |= 2048),
        Da(9, { destroy: void 0 }, wy.bind(null, a, l), null)),
      [n, u, t]
    );
  }
  function wy(t, e) {
    t.action = e;
  }
  function id(t) {
    var e = ve(),
      l = Pt;
    if (l !== null) return ud(e, l, t);
    (ve(), (e = e.memoizedState), (l = ve()));
    var n = l.queue.dispatch;
    return ((l.memoizedState = t), [e, n, !1]);
  }
  function Da(t, e, l, n) {
    return (
      (t = { tag: t, create: l, deps: n, inst: e, next: null }),
      (e = Ot.updateQueue),
      e === null && ((e = Hi()), (Ot.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((n = l.next), (l.next = t), (t.next = n), (e.lastEffect = t)),
      t
    );
  }
  function cd() {
    return ve().memoizedState;
  }
  function Li(t, e, l, n) {
    var a = we();
    ((Ot.flags |= t),
      (a.memoizedState = Da(
        1 | e,
        { destroy: void 0 },
        l,
        n === void 0 ? null : n,
      )));
  }
  function Yi(t, e, l, n) {
    var a = ve();
    n = n === void 0 ? null : n;
    var u = a.memoizedState.inst;
    Pt !== null && n !== null && Bs(n, Pt.memoizedState.deps)
      ? (a.memoizedState = Da(e, u, l, n))
      : ((Ot.flags |= t), (a.memoizedState = Da(1 | e, u, l, n)));
  }
  function sd(t, e) {
    Li(8390656, 8, t, e);
  }
  function ks(t, e) {
    Yi(2048, 8, t, e);
  }
  function Gy(t) {
    Ot.flags |= 4;
    var e = Ot.updateQueue;
    if (e === null) ((e = Hi()), (Ot.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function fd(t) {
    var e = ve().memoizedState;
    return (
      Gy({ ref: e, nextImpl: t }),
      function () {
        if (($t & 2) !== 0) throw Error(f(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function rd(t, e) {
    return Yi(4, 2, t, e);
  }
  function od(t, e) {
    return Yi(4, 4, t, e);
  }
  function dd(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function () {
        typeof l == "function" ? l() : e(null);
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
  function hd(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), Yi(4, 4, dd.bind(null, e, t), l));
  }
  function Js() {}
  function md(t, e) {
    var l = ve();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Bs(e, n[1]) ? n[0] : ((l.memoizedState = [t, e]), t);
  }
  function yd(t, e) {
    var l = ve();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && Bs(e, n[1])) return n[0];
    if (((n = t()), Jn)) {
      Xe(!0);
      try {
        t();
      } finally {
        Xe(!1);
      }
    }
    return ((l.memoizedState = [n, e]), n);
  }
  function $s(t, e, l) {
    return l === void 0 || ((Xl & 1073741824) !== 0 && (Ht & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = vh()), (Ot.lanes |= t), (bn |= t), l);
  }
  function vd(t, e, l, n) {
    return Pe(l, e)
      ? l
      : Oa.current !== null
        ? ((t = $s(t, l, n)), Pe(t, e) || (Se = !0), t)
        : (Xl & 42) === 0 || ((Xl & 1073741824) !== 0 && (Ht & 261930) === 0)
          ? ((Se = !0), (t.memoizedState = l))
          : ((t = vh()), (Ot.lanes |= t), (bn |= t), e);
  }
  function gd(t, e, l, n, a) {
    var u = G.p;
    G.p = u !== 0 && 8 > u ? u : 8;
    var s = N.T,
      o = {};
    ((N.T = o), Is(t, !1, e, l));
    try {
      var g = a(),
        x = N.S;
      if (
        (x !== null && x(o, g),
        g !== null && typeof g == "object" && typeof g.then == "function")
      ) {
        var U = qy(g, n);
        Mu(t, e, U, ul(t));
      } else Mu(t, e, n, ul(t));
    } catch (B) {
      Mu(t, e, { then: function () {}, status: "rejected", reason: B }, ul());
    } finally {
      ((G.p = u),
        s !== null && o.types !== null && (s.types = o.types),
        (N.T = s));
    }
  }
  function Xy() {}
  function Ws(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var a = pd(t).queue;
    gd(
      t,
      a,
      e,
      V,
      l === null
        ? Xy
        : function () {
            return (bd(t), l(n));
          },
    );
  }
  function pd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: V,
      baseState: V,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ql,
        lastRenderedState: V,
      },
      next: null,
    };
    var l = {};
    return (
      (e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ql,
          lastRenderedState: l,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function bd(t) {
    var e = pd(t);
    (e.next === null && (e = t.alternate.memoizedState),
      Mu(t, e.next.queue, {}, ul()));
  }
  function Fs() {
    return Re(ku);
  }
  function Sd() {
    return ve().memoizedState;
  }
  function _d() {
    return ve().memoizedState;
  }
  function Qy(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = ul();
          t = hn(l);
          var n = mn(e, t, l);
          (n !== null && ($e(n, e, l), xu(n, e, l)),
            (e = { cache: zs() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function Vy(t, e, l) {
    var n = ul();
    ((l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      wi(t)
        ? Ed(e, l)
        : ((l = ys(t, e, l, n)), l !== null && ($e(l, t, n), Ad(l, e, n))));
  }
  function Td(t, e, l) {
    var n = ul();
    Mu(t, e, l, n);
  }
  function Mu(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (wi(t)) Ed(e, a);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var s = e.lastRenderedState,
            o = u(s, l);
          if (((a.hasEagerState = !0), (a.eagerState = o), Pe(o, s)))
            return (Si(t, e, a, 0), ne === null && bi(), !1);
        } catch {
        } finally {
        }
      if (((l = ys(t, e, a, n)), l !== null))
        return ($e(l, t, n), Ad(l, e, n), !0);
    }
    return !1;
  }
  function Is(t, e, l, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: Df(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      wi(t))
    ) {
      if (e) throw Error(f(479));
    } else ((e = ys(t, l, n, 2)), e !== null && $e(e, t, 2));
  }
  function wi(t) {
    var e = t.alternate;
    return t === Ot || (e !== null && e === Ot);
  }
  function Ed(t, e) {
    Ca = Ui = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function Ad(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), Xc(t, l));
    }
  }
  var Du = {
    readContext: Re,
    use: qi,
    useCallback: he,
    useContext: he,
    useEffect: he,
    useImperativeHandle: he,
    useLayoutEffect: he,
    useInsertionEffect: he,
    useMemo: he,
    useReducer: he,
    useRef: he,
    useState: he,
    useDebugValue: he,
    useDeferredValue: he,
    useTransition: he,
    useSyncExternalStore: he,
    useId: he,
    useHostTransitionStatus: he,
    useFormState: he,
    useActionState: he,
    useOptimistic: he,
    useMemoCache: he,
    useCacheRefresh: he,
  };
  Du.useEffectEvent = he;
  var xd = {
      readContext: Re,
      use: qi,
      useCallback: function (t, e) {
        return ((we().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: Re,
      useEffect: sd,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          Li(4194308, 4, dd.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return Li(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        Li(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = we();
        e = e === void 0 ? null : e;
        var n = t();
        if (Jn) {
          Xe(!0);
          try {
            t();
          } finally {
            Xe(!1);
          }
        }
        return ((l.memoizedState = [n, e]), n);
      },
      useReducer: function (t, e, l) {
        var n = we();
        if (l !== void 0) {
          var a = l(e);
          if (Jn) {
            Xe(!0);
            try {
              l(e);
            } finally {
              Xe(!1);
            }
          }
        } else a = e;
        return (
          (n.memoizedState = n.baseState = a),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: a,
          }),
          (n.queue = t),
          (t = t.dispatch = Vy.bind(null, Ot, t)),
          [n.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = we();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = Zs(t);
        var e = t.queue,
          l = Td.bind(null, Ot, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: Js,
      useDeferredValue: function (t, e) {
        var l = we();
        return $s(l, t, e);
      },
      useTransition: function () {
        var t = Zs(!1);
        return (
          (t = gd.bind(null, Ot, t.queue, !0, !1)),
          (we().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var n = Ot,
          a = we();
        if (Gt) {
          if (l === void 0) throw Error(f(407));
          l = l();
        } else {
          if (((l = e()), ne === null)) throw Error(f(349));
          (Ht & 127) !== 0 || Ko(n, e, l);
        }
        a.memoizedState = l;
        var u = { value: l, getSnapshot: e };
        return (
          (a.queue = u),
          sd(Jo.bind(null, n, u, t), [t]),
          (n.flags |= 2048),
          Da(9, { destroy: void 0 }, ko.bind(null, n, u, l, e), null),
          l
        );
      },
      useId: function () {
        var t = we(),
          e = ne.identifierPrefix;
        if (Gt) {
          var l = Ml,
            n = Cl;
          ((l = (n & ~(1 << (32 - Ye(n) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = ji++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = By++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Fs,
      useFormState: nd,
      useActionState: nd,
      useOptimistic: function (t) {
        var e = we();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = l),
          (e = Is.bind(null, Ot, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Xs,
      useCacheRefresh: function () {
        return (we().memoizedState = Qy.bind(null, Ot));
      },
      useEffectEvent: function (t) {
        var e = we(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if (($t & 2) !== 0) throw Error(f(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Ps = {
      readContext: Re,
      use: qi,
      useCallback: md,
      useContext: Re,
      useEffect: ks,
      useImperativeHandle: hd,
      useInsertionEffect: rd,
      useLayoutEffect: od,
      useMemo: yd,
      useReducer: Bi,
      useRef: cd,
      useState: function () {
        return Bi(Ql);
      },
      useDebugValue: Js,
      useDeferredValue: function (t, e) {
        var l = ve();
        return vd(l, Pt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = Bi(Ql)[0],
          e = ve().memoizedState;
        return [typeof t == "boolean" ? t : Cu(t), e];
      },
      useSyncExternalStore: Zo,
      useId: Sd,
      useHostTransitionStatus: Fs,
      useFormState: ad,
      useActionState: ad,
      useOptimistic: function (t, e) {
        var l = ve();
        return Fo(l, Pt, t, e);
      },
      useMemoCache: Xs,
      useCacheRefresh: _d,
    };
  Ps.useEffectEvent = fd;
  var zd = {
    readContext: Re,
    use: qi,
    useCallback: md,
    useContext: Re,
    useEffect: ks,
    useImperativeHandle: hd,
    useInsertionEffect: rd,
    useLayoutEffect: od,
    useMemo: yd,
    useReducer: Vs,
    useRef: cd,
    useState: function () {
      return Vs(Ql);
    },
    useDebugValue: Js,
    useDeferredValue: function (t, e) {
      var l = ve();
      return Pt === null ? $s(l, t, e) : vd(l, Pt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Vs(Ql)[0],
        e = ve().memoizedState;
      return [typeof t == "boolean" ? t : Cu(t), e];
    },
    useSyncExternalStore: Zo,
    useId: Sd,
    useHostTransitionStatus: Fs,
    useFormState: id,
    useActionState: id,
    useOptimistic: function (t, e) {
      var l = ve();
      return Pt !== null
        ? Fo(l, Pt, t, e)
        : ((l.baseState = t), [t, l.queue.dispatch]);
    },
    useMemoCache: Xs,
    useCacheRefresh: _d,
  };
  zd.useEffectEvent = fd;
  function tf(t, e, l, n) {
    ((e = t.memoizedState),
      (l = l(n, e)),
      (l = l == null ? e : C({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var ef = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var n = ul(),
        a = hn(n);
      ((a.payload = e),
        l != null && (a.callback = l),
        (e = mn(t, a, n)),
        e !== null && ($e(e, t, n), xu(e, t, n)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var n = ul(),
        a = hn(n);
      ((a.tag = 1),
        (a.payload = e),
        l != null && (a.callback = l),
        (e = mn(t, a, n)),
        e !== null && ($e(e, t, n), xu(e, t, n)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = ul(),
        n = hn(l);
      ((n.tag = 2),
        e != null && (n.callback = e),
        (e = mn(t, n, l)),
        e !== null && ($e(e, t, l), xu(e, t, l)));
    },
  };
  function Nd(t, e, l, n, a, u, s) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(n, u, s)
        : e.prototype && e.prototype.isPureReactComponent
          ? !gu(l, n) || !gu(a, u)
          : !0
    );
  }
  function Od(t, e, l, n) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, n),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, n),
      e.state !== t && ef.enqueueReplaceState(e, e.state, null));
  }
  function $n(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e) n !== "ref" && (l[n] = e[n]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = C({}, l));
      for (var a in t) l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function Cd(t) {
    pi(t);
  }
  function Md(t) {
    console.error(t);
  }
  function Dd(t) {
    pi(t);
  }
  function Gi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Rd(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function lf(t, e, l) {
    return (
      (l = hn(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        Gi(t, e);
      }),
      l
    );
  }
  function Ud(t) {
    return ((t = hn(t)), (t.tag = 3), t);
  }
  function jd(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = n.value;
      ((t.payload = function () {
        return a(u);
      }),
        (t.callback = function () {
          Rd(e, l, n);
        }));
    }
    var s = l.stateNode;
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (t.callback = function () {
        (Rd(e, l, n),
          typeof a != "function" &&
            (Sn === null ? (Sn = new Set([this])) : Sn.add(this)));
        var o = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: o !== null ? o : "",
        });
      });
  }
  function Zy(t, e, l, n, a) {
    if (
      ((l.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && Ea(e, l, a, !0),
        (l = el.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              yl === null ? Pi() : l.alternate === null && me === 0 && (me = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = a),
              n === Oi
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([n])) : e.add(n),
                  Of(t, n, a)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              n === Oi
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([n])) : l.add(n)),
                  Of(t, n, a)),
              !1
            );
        }
        throw Error(f(435, l.tag));
      }
      return (Of(t, n, a), Pi(), !1);
    }
    if (Gt)
      return (
        (e = el.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = a),
            n !== _s && ((t = Error(f(422), { cause: n })), Su(ol(t, l))))
          : (n !== _s && ((e = Error(f(423), { cause: n })), Su(ol(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (a &= -a),
            (t.lanes |= a),
            (n = ol(n, l)),
            (a = lf(t.stateNode, n, a)),
            Rs(t, a),
            me !== 4 && (me = 2)),
        !1
      );
    var u = Error(f(520), { cause: n });
    if (
      ((u = ol(u, l)),
      Yu === null ? (Yu = [u]) : Yu.push(u),
      me !== 4 && (me = 2),
      e === null)
    )
      return !0;
    ((n = ol(n, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = a & -a),
            (l.lanes |= t),
            (t = lf(l.stateNode, n, t)),
            Rs(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (u = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (Sn === null || !Sn.has(u)))))
          )
            return (
              (l.flags |= 65536),
              (a &= -a),
              (l.lanes |= a),
              (a = Ud(a)),
              jd(a, t, l, n),
              Rs(l, a),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var nf = Error(f(461)),
    Se = !1;
  function Ue(t, e, l, n) {
    e.child = t === null ? Lo(e, null, l, n) : kn(e, t.child, l, n);
  }
  function Hd(t, e, l, n, a) {
    l = l.render;
    var u = e.ref;
    if ("ref" in n) {
      var s = {};
      for (var o in n) o !== "ref" && (s[o] = n[o]);
    } else s = n;
    return (
      Qn(e),
      (n = Ls(t, e, l, s, u, a)),
      (o = Ys()),
      t !== null && !Se
        ? (ws(t, e, a), Vl(t, e, a))
        : (Gt && o && bs(e), (e.flags |= 1), Ue(t, e, n, a), e.child)
    );
  }
  function qd(t, e, l, n, a) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" &&
        !vs(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = u), Bd(t, e, u, n, a))
        : ((t = Ti(l.type, null, n, e, e.mode, a)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !df(t, a))) {
      var s = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : gu), l(s, n) && t.ref === e.ref)
      )
        return Vl(t, e, a);
    }
    return (
      (e.flags |= 1),
      (t = Ll(u, n)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function Bd(t, e, l, n, a) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (gu(u, n) && t.ref === e.ref)
        if (((Se = !1), (e.pendingProps = n = u), df(t, a)))
          (t.flags & 131072) !== 0 && (Se = !0);
        else return ((e.lanes = t.lanes), Vl(t, e, a));
    }
    return af(t, e, l, n, a);
  }
  function Ld(t, e, l, n) {
    var a = n.children,
      u = t !== null ? t.memoizedState : null;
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
        if (((u = u !== null ? u.baseLanes | l : l), t !== null)) {
          for (n = e.child = t.child, a = 0; n !== null;)
            ((a = a | n.lanes | n.childLanes), (n = n.sibling));
          n = a & ~u;
        } else ((n = 0), (e.child = null));
        return Yd(t, e, u, l, n);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && zi(e, u !== null ? u.cachePool : null),
          u !== null ? Go(e, u) : js(),
          Xo(e));
      else
        return (
          (n = e.lanes = 536870912),
          Yd(t, e, u !== null ? u.baseLanes | l : l, l, n)
        );
    } else
      u !== null
        ? (zi(e, u.cachePool), Go(e, u), vn(), (e.memoizedState = null))
        : (t !== null && zi(e, null), js(), vn());
    return (Ue(t, e, a, l), e.child);
  }
  function Ru(t, e) {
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
  function Yd(t, e, l, n, a) {
    var u = Os();
    return (
      (u = u === null ? null : { parent: pe._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: l, cachePool: u }),
      t !== null && zi(e, null),
      js(),
      Xo(e),
      t !== null && Ea(t, e, n, !0),
      (e.childLanes = a),
      null
    );
  }
  function Xi(t, e) {
    return (
      (e = Vi({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function wd(t, e, l) {
    return (
      kn(e, t.child, null, l),
      (t = Xi(e, e.pendingProps)),
      (t.flags |= 2),
      ll(e),
      (e.memoizedState = null),
      t
    );
  }
  function Ky(t, e, l) {
    var n = e.pendingProps,
      a = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (Gt) {
        if (n.mode === "hidden")
          return ((t = Xi(e, n)), (e.lanes = 536870912), Ru(null, t));
        if (
          (qs(e),
          (t = ce)
            ? ((t = Ih(t, ml)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: sn !== null ? { id: Cl, overflow: Ml } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Eo(t)),
                (l.return = e),
                (e.child = l),
                (De = e),
                (ce = null)))
            : (t = null),
          t === null)
        )
          throw rn(e);
        return ((e.lanes = 536870912), null);
      }
      return Xi(e, n);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var s = u.dehydrated;
      if ((qs(e), a))
        if (e.flags & 256) ((e.flags &= -257), (e = wd(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(f(558));
      else if (
        (Se || Ea(t, e, l, !1), (a = (l & t.childLanes) !== 0), Se || a)
      ) {
        if (
          ((n = ne),
          n !== null && ((s = cu(n, l)), s !== 0 && s !== u.retryLane))
        )
          throw ((u.retryLane = s), Yn(t, s), $e(n, t, s), nf);
        (Pi(), (e = wd(t, e, l)));
      } else
        ((t = u.treeContext),
          (ce = vl(s.nextSibling)),
          (De = e),
          (Gt = !0),
          (fn = null),
          (ml = !1),
          t !== null && zo(e, t),
          (e = Xi(e, n)),
          (e.flags |= 4096));
      return e;
    }
    return (
      (t = Ll(t.child, { mode: n.mode, children: n.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Qi(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function af(t, e, l, n, a) {
    return (
      Qn(e),
      (l = Ls(t, e, l, n, void 0, a)),
      (n = Ys()),
      t !== null && !Se
        ? (ws(t, e, a), Vl(t, e, a))
        : (Gt && n && bs(e), (e.flags |= 1), Ue(t, e, l, a), e.child)
    );
  }
  function Gd(t, e, l, n, a, u) {
    return (
      Qn(e),
      (e.updateQueue = null),
      (l = Vo(e, n, l, a)),
      Qo(t),
      (n = Ys()),
      t !== null && !Se
        ? (ws(t, e, u), Vl(t, e, u))
        : (Gt && n && bs(e), (e.flags |= 1), Ue(t, e, l, u), e.child)
    );
  }
  function Xd(t, e, l, n, a) {
    if ((Qn(e), e.stateNode === null)) {
      var u = ba,
        s = l.contextType;
      (typeof s == "object" && s !== null && (u = Re(s)),
        (u = new l(n, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = ef),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = n),
        (u.state = e.memoizedState),
        (u.refs = {}),
        Ms(e),
        (s = l.contextType),
        (u.context = typeof s == "object" && s !== null ? Re(s) : ba),
        (u.state = e.memoizedState),
        (s = l.getDerivedStateFromProps),
        typeof s == "function" && (tf(e, l, s, n), (u.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((s = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          s !== u.state && ef.enqueueReplaceState(u, u.state, null),
          Nu(e, n, u, a),
          zu(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (n = !0));
    } else if (t === null) {
      u = e.stateNode;
      var o = e.memoizedProps,
        g = $n(l, o);
      u.props = g;
      var x = u.context,
        U = l.contextType;
      ((s = ba), typeof U == "object" && U !== null && (s = Re(U)));
      var B = l.getDerivedStateFromProps;
      ((U =
        typeof B == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (o = e.pendingProps !== o),
        U ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((o || x !== s) && Od(e, u, n, s)),
        (dn = !1));
      var O = e.memoizedState;
      ((u.state = O),
        Nu(e, n, u, a),
        zu(),
        (x = e.memoizedState),
        o || O !== x || dn
          ? (typeof B == "function" && (tf(e, l, B, n), (x = e.memoizedState)),
            (g = dn || Nd(e, l, g, n, O, x, s))
              ? (U ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = n),
                (e.memoizedState = x)),
            (u.props = n),
            (u.state = x),
            (u.context = s),
            (n = g))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1)));
    } else {
      ((u = e.stateNode),
        Ds(t, e),
        (s = e.memoizedProps),
        (U = $n(l, s)),
        (u.props = U),
        (B = e.pendingProps),
        (O = u.context),
        (x = l.contextType),
        (g = ba),
        typeof x == "object" && x !== null && (g = Re(x)),
        (o = l.getDerivedStateFromProps),
        (x =
          typeof o == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((s !== B || O !== g) && Od(e, u, n, g)),
        (dn = !1),
        (O = e.memoizedState),
        (u.state = O),
        Nu(e, n, u, a),
        zu());
      var D = e.memoizedState;
      s !== B ||
      O !== D ||
      dn ||
      (t !== null && t.dependencies !== null && Ai(t.dependencies))
        ? (typeof o == "function" && (tf(e, l, o, n), (D = e.memoizedState)),
          (U =
            dn ||
            Nd(e, l, U, n, O, D, g) ||
            (t !== null && t.dependencies !== null && Ai(t.dependencies)))
            ? (x ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(n, D, g),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(n, D, g)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (s === t.memoizedProps && O === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (s === t.memoizedProps && O === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = D)),
          (u.props = n),
          (u.state = D),
          (u.context = g),
          (n = U))
        : (typeof u.componentDidUpdate != "function" ||
            (s === t.memoizedProps && O === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (s === t.memoizedProps && O === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1));
    }
    return (
      (u = n),
      Qi(t, e),
      (n = (e.flags & 128) !== 0),
      u || n
        ? ((u = e.stateNode),
          (l =
            n && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && n
            ? ((e.child = kn(e, t.child, null, a)),
              (e.child = kn(e, null, l, a)))
            : Ue(t, e, l, a),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = Vl(t, e, a)),
      t
    );
  }
  function Qd(t, e, l, n) {
    return (Gn(), (e.flags |= 256), Ue(t, e, l, n), e.child);
  }
  var uf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function cf(t) {
    return { baseLanes: t, cachePool: Ro() };
  }
  function sf(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= al), t);
  }
  function Vd(t, e, l) {
    var n = e.pendingProps,
      a = !1,
      u = (e.flags & 128) !== 0,
      s;
    if (
      ((s = u) ||
        (s =
          t !== null && t.memoizedState === null ? !1 : (ye.current & 2) !== 0),
      s && ((a = !0), (e.flags &= -129)),
      (s = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (Gt) {
        if (
          (a ? yn(e) : vn(),
          (t = ce)
            ? ((t = Ih(t, ml)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: sn !== null ? { id: Cl, overflow: Ml } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Eo(t)),
                (l.return = e),
                (e.child = l),
                (De = e),
                (ce = null)))
            : (t = null),
          t === null)
        )
          throw rn(e);
        return (Vf(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      var o = n.children;
      return (
        (n = n.fallback),
        a
          ? (vn(),
            (a = e.mode),
            (o = Vi({ mode: "hidden", children: o }, a)),
            (n = wn(n, a, l, null)),
            (o.return = e),
            (n.return = e),
            (o.sibling = n),
            (e.child = o),
            (n = e.child),
            (n.memoizedState = cf(l)),
            (n.childLanes = sf(t, s, l)),
            (e.memoizedState = uf),
            Ru(null, n))
          : (yn(e), ff(e, o))
      );
    }
    var g = t.memoizedState;
    if (g !== null && ((o = g.dehydrated), o !== null)) {
      if (u)
        e.flags & 256
          ? (yn(e), (e.flags &= -257), (e = rf(t, e, l)))
          : e.memoizedState !== null
            ? (vn(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (vn(),
              (o = n.fallback),
              (a = e.mode),
              (n = Vi({ mode: "visible", children: n.children }, a)),
              (o = wn(o, a, l, null)),
              (o.flags |= 2),
              (n.return = e),
              (o.return = e),
              (n.sibling = o),
              (e.child = n),
              kn(e, t.child, null, l),
              (n = e.child),
              (n.memoizedState = cf(l)),
              (n.childLanes = sf(t, s, l)),
              (e.memoizedState = uf),
              (e = Ru(null, n)));
      else if ((yn(e), Vf(o))) {
        if (((s = o.nextSibling && o.nextSibling.dataset), s)) var x = s.dgst;
        ((s = x),
          (n = Error(f(419))),
          (n.stack = ""),
          (n.digest = s),
          Su({ value: n, source: null, stack: null }),
          (e = rf(t, e, l)));
      } else if (
        (Se || Ea(t, e, l, !1), (s = (l & t.childLanes) !== 0), Se || s)
      ) {
        if (
          ((s = ne),
          s !== null && ((n = cu(s, l)), n !== 0 && n !== g.retryLane))
        )
          throw ((g.retryLane = n), Yn(t, n), $e(s, t, n), nf);
        (Qf(o) || Pi(), (e = rf(t, e, l)));
      } else
        Qf(o)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = g.treeContext),
            (ce = vl(o.nextSibling)),
            (De = e),
            (Gt = !0),
            (fn = null),
            (ml = !1),
            t !== null && zo(e, t),
            (e = ff(e, n.children)),
            (e.flags |= 4096));
      return e;
    }
    return a
      ? (vn(),
        (o = n.fallback),
        (a = e.mode),
        (g = t.child),
        (x = g.sibling),
        (n = Ll(g, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = g.subtreeFlags & 65011712),
        x !== null ? (o = Ll(x, o)) : ((o = wn(o, a, l, null)), (o.flags |= 2)),
        (o.return = e),
        (n.return = e),
        (n.sibling = o),
        (e.child = n),
        Ru(null, n),
        (n = e.child),
        (o = t.child.memoizedState),
        o === null
          ? (o = cf(l))
          : ((a = o.cachePool),
            a !== null
              ? ((g = pe._currentValue),
                (a = a.parent !== g ? { parent: g, pool: g } : a))
              : (a = Ro()),
            (o = { baseLanes: o.baseLanes | l, cachePool: a })),
        (n.memoizedState = o),
        (n.childLanes = sf(t, s, l)),
        (e.memoizedState = uf),
        Ru(t.child, n))
      : (yn(e),
        (l = t.child),
        (t = l.sibling),
        (l = Ll(l, { mode: "visible", children: n.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((s = e.deletions),
          s === null ? ((e.deletions = [t]), (e.flags |= 16)) : s.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function ff(t, e) {
    return (
      (e = Vi({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function Vi(t, e) {
    return ((t = tl(22, t, null, e)), (t.lanes = 0), t);
  }
  function rf(t, e, l) {
    return (
      kn(e, t.child, null, l),
      (t = ff(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function Zd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    (n !== null && (n.lanes |= e), As(t.return, e, l));
  }
  function of(t, e, l, n, a, u) {
    var s = t.memoizedState;
    s === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: l,
          tailMode: a,
          treeForkCount: u,
        })
      : ((s.isBackwards = e),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = n),
        (s.tail = l),
        (s.tailMode = a),
        (s.treeForkCount = u));
  }
  function Kd(t, e, l) {
    var n = e.pendingProps,
      a = n.revealOrder,
      u = n.tail;
    n = n.children;
    var s = ye.current,
      o = (s & 2) !== 0;
    if (
      (o ? ((s = (s & 1) | 2), (e.flags |= 128)) : (s &= 1),
      Z(ye, s),
      Ue(t, e, n, l),
      (n = Gt ? bu : 0),
      !o && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && Zd(t, l, e);
        else if (t.tag === 19) Zd(t, l, e);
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
    switch (a) {
      case "forwards":
        for (l = e.child, a = null; l !== null;)
          ((t = l.alternate),
            t !== null && Ri(t) === null && (a = l),
            (l = l.sibling));
        ((l = a),
          l === null
            ? ((a = e.child), (e.child = null))
            : ((a = l.sibling), (l.sibling = null)),
          of(e, !1, a, l, u, n));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null;) {
          if (((t = a.alternate), t !== null && Ri(t) === null)) {
            e.child = a;
            break;
          }
          ((t = a.sibling), (a.sibling = l), (l = a), (a = t));
        }
        of(e, !0, l, null, u, n);
        break;
      case "together":
        of(e, !1, null, null, void 0, n);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function Vl(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (bn |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Ea(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(f(153));
    if (e.child !== null) {
      for (
        t = e.child, l = Ll(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = Ll(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function df(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Ai(t)));
  }
  function ky(t, e, l) {
    switch (e.tag) {
      case 3:
        (Ct(e, e.stateNode.containerInfo),
          on(e, pe, t.memoizedState.cache),
          Gn());
        break;
      case 27:
      case 5:
        Jt(e);
        break;
      case 4:
        Ct(e, e.stateNode.containerInfo);
        break;
      case 10:
        on(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), qs(e), null);
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (yn(e), (e.flags |= 128), null)
            : (l & e.child.childLanes) !== 0
              ? Vd(t, e, l)
              : (yn(e), (t = Vl(t, e, l)), t !== null ? t.sibling : null);
        yn(e);
        break;
      case 19:
        var a = (t.flags & 128) !== 0;
        if (
          ((n = (l & e.childLanes) !== 0),
          n || (Ea(t, e, l, !1), (n = (l & e.childLanes) !== 0)),
          a)
        ) {
          if (n) return Kd(t, e, l);
          e.flags |= 128;
        }
        if (
          ((a = e.memoizedState),
          a !== null &&
            ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
          Z(ye, ye.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), Ld(t, e, l, e.pendingProps));
      case 24:
        on(e, pe, t.memoizedState.cache);
    }
    return Vl(t, e, l);
  }
  function kd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Se = !0;
      else {
        if (!df(t, l) && (e.flags & 128) === 0) return ((Se = !1), ky(t, e, l));
        Se = (t.flags & 131072) !== 0;
      }
    else ((Se = !1), Gt && (e.flags & 1048576) !== 0 && xo(e, bu, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (((t = Zn(e.elementType)), (e.type = t), typeof t == "function"))
            vs(t)
              ? ((n = $n(t, n)), (e.tag = 1), (e = Xd(null, e, t, n, l)))
              : ((e.tag = 0), (e = af(null, e, t, n, l)));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === lt) {
                ((e.tag = 11), (e = Hd(null, e, t, n, l)));
                break t;
              } else if (a === W) {
                ((e.tag = 14), (e = qd(null, e, t, n, l)));
                break t;
              }
            }
            throw ((e = ot(t) || t), Error(f(306, e, "")));
          }
        }
        return e;
      case 0:
        return af(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((n = e.type), (a = $n(n, e.pendingProps)), Xd(t, e, n, a, l));
      case 3:
        t: {
          if ((Ct(e, e.stateNode.containerInfo), t === null))
            throw Error(f(387));
          n = e.pendingProps;
          var u = e.memoizedState;
          ((a = u.element), Ds(t, e), Nu(e, n, null, l));
          var s = e.memoizedState;
          if (
            ((n = s.cache),
            on(e, pe, n),
            n !== u.cache && xs(e, [pe], l, !0),
            zu(),
            (n = s.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: n, isDehydrated: !1, cache: s.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = Qd(t, e, n, l);
              break t;
            } else if (n !== a) {
              ((a = ol(Error(f(424)), e)), Su(a), (e = Qd(t, e, n, l)));
              break t;
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                ce = vl(t.firstChild),
                  De = e,
                  Gt = !0,
                  fn = null,
                  ml = !0,
                  l = Lo(e, null, n, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
            }
          else {
            if ((Gn(), n === a)) {
              e = Vl(t, e, l);
              break t;
            }
            Ue(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          Qi(t, e),
          t === null
            ? (l = am(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : Gt ||
                ((l = e.type),
                (t = e.pendingProps),
                (n = ic(J.current).createElement(l)),
                (n[Me] = e),
                (n[Qe] = t),
                je(n, l, t),
                ze(n),
                (e.stateNode = n))
            : (e.memoizedState = am(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Jt(e),
          t === null &&
            Gt &&
            ((n = e.stateNode = em(e.type, e.pendingProps, J.current)),
            (De = e),
            (ml = !0),
            (a = ce),
            An(e.type) ? ((Zf = a), (ce = vl(n.firstChild))) : (ce = a)),
          Ue(t, e, e.pendingProps.children, l),
          Qi(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            Gt &&
            ((a = n = ce) &&
              ((n = Ev(n, e.type, e.pendingProps, ml)),
              n !== null
                ? ((e.stateNode = n),
                  (De = e),
                  (ce = vl(n.firstChild)),
                  (ml = !1),
                  (a = !0))
                : (a = !1)),
            a || rn(e)),
          Jt(e),
          (a = e.type),
          (u = e.pendingProps),
          (s = t !== null ? t.memoizedProps : null),
          (n = u.children),
          wf(a, u) ? (n = null) : s !== null && wf(a, s) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((a = Ls(t, e, Ly, null, null, l)), (ku._currentValue = a)),
          Qi(t, e),
          Ue(t, e, n, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            Gt &&
            ((t = l = ce) &&
              ((l = Av(l, e.pendingProps, ml)),
              l !== null
                ? ((e.stateNode = l), (De = e), (ce = null), (t = !0))
                : (t = !1)),
            t || rn(e)),
          null
        );
      case 13:
        return Vd(t, e, l);
      case 4:
        return (
          Ct(e, e.stateNode.containerInfo),
          (n = e.pendingProps),
          t === null ? (e.child = kn(e, null, n, l)) : Ue(t, e, n, l),
          e.child
        );
      case 11:
        return Hd(t, e, e.type, e.pendingProps, l);
      case 7:
        return (Ue(t, e, e.pendingProps, l), e.child);
      case 8:
        return (Ue(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return (Ue(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return (
          (n = e.pendingProps),
          on(e, e.type, n.value),
          Ue(t, e, n.children, l),
          e.child
        );
      case 9:
        return (
          (a = e.type._context),
          (n = e.pendingProps.children),
          Qn(e),
          (a = Re(a)),
          (n = n(a)),
          (e.flags |= 1),
          Ue(t, e, n, l),
          e.child
        );
      case 14:
        return qd(t, e, e.type, e.pendingProps, l);
      case 15:
        return Bd(t, e, e.type, e.pendingProps, l);
      case 19:
        return Kd(t, e, l);
      case 31:
        return Ky(t, e, l);
      case 22:
        return Ld(t, e, l, e.pendingProps);
      case 24:
        return (
          Qn(e),
          (n = Re(pe)),
          t === null
            ? ((a = Os()),
              a === null &&
                ((a = ne),
                (u = zs()),
                (a.pooledCache = u),
                u.refCount++,
                u !== null && (a.pooledCacheLanes |= l),
                (a = u)),
              (e.memoizedState = { parent: n, cache: a }),
              Ms(e),
              on(e, pe, a))
            : ((t.lanes & l) !== 0 && (Ds(t, e), Nu(e, null, null, l), zu()),
              (a = t.memoizedState),
              (u = e.memoizedState),
              a.parent !== n
                ? ((a = { parent: n, cache: n }),
                  (e.memoizedState = a),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = a),
                  on(e, pe, n))
                : ((n = u.cache),
                  on(e, pe, n),
                  n !== a.cache && xs(e, [pe], l, !0))),
          Ue(t, e, e.pendingProps.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Zl(t) {
    t.flags |= 4;
  }
  function hf(t, e, l, n, a) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (a & 335544128) === a))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Sh()) t.flags |= 8192;
        else throw ((Kn = Oi), Cs);
    } else t.flags &= -16777217;
  }
  function Jd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !fm(e)))
      if (Sh()) t.flags |= 8192;
      else throw ((Kn = Oi), Cs);
  }
  function Zi(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? iu() : 536870912), (t.lanes |= e), (Ha |= e)));
  }
  function Uu(t, e) {
    if (!Gt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null;)
            (e.alternate !== null && (l = e), (e = e.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = t.tail;
          for (var n = null; l !== null;)
            (l.alternate !== null && (n = l), (l = l.sibling));
          n === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function se(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      n = 0;
    if (e)
      for (var a = t.child; a !== null;)
        ((l |= a.lanes | a.childLanes),
          (n |= a.subtreeFlags & 65011712),
          (n |= a.flags & 65011712),
          (a.return = t),
          (a = a.sibling));
    else
      for (a = t.child; a !== null;)
        ((l |= a.lanes | a.childLanes),
          (n |= a.subtreeFlags),
          (n |= a.flags),
          (a.return = t),
          (a = a.sibling));
    return ((t.subtreeFlags |= n), (t.childLanes = l), e);
  }
  function Jy(t, e, l) {
    var n = e.pendingProps;
    switch ((Ss(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (se(e), null);
      case 1:
        return (se(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          Gl(pe),
          dt(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (Ta(e)
              ? Zl(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Ts())),
          se(e),
          null
        );
      case 26:
        var a = e.type,
          u = e.memoizedState;
        return (
          t === null
            ? (Zl(e),
              u !== null ? (se(e), Jd(e, u)) : (se(e), hf(e, a, null, n, l)))
            : u
              ? u !== t.memoizedState
                ? (Zl(e), se(e), Jd(e, u))
                : (se(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== n && Zl(e),
                se(e),
                hf(e, a, t, n, l)),
          null
        );
      case 27:
        if (
          (It(e),
          (l = J.current),
          (a = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== n && Zl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(f(166));
            return (se(e), null);
          }
          ((t = K.current),
            Ta(e) ? No(e) : ((t = em(a, n, l)), (e.stateNode = t), Zl(e)));
        }
        return (se(e), null);
      case 5:
        if ((It(e), (a = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== n && Zl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(f(166));
            return (se(e), null);
          }
          if (((u = K.current), Ta(e))) No(e);
          else {
            var s = ic(J.current);
            switch (u) {
              case 1:
                u = s.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                u = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    u = s.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    u = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a,
                    );
                    break;
                  case "script":
                    ((u = s.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof n.is == "string"
                        ? s.createElement("select", { is: n.is })
                        : s.createElement("select")),
                      n.multiple
                        ? (u.multiple = !0)
                        : n.size && (u.size = n.size));
                    break;
                  default:
                    u =
                      typeof n.is == "string"
                        ? s.createElement(a, { is: n.is })
                        : s.createElement(a);
                }
            }
            ((u[Me] = e), (u[Qe] = n));
            t: for (s = e.child; s !== null;) {
              if (s.tag === 5 || s.tag === 6) u.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === e) break t;
              for (; s.sibling === null;) {
                if (s.return === null || s.return === e) break t;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            e.stateNode = u;
            t: switch ((je(u, a, n), a)) {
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
            n && Zl(e);
          }
        }
        return (
          se(e),
          hf(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && Zl(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(f(166));
          if (((t = J.current), Ta(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (n = null),
              (a = De),
              a !== null)
            )
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            ((t[Me] = e),
              (t = !!(
                t.nodeValue === l ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                Vh(t.nodeValue, l)
              )),
              t || rn(e, !0));
          } else
            ((t = ic(t).createTextNode(n)), (t[Me] = e), (e.stateNode = t));
        }
        return (se(e), null);
      case 31:
        if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((n = Ta(e)), l !== null)) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(f(557));
              t[Me] = e;
            } else
              (Gn(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (se(e), (t = !1));
          } else
            ((l = Ts()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (t = !0));
          if (!t) return e.flags & 256 ? (ll(e), e) : (ll(e), null);
          if ((e.flags & 128) !== 0) throw Error(f(558));
        }
        return (se(e), null);
      case 13:
        if (
          ((n = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((a = Ta(e)), n !== null && n.dehydrated !== null)) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (
                ((a = e.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(f(317));
              a[Me] = e;
            } else
              (Gn(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (se(e), (a = !1));
          } else
            ((a = Ts()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = a),
              (a = !0));
          if (!a) return e.flags & 256 ? (ll(e), e) : (ll(e), null);
        }
        return (
          ll(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = l), e)
            : ((l = n !== null),
              (t = t !== null && t.memoizedState !== null),
              l &&
                ((n = e.child),
                (a = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (a = n.alternate.memoizedState.cachePool.pool),
                (u = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (u = n.memoizedState.cachePool.pool),
                u !== a && (n.flags |= 2048)),
              l !== t && l && (e.child.flags |= 8192),
              Zi(e, e.updateQueue),
              se(e),
              null)
        );
      case 4:
        return (dt(), t === null && Hf(e.stateNode.containerInfo), se(e), null);
      case 10:
        return (Gl(e.type), se(e), null);
      case 19:
        if ((M(ye), (n = e.memoizedState), n === null)) return (se(e), null);
        if (((a = (e.flags & 128) !== 0), (u = n.rendering), u === null))
          if (a) Uu(n, !1);
          else {
            if (me !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((u = Ri(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      Uu(n, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      Zi(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (To(l, t), (l = l.sibling));
                  return (
                    Z(ye, (ye.current & 1) | 2),
                    Gt && Yl(e, n.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            n.tail !== null &&
              Et() > Wi &&
              ((e.flags |= 128), (a = !0), Uu(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!a)
            if (((t = Ri(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (a = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Zi(e, t),
                Uu(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !u.alternate &&
                  !Gt)
              )
                return (se(e), null);
            } else
              2 * Et() - n.renderingStartTime > Wi &&
                l !== 536870912 &&
                ((e.flags |= 128), (a = !0), Uu(n, !1), (e.lanes = 4194304));
          n.isBackwards
            ? ((u.sibling = e.child), (e.child = u))
            : ((t = n.last),
              t !== null ? (t.sibling = u) : (e.child = u),
              (n.last = u));
        }
        return n.tail !== null
          ? ((t = n.tail),
            (n.rendering = t),
            (n.tail = t.sibling),
            (n.renderingStartTime = Et()),
            (t.sibling = null),
            (l = ye.current),
            Z(ye, a ? (l & 1) | 2 : l & 1),
            Gt && Yl(e, n.treeForkCount),
            t)
          : (se(e), null);
      case 22:
      case 23:
        return (
          ll(e),
          Hs(),
          (n = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== n && (e.flags |= 8192)
            : n && (e.flags |= 8192),
          n
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (se(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : se(e),
          (l = e.updateQueue),
          l !== null && Zi(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (n = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          n !== l && (e.flags |= 2048),
          t !== null && M(Vn),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          Gl(pe),
          se(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(f(156, e.tag));
  }
  function $y(t, e) {
    switch ((Ss(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          Gl(pe),
          dt(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (It(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((ll(e), e.alternate === null)) throw Error(f(340));
          Gn();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (ll(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(f(340));
          Gn();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (M(ye), null);
      case 4:
        return (dt(), null);
      case 10:
        return (Gl(e.type), null);
      case 22:
      case 23:
        return (
          ll(e),
          Hs(),
          t !== null && M(Vn),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (Gl(pe), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function $d(t, e) {
    switch ((Ss(e), e.tag)) {
      case 3:
        (Gl(pe), dt());
        break;
      case 26:
      case 27:
      case 5:
        It(e);
        break;
      case 4:
        dt();
        break;
      case 31:
        e.memoizedState !== null && ll(e);
        break;
      case 13:
        ll(e);
        break;
      case 19:
        M(ye);
        break;
      case 10:
        Gl(e.type);
        break;
      case 22:
      case 23:
        (ll(e), Hs(), t !== null && M(Vn));
        break;
      case 24:
        Gl(pe);
    }
  }
  function ju(t, e) {
    try {
      var l = e.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var u = l.create,
              s = l.inst;
            ((n = u()), (s.destroy = n));
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (o) {
      Ft(e, e.return, o);
    }
  }
  function gn(t, e, l) {
    try {
      var n = e.updateQueue,
        a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            var s = n.inst,
              o = s.destroy;
            if (o !== void 0) {
              ((s.destroy = void 0), (a = e));
              var g = l,
                x = o;
              try {
                x();
              } catch (U) {
                Ft(a, g, U);
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (U) {
      Ft(e, e.return, U);
    }
  }
  function Wd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        wo(e, l);
      } catch (n) {
        Ft(t, t.return, n);
      }
    }
  }
  function Fd(t, e, l) {
    ((l.props = $n(t.type, t.memoizedProps)), (l.state = t.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (n) {
      Ft(t, e, n);
    }
  }
  function Hu(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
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
        typeof l == "function" ? (t.refCleanup = l(n)) : (l.current = n);
      }
    } catch (a) {
      Ft(t, e, a);
    }
  }
  function Dl(t, e) {
    var l = t.ref,
      n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Ft(t, e, a);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Ft(t, e, a);
        }
      else l.current = null;
  }
  function Id(t) {
    var e = t.type,
      l = t.memoizedProps,
      n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? (n.src = l.src) : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (a) {
      Ft(t, t.return, a);
    }
  }
  function mf(t, e, l) {
    try {
      var n = t.stateNode;
      (gv(n, t.type, l, e), (n[Qe] = e));
    } catch (a) {
      Ft(t, t.return, a);
    }
  }
  function Pd(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && An(t.type)) ||
      t.tag === 4
    );
  }
  function yf(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || Pd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && An(t.type)) ||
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
  function vf(t, e, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((t = t.stateNode),
        e
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(t, e)
          : ((e =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            e.appendChild(t),
            (l = l._reactRootContainer),
            l != null || e.onclick !== null || (e.onclick = ql)));
    else if (
      n !== 4 &&
      (n === 27 && An(t.type) && ((l = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (vf(t, e, l), t = t.sibling; t !== null;)
        (vf(t, e, l), (t = t.sibling));
  }
  function Ki(t, e, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((t = t.stateNode), e ? l.insertBefore(t, e) : l.appendChild(t));
    else if (
      n !== 4 &&
      (n === 27 && An(t.type) && (l = t.stateNode), (t = t.child), t !== null)
    )
      for (Ki(t, e, l), t = t.sibling; t !== null;)
        (Ki(t, e, l), (t = t.sibling));
  }
  function th(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length;)
        e.removeAttributeNode(a[0]);
      (je(e, n, l), (e[Me] = t), (e[Qe] = l));
    } catch (u) {
      Ft(t, t.return, u);
    }
  }
  var Kl = !1,
    _e = !1,
    gf = !1,
    eh = typeof WeakSet == "function" ? WeakSet : Set,
    Ne = null;
  function Wy(t, e) {
    if (((t = t.containerInfo), (Lf = hc), (t = ho(t)), fs(t))) {
      if ("selectionStart" in t)
        var l = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          l = ((l = t.ownerDocument) && l.defaultView) || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var a = n.anchorOffset,
              u = n.focusNode;
            n = n.focusOffset;
            try {
              (l.nodeType, u.nodeType);
            } catch {
              l = null;
              break t;
            }
            var s = 0,
              o = -1,
              g = -1,
              x = 0,
              U = 0,
              B = t,
              O = null;
            e: for (;;) {
              for (
                var D;
                B !== l || (a !== 0 && B.nodeType !== 3) || (o = s + a),
                  B !== u || (n !== 0 && B.nodeType !== 3) || (g = s + n),
                  B.nodeType === 3 && (s += B.nodeValue.length),
                  (D = B.firstChild) !== null;
              )
                ((O = B), (B = D));
              for (;;) {
                if (B === t) break e;
                if (
                  (O === l && ++x === a && (o = s),
                  O === u && ++U === n && (g = s),
                  (D = B.nextSibling) !== null)
                )
                  break;
                ((B = O), (O = B.parentNode));
              }
              B = D;
            }
            l = o === -1 || g === -1 ? null : { start: o, end: g };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      Yf = { focusedElem: t, selectionRange: l }, hc = !1, Ne = e;
      Ne !== null;
    )
      if (
        ((e = Ne), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = e), (Ne = t));
      else
        for (; Ne !== null;) {
          switch (((e = Ne), (u = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (l = 0; l < t.length; l++)
                  ((a = t[l]), (a.ref.impl = a.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                ((t = void 0),
                  (l = e),
                  (a = u.memoizedProps),
                  (u = u.memoizedState),
                  (n = l.stateNode));
                try {
                  var it = $n(l.type, a);
                  ((t = n.getSnapshotBeforeUpdate(it, u)),
                    (n.__reactInternalSnapshotBeforeUpdate = t));
                } catch (pt) {
                  Ft(l, l.return, pt);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (l = t.nodeType), l === 9)
                )
                  Xf(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Xf(t);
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
              if ((t & 1024) !== 0) throw Error(f(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (Ne = t));
            break;
          }
          Ne = e.return;
        }
  }
  function lh(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (Jl(t, l), n & 4 && ju(5, l));
        break;
      case 1:
        if ((Jl(t, l), n & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (s) {
              Ft(l, l.return, s);
            }
          else {
            var a = $n(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(a, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (s) {
              Ft(l, l.return, s);
            }
          }
        (n & 64 && Wd(l), n & 512 && Hu(l, l.return));
        break;
      case 3:
        if ((Jl(t, l), n & 64 && ((t = l.updateQueue), t !== null))) {
          if (((e = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            wo(t, e);
          } catch (s) {
            Ft(l, l.return, s);
          }
        }
        break;
      case 27:
        e === null && n & 4 && th(l);
      case 26:
      case 5:
        (Jl(t, l), e === null && n & 4 && Id(l), n & 512 && Hu(l, l.return));
        break;
      case 12:
        Jl(t, l);
        break;
      case 31:
        (Jl(t, l), n & 4 && uh(t, l));
        break;
      case 13:
        (Jl(t, l),
          n & 4 && ih(t, l),
          n & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = uv.bind(null, l)), xv(t, l)))));
        break;
      case 22:
        if (((n = l.memoizedState !== null || Kl), !n)) {
          ((e = (e !== null && e.memoizedState !== null) || _e), (a = Kl));
          var u = _e;
          ((Kl = n),
            (_e = e) && !u ? $l(t, l, (l.subtreeFlags & 8772) !== 0) : Jl(t, l),
            (Kl = a),
            (_e = u));
        }
        break;
      case 30:
        break;
      default:
        Jl(t, l);
    }
  }
  function nh(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), nh(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Kc(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var fe = null,
    Ze = !1;
  function kl(t, e, l) {
    for (l = l.child; l !== null;) (ah(t, e, l), (l = l.sibling));
  }
  function ah(t, e, l) {
    if (Te && typeof Te.onCommitFiberUnmount == "function")
      try {
        Te.onCommitFiberUnmount(Ie, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (_e || Dl(l, e),
          kl(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        _e || Dl(l, e);
        var n = fe,
          a = Ze;
        (An(l.type) && ((fe = l.stateNode), (Ze = !1)),
          kl(t, e, l),
          Vu(l.stateNode),
          (fe = n),
          (Ze = a));
        break;
      case 5:
        _e || Dl(l, e);
      case 6:
        if (
          ((n = fe),
          (a = Ze),
          (fe = null),
          kl(t, e, l),
          (fe = n),
          (Ze = a),
          fe !== null)
        )
          if (Ze)
            try {
              (fe.nodeType === 9
                ? fe.body
                : fe.nodeName === "HTML"
                  ? fe.ownerDocument.body
                  : fe
              ).removeChild(l.stateNode);
            } catch (u) {
              Ft(l, e, u);
            }
          else
            try {
              fe.removeChild(l.stateNode);
            } catch (u) {
              Ft(l, e, u);
            }
        break;
      case 18:
        fe !== null &&
          (Ze
            ? ((t = fe),
              Wh(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              Qa(t))
            : Wh(fe, l.stateNode));
        break;
      case 4:
        ((n = fe),
          (a = Ze),
          (fe = l.stateNode.containerInfo),
          (Ze = !0),
          kl(t, e, l),
          (fe = n),
          (Ze = a));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (gn(2, l, e), _e || gn(4, l, e), kl(t, e, l));
        break;
      case 1:
        (_e ||
          (Dl(l, e),
          (n = l.stateNode),
          typeof n.componentWillUnmount == "function" && Fd(l, e, n)),
          kl(t, e, l));
        break;
      case 21:
        kl(t, e, l);
        break;
      case 22:
        ((_e = (n = _e) || l.memoizedState !== null), kl(t, e, l), (_e = n));
        break;
      default:
        kl(t, e, l);
    }
  }
  function uh(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        Qa(t);
      } catch (l) {
        Ft(e, e.return, l);
      }
    }
  }
  function ih(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Qa(t);
      } catch (l) {
        Ft(e, e.return, l);
      }
  }
  function Fy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new eh()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new eh()),
          e
        );
      default:
        throw Error(f(435, t.tag));
    }
  }
  function ki(t, e) {
    var l = Fy(t);
    e.forEach(function (n) {
      if (!l.has(n)) {
        l.add(n);
        var a = iv.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function Ke(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n],
          u = t,
          s = e,
          o = s;
        t: for (; o !== null;) {
          switch (o.tag) {
            case 27:
              if (An(o.type)) {
                ((fe = o.stateNode), (Ze = !1));
                break t;
              }
              break;
            case 5:
              ((fe = o.stateNode), (Ze = !1));
              break t;
            case 3:
            case 4:
              ((fe = o.stateNode.containerInfo), (Ze = !0));
              break t;
          }
          o = o.return;
        }
        if (fe === null) throw Error(f(160));
        (ah(u, s, a),
          (fe = null),
          (Ze = !1),
          (u = a.alternate),
          u !== null && (u.return = null),
          (a.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (ch(e, t), (e = e.sibling));
  }
  var Tl = null;
  function ch(t, e) {
    var l = t.alternate,
      n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Ke(e, t),
          ke(t),
          n & 4 && (gn(3, t, t.return), ju(3, t), gn(5, t, t.return)));
        break;
      case 1:
        (Ke(e, t),
          ke(t),
          n & 512 && (_e || l === null || Dl(l, l.return)),
          n & 64 &&
            Kl &&
            ((t = t.updateQueue),
            t !== null &&
              ((n = t.callbacks),
              n !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? n : l.concat(n))))));
        break;
      case 26:
        var a = Tl;
        if (
          (Ke(e, t),
          ke(t),
          n & 512 && (_e || l === null || Dl(l, l.return)),
          n & 4)
        ) {
          var u = l !== null ? l.memoizedState : null;
          if (((n = t.memoizedState), l === null))
            if (n === null)
              if (t.stateNode === null) {
                t: {
                  ((n = t.type),
                    (l = t.memoizedProps),
                    (a = a.ownerDocument || a));
                  e: switch (n) {
                    case "title":
                      ((u = a.getElementsByTagName("title")[0]),
                        (!u ||
                          u[su] ||
                          u[Me] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = a.createElement(n)),
                          a.head.insertBefore(
                            u,
                            a.querySelector("head > title"),
                          )),
                        je(u, n, l),
                        (u[Me] = t),
                        ze(u),
                        (n = u));
                      break t;
                    case "link":
                      var s = cm("link", "href", a).get(n + (l.href || ""));
                      if (s) {
                        for (var o = 0; o < s.length; o++)
                          if (
                            ((u = s[o]),
                            u.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              u.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              u.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              u.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            s.splice(o, 1);
                            break e;
                          }
                      }
                      ((u = a.createElement(n)),
                        je(u, n, l),
                        a.head.appendChild(u));
                      break;
                    case "meta":
                      if (
                        (s = cm("meta", "content", a).get(
                          n + (l.content || ""),
                        ))
                      ) {
                        for (o = 0; o < s.length; o++)
                          if (
                            ((u = s[o]),
                            u.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              u.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              u.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              u.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            s.splice(o, 1);
                            break e;
                          }
                      }
                      ((u = a.createElement(n)),
                        je(u, n, l),
                        a.head.appendChild(u));
                      break;
                    default:
                      throw Error(f(468, n));
                  }
                  ((u[Me] = t), ze(u), (n = u));
                }
                t.stateNode = n;
              } else sm(a, t.type, t.stateNode);
            else t.stateNode = im(a, n, t.memoizedProps);
          else
            u !== n
              ? (u === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : u.count--,
                n === null
                  ? sm(a, t.type, t.stateNode)
                  : im(a, n, t.memoizedProps))
              : n === null &&
                t.stateNode !== null &&
                mf(t, t.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (Ke(e, t),
          ke(t),
          n & 512 && (_e || l === null || Dl(l, l.return)),
          l !== null && n & 4 && mf(t, t.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (Ke(e, t),
          ke(t),
          n & 512 && (_e || l === null || Dl(l, l.return)),
          t.flags & 32)
        ) {
          a = t.stateNode;
          try {
            da(a, "");
          } catch (it) {
            Ft(t, t.return, it);
          }
        }
        (n & 4 &&
          t.stateNode != null &&
          ((a = t.memoizedProps), mf(t, a, l !== null ? l.memoizedProps : a)),
          n & 1024 && (gf = !0));
        break;
      case 6:
        if ((Ke(e, t), ke(t), n & 4)) {
          if (t.stateNode === null) throw Error(f(162));
          ((n = t.memoizedProps), (l = t.stateNode));
          try {
            l.nodeValue = n;
          } catch (it) {
            Ft(t, t.return, it);
          }
        }
        break;
      case 3:
        if (
          ((fc = null),
          (a = Tl),
          (Tl = cc(e.containerInfo)),
          Ke(e, t),
          (Tl = a),
          ke(t),
          n & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Qa(e.containerInfo);
          } catch (it) {
            Ft(t, t.return, it);
          }
        gf && ((gf = !1), sh(t));
        break;
      case 4:
        ((n = Tl),
          (Tl = cc(t.stateNode.containerInfo)),
          Ke(e, t),
          ke(t),
          (Tl = n));
        break;
      case 12:
        (Ke(e, t), ke(t));
        break;
      case 31:
        (Ke(e, t),
          ke(t),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), ki(t, n))));
        break;
      case 13:
        (Ke(e, t),
          ke(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            ($i = Et()),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), ki(t, n))));
        break;
      case 22:
        a = t.memoizedState !== null;
        var g = l !== null && l.memoizedState !== null,
          x = Kl,
          U = _e;
        if (
          ((Kl = x || a),
          (_e = U || g),
          Ke(e, t),
          (_e = U),
          (Kl = x),
          ke(t),
          n & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = a ? e._visibility & -2 : e._visibility | 1,
              a && (l === null || g || Kl || _e || Wn(t)),
              l = null,
              e = t;
            ;
          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                g = l = e;
                try {
                  if (((u = g.stateNode), a))
                    ((s = u.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"));
                  else {
                    o = g.stateNode;
                    var B = g.memoizedProps.style,
                      O =
                        B != null && B.hasOwnProperty("display")
                          ? B.display
                          : null;
                    o.style.display =
                      O == null || typeof O == "boolean" ? "" : ("" + O).trim();
                  }
                } catch (it) {
                  Ft(g, g.return, it);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                g = e;
                try {
                  g.stateNode.nodeValue = a ? "" : g.memoizedProps;
                } catch (it) {
                  Ft(g, g.return, it);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                g = e;
                try {
                  var D = g.stateNode;
                  a ? Fh(D, !0) : Fh(g.stateNode, !1);
                } catch (it) {
                  Ft(g, g.return, it);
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
              (l === e && (l = null), (e = e.return));
            }
            (l === e && (l = null),
              (e.sibling.return = e.return),
              (e = e.sibling));
          }
        n & 4 &&
          ((n = t.updateQueue),
          n !== null &&
            ((l = n.retryQueue),
            l !== null && ((n.retryQueue = null), ki(t, l))));
        break;
      case 19:
        (Ke(e, t),
          ke(t),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), ki(t, n))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (Ke(e, t), ke(t));
    }
  }
  function ke(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null;) {
          if (Pd(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var a = l.stateNode,
              u = yf(t);
            Ki(t, u, a);
            break;
          case 5:
            var s = l.stateNode;
            l.flags & 32 && (da(s, ""), (l.flags &= -33));
            var o = yf(t);
            Ki(t, o, s);
            break;
          case 3:
          case 4:
            var g = l.stateNode.containerInfo,
              x = yf(t);
            vf(t, x, g);
            break;
          default:
            throw Error(f(161));
        }
      } catch (U) {
        Ft(t, t.return, U);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function sh(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (sh(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function Jl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (lh(t, e.alternate, e), (e = e.sibling));
  }
  function Wn(t) {
    for (t = t.child; t !== null;) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (gn(4, e, e.return), Wn(e));
          break;
        case 1:
          Dl(e, e.return);
          var l = e.stateNode;
          (typeof l.componentWillUnmount == "function" && Fd(e, e.return, l),
            Wn(e));
          break;
        case 27:
          Vu(e.stateNode);
        case 26:
        case 5:
          (Dl(e, e.return), Wn(e));
          break;
        case 22:
          e.memoizedState === null && Wn(e);
          break;
        case 30:
          Wn(e);
          break;
        default:
          Wn(e);
      }
      t = t.sibling;
    }
  }
  function $l(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
      var n = e.alternate,
        a = t,
        u = e,
        s = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ($l(a, u, l), ju(4, u));
          break;
        case 1:
          if (
            ($l(a, u, l),
            (n = u),
            (a = n.stateNode),
            typeof a.componentDidMount == "function")
          )
            try {
              a.componentDidMount();
            } catch (x) {
              Ft(n, n.return, x);
            }
          if (((n = u), (a = n.updateQueue), a !== null)) {
            var o = n.stateNode;
            try {
              var g = a.shared.hiddenCallbacks;
              if (g !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < g.length; a++)
                  Yo(g[a], o);
            } catch (x) {
              Ft(n, n.return, x);
            }
          }
          (l && s & 64 && Wd(u), Hu(u, u.return));
          break;
        case 27:
          th(u);
        case 26:
        case 5:
          ($l(a, u, l), l && n === null && s & 4 && Id(u), Hu(u, u.return));
          break;
        case 12:
          $l(a, u, l);
          break;
        case 31:
          ($l(a, u, l), l && s & 4 && uh(a, u));
          break;
        case 13:
          ($l(a, u, l), l && s & 4 && ih(a, u));
          break;
        case 22:
          (u.memoizedState === null && $l(a, u, l), Hu(u, u.return));
          break;
        case 30:
          break;
        default:
          $l(a, u, l);
      }
      e = e.sibling;
    }
  }
  function pf(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && _u(l)));
  }
  function bf(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && _u(t)));
  }
  function El(t, e, l, n) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (fh(t, e, l, n), (e = e.sibling));
  }
  function fh(t, e, l, n) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (El(t, e, l, n), a & 2048 && ju(9, e));
        break;
      case 1:
        El(t, e, l, n);
        break;
      case 3:
        (El(t, e, l, n),
          a & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && _u(t))));
        break;
      case 12:
        if (a & 2048) {
          (El(t, e, l, n), (t = e.stateNode));
          try {
            var u = e.memoizedProps,
              s = u.id,
              o = u.onPostCommit;
            typeof o == "function" &&
              o(
                s,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (g) {
            Ft(e, e.return, g);
          }
        } else El(t, e, l, n);
        break;
      case 31:
        El(t, e, l, n);
        break;
      case 13:
        El(t, e, l, n);
        break;
      case 23:
        break;
      case 22:
        ((u = e.stateNode),
          (s = e.alternate),
          e.memoizedState !== null
            ? u._visibility & 2
              ? El(t, e, l, n)
              : qu(t, e)
            : u._visibility & 2
              ? El(t, e, l, n)
              : ((u._visibility |= 2),
                Ra(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1)),
          a & 2048 && pf(s, e));
        break;
      case 24:
        (El(t, e, l, n), a & 2048 && bf(e.alternate, e));
        break;
      default:
        El(t, e, l, n);
    }
  }
  function Ra(t, e, l, n, a) {
    for (
      a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var u = t,
        s = e,
        o = l,
        g = n,
        x = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (Ra(u, s, o, g, a), ju(8, s));
          break;
        case 23:
          break;
        case 22:
          var U = s.stateNode;
          (s.memoizedState !== null
            ? U._visibility & 2
              ? Ra(u, s, o, g, a)
              : qu(u, s)
            : ((U._visibility |= 2), Ra(u, s, o, g, a)),
            a && x & 2048 && pf(s.alternate, s));
          break;
        case 24:
          (Ra(u, s, o, g, a), a && x & 2048 && bf(s.alternate, s));
          break;
        default:
          Ra(u, s, o, g, a);
      }
      e = e.sibling;
    }
  }
  function qu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          n = e,
          a = n.flags;
        switch (n.tag) {
          case 22:
            (qu(l, n), a & 2048 && pf(n.alternate, n));
            break;
          case 24:
            (qu(l, n), a & 2048 && bf(n.alternate, n));
            break;
          default:
            qu(l, n);
        }
        e = e.sibling;
      }
  }
  var Bu = 8192;
  function Ua(t, e, l) {
    if (t.subtreeFlags & Bu)
      for (t = t.child; t !== null;) (rh(t, e, l), (t = t.sibling));
  }
  function rh(t, e, l) {
    switch (t.tag) {
      case 26:
        (Ua(t, e, l),
          t.flags & Bu &&
            t.memoizedState !== null &&
            Bv(l, Tl, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        Ua(t, e, l);
        break;
      case 3:
      case 4:
        var n = Tl;
        ((Tl = cc(t.stateNode.containerInfo)), Ua(t, e, l), (Tl = n));
        break;
      case 22:
        t.memoizedState === null &&
          ((n = t.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = Bu), (Bu = 16777216), Ua(t, e, l), (Bu = n))
            : Ua(t, e, l));
        break;
      default:
        Ua(t, e, l);
    }
  }
  function oh(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function Lu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((Ne = n), hh(n, t));
        }
      oh(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (dh(t), (t = t.sibling));
  }
  function dh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Lu(t), t.flags & 2048 && gn(9, t, t.return));
        break;
      case 3:
        Lu(t);
        break;
      case 12:
        Lu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), Ji(t))
          : Lu(t);
        break;
      default:
        Lu(t);
    }
  }
  function Ji(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((Ne = n), hh(n, t));
        }
      oh(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (gn(8, e, e.return), Ji(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Ji(e)));
          break;
        default:
          Ji(e);
      }
      t = t.sibling;
    }
  }
  function hh(t, e) {
    for (; Ne !== null;) {
      var l = Ne;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          gn(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          _u(l.memoizedState.cache);
      }
      if (((n = l.child), n !== null)) ((n.return = l), (Ne = n));
      else
        t: for (l = t; Ne !== null;) {
          n = Ne;
          var a = n.sibling,
            u = n.return;
          if ((nh(n), n === l)) {
            Ne = null;
            break t;
          }
          if (a !== null) {
            ((a.return = u), (Ne = a));
            break t;
          }
          Ne = u;
        }
    }
  }
  var Iy = {
      getCacheForType: function (t) {
        var e = Re(pe),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return Re(pe).controller.signal;
      },
    },
    Py = typeof WeakMap == "function" ? WeakMap : Map,
    $t = 0,
    ne = null,
    Rt = null,
    Ht = 0,
    Wt = 0,
    nl = null,
    pn = !1,
    ja = !1,
    Sf = !1,
    Wl = 0,
    me = 0,
    bn = 0,
    Fn = 0,
    _f = 0,
    al = 0,
    Ha = 0,
    Yu = null,
    Je = null,
    Tf = !1,
    $i = 0,
    mh = 0,
    Wi = 1 / 0,
    Fi = null,
    Sn = null,
    Ee = 0,
    _n = null,
    qa = null,
    Fl = 0,
    Ef = 0,
    Af = null,
    yh = null,
    wu = 0,
    xf = null;
  function ul() {
    return ($t & 2) !== 0 && Ht !== 0 ? Ht & -Ht : N.T !== null ? Df() : Mr();
  }
  function vh() {
    if (al === 0)
      if ((Ht & 536870912) === 0 || Gt) {
        var t = Oe;
        ((Oe <<= 1), (Oe & 3932160) === 0 && (Oe = 262144), (al = t));
      } else al = 536870912;
    return ((t = el.current), t !== null && (t.flags |= 32), al);
  }
  function $e(t, e, l) {
    (((t === ne && (Wt === 2 || Wt === 9)) || t.cancelPendingCommit !== null) &&
      (Ba(t, 0), Tn(t, Ht, al, !1)),
      jl(t, l),
      (($t & 2) === 0 || t !== ne) &&
        (t === ne &&
          (($t & 2) === 0 && (Fn |= l), me === 4 && Tn(t, Ht, al, !1)),
        Rl(t)));
  }
  function gh(t, e, l) {
    if (($t & 6) !== 0) throw Error(f(327));
    var n = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Ol(t, e),
      a = n ? lv(t, e) : Nf(t, e, !0),
      u = n;
    do {
      if (a === 0) {
        ja && !n && Tn(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), u && !tv(l))) {
          ((a = Nf(t, e, !1)), (u = !1));
          continue;
        }
        if (a === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var s = 0;
          else
            ((s = t.pendingLanes & -536870913),
              (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
          if (s !== 0) {
            e = s;
            t: {
              var o = t;
              a = Yu;
              var g = o.current.memoizedState.isDehydrated;
              if ((g && (Ba(o, s).flags |= 256), (s = Nf(o, s, !1)), s !== 2)) {
                if (Sf && !g) {
                  ((o.errorRecoveryDisabledLanes |= u), (Fn |= u), (a = 4));
                  break t;
                }
                ((u = Je),
                  (Je = a),
                  u !== null &&
                    (Je === null ? (Je = u) : Je.push.apply(Je, u)));
              }
              a = s;
            }
            if (((u = !1), a !== 2)) continue;
          }
        }
        if (a === 1) {
          (Ba(t, 0), Tn(t, e, 0, !0));
          break;
        }
        t: {
          switch (((n = t), (u = a), u)) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Tn(n, e, al, !pn);
              break t;
            case 2:
              Je = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && ((a = $i + 300 - Et()), 10 < a)) {
            if ((Tn(n, e, al, !pn), ua(n, 0, !0) !== 0)) break t;
            ((Fl = e),
              (n.timeoutHandle = Jh(
                ph.bind(
                  null,
                  n,
                  l,
                  Je,
                  Fi,
                  Tf,
                  e,
                  al,
                  Fn,
                  Ha,
                  pn,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                a,
              )));
            break t;
          }
          ph(n, l, Je, Fi, Tf, e, al, Fn, Ha, pn, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Rl(t);
  }
  function ph(t, e, l, n, a, u, s, o, g, x, U, B, O, D) {
    if (
      ((t.timeoutHandle = -1),
      (B = e.subtreeFlags),
      B & 8192 || (B & 16785408) === 16785408)
    ) {
      ((B = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: ql,
      }),
        rh(e, u, B));
      var it =
        (u & 62914560) === u ? $i - Et() : (u & 4194048) === u ? mh - Et() : 0;
      if (((it = Lv(B, it)), it !== null)) {
        ((Fl = u),
          (t.cancelPendingCommit = it(
            zh.bind(null, t, e, u, l, n, a, s, o, g, U, B, null, O, D),
          )),
          Tn(t, u, s, !x));
        return;
      }
    }
    zh(t, e, u, l, n, a, s, o, g);
  }
  function tv(t) {
    for (var e = t; ;) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var n = 0; n < l.length; n++) {
          var a = l[n],
            u = a.getSnapshot;
          a = a.value;
          try {
            if (!Pe(u(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
        ((l.return = e), (e = l));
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
  function Tn(t, e, l, n) {
    ((e &= ~_f),
      (e &= ~Fn),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      n && (t.warmLanes |= e),
      (n = t.expirationTimes));
    for (var a = e; 0 < a;) {
      var u = 31 - Ye(a),
        s = 1 << u;
      ((n[u] = -1), (a &= ~s));
    }
    l !== 0 && xe(t, l, e);
  }
  function Ii() {
    return ($t & 6) === 0 ? (Gu(0), !1) : !0;
  }
  function zf() {
    if (Rt !== null) {
      if (Wt === 0) var t = Rt.return;
      else ((t = Rt), (wl = Xn = null), Gs(t), (Na = null), (Eu = 0), (t = Rt));
      for (; t !== null;) ($d(t.alternate, t), (t = t.return));
      Rt = null;
    }
  }
  function Ba(t, e) {
    var l = t.timeoutHandle;
    (l !== -1 && ((t.timeoutHandle = -1), Sv(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (Fl = 0),
      zf(),
      (ne = t),
      (Rt = l = Ll(t.current, null)),
      (Ht = e),
      (Wt = 0),
      (nl = null),
      (pn = !1),
      (ja = Ol(t, e)),
      (Sf = !1),
      (Ha = al = _f = Fn = bn = me = 0),
      (Je = Yu = null),
      (Tf = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n;) {
        var a = 31 - Ye(n),
          u = 1 << a;
        ((e |= t[a]), (n &= ~u));
      }
    return ((Wl = e), bi(), l);
  }
  function bh(t, e) {
    ((Ot = null),
      (N.H = Du),
      e === za || e === Ni
        ? ((e = Ho()), (Wt = 3))
        : e === Cs
          ? ((e = Ho()), (Wt = 4))
          : (Wt =
              e === nf
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (nl = e),
      Rt === null && ((me = 1), Gi(t, ol(e, t.current))));
  }
  function Sh() {
    var t = el.current;
    return t === null
      ? !0
      : (Ht & 4194048) === Ht
        ? yl === null
        : (Ht & 62914560) === Ht || (Ht & 536870912) !== 0
          ? t === yl
          : !1;
  }
  function _h() {
    var t = N.H;
    return ((N.H = Du), t === null ? Du : t);
  }
  function Th() {
    var t = N.A;
    return ((N.A = Iy), t);
  }
  function Pi() {
    ((me = 4),
      pn || ((Ht & 4194048) !== Ht && el.current !== null) || (ja = !0),
      ((bn & 134217727) === 0 && (Fn & 134217727) === 0) ||
        ne === null ||
        Tn(ne, Ht, al, !1));
  }
  function Nf(t, e, l) {
    var n = $t;
    $t |= 2;
    var a = _h(),
      u = Th();
    ((ne !== t || Ht !== e) && ((Fi = null), Ba(t, e)), (e = !1));
    var s = me;
    t: do
      try {
        if (Wt !== 0 && Rt !== null) {
          var o = Rt,
            g = nl;
          switch (Wt) {
            case 8:
              (zf(), (s = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              el.current === null && (e = !0);
              var x = Wt;
              if (((Wt = 0), (nl = null), La(t, o, g, x), l && ja)) {
                s = 0;
                break t;
              }
              break;
            default:
              ((x = Wt), (Wt = 0), (nl = null), La(t, o, g, x));
          }
        }
        (ev(), (s = me));
        break;
      } catch (U) {
        bh(t, U);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (wl = Xn = null),
      ($t = n),
      (N.H = a),
      (N.A = u),
      Rt === null && ((ne = null), (Ht = 0), bi()),
      s
    );
  }
  function ev() {
    for (; Rt !== null;) Eh(Rt);
  }
  function lv(t, e) {
    var l = $t;
    $t |= 2;
    var n = _h(),
      a = Th();
    ne !== t || Ht !== e
      ? ((Fi = null), (Wi = Et() + 500), Ba(t, e))
      : (ja = Ol(t, e));
    t: do
      try {
        if (Wt !== 0 && Rt !== null) {
          e = Rt;
          var u = nl;
          e: switch (Wt) {
            case 1:
              ((Wt = 0), (nl = null), La(t, e, u, 1));
              break;
            case 2:
            case 9:
              if (Uo(u)) {
                ((Wt = 0), (nl = null), Ah(e));
                break;
              }
              ((e = function () {
                ((Wt !== 2 && Wt !== 9) || ne !== t || (Wt = 7), Rl(t));
              }),
                u.then(e, e));
              break t;
            case 3:
              Wt = 7;
              break t;
            case 4:
              Wt = 5;
              break t;
            case 7:
              Uo(u)
                ? ((Wt = 0), (nl = null), Ah(e))
                : ((Wt = 0), (nl = null), La(t, e, u, 7));
              break;
            case 5:
              var s = null;
              switch (Rt.tag) {
                case 26:
                  s = Rt.memoizedState;
                case 5:
                case 27:
                  var o = Rt;
                  if (s ? fm(s) : o.stateNode.complete) {
                    ((Wt = 0), (nl = null));
                    var g = o.sibling;
                    if (g !== null) Rt = g;
                    else {
                      var x = o.return;
                      x !== null ? ((Rt = x), tc(x)) : (Rt = null);
                    }
                    break e;
                  }
              }
              ((Wt = 0), (nl = null), La(t, e, u, 5));
              break;
            case 6:
              ((Wt = 0), (nl = null), La(t, e, u, 6));
              break;
            case 8:
              (zf(), (me = 6));
              break t;
            default:
              throw Error(f(462));
          }
        }
        nv();
        break;
      } catch (U) {
        bh(t, U);
      }
    while (!0);
    return (
      (wl = Xn = null),
      (N.H = n),
      (N.A = a),
      ($t = l),
      Rt !== null ? 0 : ((ne = null), (Ht = 0), bi(), me)
    );
  }
  function nv() {
    for (; Rt !== null && !Qt();) Eh(Rt);
  }
  function Eh(t) {
    var e = kd(t.alternate, t, Wl);
    ((t.memoizedProps = t.pendingProps), e === null ? tc(t) : (Rt = e));
  }
  function Ah(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Gd(l, e, e.pendingProps, e.type, void 0, Ht);
        break;
      case 11:
        e = Gd(l, e, e.pendingProps, e.type.render, e.ref, Ht);
        break;
      case 5:
        Gs(e);
      default:
        ($d(l, e), (e = Rt = To(e, Wl)), (e = kd(l, e, Wl)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? tc(t) : (Rt = e));
  }
  function La(t, e, l, n) {
    ((wl = Xn = null), Gs(e), (Na = null), (Eu = 0));
    var a = e.return;
    try {
      if (Zy(t, a, e, l, Ht)) {
        ((me = 1), Gi(t, ol(l, t.current)), (Rt = null));
        return;
      }
    } catch (u) {
      if (a !== null) throw ((Rt = a), u);
      ((me = 1), Gi(t, ol(l, t.current)), (Rt = null));
      return;
    }
    e.flags & 32768
      ? (Gt || n === 1
          ? (t = !0)
          : ja || (Ht & 536870912) !== 0
            ? (t = !1)
            : ((pn = t = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = el.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        xh(e, t))
      : tc(e);
  }
  function tc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        xh(e, pn);
        return;
      }
      t = e.return;
      var l = Jy(e.alternate, e, Wl);
      if (l !== null) {
        Rt = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        Rt = e;
        return;
      }
      Rt = e = t;
    } while (e !== null);
    me === 0 && (me = 5);
  }
  function xh(t, e) {
    do {
      var l = $y(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (Rt = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        Rt = t;
        return;
      }
      Rt = t = l;
    } while (t !== null);
    ((me = 6), (Rt = null));
  }
  function zh(t, e, l, n, a, u, s, o, g) {
    t.cancelPendingCommit = null;
    do ec();
    while (Ee !== 0);
    if (($t & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      if (
        ((u = e.lanes | e.childLanes),
        (u |= ms),
        wt(t, l, u, s, o, g),
        t === ne && ((Rt = ne = null), (Ht = 0)),
        (qa = e),
        (_n = t),
        (Fl = l),
        (Ef = u),
        (Af = a),
        (yh = n),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            cv(re, function () {
              return (Dh(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (n = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || n)
      ) {
        ((n = N.T), (N.T = null), (a = G.p), (G.p = 2), (s = $t), ($t |= 4));
        try {
          Wy(t, e, l);
        } finally {
          (($t = s), (G.p = a), (N.T = n));
        }
      }
      ((Ee = 1), Nh(), Oh(), Ch());
    }
  }
  function Nh() {
    if (Ee === 1) {
      Ee = 0;
      var t = _n,
        e = qa,
        l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        ((l = N.T), (N.T = null));
        var n = G.p;
        G.p = 2;
        var a = $t;
        $t |= 4;
        try {
          ch(e, t);
          var u = Yf,
            s = ho(t.containerInfo),
            o = u.focusedElem,
            g = u.selectionRange;
          if (
            s !== o &&
            o &&
            o.ownerDocument &&
            oo(o.ownerDocument.documentElement, o)
          ) {
            if (g !== null && fs(o)) {
              var x = g.start,
                U = g.end;
              if ((U === void 0 && (U = x), "selectionStart" in o))
                ((o.selectionStart = x),
                  (o.selectionEnd = Math.min(U, o.value.length)));
              else {
                var B = o.ownerDocument || document,
                  O = (B && B.defaultView) || window;
                if (O.getSelection) {
                  var D = O.getSelection(),
                    it = o.textContent.length,
                    pt = Math.min(g.start, it),
                    ee = g.end === void 0 ? pt : Math.min(g.end, it);
                  !D.extend && pt > ee && ((s = ee), (ee = pt), (pt = s));
                  var _ = ro(o, pt),
                    b = ro(o, ee);
                  if (
                    _ &&
                    b &&
                    (D.rangeCount !== 1 ||
                      D.anchorNode !== _.node ||
                      D.anchorOffset !== _.offset ||
                      D.focusNode !== b.node ||
                      D.focusOffset !== b.offset)
                  ) {
                    var A = B.createRange();
                    (A.setStart(_.node, _.offset),
                      D.removeAllRanges(),
                      pt > ee
                        ? (D.addRange(A), D.extend(b.node, b.offset))
                        : (A.setEnd(b.node, b.offset), D.addRange(A)));
                  }
                }
              }
            }
            for (B = [], D = o; (D = D.parentNode);)
              D.nodeType === 1 &&
                B.push({ element: D, left: D.scrollLeft, top: D.scrollTop });
            for (
              typeof o.focus == "function" && o.focus(), o = 0;
              o < B.length;
              o++
            ) {
              var j = B[o];
              ((j.element.scrollLeft = j.left), (j.element.scrollTop = j.top));
            }
          }
          ((hc = !!Lf), (Yf = Lf = null));
        } finally {
          (($t = a), (G.p = n), (N.T = l));
        }
      }
      ((t.current = e), (Ee = 2));
    }
  }
  function Oh() {
    if (Ee === 2) {
      Ee = 0;
      var t = _n,
        e = qa,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = N.T), (N.T = null));
        var n = G.p;
        G.p = 2;
        var a = $t;
        $t |= 4;
        try {
          lh(t, e.alternate, e);
        } finally {
          (($t = a), (G.p = n), (N.T = l));
        }
      }
      Ee = 3;
    }
  }
  function Ch() {
    if (Ee === 4 || Ee === 3) {
      ((Ee = 0), zt());
      var t = _n,
        e = qa,
        l = Fl,
        n = yh;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Ee = 5)
        : ((Ee = 0), (qa = _n = null), Mh(t, t.pendingLanes));
      var a = t.pendingLanes;
      if (
        (a === 0 && (Sn = null),
        Vc(l),
        (e = e.stateNode),
        Te && typeof Te.onCommitFiberRoot == "function")
      )
        try {
          Te.onCommitFiberRoot(Ie, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((e = N.T), (a = G.p), (G.p = 2), (N.T = null));
        try {
          for (var u = t.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            u(o.value, { componentStack: o.stack });
          }
        } finally {
          ((N.T = e), (G.p = a));
        }
      }
      ((Fl & 3) !== 0 && ec(),
        Rl(t),
        (a = t.pendingLanes),
        (l & 261930) !== 0 && (a & 42) !== 0
          ? t === xf
            ? wu++
            : ((wu = 0), (xf = t))
          : (wu = 0),
        Gu(0));
    }
  }
  function Mh(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), _u(e)));
  }
  function ec() {
    return (Nh(), Oh(), Ch(), Dh());
  }
  function Dh() {
    if (Ee !== 5) return !1;
    var t = _n,
      e = Ef;
    Ef = 0;
    var l = Vc(Fl),
      n = N.T,
      a = G.p;
    try {
      ((G.p = 32 > l ? 32 : l), (N.T = null), (l = Af), (Af = null));
      var u = _n,
        s = Fl;
      if (((Ee = 0), (qa = _n = null), (Fl = 0), ($t & 6) !== 0))
        throw Error(f(331));
      var o = $t;
      if (
        (($t |= 4),
        dh(u.current),
        fh(u, u.current, s, l),
        ($t = o),
        Gu(0, !1),
        Te && typeof Te.onPostCommitFiberRoot == "function")
      )
        try {
          Te.onPostCommitFiberRoot(Ie, u);
        } catch {}
      return !0;
    } finally {
      ((G.p = a), (N.T = n), Mh(t, e));
    }
  }
  function Rh(t, e, l) {
    ((e = ol(l, e)),
      (e = lf(t.stateNode, e, 2)),
      (t = mn(t, e, 2)),
      t !== null && (jl(t, 2), Rl(t)));
  }
  function Ft(t, e, l) {
    if (t.tag === 3) Rh(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Rh(e, t, l);
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Sn === null || !Sn.has(n)))
          ) {
            ((t = ol(l, t)),
              (l = Ud(2)),
              (n = mn(e, l, 2)),
              n !== null && (jd(l, n, e, t), jl(n, 2), Rl(n)));
            break;
          }
        }
        e = e.return;
      }
  }
  function Of(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new Py();
      var a = new Set();
      n.set(e, a);
    } else ((a = n.get(e)), a === void 0 && ((a = new Set()), n.set(e, a)));
    a.has(l) ||
      ((Sf = !0), a.add(l), (t = av.bind(null, t, e, l)), e.then(t, t));
  }
  function av(t, e, l) {
    var n = t.pingCache;
    (n !== null && n.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      ne === t &&
        (Ht & l) === l &&
        (me === 4 || (me === 3 && (Ht & 62914560) === Ht && 300 > Et() - $i)
          ? ($t & 2) === 0 && Ba(t, 0)
          : (_f |= l),
        Ha === Ht && (Ha = 0)),
      Rl(t));
  }
  function Uh(t, e) {
    (e === 0 && (e = iu()), (t = Yn(t, e)), t !== null && (jl(t, e), Rl(t)));
  }
  function uv(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), Uh(t, l));
  }
  function iv(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode,
          a = t.memoizedState;
        a !== null && (l = a.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    (n !== null && n.delete(e), Uh(t, l));
  }
  function cv(t, e) {
    return st(t, e);
  }
  var lc = null,
    Ya = null,
    Cf = !1,
    nc = !1,
    Mf = !1,
    En = 0;
  function Rl(t) {
    (t !== Ya &&
      t.next === null &&
      (Ya === null ? (lc = Ya = t) : (Ya = Ya.next = t)),
      (nc = !0),
      Cf || ((Cf = !0), fv()));
  }
  function Gu(t, e) {
    if (!Mf && nc) {
      Mf = !0;
      do
        for (var l = !1, n = lc; n !== null;) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var s = n.suspendedLanes,
                o = n.pingedLanes;
              ((u = (1 << (31 - Ye(42 | t) + 1)) - 1),
                (u &= a & ~(s & ~o)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), Bh(n, u));
          } else
            ((u = Ht),
              (u = ua(
                n,
                n === ne ? u : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Ol(n, u) || ((l = !0), Bh(n, u)));
          n = n.next;
        }
      while (l);
      Mf = !1;
    }
  }
  function sv() {
    jh();
  }
  function jh() {
    nc = Cf = !1;
    var t = 0;
    En !== 0 && bv() && (t = En);
    for (var e = Et(), l = null, n = lc; n !== null;) {
      var a = n.next,
        u = Hh(n, e);
      (u === 0
        ? ((n.next = null),
          l === null ? (lc = a) : (l.next = a),
          a === null && (Ya = l))
        : ((l = n), (t !== 0 || (u & 3) !== 0) && (nc = !0)),
        (n = a));
    }
    ((Ee !== 0 && Ee !== 5) || Gu(t), En !== 0 && (En = 0));
  }
  function Hh(t, e) {
    for (
      var l = t.suspendedLanes,
        n = t.pingedLanes,
        a = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var s = 31 - Ye(u),
        o = 1 << s,
        g = a[s];
      (g === -1
        ? ((o & l) === 0 || (o & n) !== 0) && (a[s] = ci(o, e))
        : g <= e && (t.expiredLanes |= o),
        (u &= ~o));
    }
    if (
      ((e = ne),
      (l = Ht),
      (l = ua(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (n = t.callbackNode),
      l === 0 ||
        (t === e && (Wt === 2 || Wt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && ft(n),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Ol(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((n !== null && ft(n), Vc(l))) {
        case 2:
        case 8:
          l = Yt;
          break;
        case 32:
          l = re;
          break;
        case 268435456:
          l = Sl;
          break;
        default:
          l = re;
      }
      return (
        (n = qh.bind(null, t)),
        (l = st(l, n)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      n !== null && n !== null && ft(n),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function qh(t, e) {
    if (Ee !== 0 && Ee !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (ec() && t.callbackNode !== l) return null;
    var n = Ht;
    return (
      (n = ua(
        t,
        t === ne ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (gh(t, n, e),
          Hh(t, Et()),
          t.callbackNode != null && t.callbackNode === l
            ? qh.bind(null, t)
            : null)
    );
  }
  function Bh(t, e) {
    if (ec()) return null;
    gh(t, e, !0);
  }
  function fv() {
    _v(function () {
      ($t & 6) !== 0 ? st(ie, sv) : jh();
    });
  }
  function Df() {
    if (En === 0) {
      var t = Aa;
      (t === 0 && ((t = aa), (aa <<= 1), (aa & 261888) === 0 && (aa = 256)),
        (En = t));
    }
    return En;
  }
  function Lh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : oi("" + t);
  }
  function Yh(t, e) {
    var l = e.ownerDocument.createElement("input");
    return (
      (l.name = e.name),
      (l.value = e.value),
      t.id && l.setAttribute("form", t.id),
      e.parentNode.insertBefore(l, e),
      (t = new FormData(t)),
      l.parentNode.removeChild(l),
      t
    );
  }
  function rv(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var u = Lh((a[Qe] || null).action),
        s = n.submitter;
      s &&
        ((e = (e = s[Qe] || null)
          ? Lh(e.formAction)
          : s.getAttribute("formAction")),
        e !== null && ((u = e), (s = null)));
      var o = new yi("action", "action", null, n, a);
      t.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (En !== 0) {
                  var g = s ? Yh(a, s) : new FormData(a);
                  Ws(
                    l,
                    { pending: !0, data: g, method: a.method, action: u },
                    null,
                    g,
                  );
                }
              } else
                typeof u == "function" &&
                  (o.preventDefault(),
                  (g = s ? Yh(a, s) : new FormData(a)),
                  Ws(
                    l,
                    { pending: !0, data: g, method: a.method, action: u },
                    u,
                    g,
                  ));
            },
            currentTarget: a,
          },
        ],
      });
    }
  }
  for (var Rf = 0; Rf < hs.length; Rf++) {
    var Uf = hs[Rf],
      ov = Uf.toLowerCase(),
      dv = Uf[0].toUpperCase() + Uf.slice(1);
    _l(ov, "on" + dv);
  }
  (_l(vo, "onAnimationEnd"),
    _l(go, "onAnimationIteration"),
    _l(po, "onAnimationStart"),
    _l("dblclick", "onDoubleClick"),
    _l("focusin", "onFocus"),
    _l("focusout", "onBlur"),
    _l(Oy, "onTransitionRun"),
    _l(Cy, "onTransitionStart"),
    _l(My, "onTransitionCancel"),
    _l(bo, "onTransitionEnd"),
    ra("onMouseEnter", ["mouseout", "mouseover"]),
    ra("onMouseLeave", ["mouseout", "mouseover"]),
    ra("onPointerEnter", ["pointerout", "pointerover"]),
    ra("onPointerLeave", ["pointerout", "pointerover"]),
    Hn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Hn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Hn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Hn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Hn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Hn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Xu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    hv = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Xu),
    );
  function wh(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l],
        a = n.event;
      n = n.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var s = n.length - 1; 0 <= s; s--) {
            var o = n[s],
              g = o.instance,
              x = o.currentTarget;
            if (((o = o.listener), g !== u && a.isPropagationStopped()))
              break t;
            ((u = o), (a.currentTarget = x));
            try {
              u(a);
            } catch (U) {
              pi(U);
            }
            ((a.currentTarget = null), (u = g));
          }
        else
          for (s = 0; s < n.length; s++) {
            if (
              ((o = n[s]),
              (g = o.instance),
              (x = o.currentTarget),
              (o = o.listener),
              g !== u && a.isPropagationStopped())
            )
              break t;
            ((u = o), (a.currentTarget = x));
            try {
              u(a);
            } catch (U) {
              pi(U);
            }
            ((a.currentTarget = null), (u = g));
          }
      }
    }
  }
  function Ut(t, e) {
    var l = e[Zc];
    l === void 0 && (l = e[Zc] = new Set());
    var n = t + "__bubble";
    l.has(n) || (Gh(e, t, 2, !1), l.add(n));
  }
  function jf(t, e, l) {
    var n = 0;
    (e && (n |= 4), Gh(l, t, n, e));
  }
  var ac = "_reactListening" + Math.random().toString(36).slice(2);
  function Hf(t) {
    if (!t[ac]) {
      ((t[ac] = !0),
        Ur.forEach(function (l) {
          l !== "selectionchange" && (hv.has(l) || jf(l, !1, t), jf(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[ac] || ((e[ac] = !0), jf("selectionchange", !1, e));
    }
  }
  function Gh(t, e, l, n) {
    switch (vm(e)) {
      case 2:
        var a = Gv;
        break;
      case 8:
        a = Xv;
        break;
      default:
        a = Wf;
    }
    ((l = a.bind(null, e, l, t)),
      (a = void 0),
      !ts ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (a = !0),
      n
        ? a !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: a })
          : t.addEventListener(e, l, !0)
        : a !== void 0
          ? t.addEventListener(e, l, { passive: a })
          : t.addEventListener(e, l, !1));
  }
  function qf(t, e, l, n, a) {
    var u = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (;;) {
        if (n === null) return;
        var s = n.tag;
        if (s === 3 || s === 4) {
          var o = n.stateNode.containerInfo;
          if (o === a) break;
          if (s === 4)
            for (s = n.return; s !== null;) {
              var g = s.tag;
              if ((g === 3 || g === 4) && s.stateNode.containerInfo === a)
                return;
              s = s.return;
            }
          for (; o !== null;) {
            if (((s = ca(o)), s === null)) return;
            if (((g = s.tag), g === 5 || g === 6 || g === 26 || g === 27)) {
              n = u = s;
              continue t;
            }
            o = o.parentNode;
          }
        }
        n = n.return;
      }
    Zr(function () {
      var x = u,
        U = Ic(l),
        B = [];
      t: {
        var O = So.get(t);
        if (O !== void 0) {
          var D = yi,
            it = t;
          switch (t) {
            case "keypress":
              if (hi(l) === 0) break t;
            case "keydown":
            case "keyup":
              D = iy;
              break;
            case "focusin":
              ((it = "focus"), (D = as));
              break;
            case "focusout":
              ((it = "blur"), (D = as));
              break;
            case "beforeblur":
            case "afterblur":
              D = as;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              D = Jr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              D = J0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              D = fy;
              break;
            case vo:
            case go:
            case po:
              D = F0;
              break;
            case bo:
              D = oy;
              break;
            case "scroll":
            case "scrollend":
              D = K0;
              break;
            case "wheel":
              D = hy;
              break;
            case "copy":
            case "cut":
            case "paste":
              D = P0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              D = Wr;
              break;
            case "toggle":
            case "beforetoggle":
              D = yy;
          }
          var pt = (e & 4) !== 0,
            ee = !pt && (t === "scroll" || t === "scrollend"),
            _ = pt ? (O !== null ? O + "Capture" : null) : O;
          pt = [];
          for (var b = x, A; b !== null;) {
            var j = b;
            if (
              ((A = j.stateNode),
              (j = j.tag),
              (j !== 5 && j !== 26 && j !== 27) ||
                A === null ||
                _ === null ||
                ((j = ru(b, _)), j != null && pt.push(Qu(b, j, A))),
              ee)
            )
              break;
            b = b.return;
          }
          0 < pt.length &&
            ((O = new D(O, it, null, l, U)),
            B.push({ event: O, listeners: pt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((O = t === "mouseover" || t === "pointerover"),
            (D = t === "mouseout" || t === "pointerout"),
            O &&
              l !== Fc &&
              (it = l.relatedTarget || l.fromElement) &&
              (ca(it) || it[ia]))
          )
            break t;
          if (
            (D || O) &&
            ((O =
              U.window === U
                ? U
                : (O = U.ownerDocument)
                  ? O.defaultView || O.parentWindow
                  : window),
            D
              ? ((it = l.relatedTarget || l.toElement),
                (D = x),
                (it = it ? ca(it) : null),
                it !== null &&
                  ((ee = h(it)),
                  (pt = it.tag),
                  it !== ee || (pt !== 5 && pt !== 27 && pt !== 6)) &&
                  (it = null))
              : ((D = null), (it = x)),
            D !== it)
          ) {
            if (
              ((pt = Jr),
              (j = "onMouseLeave"),
              (_ = "onMouseEnter"),
              (b = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((pt = Wr),
                (j = "onPointerLeave"),
                (_ = "onPointerEnter"),
                (b = "pointer")),
              (ee = D == null ? O : fu(D)),
              (A = it == null ? O : fu(it)),
              (O = new pt(j, b + "leave", D, l, U)),
              (O.target = ee),
              (O.relatedTarget = A),
              (j = null),
              ca(U) === x &&
                ((pt = new pt(_, b + "enter", it, l, U)),
                (pt.target = A),
                (pt.relatedTarget = ee),
                (j = pt)),
              (ee = j),
              D && it)
            )
              e: {
                for (pt = mv, _ = D, b = it, A = 0, j = _; j; j = pt(j)) A++;
                j = 0;
                for (var vt = b; vt; vt = pt(vt)) j++;
                for (; 0 < A - j;) ((_ = pt(_)), A--);
                for (; 0 < j - A;) ((b = pt(b)), j--);
                for (; A--;) {
                  if (_ === b || (b !== null && _ === b.alternate)) {
                    pt = _;
                    break e;
                  }
                  ((_ = pt(_)), (b = pt(b)));
                }
                pt = null;
              }
            else pt = null;
            (D !== null && Xh(B, O, D, pt, !1),
              it !== null && ee !== null && Xh(B, ee, it, pt, !0));
          }
        }
        t: {
          if (
            ((O = x ? fu(x) : window),
            (D = O.nodeName && O.nodeName.toLowerCase()),
            D === "select" || (D === "input" && O.type === "file"))
          )
            var Vt = ao;
          else if (lo(O))
            if (uo) Vt = xy;
            else {
              Vt = Ey;
              var rt = Ty;
            }
          else
            ((D = O.nodeName),
              !D ||
              D.toLowerCase() !== "input" ||
              (O.type !== "checkbox" && O.type !== "radio")
                ? x && Wc(x.elementType) && (Vt = ao)
                : (Vt = Ay));
          if (Vt && (Vt = Vt(t, x))) {
            no(B, Vt, l, U);
            break t;
          }
          (rt && rt(t, O, x),
            t === "focusout" &&
              x &&
              O.type === "number" &&
              x.memoizedProps.value != null &&
              $c(O, "number", O.value));
        }
        switch (((rt = x ? fu(x) : window), t)) {
          case "focusin":
            (lo(rt) || rt.contentEditable === "true") &&
              ((va = rt), (rs = x), (pu = null));
            break;
          case "focusout":
            pu = rs = va = null;
            break;
          case "mousedown":
            os = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((os = !1), mo(B, l, U));
            break;
          case "selectionchange":
            if (Ny) break;
          case "keydown":
          case "keyup":
            mo(B, l, U);
        }
        var Mt;
        if (is)
          t: {
            switch (t) {
              case "compositionstart":
                var qt = "onCompositionStart";
                break t;
              case "compositionend":
                qt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                qt = "onCompositionUpdate";
                break t;
            }
            qt = void 0;
          }
        else
          ya
            ? to(t, l) && (qt = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (qt = "onCompositionStart");
        (qt &&
          (Fr &&
            l.locale !== "ko" &&
            (ya || qt !== "onCompositionStart"
              ? qt === "onCompositionEnd" && ya && (Mt = Kr())
              : ((cn = U),
                (es = "value" in cn ? cn.value : cn.textContent),
                (ya = !0))),
          (rt = uc(x, qt)),
          0 < rt.length &&
            ((qt = new $r(qt, t, null, l, U)),
            B.push({ event: qt, listeners: rt }),
            Mt
              ? (qt.data = Mt)
              : ((Mt = eo(l)), Mt !== null && (qt.data = Mt)))),
          (Mt = gy ? py(t, l) : by(t, l)) &&
            ((qt = uc(x, "onBeforeInput")),
            0 < qt.length &&
              ((rt = new $r("onBeforeInput", "beforeinput", null, l, U)),
              B.push({ event: rt, listeners: qt }),
              (rt.data = Mt))),
          rv(B, t, x, l, U));
      }
      wh(B, e);
    });
  }
  function Qu(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function uc(t, e) {
    for (var l = e + "Capture", n = []; t !== null;) {
      var a = t,
        u = a.stateNode;
      if (
        ((a = a.tag),
        (a !== 5 && a !== 26 && a !== 27) ||
          u === null ||
          ((a = ru(t, l)),
          a != null && n.unshift(Qu(t, a, u)),
          (a = ru(t, e)),
          a != null && n.push(Qu(t, a, u))),
        t.tag === 3)
      )
        return n;
      t = t.return;
    }
    return [];
  }
  function mv(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Xh(t, e, l, n, a) {
    for (var u = e._reactName, s = []; l !== null && l !== n;) {
      var o = l,
        g = o.alternate,
        x = o.stateNode;
      if (((o = o.tag), g !== null && g === n)) break;
      ((o !== 5 && o !== 26 && o !== 27) ||
        x === null ||
        ((g = x),
        a
          ? ((x = ru(l, u)), x != null && s.unshift(Qu(l, x, g)))
          : a || ((x = ru(l, u)), x != null && s.push(Qu(l, x, g)))),
        (l = l.return));
    }
    s.length !== 0 && t.push({ event: e, listeners: s });
  }
  var yv = /\r\n?/g,
    vv = /\u0000|\uFFFD/g;
  function Qh(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        yv,
        `
`,
      )
      .replace(vv, "");
  }
  function Vh(t, e) {
    return ((e = Qh(e)), Qh(t) === e);
  }
  function te(t, e, l, n, a, u) {
    switch (l) {
      case "children":
        typeof n == "string"
          ? e === "body" || (e === "textarea" && n === "") || da(t, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            e !== "body" &&
            da(t, "" + n);
        break;
      case "className":
        fi(t, "class", n);
        break;
      case "tabIndex":
        fi(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        fi(t, l, n);
        break;
      case "style":
        Qr(t, n, u);
        break;
      case "data":
        if (e !== "object") {
          fi(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        ((n = oi("" + n)), t.setAttribute(l, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (l === "formAction"
              ? (e !== "input" && te(t, e, "name", a.name, a, null),
                te(t, e, "formEncType", a.formEncType, a, null),
                te(t, e, "formMethod", a.formMethod, a, null),
                te(t, e, "formTarget", a.formTarget, a, null))
              : (te(t, e, "encType", a.encType, a, null),
                te(t, e, "method", a.method, a, null),
                te(t, e, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        ((n = oi("" + n)), t.setAttribute(l, n));
        break;
      case "onClick":
        n != null && (t.onclick = ql);
        break;
      case "onScroll":
        n != null && Ut("scroll", t);
        break;
      case "onScrollEnd":
        n != null && Ut("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(f(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(f(60));
            t.innerHTML = l;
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
        ((l = oi("" + n)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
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
          ? t.setAttribute(l, "" + n)
          : t.removeAttribute(l);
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
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0
          ? t.setAttribute(l, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? t.setAttribute(l, n)
            : t.removeAttribute(l);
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
          ? t.setAttribute(l, n)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? t.removeAttribute(l)
          : t.setAttribute(l, n);
        break;
      case "popover":
        (Ut("beforetoggle", t), Ut("toggle", t), si(t, "popover", n));
        break;
      case "xlinkActuate":
        Hl(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Hl(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Hl(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Hl(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Hl(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Hl(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Hl(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Hl(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Hl(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        si(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = V0.get(l) || l), si(t, l, n));
    }
  }
  function Bf(t, e, l, n, a, u) {
    switch (l) {
      case "style":
        Qr(t, n, u);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(f(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(f(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? da(t, n)
          : (typeof n == "number" || typeof n == "bigint") && da(t, "" + n);
        break;
      case "onScroll":
        n != null && Ut("scroll", t);
        break;
      case "onScrollEnd":
        n != null && Ut("scrollend", t);
        break;
      case "onClick":
        n != null && (t.onclick = ql);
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
        if (!jr.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((a = l.endsWith("Capture")),
              (e = l.slice(2, a ? l.length - 7 : void 0)),
              (u = t[Qe] || null),
              (u = u != null ? u[l] : null),
              typeof u == "function" && t.removeEventListener(e, u, a),
              typeof n == "function")
            ) {
              (typeof u != "function" &&
                u !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(e, n, a));
              break t;
            }
            l in t
              ? (t[l] = n)
              : n === !0
                ? t.setAttribute(l, "")
                : si(t, l, n);
          }
    }
  }
  function je(t, e, l) {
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
        (Ut("error", t), Ut("load", t));
        var n = !1,
          a = !1,
          u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var s = l[u];
            if (s != null)
              switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  te(t, e, u, s, l, null);
              }
          }
        (a && te(t, e, "srcSet", l.srcSet, l, null),
          n && te(t, e, "src", l.src, l, null));
        return;
      case "input":
        Ut("invalid", t);
        var o = (u = s = a = null),
          g = null,
          x = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var U = l[n];
            if (U != null)
              switch (n) {
                case "name":
                  a = U;
                  break;
                case "type":
                  s = U;
                  break;
                case "checked":
                  g = U;
                  break;
                case "defaultChecked":
                  x = U;
                  break;
                case "value":
                  u = U;
                  break;
                case "defaultValue":
                  o = U;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (U != null) throw Error(f(137, e));
                  break;
                default:
                  te(t, e, n, U, l, null);
              }
          }
        Yr(t, u, o, g, x, s, a, !1);
        return;
      case "select":
        (Ut("invalid", t), (n = s = u = null));
        for (a in l)
          if (l.hasOwnProperty(a) && ((o = l[a]), o != null))
            switch (a) {
              case "value":
                u = o;
                break;
              case "defaultValue":
                s = o;
                break;
              case "multiple":
                n = o;
              default:
                te(t, e, a, o, l, null);
            }
        ((e = u),
          (l = s),
          (t.multiple = !!n),
          e != null ? oa(t, !!n, e, !1) : l != null && oa(t, !!n, l, !0));
        return;
      case "textarea":
        (Ut("invalid", t), (u = a = n = null));
        for (s in l)
          if (l.hasOwnProperty(s) && ((o = l[s]), o != null))
            switch (s) {
              case "value":
                n = o;
                break;
              case "defaultValue":
                a = o;
                break;
              case "children":
                u = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(f(91));
                break;
              default:
                te(t, e, s, o, l, null);
            }
        Gr(t, n, a, u);
        return;
      case "option":
        for (g in l)
          if (l.hasOwnProperty(g) && ((n = l[g]), n != null))
            switch (g) {
              case "selected":
                t.selected =
                  n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                te(t, e, g, n, l, null);
            }
        return;
      case "dialog":
        (Ut("beforetoggle", t),
          Ut("toggle", t),
          Ut("cancel", t),
          Ut("close", t));
        break;
      case "iframe":
      case "object":
        Ut("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Xu.length; n++) Ut(Xu[n], t);
        break;
      case "image":
        (Ut("error", t), Ut("load", t));
        break;
      case "details":
        Ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (Ut("error", t), Ut("load", t));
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
        for (x in l)
          if (l.hasOwnProperty(x) && ((n = l[x]), n != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                te(t, e, x, n, l, null);
            }
        return;
      default:
        if (Wc(e)) {
          for (U in l)
            l.hasOwnProperty(U) &&
              ((n = l[U]), n !== void 0 && Bf(t, e, U, n, l, void 0));
          return;
        }
    }
    for (o in l)
      l.hasOwnProperty(o) && ((n = l[o]), n != null && te(t, e, o, n, l, null));
  }
  function gv(t, e, l, n) {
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
        var a = null,
          u = null,
          s = null,
          o = null,
          g = null,
          x = null,
          U = null;
        for (D in l) {
          var B = l[D];
          if (l.hasOwnProperty(D) && B != null)
            switch (D) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = B;
              default:
                n.hasOwnProperty(D) || te(t, e, D, null, n, B);
            }
        }
        for (var O in n) {
          var D = n[O];
          if (((B = l[O]), n.hasOwnProperty(O) && (D != null || B != null)))
            switch (O) {
              case "type":
                u = D;
                break;
              case "name":
                a = D;
                break;
              case "checked":
                x = D;
                break;
              case "defaultChecked":
                U = D;
                break;
              case "value":
                s = D;
                break;
              case "defaultValue":
                o = D;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null) throw Error(f(137, e));
                break;
              default:
                D !== B && te(t, e, O, D, n, B);
            }
        }
        Jc(t, s, o, g, x, U, u, a);
        return;
      case "select":
        D = s = o = O = null;
        for (u in l)
          if (((g = l[u]), l.hasOwnProperty(u) && g != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                D = g;
              default:
                n.hasOwnProperty(u) || te(t, e, u, null, n, g);
            }
        for (a in n)
          if (
            ((u = n[a]),
            (g = l[a]),
            n.hasOwnProperty(a) && (u != null || g != null))
          )
            switch (a) {
              case "value":
                O = u;
                break;
              case "defaultValue":
                o = u;
                break;
              case "multiple":
                s = u;
              default:
                u !== g && te(t, e, a, u, n, g);
            }
        ((e = o),
          (l = s),
          (n = D),
          O != null
            ? oa(t, !!l, O, !1)
            : !!n != !!l &&
              (e != null ? oa(t, !!l, e, !0) : oa(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        D = O = null;
        for (o in l)
          if (
            ((a = l[o]),
            l.hasOwnProperty(o) && a != null && !n.hasOwnProperty(o))
          )
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                te(t, e, o, null, n, a);
            }
        for (s in n)
          if (
            ((a = n[s]),
            (u = l[s]),
            n.hasOwnProperty(s) && (a != null || u != null))
          )
            switch (s) {
              case "value":
                O = a;
                break;
              case "defaultValue":
                D = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(f(91));
                break;
              default:
                a !== u && te(t, e, s, a, n, u);
            }
        wr(t, O, D);
        return;
      case "option":
        for (var it in l)
          if (
            ((O = l[it]),
            l.hasOwnProperty(it) && O != null && !n.hasOwnProperty(it))
          )
            switch (it) {
              case "selected":
                t.selected = !1;
                break;
              default:
                te(t, e, it, null, n, O);
            }
        for (g in n)
          if (
            ((O = n[g]),
            (D = l[g]),
            n.hasOwnProperty(g) && O !== D && (O != null || D != null))
          )
            switch (g) {
              case "selected":
                t.selected =
                  O && typeof O != "function" && typeof O != "symbol";
                break;
              default:
                te(t, e, g, O, n, D);
            }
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
        for (var pt in l)
          ((O = l[pt]),
            l.hasOwnProperty(pt) &&
              O != null &&
              !n.hasOwnProperty(pt) &&
              te(t, e, pt, null, n, O));
        for (x in n)
          if (
            ((O = n[x]),
            (D = l[x]),
            n.hasOwnProperty(x) && O !== D && (O != null || D != null))
          )
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null) throw Error(f(137, e));
                break;
              default:
                te(t, e, x, O, n, D);
            }
        return;
      default:
        if (Wc(e)) {
          for (var ee in l)
            ((O = l[ee]),
              l.hasOwnProperty(ee) &&
                O !== void 0 &&
                !n.hasOwnProperty(ee) &&
                Bf(t, e, ee, void 0, n, O));
          for (U in n)
            ((O = n[U]),
              (D = l[U]),
              !n.hasOwnProperty(U) ||
                O === D ||
                (O === void 0 && D === void 0) ||
                Bf(t, e, U, O, n, D));
          return;
        }
    }
    for (var _ in l)
      ((O = l[_]),
        l.hasOwnProperty(_) &&
          O != null &&
          !n.hasOwnProperty(_) &&
          te(t, e, _, null, n, O));
    for (B in n)
      ((O = n[B]),
        (D = l[B]),
        !n.hasOwnProperty(B) ||
          O === D ||
          (O == null && D == null) ||
          te(t, e, B, O, n, D));
  }
  function Zh(t) {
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
  function pv() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0;
        n < l.length;
        n++
      ) {
        var a = l[n],
          u = a.transferSize,
          s = a.initiatorType,
          o = a.duration;
        if (u && o && Zh(s)) {
          for (s = 0, o = a.responseEnd, n += 1; n < l.length; n++) {
            var g = l[n],
              x = g.startTime;
            if (x > o) break;
            var U = g.transferSize,
              B = g.initiatorType;
            U &&
              Zh(B) &&
              ((g = g.responseEnd), (s += U * (g < o ? 1 : (o - x) / (g - x))));
          }
          if ((--n, (e += (8 * (u + s)) / (a.duration / 1e3)), t++, 10 < t))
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
  var Lf = null,
    Yf = null;
  function ic(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Kh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function kh(t, e) {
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
  function wf(t, e) {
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
  var Gf = null;
  function bv() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Gf
        ? !1
        : ((Gf = t), !0)
      : ((Gf = null), !1);
  }
  var Jh = typeof setTimeout == "function" ? setTimeout : void 0,
    Sv = typeof clearTimeout == "function" ? clearTimeout : void 0,
    $h = typeof Promise == "function" ? Promise : void 0,
    _v =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof $h < "u"
          ? function (t) {
              return $h.resolve(null).then(t).catch(Tv);
            }
          : Jh;
  function Tv(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function An(t) {
    return t === "head";
  }
  function Wh(t, e) {
    var l = e,
      n = 0;
    do {
      var a = l.nextSibling;
      if ((t.removeChild(l), a && a.nodeType === 8))
        if (((l = a.data), l === "/$" || l === "/&")) {
          if (n === 0) {
            (t.removeChild(a), Qa(e));
            return;
          }
          n--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          n++;
        else if (l === "html") Vu(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), Vu(l));
          for (var u = l.firstChild; u;) {
            var s = u.nextSibling,
              o = u.nodeName;
            (u[su] ||
              o === "SCRIPT" ||
              o === "STYLE" ||
              (o === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = s));
          }
        } else l === "body" && Vu(t.ownerDocument.body);
      l = a;
    } while (l);
    Qa(e);
  }
  function Fh(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (
        (l.nodeType === 1
          ? e
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (e
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((l = n.data), l === "/$")) {
          if (t === 0) break;
          t--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || t++;
      l = n;
    } while (l);
  }
  function Xf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Xf(l), Kc(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Ev(t, e, l, n) {
    for (; t.nodeType === 1;) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (n) {
        if (!t[su])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== a.rel ||
                t.getAttribute("href") !==
                  (a.href == null || a.href === "" ? null : a.href) ||
                t.getAttribute("crossorigin") !==
                  (a.crossOrigin == null ? null : a.crossOrigin) ||
                t.getAttribute("title") !== (a.title == null ? null : a.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (a.src == null ? null : a.src) ||
                  t.getAttribute("type") !== (a.type == null ? null : a.type) ||
                  t.getAttribute("crossorigin") !==
                    (a.crossOrigin == null ? null : a.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = vl(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Av(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = vl(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Ih(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = vl(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Qf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Vf(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function xv(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading") e();
    else {
      var n = function () {
        (e(), l.removeEventListener("DOMContentLoaded", n));
      };
      (l.addEventListener("DOMContentLoaded", n), (t._reactRetry = n));
    }
  }
  function vl(t) {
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
  var Zf = null;
  function Ph(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return vl(t.nextSibling);
          e--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function tm(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else (l !== "/$" && l !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function em(t, e, l) {
    switch (((e = ic(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(f(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(f(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function Vu(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    Kc(t);
  }
  var gl = new Map(),
    lm = new Set();
  function cc(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var Il = G.d;
  G.d = { f: zv, r: Nv, D: Ov, C: Cv, L: Mv, m: Dv, X: Uv, S: Rv, M: jv };
  function zv() {
    var t = Il.f(),
      e = Ii();
    return t || e;
  }
  function Nv(t) {
    var e = sa(t);
    e !== null && e.tag === 5 && e.type === "form" ? bd(e) : Il.r(t);
  }
  var wa = typeof document > "u" ? null : document;
  function nm(t, e, l) {
    var n = wa;
    if (n && typeof e == "string" && e) {
      var a = fl(e);
      ((a = 'link[rel="' + t + '"][href="' + a + '"]'),
        typeof l == "string" && (a += '[crossorigin="' + l + '"]'),
        lm.has(a) ||
          (lm.add(a),
          (t = { rel: t, crossOrigin: l, href: e }),
          n.querySelector(a) === null &&
            ((e = n.createElement("link")),
            je(e, "link", t),
            ze(e),
            n.head.appendChild(e))));
    }
  }
  function Ov(t) {
    (Il.D(t), nm("dns-prefetch", t, null));
  }
  function Cv(t, e) {
    (Il.C(t, e), nm("preconnect", t, e));
  }
  function Mv(t, e, l) {
    Il.L(t, e, l);
    var n = wa;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + fl(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((a += '[imagesrcset="' + fl(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (a += '[imagesizes="' + fl(l.imageSizes) + '"]'))
        : (a += '[href="' + fl(t) + '"]');
      var u = a;
      switch (e) {
        case "style":
          u = Ga(t);
          break;
        case "script":
          u = Xa(t);
      }
      gl.has(u) ||
        ((t = C(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        gl.set(u, t),
        n.querySelector(a) !== null ||
          (e === "style" && n.querySelector(Zu(u))) ||
          (e === "script" && n.querySelector(Ku(u))) ||
          ((e = n.createElement("link")),
          je(e, "link", t),
          ze(e),
          n.head.appendChild(e)));
    }
  }
  function Dv(t, e) {
    Il.m(t, e);
    var l = wa;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script",
        a =
          'link[rel="modulepreload"][as="' + fl(n) + '"][href="' + fl(t) + '"]',
        u = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Xa(t);
      }
      if (
        !gl.has(u) &&
        ((t = C({ rel: "modulepreload", href: t }, e)),
        gl.set(u, t),
        l.querySelector(a) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ku(u))) return;
        }
        ((n = l.createElement("link")),
          je(n, "link", t),
          ze(n),
          l.head.appendChild(n));
      }
    }
  }
  function Rv(t, e, l) {
    Il.S(t, e, l);
    var n = wa;
    if (n && t) {
      var a = fa(n).hoistableStyles,
        u = Ga(t);
      e = e || "default";
      var s = a.get(u);
      if (!s) {
        var o = { loading: 0, preload: null };
        if ((s = n.querySelector(Zu(u)))) o.loading = 5;
        else {
          ((t = C({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = gl.get(u)) && Kf(t, l));
          var g = (s = n.createElement("link"));
          (ze(g),
            je(g, "link", t),
            (g._p = new Promise(function (x, U) {
              ((g.onload = x), (g.onerror = U));
            })),
            g.addEventListener("load", function () {
              o.loading |= 1;
            }),
            g.addEventListener("error", function () {
              o.loading |= 2;
            }),
            (o.loading |= 4),
            sc(s, e, n));
        }
        ((s = { type: "stylesheet", instance: s, count: 1, state: o }),
          a.set(u, s));
      }
    }
  }
  function Uv(t, e) {
    Il.X(t, e);
    var l = wa;
    if (l && t) {
      var n = fa(l).hoistableScripts,
        a = Xa(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(Ku(a))),
        u ||
          ((t = C({ src: t, async: !0 }, e)),
          (e = gl.get(a)) && kf(t, e),
          (u = l.createElement("script")),
          ze(u),
          je(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function jv(t, e) {
    Il.M(t, e);
    var l = wa;
    if (l && t) {
      var n = fa(l).hoistableScripts,
        a = Xa(t),
        u = n.get(a);
      u ||
        ((u = l.querySelector(Ku(a))),
        u ||
          ((t = C({ src: t, async: !0, type: "module" }, e)),
          (e = gl.get(a)) && kf(t, e),
          (u = l.createElement("script")),
          ze(u),
          je(u, "link", t),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(a, u));
    }
  }
  function am(t, e, l, n) {
    var a = (a = J.current) ? cc(a) : null;
    if (!a) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((e = Ga(l.href)),
            (l = fa(a).hoistableStyles),
            (n = l.get(e)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              l.set(e, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = Ga(l.href);
          var u = fa(a).hoistableStyles,
            s = u.get(t);
          if (
            (s ||
              ((a = a.ownerDocument || a),
              (s = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, s),
              (u = a.querySelector(Zu(t))) &&
                !u._p &&
                ((s.instance = u), (s.state.loading = 5)),
              gl.has(t) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                gl.set(t, l),
                u || Hv(a, t, l, s.state))),
            e && n === null)
          )
            throw Error(f(528, ""));
          return s;
        }
        if (e && n !== null) throw Error(f(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = Xa(l)),
              (l = fa(a).hoistableScripts),
              (n = l.get(e)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(e, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(f(444, t));
    }
  }
  function Ga(t) {
    return 'href="' + fl(t) + '"';
  }
  function Zu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function um(t) {
    return C({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Hv(t, e, l, n) {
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
        je(e, "link", l),
        ze(e),
        t.head.appendChild(e));
  }
  function Xa(t) {
    return '[src="' + fl(t) + '"]';
  }
  function Ku(t) {
    return "script[async]" + t;
  }
  function im(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + fl(l.href) + '"]');
          if (n) return ((e.instance = n), ze(n), n);
          var a = C({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (t.ownerDocument || t).createElement("style")),
            ze(n),
            je(n, "style", a),
            sc(n, l.precedence, t),
            (e.instance = n)
          );
        case "stylesheet":
          a = Ga(l.href);
          var u = t.querySelector(Zu(a));
          if (u) return ((e.state.loading |= 4), (e.instance = u), ze(u), u);
          ((n = um(l)),
            (a = gl.get(a)) && Kf(n, a),
            (u = (t.ownerDocument || t).createElement("link")),
            ze(u));
          var s = u;
          return (
            (s._p = new Promise(function (o, g) {
              ((s.onload = o), (s.onerror = g));
            })),
            je(u, "link", n),
            (e.state.loading |= 4),
            sc(u, l.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = Xa(l.src)),
            (a = t.querySelector(Ku(u)))
              ? ((e.instance = a), ze(a), a)
              : ((n = l),
                (a = gl.get(u)) && ((n = C({}, l)), kf(n, a)),
                (t = t.ownerDocument || t),
                (a = t.createElement("script")),
                ze(a),
                je(a, "link", n),
                t.head.appendChild(a),
                (e.instance = a))
          );
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((n = e.instance), (e.state.loading |= 4), sc(n, l.precedence, t));
    return e.instance;
  }
  function sc(t, e, l) {
    for (
      var n = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        a = n.length ? n[n.length - 1] : null,
        u = a,
        s = 0;
      s < n.length;
      s++
    ) {
      var o = n[s];
      if (o.dataset.precedence === e) u = o;
      else if (u !== a) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function Kf(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function kf(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var fc = null;
  function cm(t, e, l) {
    if (fc === null) {
      var n = new Map(),
        a = (fc = new Map());
      a.set(l, n);
    } else ((a = fc), (n = a.get(l)), n || ((n = new Map()), a.set(l, n)));
    if (n.has(t)) return n;
    for (
      n.set(t, null), l = l.getElementsByTagName(t), a = 0;
      a < l.length;
      a++
    ) {
      var u = l[a];
      if (
        !(
          u[su] ||
          u[Me] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var s = u.getAttribute(e) || "";
        s = t + s;
        var o = n.get(s);
        o ? o.push(u) : n.set(s, [u]);
      }
    }
    return n;
  }
  function sm(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function qv(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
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
        switch (e.rel) {
          case "stylesheet":
            return (
              (t = e.disabled),
              typeof e.precedence == "string" && t == null
            );
          default:
            return !0;
        }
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
  function fm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Bv(t, e, l, n) {
    if (
      l.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var a = Ga(n.href),
          u = e.querySelector(Zu(a));
        if (u) {
          ((e = u._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = rc.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = u),
            ze(u));
          return;
        }
        ((u = e.ownerDocument || e),
          (n = um(n)),
          (a = gl.get(a)) && Kf(n, a),
          (u = u.createElement("link")),
          ze(u));
        var s = u;
        ((s._p = new Promise(function (o, g) {
          ((s.onload = o), (s.onerror = g));
        })),
          je(u, "link", n),
          (l.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = rc.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var Jf = 0;
  function Lv(t, e) {
    return (
      t.stylesheets && t.count === 0 && dc(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var n = setTimeout(function () {
              if ((t.stylesheets && dc(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Jf === 0 && (Jf = 62500 * pv());
            var a = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && dc(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > Jf ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = l),
              function () {
                ((t.unsuspend = null), clearTimeout(n), clearTimeout(a));
              }
            );
          }
        : null
    );
  }
  function rc() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) dc(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var oc = null;
  function dc(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (oc = new Map()),
        e.forEach(Yv, t),
        (oc = null),
        rc.call(t)));
  }
  function Yv(t, e) {
    if (!(e.state.loading & 4)) {
      var l = oc.get(t);
      if (l) var n = l.get(null);
      else {
        ((l = new Map()), oc.set(t, l));
        for (
          var a = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < a.length;
          u++
        ) {
          var s = a[u];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") &&
            (l.set(s.dataset.precedence, s), (n = s));
        }
        n && l.set(null, n);
      }
      ((a = e.instance),
        (s = a.getAttribute("data-precedence")),
        (u = l.get(s) || n),
        u === n && l.set(null, a),
        l.set(s, a),
        this.count++,
        (n = rc.bind(this)),
        a.addEventListener("load", n),
        a.addEventListener("error", n),
        u
          ? u.parentNode.insertBefore(a, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(a, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var ku = {
    $$typeof: tt,
    Provider: null,
    Consumer: null,
    _currentValue: V,
    _currentValue2: V,
    _threadCount: 0,
  };
  function wv(t, e, l, n, a, u, s, o, g) {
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
      (this.expirationTimes = Ce(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Ce(0)),
      (this.hiddenUpdates = Ce(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = a),
      (this.onCaughtError = u),
      (this.onRecoverableError = s),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = g),
      (this.incompleteTransitions = new Map()));
  }
  function rm(t, e, l, n, a, u, s, o, g, x, U, B) {
    return (
      (t = new wv(t, e, l, s, g, x, U, B, o)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = tl(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = zs()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: n, isDehydrated: l, cache: e }),
      Ms(u),
      t
    );
  }
  function om(t) {
    return t ? ((t = ba), t) : ba;
  }
  function dm(t, e, l, n, a, u) {
    ((a = om(a)),
      n.context === null ? (n.context = a) : (n.pendingContext = a),
      (n = hn(e)),
      (n.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (n.callback = u),
      (l = mn(t, n, e)),
      l !== null && ($e(l, t, e), xu(l, t, e)));
  }
  function hm(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function $f(t, e) {
    (hm(t, e), (t = t.alternate) && hm(t, e));
  }
  function mm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Yn(t, 67108864);
      (e !== null && $e(e, t, 67108864), $f(t, 67108864));
    }
  }
  function ym(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ul();
      e = Qc(e);
      var l = Yn(t, e);
      (l !== null && $e(l, t, e), $f(t, e));
    }
  }
  var hc = !0;
  function Gv(t, e, l, n) {
    var a = N.T;
    N.T = null;
    var u = G.p;
    try {
      ((G.p = 2), Wf(t, e, l, n));
    } finally {
      ((G.p = u), (N.T = a));
    }
  }
  function Xv(t, e, l, n) {
    var a = N.T;
    N.T = null;
    var u = G.p;
    try {
      ((G.p = 8), Wf(t, e, l, n));
    } finally {
      ((G.p = u), (N.T = a));
    }
  }
  function Wf(t, e, l, n) {
    if (hc) {
      var a = Ff(n);
      if (a === null) (qf(t, e, n, mc, l), gm(t, n));
      else if (Vv(a, t, e, l, n)) n.stopPropagation();
      else if ((gm(t, n), e & 4 && -1 < Qv.indexOf(t))) {
        for (; a !== null;) {
          var u = sa(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var s = Nl(u.pendingLanes);
                  if (s !== 0) {
                    var o = u;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; s;) {
                      var g = 1 << (31 - Ye(s));
                      ((o.entanglements[1] |= g), (s &= ~g));
                    }
                    (Rl(u), ($t & 6) === 0 && ((Wi = Et() + 500), Gu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((o = Yn(u, 2)), o !== null && $e(o, u, 2), Ii(), $f(u, 2));
            }
          if (((u = Ff(n)), u === null && qf(t, e, n, mc, l), u === a)) break;
          a = u;
        }
        a !== null && n.stopPropagation();
      } else qf(t, e, n, null, l);
    }
  }
  function Ff(t) {
    return ((t = Ic(t)), If(t));
  }
  var mc = null;
  function If(t) {
    if (((mc = null), (t = ca(t)), t !== null)) {
      var e = h(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = y(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = T(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((mc = t), null);
  }
  function vm(t) {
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
        switch (Lt()) {
          case ie:
            return 2;
          case Yt:
            return 8;
          case re:
          case oe:
            return 32;
          case Sl:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Pf = !1,
    xn = null,
    zn = null,
    Nn = null,
    Ju = new Map(),
    $u = new Map(),
    On = [],
    Qv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function gm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        xn = null;
        break;
      case "dragenter":
      case "dragleave":
        zn = null;
        break;
      case "mouseover":
      case "mouseout":
        Nn = null;
        break;
      case "pointerover":
      case "pointerout":
        Ju.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        $u.delete(e.pointerId);
    }
  }
  function Wu(t, e, l, n, a, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: n,
          nativeEvent: u,
          targetContainers: [a],
        }),
        e !== null && ((e = sa(e)), e !== null && mm(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        a !== null && e.indexOf(a) === -1 && e.push(a),
        t);
  }
  function Vv(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return ((xn = Wu(xn, t, e, l, n, a)), !0);
      case "dragenter":
        return ((zn = Wu(zn, t, e, l, n, a)), !0);
      case "mouseover":
        return ((Nn = Wu(Nn, t, e, l, n, a)), !0);
      case "pointerover":
        var u = a.pointerId;
        return (Ju.set(u, Wu(Ju.get(u) || null, t, e, l, n, a)), !0);
      case "gotpointercapture":
        return (
          (u = a.pointerId),
          $u.set(u, Wu($u.get(u) || null, t, e, l, n, a)),
          !0
        );
    }
    return !1;
  }
  function pm(t) {
    var e = ca(t.target);
    if (e !== null) {
      var l = h(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = y(l)), e !== null)) {
            ((t.blockedOn = e),
              Dr(t.priority, function () {
                ym(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = T(l)), e !== null)) {
            ((t.blockedOn = e),
              Dr(t.priority, function () {
                ym(l);
              }));
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function yc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Ff(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(l.type, l);
        ((Fc = n), l.target.dispatchEvent(n), (Fc = null));
      } else return ((e = sa(l)), e !== null && mm(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function bm(t, e, l) {
    yc(t) && l.delete(e);
  }
  function Zv() {
    ((Pf = !1),
      xn !== null && yc(xn) && (xn = null),
      zn !== null && yc(zn) && (zn = null),
      Nn !== null && yc(Nn) && (Nn = null),
      Ju.forEach(bm),
      $u.forEach(bm));
  }
  function vc(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Pf ||
        ((Pf = !0),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, Zv)));
  }
  var gc = null;
  function Sm(t) {
    gc !== t &&
      ((gc = t),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        gc === t && (gc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            n = t[e + 1],
            a = t[e + 2];
          if (typeof n != "function") {
            if (If(n || l) === null) continue;
            break;
          }
          var u = sa(l);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Ws(u, { pending: !0, data: a, method: l.method, action: n }, n, a));
        }
      }));
  }
  function Qa(t) {
    function e(g) {
      return vc(g, t);
    }
    (xn !== null && vc(xn, t),
      zn !== null && vc(zn, t),
      Nn !== null && vc(Nn, t),
      Ju.forEach(e),
      $u.forEach(e));
    for (var l = 0; l < On.length; l++) {
      var n = On[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < On.length && ((l = On[0]), l.blockedOn === null);)
      (pm(l), l.blockedOn === null && On.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var a = l[n],
          u = l[n + 1],
          s = a[Qe] || null;
        if (typeof u == "function") s || Sm(l);
        else if (s) {
          var o = null;
          if (u && u.hasAttribute("formAction")) {
            if (((a = u), (s = u[Qe] || null))) o = s.formAction;
            else if (If(a) !== null) continue;
          } else o = s.action;
          (typeof o == "function" ? (l[n + 1] = o) : (l.splice(n, 3), (n -= 3)),
            Sm(l));
        }
      }
  }
  function _m() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (s) {
              return (a = s);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (a !== null && (a(), (a = null)), n || setTimeout(l, 20));
    }
    function l() {
      if (!n && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        a = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(l, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            a !== null && (a(), (a = null)));
        }
      );
    }
  }
  function tr(t) {
    this._internalRoot = t;
  }
  ((pc.prototype.render = tr.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(f(409));
      var l = e.current,
        n = ul();
      dm(l, n, t, e, null, null);
    }),
    (pc.prototype.unmount = tr.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (dm(t.current, 2, null, t, null, null), Ii(), (e[ia] = null));
        }
      }));
  function pc(t) {
    this._internalRoot = t;
  }
  pc.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Mr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < On.length && e !== 0 && e < On[l].priority; l++);
      (On.splice(l, 0, t), l === 0 && pm(t));
    }
  };
  var Tm = c.version;
  if (Tm !== "19.2.4") throw Error(f(527, Tm, "19.2.4"));
  G.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(f(188))
        : ((t = Object.keys(t).join(",")), Error(f(268, t)));
    return (
      (t = m(e)),
      (t = t !== null ? E(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Kv = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: N,
    reconcilerVersion: "19.2.4",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var bc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!bc.isDisabled && bc.supportsFiber)
      try {
        ((Ie = bc.inject(Kv)), (Te = bc));
      } catch {}
  }
  return (
    (Iu.createRoot = function (t, e) {
      if (!d(t)) throw Error(f(299));
      var l = !1,
        n = "",
        a = Cd,
        u = Md,
        s = Dd;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (s = e.onRecoverableError)),
        (e = rm(t, 1, !1, null, null, l, n, null, a, u, s, _m)),
        (t[ia] = e.current),
        Hf(t),
        new tr(e)
      );
    }),
    (Iu.hydrateRoot = function (t, e, l) {
      if (!d(t)) throw Error(f(299));
      var n = !1,
        a = "",
        u = Cd,
        s = Md,
        o = Dd,
        g = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (s = l.onCaughtError),
          l.onRecoverableError !== void 0 && (o = l.onRecoverableError),
          l.formState !== void 0 && (g = l.formState)),
        (e = rm(t, 1, !0, e, l ?? null, n, a, g, u, s, o, _m)),
        (e.context = om(null)),
        (l = e.current),
        (n = ul()),
        (n = Qc(n)),
        (a = hn(n)),
        (a.callback = null),
        mn(l, a, n),
        (l = n),
        (e.current.lanes = l),
        jl(e, l),
        Rl(e),
        (t[ia] = e.current),
        Hf(t),
        new pc(e)
      );
    }),
    (Iu.version = "19.2.4"),
    Iu
  );
}
var Rm;
function eg() {
  if (Rm) return nr.exports;
  Rm = 1;
  function i() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (c) {
        console.error(c);
      }
  }
  return (i(), (nr.exports = tg()), nr.exports);
}
var lg = eg();
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Un = typeof window < "u",
  Cc = Un ? window : null,
  ea = Un ? document : null,
  de = { OBJECT: 0, ATTRIBUTE: 1, CSS: 2, TRANSFORM: 3, CSS_VAR: 4 },
  Bt = { NUMBER: 0, UNIT: 1, COLOR: 2, COMPLEX: 3 },
  bl = { NONE: 0, AUTO: 1, FORCE: 2 },
  Ge = { replace: 0, none: 1, blend: 2 },
  Um = Symbol(),
  tu = Symbol(),
  u0 = Symbol(),
  Yc = Symbol(),
  ng = Symbol(),
  le = 1e-11,
  vr = 1e12,
  eu = 1e3,
  gr = 240,
  la = "",
  ag = "var(",
  Sc = [],
  i0 = (() => {
    const i = new Map();
    return (
      i.set("x", "translateX"),
      i.set("y", "translateY"),
      i.set("z", "translateZ"),
      i
    );
  })(),
  Hc = [
    "perspective",
    "translateX",
    "translateY",
    "translateZ",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "scale",
    "scaleX",
    "scaleY",
    "scaleZ",
    "skew",
    "skewX",
    "skewY",
  ],
  ug = Hc.reduce((i, c) => ({ ...i, [c]: c + "(" }), {}),
  cl = () => {},
  ig = (i) => i,
  cg = /\)\s*[-.\d]/,
  sg = /(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,
  fg = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i,
  rg = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,
  og =
    /hsl\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*\)/i,
  dg =
    /hsla\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,
  jm = /[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,
  c0 = /^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,
  hg = /([a-z])([A-Z])/g,
  mg = /(\*=|\+=|-=)/,
  yg = /var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/;
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const qc = {
    id: null,
    keyframes: null,
    playbackEase: null,
    playbackRate: 1,
    frameRate: gr,
    loop: 0,
    reversed: !1,
    alternate: !1,
    autoplay: !0,
    persist: !1,
    duration: eu,
    delay: 0,
    loopDelay: 0,
    ease: "out(2)",
    composition: Ge.replace,
    modifier: ig,
    onBegin: cl,
    onBeforeUpdate: cl,
    onUpdate: cl,
    onLoop: cl,
    onPause: cl,
    onComplete: cl,
    onRender: cl,
  },
  Al = { current: null, root: ea },
  ge = { defaults: qc, precision: 4, timeScale: 1, tickThreshold: 200 },
  s0 = { version: "4.5.0", engine: null };
Un && (Cc.AnimeJS || (Cc.AnimeJS = []), Cc.AnimeJS.push(s0));
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const f0 = (i) => i.replace(hg, "$1-$2").toLowerCase(),
  en = (i, c) => i.indexOf(c) === 0,
  lu = Date.now,
  ln = Array.isArray,
  cr = (i) => i && i.constructor === Object,
  tn = (i) => typeof i == "number" && !isNaN(i),
  na = (i) => typeof i == "string",
  We = (i) => typeof i == "function",
  Xt = (i) => typeof i > "u",
  Ia = (i) => Xt(i) || i === null,
  r0 = (i) => Un && i instanceof SVGElement,
  o0 = (i) => sg.test(i),
  d0 = (i) => en(i, "rgb"),
  h0 = (i) => en(i, "hsl"),
  vg = (i) =>
    o0(i) || ((d0(i) || h0(i)) && (i[i.length - 1] === ")" || !cg.test(i))),
  Mc = (i) => !ge.defaults.hasOwnProperty(i),
  gg = ["opacity", "rotate", "overflow", "color"],
  pg = (i, c) => {
    if (gg.includes(c)) return !1;
    if (i.getAttribute(c) || c in i) {
      if (c === "scale") {
        const r = i.parentNode;
        return r && r.tagName === "filter";
      }
      return !0;
    }
  },
  sr = (i) => (na(i) ? parseFloat(i) : i),
  Ja = Math.pow,
  pr = Math.sqrt,
  bg = Math.sin,
  Sg = Math.cos,
  _c = Math.abs,
  ei = Math.floor,
  _g = Math.asin,
  Er = Math.PI,
  Hm = Math.round,
  zl = (i, c, r) => (i < c ? c : i > r ? r : i),
  ue = (i, c) => {
    if (c < 0) return i;
    if (!c) return Hm(i);
    const r = 10 ** c;
    return Hm(i * r) / r;
  },
  Dc = (i, c, r) => (r === 1 ? c : r === 0 ? i : i + (c - i) * r),
  Ar = (i) => (i === 1 / 0 ? vr : i === -1 / 0 ? -vr : i),
  ni = (i) => (i <= le ? le : Ar(ue(i, 11))),
  Le = (i) => (ln(i) ? [...i] : i),
  m0 = (i, c) => {
    const r = { ...i };
    for (let f in c) {
      const d = i[f];
      r[f] = Xt(d) ? c[f] : d;
    }
    return r;
  },
  Ae = (i, c, r, f = "_prev", d = "_next") => {
    let h = i._head,
      y = d;
    for (r && ((h = i._tail), (y = f)); h;) {
      const T = h[y];
      (c(h), (h = T));
    }
  },
  li = (i, c, r = "_prev", f = "_next") => {
    const d = c[r],
      h = c[f];
    (d ? (d[f] = h) : (i._head = h),
      h ? (h[r] = d) : (i._tail = d),
      (c[r] = null),
      (c[f] = null));
  },
  Fa = (i, c, r, f = "_prev", d = "_next") => {
    let h = i._tail;
    for (; h && r && r(h, c);) h = h[f];
    const y = h ? h[d] : i._head;
    (h ? (h[d] = c) : (i._head = c),
      y ? (y[f] = c) : (i._tail = c),
      (c[f] = h),
      (c[d] = y));
  };
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Tg = (i, c, r) => {
    const f = i.style.transform;
    if (f) {
      const d = i[Yc];
      let h = 0;
      const y = f.length;
      let T;
      for (; h < y;) {
        for (; h < y && f.charCodeAt(h) === 32;) h++;
        if (h >= y) break;
        const m = h;
        for (; h < y && f.charCodeAt(h) !== 40;) h++;
        if (h >= y) break;
        const E = f.substring(m, h);
        let C = 1;
        const q = h + 1;
        let Q = -1,
          k = -1;
        for (h++; h < y && C > 0;) {
          const bt = f.charCodeAt(h);
          (bt === 40
            ? C++
            : bt === 41
              ? C--
              : bt === 44 &&
                C === 1 &&
                (Q === -1 ? (Q = h) : k === -1 && (k = h)),
            h++);
        }
        const $ = h - 1;
        E === "translate" || E === "translate3d"
          ? (Q === -1
              ? (d.translateX = f.substring(q, $).trim())
              : ((d.translateX = f.substring(q, Q).trim()),
                k === -1
                  ? (d.translateY = f.substring(Q + 1, $).trim())
                  : ((d.translateY = f.substring(Q + 1, k).trim()),
                    (d.translateZ = f.substring(k + 1, $).trim()))),
            (T = f.substring(q, $)))
          : E === "scale" || E === "scale3d"
            ? Q === -1
              ? (d.scale = f.substring(q, $).trim())
              : ((d.scaleX = f.substring(q, Q).trim()),
                k === -1
                  ? (d.scaleY = f.substring(Q + 1, $).trim())
                  : ((d.scaleY = f.substring(Q + 1, k).trim()),
                    (d.scaleZ = f.substring(k + 1, $).trim())))
            : (d[E] = f.substring(q, $));
      }
      if (c === "translate3d" && T) return (r && (r[c] = T), T);
      const S = d[c];
      if (!Xt(S)) return (r && (r[c] = S), S);
    }
    return c === "translate3d"
      ? "0px, 0px, 0px"
      : c === "rotate3d"
        ? "0, 0, 0, 0deg"
        : en(c, "scale")
          ? "1"
          : en(c, "rotate") || en(c, "skew")
            ? "0deg"
            : "0px";
  },
  y0 = (i) => {
    let c = la;
    for (let r = 0, f = Hc.length; r < f; r++) {
      const d = Hc[r],
        h = i[d];
      if (h !== void 0) {
        if (d === "translateX") {
          const y = i.translateY;
          if (y !== void 0) {
            const T = i.translateZ;
            T !== void 0
              ? ((c += `translate3d(${h},${y},${T}) `), (r += 2))
              : ((c += `translate(${h},${y}) `), (r += 1));
            continue;
          }
        }
        if (d === "scaleX" && i.scale === void 0) {
          const y = i.scaleY;
          if (y !== void 0) {
            const T = i.scaleZ;
            T !== void 0
              ? ((c += `scale3d(${h},${y},${T}) `), (r += 2))
              : ((c += `scale(${h},${y}) `), (r += 1));
            continue;
          }
        }
        c += `${ug[d]}${h}) `;
      }
      d === "rotateZ" &&
        i.rotate3d !== void 0 &&
        (c += `rotate3d(${i.rotate3d}) `);
    }
    return (
      i.matrix !== void 0 && (c += `matrix(${i.matrix}) `),
      i.matrix3d !== void 0 && (c += `matrix3d(${i.matrix3d}) `),
      c
    );
  };
/**
 * Anime.js - adapters - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const fr = [];
function v0(i, c) {
  if (!i) return null;
  const r = fr.length;
  t: for (let f = 0; f < r; f++) {
    const d = fr[f];
    if (d.detect && !d.detect(i)) continue;
    const h = d.targetAdapters;
    for (let y = 0, T = h.length; y < T; y++) {
      const S = h[y];
      if (S.detect(i)) {
        const m = S.props[c];
        if (m && (!m.gate || m.gate(i))) return m;
        break t;
      }
    }
  }
  for (let f = 0; f < r; f++) {
    const d = fr[f];
    if (d.detect && !d.detect(i)) continue;
    const h = d.propertyResolvers;
    for (let y = 0, T = h.length; y < T; y++) {
      const S = h[y](i, c);
      if (S) return S;
    }
  }
  return null;
}
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Eg = (i) => {
    const c = fg.exec(i) || rg.exec(i),
      r = Xt(c[4]) ? 1 : +c[4];
    return [+c[1], +c[2], +c[3], r];
  },
  Ag = (i) => {
    const c = i.length,
      r = c === 4 || c === 5;
    return [
      +("0x" + i[1] + i[r ? 1 : 2]),
      +("0x" + i[r ? 2 : 3] + i[r ? 2 : 4]),
      +("0x" + i[r ? 3 : 5] + i[r ? 3 : 6]),
      c === 5 || c === 9
        ? +(+("0x" + i[r ? 4 : 7] + i[r ? 4 : 8]) / 255).toFixed(3)
        : 1,
    ];
  },
  rr = (i, c, r) => (
    r < 0 && (r += 1),
    r > 1 && (r -= 1),
    r < 1 / 6
      ? i + (c - i) * 6 * r
      : r < 1 / 2
        ? c
        : r < 2 / 3
          ? i + (c - i) * (2 / 3 - r) * 6
          : i
  ),
  xg = (i) => {
    const c = og.exec(i) || dg.exec(i),
      r = +c[1] / 360,
      f = +c[2] / 100,
      d = +c[3] / 100,
      h = Xt(c[4]) ? 1 : +c[4];
    let y, T, S;
    if (f === 0) y = T = S = d;
    else {
      const m = d < 0.5 ? d * (1 + f) : d + f - d * f,
        E = 2 * d - m;
      ((y = ue(rr(E, m, r + 1 / 3) * 255, 0)),
        (T = ue(rr(E, m, r) * 255, 0)),
        (S = ue(rr(E, m, r - 1 / 3) * 255, 0)));
    }
    return [y, T, S, h];
  },
  zg = (i) => (d0(i) ? Eg(i) : o0(i) ? Ag(i) : h0(i) ? xg(i) : [0, 0, 0, 1]);
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const qe = (i, c) => (Xt(i) ? c : i),
  qm = (i, c) => {
    const r = i.match(yg),
      f = c[tu] ? c : document.documentElement;
    let d = getComputedStyle(f)?.getPropertyValue(r[1]);
    return ((!d || d.trim() === la) && r[2] && (d = r[2].trim()), d || 0);
  },
  Pl = (i, c, r, f, d, h) => {
    if (We(i)) {
      if (!d) {
        const T = i(c, r, f, h);
        return isNaN(+T) ? T || 0 : +T;
      }
      const y = () => {
        const T = i(c, r, f, h);
        return isNaN(+T) ? T || 0 : +T;
      };
      return ((d.func = y), y());
    }
    if (na(i) && en(i, ag)) {
      if (!d) return qm(i, c);
      const y = () => qm(i, c);
      return ((d.func = y), y());
    }
    return i;
  },
  g0 = (i, c) =>
    i[tu]
      ? i[u0] && pg(i, c)
        ? de.ATTRIBUTE
        : Hc.includes(c) || i0.get(c)
          ? de.TRANSFORM
          : en(c, "--")
            ? de.CSS_VAR
            : c in i.style
              ? de.CSS
              : c in i
                ? de.OBJECT
                : de.ATTRIBUTE
      : de.OBJECT,
  Bm = (i, c, r) => {
    const f = i.style[c];
    f && r && (r[c] = f);
    const d = f || getComputedStyle(i[ng] || i).getPropertyValue(c);
    return d === "auto" ? "0" : d;
  },
  $a = (i, c, r, f) => {
    const d = Xt(r) ? g0(i, c) : r,
      h = v0(i, c);
    if (h) {
      const y = h.get(i);
      return (y && f && (f[c] = y), y ?? 0);
    }
    if (d === de.OBJECT) {
      const y = i[c];
      return (y && f && (f[c] = y), y || 0);
    }
    if (d === de.ATTRIBUTE) {
      const y = i.getAttribute(c);
      return (y && f && (f[c] = y), y);
    }
    return d === de.TRANSFORM
      ? Tg(i, c, f)
      : d === de.CSS_VAR
        ? Bm(i, c, f).trimStart()
        : Bm(i, c, f);
  },
  Rc = (i, c, r) => (r === "-" ? i - c : r === "+" ? i + c : i * c),
  xr = () => ({ t: Bt.NUMBER, n: 0, u: null, o: null, d: null, s: null }),
  pl = (i, c) => {
    if (
      ((c.t = Bt.NUMBER),
      (c.n = 0),
      (c.u = null),
      (c.o = null),
      (c.d = null),
      (c.s = null),
      !i)
    )
      return c;
    const r = +i;
    if (!isNaN(r)) return ((c.n = r), c);
    let f = i;
    f[1] === "=" && ((c.o = f[0]), (f = f.slice(2)));
    const d = f.includes(" ") ? !1 : c0.exec(f);
    if (d) return ((c.t = Bt.UNIT), (c.n = +d[1]), (c.u = d[2]), c);
    if (c.o) return ((c.n = +f), c);
    if (vg(f)) return ((c.t = Bt.COLOR), (c.d = zg(f)), c);
    {
      const h = f.match(jm);
      return (
        (c.t = Bt.COMPLEX),
        (c.d = h ? h.map(Number) : []),
        (c.s = f.split(jm) || []),
        c
      );
    }
  },
  Lm = (i, c) => (
    (c.t = i._valueType),
    (c.n = i._toNumber),
    (c.u = i._unit),
    (c.o = null),
    (c.d = Le(i._toNumbers)),
    (c.s = Le(i._strings)),
    c
  ),
  xl = xr(),
  p0 = (i, c, r) => {
    const f = i._modifier,
      d = i._fromNumbers,
      h = i._toNumbers,
      y = i._strings;
    let T = y[0];
    for (let S = 0, m = h.length; S < m; S++) {
      const E = f(ue(Dc(d[S], h[S], c), r)),
        C = y[S + 1];
      ((T += `${C ? E + C : E}`), (i._numbers[S] = E));
    }
    return T;
  };
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Uc = (i, c, r, f, d) => {
    const h = i.parent,
      y = i.duration,
      T = i.completed,
      S = i.iterationDuration,
      m = i.iterationCount,
      E = i._currentIteration,
      C = i._loopDelay,
      q = i._reversed,
      Q = i._alternate,
      k = i._hasChildren,
      $ = i._delay,
      bt = i._currentTime,
      I = $ + S,
      ct = c - $,
      tt = zl(bt, -$, y),
      lt = zl(ct, -$, y),
      Y = ct - bt,
      X = lt > 0,
      W = lt >= y,
      gt = y <= le,
      xt = d === bl.FORCE;
    let Kt = 0,
      kt = ct,
      yt = 0;
    if (m > 1) {
      const G = S + (W ? 0 : C),
        V = ~~(lt / G);
      ((i._currentIteration = zl(V, 0, m)),
        W && i._currentIteration--,
        (Kt = i._currentIteration % 2),
        (kt = lt - V * G || 0));
    }
    const Tt = q ^ (Q && Kt),
      ot = i._ease;
    let St = W ? (Tt ? 0 : y) : Tt ? S - kt : kt;
    ot && (St = S * ot(St / S) || 0);
    const N = (h ? h.backwards : ct < bt) ? !Tt : !!Tt;
    if (
      ((i._currentTime = ct),
      (i._iterationTime = St),
      (i.backwards = N),
      X && !i.began
        ? ((i.began = !0), !r && !(h && (N || !h.began)) && i.onBegin(i))
        : ct <= 0 && (i.began = !1),
      !r && !k && X && i._currentIteration !== E && i.onLoop(i),
      xt ||
        (d === bl.AUTO &&
          ((c >= (h && $ > 0 ? 0 : $) && c <= I) ||
            (c <= $ && tt > $) ||
            (c >= I && tt !== y))) ||
        (St >= I && tt !== y) ||
        (St <= $ && tt > 0 && !W) ||
        (c <= tt && tt === y && T) ||
        (W && !T && gt))
    ) {
      if ((X && (i.computeDeltaTime(tt), r || i.onBeforeUpdate(i)), !k)) {
        const G = xt || (N ? Y * -1 : Y) >= ge.tickThreshold,
          V = ue(i._offset + (h ? h._offset : 0) + $ + St, 12);
        let w = i._head,
          at,
          v,
          M,
          Z,
          K = 0;
        for (; w;) {
          const nt = w._composition,
            J = w._currentTime,
            et = w._changeDuration,
            Ct = w._absoluteStartTime + w._changeDuration,
            dt = w._nextRep,
            Jt = w._prevRep,
            It = nt !== Ge.none,
            z = Jt ? Jt._absoluteStartTime + Jt._changeDuration : 0,
            L = Jt && Jt.parent !== w.parent,
            ut =
              !dt || dt._isOverridden
                ? Ct
                : dt.parent === w.parent
                  ? Ct + dt._delay
                  : dt._absoluteStartTime < dt._absoluteUpdateStartTime
                    ? dt._absoluteStartTime
                    : dt._absoluteUpdateStartTime;
          if (
            (G ||
              ((J !== et ||
                V <= ut ||
                (Jt && !L && (!dt || dt.parent !== w.parent))) &&
                (J !== 0 ||
                  V >= w._absoluteStartTime ||
                  (L && !w._hasFromValue && !Jt._isOverridden && V >= z) ||
                  (dt &&
                    !dt._isOverridden &&
                    dt.parent === w.parent &&
                    dt._currentTime !== 0 &&
                    St < dt._startTime)))) &&
            (!Jt || L || St >= w._startTime) &&
            (!It ||
              (!w._isOverridden &&
                (!w._isOverlapped || V <= Ct) &&
                (!dt || dt._isOverridden || V <= ut) &&
                (!Jt ||
                  Jt._isOverridden ||
                  (L
                    ? V >= w._absoluteStartTime || (!w._hasFromValue && V >= z)
                    : V >= z + w._delay))))
          ) {
            const _t = (w._currentTime = zl(St - w._startTime, 0, et)),
              mt = w._ease(_t / w._updateDuration),
              H = w._modifier,
              F = w._valueType,
              ht = w._tweenType,
              st = ht === de.OBJECT,
              ft = F === Bt.NUMBER,
              Qt = (ft && st) || mt === 0 || mt === 1 ? -1 : ge.precision;
            let zt, Et;
            if (ft) zt = Et = H(ue(Dc(w._fromNumber, w._toNumber, mt), Qt));
            else if (F === Bt.UNIT)
              ((Et = H(ue(Dc(w._fromNumber, w._toNumber, mt), Qt))),
                (zt = `${Et}${w._unit}`));
            else if (F === Bt.COLOR) {
              const Lt = w._numbers,
                ie = w._fromNumbers,
                Yt = w._toNumbers,
                re = 1 - mt,
                oe = ie[0],
                Sl = ie[1],
                Fe = ie[2],
                nn = Yt[0],
                Ie = Yt[1],
                Te = Yt[2];
              ((Lt[0] = H(Math.sqrt(oe * oe * re + nn * nn * mt))),
                (Lt[1] = H(Math.sqrt(Sl * Sl * re + Ie * Ie * mt))),
                (Lt[2] = H(Math.sqrt(Fe * Fe * re + Te * Te * mt))),
                (Lt[3] = H(Dc(ie[3], Yt[3], mt))),
                (!w._setter || f) &&
                  (zt = `rgba(${ue(Lt[0], 0)},${ue(Lt[1], 0)},${ue(Lt[2], 0)},${Lt[3]})`));
            } else F === Bt.COMPLEX && (zt = p0(w, mt, Qt));
            if ((It && (w._number = Et), !f && nt !== Ge.blend)) {
              const Lt = w.property;
              ((at = w.target),
                w._setter
                  ? w._setter(at, Et, w)
                  : st
                    ? (at[Lt] = zt)
                    : ht === de.ATTRIBUTE
                      ? at.setAttribute(Lt, zt)
                      : ((v = at.style),
                        ht === de.TRANSFORM
                          ? (at !== M && ((M = at), (Z = at[Yc])),
                            (Z[Lt] = zt),
                            (K = 1))
                          : ht === de.CSS
                            ? (v[Lt] = zt)
                            : ht === de.CSS_VAR && v.setProperty(Lt, zt)),
                X && (yt = 1));
            } else w._value = zt;
          } else J && Jt && !L && St < w._startTime && (w._currentTime = 0);
          (K && w._renderTransforms && ((v.transform = y0(Z)), (K = 0)),
            (w = w._next));
        }
        !r && yt && i.onRender(i);
      }
      !r && X && i.onUpdate(i);
    }
    return (
      h && gt
        ? !r &&
          ((h.began && !N && ct > 0 && !T) || (N && ct <= le && T)) &&
          (i.onComplete(i), (i.completed = !N))
        : X && W
          ? m === 1 / 0
            ? (i._startTime += i.duration)
            : i._currentIteration >= m - 1 &&
              ((i.paused = !0),
              !T &&
                !k &&
                ((i.completed = !0),
                !r &&
                  !(h && (N || !h.began)) &&
                  (i.onComplete(i), i._resolve(i))))
          : (i.completed = !1),
      yt
    );
  },
  Wa = (i, c, r, f, d) => {
    const h = i._currentIteration;
    if ((Uc(i, c, r, f, d), i._hasChildren)) {
      const y = i,
        T = y.backwards,
        S = f ? c : y._iterationTime,
        m = lu();
      let E = 0,
        C = !0;
      if (!f && y._currentIteration !== h) {
        const q = y.iterationDuration;
        (Ae(y, (Q) => {
          if (!T)
            (!Q.completed &&
              !Q.backwards &&
              Q._currentTime < Q.iterationDuration &&
              Uc(Q, q, r, 1, bl.FORCE),
              (Q.began = !1),
              (Q.completed = !1));
          else {
            const k = Q.duration,
              $ = Q._offset + Q._delay,
              bt = $ + k;
            !r && k <= le && (!$ || bt === q) && Q.onComplete(Q);
          }
        }),
          r || y.onLoop(y));
      }
      (Ae(
        y,
        (q) => {
          const Q = ue((S - q._offset) * q._speed, 12);
          if (T && Q > q._delay + q.duration) return;
          const k = q._fps < y._fps ? q.requestTick(m) : d;
          ((E += Uc(q, Q, r, f, k)), !q.completed && C && (C = !1));
        },
        T,
      ),
        !r && E && y.onRender(y),
        (C || T) &&
          y._currentTime >= y.duration &&
          ((y.paused = !0),
          y.completed ||
            ((y.completed = !0), r || (y.onComplete(y), y._resolve(y)))));
    }
  };
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Ym = {},
  Ng = (i, c, r) => {
    if (r === de.TRANSFORM) {
      const f = i0.get(i);
      return f || i;
    } else if (r === de.CSS || (r === de.ATTRIBUTE && r0(c) && i in c.style)) {
      const f = Ym[i];
      if (f) return f;
      {
        const d = i && f0(i);
        return ((Ym[i] = d), d);
      }
    } else return i;
  },
  b0 = (i, c = !1) => {
    if (i._hasChildren) Ae(i, (r) => b0(r, c), !0);
    else {
      const r = i;
      (r.pause(),
        Ae(r, (f) => {
          const d = f.property,
            h = f.target,
            y = f._tweenType,
            T = f._inlineValue,
            S = Ia(T) || T === la;
          if (f._setter) {
            if (!c && !S) {
              if ((pl(T, xl), xl.d)) {
                const m = xl.d,
                  E = f._numbers;
                for (let C = 0, q = m.length; C < q; C++) E[C] = m[C];
              } else f._number = xl.n;
              f._setter(f.target, f._number, f);
            }
          } else if (y === de.OBJECT) !c && !S && (h[d] = T);
          else if (h[tu])
            if (y === de.ATTRIBUTE)
              c || (S ? h.removeAttribute(d) : h.setAttribute(d, T));
            else {
              const m = h.style;
              if (y === de.TRANSFORM) {
                const E = h[Yc];
                (S ? delete E[d] : (E[d] = T),
                  f._renderTransforms &&
                    (Object.keys(E).length
                      ? (m.transform = y0(E))
                      : m.removeProperty("transform")));
              } else S ? m.removeProperty(f0(d)) : (m[d] = T);
            }
          h[tu] &&
            r._tail === f &&
            r.targets.forEach((m) => {
              m.getAttribute &&
                m.getAttribute("style") === la &&
                m.removeAttribute("style");
            });
        }));
    }
    return i;
  };
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ class S0 {
  constructor(c = 0) {
    ((this.deltaTime = 0),
      (this._currentTime = c),
      (this._lastTickTime = c),
      (this._startTime = c),
      (this._lastTime = c),
      (this._frameDuration = eu / gr),
      (this._fps = gr),
      (this._speed = 1),
      (this._hasChildren = !1),
      (this._head = null),
      (this._tail = null));
  }
  get fps() {
    return this._fps;
  }
  set fps(c) {
    const r = +c,
      f = r < le ? le : r,
      d = eu / f;
    (f > qc.frameRate && (qc.frameRate = f),
      (this._fps = f),
      (this._frameDuration = d));
  }
  get speed() {
    return this._speed;
  }
  set speed(c) {
    const r = +c;
    this._speed = r < le ? le : r;
  }
  requestTick(c) {
    const r = this._frameDuration,
      f = c - this._lastTickTime,
      d = r * 0.25,
      h = d < 4 ? d : 4;
    return f + h < r
      ? bl.NONE
      : ((this._lastTickTime = f >= r ? c - (f % r) : c), bl.AUTO);
  }
  computeDeltaTime(c) {
    const r = c - this._lastTime;
    return ((this.deltaTime = r), (this._lastTime = c), r);
  }
}
/**
 * Anime.js - animation - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Pa = { animation: null, update: cl },
  Og = (i) => {
    let c = Pa.animation;
    return (
      c ||
        ((c = {
          duration: le,
          computeDeltaTime: cl,
          _offset: 0,
          _delay: 0,
          _head: null,
          _tail: null,
        }),
        (Pa.animation = c),
        (Pa.update = () => {
          (i.forEach((r) => {
            for (let f in r) {
              const d = r[f],
                h = d._head;
              if (h) {
                const y = h._valueType,
                  T =
                    y === Bt.COMPLEX || y === Bt.COLOR
                      ? Le(h._fromNumbers)
                      : null;
                let S = h._fromNumber,
                  m = d._tail;
                for (; m && m !== h;) {
                  if (T)
                    for (let E = 0, C = m._numbers.length; E < C; E++)
                      T[E] += m._numbers[E];
                  else S += m._number;
                  m = m._prevAdd;
                }
                ((h._toNumber = S), (h._toNumbers = T));
              }
            }
          }),
            Uc(c, 1, 1, 0, bl.FORCE));
        })),
      c
    );
  };
/**
 * Anime.js - engine - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const _0 = Un ? requestAnimationFrame : setImmediate,
  Cg = Un ? cancelAnimationFrame : clearImmediate;
class Mg extends S0 {
  constructor(c) {
    (super(c),
      (this.useDefaultMainLoop = !0),
      (this.pauseOnDocumentHidden = !0),
      (this.defaults = qc),
      (this.paused = !0),
      (this.reqId = 0));
  }
  update() {
    const c = (this._currentTime = lu());
    if (this.requestTick(c)) {
      this.computeDeltaTime(c);
      const r = this._speed,
        f = this._fps;
      let d = this._head;
      for (; d;) {
        const h = d._next;
        (d.paused
          ? (li(this, d),
            (this._hasChildren = !!this._tail),
            (d._running = !1),
            d.completed && !d._cancelled && d.cancel())
          : Wa(
              d,
              (c - d._startTime) * d._speed * r,
              0,
              0,
              d._fps < f ? d.requestTick(c) : bl.AUTO,
            ),
          (d = h));
      }
      Pa.update();
    }
  }
  wake() {
    return (
      this.useDefaultMainLoop &&
        !this.reqId &&
        (this.requestTick(lu()), (this.reqId = _0(T0))),
      this
    );
  }
  pause() {
    if (this.reqId) return ((this.paused = !0), Dg());
  }
  resume() {
    if (this.paused)
      return ((this.paused = !1), Ae(this, (c) => c.resetTime()), this.wake());
  }
  get speed() {
    return this._speed * (ge.timeScale === 1 ? 1 : eu);
  }
  set speed(c) {
    const r = c * ge.timeScale;
    this._speed !== r &&
      ((this._speed = r), Ae(this, (f) => (f.speed = f._speed)));
  }
  get timeUnit() {
    return ge.timeScale === 1 ? "ms" : "s";
  }
  set timeUnit(c) {
    const f = c === "s",
      d = f ? 0.001 : 1;
    if (ge.timeScale !== d) {
      ((ge.timeScale = d), (ge.tickThreshold = 200 * d));
      const h = f ? 0.001 : eu;
      ((this.defaults.duration *= h), (this._speed *= h));
    }
  }
  get precision() {
    return ge.precision;
  }
  set precision(c) {
    ge.precision = c;
  }
}
const He = (() => {
    const i = new Mg(lu());
    return (
      Un &&
        ((s0.engine = i),
        ea.addEventListener("visibilitychange", () => {
          i.pauseOnDocumentHidden && (ea.hidden ? i.pause() : i.resume());
        })),
      i
    );
  })(),
  T0 = () => {
    He._head ? ((He.reqId = _0(T0)), He.update()) : (He.reqId = 0);
  },
  Dg = () => (Cg(He.reqId), (He.reqId = 0), He);
/**
 * Anime.js - animation - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Bc = { _rep: new WeakMap(), _add: new Map() },
  zr = (i, c, r = "_rep") => {
    const f = Bc[r];
    let d = f.get(i);
    return (
      d || ((d = {}), f.set(i, d)),
      d[c] ? d[c] : (d[c] = { _head: null, _tail: null })
    );
  },
  Rg = (i, c) => i._isOverridden || i._absoluteStartTime > c._absoluteStartTime,
  jc = (i) => {
    ((i._isOverlapped = 1),
      (i._isOverridden = 1),
      (i._changeDuration = le),
      (i._currentTime = le));
  },
  E0 = (i, c) => {
    const r = i._composition;
    if (r === Ge.replace) {
      const f = i._absoluteStartTime;
      Fa(c, i, Rg, "_prevRep", "_nextRep");
      const d = i._prevRep;
      if (d) {
        const h = d.parent,
          y = d._absoluteEndTime;
        if (
          i.parent.id !== h.id &&
          h.iterationCount > 1 &&
          y + (h.duration - h.iterationDuration) > f
        ) {
          jc(d);
          let m = d._prevRep;
          for (; m && m.parent.id === h.id;) (jc(m), (m = m._prevRep));
        }
        const T = i._absoluteUpdateStartTime;
        if (y > T) {
          const m = d._startTime,
            E = y - (m + d._updateDuration),
            C = ue(T - E - m, 12);
          ((d._changeDuration = C),
            (d._currentTime = C),
            (d._isOverlapped = 1),
            C < le && jc(d));
        }
        const S = i.parent.parent;
        if (!S || S !== h.parent) {
          let m = !0;
          if (
            (Ae(h, (E) => {
              E._isOverlapped || (m = !1);
            }),
            m)
          ) {
            const E = h.parent;
            if (E) {
              let C = !0;
              (Ae(E, (q) => {
                q !== h &&
                  Ae(q, (Q) => {
                    Q._isOverlapped || (C = !1);
                  });
              }),
                C && E.cancel());
            } else h.cancel();
          }
        }
      }
    } else if (r === Ge.blend) {
      const f = zr(i.target, i.property, "_add"),
        d = Og(Bc._add);
      let h = f._head;
      h ||
        ((h = { ...i }),
        (h._composition = Ge.replace),
        (h._updateDuration = le),
        (h._startTime = 0),
        (h._numbers = Le(i._fromNumbers)),
        (h._number = 0),
        (h._next = null),
        (h._prev = null),
        Fa(f, h),
        Fa(d, h));
      const y = i._toNumber;
      if (
        ((i._fromNumber = h._fromNumber - y),
        (i._toNumber = 0),
        (i._numbers = Le(i._fromNumbers)),
        (i._number = 0),
        (h._fromNumber = y),
        i._toNumbers.length)
      ) {
        const T = Le(i._toNumbers);
        (T.forEach((S, m) => {
          ((i._fromNumbers[m] = h._fromNumbers[m] - S), (i._toNumbers[m] = 0));
        }),
          (h._fromNumbers = T));
      }
      Fa(f, i, null, "_prevAdd", "_nextAdd");
    }
    return i;
  },
  Ug = (i) => {
    const c = i._composition;
    if (c !== Ge.none) {
      const r = i.target,
        f = i.property,
        y = Bc._rep.get(r)[f];
      if ((li(y, i, "_prevRep", "_nextRep"), c === Ge.blend)) {
        const T = Bc._add,
          S = T.get(r);
        if (!S) return;
        const m = S[f],
          E = Pa.animation;
        li(m, i, "_prevAdd", "_nextAdd");
        const C = m._head;
        if (C && C === m._tail) {
          (li(m, C, "_prevAdd", "_nextAdd"), li(E, C));
          let q = !0;
          for (let Q in S)
            if (S[Q]._head) {
              q = !1;
              break;
            }
          q && T.delete(r);
        }
      }
    }
    return i;
  };
/**
 * Anime.js - timer - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const wm = (i) => ((i.paused = !0), (i.began = !1), (i.completed = !1), i),
  br = (i) => (
    i._cancelled &&
      (i._hasChildren
        ? Ae(i, br)
        : Ae(i, (c) => {
            c._composition !== Ge.none && E0(c, zr(c.target, c.property));
          }),
      (i._cancelled = 0)),
    i
  );
let Gm = 0;
const jg = (i, c) => i._priority > c._priority;
class Hg extends S0 {
  constructor(c = {}, r = null, f = 0) {
    (super(0), ++Gm);
    const {
      id: d,
      delay: h,
      duration: y,
      reversed: T,
      alternate: S,
      loop: m,
      loopDelay: E,
      autoplay: C,
      frameRate: q,
      playbackRate: Q,
      priority: k,
      onComplete: $,
      onLoop: bt,
      onPause: I,
      onBegin: ct,
      onBeforeUpdate: tt,
      onUpdate: lt,
    } = c;
    Al.current && Al.current.register(this);
    const Y = r ? 0 : He._lastTickTime,
      X = r ? r.defaults : ge.defaults,
      W = We(h) || Xt(h) ? X.delay : +h,
      gt = We(y) || Xt(y) ? 1 / 0 : +y,
      xt = qe(m, X.loop),
      Kt = qe(E, X.loopDelay);
    let kt = xt === !0 || xt === 1 / 0 || xt < 0 ? 1 / 0 : xt + 1,
      yt = 0;
    (r
      ? (yt = f)
      : (He.reqId || He.requestTick(lu()),
        (yt = (He._lastTickTime - He._startTime) * ge.timeScale)),
      (this.id = Xt(d) ? Gm : d),
      (this.parent = r),
      (this.duration = Ar((gt + Kt) * kt - Kt) || le),
      (this.backwards = !1),
      (this.paused = !0),
      (this.began = !1),
      (this.completed = !1),
      (this.onBegin = ct || X.onBegin),
      (this.onBeforeUpdate = tt || X.onBeforeUpdate),
      (this.onUpdate = lt || X.onUpdate),
      (this.onLoop = bt || X.onLoop),
      (this.onPause = I || X.onPause),
      (this.onComplete = $ || X.onComplete),
      (this.iterationDuration = gt),
      (this.iterationCount = kt),
      (this._autoplay = r ? !1 : qe(C, X.autoplay)),
      (this._offset = yt),
      (this._delay = W),
      (this._loopDelay = Kt),
      (this._iterationTime = 0),
      (this._currentIteration = 0),
      (this._resolve = cl),
      (this._running = !1),
      (this._reversed = +qe(T, X.reversed)),
      (this._reverse = this._reversed),
      (this._cancelled = 0),
      (this._alternate = qe(S, X.alternate)),
      (this._prev = null),
      (this._next = null),
      (this._lastTickTime = Y),
      (this._startTime = Y),
      (this._lastTime = Y),
      (this._fps = qe(q, X.frameRate)),
      (this._speed = qe(Q, X.playbackRate)),
      (this._priority = +qe(k, 1)));
  }
  get cancelled() {
    return !!this._cancelled;
  }
  set cancelled(c) {
    c ? this.cancel() : this.reset(!0).play();
  }
  get currentTime() {
    return zl(ue(this._currentTime, ge.precision), -this._delay, this.duration);
  }
  set currentTime(c) {
    const r = this.paused;
    (this.pause().seek(+c), r || this.resume());
  }
  get iterationCurrentTime() {
    return zl(ue(this._iterationTime, ge.precision), 0, this.iterationDuration);
  }
  set iterationCurrentTime(c) {
    this.currentTime = this.iterationDuration * this._currentIteration + c;
  }
  get progress() {
    return zl(ue(this._currentTime / this.duration, 10), 0, 1);
  }
  set progress(c) {
    this.currentTime = this.duration * c;
  }
  get iterationProgress() {
    return zl(ue(this._iterationTime / this.iterationDuration, 10), 0, 1);
  }
  set iterationProgress(c) {
    const r = this.iterationDuration;
    this.currentTime = r * this._currentIteration + r * c;
  }
  get currentIteration() {
    return this._currentIteration;
  }
  set currentIteration(c) {
    this.currentTime =
      this.iterationDuration * zl(+c, 0, this.iterationCount - 1);
  }
  get reversed() {
    return !!this._reversed;
  }
  set reversed(c) {
    c ? this.reverse() : this.play();
  }
  get speed() {
    return super.speed;
  }
  set speed(c) {
    ((super.speed = c), this.resetTime());
  }
  reset(c = !1) {
    return (
      br(this),
      this._reversed && !this._reverse && (this.reversed = !1),
      (this._iterationTime = this.iterationDuration),
      Wa(this, 0, 1, ~~c, bl.FORCE),
      wm(this),
      this._hasChildren && Ae(this, wm),
      this
    );
  }
  init(c = !1) {
    ((this.fps = this._fps),
      (this.speed = this._speed),
      !c && this._hasChildren && Wa(this, this.duration, 1, ~~c, bl.FORCE),
      this.reset(c));
    const r = this._autoplay;
    return (
      r === !0 ? this.resume() : r && !Xt(r.linked) && r.link(this),
      this
    );
  }
  resetTime() {
    const c = 1 / (this._speed * He._speed);
    return (
      (this._startTime = lu() - (this._currentTime + this._delay) * c),
      this
    );
  }
  pause() {
    return this.paused ? this : ((this.paused = !0), this.onPause(this), this);
  }
  resume() {
    return this.paused
      ? ((this.paused = !1),
        this.duration <= le && !this._hasChildren
          ? Wa(this, le, 0, 0, bl.FORCE)
          : (this._running ||
              (Fa(He, this, jg), (He._hasChildren = !0), (this._running = !0)),
            this.resetTime(),
            (this._startTime -= 12),
            He.wake()),
        this)
      : this;
  }
  restart() {
    return this.reset().resume();
  }
  seek(c, r = 0, f = 0) {
    (br(this), (this.completed = !1));
    const d = this.paused;
    return (
      (this.paused = !0),
      Wa(this, c + this._delay, ~~r, ~~f, bl.AUTO),
      d ? this : this.resume()
    );
  }
  alternate() {
    const c = this._reversed,
      r = this.iterationCount,
      f = this.iterationDuration,
      d = r === 1 / 0 ? ei(vr / f) : r;
    return (
      (this._reversed = +(this._alternate && !(d % 2) ? c : !c)),
      r === 1 / 0
        ? (this.iterationProgress = this._reversed
            ? 1 - this.iterationProgress
            : this.iterationProgress)
        : this.seek(f * d - this._currentTime),
      this.resetTime(),
      this
    );
  }
  play() {
    return (this._reversed && this.alternate(), this.resume());
  }
  reverse() {
    return (this._reversed || this.alternate(), this.resume());
  }
  cancel() {
    return (
      this._hasChildren ? Ae(this, (c) => c.cancel(), !0) : Ae(this, Ug),
      (this._cancelled = 1),
      this.pause()
    );
  }
  stretch(c) {
    const r = this.duration,
      f = ni(c);
    if (r === f) return this;
    const d = c / r,
      h = c <= le;
    return (
      (this.duration = h ? le : f),
      (this.iterationDuration = h ? le : ni(this.iterationDuration * d)),
      (this._offset *= d),
      (this._delay *= d),
      (this._loopDelay *= d),
      this
    );
  }
  revert() {
    Wa(this, 0, 1, 0, bl.AUTO);
    const c = this._autoplay;
    return (c && c.linked && c.linked === this && c.revert(), this.cancel());
  }
  complete(c = 0) {
    return this.seek(this.duration, c).cancel();
  }
  then(c = cl) {
    const r = this.then,
      f = () => {
        ((this.then = null), c(this), (this.then = r), (this._resolve = cl));
      };
    return new Promise(
      (d) => (
        (this._resolve = () => d(f())),
        this.completed && this._resolve(),
        this
      ),
    );
  }
}
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ function Xm(i) {
  const c = na(i) ? Al.root.querySelectorAll(i) : i;
  if (c instanceof NodeList || c instanceof HTMLCollection) return c;
}
function A0(i) {
  if (Ia(i)) return [];
  if (!Un) return (ln(i) && i.flat(1 / 0)) || [i];
  if (ln(i)) {
    const r = i.flat(1 / 0),
      f = [];
    for (let d = 0, h = r.length; d < h; d++) {
      const y = r[d];
      if (!Ia(y)) {
        const T = Xm(y);
        if (T)
          for (let S = 0, m = T.length; S < m; S++) {
            const E = T[S];
            if (!Ia(E)) {
              let C = !1;
              for (let q = 0, Q = f.length; q < Q; q++)
                if (f[q] === E) {
                  C = !0;
                  break;
                }
              C || f.push(E);
            }
          }
        else {
          let S = !1;
          for (let m = 0, E = f.length; m < E; m++)
            if (f[m] === y) {
              S = !0;
              break;
            }
          S || f.push(y);
        }
      }
    }
    return f;
  }
  const c = Xm(i);
  return c ? Array.from(c) : [i];
}
function x0(i) {
  const c = A0(i),
    r = c.length;
  for (let f = 0; f < r; f++) {
    const d = c[f];
    if (!d[Um]) {
      d[Um] = !0;
      const h = r0(d);
      (d.nodeType || h) && ((d[tu] = !0), (d[u0] = h), (d[Yc] = {}));
    }
  }
  return c;
}
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const or = { deg: 1, rad: 180 / Er, turn: 360 },
  Qm = {},
  Vm = (i, c, r, f = !1) => {
    const d = c.u,
      h = c.n;
    if (c.t === Bt.UNIT && d === r) return c;
    const y = h + d + r,
      T = Qm[y];
    if (!Xt(T) && !f) c.n = T;
    else {
      let S;
      if (d in or) S = (h * or[d]) / or[r];
      else {
        const E = i.cloneNode(),
          C = i.parentNode,
          q = C && C !== ea ? C : ea.body;
        q.appendChild(E);
        const Q = E.style;
        Q.width = 100 + d;
        const k = E.offsetWidth || 100;
        Q.width = 100 + r;
        const $ = E.offsetWidth || 100,
          bt = k / $;
        (q.removeChild(E), (S = bt * h));
      }
      ((c.n = S), (Qm[y] = S));
    }
    return (c.t, Bt.UNIT, (c.u = r), c);
  };
/**
 * Anime.js - easings - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Rn = (i) => i;
/**
 * Anime.js - easings - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Pu =
    (i = 1.68) =>
    (c) =>
      Ja(c, +i),
  Sr = {
    in: (i) => (c) => i(c),
    out: (i) => (c) => 1 - i(1 - c),
    inOut: (i) => (c) => (c < 0.5 ? i(c * 2) / 2 : 1 - i(c * -2 + 2) / 2),
    outIn: (i) => (c) =>
      c < 0.5 ? (1 - i(1 - c * 2)) / 2 : (i(c * 2 - 1) + 1) / 2,
  },
  qg = Er / 2,
  Zm = Er * 2,
  Km = {
    [la]: Pu,
    Quad: Pu(2),
    Cubic: Pu(3),
    Quart: Pu(4),
    Quint: Pu(5),
    Sine: (i) => 1 - Sg(i * qg),
    Circ: (i) => 1 - pr(1 - i * i),
    Expo: (i) => (i ? Ja(2, 10 * i - 10) : 0),
    Bounce: (i) => {
      let c,
        r = 4;
      for (; i < ((c = Ja(2, --r)) - 1) / 11;);
      return 1 / Ja(4, 3 - r) - 7.5625 * Ja((c * 3 - 2) / 22 - i, 2);
    },
    Back:
      (i = 1.7) =>
      (c) =>
        (+i + 1) * c * c * c - +i * c * c,
    Elastic: (i = 1, c = 0.3) => {
      const r = zl(+i, 1, 10),
        f = zl(+c, le, 2),
        d = (f / Zm) * _g(1 / r),
        h = Zm / f;
      return (y) =>
        y === 0 || y === 1
          ? y
          : -r * Ja(2, -10 * (1 - y)) * bg((1 - y - d) * h);
    },
  },
  dr = (() => {
    const i = { linear: Rn, none: Rn };
    for (let c in Sr)
      for (let r in Km) {
        const f = Km[r],
          d = Sr[c];
        i[c + r] =
          r === la || r === "Back" || r === "Elastic"
            ? (h, y) => d(f(h, y))
            : d(f);
      }
    return i;
  })(),
  Tc = { linear: Rn, none: Rn },
  Bg = (i) => {
    if (Tc[i]) return Tc[i];
    if (i.indexOf("(") <= -1) {
      const r =
        Sr[i] || i.includes("Back") || i.includes("Elastic") ? dr[i]() : dr[i];
      return r ? (Tc[i] = r) : Rn;
    } else {
      const c = i.slice(0, -1).split("("),
        r = dr[c[0]];
      return r ? (Tc[i] = r(...c[1].split(","))) : Rn;
    }
  },
  km = ["steps(", "irregular(", "linear(", "cubicBezier("],
  _r = (i) => {
    if (na(i)) {
      for (let r = 0, f = km.length; r < f; r++)
        if (en(i, km[r]))
          return (
            console.warn(
              `String syntax for \`ease: "${i}"\` has been removed from the core and replaced by importing and passing the easing function directly: \`ease: ${i}\``,
            ),
            Rn
          );
    }
    return We(i) ? i : na(i) ? Bg(i) : Rn;
  };
/**
 * Anime.js - animation - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const At = xr(),
  Dt = xr(),
  Va = {},
  Ec = { func: null },
  Ac = { func: null },
  xc = [null],
  Za = [null, null],
  zc = { to: null };
let Lg = 0,
  Jm = 0,
  Mn,
  Ul;
const Yg = (i, c) => {
  const r = {};
  if (ln(i)) {
    const f = [].concat(...i.map((d) => Object.keys(d))).filter(Mc);
    for (let d = 0, h = f.length; d < h; d++) {
      const y = f[d],
        T = i.map((S) => {
          const m = {};
          for (let E in S) {
            const C = S[E];
            Mc(E) ? E === y && (m.to = C) : (m[E] = C);
          }
          return m;
        });
      r[y] = T;
    }
  } else {
    const f = qe(c.duration, ge.defaults.duration);
    Object.keys(i)
      .map((h) => ({ o: parseFloat(h) / 100, p: i[h] }))
      .sort((h, y) => h.o - y.o)
      .forEach((h) => {
        const y = h.o,
          T = h.p;
        for (let S in T)
          if (Mc(S)) {
            let m = r[S];
            m || (m = r[S] = []);
            const E = y * f;
            let C = m.length,
              q = m[C - 1];
            const Q = { to: T[S] };
            let k = 0;
            for (let $ = 0; $ < C; $++) k += m[$].duration;
            (C === 1 && (Q.from = q.to),
              T.ease && (Q.ease = T.ease),
              (Q.duration = E - (C ? k : 0)),
              m.push(Q));
          }
        return h;
      });
    for (let h in r) {
      const y = r[h];
      let T;
      for (let S = 0, m = y.length; S < m; S++) {
        const E = y[S],
          C = E.ease;
        ((E.ease = T || void 0), (T = C));
      }
      y[0].duration || y.shift();
    }
  }
  return r;
};
class wg extends Hg {
  constructor(c, r, f, d, h = !1, y = 0, T) {
    (super(r, f, d), this._head, this._tail, ++Jm);
    const S = x0(c),
      m = S.length,
      E = r.keyframes,
      C = E ? m0(Yg(E, r), r) : r,
      {
        id: q,
        delay: Q,
        duration: k,
        ease: $,
        playbackEase: bt,
        modifier: I,
        composition: ct,
        onRender: tt,
      } = C,
      lt = f ? f.defaults : ge.defaults,
      Y = qe($, lt.ease),
      X = qe(bt, lt.playbackEase),
      W = X ? _r(X) : null,
      gt = !Xt(Y.ease),
      xt = gt ? Y.ease : qe($, W ? "linear" : lt.ease),
      Kt = gt ? Y.settlingDuration : qe(k, lt.duration),
      kt = qe(Q, lt.delay),
      yt = I || lt.modifier,
      Tt = Xt(ct) && m >= eu ? Ge.none : Xt(ct) ? lt.composition : ct,
      ot = this._offset + (f ? f._offset : 0);
    gt && (Y.parent = this);
    let St = NaN,
      N = NaN,
      G = 0,
      V = 0;
    for (let w = 0; w < m; w++) {
      const at = S[w],
        v = y || w,
        M = T || S;
      let Z = NaN,
        K = NaN;
      for (let nt in C)
        if (Mc(nt)) {
          const J = g0(at, nt),
            et = v0(at, nt),
            Ct = Ng(nt, at, J);
          let dt = C[nt];
          const Jt = ln(dt);
          if ((h && !Jt && ((Za[0] = dt), (Za[1] = dt), (dt = Za)), Jt)) {
            const mt = dt.length,
              H = !cr(dt[0]);
            mt === 2 && H
              ? ((zc.to = dt), (xc[0] = zc), (Mn = xc))
              : mt > 2 && H
                ? ((Mn = []),
                  dt.forEach((F, ht) => {
                    ht
                      ? ht === 1
                        ? ((Za[1] = F), Mn.push(Za))
                        : Mn.push(F)
                      : (Za[0] = F);
                  }))
                : (Mn = dt);
          } else ((xc[0] = dt), (Mn = xc));
          let It = null,
            z = null,
            L = NaN,
            ut = 0,
            _t = 0;
          for (let mt = Mn.length; _t < mt; _t++) {
            const H = Mn[_t];
            (cr(H) ? (Ul = H) : ((zc.to = H), (Ul = zc)),
              (Ec.func = null),
              (Ac.func = null));
            const F = Pl(qe(Ul.composition, Tt), at, v, M, null, null),
              ht = tn(F) ? F : Ge[F];
            !It && ht !== Ge.none && (It = zr(at, Ct));
            const st = It ? It._tail : null,
              ft = f && st && st.parent.parent === f ? st : z,
              Qt = Pl(Ul.to, at, v, M, Ec, ft);
            let zt;
            cr(Qt) && !Xt(Qt.to) ? ((Ul = Qt), (zt = Qt.to)) : (zt = Qt);
            const Et = Pl(Ul.from, at, v, M, Ac, ft),
              Lt = Ul.ease || xt,
              ie = Pl(Lt, at, v, M, null, ft),
              Yt = We(ie) || na(ie) ? ie : Lt,
              re = !Xt(Yt) && !Xt(Yt.ease),
              oe = re ? Yt.ease : Yt,
              Sl = re
                ? Yt.settlingDuration
                : Pl(
                    qe(
                      Ul.duration,
                      mt > 1 ? Pl(Kt, at, v, M, null, ft) / mt : Kt,
                    ),
                    at,
                    v,
                    M,
                    null,
                    ft,
                  ),
              Fe = Pl(qe(Ul.delay, _t ? 0 : kt), at, v, M, null, ft),
              nn = Ul.modifier || yt,
              Ie = !Xt(Et),
              Te = !Xt(zt),
              Xe = ln(zt),
              Ye = Xe || (Ie && Te),
              Gc = z ? ut : 0,
              au = z ? ut + Fe : Fe,
              uu = ue(ot + au, 12),
              aa = ue(ot + Gc, 12);
            !V && (Ie || Xe) && (V = 1);
            let Oe = z;
            if (ht !== Ge.none) {
              let wt = It._head;
              for (; wt && wt._absoluteStartTime <= uu;)
                if (
                  (wt._isOverridden || (Oe = wt),
                  (wt = wt._nextRep),
                  wt && wt._absoluteStartTime >= uu)
                )
                  for (; wt;) (jc(wt), (wt = wt._nextRep));
            }
            if (Ye) {
              (pl(Xe ? Pl(zt[0], at, v, M, Ac, ft) : Et, At),
                pl(Xe ? Pl(zt[1], at, v, M, Ec, ft) : zt, Dt));
              const wt = $a(at, Ct, J, Va);
              At.t === Bt.NUMBER &&
                (Oe
                  ? Oe._valueType === Bt.UNIT &&
                    ((At.t = Bt.UNIT), (At.u = Oe._unit))
                  : (pl(wt, xl),
                    xl.t === Bt.UNIT && ((At.t = Bt.UNIT), (At.u = xl.u))));
            } else
              (Te
                ? pl(zt, Dt)
                : z
                  ? Lm(z, Dt)
                  : pl(
                      f && Oe && Oe.parent.parent === f
                        ? Oe._value
                        : $a(at, Ct, J, Va),
                      Dt,
                    ),
                Ie
                  ? pl(Et, At)
                  : z
                    ? Lm(z, At)
                    : pl(
                        f && Oe && Oe.parent.parent === f
                          ? Oe._value
                          : $a(at, Ct, J, Va),
                        At,
                      ));
            if (
              (At.o &&
                (At.n = Rc(
                  Oe ? Oe._toNumber : pl($a(at, Ct, J, Va), xl).n,
                  At.n,
                  At.o,
                )),
              Dt.o && (Dt.n = Rc(At.n, Dt.n, Dt.o)),
              At.t !== Dt.t)
            ) {
              if (At.t === Bt.COMPLEX || Dt.t === Bt.COMPLEX) {
                const wt = At.t === Bt.COMPLEX ? At : Dt,
                  xe = At.t === Bt.COMPLEX ? Dt : At;
                ((xe.t = Bt.COMPLEX),
                  (xe.s = Le(wt.s)),
                  (xe.d = wt.d.map(() => xe.n)));
              } else if (At.t === Bt.UNIT || Dt.t === Bt.UNIT) {
                const wt = At.t === Bt.UNIT ? At : Dt,
                  xe = At.t === Bt.UNIT ? Dt : At;
                ((xe.t = Bt.UNIT), (xe.u = wt.u));
              } else if (At.t === Bt.COLOR || Dt.t === Bt.COLOR) {
                const wt = At.t === Bt.COLOR ? At : Dt,
                  xe = At.t === Bt.COLOR ? Dt : At;
                ((xe.t = Bt.COLOR), (xe.d = wt.d.map(() => 0)));
              }
            }
            if (At.u !== Dt.u) {
              let wt = Dt.u ? At : Dt;
              wt = Vm(at, wt, Dt.u ? Dt.u : At.u, !1);
            }
            if (Dt.d && At.d && Dt.d.length !== At.d.length) {
              const wt = At.d.length > Dt.d.length ? At : Dt,
                xe = wt === At ? Dt : At;
              ((xe.d = wt.d.map((Xc, cu) => (Xt(xe.d[cu]) ? 0 : xe.d[cu]))),
                (xe.s = Le(wt.s)));
            }
            const an = ue(+Sl || le, 12);
            let Nl = Va[Ct];
            Ia(Nl) || (Va[Ct] = null);
            const ua = et ? et.set : null;
            ut = ue(au + an, 12);
            const Ol = At.d,
              ci = Dt.d,
              iu = Dt.s,
              Ce = {
                parent: this,
                id: Lg++,
                property: Ct,
                target: at,
                _value: null,
                _toFunc: Ec.func,
                _fromFunc: Ac.func,
                _ease: _r(oe),
                _fromNumbers: Ol ? Le(Ol) : Sc,
                _toNumbers: ci ? Le(ci) : Sc,
                _strings: iu ? Le(iu) : Sc,
                _fromNumber: At.n,
                _toNumber: Dt.n,
                _numbers: Ol ? Le(Ol) : Sc,
                _number: At.n,
                _unit: Dt.u,
                _modifier: nn,
                _currentTime: 0,
                _startTime: au,
                _delay: +Fe,
                _updateDuration: an,
                _changeDuration: an,
                _absoluteStartTime: uu,
                _absoluteUpdateStartTime: aa,
                _absoluteEndTime: ue(ot + ut, 12),
                _hasFromValue: Ie || Xe ? 1 : 0,
                _tweenType: J,
                _setter: ua,
                _valueType: Dt.t,
                _composition: ht,
                _isOverlapped: 0,
                _isOverridden: 0,
                _renderTransforms: 0,
                _inlineValue: Nl,
                _prevRep: null,
                _nextRep: null,
                _prevAdd: null,
                _nextAdd: null,
                _prev: null,
                _next: null,
              };
            ht !== Ge.none && E0(Ce, It);
            const jl = Ce._valueType;
            if (jl === Bt.COMPLEX) Ce._value = p0(Ce, 1, -1);
            else if (jl === Bt.UNIT)
              Ce._value = `${nn(Ce._toNumber)}${Ce._unit}`;
            else if (jl === Bt.COLOR) {
              const wt = Dt.d;
              Ce._value = `rgba(${ue(wt[0], 0)},${ue(wt[1], 0)},${ue(wt[2], 0)},${wt[3]})`;
            } else Ce._value = nn(Ce._toNumber);
            (isNaN(L) && (L = Ce._startTime), (z = Ce), G++, Fa(this, Ce));
          }
          ((isNaN(N) || L < N) && (N = L),
            (isNaN(St) || ut > St) && (St = ut),
            J === de.TRANSFORM && ((Z = G - _t), (K = G)));
        }
      if (!isNaN(Z)) {
        let nt = 0;
        Ae(this, (J) => {
          (nt >= Z &&
            nt < K &&
            ((J._renderTransforms = 1),
            J._composition === Ge.blend &&
              Ae(Pa.animation, (et) => {
                et.id === J.id && (et._renderTransforms = 1);
              })),
            nt++);
        });
      }
    }
    (m ||
      console.warn(
        "No target found. Make sure the element you're trying to animate is accessible before creating your animation.",
      ),
      N
        ? (Ae(this, (w) => {
            (w._startTime - w._delay || (w._delay -= N), (w._startTime -= N));
          }),
          (St -= N))
        : (N = 0),
      St || ((St = le), (this.iterationCount = 0)),
      (this.targets = S),
      (this.id = Xt(q) ? Jm : q),
      (this.duration =
        St === le
          ? le
          : Ar(
              (St + this._loopDelay) * this.iterationCount - this._loopDelay,
            ) || le),
      (this.onRender = tt || lt.onRender),
      (this._ease = W),
      (this._delay = N),
      (this.iterationDuration = St),
      !this._autoplay && V && this.onRender(this));
  }
  stretch(c) {
    const r = this.duration;
    if (r === ni(c)) return this;
    const f = c / r;
    return (
      Ae(this, (d) => {
        ((d._updateDuration = ni(d._updateDuration * f)),
          (d._changeDuration = ni(d._changeDuration * f)),
          (d._currentTime *= f),
          (d._delay *= f),
          (d._startTime *= f),
          (d._absoluteStartTime *= f),
          (d._absoluteUpdateStartTime *= f),
          (d._absoluteEndTime *= f));
      }),
      super.stretch(c)
    );
  }
  refresh() {
    return (
      Ae(this, (c) => {
        const r = c._toFunc,
          f = c._fromFunc;
        (r || f) &&
          (f
            ? (pl(f(), At),
              At.u !== c._unit && c.target[tu] && Vm(c.target, At, c._unit, !0),
              (c._fromNumbers = Le(At.d)),
              (c._fromNumber = At.n))
            : r &&
              (pl($a(c.target, c.property, c._tweenType), xl),
              (c._fromNumbers = Le(xl.d)),
              (c._fromNumber = xl.n)),
          r &&
            (pl(r(), Dt),
            (c._toNumbers = Le(Dt.d)),
            (c._strings = Le(Dt.s)),
            (c._toNumber = Dt.o ? Rc(c._fromNumber, Dt.n, Dt.o) : Dt.n)));
      }),
      this.duration === le && this.restart(),
      this
    );
  }
  revert() {
    return (super.revert(), b0(this));
  }
  then(c) {
    return super.then(c);
  }
}
const Gg = (i, c) => new wg(i, c, null, 0, !1).init();
/**
 * Anime.js - timeline - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Xg = (i, c) => {
    if (en(c, "<")) {
      const r = c[1] === "<",
        f = i._tail,
        d = f ? f._offset + f._delay : 0;
      return r ? d : d + f.duration;
    }
  },
  Qg = (i, c) => {
    let r = i.iterationDuration;
    if ((r === le && (r = 0), Xt(c))) return r;
    if (tn(+c)) return +c;
    const f = c,
      d = i ? i.labels : null,
      h = !Ia(d),
      y = Xg(i, f),
      T = !Xt(y),
      S = mg.exec(f);
    if (S) {
      const m = S[0],
        E = f.split(m),
        C = h && E[0] ? d[E[0]] : r,
        q = T ? y : h ? C : r,
        Q = +E[1];
      return Rc(q, Q, m[0]);
    } else return T ? y : h ? (Xt(d[f]) ? r : d[f]) : r;
  };
/**
 * Anime.js - utils - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const Vg = (i) => {
  let c;
  return (...r) => {
    let f, d, h, y, T;
    c &&
      ((f = c.currentIteration),
      (d = c.iterationProgress),
      (h = c.reversed),
      (y = c._alternate),
      (T = c._startTime),
      c.revert());
    const S = i(...r);
    return (
      S && !We(S) && S.revert && (c = S),
      Xt(d) ||
        ((c.currentIteration = f),
        (c.iterationProgress = (y && f % 2 ? !h : h) ? 1 - d : d),
        (c._startTime = T)),
      S || cl
    );
  };
};
/**
 * Anime.js - scope - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ class Zg {
  constructor(c = {}) {
    Al.current && Al.current.register(this);
    const r = c.root;
    let f = ea;
    r && (f = r.current || r.nativeElement || A0(r)[0] || ea);
    const d = c.defaults,
      h = ge.defaults,
      y = c.mediaQueries;
    if (
      ((this.defaults = d ? m0(d, h) : h),
      (this.root = f),
      (this.constructors = []),
      (this.revertConstructors = []),
      (this.revertibles = []),
      (this.constructorsOnce = []),
      (this.revertConstructorsOnce = []),
      (this.revertiblesOnce = []),
      (this.once = !1),
      (this.onceIndex = 0),
      (this.methods = {}),
      (this.matches = {}),
      (this.mediaQueryLists = {}),
      (this.data = {}),
      y)
    )
      for (let T in y) {
        const S = Cc.matchMedia(y[T]);
        ((this.mediaQueryLists[T] = S), S.addEventListener("change", this));
      }
  }
  register(c) {
    (this.once ? this.revertiblesOnce : this.revertibles).push(c);
  }
  execute(c) {
    let r = Al.current,
      f = Al.root,
      d = ge.defaults;
    ((Al.current = this), (Al.root = this.root), (ge.defaults = this.defaults));
    const h = this.mediaQueryLists;
    for (let T in h) this.matches[T] = h[T].matches;
    const y = c(this);
    return ((Al.current = r), (Al.root = f), (ge.defaults = d), y);
  }
  refresh() {
    return (
      (this.onceIndex = 0),
      this.execute(() => {
        let c = this.revertibles.length,
          r = this.revertConstructors.length;
        for (; c--;) this.revertibles[c].revert();
        for (; r--;) this.revertConstructors[r](this);
        ((this.revertibles.length = 0),
          (this.revertConstructors.length = 0),
          this.constructors.forEach((f) => {
            const d = f(this);
            We(d) && this.revertConstructors.push(d);
          }));
      }),
      this
    );
  }
  add(c, r) {
    if (((this.once = !1), We(c))) {
      const f = c;
      (this.constructors.push(f),
        this.execute(() => {
          const d = f(this);
          We(d) && this.revertConstructors.push(d);
        }));
    } else this.methods[c] = (...f) => this.execute(() => r(...f));
    return this;
  }
  addOnce(c) {
    if (((this.once = !0), We(c))) {
      const r = this.onceIndex++;
      if (this.constructorsOnce[r]) return this;
      const d = c;
      ((this.constructorsOnce[r] = d),
        this.execute(() => {
          const h = d(this);
          We(h) && this.revertConstructorsOnce.push(h);
        }));
    }
    return this;
  }
  keepTime(c) {
    this.once = !0;
    const r = this.onceIndex++,
      f = this.constructorsOnce[r];
    if (We(f)) return f(this);
    const d = Vg(c);
    this.constructorsOnce[r] = d;
    let h;
    return (
      this.execute(() => {
        h = d(this);
      }),
      h
    );
  }
  handleEvent(c) {
    switch (c.type) {
      case "change":
        this.refresh();
        break;
    }
  }
  revert() {
    const c = this.revertibles,
      r = this.revertConstructors,
      f = this.revertiblesOnce,
      d = this.revertConstructorsOnce,
      h = this.mediaQueryLists;
    let y = c.length,
      T = r.length,
      S = f.length,
      m = d.length;
    for (; y--;) c[y].revert();
    for (; T--;) r[T](this);
    for (; S--;) f[S].revert();
    for (; m--;) d[m](this);
    for (let E in h) h[E].removeEventListener("change", this);
    ((c.length = 0),
      (r.length = 0),
      (this.constructors.length = 0),
      (f.length = 0),
      (d.length = 0),
      (this.constructorsOnce.length = 0),
      (this.onceIndex = 0),
      (this.matches = {}),
      (this.methods = {}),
      (this.mediaQueryLists = {}),
      (this.data = {}));
  }
}
const z0 = (i) => new Zg(i);
/**
 * Anime.js - utils - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const N0 = (i = 0, c = 1, r = 0) => {
  const f = 10 ** r;
  return Math.floor((Math.random() * (c - i + 1 / f) + i) * f) / f;
};
let Kg = 0;
const kg = (i, c = 0, r = 1, f = 0) => {
    let d = i === void 0 ? Kg++ : i;
    return (h = c, y = r, T = f) => {
      ((d += 1831565813),
        (d = Math.imul(d ^ (d >>> 15), d | 1)),
        (d ^= d + Math.imul(d ^ (d >>> 7), d | 61)));
      const S = 10 ** T;
      return (
        Math.floor(
          ((((d ^ (d >>> 14)) >>> 0) / 4294967296) * (y - h + 1 / S) + h) * S,
        ) / S
      );
    };
  },
  Jg = (i, c = N0) => {
    let r = i.length,
      f,
      d;
    for (; r;) ((d = c(0, --r)), (f = i[r]), (i[r] = i[d]), (i[d] = f));
    return i;
  };
/**
 * Anime.js - utils - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */ const O0 = (i, c = {}) => {
    let r = [],
      f = 0,
      d,
      h = null;
    const y = c.from,
      T = c.reversed,
      S = c.ease,
      m = !Xt(S),
      C = m && !Xt(S.ease) ? S.ease : m ? _r(S) : null,
      q = c.grid,
      Q = q === !0,
      k = c.axis,
      $ = c.total,
      bt = Xt(y) || y === 0 || y === "first",
      I = y === "center",
      ct = y === "last",
      tt = y === "random",
      lt = ln(y),
      Y = ln(i),
      X = c.use,
      W = sr(Y ? i[0] : i),
      gt = Y ? sr(i[1]) : 0,
      xt = c0.exec((Y ? i[1] : i) + la),
      Kt = c.start || 0 + (Y ? W : 0),
      kt = c.seed,
      Tt = !Xt(kt) && kt !== !1 ? kg(kt === !0 ? 0 : kt) : N0,
      ot = c.jitter,
      St = !Xt(ot),
      N = ln(ot),
      G = N ? ot[0] : ot || 0,
      V = N ? ot[1] : ot || 0;
    let w = bt ? 0 : tn(y) ? y : 0;
    return (at, v, M, Z, K) => {
      const [nt] = x0(at),
        J = Xt($) ? M.length : $,
        et = Xt(X) ? !1 : We(X) ? X(nt, v, J) : $a(nt, X),
        Ct = tn(et) || (na(et) && tn(+et)) ? +et : v,
        dt = Ct >= 0 && Ct < J ? Ct : v;
      if ((I && (w = (J - 1) / 2), ct && (w = J - 1), !r.length)) {
        if (Q) {
          let z = !0,
            L = !1,
            ut = 1 / 0,
            _t = 1 / 0,
            mt = 1 / 0,
            H = -1 / 0,
            F = -1 / 0,
            ht = -1 / 0;
          const st = [],
            ft = [],
            Qt = [];
          for (let zt = 0; zt < J; zt++) {
            const Et = M[zt];
            let Lt = 0,
              ie = 0,
              Yt = 0,
              re = !1;
            if (Et && We(Et.getBoundingClientRect)) {
              const oe = Et.getBoundingClientRect();
              ((Lt = oe.left + oe.width / 2),
                (ie = oe.top + oe.height / 2),
                (re = !0));
            } else {
              const oe = Et;
              oe &&
                tn(oe.x) &&
                tn(oe.y) &&
                ((Lt = oe.x),
                (ie = oe.y),
                tn(oe.z) && ((Yt = oe.z), (L = !0)),
                (re = !0));
            }
            if (!re) {
              z = !1;
              break;
            }
            (st.push(Lt),
              ft.push(ie),
              Qt.push(Yt),
              Lt < ut && (ut = Lt),
              ie < _t && (_t = ie),
              Yt < mt && (mt = Yt),
              Lt > H && (H = Lt),
              ie > F && (F = ie),
              Yt > ht && (ht = Yt));
          }
          if (z) {
            let zt = st[0],
              Et = ft[0],
              Lt = Qt[0];
            lt
              ? ((zt = ut + y[0] * (H - ut)),
                (Et = _t + y[1] * (F - _t)),
                (Lt = L ? mt + (y.length >= 3 ? y[2] : 0.5) * (ht - mt) : 0))
              : I
                ? ((zt = (ut + H) / 2),
                  (Et = (_t + F) / 2),
                  (Lt = (mt + ht) / 2))
                : ct
                  ? ((zt = st[J - 1]), (Et = ft[J - 1]), (Lt = Qt[J - 1]))
                  : tn(y) && ((zt = st[y]), (Et = ft[y]), (Lt = Qt[y]));
            for (let Yt = 0; Yt < J; Yt++) {
              const re = zt - st[Yt],
                oe = Et - ft[Yt],
                Sl = Lt - Qt[Yt];
              let Fe = pr(re * re + oe * oe + (L ? Sl * Sl : 0));
              (k === "x" && (Fe = -re),
                k === "y" && (Fe = -oe),
                k === "z" && (Fe = -Sl),
                r.push(Fe));
            }
            let ie = 1 / 0;
            for (let Yt = 0; Yt < J; Yt++) {
              const re = _c(r[Yt]);
              re > 0 && re < ie && (ie = re);
            }
            if (ie > 0 && ie < 1 / 0)
              for (let Yt = 0; Yt < J; Yt++) r[Yt] = r[Yt] / ie;
          } else for (let zt = 0; zt < J; zt++) r.push(_c(w - zt));
        } else
          for (let z = 0; z < J; z++)
            if (!q) r.push(_c(w - z));
            else {
              const L = q.length,
                ut = q[0] * q[1];
              let _t, mt, H;
              lt
                ? ((_t = y[0] * (q[0] - 1)),
                  (mt = y[1] * (q[1] - 1)),
                  (H = L === 3 ? (y.length >= 3 ? y[2] : 0.5) * (q[2] - 1) : 0))
                : I
                  ? ((_t = (q[0] - 1) / 2),
                    (mt = (q[1] - 1) / 2),
                    (H = L === 3 ? (q[2] - 1) / 2 : 0))
                  : ((_t = w % q[0]),
                    (mt = ei(w / q[0]) % q[1]),
                    (H = L === 3 ? ei(w / ut) : 0));
              const F = z % q[0],
                ht = ei(z / q[0]) % q[1],
                st = L === 3 ? ei(z / ut) : 0,
                ft = _t - F,
                Qt = mt - ht,
                zt = H - st;
              let Et = pr(ft * ft + Qt * Qt + (L === 3 ? zt * zt : 0));
              (k === "x" && (Et = -ft),
                k === "y" && (Et = -Qt),
                k === "z" && (Et = -zt),
                r.push(Et));
            }
        f = r[0];
        for (let z = 1; z < J; z++) r[z] > f && (f = r[z]);
        if (C || T)
          for (let z = 0; z < J; z++) {
            let L = r[z];
            (C && (L = C(L / f) * f),
              T && (L = k ? -L : _c(f - L)),
              (r[z] = L));
          }
        if (St) {
          h = new Array(J);
          for (let z = 0; z < J; z++) h[z] = Tt(-1, 1, 4);
        }
        tt && (r = Jg(r, Tt));
      }
      const Jt = Y ? (gt - W) / f : W;
      Xt(d) && (d = K ? Qg(K, Xt(c.start) ? K.iterationDuration : Kt) : Kt);
      let It = d + (Jt * ue(r[dt], 2) || 0);
      if (St) {
        const z = f ? r[dt] / f : 0,
          L = G + (V - G) * z;
        It = It + h[dt] * L;
      }
      return (
        c.modifier && (It = c.modifier(It)),
        xt && (It = `${It}${xt[2]}`),
        It
      );
    };
  },
  $g = "modulepreload",
  Wg = function (i, c) {
    return new URL(i, c).href;
  },
  $m = {},
  C0 = function (c, r, f) {
    let d = Promise.resolve();
    if (r && r.length > 0) {
      let y = function (E) {
        return Promise.all(
          E.map((C) =>
            Promise.resolve(C).then(
              (q) => ({ status: "fulfilled", value: q }),
              (q) => ({ status: "rejected", reason: q }),
            ),
          ),
        );
      };
      const T = document.getElementsByTagName("link"),
        S = document.querySelector("meta[property=csp-nonce]"),
        m = S?.nonce || S?.getAttribute("nonce");
      d = y(
        r.map((E) => {
          if (((E = Wg(E, f)), E in $m)) return;
          $m[E] = !0;
          const C = E.endsWith(".css"),
            q = C ? '[rel="stylesheet"]' : "";
          if (!!f)
            for (let $ = T.length - 1; $ >= 0; $--) {
              const bt = T[$];
              if (bt.href === E && (!C || bt.rel === "stylesheet")) return;
            }
          else if (document.querySelector(`link[href="${E}"]${q}`)) return;
          const k = document.createElement("link");
          if (
            ((k.rel = C ? "stylesheet" : $g),
            C || (k.as = "script"),
            (k.crossOrigin = ""),
            (k.href = E),
            m && k.setAttribute("nonce", m),
            document.head.appendChild(k),
            C)
          )
            return new Promise(($, bt) => {
              (k.addEventListener("load", $),
                k.addEventListener("error", () =>
                  bt(new Error(`Unable to preload CSS for ${E}`)),
                ));
            });
        }),
      );
    }
    function h(y) {
      const T = new Event("vite:preloadError", { cancelable: !0 });
      if (((T.payload = y), window.dispatchEvent(T), !T.defaultPrevented))
        throw y;
    }
    return d.then((y) => {
      for (const T of y || []) T.status === "rejected" && h(T.reason);
      return c().catch(h);
    });
  },
  ui = typeof window.GetParentResourceName == "function",
  Fg = ui ? window.GetParentResourceName() : "rumble-pausemenu";

export { C0, Fg, Gg, He, O0, R, a0, Be as ReactDOM, lg, p, ui, z0 };


