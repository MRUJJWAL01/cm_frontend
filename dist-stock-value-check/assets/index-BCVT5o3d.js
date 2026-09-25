(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) l(c);
  new MutationObserver((c) => {
    for (const d of c)
      if (d.type === "childList")
        for (const p of d.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && l(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(c) {
    const d = {};
    return (
      c.integrity && (d.integrity = c.integrity),
      c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : c.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function l(c) {
    if (c.ep) return;
    c.ep = !0;
    const d = o(c);
    fetch(c.href, d);
  }
})();
function Uh(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default")
    ? n.default
    : n;
}
var gc = { exports: {} },
  oa = {},
  xc = { exports: {} },
  Ne = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Lp;
function bx() {
  if (Lp) return Ne;
  Lp = 1;
  var n = Symbol.for("react.element"),
    a = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    l = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    d = Symbol.for("react.provider"),
    p = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    y = Symbol.for("react.suspense"),
    v = Symbol.for("react.memo"),
    x = Symbol.for("react.lazy"),
    w = Symbol.iterator;
  function E(C) {
    return C === null || typeof C != "object"
      ? null
      : ((C = (w && C[w]) || C["@@iterator"]),
        typeof C == "function" ? C : null);
  }
  var N = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    P = Object.assign,
    L = {};
  function _(C, S, j) {
    ((this.props = C),
      (this.context = S),
      (this.refs = L),
      (this.updater = j || N));
  }
  ((_.prototype.isReactComponent = {}),
    (_.prototype.setState = function (C, S) {
      if (typeof C != "object" && typeof C != "function" && C != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, C, S, "setState");
    }),
    (_.prototype.forceUpdate = function (C) {
      this.updater.enqueueForceUpdate(this, C, "forceUpdate");
    }));
  function b() {}
  b.prototype = _.prototype;
  function k(C, S, j) {
    ((this.props = C),
      (this.context = S),
      (this.refs = L),
      (this.updater = j || N));
  }
  var T = (k.prototype = new b());
  ((T.constructor = k), P(T, _.prototype), (T.isPureReactComponent = !0));
  var O = Array.isArray,
    A = Object.prototype.hasOwnProperty,
    z = { current: null },
    U = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Y(C, S, j) {
    var $,
      F = {},
      J = null,
      se = null;
    if (S != null)
      for ($ in (S.ref !== void 0 && (se = S.ref),
      S.key !== void 0 && (J = "" + S.key),
      S))
        A.call(S, $) && !U.hasOwnProperty($) && (F[$] = S[$]);
    var de = arguments.length - 2;
    if (de === 1) F.children = j;
    else if (1 < de) {
      for (var Ce = Array(de), Ee = 0; Ee < de; Ee++)
        Ce[Ee] = arguments[Ee + 2];
      F.children = Ce;
    }
    if (C && C.defaultProps)
      for ($ in ((de = C.defaultProps), de)) F[$] === void 0 && (F[$] = de[$]);
    return {
      $$typeof: n,
      type: C,
      key: J,
      ref: se,
      props: F,
      _owner: z.current,
    };
  }
  function le(C, S) {
    return {
      $$typeof: n,
      type: C.type,
      key: S,
      ref: C.ref,
      props: C.props,
      _owner: C._owner,
    };
  }
  function ae(C) {
    return typeof C == "object" && C !== null && C.$$typeof === n;
  }
  function ce(C) {
    var S = { "=": "=0", ":": "=2" };
    return (
      "$" +
      C.replace(/[=:]/g, function (j) {
        return S[j];
      })
    );
  }
  var Z = /\/+/g;
  function ue(C, S) {
    return typeof C == "object" && C !== null && C.key != null
      ? ce("" + C.key)
      : S.toString(36);
  }
  function V(C, S, j, $, F) {
    var J = typeof C;
    (J === "undefined" || J === "boolean") && (C = null);
    var se = !1;
    if (C === null) se = !0;
    else
      switch (J) {
        case "string":
        case "number":
          se = !0;
          break;
        case "object":
          switch (C.$$typeof) {
            case n:
            case a:
              se = !0;
          }
      }
    if (se)
      return (
        (se = C),
        (F = F(se)),
        (C = $ === "" ? "." + ue(se, 0) : $),
        O(F)
          ? ((j = ""),
            C != null && (j = C.replace(Z, "$&/") + "/"),
            V(F, S, j, "", function (Ee) {
              return Ee;
            }))
          : F != null &&
            (ae(F) &&
              (F = le(
                F,
                j +
                  (!F.key || (se && se.key === F.key)
                    ? ""
                    : ("" + F.key).replace(Z, "$&/") + "/") +
                  C,
              )),
            S.push(F)),
        1
      );
    if (((se = 0), ($ = $ === "" ? "." : $ + ":"), O(C)))
      for (var de = 0; de < C.length; de++) {
        J = C[de];
        var Ce = $ + ue(J, de);
        se += V(J, S, j, Ce, F);
      }
    else if (((Ce = E(C)), typeof Ce == "function"))
      for (C = Ce.call(C), de = 0; !(J = C.next()).done; )
        ((J = J.value), (Ce = $ + ue(J, de++)), (se += V(J, S, j, Ce, F)));
    else if (J === "object")
      throw (
        (S = String(C)),
        Error(
          "Objects are not valid as a React child (found: " +
            (S === "[object Object]"
              ? "object with keys {" + Object.keys(C).join(", ") + "}"
              : S) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return se;
  }
  function G(C, S, j) {
    if (C == null) return C;
    var $ = [],
      F = 0;
    return (
      V(C, $, "", "", function (J) {
        return S.call(j, J, F++);
      }),
      $
    );
  }
  function Q(C) {
    if (C._status === -1) {
      var S = C._result;
      ((S = S()),
        S.then(
          function (j) {
            (C._status === 0 || C._status === -1) &&
              ((C._status = 1), (C._result = j));
          },
          function (j) {
            (C._status === 0 || C._status === -1) &&
              ((C._status = 2), (C._result = j));
          },
        ),
        C._status === -1 && ((C._status = 0), (C._result = S)));
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var ee = { current: null },
    X = { transition: null },
    q = {
      ReactCurrentDispatcher: ee,
      ReactCurrentBatchConfig: X,
      ReactCurrentOwner: z,
    };
  function W() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (Ne.Children = {
      map: G,
      forEach: function (C, S, j) {
        G(
          C,
          function () {
            S.apply(this, arguments);
          },
          j,
        );
      },
      count: function (C) {
        var S = 0;
        return (
          G(C, function () {
            S++;
          }),
          S
        );
      },
      toArray: function (C) {
        return (
          G(C, function (S) {
            return S;
          }) || []
        );
      },
      only: function (C) {
        if (!ae(C))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return C;
      },
    }),
    (Ne.Component = _),
    (Ne.Fragment = o),
    (Ne.Profiler = c),
    (Ne.PureComponent = k),
    (Ne.StrictMode = l),
    (Ne.Suspense = y),
    (Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = q),
    (Ne.act = W),
    (Ne.cloneElement = function (C, S, j) {
      if (C == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            C +
            ".",
        );
      var $ = P({}, C.props),
        F = C.key,
        J = C.ref,
        se = C._owner;
      if (S != null) {
        if (
          (S.ref !== void 0 && ((J = S.ref), (se = z.current)),
          S.key !== void 0 && (F = "" + S.key),
          C.type && C.type.defaultProps)
        )
          var de = C.type.defaultProps;
        for (Ce in S)
          A.call(S, Ce) &&
            !U.hasOwnProperty(Ce) &&
            ($[Ce] = S[Ce] === void 0 && de !== void 0 ? de[Ce] : S[Ce]);
      }
      var Ce = arguments.length - 2;
      if (Ce === 1) $.children = j;
      else if (1 < Ce) {
        de = Array(Ce);
        for (var Ee = 0; Ee < Ce; Ee++) de[Ee] = arguments[Ee + 2];
        $.children = de;
      }
      return {
        $$typeof: n,
        type: C.type,
        key: F,
        ref: J,
        props: $,
        _owner: se,
      };
    }),
    (Ne.createContext = function (C) {
      return (
        (C = {
          $$typeof: p,
          _currentValue: C,
          _currentValue2: C,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (C.Provider = { $$typeof: d, _context: C }),
        (C.Consumer = C)
      );
    }),
    (Ne.createElement = Y),
    (Ne.createFactory = function (C) {
      var S = Y.bind(null, C);
      return ((S.type = C), S);
    }),
    (Ne.createRef = function () {
      return { current: null };
    }),
    (Ne.forwardRef = function (C) {
      return { $$typeof: h, render: C };
    }),
    (Ne.isValidElement = ae),
    (Ne.lazy = function (C) {
      return { $$typeof: x, _payload: { _status: -1, _result: C }, _init: Q };
    }),
    (Ne.memo = function (C, S) {
      return { $$typeof: v, type: C, compare: S === void 0 ? null : S };
    }),
    (Ne.startTransition = function (C) {
      var S = X.transition;
      X.transition = {};
      try {
        C();
      } finally {
        X.transition = S;
      }
    }),
    (Ne.unstable_act = W),
    (Ne.useCallback = function (C, S) {
      return ee.current.useCallback(C, S);
    }),
    (Ne.useContext = function (C) {
      return ee.current.useContext(C);
    }),
    (Ne.useDebugValue = function () {}),
    (Ne.useDeferredValue = function (C) {
      return ee.current.useDeferredValue(C);
    }),
    (Ne.useEffect = function (C, S) {
      return ee.current.useEffect(C, S);
    }),
    (Ne.useId = function () {
      return ee.current.useId();
    }),
    (Ne.useImperativeHandle = function (C, S, j) {
      return ee.current.useImperativeHandle(C, S, j);
    }),
    (Ne.useInsertionEffect = function (C, S) {
      return ee.current.useInsertionEffect(C, S);
    }),
    (Ne.useLayoutEffect = function (C, S) {
      return ee.current.useLayoutEffect(C, S);
    }),
    (Ne.useMemo = function (C, S) {
      return ee.current.useMemo(C, S);
    }),
    (Ne.useReducer = function (C, S, j) {
      return ee.current.useReducer(C, S, j);
    }),
    (Ne.useRef = function (C) {
      return ee.current.useRef(C);
    }),
    (Ne.useState = function (C) {
      return ee.current.useState(C);
    }),
    (Ne.useSyncExternalStore = function (C, S, j) {
      return ee.current.useSyncExternalStore(C, S, j);
    }),
    (Ne.useTransition = function () {
      return ee.current.useTransition();
    }),
    (Ne.version = "18.3.1"),
    Ne
  );
}
var Dp;
function yu() {
  return (Dp || ((Dp = 1), (xc.exports = bx())), xc.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Op;
function kx() {
  if (Op) return oa;
  Op = 1;
  var n = yu(),
    a = Symbol.for("react.element"),
    o = Symbol.for("react.fragment"),
    l = Object.prototype.hasOwnProperty,
    c = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(h, y, v) {
    var x,
      w = {},
      E = null,
      N = null;
    (v !== void 0 && (E = "" + v),
      y.key !== void 0 && (E = "" + y.key),
      y.ref !== void 0 && (N = y.ref));
    for (x in y) l.call(y, x) && !d.hasOwnProperty(x) && (w[x] = y[x]);
    if (h && h.defaultProps)
      for (x in ((y = h.defaultProps), y)) w[x] === void 0 && (w[x] = y[x]);
    return {
      $$typeof: a,
      type: h,
      key: E,
      ref: N,
      props: w,
      _owner: c.current,
    };
  }
  return ((oa.Fragment = o), (oa.jsx = p), (oa.jsxs = p), oa);
}
var Ip;
function Cx() {
  return (Ip || ((Ip = 1), (gc.exports = kx())), gc.exports);
}
var r = Cx(),
  m = yu();
const Me = Uh(m);
var Bo = {},
  vc = { exports: {} },
  Pt = {},
  jc = { exports: {} },
  wc = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Mp;
function Ex() {
  return (
    Mp ||
      ((Mp = 1),
      (function (n) {
        function a(X, q) {
          var W = X.length;
          X.push(q);
          e: for (; 0 < W; ) {
            var C = (W - 1) >>> 1,
              S = X[C];
            if (0 < c(S, q)) ((X[C] = q), (X[W] = S), (W = C));
            else break e;
          }
        }
        function o(X) {
          return X.length === 0 ? null : X[0];
        }
        function l(X) {
          if (X.length === 0) return null;
          var q = X[0],
            W = X.pop();
          if (W !== q) {
            X[0] = W;
            e: for (var C = 0, S = X.length, j = S >>> 1; C < j; ) {
              var $ = 2 * (C + 1) - 1,
                F = X[$],
                J = $ + 1,
                se = X[J];
              if (0 > c(F, W))
                J < S && 0 > c(se, F)
                  ? ((X[C] = se), (X[J] = W), (C = J))
                  : ((X[C] = F), (X[$] = W), (C = $));
              else if (J < S && 0 > c(se, W))
                ((X[C] = se), (X[J] = W), (C = J));
              else break e;
            }
          }
          return q;
        }
        function c(X, q) {
          var W = X.sortIndex - q.sortIndex;
          return W !== 0 ? W : X.id - q.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var d = performance;
          n.unstable_now = function () {
            return d.now();
          };
        } else {
          var p = Date,
            h = p.now();
          n.unstable_now = function () {
            return p.now() - h;
          };
        }
        var y = [],
          v = [],
          x = 1,
          w = null,
          E = 3,
          N = !1,
          P = !1,
          L = !1,
          _ = typeof setTimeout == "function" ? setTimeout : null,
          b = typeof clearTimeout == "function" ? clearTimeout : null,
          k = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function T(X) {
          for (var q = o(v); q !== null; ) {
            if (q.callback === null) l(v);
            else if (q.startTime <= X)
              (l(v), (q.sortIndex = q.expirationTime), a(y, q));
            else break;
            q = o(v);
          }
        }
        function O(X) {
          if (((L = !1), T(X), !P))
            if (o(y) !== null) ((P = !0), Q(A));
            else {
              var q = o(v);
              q !== null && ee(O, q.startTime - X);
            }
        }
        function A(X, q) {
          ((P = !1), L && ((L = !1), b(Y), (Y = -1)), (N = !0));
          var W = E;
          try {
            for (
              T(q), w = o(y);
              w !== null && (!(w.expirationTime > q) || (X && !ce()));
            ) {
              var C = w.callback;
              if (typeof C == "function") {
                ((w.callback = null), (E = w.priorityLevel));
                var S = C(w.expirationTime <= q);
                ((q = n.unstable_now()),
                  typeof S == "function"
                    ? (w.callback = S)
                    : w === o(y) && l(y),
                  T(q));
              } else l(y);
              w = o(y);
            }
            if (w !== null) var j = !0;
            else {
              var $ = o(v);
              ($ !== null && ee(O, $.startTime - q), (j = !1));
            }
            return j;
          } finally {
            ((w = null), (E = W), (N = !1));
          }
        }
        var z = !1,
          U = null,
          Y = -1,
          le = 5,
          ae = -1;
        function ce() {
          return !(n.unstable_now() - ae < le);
        }
        function Z() {
          if (U !== null) {
            var X = n.unstable_now();
            ae = X;
            var q = !0;
            try {
              q = U(!0, X);
            } finally {
              q ? ue() : ((z = !1), (U = null));
            }
          } else z = !1;
        }
        var ue;
        if (typeof k == "function")
          ue = function () {
            k(Z);
          };
        else if (typeof MessageChannel < "u") {
          var V = new MessageChannel(),
            G = V.port2;
          ((V.port1.onmessage = Z),
            (ue = function () {
              G.postMessage(null);
            }));
        } else
          ue = function () {
            _(Z, 0);
          };
        function Q(X) {
          ((U = X), z || ((z = !0), ue()));
        }
        function ee(X, q) {
          Y = _(function () {
            X(n.unstable_now());
          }, q);
        }
        ((n.unstable_IdlePriority = 5),
          (n.unstable_ImmediatePriority = 1),
          (n.unstable_LowPriority = 4),
          (n.unstable_NormalPriority = 3),
          (n.unstable_Profiling = null),
          (n.unstable_UserBlockingPriority = 2),
          (n.unstable_cancelCallback = function (X) {
            X.callback = null;
          }),
          (n.unstable_continueExecution = function () {
            P || N || ((P = !0), Q(A));
          }),
          (n.unstable_forceFrameRate = function (X) {
            0 > X || 125 < X
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (le = 0 < X ? Math.floor(1e3 / X) : 5);
          }),
          (n.unstable_getCurrentPriorityLevel = function () {
            return E;
          }),
          (n.unstable_getFirstCallbackNode = function () {
            return o(y);
          }),
          (n.unstable_next = function (X) {
            switch (E) {
              case 1:
              case 2:
              case 3:
                var q = 3;
                break;
              default:
                q = E;
            }
            var W = E;
            E = q;
            try {
              return X();
            } finally {
              E = W;
            }
          }),
          (n.unstable_pauseExecution = function () {}),
          (n.unstable_requestPaint = function () {}),
          (n.unstable_runWithPriority = function (X, q) {
            switch (X) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                X = 3;
            }
            var W = E;
            E = X;
            try {
              return q();
            } finally {
              E = W;
            }
          }),
          (n.unstable_scheduleCallback = function (X, q, W) {
            var C = n.unstable_now();
            switch (
              (typeof W == "object" && W !== null
                ? ((W = W.delay),
                  (W = typeof W == "number" && 0 < W ? C + W : C))
                : (W = C),
              X)
            ) {
              case 1:
                var S = -1;
                break;
              case 2:
                S = 250;
                break;
              case 5:
                S = 1073741823;
                break;
              case 4:
                S = 1e4;
                break;
              default:
                S = 5e3;
            }
            return (
              (S = W + S),
              (X = {
                id: x++,
                callback: q,
                priorityLevel: X,
                startTime: W,
                expirationTime: S,
                sortIndex: -1,
              }),
              W > C
                ? ((X.sortIndex = W),
                  a(v, X),
                  o(y) === null &&
                    X === o(v) &&
                    (L ? (b(Y), (Y = -1)) : (L = !0), ee(O, W - C)))
                : ((X.sortIndex = S), a(y, X), P || N || ((P = !0), Q(A))),
              X
            );
          }),
          (n.unstable_shouldYield = ce),
          (n.unstable_wrapCallback = function (X) {
            var q = E;
            return function () {
              var W = E;
              E = q;
              try {
                return X.apply(this, arguments);
              } finally {
                E = W;
              }
            };
          }));
      })(wc)),
    wc
  );
}
var Fp;
function Nx() {
  return (Fp || ((Fp = 1), (jc.exports = Ex())), jc.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var zp;
function Rx() {
  if (zp) return Pt;
  zp = 1;
  var n = yu(),
    a = Nx();
  function o(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        s = 1;
      s < arguments.length;
      s++
    )
      t += "&args[]=" + encodeURIComponent(arguments[s]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var l = new Set(),
    c = {};
  function d(e, t) {
    (p(e, t), p(e + "Capture", t));
  }
  function p(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) l.add(t[e]);
  }
  var h = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    y = Object.prototype.hasOwnProperty,
    v =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    x = {},
    w = {};
  function E(e) {
    return y.call(w, e)
      ? !0
      : y.call(x, e)
        ? !1
        : v.test(e)
          ? (w[e] = !0)
          : ((x[e] = !0), !1);
  }
  function N(e, t, s, i) {
    if (s !== null && s.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return i
          ? !1
          : s !== null
            ? !s.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function P(e, t, s, i) {
    if (t === null || typeof t > "u" || N(e, t, s, i)) return !0;
    if (i) return !1;
    if (s !== null)
      switch (s.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function L(e, t, s, i, u, f, g) {
    ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = i),
      (this.attributeNamespace = u),
      (this.mustUseProperty = s),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = f),
      (this.removeEmptyString = g));
  }
  var _ = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      _[e] = new L(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      _[t] = new L(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        _[e] = new L(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      _[e] = new L(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        _[e] = new L(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      _[e] = new L(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      _[e] = new L(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      _[e] = new L(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      _[e] = new L(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var b = /[\-:]([a-z])/g;
  function k(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(b, k);
      _[t] = new L(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(b, k);
        _[t] = new L(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(b, k);
      _[t] = new L(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      _[e] = new L(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (_.xlinkHref = new L(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      _[e] = new L(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function T(e, t, s, i) {
    var u = _.hasOwnProperty(t) ? _[t] : null;
    (u !== null
      ? u.type !== 0
      : i ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (P(t, s, u, i) && (s = null),
      i || u === null
        ? E(t) &&
          (s === null ? e.removeAttribute(t) : e.setAttribute(t, "" + s))
        : u.mustUseProperty
          ? (e[u.propertyName] = s === null ? (u.type === 3 ? !1 : "") : s)
          : ((t = u.attributeName),
            (i = u.attributeNamespace),
            s === null
              ? e.removeAttribute(t)
              : ((u = u.type),
                (s = u === 3 || (u === 4 && s === !0) ? "" : "" + s),
                i ? e.setAttributeNS(i, t, s) : e.setAttribute(t, s))));
  }
  var O = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    A = Symbol.for("react.element"),
    z = Symbol.for("react.portal"),
    U = Symbol.for("react.fragment"),
    Y = Symbol.for("react.strict_mode"),
    le = Symbol.for("react.profiler"),
    ae = Symbol.for("react.provider"),
    ce = Symbol.for("react.context"),
    Z = Symbol.for("react.forward_ref"),
    ue = Symbol.for("react.suspense"),
    V = Symbol.for("react.suspense_list"),
    G = Symbol.for("react.memo"),
    Q = Symbol.for("react.lazy"),
    ee = Symbol.for("react.offscreen"),
    X = Symbol.iterator;
  function q(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (X && e[X]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var W = Object.assign,
    C;
  function S(e) {
    if (C === void 0)
      try {
        throw Error();
      } catch (s) {
        var t = s.stack.trim().match(/\n( *(at )?)/);
        C = (t && t[1]) || "";
      }
    return (
      `
` +
      C +
      e
    );
  }
  var j = !1;
  function $(e, t) {
    if (!e || j) return "";
    j = !0;
    var s = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (K) {
            var i = K;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (K) {
            i = K;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (K) {
          i = K;
        }
        e();
      }
    } catch (K) {
      if (K && i && typeof K.stack == "string") {
        for (
          var u = K.stack.split(`
`),
            f = i.stack.split(`
`),
            g = u.length - 1,
            R = f.length - 1;
          1 <= g && 0 <= R && u[g] !== f[R];
        )
          R--;
        for (; 1 <= g && 0 <= R; g--, R--)
          if (u[g] !== f[R]) {
            if (g !== 1 || R !== 1)
              do
                if ((g--, R--, 0 > R || u[g] !== f[R])) {
                  var D =
                    `
` + u[g].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      D.includes("<anonymous>") &&
                      (D = D.replace("<anonymous>", e.displayName)),
                    D
                  );
                }
              while (1 <= g && 0 <= R);
            break;
          }
      }
    } finally {
      ((j = !1), (Error.prepareStackTrace = s));
    }
    return (e = e ? e.displayName || e.name : "") ? S(e) : "";
  }
  function F(e) {
    switch (e.tag) {
      case 5:
        return S(e.type);
      case 16:
        return S("Lazy");
      case 13:
        return S("Suspense");
      case 19:
        return S("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = $(e.type, !1)), e);
      case 11:
        return ((e = $(e.type.render, !1)), e);
      case 1:
        return ((e = $(e.type, !0)), e);
      default:
        return "";
    }
  }
  function J(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case U:
        return "Fragment";
      case z:
        return "Portal";
      case le:
        return "Profiler";
      case Y:
        return "StrictMode";
      case ue:
        return "Suspense";
      case V:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ce:
          return (e.displayName || "Context") + ".Consumer";
        case ae:
          return (e._context.displayName || "Context") + ".Provider";
        case Z:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case G:
          return (
            (t = e.displayName || null),
            t !== null ? t : J(e.type) || "Memo"
          );
        case Q:
          ((t = e._payload), (e = e._init));
          try {
            return J(e(t));
          } catch {}
      }
    return null;
  }
  function se(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return J(t);
      case 8:
        return t === Y ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function de(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Ce(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Ee(e) {
    var t = Ce(e) ? "checked" : "value",
      s = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      i = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof s < "u" &&
      typeof s.get == "function" &&
      typeof s.set == "function"
    ) {
      var u = s.get,
        f = s.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (g) {
            ((i = "" + g), f.call(this, g));
          },
        }),
        Object.defineProperty(e, t, { enumerable: s.enumerable }),
        {
          getValue: function () {
            return i;
          },
          setValue: function (g) {
            i = "" + g;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Ke(e) {
    e._valueTracker || (e._valueTracker = Ee(e));
  }
  function Re(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var s = t.getValue(),
      i = "";
    return (
      e && (i = Ce(e) ? (e.checked ? "true" : "false") : e.value),
      (e = i),
      e !== s ? (t.setValue(e), !0) : !1
    );
  }
  function te(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ae(e, t) {
    var s = t.checked;
    return W({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: s ?? e._wrapperState.initialChecked,
    });
  }
  function ft(e, t) {
    var s = t.defaultValue == null ? "" : t.defaultValue,
      i = t.checked != null ? t.checked : t.defaultChecked;
    ((s = de(t.value != null ? t.value : s)),
      (e._wrapperState = {
        initialChecked: i,
        initialValue: s,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      }));
  }
  function kn(e, t) {
    ((t = t.checked), t != null && T(e, "checked", t, !1));
  }
  function pt(e, t) {
    kn(e, t);
    var s = de(t.value),
      i = t.type;
    if (s != null)
      i === "number"
        ? ((s === 0 && e.value === "") || e.value != s) && (e.value = "" + s)
        : e.value !== "" + s && (e.value = "" + s);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    (t.hasOwnProperty("value")
      ? qe(e, t.type, s)
      : t.hasOwnProperty("defaultValue") && qe(e, t.type, de(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked));
  }
  function Se(e, t, s) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (
        !(
          (i !== "submit" && i !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      ((t = "" + e._wrapperState.initialValue),
        s || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((s = e.name),
      s !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      s !== "" && (e.name = s));
  }
  function qe(e, t, s) {
    (t !== "number" || te(e.ownerDocument) !== e) &&
      (s == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + s && (e.defaultValue = "" + s));
  }
  var lt = Array.isArray;
  function Ze(e, t, s, i) {
    if (((e = e.options), t)) {
      t = {};
      for (var u = 0; u < s.length; u++) t["$" + s[u]] = !0;
      for (s = 0; s < e.length; s++)
        ((u = t.hasOwnProperty("$" + e[s].value)),
          e[s].selected !== u && (e[s].selected = u),
          u && i && (e[s].defaultSelected = !0));
    } else {
      for (s = "" + de(s), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === s) {
          ((e[u].selected = !0), i && (e[u].defaultSelected = !0));
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function nn(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return W({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Or(e, t) {
    var s = t.value;
    if (s == null) {
      if (((s = t.children), (t = t.defaultValue), s != null)) {
        if (t != null) throw Error(o(92));
        if (lt(s)) {
          if (1 < s.length) throw Error(o(93));
          s = s[0];
        }
        t = s;
      }
      (t == null && (t = ""), (s = t));
    }
    e._wrapperState = { initialValue: de(s) };
  }
  function rn(e, t) {
    var s = de(t.value),
      i = de(t.defaultValue);
    (s != null &&
      ((s = "" + s),
      s !== e.value && (e.value = s),
      t.defaultValue == null && e.defaultValue !== s && (e.defaultValue = s)),
      i != null && (e.defaultValue = "" + i));
  }
  function vs(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function js(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ws(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? js(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var La,
    Wu = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, s, i, u) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, s, i, u);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          La = La || document.createElement("div"),
            La.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = La.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function Ss(e, t) {
    if (t) {
      var s = e.firstChild;
      if (s && s === e.lastChild && s.nodeType === 3) {
        s.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var bs = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    Ny = ["Webkit", "ms", "Moz", "O"];
  Object.keys(bs).forEach(function (e) {
    Ny.forEach(function (t) {
      ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (bs[t] = bs[e]));
    });
  });
  function Qu(e, t, s) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : s || typeof t != "number" || t === 0 || (bs.hasOwnProperty(e) && bs[e])
        ? ("" + t).trim()
        : t + "px";
  }
  function Ku(e, t) {
    e = e.style;
    for (var s in t)
      if (t.hasOwnProperty(s)) {
        var i = s.indexOf("--") === 0,
          u = Qu(s, t[s], i);
        (s === "float" && (s = "cssFloat"),
          i ? e.setProperty(s, u) : (e[s] = u));
      }
  }
  var Ry = W(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  function _l(e, t) {
    if (t) {
      if (Ry[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function Tl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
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
  var Pl = null;
  function Al(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Ll = null,
    Ir = null,
    Mr = null;
  function Gu(e) {
    if ((e = Vs(e))) {
      if (typeof Ll != "function") throw Error(o(280));
      var t = e.stateNode;
      t && ((t = no(t)), Ll(e.stateNode, e.type, t));
    }
  }
  function Yu(e) {
    Ir ? (Mr ? Mr.push(e) : (Mr = [e])) : (Ir = e);
  }
  function Xu() {
    if (Ir) {
      var e = Ir,
        t = Mr;
      if (((Mr = Ir = null), Gu(e), t)) for (e = 0; e < t.length; e++) Gu(t[e]);
    }
  }
  function Ju(e, t) {
    return e(t);
  }
  function Zu() {}
  var Dl = !1;
  function ed(e, t, s) {
    if (Dl) return e(t, s);
    Dl = !0;
    try {
      return Ju(e, t, s);
    } finally {
      ((Dl = !1), (Ir !== null || Mr !== null) && (Zu(), Xu()));
    }
  }
  function ks(e, t) {
    var s = e.stateNode;
    if (s === null) return null;
    var i = no(s);
    if (i === null) return null;
    s = i[t];
    e: switch (t) {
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
        ((i = !i.disabled) ||
          ((e = e.type),
          (i = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !i));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (s && typeof s != "function") throw Error(o(231, t, typeof s));
    return s;
  }
  var Ol = !1;
  if (h)
    try {
      var Cs = {};
      (Object.defineProperty(Cs, "passive", {
        get: function () {
          Ol = !0;
        },
      }),
        window.addEventListener("test", Cs, Cs),
        window.removeEventListener("test", Cs, Cs));
    } catch {
      Ol = !1;
    }
  function _y(e, t, s, i, u, f, g, R, D) {
    var K = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(s, K);
    } catch (re) {
      this.onError(re);
    }
  }
  var Es = !1,
    Da = null,
    Oa = !1,
    Il = null,
    Ty = {
      onError: function (e) {
        ((Es = !0), (Da = e));
      },
    };
  function Py(e, t, s, i, u, f, g, R, D) {
    ((Es = !1), (Da = null), _y.apply(Ty, arguments));
  }
  function Ay(e, t, s, i, u, f, g, R, D) {
    if ((Py.apply(this, arguments), Es)) {
      if (Es) {
        var K = Da;
        ((Es = !1), (Da = null));
      } else throw Error(o(198));
      Oa || ((Oa = !0), (Il = K));
    }
  }
  function lr(e) {
    var t = e,
      s = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (s = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? s : null;
  }
  function td(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function nd(e) {
    if (lr(e) !== e) throw Error(o(188));
  }
  function Ly(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = lr(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var s = e, i = t; ; ) {
      var u = s.return;
      if (u === null) break;
      var f = u.alternate;
      if (f === null) {
        if (((i = u.return), i !== null)) {
          s = i;
          continue;
        }
        break;
      }
      if (u.child === f.child) {
        for (f = u.child; f; ) {
          if (f === s) return (nd(u), e);
          if (f === i) return (nd(u), t);
          f = f.sibling;
        }
        throw Error(o(188));
      }
      if (s.return !== i.return) ((s = u), (i = f));
      else {
        for (var g = !1, R = u.child; R; ) {
          if (R === s) {
            ((g = !0), (s = u), (i = f));
            break;
          }
          if (R === i) {
            ((g = !0), (i = u), (s = f));
            break;
          }
          R = R.sibling;
        }
        if (!g) {
          for (R = f.child; R; ) {
            if (R === s) {
              ((g = !0), (s = f), (i = u));
              break;
            }
            if (R === i) {
              ((g = !0), (i = f), (s = u));
              break;
            }
            R = R.sibling;
          }
          if (!g) throw Error(o(189));
        }
      }
      if (s.alternate !== i) throw Error(o(190));
    }
    if (s.tag !== 3) throw Error(o(188));
    return s.stateNode.current === s ? e : t;
  }
  function rd(e) {
    return ((e = Ly(e)), e !== null ? sd(e) : null);
  }
  function sd(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = sd(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ad = a.unstable_scheduleCallback,
    od = a.unstable_cancelCallback,
    Dy = a.unstable_shouldYield,
    Oy = a.unstable_requestPaint,
    Ge = a.unstable_now,
    Iy = a.unstable_getCurrentPriorityLevel,
    Ml = a.unstable_ImmediatePriority,
    ld = a.unstable_UserBlockingPriority,
    Ia = a.unstable_NormalPriority,
    My = a.unstable_LowPriority,
    id = a.unstable_IdlePriority,
    Ma = null,
    hn = null;
  function Fy(e) {
    if (hn && typeof hn.onCommitFiberRoot == "function")
      try {
        hn.onCommitFiberRoot(Ma, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var sn = Math.clz32 ? Math.clz32 : $y,
    zy = Math.log,
    Uy = Math.LN2;
  function $y(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((zy(e) / Uy) | 0)) | 0);
  }
  var Fa = 64,
    za = 4194304;
  function Ns(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Ua(e, t) {
    var s = e.pendingLanes;
    if (s === 0) return 0;
    var i = 0,
      u = e.suspendedLanes,
      f = e.pingedLanes,
      g = s & 268435455;
    if (g !== 0) {
      var R = g & ~u;
      R !== 0 ? (i = Ns(R)) : ((f &= g), f !== 0 && (i = Ns(f)));
    } else ((g = s & ~u), g !== 0 ? (i = Ns(g)) : f !== 0 && (i = Ns(f)));
    if (i === 0) return 0;
    if (
      t !== 0 &&
      t !== i &&
      (t & u) === 0 &&
      ((u = i & -i), (f = t & -t), u >= f || (u === 16 && (f & 4194240) !== 0))
    )
      return t;
    if (((i & 4) !== 0 && (i |= s & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= i; 0 < t; )
        ((s = 31 - sn(t)), (u = 1 << s), (i |= e[s]), (t &= ~u));
    return i;
  }
  function By(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function qy(e, t) {
    for (
      var s = e.suspendedLanes,
        i = e.pingedLanes,
        u = e.expirationTimes,
        f = e.pendingLanes;
      0 < f;
    ) {
      var g = 31 - sn(f),
        R = 1 << g,
        D = u[g];
      (D === -1
        ? ((R & s) === 0 || (R & i) !== 0) && (u[g] = By(R, t))
        : D <= t && (e.expiredLanes |= R),
        (f &= ~R));
    }
  }
  function Fl(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function cd() {
    var e = Fa;
    return ((Fa <<= 1), (Fa & 4194240) === 0 && (Fa = 64), e);
  }
  function zl(e) {
    for (var t = [], s = 0; 31 > s; s++) t.push(e);
    return t;
  }
  function Rs(e, t, s) {
    ((e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - sn(t)),
      (e[t] = s));
  }
  function Hy(e, t) {
    var s = e.pendingLanes & ~t;
    ((e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements));
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < s; ) {
      var u = 31 - sn(s),
        f = 1 << u;
      ((t[u] = 0), (i[u] = -1), (e[u] = -1), (s &= ~f));
    }
  }
  function Ul(e, t) {
    var s = (e.entangledLanes |= t);
    for (e = e.entanglements; s; ) {
      var i = 31 - sn(s),
        u = 1 << i;
      ((u & t) | (e[i] & t) && (e[i] |= t), (s &= ~u));
    }
  }
  var De = 0;
  function ud(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var dd,
    $l,
    fd,
    pd,
    hd,
    Bl = !1,
    $a = [],
    Fn = null,
    zn = null,
    Un = null,
    _s = new Map(),
    Ts = new Map(),
    $n = [],
    Vy =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function md(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Fn = null;
        break;
      case "dragenter":
      case "dragleave":
        zn = null;
        break;
      case "mouseover":
      case "mouseout":
        Un = null;
        break;
      case "pointerover":
      case "pointerout":
        _s.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ts.delete(t.pointerId);
    }
  }
  function Ps(e, t, s, i, u, f) {
    return e === null || e.nativeEvent !== f
      ? ((e = {
          blockedOn: t,
          domEventName: s,
          eventSystemFlags: i,
          nativeEvent: f,
          targetContainers: [u],
        }),
        t !== null && ((t = Vs(t)), t !== null && $l(t)),
        e)
      : ((e.eventSystemFlags |= i),
        (t = e.targetContainers),
        u !== null && t.indexOf(u) === -1 && t.push(u),
        e);
  }
  function Wy(e, t, s, i, u) {
    switch (t) {
      case "focusin":
        return ((Fn = Ps(Fn, e, t, s, i, u)), !0);
      case "dragenter":
        return ((zn = Ps(zn, e, t, s, i, u)), !0);
      case "mouseover":
        return ((Un = Ps(Un, e, t, s, i, u)), !0);
      case "pointerover":
        var f = u.pointerId;
        return (_s.set(f, Ps(_s.get(f) || null, e, t, s, i, u)), !0);
      case "gotpointercapture":
        return (
          (f = u.pointerId),
          Ts.set(f, Ps(Ts.get(f) || null, e, t, s, i, u)),
          !0
        );
    }
    return !1;
  }
  function yd(e) {
    var t = ir(e.target);
    if (t !== null) {
      var s = lr(t);
      if (s !== null) {
        if (((t = s.tag), t === 13)) {
          if (((t = td(s)), t !== null)) {
            ((e.blockedOn = t),
              hd(e.priority, function () {
                fd(s);
              }));
            return;
          }
        } else if (t === 3 && s.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ba(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var s = Hl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (s === null) {
        s = e.nativeEvent;
        var i = new s.constructor(s.type, s);
        ((Pl = i), s.target.dispatchEvent(i), (Pl = null));
      } else return ((t = Vs(s)), t !== null && $l(t), (e.blockedOn = s), !1);
      t.shift();
    }
    return !0;
  }
  function gd(e, t, s) {
    Ba(e) && s.delete(t);
  }
  function Qy() {
    ((Bl = !1),
      Fn !== null && Ba(Fn) && (Fn = null),
      zn !== null && Ba(zn) && (zn = null),
      Un !== null && Ba(Un) && (Un = null),
      _s.forEach(gd),
      Ts.forEach(gd));
  }
  function As(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Bl ||
        ((Bl = !0),
        a.unstable_scheduleCallback(a.unstable_NormalPriority, Qy)));
  }
  function Ls(e) {
    function t(u) {
      return As(u, e);
    }
    if (0 < $a.length) {
      As($a[0], e);
      for (var s = 1; s < $a.length; s++) {
        var i = $a[s];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (
      Fn !== null && As(Fn, e),
        zn !== null && As(zn, e),
        Un !== null && As(Un, e),
        _s.forEach(t),
        Ts.forEach(t),
        s = 0;
      s < $n.length;
      s++
    )
      ((i = $n[s]), i.blockedOn === e && (i.blockedOn = null));
    for (; 0 < $n.length && ((s = $n[0]), s.blockedOn === null); )
      (yd(s), s.blockedOn === null && $n.shift());
  }
  var Fr = O.ReactCurrentBatchConfig,
    qa = !0;
  function Ky(e, t, s, i) {
    var u = De,
      f = Fr.transition;
    Fr.transition = null;
    try {
      ((De = 1), ql(e, t, s, i));
    } finally {
      ((De = u), (Fr.transition = f));
    }
  }
  function Gy(e, t, s, i) {
    var u = De,
      f = Fr.transition;
    Fr.transition = null;
    try {
      ((De = 4), ql(e, t, s, i));
    } finally {
      ((De = u), (Fr.transition = f));
    }
  }
  function ql(e, t, s, i) {
    if (qa) {
      var u = Hl(e, t, s, i);
      if (u === null) (li(e, t, i, Ha, s), md(e, i));
      else if (Wy(u, e, t, s, i)) i.stopPropagation();
      else if ((md(e, i), t & 4 && -1 < Vy.indexOf(e))) {
        for (; u !== null; ) {
          var f = Vs(u);
          if (
            (f !== null && dd(f),
            (f = Hl(e, t, s, i)),
            f === null && li(e, t, i, Ha, s),
            f === u)
          )
            break;
          u = f;
        }
        u !== null && i.stopPropagation();
      } else li(e, t, i, null, s);
    }
  }
  var Ha = null;
  function Hl(e, t, s, i) {
    if (((Ha = null), (e = Al(i)), (e = ir(e)), e !== null))
      if (((t = lr(e)), t === null)) e = null;
      else if (((s = t.tag), s === 13)) {
        if (((e = td(t)), e !== null)) return e;
        e = null;
      } else if (s === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ((Ha = e), null);
  }
  function xd(e) {
    switch (e) {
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
        return 1;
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
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Iy()) {
          case Ml:
            return 1;
          case ld:
            return 4;
          case Ia:
          case My:
            return 16;
          case id:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Bn = null,
    Vl = null,
    Va = null;
  function vd() {
    if (Va) return Va;
    var e,
      t = Vl,
      s = t.length,
      i,
      u = "value" in Bn ? Bn.value : Bn.textContent,
      f = u.length;
    for (e = 0; e < s && t[e] === u[e]; e++);
    var g = s - e;
    for (i = 1; i <= g && t[s - i] === u[f - i]; i++);
    return (Va = u.slice(e, 1 < i ? 1 - i : void 0));
  }
  function Wa(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Qa() {
    return !0;
  }
  function jd() {
    return !1;
  }
  function It(e) {
    function t(s, i, u, f, g) {
      ((this._reactName = s),
        (this._targetInst = u),
        (this.type = i),
        (this.nativeEvent = f),
        (this.target = g),
        (this.currentTarget = null));
      for (var R in e)
        e.hasOwnProperty(R) && ((s = e[R]), (this[R] = s ? s(f) : f[R]));
      return (
        (this.isDefaultPrevented = (
          f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1
        )
          ? Qa
          : jd),
        (this.isPropagationStopped = jd),
        this
      );
    }
    return (
      W(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var s = this.nativeEvent;
          s &&
            (s.preventDefault
              ? s.preventDefault()
              : typeof s.returnValue != "unknown" && (s.returnValue = !1),
            (this.isDefaultPrevented = Qa));
        },
        stopPropagation: function () {
          var s = this.nativeEvent;
          s &&
            (s.stopPropagation
              ? s.stopPropagation()
              : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0),
            (this.isPropagationStopped = Qa));
        },
        persist: function () {},
        isPersistent: Qa,
      }),
      t
    );
  }
  var zr = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Wl = It(zr),
    Ds = W({}, zr, { view: 0, detail: 0 }),
    Yy = It(Ds),
    Ql,
    Kl,
    Os,
    Ka = W({}, Ds, {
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
      getModifierState: Yl,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Os &&
              (Os && e.type === "mousemove"
                ? ((Ql = e.screenX - Os.screenX), (Kl = e.screenY - Os.screenY))
                : (Kl = Ql = 0),
              (Os = e)),
            Ql);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Kl;
      },
    }),
    wd = It(Ka),
    Xy = W({}, Ka, { dataTransfer: 0 }),
    Jy = It(Xy),
    Zy = W({}, Ds, { relatedTarget: 0 }),
    Gl = It(Zy),
    eg = W({}, zr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    tg = It(eg),
    ng = W({}, zr, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    rg = It(ng),
    sg = W({}, zr, { data: 0 }),
    Sd = It(sg),
    ag = {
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
    og = {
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
    lg = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function ig(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = lg[e])
        ? !!t[e]
        : !1;
  }
  function Yl() {
    return ig;
  }
  var cg = W({}, Ds, {
      key: function (e) {
        if (e.key) {
          var t = ag[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Wa(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? og[e.keyCode] || "Unidentified"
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
      getModifierState: Yl,
      charCode: function (e) {
        return e.type === "keypress" ? Wa(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Wa(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    ug = It(cg),
    dg = W({}, Ka, {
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
    bd = It(dg),
    fg = W({}, Ds, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Yl,
    }),
    pg = It(fg),
    hg = W({}, zr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    mg = It(hg),
    yg = W({}, Ka, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    gg = It(yg),
    xg = [9, 13, 27, 32],
    Xl = h && "CompositionEvent" in window,
    Is = null;
  h && "documentMode" in document && (Is = document.documentMode);
  var vg = h && "TextEvent" in window && !Is,
    kd = h && (!Xl || (Is && 8 < Is && 11 >= Is)),
    Cd = " ",
    Ed = !1;
  function Nd(e, t) {
    switch (e) {
      case "keyup":
        return xg.indexOf(t.keyCode) !== -1;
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
  function Rd(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Ur = !1;
  function jg(e, t) {
    switch (e) {
      case "compositionend":
        return Rd(t);
      case "keypress":
        return t.which !== 32 ? null : ((Ed = !0), Cd);
      case "textInput":
        return ((e = t.data), e === Cd && Ed ? null : e);
      default:
        return null;
    }
  }
  function wg(e, t) {
    if (Ur)
      return e === "compositionend" || (!Xl && Nd(e, t))
        ? ((e = vd()), (Va = Vl = Bn = null), (Ur = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return kd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Sg = {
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
  function _d(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Sg[e.type] : t === "textarea";
  }
  function Td(e, t, s, i) {
    (Yu(i),
      (t = Za(t, "onChange")),
      0 < t.length &&
        ((s = new Wl("onChange", "change", null, s, i)),
        e.push({ event: s, listeners: t })));
  }
  var Ms = null,
    Fs = null;
  function bg(e) {
    Kd(e, 0);
  }
  function Ga(e) {
    var t = Vr(e);
    if (Re(t)) return e;
  }
  function kg(e, t) {
    if (e === "change") return t;
  }
  var Pd = !1;
  if (h) {
    var Jl;
    if (h) {
      var Zl = "oninput" in document;
      if (!Zl) {
        var Ad = document.createElement("div");
        (Ad.setAttribute("oninput", "return;"),
          (Zl = typeof Ad.oninput == "function"));
      }
      Jl = Zl;
    } else Jl = !1;
    Pd = Jl && (!document.documentMode || 9 < document.documentMode);
  }
  function Ld() {
    Ms && (Ms.detachEvent("onpropertychange", Dd), (Fs = Ms = null));
  }
  function Dd(e) {
    if (e.propertyName === "value" && Ga(Fs)) {
      var t = [];
      (Td(t, Fs, e, Al(e)), ed(bg, t));
    }
  }
  function Cg(e, t, s) {
    e === "focusin"
      ? (Ld(), (Ms = t), (Fs = s), Ms.attachEvent("onpropertychange", Dd))
      : e === "focusout" && Ld();
  }
  function Eg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ga(Fs);
  }
  function Ng(e, t) {
    if (e === "click") return Ga(t);
  }
  function Rg(e, t) {
    if (e === "input" || e === "change") return Ga(t);
  }
  function _g(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var an = typeof Object.is == "function" ? Object.is : _g;
  function zs(e, t) {
    if (an(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var s = Object.keys(e),
      i = Object.keys(t);
    if (s.length !== i.length) return !1;
    for (i = 0; i < s.length; i++) {
      var u = s[i];
      if (!y.call(t, u) || !an(e[u], t[u])) return !1;
    }
    return !0;
  }
  function Od(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Id(e, t) {
    var s = Od(e);
    e = 0;
    for (var i; s; ) {
      if (s.nodeType === 3) {
        if (((i = e + s.textContent.length), e <= t && i >= t))
          return { node: s, offset: t - e };
        e = i;
      }
      e: {
        for (; s; ) {
          if (s.nextSibling) {
            s = s.nextSibling;
            break e;
          }
          s = s.parentNode;
        }
        s = void 0;
      }
      s = Od(s);
    }
  }
  function Md(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Md(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Fd() {
    for (var e = window, t = te(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var s = typeof t.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) e = t.contentWindow;
      else break;
      t = te(e.document);
    }
    return t;
  }
  function ei(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function Tg(e) {
    var t = Fd(),
      s = e.focusedElem,
      i = e.selectionRange;
    if (
      t !== s &&
      s &&
      s.ownerDocument &&
      Md(s.ownerDocument.documentElement, s)
    ) {
      if (i !== null && ei(s)) {
        if (
          ((t = i.start),
          (e = i.end),
          e === void 0 && (e = t),
          "selectionStart" in s)
        )
          ((s.selectionStart = t),
            (s.selectionEnd = Math.min(e, s.value.length)));
        else if (
          ((e = ((t = s.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var u = s.textContent.length,
            f = Math.min(i.start, u);
          ((i = i.end === void 0 ? f : Math.min(i.end, u)),
            !e.extend && f > i && ((u = i), (i = f), (f = u)),
            (u = Id(s, f)));
          var g = Id(s, i);
          u &&
            g &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== u.node ||
              e.anchorOffset !== u.offset ||
              e.focusNode !== g.node ||
              e.focusOffset !== g.offset) &&
            ((t = t.createRange()),
            t.setStart(u.node, u.offset),
            e.removeAllRanges(),
            f > i
              ? (e.addRange(t), e.extend(g.node, g.offset))
              : (t.setEnd(g.node, g.offset), e.addRange(t)));
        }
      }
      for (t = [], e = s; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof s.focus == "function" && s.focus(), s = 0; s < t.length; s++)
        ((e = t[s]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var Pg = h && "documentMode" in document && 11 >= document.documentMode,
    $r = null,
    ti = null,
    Us = null,
    ni = !1;
  function zd(e, t, s) {
    var i =
      s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    ni ||
      $r == null ||
      $r !== te(i) ||
      ((i = $r),
      "selectionStart" in i && ei(i)
        ? (i = { start: i.selectionStart, end: i.selectionEnd })
        : ((i = (
            (i.ownerDocument && i.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (i = {
            anchorNode: i.anchorNode,
            anchorOffset: i.anchorOffset,
            focusNode: i.focusNode,
            focusOffset: i.focusOffset,
          })),
      (Us && zs(Us, i)) ||
        ((Us = i),
        (i = Za(ti, "onSelect")),
        0 < i.length &&
          ((t = new Wl("onSelect", "select", null, t, s)),
          e.push({ event: t, listeners: i }),
          (t.target = $r))));
  }
  function Ya(e, t) {
    var s = {};
    return (
      (s[e.toLowerCase()] = t.toLowerCase()),
      (s["Webkit" + e] = "webkit" + t),
      (s["Moz" + e] = "moz" + t),
      s
    );
  }
  var Br = {
      animationend: Ya("Animation", "AnimationEnd"),
      animationiteration: Ya("Animation", "AnimationIteration"),
      animationstart: Ya("Animation", "AnimationStart"),
      transitionend: Ya("Transition", "TransitionEnd"),
    },
    ri = {},
    Ud = {};
  h &&
    ((Ud = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Br.animationend.animation,
      delete Br.animationiteration.animation,
      delete Br.animationstart.animation),
    "TransitionEvent" in window || delete Br.transitionend.transition);
  function Xa(e) {
    if (ri[e]) return ri[e];
    if (!Br[e]) return e;
    var t = Br[e],
      s;
    for (s in t) if (t.hasOwnProperty(s) && s in Ud) return (ri[e] = t[s]);
    return e;
  }
  var $d = Xa("animationend"),
    Bd = Xa("animationiteration"),
    qd = Xa("animationstart"),
    Hd = Xa("transitionend"),
    Vd = new Map(),
    Wd =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function qn(e, t) {
    (Vd.set(e, t), d(t, [e]));
  }
  for (var si = 0; si < Wd.length; si++) {
    var ai = Wd[si],
      Ag = ai.toLowerCase(),
      Lg = ai[0].toUpperCase() + ai.slice(1);
    qn(Ag, "on" + Lg);
  }
  (qn($d, "onAnimationEnd"),
    qn(Bd, "onAnimationIteration"),
    qn(qd, "onAnimationStart"),
    qn("dblclick", "onDoubleClick"),
    qn("focusin", "onFocus"),
    qn("focusout", "onBlur"),
    qn(Hd, "onTransitionEnd"),
    p("onMouseEnter", ["mouseout", "mouseover"]),
    p("onMouseLeave", ["mouseout", "mouseover"]),
    p("onPointerEnter", ["pointerout", "pointerover"]),
    p("onPointerLeave", ["pointerout", "pointerover"]),
    d(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    d(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    d(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    d(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    d(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var $s =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Dg = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat($s),
    );
  function Qd(e, t, s) {
    var i = e.type || "unknown-event";
    ((e.currentTarget = s), Ay(i, t, void 0, e), (e.currentTarget = null));
  }
  function Kd(e, t) {
    t = (t & 4) !== 0;
    for (var s = 0; s < e.length; s++) {
      var i = e[s],
        u = i.event;
      i = i.listeners;
      e: {
        var f = void 0;
        if (t)
          for (var g = i.length - 1; 0 <= g; g--) {
            var R = i[g],
              D = R.instance,
              K = R.currentTarget;
            if (((R = R.listener), D !== f && u.isPropagationStopped()))
              break e;
            (Qd(u, R, K), (f = D));
          }
        else
          for (g = 0; g < i.length; g++) {
            if (
              ((R = i[g]),
              (D = R.instance),
              (K = R.currentTarget),
              (R = R.listener),
              D !== f && u.isPropagationStopped())
            )
              break e;
            (Qd(u, R, K), (f = D));
          }
      }
    }
    if (Oa) throw ((e = Il), (Oa = !1), (Il = null), e);
  }
  function ze(e, t) {
    var s = t[pi];
    s === void 0 && (s = t[pi] = new Set());
    var i = e + "__bubble";
    s.has(i) || (Gd(t, e, 2, !1), s.add(i));
  }
  function oi(e, t, s) {
    var i = 0;
    (t && (i |= 4), Gd(s, e, i, t));
  }
  var Ja = "_reactListening" + Math.random().toString(36).slice(2);
  function Bs(e) {
    if (!e[Ja]) {
      ((e[Ja] = !0),
        l.forEach(function (s) {
          s !== "selectionchange" && (Dg.has(s) || oi(s, !1, e), oi(s, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ja] || ((t[Ja] = !0), oi("selectionchange", !1, t));
    }
  }
  function Gd(e, t, s, i) {
    switch (xd(t)) {
      case 1:
        var u = Ky;
        break;
      case 4:
        u = Gy;
        break;
      default:
        u = ql;
    }
    ((s = u.bind(null, t, s, e)),
      (u = void 0),
      !Ol ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (u = !0),
      i
        ? u !== void 0
          ? e.addEventListener(t, s, { capture: !0, passive: u })
          : e.addEventListener(t, s, !0)
        : u !== void 0
          ? e.addEventListener(t, s, { passive: u })
          : e.addEventListener(t, s, !1));
  }
  function li(e, t, s, i, u) {
    var f = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (;;) {
        if (i === null) return;
        var g = i.tag;
        if (g === 3 || g === 4) {
          var R = i.stateNode.containerInfo;
          if (R === u || (R.nodeType === 8 && R.parentNode === u)) break;
          if (g === 4)
            for (g = i.return; g !== null; ) {
              var D = g.tag;
              if (
                (D === 3 || D === 4) &&
                ((D = g.stateNode.containerInfo),
                D === u || (D.nodeType === 8 && D.parentNode === u))
              )
                return;
              g = g.return;
            }
          for (; R !== null; ) {
            if (((g = ir(R)), g === null)) return;
            if (((D = g.tag), D === 5 || D === 6)) {
              i = f = g;
              continue e;
            }
            R = R.parentNode;
          }
        }
        i = i.return;
      }
    ed(function () {
      var K = f,
        re = Al(s),
        oe = [];
      e: {
        var ne = Vd.get(e);
        if (ne !== void 0) {
          var he = Wl,
            ye = e;
          switch (e) {
            case "keypress":
              if (Wa(s) === 0) break e;
            case "keydown":
            case "keyup":
              he = ug;
              break;
            case "focusin":
              ((ye = "focus"), (he = Gl));
              break;
            case "focusout":
              ((ye = "blur"), (he = Gl));
              break;
            case "beforeblur":
            case "afterblur":
              he = Gl;
              break;
            case "click":
              if (s.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              he = wd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              he = Jy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              he = pg;
              break;
            case $d:
            case Bd:
            case qd:
              he = tg;
              break;
            case Hd:
              he = mg;
              break;
            case "scroll":
              he = Yy;
              break;
            case "wheel":
              he = gg;
              break;
            case "copy":
            case "cut":
            case "paste":
              he = rg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              he = bd;
          }
          var ge = (t & 4) !== 0,
            Ye = !ge && e === "scroll",
            B = ge ? (ne !== null ? ne + "Capture" : null) : ne;
          ge = [];
          for (var M = K, H; M !== null; ) {
            H = M;
            var ie = H.stateNode;
            if (
              (H.tag === 5 &&
                ie !== null &&
                ((H = ie),
                B !== null &&
                  ((ie = ks(M, B)), ie != null && ge.push(qs(M, ie, H)))),
              Ye)
            )
              break;
            M = M.return;
          }
          0 < ge.length &&
            ((ne = new he(ne, ye, null, s, re)),
            oe.push({ event: ne, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((ne = e === "mouseover" || e === "pointerover"),
            (he = e === "mouseout" || e === "pointerout"),
            ne &&
              s !== Pl &&
              (ye = s.relatedTarget || s.fromElement) &&
              (ir(ye) || ye[Cn]))
          )
            break e;
          if (
            (he || ne) &&
            ((ne =
              re.window === re
                ? re
                : (ne = re.ownerDocument)
                  ? ne.defaultView || ne.parentWindow
                  : window),
            he
              ? ((ye = s.relatedTarget || s.toElement),
                (he = K),
                (ye = ye ? ir(ye) : null),
                ye !== null &&
                  ((Ye = lr(ye)),
                  ye !== Ye || (ye.tag !== 5 && ye.tag !== 6)) &&
                  (ye = null))
              : ((he = null), (ye = K)),
            he !== ye)
          ) {
            if (
              ((ge = wd),
              (ie = "onMouseLeave"),
              (B = "onMouseEnter"),
              (M = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((ge = bd),
                (ie = "onPointerLeave"),
                (B = "onPointerEnter"),
                (M = "pointer")),
              (Ye = he == null ? ne : Vr(he)),
              (H = ye == null ? ne : Vr(ye)),
              (ne = new ge(ie, M + "leave", he, s, re)),
              (ne.target = Ye),
              (ne.relatedTarget = H),
              (ie = null),
              ir(re) === K &&
                ((ge = new ge(B, M + "enter", ye, s, re)),
                (ge.target = H),
                (ge.relatedTarget = Ye),
                (ie = ge)),
              (Ye = ie),
              he && ye)
            )
              t: {
                for (ge = he, B = ye, M = 0, H = ge; H; H = qr(H)) M++;
                for (H = 0, ie = B; ie; ie = qr(ie)) H++;
                for (; 0 < M - H; ) ((ge = qr(ge)), M--);
                for (; 0 < H - M; ) ((B = qr(B)), H--);
                for (; M--; ) {
                  if (ge === B || (B !== null && ge === B.alternate)) break t;
                  ((ge = qr(ge)), (B = qr(B)));
                }
                ge = null;
              }
            else ge = null;
            (he !== null && Yd(oe, ne, he, ge, !1),
              ye !== null && Ye !== null && Yd(oe, Ye, ye, ge, !0));
          }
        }
        e: {
          if (
            ((ne = K ? Vr(K) : window),
            (he = ne.nodeName && ne.nodeName.toLowerCase()),
            he === "select" || (he === "input" && ne.type === "file"))
          )
            var xe = kg;
          else if (_d(ne))
            if (Pd) xe = Rg;
            else {
              xe = Eg;
              var je = Cg;
            }
          else
            (he = ne.nodeName) &&
              he.toLowerCase() === "input" &&
              (ne.type === "checkbox" || ne.type === "radio") &&
              (xe = Ng);
          if (xe && (xe = xe(e, K))) {
            Td(oe, xe, s, re);
            break e;
          }
          (je && je(e, ne, K),
            e === "focusout" &&
              (je = ne._wrapperState) &&
              je.controlled &&
              ne.type === "number" &&
              qe(ne, "number", ne.value));
        }
        switch (((je = K ? Vr(K) : window), e)) {
          case "focusin":
            (_d(je) || je.contentEditable === "true") &&
              (($r = je), (ti = K), (Us = null));
            break;
          case "focusout":
            Us = ti = $r = null;
            break;
          case "mousedown":
            ni = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((ni = !1), zd(oe, s, re));
            break;
          case "selectionchange":
            if (Pg) break;
          case "keydown":
          case "keyup":
            zd(oe, s, re);
        }
        var we;
        if (Xl)
          e: {
            switch (e) {
              case "compositionstart":
                var ke = "onCompositionStart";
                break e;
              case "compositionend":
                ke = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ke = "onCompositionUpdate";
                break e;
            }
            ke = void 0;
          }
        else
          Ur
            ? Nd(e, s) && (ke = "onCompositionEnd")
            : e === "keydown" &&
              s.keyCode === 229 &&
              (ke = "onCompositionStart");
        (ke &&
          (kd &&
            s.locale !== "ko" &&
            (Ur || ke !== "onCompositionStart"
              ? ke === "onCompositionEnd" && Ur && (we = vd())
              : ((Bn = re),
                (Vl = "value" in Bn ? Bn.value : Bn.textContent),
                (Ur = !0))),
          (je = Za(K, ke)),
          0 < je.length &&
            ((ke = new Sd(ke, e, null, s, re)),
            oe.push({ event: ke, listeners: je }),
            we
              ? (ke.data = we)
              : ((we = Rd(s)), we !== null && (ke.data = we)))),
          (we = vg ? jg(e, s) : wg(e, s)) &&
            ((K = Za(K, "onBeforeInput")),
            0 < K.length &&
              ((re = new Sd("onBeforeInput", "beforeinput", null, s, re)),
              oe.push({ event: re, listeners: K }),
              (re.data = we))));
      }
      Kd(oe, t);
    });
  }
  function qs(e, t, s) {
    return { instance: e, listener: t, currentTarget: s };
  }
  function Za(e, t) {
    for (var s = t + "Capture", i = []; e !== null; ) {
      var u = e,
        f = u.stateNode;
      (u.tag === 5 &&
        f !== null &&
        ((u = f),
        (f = ks(e, s)),
        f != null && i.unshift(qs(e, f, u)),
        (f = ks(e, t)),
        f != null && i.push(qs(e, f, u))),
        (e = e.return));
    }
    return i;
  }
  function qr(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Yd(e, t, s, i, u) {
    for (var f = t._reactName, g = []; s !== null && s !== i; ) {
      var R = s,
        D = R.alternate,
        K = R.stateNode;
      if (D !== null && D === i) break;
      (R.tag === 5 &&
        K !== null &&
        ((R = K),
        u
          ? ((D = ks(s, f)), D != null && g.unshift(qs(s, D, R)))
          : u || ((D = ks(s, f)), D != null && g.push(qs(s, D, R)))),
        (s = s.return));
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var Og = /\r\n?/g,
    Ig = /\u0000|\uFFFD/g;
  function Xd(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Og,
        `
`,
      )
      .replace(Ig, "");
  }
  function eo(e, t, s) {
    if (((t = Xd(t)), Xd(e) !== t && s)) throw Error(o(425));
  }
  function to() {}
  var ii = null,
    ci = null;
  function ui(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var di = typeof setTimeout == "function" ? setTimeout : void 0,
    Mg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Jd = typeof Promise == "function" ? Promise : void 0,
    Fg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Jd < "u"
          ? function (e) {
              return Jd.resolve(null).then(e).catch(zg);
            }
          : di;
  function zg(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function fi(e, t) {
    var s = t,
      i = 0;
    do {
      var u = s.nextSibling;
      if ((e.removeChild(s), u && u.nodeType === 8))
        if (((s = u.data), s === "/$")) {
          if (i === 0) {
            (e.removeChild(u), Ls(t));
            return;
          }
          i--;
        } else (s !== "$" && s !== "$?" && s !== "$!") || i++;
      s = u;
    } while (s);
    Ls(t);
  }
  function Hn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Zd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var s = e.data;
        if (s === "$" || s === "$!" || s === "$?") {
          if (t === 0) return e;
          t--;
        } else s === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Hr = Math.random().toString(36).slice(2),
    mn = "__reactFiber$" + Hr,
    Hs = "__reactProps$" + Hr,
    Cn = "__reactContainer$" + Hr,
    pi = "__reactEvents$" + Hr,
    Ug = "__reactListeners$" + Hr,
    $g = "__reactHandles$" + Hr;
  function ir(e) {
    var t = e[mn];
    if (t) return t;
    for (var s = e.parentNode; s; ) {
      if ((t = s[Cn] || s[mn])) {
        if (
          ((s = t.alternate),
          t.child !== null || (s !== null && s.child !== null))
        )
          for (e = Zd(e); e !== null; ) {
            if ((s = e[mn])) return s;
            e = Zd(e);
          }
        return t;
      }
      ((e = s), (s = e.parentNode));
    }
    return null;
  }
  function Vs(e) {
    return (
      (e = e[mn] || e[Cn]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function Vr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function no(e) {
    return e[Hs] || null;
  }
  var hi = [],
    Wr = -1;
  function Vn(e) {
    return { current: e };
  }
  function Ue(e) {
    0 > Wr || ((e.current = hi[Wr]), (hi[Wr] = null), Wr--);
  }
  function Fe(e, t) {
    (Wr++, (hi[Wr] = e.current), (e.current = t));
  }
  var Wn = {},
    ht = Vn(Wn),
    Et = Vn(!1),
    cr = Wn;
  function Qr(e, t) {
    var s = e.type.contextTypes;
    if (!s) return Wn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t)
      return i.__reactInternalMemoizedMaskedChildContext;
    var u = {},
      f;
    for (f in s) u[f] = t[f];
    return (
      i &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = u)),
      u
    );
  }
  function Nt(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function ro() {
    (Ue(Et), Ue(ht));
  }
  function ef(e, t, s) {
    if (ht.current !== Wn) throw Error(o(168));
    (Fe(ht, t), Fe(Et, s));
  }
  function tf(e, t, s) {
    var i = e.stateNode;
    if (((t = t.childContextTypes), typeof i.getChildContext != "function"))
      return s;
    i = i.getChildContext();
    for (var u in i) if (!(u in t)) throw Error(o(108, se(e) || "Unknown", u));
    return W({}, s, i);
  }
  function so(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Wn),
      (cr = ht.current),
      Fe(ht, e),
      Fe(Et, Et.current),
      !0
    );
  }
  function nf(e, t, s) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    (s
      ? ((e = tf(e, t, cr)),
        (i.__reactInternalMemoizedMergedChildContext = e),
        Ue(Et),
        Ue(ht),
        Fe(ht, e))
      : Ue(Et),
      Fe(Et, s));
  }
  var En = null,
    ao = !1,
    mi = !1;
  function rf(e) {
    En === null ? (En = [e]) : En.push(e);
  }
  function Bg(e) {
    ((ao = !0), rf(e));
  }
  function Qn() {
    if (!mi && En !== null) {
      mi = !0;
      var e = 0,
        t = De;
      try {
        var s = En;
        for (De = 1; e < s.length; e++) {
          var i = s[e];
          do i = i(!0);
          while (i !== null);
        }
        ((En = null), (ao = !1));
      } catch (u) {
        throw (En !== null && (En = En.slice(e + 1)), ad(Ml, Qn), u);
      } finally {
        ((De = t), (mi = !1));
      }
    }
    return null;
  }
  var Kr = [],
    Gr = 0,
    oo = null,
    lo = 0,
    Ht = [],
    Vt = 0,
    ur = null,
    Nn = 1,
    Rn = "";
  function dr(e, t) {
    ((Kr[Gr++] = lo), (Kr[Gr++] = oo), (oo = e), (lo = t));
  }
  function sf(e, t, s) {
    ((Ht[Vt++] = Nn), (Ht[Vt++] = Rn), (Ht[Vt++] = ur), (ur = e));
    var i = Nn;
    e = Rn;
    var u = 32 - sn(i) - 1;
    ((i &= ~(1 << u)), (s += 1));
    var f = 32 - sn(t) + u;
    if (30 < f) {
      var g = u - (u % 5);
      ((f = (i & ((1 << g) - 1)).toString(32)),
        (i >>= g),
        (u -= g),
        (Nn = (1 << (32 - sn(t) + u)) | (s << u) | i),
        (Rn = f + e));
    } else ((Nn = (1 << f) | (s << u) | i), (Rn = e));
  }
  function yi(e) {
    e.return !== null && (dr(e, 1), sf(e, 1, 0));
  }
  function gi(e) {
    for (; e === oo; )
      ((oo = Kr[--Gr]), (Kr[Gr] = null), (lo = Kr[--Gr]), (Kr[Gr] = null));
    for (; e === ur; )
      ((ur = Ht[--Vt]),
        (Ht[Vt] = null),
        (Rn = Ht[--Vt]),
        (Ht[Vt] = null),
        (Nn = Ht[--Vt]),
        (Ht[Vt] = null));
  }
  var Mt = null,
    Ft = null,
    $e = !1,
    on = null;
  function af(e, t) {
    var s = Gt(5, null, null, 0);
    ((s.elementType = "DELETED"),
      (s.stateNode = t),
      (s.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [s]), (e.flags |= 16)) : t.push(s));
  }
  function of(e, t) {
    switch (e.tag) {
      case 5:
        var s = e.type;
        return (
          (t =
            t.nodeType !== 1 || s.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (Mt = e), (Ft = Hn(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (Mt = e), (Ft = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((s = ur !== null ? { id: Nn, overflow: Rn } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: s,
                retryLane: 1073741824,
              }),
              (s = Gt(18, null, null, 0)),
              (s.stateNode = t),
              (s.return = e),
              (e.child = s),
              (Mt = e),
              (Ft = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function xi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function vi(e) {
    if ($e) {
      var t = Ft;
      if (t) {
        var s = t;
        if (!of(e, t)) {
          if (xi(e)) throw Error(o(418));
          t = Hn(s.nextSibling);
          var i = Mt;
          t && of(e, t)
            ? af(i, s)
            : ((e.flags = (e.flags & -4097) | 2), ($e = !1), (Mt = e));
        }
      } else {
        if (xi(e)) throw Error(o(418));
        ((e.flags = (e.flags & -4097) | 2), ($e = !1), (Mt = e));
      }
    }
  }
  function lf(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    Mt = e;
  }
  function io(e) {
    if (e !== Mt) return !1;
    if (!$e) return (lf(e), ($e = !0), !1);
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !ui(e.type, e.memoizedProps))),
      t && (t = Ft))
    ) {
      if (xi(e)) throw (cf(), Error(o(418)));
      for (; t; ) (af(e, t), (t = Hn(t.nextSibling)));
    }
    if ((lf(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var s = e.data;
            if (s === "/$") {
              if (t === 0) {
                Ft = Hn(e.nextSibling);
                break e;
              }
              t--;
            } else (s !== "$" && s !== "$!" && s !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        Ft = null;
      }
    } else Ft = Mt ? Hn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cf() {
    for (var e = Ft; e; ) e = Hn(e.nextSibling);
  }
  function Yr() {
    ((Ft = Mt = null), ($e = !1));
  }
  function ji(e) {
    on === null ? (on = [e]) : on.push(e);
  }
  var qg = O.ReactCurrentBatchConfig;
  function Ws(e, t, s) {
    if (
      ((e = s.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (s._owner) {
        if (((s = s._owner), s)) {
          if (s.tag !== 1) throw Error(o(309));
          var i = s.stateNode;
        }
        if (!i) throw Error(o(147, e));
        var u = i,
          f = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === f
          ? t.ref
          : ((t = function (g) {
              var R = u.refs;
              g === null ? delete R[f] : (R[f] = g);
            }),
            (t._stringRef = f),
            t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!s._owner) throw Error(o(290, e));
    }
    return e;
  }
  function co(e, t) {
    throw (
      (e = Object.prototype.toString.call(t)),
      Error(
        o(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function uf(e) {
    var t = e._init;
    return t(e._payload);
  }
  function df(e) {
    function t(B, M) {
      if (e) {
        var H = B.deletions;
        H === null ? ((B.deletions = [M]), (B.flags |= 16)) : H.push(M);
      }
    }
    function s(B, M) {
      if (!e) return null;
      for (; M !== null; ) (t(B, M), (M = M.sibling));
      return null;
    }
    function i(B, M) {
      for (B = new Map(); M !== null; )
        (M.key !== null ? B.set(M.key, M) : B.set(M.index, M), (M = M.sibling));
      return B;
    }
    function u(B, M) {
      return ((B = tr(B, M)), (B.index = 0), (B.sibling = null), B);
    }
    function f(B, M, H) {
      return (
        (B.index = H),
        e
          ? ((H = B.alternate),
            H !== null
              ? ((H = H.index), H < M ? ((B.flags |= 2), M) : H)
              : ((B.flags |= 2), M))
          : ((B.flags |= 1048576), M)
      );
    }
    function g(B) {
      return (e && B.alternate === null && (B.flags |= 2), B);
    }
    function R(B, M, H, ie) {
      return M === null || M.tag !== 6
        ? ((M = dc(H, B.mode, ie)), (M.return = B), M)
        : ((M = u(M, H)), (M.return = B), M);
    }
    function D(B, M, H, ie) {
      var xe = H.type;
      return xe === U
        ? re(B, M, H.props.children, ie, H.key)
        : M !== null &&
            (M.elementType === xe ||
              (typeof xe == "object" &&
                xe !== null &&
                xe.$$typeof === Q &&
                uf(xe) === M.type))
          ? ((ie = u(M, H.props)), (ie.ref = Ws(B, M, H)), (ie.return = B), ie)
          : ((ie = Do(H.type, H.key, H.props, null, B.mode, ie)),
            (ie.ref = Ws(B, M, H)),
            (ie.return = B),
            ie);
    }
    function K(B, M, H, ie) {
      return M === null ||
        M.tag !== 4 ||
        M.stateNode.containerInfo !== H.containerInfo ||
        M.stateNode.implementation !== H.implementation
        ? ((M = fc(H, B.mode, ie)), (M.return = B), M)
        : ((M = u(M, H.children || [])), (M.return = B), M);
    }
    function re(B, M, H, ie, xe) {
      return M === null || M.tag !== 7
        ? ((M = vr(H, B.mode, ie, xe)), (M.return = B), M)
        : ((M = u(M, H)), (M.return = B), M);
    }
    function oe(B, M, H) {
      if ((typeof M == "string" && M !== "") || typeof M == "number")
        return ((M = dc("" + M, B.mode, H)), (M.return = B), M);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case A:
            return (
              (H = Do(M.type, M.key, M.props, null, B.mode, H)),
              (H.ref = Ws(B, null, M)),
              (H.return = B),
              H
            );
          case z:
            return ((M = fc(M, B.mode, H)), (M.return = B), M);
          case Q:
            var ie = M._init;
            return oe(B, ie(M._payload), H);
        }
        if (lt(M) || q(M))
          return ((M = vr(M, B.mode, H, null)), (M.return = B), M);
        co(B, M);
      }
      return null;
    }
    function ne(B, M, H, ie) {
      var xe = M !== null ? M.key : null;
      if ((typeof H == "string" && H !== "") || typeof H == "number")
        return xe !== null ? null : R(B, M, "" + H, ie);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case A:
            return H.key === xe ? D(B, M, H, ie) : null;
          case z:
            return H.key === xe ? K(B, M, H, ie) : null;
          case Q:
            return ((xe = H._init), ne(B, M, xe(H._payload), ie));
        }
        if (lt(H) || q(H)) return xe !== null ? null : re(B, M, H, ie, null);
        co(B, H);
      }
      return null;
    }
    function he(B, M, H, ie, xe) {
      if ((typeof ie == "string" && ie !== "") || typeof ie == "number")
        return ((B = B.get(H) || null), R(M, B, "" + ie, xe));
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case A:
            return (
              (B = B.get(ie.key === null ? H : ie.key) || null),
              D(M, B, ie, xe)
            );
          case z:
            return (
              (B = B.get(ie.key === null ? H : ie.key) || null),
              K(M, B, ie, xe)
            );
          case Q:
            var je = ie._init;
            return he(B, M, H, je(ie._payload), xe);
        }
        if (lt(ie) || q(ie))
          return ((B = B.get(H) || null), re(M, B, ie, xe, null));
        co(M, ie);
      }
      return null;
    }
    function ye(B, M, H, ie) {
      for (
        var xe = null, je = null, we = M, ke = (M = 0), at = null;
        we !== null && ke < H.length;
        ke++
      ) {
        we.index > ke ? ((at = we), (we = null)) : (at = we.sibling);
        var Te = ne(B, we, H[ke], ie);
        if (Te === null) {
          we === null && (we = at);
          break;
        }
        (e && we && Te.alternate === null && t(B, we),
          (M = f(Te, M, ke)),
          je === null ? (xe = Te) : (je.sibling = Te),
          (je = Te),
          (we = at));
      }
      if (ke === H.length) return (s(B, we), $e && dr(B, ke), xe);
      if (we === null) {
        for (; ke < H.length; ke++)
          ((we = oe(B, H[ke], ie)),
            we !== null &&
              ((M = f(we, M, ke)),
              je === null ? (xe = we) : (je.sibling = we),
              (je = we)));
        return ($e && dr(B, ke), xe);
      }
      for (we = i(B, we); ke < H.length; ke++)
        ((at = he(we, B, ke, H[ke], ie)),
          at !== null &&
            (e &&
              at.alternate !== null &&
              we.delete(at.key === null ? ke : at.key),
            (M = f(at, M, ke)),
            je === null ? (xe = at) : (je.sibling = at),
            (je = at)));
      return (
        e &&
          we.forEach(function (nr) {
            return t(B, nr);
          }),
        $e && dr(B, ke),
        xe
      );
    }
    function ge(B, M, H, ie) {
      var xe = q(H);
      if (typeof xe != "function") throw Error(o(150));
      if (((H = xe.call(H)), H == null)) throw Error(o(151));
      for (
        var je = (xe = null), we = M, ke = (M = 0), at = null, Te = H.next();
        we !== null && !Te.done;
        ke++, Te = H.next()
      ) {
        we.index > ke ? ((at = we), (we = null)) : (at = we.sibling);
        var nr = ne(B, we, Te.value, ie);
        if (nr === null) {
          we === null && (we = at);
          break;
        }
        (e && we && nr.alternate === null && t(B, we),
          (M = f(nr, M, ke)),
          je === null ? (xe = nr) : (je.sibling = nr),
          (je = nr),
          (we = at));
      }
      if (Te.done) return (s(B, we), $e && dr(B, ke), xe);
      if (we === null) {
        for (; !Te.done; ke++, Te = H.next())
          ((Te = oe(B, Te.value, ie)),
            Te !== null &&
              ((M = f(Te, M, ke)),
              je === null ? (xe = Te) : (je.sibling = Te),
              (je = Te)));
        return ($e && dr(B, ke), xe);
      }
      for (we = i(B, we); !Te.done; ke++, Te = H.next())
        ((Te = he(we, B, ke, Te.value, ie)),
          Te !== null &&
            (e &&
              Te.alternate !== null &&
              we.delete(Te.key === null ? ke : Te.key),
            (M = f(Te, M, ke)),
            je === null ? (xe = Te) : (je.sibling = Te),
            (je = Te)));
      return (
        e &&
          we.forEach(function (Sx) {
            return t(B, Sx);
          }),
        $e && dr(B, ke),
        xe
      );
    }
    function Ye(B, M, H, ie) {
      if (
        (typeof H == "object" &&
          H !== null &&
          H.type === U &&
          H.key === null &&
          (H = H.props.children),
        typeof H == "object" && H !== null)
      ) {
        switch (H.$$typeof) {
          case A:
            e: {
              for (var xe = H.key, je = M; je !== null; ) {
                if (je.key === xe) {
                  if (((xe = H.type), xe === U)) {
                    if (je.tag === 7) {
                      (s(B, je.sibling),
                        (M = u(je, H.props.children)),
                        (M.return = B),
                        (B = M));
                      break e;
                    }
                  } else if (
                    je.elementType === xe ||
                    (typeof xe == "object" &&
                      xe !== null &&
                      xe.$$typeof === Q &&
                      uf(xe) === je.type)
                  ) {
                    (s(B, je.sibling),
                      (M = u(je, H.props)),
                      (M.ref = Ws(B, je, H)),
                      (M.return = B),
                      (B = M));
                    break e;
                  }
                  s(B, je);
                  break;
                } else t(B, je);
                je = je.sibling;
              }
              H.type === U
                ? ((M = vr(H.props.children, B.mode, ie, H.key)),
                  (M.return = B),
                  (B = M))
                : ((ie = Do(H.type, H.key, H.props, null, B.mode, ie)),
                  (ie.ref = Ws(B, M, H)),
                  (ie.return = B),
                  (B = ie));
            }
            return g(B);
          case z:
            e: {
              for (je = H.key; M !== null; ) {
                if (M.key === je)
                  if (
                    M.tag === 4 &&
                    M.stateNode.containerInfo === H.containerInfo &&
                    M.stateNode.implementation === H.implementation
                  ) {
                    (s(B, M.sibling),
                      (M = u(M, H.children || [])),
                      (M.return = B),
                      (B = M));
                    break e;
                  } else {
                    s(B, M);
                    break;
                  }
                else t(B, M);
                M = M.sibling;
              }
              ((M = fc(H, B.mode, ie)), (M.return = B), (B = M));
            }
            return g(B);
          case Q:
            return ((je = H._init), Ye(B, M, je(H._payload), ie));
        }
        if (lt(H)) return ye(B, M, H, ie);
        if (q(H)) return ge(B, M, H, ie);
        co(B, H);
      }
      return (typeof H == "string" && H !== "") || typeof H == "number"
        ? ((H = "" + H),
          M !== null && M.tag === 6
            ? (s(B, M.sibling), (M = u(M, H)), (M.return = B), (B = M))
            : (s(B, M), (M = dc(H, B.mode, ie)), (M.return = B), (B = M)),
          g(B))
        : s(B, M);
    }
    return Ye;
  }
  var Xr = df(!0),
    ff = df(!1),
    uo = Vn(null),
    fo = null,
    Jr = null,
    wi = null;
  function Si() {
    wi = Jr = fo = null;
  }
  function bi(e) {
    var t = uo.current;
    (Ue(uo), (e._currentValue = t));
  }
  function ki(e, t, s) {
    for (; e !== null; ) {
      var i = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), i !== null && (i.childLanes |= t))
          : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t),
        e === s)
      )
        break;
      e = e.return;
    }
  }
  function Zr(e, t) {
    ((fo = e),
      (wi = Jr = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (Rt = !0), (e.firstContext = null)));
  }
  function Wt(e) {
    var t = e._currentValue;
    if (wi !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), Jr === null)) {
        if (fo === null) throw Error(o(308));
        ((Jr = e), (fo.dependencies = { lanes: 0, firstContext: e }));
      } else Jr = Jr.next = e;
    return t;
  }
  var fr = null;
  function Ci(e) {
    fr === null ? (fr = [e]) : fr.push(e);
  }
  function pf(e, t, s, i) {
    var u = t.interleaved;
    return (
      u === null ? ((s.next = s), Ci(t)) : ((s.next = u.next), (u.next = s)),
      (t.interleaved = s),
      _n(e, i)
    );
  }
  function _n(e, t) {
    e.lanes |= t;
    var s = e.alternate;
    for (s !== null && (s.lanes |= t), s = e, e = e.return; e !== null; )
      ((e.childLanes |= t),
        (s = e.alternate),
        s !== null && (s.childLanes |= t),
        (s = e),
        (e = e.return));
    return s.tag === 3 ? s.stateNode : null;
  }
  var Kn = !1;
  function Ei(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function hf(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function Tn(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Gn(e, t, s) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (((i = i.shared), (_e & 2) !== 0)) {
      var u = i.pending;
      return (
        u === null ? (t.next = t) : ((t.next = u.next), (u.next = t)),
        (i.pending = t),
        _n(e, s)
      );
    }
    return (
      (u = i.interleaved),
      u === null ? ((t.next = t), Ci(i)) : ((t.next = u.next), (u.next = t)),
      (i.interleaved = t),
      _n(e, s)
    );
  }
  function po(e, t, s) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (s & 4194240) !== 0))
    ) {
      var i = t.lanes;
      ((i &= e.pendingLanes), (s |= i), (t.lanes = s), Ul(e, s));
    }
  }
  function mf(e, t) {
    var s = e.updateQueue,
      i = e.alternate;
    if (i !== null && ((i = i.updateQueue), s === i)) {
      var u = null,
        f = null;
      if (((s = s.firstBaseUpdate), s !== null)) {
        do {
          var g = {
            eventTime: s.eventTime,
            lane: s.lane,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          };
          (f === null ? (u = f = g) : (f = f.next = g), (s = s.next));
        } while (s !== null);
        f === null ? (u = f = t) : (f = f.next = t);
      } else u = f = t;
      ((s = {
        baseState: i.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: f,
        shared: i.shared,
        effects: i.effects,
      }),
        (e.updateQueue = s));
      return;
    }
    ((e = s.lastBaseUpdate),
      e === null ? (s.firstBaseUpdate = t) : (e.next = t),
      (s.lastBaseUpdate = t));
  }
  function ho(e, t, s, i) {
    var u = e.updateQueue;
    Kn = !1;
    var f = u.firstBaseUpdate,
      g = u.lastBaseUpdate,
      R = u.shared.pending;
    if (R !== null) {
      u.shared.pending = null;
      var D = R,
        K = D.next;
      ((D.next = null), g === null ? (f = K) : (g.next = K), (g = D));
      var re = e.alternate;
      re !== null &&
        ((re = re.updateQueue),
        (R = re.lastBaseUpdate),
        R !== g &&
          (R === null ? (re.firstBaseUpdate = K) : (R.next = K),
          (re.lastBaseUpdate = D)));
    }
    if (f !== null) {
      var oe = u.baseState;
      ((g = 0), (re = K = D = null), (R = f));
      do {
        var ne = R.lane,
          he = R.eventTime;
        if ((i & ne) === ne) {
          re !== null &&
            (re = re.next =
              {
                eventTime: he,
                lane: 0,
                tag: R.tag,
                payload: R.payload,
                callback: R.callback,
                next: null,
              });
          e: {
            var ye = e,
              ge = R;
            switch (((ne = t), (he = s), ge.tag)) {
              case 1:
                if (((ye = ge.payload), typeof ye == "function")) {
                  oe = ye.call(he, oe, ne);
                  break e;
                }
                oe = ye;
                break e;
              case 3:
                ye.flags = (ye.flags & -65537) | 128;
              case 0:
                if (
                  ((ye = ge.payload),
                  (ne = typeof ye == "function" ? ye.call(he, oe, ne) : ye),
                  ne == null)
                )
                  break e;
                oe = W({}, oe, ne);
                break e;
              case 2:
                Kn = !0;
            }
          }
          R.callback !== null &&
            R.lane !== 0 &&
            ((e.flags |= 64),
            (ne = u.effects),
            ne === null ? (u.effects = [R]) : ne.push(R));
        } else
          ((he = {
            eventTime: he,
            lane: ne,
            tag: R.tag,
            payload: R.payload,
            callback: R.callback,
            next: null,
          }),
            re === null ? ((K = re = he), (D = oe)) : (re = re.next = he),
            (g |= ne));
        if (((R = R.next), R === null)) {
          if (((R = u.shared.pending), R === null)) break;
          ((ne = R),
            (R = ne.next),
            (ne.next = null),
            (u.lastBaseUpdate = ne),
            (u.shared.pending = null));
        }
      } while (!0);
      if (
        (re === null && (D = oe),
        (u.baseState = D),
        (u.firstBaseUpdate = K),
        (u.lastBaseUpdate = re),
        (t = u.shared.interleaved),
        t !== null)
      ) {
        u = t;
        do ((g |= u.lane), (u = u.next));
        while (u !== t);
      } else f === null && (u.shared.lanes = 0);
      ((mr |= g), (e.lanes = g), (e.memoizedState = oe));
    }
  }
  function yf(e, t, s) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var i = e[t],
          u = i.callback;
        if (u !== null) {
          if (((i.callback = null), (i = s), typeof u != "function"))
            throw Error(o(191, u));
          u.call(i);
        }
      }
  }
  var Qs = {},
    yn = Vn(Qs),
    Ks = Vn(Qs),
    Gs = Vn(Qs);
  function pr(e) {
    if (e === Qs) throw Error(o(174));
    return e;
  }
  function Ni(e, t) {
    switch ((Fe(Gs, t), Fe(Ks, e), Fe(yn, Qs), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ws(null, "");
        break;
      default:
        ((e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = ws(t, e)));
    }
    (Ue(yn), Fe(yn, t));
  }
  function es() {
    (Ue(yn), Ue(Ks), Ue(Gs));
  }
  function gf(e) {
    pr(Gs.current);
    var t = pr(yn.current),
      s = ws(t, e.type);
    t !== s && (Fe(Ks, e), Fe(yn, s));
  }
  function Ri(e) {
    Ks.current === e && (Ue(yn), Ue(Ks));
  }
  var He = Vn(0);
  function mo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var s = t.memoizedState;
        if (
          s !== null &&
          ((s = s.dehydrated), s === null || s.data === "$?" || s.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var _i = [];
  function Ti() {
    for (var e = 0; e < _i.length; e++)
      _i[e]._workInProgressVersionPrimary = null;
    _i.length = 0;
  }
  var yo = O.ReactCurrentDispatcher,
    Pi = O.ReactCurrentBatchConfig,
    hr = 0,
    Ve = null,
    et = null,
    rt = null,
    go = !1,
    Ys = !1,
    Xs = 0,
    Hg = 0;
  function mt() {
    throw Error(o(321));
  }
  function Ai(e, t) {
    if (t === null) return !1;
    for (var s = 0; s < t.length && s < e.length; s++)
      if (!an(e[s], t[s])) return !1;
    return !0;
  }
  function Li(e, t, s, i, u, f) {
    if (
      ((hr = f),
      (Ve = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (yo.current = e === null || e.memoizedState === null ? Kg : Gg),
      (e = s(i, u)),
      Ys)
    ) {
      f = 0;
      do {
        if (((Ys = !1), (Xs = 0), 25 <= f)) throw Error(o(301));
        ((f += 1),
          (rt = et = null),
          (t.updateQueue = null),
          (yo.current = Yg),
          (e = s(i, u)));
      } while (Ys);
    }
    if (
      ((yo.current = jo),
      (t = et !== null && et.next !== null),
      (hr = 0),
      (rt = et = Ve = null),
      (go = !1),
      t)
    )
      throw Error(o(300));
    return e;
  }
  function Di() {
    var e = Xs !== 0;
    return ((Xs = 0), e);
  }
  function gn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (rt === null ? (Ve.memoizedState = rt = e) : (rt = rt.next = e), rt);
  }
  function Qt() {
    if (et === null) {
      var e = Ve.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = et.next;
    var t = rt === null ? Ve.memoizedState : rt.next;
    if (t !== null) ((rt = t), (et = e));
    else {
      if (e === null) throw Error(o(310));
      ((et = e),
        (e = {
          memoizedState: et.memoizedState,
          baseState: et.baseState,
          baseQueue: et.baseQueue,
          queue: et.queue,
          next: null,
        }),
        rt === null ? (Ve.memoizedState = rt = e) : (rt = rt.next = e));
    }
    return rt;
  }
  function Js(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Oi(e) {
    var t = Qt(),
      s = t.queue;
    if (s === null) throw Error(o(311));
    s.lastRenderedReducer = e;
    var i = et,
      u = i.baseQueue,
      f = s.pending;
    if (f !== null) {
      if (u !== null) {
        var g = u.next;
        ((u.next = f.next), (f.next = g));
      }
      ((i.baseQueue = u = f), (s.pending = null));
    }
    if (u !== null) {
      ((f = u.next), (i = i.baseState));
      var R = (g = null),
        D = null,
        K = f;
      do {
        var re = K.lane;
        if ((hr & re) === re)
          (D !== null &&
            (D = D.next =
              {
                lane: 0,
                action: K.action,
                hasEagerState: K.hasEagerState,
                eagerState: K.eagerState,
                next: null,
              }),
            (i = K.hasEagerState ? K.eagerState : e(i, K.action)));
        else {
          var oe = {
            lane: re,
            action: K.action,
            hasEagerState: K.hasEagerState,
            eagerState: K.eagerState,
            next: null,
          };
          (D === null ? ((R = D = oe), (g = i)) : (D = D.next = oe),
            (Ve.lanes |= re),
            (mr |= re));
        }
        K = K.next;
      } while (K !== null && K !== f);
      (D === null ? (g = i) : (D.next = R),
        an(i, t.memoizedState) || (Rt = !0),
        (t.memoizedState = i),
        (t.baseState = g),
        (t.baseQueue = D),
        (s.lastRenderedState = i));
    }
    if (((e = s.interleaved), e !== null)) {
      u = e;
      do ((f = u.lane), (Ve.lanes |= f), (mr |= f), (u = u.next));
      while (u !== e);
    } else u === null && (s.lanes = 0);
    return [t.memoizedState, s.dispatch];
  }
  function Ii(e) {
    var t = Qt(),
      s = t.queue;
    if (s === null) throw Error(o(311));
    s.lastRenderedReducer = e;
    var i = s.dispatch,
      u = s.pending,
      f = t.memoizedState;
    if (u !== null) {
      s.pending = null;
      var g = (u = u.next);
      do ((f = e(f, g.action)), (g = g.next));
      while (g !== u);
      (an(f, t.memoizedState) || (Rt = !0),
        (t.memoizedState = f),
        t.baseQueue === null && (t.baseState = f),
        (s.lastRenderedState = f));
    }
    return [f, i];
  }
  function xf() {}
  function vf(e, t) {
    var s = Ve,
      i = Qt(),
      u = t(),
      f = !an(i.memoizedState, u);
    if (
      (f && ((i.memoizedState = u), (Rt = !0)),
      (i = i.queue),
      Mi(Sf.bind(null, s, i, e), [e]),
      i.getSnapshot !== t || f || (rt !== null && rt.memoizedState.tag & 1))
    ) {
      if (
        ((s.flags |= 2048),
        Zs(9, wf.bind(null, s, i, u, t), void 0, null),
        st === null)
      )
        throw Error(o(349));
      (hr & 30) !== 0 || jf(s, t, u);
    }
    return u;
  }
  function jf(e, t, s) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: s }),
      (t = Ve.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ve.updateQueue = t),
          (t.stores = [e]))
        : ((s = t.stores), s === null ? (t.stores = [e]) : s.push(e)));
  }
  function wf(e, t, s, i) {
    ((t.value = s), (t.getSnapshot = i), bf(t) && kf(e));
  }
  function Sf(e, t, s) {
    return s(function () {
      bf(t) && kf(e);
    });
  }
  function bf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var s = t();
      return !an(e, s);
    } catch {
      return !0;
    }
  }
  function kf(e) {
    var t = _n(e, 1);
    t !== null && dn(t, e, 1, -1);
  }
  function Cf(e) {
    var t = gn();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Js,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = Qg.bind(null, Ve, e)),
      [t.memoizedState, e]
    );
  }
  function Zs(e, t, s, i) {
    return (
      (e = { tag: e, create: t, destroy: s, deps: i, next: null }),
      (t = Ve.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ve.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((s = t.lastEffect),
          s === null
            ? (t.lastEffect = e.next = e)
            : ((i = s.next), (s.next = e), (e.next = i), (t.lastEffect = e))),
      e
    );
  }
  function Ef() {
    return Qt().memoizedState;
  }
  function xo(e, t, s, i) {
    var u = gn();
    ((Ve.flags |= e),
      (u.memoizedState = Zs(1 | t, s, void 0, i === void 0 ? null : i)));
  }
  function vo(e, t, s, i) {
    var u = Qt();
    i = i === void 0 ? null : i;
    var f = void 0;
    if (et !== null) {
      var g = et.memoizedState;
      if (((f = g.destroy), i !== null && Ai(i, g.deps))) {
        u.memoizedState = Zs(t, s, f, i);
        return;
      }
    }
    ((Ve.flags |= e), (u.memoizedState = Zs(1 | t, s, f, i)));
  }
  function Nf(e, t) {
    return xo(8390656, 8, e, t);
  }
  function Mi(e, t) {
    return vo(2048, 8, e, t);
  }
  function Rf(e, t) {
    return vo(4, 2, e, t);
  }
  function _f(e, t) {
    return vo(4, 4, e, t);
  }
  function Tf(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Pf(e, t, s) {
    return (
      (s = s != null ? s.concat([e]) : null),
      vo(4, 4, Tf.bind(null, t, e), s)
    );
  }
  function Fi() {}
  function Af(e, t) {
    var s = Qt();
    t = t === void 0 ? null : t;
    var i = s.memoizedState;
    return i !== null && t !== null && Ai(t, i[1])
      ? i[0]
      : ((s.memoizedState = [e, t]), e);
  }
  function Lf(e, t) {
    var s = Qt();
    t = t === void 0 ? null : t;
    var i = s.memoizedState;
    return i !== null && t !== null && Ai(t, i[1])
      ? i[0]
      : ((e = e()), (s.memoizedState = [e, t]), e);
  }
  function Df(e, t, s) {
    return (hr & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (Rt = !0)), (e.memoizedState = s))
      : (an(s, t) ||
          ((s = cd()), (Ve.lanes |= s), (mr |= s), (e.baseState = !0)),
        t);
  }
  function Vg(e, t) {
    var s = De;
    ((De = s !== 0 && 4 > s ? s : 4), e(!0));
    var i = Pi.transition;
    Pi.transition = {};
    try {
      (e(!1), t());
    } finally {
      ((De = s), (Pi.transition = i));
    }
  }
  function Of() {
    return Qt().memoizedState;
  }
  function Wg(e, t, s) {
    var i = Zn(e);
    if (
      ((s = {
        lane: i,
        action: s,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      If(e))
    )
      Mf(t, s);
    else if (((s = pf(e, t, s, i)), s !== null)) {
      var u = St();
      (dn(s, e, i, u), Ff(s, t, i));
    }
  }
  function Qg(e, t, s) {
    var i = Zn(e),
      u = {
        lane: i,
        action: s,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (If(e)) Mf(t, u);
    else {
      var f = e.alternate;
      if (
        e.lanes === 0 &&
        (f === null || f.lanes === 0) &&
        ((f = t.lastRenderedReducer), f !== null)
      )
        try {
          var g = t.lastRenderedState,
            R = f(g, s);
          if (((u.hasEagerState = !0), (u.eagerState = R), an(R, g))) {
            var D = t.interleaved;
            (D === null
              ? ((u.next = u), Ci(t))
              : ((u.next = D.next), (D.next = u)),
              (t.interleaved = u));
            return;
          }
        } catch {
        } finally {
        }
      ((s = pf(e, t, u, i)),
        s !== null && ((u = St()), dn(s, e, i, u), Ff(s, t, i)));
    }
  }
  function If(e) {
    var t = e.alternate;
    return e === Ve || (t !== null && t === Ve);
  }
  function Mf(e, t) {
    Ys = go = !0;
    var s = e.pending;
    (s === null ? (t.next = t) : ((t.next = s.next), (s.next = t)),
      (e.pending = t));
  }
  function Ff(e, t, s) {
    if ((s & 4194240) !== 0) {
      var i = t.lanes;
      ((i &= e.pendingLanes), (s |= i), (t.lanes = s), Ul(e, s));
    }
  }
  var jo = {
      readContext: Wt,
      useCallback: mt,
      useContext: mt,
      useEffect: mt,
      useImperativeHandle: mt,
      useInsertionEffect: mt,
      useLayoutEffect: mt,
      useMemo: mt,
      useReducer: mt,
      useRef: mt,
      useState: mt,
      useDebugValue: mt,
      useDeferredValue: mt,
      useTransition: mt,
      useMutableSource: mt,
      useSyncExternalStore: mt,
      useId: mt,
      unstable_isNewReconciler: !1,
    },
    Kg = {
      readContext: Wt,
      useCallback: function (e, t) {
        return ((gn().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: Wt,
      useEffect: Nf,
      useImperativeHandle: function (e, t, s) {
        return (
          (s = s != null ? s.concat([e]) : null),
          xo(4194308, 4, Tf.bind(null, t, e), s)
        );
      },
      useLayoutEffect: function (e, t) {
        return xo(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return xo(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var s = gn();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (s.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, s) {
        var i = gn();
        return (
          (t = s !== void 0 ? s(t) : t),
          (i.memoizedState = i.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (i.queue = e),
          (e = e.dispatch = Wg.bind(null, Ve, e)),
          [i.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = gn();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: Cf,
      useDebugValue: Fi,
      useDeferredValue: function (e) {
        return (gn().memoizedState = e);
      },
      useTransition: function () {
        var e = Cf(!1),
          t = e[0];
        return ((e = Vg.bind(null, e[1])), (gn().memoizedState = e), [t, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, s) {
        var i = Ve,
          u = gn();
        if ($e) {
          if (s === void 0) throw Error(o(407));
          s = s();
        } else {
          if (((s = t()), st === null)) throw Error(o(349));
          (hr & 30) !== 0 || jf(i, t, s);
        }
        u.memoizedState = s;
        var f = { value: s, getSnapshot: t };
        return (
          (u.queue = f),
          Nf(Sf.bind(null, i, f, e), [e]),
          (i.flags |= 2048),
          Zs(9, wf.bind(null, i, f, s, t), void 0, null),
          s
        );
      },
      useId: function () {
        var e = gn(),
          t = st.identifierPrefix;
        if ($e) {
          var s = Rn,
            i = Nn;
          ((s = (i & ~(1 << (32 - sn(i) - 1))).toString(32) + s),
            (t = ":" + t + "R" + s),
            (s = Xs++),
            0 < s && (t += "H" + s.toString(32)),
            (t += ":"));
        } else ((s = Hg++), (t = ":" + t + "r" + s.toString(32) + ":"));
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    Gg = {
      readContext: Wt,
      useCallback: Af,
      useContext: Wt,
      useEffect: Mi,
      useImperativeHandle: Pf,
      useInsertionEffect: Rf,
      useLayoutEffect: _f,
      useMemo: Lf,
      useReducer: Oi,
      useRef: Ef,
      useState: function () {
        return Oi(Js);
      },
      useDebugValue: Fi,
      useDeferredValue: function (e) {
        var t = Qt();
        return Df(t, et.memoizedState, e);
      },
      useTransition: function () {
        var e = Oi(Js)[0],
          t = Qt().memoizedState;
        return [e, t];
      },
      useMutableSource: xf,
      useSyncExternalStore: vf,
      useId: Of,
      unstable_isNewReconciler: !1,
    },
    Yg = {
      readContext: Wt,
      useCallback: Af,
      useContext: Wt,
      useEffect: Mi,
      useImperativeHandle: Pf,
      useInsertionEffect: Rf,
      useLayoutEffect: _f,
      useMemo: Lf,
      useReducer: Ii,
      useRef: Ef,
      useState: function () {
        return Ii(Js);
      },
      useDebugValue: Fi,
      useDeferredValue: function (e) {
        var t = Qt();
        return et === null ? (t.memoizedState = e) : Df(t, et.memoizedState, e);
      },
      useTransition: function () {
        var e = Ii(Js)[0],
          t = Qt().memoizedState;
        return [e, t];
      },
      useMutableSource: xf,
      useSyncExternalStore: vf,
      useId: Of,
      unstable_isNewReconciler: !1,
    };
  function ln(e, t) {
    if (e && e.defaultProps) {
      ((t = W({}, t)), (e = e.defaultProps));
      for (var s in e) t[s] === void 0 && (t[s] = e[s]);
      return t;
    }
    return t;
  }
  function zi(e, t, s, i) {
    ((t = e.memoizedState),
      (s = s(i, t)),
      (s = s == null ? t : W({}, t, s)),
      (e.memoizedState = s),
      e.lanes === 0 && (e.updateQueue.baseState = s));
  }
  var wo = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? lr(e) === e : !1;
    },
    enqueueSetState: function (e, t, s) {
      e = e._reactInternals;
      var i = St(),
        u = Zn(e),
        f = Tn(i, u);
      ((f.payload = t),
        s != null && (f.callback = s),
        (t = Gn(e, f, u)),
        t !== null && (dn(t, e, u, i), po(t, e, u)));
    },
    enqueueReplaceState: function (e, t, s) {
      e = e._reactInternals;
      var i = St(),
        u = Zn(e),
        f = Tn(i, u);
      ((f.tag = 1),
        (f.payload = t),
        s != null && (f.callback = s),
        (t = Gn(e, f, u)),
        t !== null && (dn(t, e, u, i), po(t, e, u)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var s = St(),
        i = Zn(e),
        u = Tn(s, i);
      ((u.tag = 2),
        t != null && (u.callback = t),
        (t = Gn(e, u, i)),
        t !== null && (dn(t, e, i, s), po(t, e, i)));
    },
  };
  function zf(e, t, s, i, u, f, g) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(i, f, g)
        : t.prototype && t.prototype.isPureReactComponent
          ? !zs(s, i) || !zs(u, f)
          : !0
    );
  }
  function Uf(e, t, s) {
    var i = !1,
      u = Wn,
      f = t.contextType;
    return (
      typeof f == "object" && f !== null
        ? (f = Wt(f))
        : ((u = Nt(t) ? cr : ht.current),
          (i = t.contextTypes),
          (f = (i = i != null) ? Qr(e, u) : Wn)),
      (t = new t(s, f)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = wo),
      (e.stateNode = t),
      (t._reactInternals = e),
      i &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = u),
        (e.__reactInternalMemoizedMaskedChildContext = f)),
      t
    );
  }
  function $f(e, t, s, i) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(s, i),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(s, i),
      t.state !== e && wo.enqueueReplaceState(t, t.state, null));
  }
  function Ui(e, t, s, i) {
    var u = e.stateNode;
    ((u.props = s), (u.state = e.memoizedState), (u.refs = {}), Ei(e));
    var f = t.contextType;
    (typeof f == "object" && f !== null
      ? (u.context = Wt(f))
      : ((f = Nt(t) ? cr : ht.current), (u.context = Qr(e, f))),
      (u.state = e.memoizedState),
      (f = t.getDerivedStateFromProps),
      typeof f == "function" && (zi(e, t, f, s), (u.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function" ||
        (typeof u.UNSAFE_componentWillMount != "function" &&
          typeof u.componentWillMount != "function") ||
        ((t = u.state),
        typeof u.componentWillMount == "function" && u.componentWillMount(),
        typeof u.UNSAFE_componentWillMount == "function" &&
          u.UNSAFE_componentWillMount(),
        t !== u.state && wo.enqueueReplaceState(u, u.state, null),
        ho(e, s, u, i),
        (u.state = e.memoizedState)),
      typeof u.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function ts(e, t) {
    try {
      var s = "",
        i = t;
      do ((s += F(i)), (i = i.return));
      while (i);
      var u = s;
    } catch (f) {
      u =
        `
Error generating stack: ` +
        f.message +
        `
` +
        f.stack;
    }
    return { value: e, source: t, stack: u, digest: null };
  }
  function $i(e, t, s) {
    return { value: e, source: null, stack: s ?? null, digest: t ?? null };
  }
  function Bi(e, t) {
    try {
      console.error(t.value);
    } catch (s) {
      setTimeout(function () {
        throw s;
      });
    }
  }
  var Xg = typeof WeakMap == "function" ? WeakMap : Map;
  function Bf(e, t, s) {
    ((s = Tn(-1, s)), (s.tag = 3), (s.payload = { element: null }));
    var i = t.value;
    return (
      (s.callback = function () {
        (Ro || ((Ro = !0), (rc = i)), Bi(e, t));
      }),
      s
    );
  }
  function qf(e, t, s) {
    ((s = Tn(-1, s)), (s.tag = 3));
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = t.value;
      ((s.payload = function () {
        return i(u);
      }),
        (s.callback = function () {
          Bi(e, t);
        }));
    }
    var f = e.stateNode;
    return (
      f !== null &&
        typeof f.componentDidCatch == "function" &&
        (s.callback = function () {
          (Bi(e, t),
            typeof i != "function" &&
              (Xn === null ? (Xn = new Set([this])) : Xn.add(this)));
          var g = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: g !== null ? g : "",
          });
        }),
      s
    );
  }
  function Hf(e, t, s) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Xg();
      var u = new Set();
      i.set(t, u);
    } else ((u = i.get(t)), u === void 0 && ((u = new Set()), i.set(t, u)));
    u.has(s) || (u.add(s), (e = dx.bind(null, e, t, s)), t.then(e, e));
  }
  function Vf(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Wf(e, t, s, i, u) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (s.flags |= 131072),
            (s.flags &= -52805),
            s.tag === 1 &&
              (s.alternate === null
                ? (s.tag = 17)
                : ((t = Tn(-1, 1)), (t.tag = 2), Gn(s, t, 1))),
            (s.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = u), e);
  }
  var Jg = O.ReactCurrentOwner,
    Rt = !1;
  function wt(e, t, s, i) {
    t.child = e === null ? ff(t, null, s, i) : Xr(t, e.child, s, i);
  }
  function Qf(e, t, s, i, u) {
    s = s.render;
    var f = t.ref;
    return (
      Zr(t, u),
      (i = Li(e, t, s, i, f, u)),
      (s = Di()),
      e !== null && !Rt
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~u),
          Pn(e, t, u))
        : ($e && s && yi(t), (t.flags |= 1), wt(e, t, i, u), t.child)
    );
  }
  function Kf(e, t, s, i, u) {
    if (e === null) {
      var f = s.type;
      return typeof f == "function" &&
        !uc(f) &&
        f.defaultProps === void 0 &&
        s.compare === null &&
        s.defaultProps === void 0
        ? ((t.tag = 15), (t.type = f), Gf(e, t, f, i, u))
        : ((e = Do(s.type, null, i, t, t.mode, u)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((f = e.child), (e.lanes & u) === 0)) {
      var g = f.memoizedProps;
      if (
        ((s = s.compare), (s = s !== null ? s : zs), s(g, i) && e.ref === t.ref)
      )
        return Pn(e, t, u);
    }
    return (
      (t.flags |= 1),
      (e = tr(f, i)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Gf(e, t, s, i, u) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (zs(f, i) && e.ref === t.ref)
        if (((Rt = !1), (t.pendingProps = i = f), (e.lanes & u) !== 0))
          (e.flags & 131072) !== 0 && (Rt = !0);
        else return ((t.lanes = e.lanes), Pn(e, t, u));
    }
    return qi(e, t, s, i, u);
  }
  function Yf(e, t, s) {
    var i = t.pendingProps,
      u = i.children,
      f = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden")
      if ((t.mode & 1) === 0)
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Fe(rs, zt),
          (zt |= s));
      else {
        if ((s & 1073741824) === 0)
          return (
            (e = f !== null ? f.baseLanes | s : s),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            Fe(rs, zt),
            (zt |= e),
            null
          );
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (i = f !== null ? f.baseLanes : s),
          Fe(rs, zt),
          (zt |= i));
      }
    else
      (f !== null ? ((i = f.baseLanes | s), (t.memoizedState = null)) : (i = s),
        Fe(rs, zt),
        (zt |= i));
    return (wt(e, t, u, s), t.child);
  }
  function Xf(e, t) {
    var s = t.ref;
    ((e === null && s !== null) || (e !== null && e.ref !== s)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function qi(e, t, s, i, u) {
    var f = Nt(s) ? cr : ht.current;
    return (
      (f = Qr(t, f)),
      Zr(t, u),
      (s = Li(e, t, s, i, f, u)),
      (i = Di()),
      e !== null && !Rt
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~u),
          Pn(e, t, u))
        : ($e && i && yi(t), (t.flags |= 1), wt(e, t, s, u), t.child)
    );
  }
  function Jf(e, t, s, i, u) {
    if (Nt(s)) {
      var f = !0;
      so(t);
    } else f = !1;
    if ((Zr(t, u), t.stateNode === null))
      (bo(e, t), Uf(t, s, i), Ui(t, s, i, u), (i = !0));
    else if (e === null) {
      var g = t.stateNode,
        R = t.memoizedProps;
      g.props = R;
      var D = g.context,
        K = s.contextType;
      typeof K == "object" && K !== null
        ? (K = Wt(K))
        : ((K = Nt(s) ? cr : ht.current), (K = Qr(t, K)));
      var re = s.getDerivedStateFromProps,
        oe =
          typeof re == "function" ||
          typeof g.getSnapshotBeforeUpdate == "function";
      (oe ||
        (typeof g.UNSAFE_componentWillReceiveProps != "function" &&
          typeof g.componentWillReceiveProps != "function") ||
        ((R !== i || D !== K) && $f(t, g, i, K)),
        (Kn = !1));
      var ne = t.memoizedState;
      ((g.state = ne),
        ho(t, i, g, u),
        (D = t.memoizedState),
        R !== i || ne !== D || Et.current || Kn
          ? (typeof re == "function" &&
              (zi(t, s, re, i), (D = t.memoizedState)),
            (R = Kn || zf(t, s, R, i, ne, D, K))
              ? (oe ||
                  (typeof g.UNSAFE_componentWillMount != "function" &&
                    typeof g.componentWillMount != "function") ||
                  (typeof g.componentWillMount == "function" &&
                    g.componentWillMount(),
                  typeof g.UNSAFE_componentWillMount == "function" &&
                    g.UNSAFE_componentWillMount()),
                typeof g.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof g.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = i),
                (t.memoizedState = D)),
            (g.props = i),
            (g.state = D),
            (g.context = K),
            (i = R))
          : (typeof g.componentDidMount == "function" && (t.flags |= 4194308),
            (i = !1)));
    } else {
      ((g = t.stateNode),
        hf(e, t),
        (R = t.memoizedProps),
        (K = t.type === t.elementType ? R : ln(t.type, R)),
        (g.props = K),
        (oe = t.pendingProps),
        (ne = g.context),
        (D = s.contextType),
        typeof D == "object" && D !== null
          ? (D = Wt(D))
          : ((D = Nt(s) ? cr : ht.current), (D = Qr(t, D))));
      var he = s.getDerivedStateFromProps;
      ((re =
        typeof he == "function" ||
        typeof g.getSnapshotBeforeUpdate == "function") ||
        (typeof g.UNSAFE_componentWillReceiveProps != "function" &&
          typeof g.componentWillReceiveProps != "function") ||
        ((R !== oe || ne !== D) && $f(t, g, i, D)),
        (Kn = !1),
        (ne = t.memoizedState),
        (g.state = ne),
        ho(t, i, g, u));
      var ye = t.memoizedState;
      R !== oe || ne !== ye || Et.current || Kn
        ? (typeof he == "function" && (zi(t, s, he, i), (ye = t.memoizedState)),
          (K = Kn || zf(t, s, K, i, ne, ye, D) || !1)
            ? (re ||
                (typeof g.UNSAFE_componentWillUpdate != "function" &&
                  typeof g.componentWillUpdate != "function") ||
                (typeof g.componentWillUpdate == "function" &&
                  g.componentWillUpdate(i, ye, D),
                typeof g.UNSAFE_componentWillUpdate == "function" &&
                  g.UNSAFE_componentWillUpdate(i, ye, D)),
              typeof g.componentDidUpdate == "function" && (t.flags |= 4),
              typeof g.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof g.componentDidUpdate != "function" ||
                (R === e.memoizedProps && ne === e.memoizedState) ||
                (t.flags |= 4),
              typeof g.getSnapshotBeforeUpdate != "function" ||
                (R === e.memoizedProps && ne === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = i),
              (t.memoizedState = ye)),
          (g.props = i),
          (g.state = ye),
          (g.context = D),
          (i = K))
        : (typeof g.componentDidUpdate != "function" ||
            (R === e.memoizedProps && ne === e.memoizedState) ||
            (t.flags |= 4),
          typeof g.getSnapshotBeforeUpdate != "function" ||
            (R === e.memoizedProps && ne === e.memoizedState) ||
            (t.flags |= 1024),
          (i = !1));
    }
    return Hi(e, t, s, i, f, u);
  }
  function Hi(e, t, s, i, u, f) {
    Xf(e, t);
    var g = (t.flags & 128) !== 0;
    if (!i && !g) return (u && nf(t, s, !1), Pn(e, t, f));
    ((i = t.stateNode), (Jg.current = t));
    var R =
      g && typeof s.getDerivedStateFromError != "function" ? null : i.render();
    return (
      (t.flags |= 1),
      e !== null && g
        ? ((t.child = Xr(t, e.child, null, f)), (t.child = Xr(t, null, R, f)))
        : wt(e, t, R, f),
      (t.memoizedState = i.state),
      u && nf(t, s, !0),
      t.child
    );
  }
  function Zf(e) {
    var t = e.stateNode;
    (t.pendingContext
      ? ef(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && ef(e, t.context, !1),
      Ni(e, t.containerInfo));
  }
  function ep(e, t, s, i, u) {
    return (Yr(), ji(u), (t.flags |= 256), wt(e, t, s, i), t.child);
  }
  var Vi = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Wi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function tp(e, t, s) {
    var i = t.pendingProps,
      u = He.current,
      f = !1,
      g = (t.flags & 128) !== 0,
      R;
    if (
      ((R = g) ||
        (R = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0),
      R
        ? ((f = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (u |= 1),
      Fe(He, u & 1),
      e === null)
    )
      return (
        vi(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824),
            null)
          : ((g = i.children),
            (e = i.fallback),
            f
              ? ((i = t.mode),
                (f = t.child),
                (g = { mode: "hidden", children: g }),
                (i & 1) === 0 && f !== null
                  ? ((f.childLanes = 0), (f.pendingProps = g))
                  : (f = Oo(g, i, 0, null)),
                (e = vr(e, i, s, null)),
                (f.return = t),
                (e.return = t),
                (f.sibling = e),
                (t.child = f),
                (t.child.memoizedState = Wi(s)),
                (t.memoizedState = Vi),
                e)
              : Qi(t, g))
      );
    if (((u = e.memoizedState), u !== null && ((R = u.dehydrated), R !== null)))
      return Zg(e, t, g, i, R, u, s);
    if (f) {
      ((f = i.fallback), (g = t.mode), (u = e.child), (R = u.sibling));
      var D = { mode: "hidden", children: i.children };
      return (
        (g & 1) === 0 && t.child !== u
          ? ((i = t.child),
            (i.childLanes = 0),
            (i.pendingProps = D),
            (t.deletions = null))
          : ((i = tr(u, D)), (i.subtreeFlags = u.subtreeFlags & 14680064)),
        R !== null ? (f = tr(R, f)) : ((f = vr(f, g, s, null)), (f.flags |= 2)),
        (f.return = t),
        (i.return = t),
        (i.sibling = f),
        (t.child = i),
        (i = f),
        (f = t.child),
        (g = e.child.memoizedState),
        (g =
          g === null
            ? Wi(s)
            : {
                baseLanes: g.baseLanes | s,
                cachePool: null,
                transitions: g.transitions,
              }),
        (f.memoizedState = g),
        (f.childLanes = e.childLanes & ~s),
        (t.memoizedState = Vi),
        i
      );
    }
    return (
      (f = e.child),
      (e = f.sibling),
      (i = tr(f, { mode: "visible", children: i.children })),
      (t.mode & 1) === 0 && (i.lanes = s),
      (i.return = t),
      (i.sibling = null),
      e !== null &&
        ((s = t.deletions),
        s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
      (t.child = i),
      (t.memoizedState = null),
      i
    );
  }
  function Qi(e, t) {
    return (
      (t = Oo({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function So(e, t, s, i) {
    return (
      i !== null && ji(i),
      Xr(t, e.child, null, s),
      (e = Qi(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Zg(e, t, s, i, u, f, g) {
    if (s)
      return t.flags & 256
        ? ((t.flags &= -257), (i = $i(Error(o(422)))), So(e, t, g, i))
        : t.memoizedState !== null
          ? ((t.child = e.child), (t.flags |= 128), null)
          : ((f = i.fallback),
            (u = t.mode),
            (i = Oo({ mode: "visible", children: i.children }, u, 0, null)),
            (f = vr(f, u, g, null)),
            (f.flags |= 2),
            (i.return = t),
            (f.return = t),
            (i.sibling = f),
            (t.child = i),
            (t.mode & 1) !== 0 && Xr(t, e.child, null, g),
            (t.child.memoizedState = Wi(g)),
            (t.memoizedState = Vi),
            f);
    if ((t.mode & 1) === 0) return So(e, t, g, null);
    if (u.data === "$!") {
      if (((i = u.nextSibling && u.nextSibling.dataset), i)) var R = i.dgst;
      return (
        (i = R),
        (f = Error(o(419))),
        (i = $i(f, i, void 0)),
        So(e, t, g, i)
      );
    }
    if (((R = (g & e.childLanes) !== 0), Rt || R)) {
      if (((i = st), i !== null)) {
        switch (g & -g) {
          case 4:
            u = 2;
            break;
          case 16:
            u = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            u = 32;
            break;
          case 536870912:
            u = 268435456;
            break;
          default:
            u = 0;
        }
        ((u = (u & (i.suspendedLanes | g)) !== 0 ? 0 : u),
          u !== 0 &&
            u !== f.retryLane &&
            ((f.retryLane = u), _n(e, u), dn(i, e, u, -1)));
      }
      return (cc(), (i = $i(Error(o(421)))), So(e, t, g, i));
    }
    return u.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = fx.bind(null, e)),
        (u._reactRetry = t),
        null)
      : ((e = f.treeContext),
        (Ft = Hn(u.nextSibling)),
        (Mt = t),
        ($e = !0),
        (on = null),
        e !== null &&
          ((Ht[Vt++] = Nn),
          (Ht[Vt++] = Rn),
          (Ht[Vt++] = ur),
          (Nn = e.id),
          (Rn = e.overflow),
          (ur = t)),
        (t = Qi(t, i.children)),
        (t.flags |= 4096),
        t);
  }
  function np(e, t, s) {
    e.lanes |= t;
    var i = e.alternate;
    (i !== null && (i.lanes |= t), ki(e.return, t, s));
  }
  function Ki(e, t, s, i, u) {
    var f = e.memoizedState;
    f === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: i,
          tail: s,
          tailMode: u,
        })
      : ((f.isBackwards = t),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = i),
        (f.tail = s),
        (f.tailMode = u));
  }
  function rp(e, t, s) {
    var i = t.pendingProps,
      u = i.revealOrder,
      f = i.tail;
    if ((wt(e, t, i.children, s), (i = He.current), (i & 2) !== 0))
      ((i = (i & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && np(e, s, t);
          else if (e.tag === 19) np(e, s, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      i &= 1;
    }
    if ((Fe(He, i), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (u) {
        case "forwards":
          for (s = t.child, u = null; s !== null; )
            ((e = s.alternate),
              e !== null && mo(e) === null && (u = s),
              (s = s.sibling));
          ((s = u),
            s === null
              ? ((u = t.child), (t.child = null))
              : ((u = s.sibling), (s.sibling = null)),
            Ki(t, !1, u, s, f));
          break;
        case "backwards":
          for (s = null, u = t.child, t.child = null; u !== null; ) {
            if (((e = u.alternate), e !== null && mo(e) === null)) {
              t.child = u;
              break;
            }
            ((e = u.sibling), (u.sibling = s), (s = u), (u = e));
          }
          Ki(t, !0, s, null, f);
          break;
        case "together":
          Ki(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function bo(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function Pn(e, t, s) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (mr |= t.lanes),
      (s & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, s = tr(e, e.pendingProps), t.child = s, s.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (s = s.sibling = tr(e, e.pendingProps)),
          (s.return = t));
      s.sibling = null;
    }
    return t.child;
  }
  function ex(e, t, s) {
    switch (t.tag) {
      case 3:
        (Zf(t), Yr());
        break;
      case 5:
        gf(t);
        break;
      case 1:
        Nt(t.type) && so(t);
        break;
      case 4:
        Ni(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context,
          u = t.memoizedProps.value;
        (Fe(uo, i._currentValue), (i._currentValue = u));
        break;
      case 13:
        if (((i = t.memoizedState), i !== null))
          return i.dehydrated !== null
            ? (Fe(He, He.current & 1), (t.flags |= 128), null)
            : (s & t.child.childLanes) !== 0
              ? tp(e, t, s)
              : (Fe(He, He.current & 1),
                (e = Pn(e, t, s)),
                e !== null ? e.sibling : null);
        Fe(He, He.current & 1);
        break;
      case 19:
        if (((i = (s & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (i) return rp(e, t, s);
          t.flags |= 128;
        }
        if (
          ((u = t.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          Fe(He, He.current),
          i)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), Yf(e, t, s));
    }
    return Pn(e, t, s);
  }
  var sp, Gi, ap, op;
  ((sp = function (e, t) {
    for (var s = t.child; s !== null; ) {
      if (s.tag === 5 || s.tag === 6) e.appendChild(s.stateNode);
      else if (s.tag !== 4 && s.child !== null) {
        ((s.child.return = s), (s = s.child));
        continue;
      }
      if (s === t) break;
      for (; s.sibling === null; ) {
        if (s.return === null || s.return === t) return;
        s = s.return;
      }
      ((s.sibling.return = s.return), (s = s.sibling));
    }
  }),
    (Gi = function () {}),
    (ap = function (e, t, s, i) {
      var u = e.memoizedProps;
      if (u !== i) {
        ((e = t.stateNode), pr(yn.current));
        var f = null;
        switch (s) {
          case "input":
            ((u = Ae(e, u)), (i = Ae(e, i)), (f = []));
            break;
          case "select":
            ((u = W({}, u, { value: void 0 })),
              (i = W({}, i, { value: void 0 })),
              (f = []));
            break;
          case "textarea":
            ((u = nn(e, u)), (i = nn(e, i)), (f = []));
            break;
          default:
            typeof u.onClick != "function" &&
              typeof i.onClick == "function" &&
              (e.onclick = to);
        }
        _l(s, i);
        var g;
        s = null;
        for (K in u)
          if (!i.hasOwnProperty(K) && u.hasOwnProperty(K) && u[K] != null)
            if (K === "style") {
              var R = u[K];
              for (g in R) R.hasOwnProperty(g) && (s || (s = {}), (s[g] = ""));
            } else
              K !== "dangerouslySetInnerHTML" &&
                K !== "children" &&
                K !== "suppressContentEditableWarning" &&
                K !== "suppressHydrationWarning" &&
                K !== "autoFocus" &&
                (c.hasOwnProperty(K)
                  ? f || (f = [])
                  : (f = f || []).push(K, null));
        for (K in i) {
          var D = i[K];
          if (
            ((R = u != null ? u[K] : void 0),
            i.hasOwnProperty(K) && D !== R && (D != null || R != null))
          )
            if (K === "style")
              if (R) {
                for (g in R)
                  !R.hasOwnProperty(g) ||
                    (D && D.hasOwnProperty(g)) ||
                    (s || (s = {}), (s[g] = ""));
                for (g in D)
                  D.hasOwnProperty(g) &&
                    R[g] !== D[g] &&
                    (s || (s = {}), (s[g] = D[g]));
              } else (s || (f || (f = []), f.push(K, s)), (s = D));
            else
              K === "dangerouslySetInnerHTML"
                ? ((D = D ? D.__html : void 0),
                  (R = R ? R.__html : void 0),
                  D != null && R !== D && (f = f || []).push(K, D))
                : K === "children"
                  ? (typeof D != "string" && typeof D != "number") ||
                    (f = f || []).push(K, "" + D)
                  : K !== "suppressContentEditableWarning" &&
                    K !== "suppressHydrationWarning" &&
                    (c.hasOwnProperty(K)
                      ? (D != null && K === "onScroll" && ze("scroll", e),
                        f || R === D || (f = []))
                      : (f = f || []).push(K, D));
        }
        s && (f = f || []).push("style", s);
        var K = f;
        (t.updateQueue = K) && (t.flags |= 4);
      }
    }),
    (op = function (e, t, s, i) {
      s !== i && (t.flags |= 4);
    }));
  function ea(e, t) {
    if (!$e)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var s = null; t !== null; )
            (t.alternate !== null && (s = t), (t = t.sibling));
          s === null ? (e.tail = null) : (s.sibling = null);
          break;
        case "collapsed":
          s = e.tail;
          for (var i = null; s !== null; )
            (s.alternate !== null && (i = s), (s = s.sibling));
          i === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (i.sibling = null);
      }
  }
  function yt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      s = 0,
      i = 0;
    if (t)
      for (var u = e.child; u !== null; )
        ((s |= u.lanes | u.childLanes),
          (i |= u.subtreeFlags & 14680064),
          (i |= u.flags & 14680064),
          (u.return = e),
          (u = u.sibling));
    else
      for (u = e.child; u !== null; )
        ((s |= u.lanes | u.childLanes),
          (i |= u.subtreeFlags),
          (i |= u.flags),
          (u.return = e),
          (u = u.sibling));
    return ((e.subtreeFlags |= i), (e.childLanes = s), t);
  }
  function tx(e, t, s) {
    var i = t.pendingProps;
    switch ((gi(t), t.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (yt(t), null);
      case 1:
        return (Nt(t.type) && ro(), yt(t), null);
      case 3:
        return (
          (i = t.stateNode),
          es(),
          Ue(Et),
          Ue(ht),
          Ti(),
          i.pendingContext &&
            ((i.context = i.pendingContext), (i.pendingContext = null)),
          (e === null || e.child === null) &&
            (io(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), on !== null && (oc(on), (on = null)))),
          Gi(e, t),
          yt(t),
          null
        );
      case 5:
        Ri(t);
        var u = pr(Gs.current);
        if (((s = t.type), e !== null && t.stateNode != null))
          (ap(e, t, s, i, u),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return (yt(t), null);
          }
          if (((e = pr(yn.current)), io(t))) {
            ((i = t.stateNode), (s = t.type));
            var f = t.memoizedProps;
            switch (((i[mn] = t), (i[Hs] = f), (e = (t.mode & 1) !== 0), s)) {
              case "dialog":
                (ze("cancel", i), ze("close", i));
                break;
              case "iframe":
              case "object":
              case "embed":
                ze("load", i);
                break;
              case "video":
              case "audio":
                for (u = 0; u < $s.length; u++) ze($s[u], i);
                break;
              case "source":
                ze("error", i);
                break;
              case "img":
              case "image":
              case "link":
                (ze("error", i), ze("load", i));
                break;
              case "details":
                ze("toggle", i);
                break;
              case "input":
                (ft(i, f), ze("invalid", i));
                break;
              case "select":
                ((i._wrapperState = { wasMultiple: !!f.multiple }),
                  ze("invalid", i));
                break;
              case "textarea":
                (Or(i, f), ze("invalid", i));
            }
            (_l(s, f), (u = null));
            for (var g in f)
              if (f.hasOwnProperty(g)) {
                var R = f[g];
                g === "children"
                  ? typeof R == "string"
                    ? i.textContent !== R &&
                      (f.suppressHydrationWarning !== !0 &&
                        eo(i.textContent, R, e),
                      (u = ["children", R]))
                    : typeof R == "number" &&
                      i.textContent !== "" + R &&
                      (f.suppressHydrationWarning !== !0 &&
                        eo(i.textContent, R, e),
                      (u = ["children", "" + R]))
                  : c.hasOwnProperty(g) &&
                    R != null &&
                    g === "onScroll" &&
                    ze("scroll", i);
              }
            switch (s) {
              case "input":
                (Ke(i), Se(i, f, !0));
                break;
              case "textarea":
                (Ke(i), vs(i));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof f.onClick == "function" && (i.onclick = to);
            }
            ((i = u), (t.updateQueue = i), i !== null && (t.flags |= 4));
          } else {
            ((g = u.nodeType === 9 ? u : u.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = js(s)),
              e === "http://www.w3.org/1999/xhtml"
                ? s === "script"
                  ? ((e = g.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof i.is == "string"
                    ? (e = g.createElement(s, { is: i.is }))
                    : ((e = g.createElement(s)),
                      s === "select" &&
                        ((g = e),
                        i.multiple
                          ? (g.multiple = !0)
                          : i.size && (g.size = i.size)))
                : (e = g.createElementNS(e, s)),
              (e[mn] = t),
              (e[Hs] = i),
              sp(e, t, !1, !1),
              (t.stateNode = e));
            e: {
              switch (((g = Tl(s, i)), s)) {
                case "dialog":
                  (ze("cancel", e), ze("close", e), (u = i));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (ze("load", e), (u = i));
                  break;
                case "video":
                case "audio":
                  for (u = 0; u < $s.length; u++) ze($s[u], e);
                  u = i;
                  break;
                case "source":
                  (ze("error", e), (u = i));
                  break;
                case "img":
                case "image":
                case "link":
                  (ze("error", e), ze("load", e), (u = i));
                  break;
                case "details":
                  (ze("toggle", e), (u = i));
                  break;
                case "input":
                  (ft(e, i), (u = Ae(e, i)), ze("invalid", e));
                  break;
                case "option":
                  u = i;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!i.multiple }),
                    (u = W({}, i, { value: void 0 })),
                    ze("invalid", e));
                  break;
                case "textarea":
                  (Or(e, i), (u = nn(e, i)), ze("invalid", e));
                  break;
                default:
                  u = i;
              }
              (_l(s, u), (R = u));
              for (f in R)
                if (R.hasOwnProperty(f)) {
                  var D = R[f];
                  f === "style"
                    ? Ku(e, D)
                    : f === "dangerouslySetInnerHTML"
                      ? ((D = D ? D.__html : void 0), D != null && Wu(e, D))
                      : f === "children"
                        ? typeof D == "string"
                          ? (s !== "textarea" || D !== "") && Ss(e, D)
                          : typeof D == "number" && Ss(e, "" + D)
                        : f !== "suppressContentEditableWarning" &&
                          f !== "suppressHydrationWarning" &&
                          f !== "autoFocus" &&
                          (c.hasOwnProperty(f)
                            ? D != null && f === "onScroll" && ze("scroll", e)
                            : D != null && T(e, f, D, g));
                }
              switch (s) {
                case "input":
                  (Ke(e), Se(e, i, !1));
                  break;
                case "textarea":
                  (Ke(e), vs(e));
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + de(i.value));
                  break;
                case "select":
                  ((e.multiple = !!i.multiple),
                    (f = i.value),
                    f != null
                      ? Ze(e, !!i.multiple, f, !1)
                      : i.defaultValue != null &&
                        Ze(e, !!i.multiple, i.defaultValue, !0));
                  break;
                default:
                  typeof u.onClick == "function" && (e.onclick = to);
              }
              switch (s) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  i = !!i.autoFocus;
                  break e;
                case "img":
                  i = !0;
                  break e;
                default:
                  i = !1;
              }
            }
            i && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return (yt(t), null);
      case 6:
        if (e && t.stateNode != null) op(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (((s = pr(Gs.current)), pr(yn.current), io(t))) {
            if (
              ((i = t.stateNode),
              (s = t.memoizedProps),
              (i[mn] = t),
              (f = i.nodeValue !== s) && ((e = Mt), e !== null))
            )
              switch (e.tag) {
                case 3:
                  eo(i.nodeValue, s, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    eo(i.nodeValue, s, (e.mode & 1) !== 0);
              }
            f && (t.flags |= 4);
          } else
            ((i = (s.nodeType === 9 ? s : s.ownerDocument).createTextNode(i)),
              (i[mn] = t),
              (t.stateNode = i));
        }
        return (yt(t), null);
      case 13:
        if (
          (Ue(He),
          (i = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if ($e && Ft !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            (cf(), Yr(), (t.flags |= 98560), (f = !1));
          else if (((f = io(t)), i !== null && i.dehydrated !== null)) {
            if (e === null) {
              if (!f) throw Error(o(318));
              if (
                ((f = t.memoizedState),
                (f = f !== null ? f.dehydrated : null),
                !f)
              )
                throw Error(o(317));
              f[mn] = t;
            } else
              (Yr(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (yt(t), (f = !1));
          } else (on !== null && (oc(on), (on = null)), (f = !0));
          if (!f) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = s), t)
          : ((i = i !== null),
            i !== (e !== null && e.memoizedState !== null) &&
              i &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (He.current & 1) !== 0
                  ? tt === 0 && (tt = 3)
                  : cc())),
            t.updateQueue !== null && (t.flags |= 4),
            yt(t),
            null);
      case 4:
        return (
          es(),
          Gi(e, t),
          e === null && Bs(t.stateNode.containerInfo),
          yt(t),
          null
        );
      case 10:
        return (bi(t.type._context), yt(t), null);
      case 17:
        return (Nt(t.type) && ro(), yt(t), null);
      case 19:
        if ((Ue(He), (f = t.memoizedState), f === null)) return (yt(t), null);
        if (((i = (t.flags & 128) !== 0), (g = f.rendering), g === null))
          if (i) ea(f, !1);
          else {
            if (tt !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((g = mo(e)), g !== null)) {
                  for (
                    t.flags |= 128,
                      ea(f, !1),
                      i = g.updateQueue,
                      i !== null && ((t.updateQueue = i), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      i = s,
                      s = t.child;
                    s !== null;
                  )
                    ((f = s),
                      (e = i),
                      (f.flags &= 14680066),
                      (g = f.alternate),
                      g === null
                        ? ((f.childLanes = 0),
                          (f.lanes = e),
                          (f.child = null),
                          (f.subtreeFlags = 0),
                          (f.memoizedProps = null),
                          (f.memoizedState = null),
                          (f.updateQueue = null),
                          (f.dependencies = null),
                          (f.stateNode = null))
                        : ((f.childLanes = g.childLanes),
                          (f.lanes = g.lanes),
                          (f.child = g.child),
                          (f.subtreeFlags = 0),
                          (f.deletions = null),
                          (f.memoizedProps = g.memoizedProps),
                          (f.memoizedState = g.memoizedState),
                          (f.updateQueue = g.updateQueue),
                          (f.type = g.type),
                          (e = g.dependencies),
                          (f.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (s = s.sibling));
                  return (Fe(He, (He.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            f.tail !== null &&
              Ge() > ss &&
              ((t.flags |= 128), (i = !0), ea(f, !1), (t.lanes = 4194304));
          }
        else {
          if (!i)
            if (((e = mo(g)), e !== null)) {
              if (
                ((t.flags |= 128),
                (i = !0),
                (s = e.updateQueue),
                s !== null && ((t.updateQueue = s), (t.flags |= 4)),
                ea(f, !0),
                f.tail === null &&
                  f.tailMode === "hidden" &&
                  !g.alternate &&
                  !$e)
              )
                return (yt(t), null);
            } else
              2 * Ge() - f.renderingStartTime > ss &&
                s !== 1073741824 &&
                ((t.flags |= 128), (i = !0), ea(f, !1), (t.lanes = 4194304));
          f.isBackwards
            ? ((g.sibling = t.child), (t.child = g))
            : ((s = f.last),
              s !== null ? (s.sibling = g) : (t.child = g),
              (f.last = g));
        }
        return f.tail !== null
          ? ((t = f.tail),
            (f.rendering = t),
            (f.tail = t.sibling),
            (f.renderingStartTime = Ge()),
            (t.sibling = null),
            (s = He.current),
            Fe(He, i ? (s & 1) | 2 : s & 1),
            t)
          : (yt(t), null);
      case 22:
      case 23:
        return (
          ic(),
          (i = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== i && (t.flags |= 8192),
          i && (t.mode & 1) !== 0
            ? (zt & 1073741824) !== 0 &&
              (yt(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : yt(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function nx(e, t) {
    switch ((gi(t), t.tag)) {
      case 1:
        return (
          Nt(t.type) && ro(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          es(),
          Ue(Et),
          Ue(ht),
          Ti(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return (Ri(t), null);
      case 13:
        if (
          (Ue(He), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          Yr();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (Ue(He), null);
      case 4:
        return (es(), null);
      case 10:
        return (bi(t.type._context), null);
      case 22:
      case 23:
        return (ic(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ko = !1,
    gt = !1,
    rx = typeof WeakSet == "function" ? WeakSet : Set,
    me = null;
  function ns(e, t) {
    var s = e.ref;
    if (s !== null)
      if (typeof s == "function")
        try {
          s(null);
        } catch (i) {
          Qe(e, t, i);
        }
      else s.current = null;
  }
  function Yi(e, t, s) {
    try {
      s();
    } catch (i) {
      Qe(e, t, i);
    }
  }
  var lp = !1;
  function sx(e, t) {
    if (((ii = qa), (e = Fd()), ei(e))) {
      if ("selectionStart" in e)
        var s = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          s = ((s = e.ownerDocument) && s.defaultView) || window;
          var i = s.getSelection && s.getSelection();
          if (i && i.rangeCount !== 0) {
            s = i.anchorNode;
            var u = i.anchorOffset,
              f = i.focusNode;
            i = i.focusOffset;
            try {
              (s.nodeType, f.nodeType);
            } catch {
              s = null;
              break e;
            }
            var g = 0,
              R = -1,
              D = -1,
              K = 0,
              re = 0,
              oe = e,
              ne = null;
            t: for (;;) {
              for (
                var he;
                oe !== s || (u !== 0 && oe.nodeType !== 3) || (R = g + u),
                  oe !== f || (i !== 0 && oe.nodeType !== 3) || (D = g + i),
                  oe.nodeType === 3 && (g += oe.nodeValue.length),
                  (he = oe.firstChild) !== null;
              )
                ((ne = oe), (oe = he));
              for (;;) {
                if (oe === e) break t;
                if (
                  (ne === s && ++K === u && (R = g),
                  ne === f && ++re === i && (D = g),
                  (he = oe.nextSibling) !== null)
                )
                  break;
                ((oe = ne), (ne = oe.parentNode));
              }
              oe = he;
            }
            s = R === -1 || D === -1 ? null : { start: R, end: D };
          } else s = null;
        }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (
      ci = { focusedElem: e, selectionRange: s }, qa = !1, me = t;
      me !== null;
    )
      if (
        ((t = me), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (me = e));
      else
        for (; me !== null; ) {
          t = me;
          try {
            var ye = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (ye !== null) {
                    var ge = ye.memoizedProps,
                      Ye = ye.memoizedState,
                      B = t.stateNode,
                      M = B.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? ge : ln(t.type, ge),
                        Ye,
                      );
                    B.__reactInternalSnapshotBeforeUpdate = M;
                  }
                  break;
                case 3:
                  var H = t.stateNode.containerInfo;
                  H.nodeType === 1
                    ? (H.textContent = "")
                    : H.nodeType === 9 &&
                      H.documentElement &&
                      H.removeChild(H.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(o(163));
              }
          } catch (ie) {
            Qe(t, t.return, ie);
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (me = e));
            break;
          }
          me = t.return;
        }
    return ((ye = lp), (lp = !1), ye);
  }
  function ta(e, t, s) {
    var i = t.updateQueue;
    if (((i = i !== null ? i.lastEffect : null), i !== null)) {
      var u = (i = i.next);
      do {
        if ((u.tag & e) === e) {
          var f = u.destroy;
          ((u.destroy = void 0), f !== void 0 && Yi(t, s, f));
        }
        u = u.next;
      } while (u !== i);
    }
  }
  function Co(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var s = (t = t.next);
      do {
        if ((s.tag & e) === e) {
          var i = s.create;
          s.destroy = i();
        }
        s = s.next;
      } while (s !== t);
    }
  }
  function Xi(e) {
    var t = e.ref;
    if (t !== null) {
      var s = e.stateNode;
      switch (e.tag) {
        case 5:
          e = s;
          break;
        default:
          e = s;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function ip(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), ip(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[mn],
          delete t[Hs],
          delete t[pi],
          delete t[Ug],
          delete t[$g])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function cp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function up(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || cp(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ji(e, t, s) {
    var i = e.tag;
    if (i === 5 || i === 6)
      ((e = e.stateNode),
        t
          ? s.nodeType === 8
            ? s.parentNode.insertBefore(e, t)
            : s.insertBefore(e, t)
          : (s.nodeType === 8
              ? ((t = s.parentNode), t.insertBefore(e, s))
              : ((t = s), t.appendChild(e)),
            (s = s._reactRootContainer),
            s != null || t.onclick !== null || (t.onclick = to)));
    else if (i !== 4 && ((e = e.child), e !== null))
      for (Ji(e, t, s), e = e.sibling; e !== null; )
        (Ji(e, t, s), (e = e.sibling));
  }
  function Zi(e, t, s) {
    var i = e.tag;
    if (i === 5 || i === 6)
      ((e = e.stateNode), t ? s.insertBefore(e, t) : s.appendChild(e));
    else if (i !== 4 && ((e = e.child), e !== null))
      for (Zi(e, t, s), e = e.sibling; e !== null; )
        (Zi(e, t, s), (e = e.sibling));
  }
  var it = null,
    cn = !1;
  function Yn(e, t, s) {
    for (s = s.child; s !== null; ) (dp(e, t, s), (s = s.sibling));
  }
  function dp(e, t, s) {
    if (hn && typeof hn.onCommitFiberUnmount == "function")
      try {
        hn.onCommitFiberUnmount(Ma, s);
      } catch {}
    switch (s.tag) {
      case 5:
        gt || ns(s, t);
      case 6:
        var i = it,
          u = cn;
        ((it = null),
          Yn(e, t, s),
          (it = i),
          (cn = u),
          it !== null &&
            (cn
              ? ((e = it),
                (s = s.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(s)
                  : e.removeChild(s))
              : it.removeChild(s.stateNode)));
        break;
      case 18:
        it !== null &&
          (cn
            ? ((e = it),
              (s = s.stateNode),
              e.nodeType === 8
                ? fi(e.parentNode, s)
                : e.nodeType === 1 && fi(e, s),
              Ls(e))
            : fi(it, s.stateNode));
        break;
      case 4:
        ((i = it),
          (u = cn),
          (it = s.stateNode.containerInfo),
          (cn = !0),
          Yn(e, t, s),
          (it = i),
          (cn = u));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !gt &&
          ((i = s.updateQueue), i !== null && ((i = i.lastEffect), i !== null))
        ) {
          u = i = i.next;
          do {
            var f = u,
              g = f.destroy;
            ((f = f.tag),
              g !== void 0 && ((f & 2) !== 0 || (f & 4) !== 0) && Yi(s, t, g),
              (u = u.next));
          } while (u !== i);
        }
        Yn(e, t, s);
        break;
      case 1:
        if (
          !gt &&
          (ns(s, t),
          (i = s.stateNode),
          typeof i.componentWillUnmount == "function")
        )
          try {
            ((i.props = s.memoizedProps),
              (i.state = s.memoizedState),
              i.componentWillUnmount());
          } catch (R) {
            Qe(s, t, R);
          }
        Yn(e, t, s);
        break;
      case 21:
        Yn(e, t, s);
        break;
      case 22:
        s.mode & 1
          ? ((gt = (i = gt) || s.memoizedState !== null), Yn(e, t, s), (gt = i))
          : Yn(e, t, s);
        break;
      default:
        Yn(e, t, s);
    }
  }
  function fp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var s = e.stateNode;
      (s === null && (s = e.stateNode = new rx()),
        t.forEach(function (i) {
          var u = px.bind(null, e, i);
          s.has(i) || (s.add(i), i.then(u, u));
        }));
    }
  }
  function un(e, t) {
    var s = t.deletions;
    if (s !== null)
      for (var i = 0; i < s.length; i++) {
        var u = s[i];
        try {
          var f = e,
            g = t,
            R = g;
          e: for (; R !== null; ) {
            switch (R.tag) {
              case 5:
                ((it = R.stateNode), (cn = !1));
                break e;
              case 3:
                ((it = R.stateNode.containerInfo), (cn = !0));
                break e;
              case 4:
                ((it = R.stateNode.containerInfo), (cn = !0));
                break e;
            }
            R = R.return;
          }
          if (it === null) throw Error(o(160));
          (dp(f, g, u), (it = null), (cn = !1));
          var D = u.alternate;
          (D !== null && (D.return = null), (u.return = null));
        } catch (K) {
          Qe(u, t, K);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) (pp(t, e), (t = t.sibling));
  }
  function pp(e, t) {
    var s = e.alternate,
      i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((un(t, e), xn(e), i & 4)) {
          try {
            (ta(3, e, e.return), Co(3, e));
          } catch (ge) {
            Qe(e, e.return, ge);
          }
          try {
            ta(5, e, e.return);
          } catch (ge) {
            Qe(e, e.return, ge);
          }
        }
        break;
      case 1:
        (un(t, e), xn(e), i & 512 && s !== null && ns(s, s.return));
        break;
      case 5:
        if (
          (un(t, e),
          xn(e),
          i & 512 && s !== null && ns(s, s.return),
          e.flags & 32)
        ) {
          var u = e.stateNode;
          try {
            Ss(u, "");
          } catch (ge) {
            Qe(e, e.return, ge);
          }
        }
        if (i & 4 && ((u = e.stateNode), u != null)) {
          var f = e.memoizedProps,
            g = s !== null ? s.memoizedProps : f,
            R = e.type,
            D = e.updateQueue;
          if (((e.updateQueue = null), D !== null))
            try {
              (R === "input" &&
                f.type === "radio" &&
                f.name != null &&
                kn(u, f),
                Tl(R, g));
              var K = Tl(R, f);
              for (g = 0; g < D.length; g += 2) {
                var re = D[g],
                  oe = D[g + 1];
                re === "style"
                  ? Ku(u, oe)
                  : re === "dangerouslySetInnerHTML"
                    ? Wu(u, oe)
                    : re === "children"
                      ? Ss(u, oe)
                      : T(u, re, oe, K);
              }
              switch (R) {
                case "input":
                  pt(u, f);
                  break;
                case "textarea":
                  rn(u, f);
                  break;
                case "select":
                  var ne = u._wrapperState.wasMultiple;
                  u._wrapperState.wasMultiple = !!f.multiple;
                  var he = f.value;
                  he != null
                    ? Ze(u, !!f.multiple, he, !1)
                    : ne !== !!f.multiple &&
                      (f.defaultValue != null
                        ? Ze(u, !!f.multiple, f.defaultValue, !0)
                        : Ze(u, !!f.multiple, f.multiple ? [] : "", !1));
              }
              u[Hs] = f;
            } catch (ge) {
              Qe(e, e.return, ge);
            }
        }
        break;
      case 6:
        if ((un(t, e), xn(e), i & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          ((u = e.stateNode), (f = e.memoizedProps));
          try {
            u.nodeValue = f;
          } catch (ge) {
            Qe(e, e.return, ge);
          }
        }
        break;
      case 3:
        if (
          (un(t, e), xn(e), i & 4 && s !== null && s.memoizedState.isDehydrated)
        )
          try {
            Ls(t.containerInfo);
          } catch (ge) {
            Qe(e, e.return, ge);
          }
        break;
      case 4:
        (un(t, e), xn(e));
        break;
      case 13:
        (un(t, e),
          xn(e),
          (u = e.child),
          u.flags & 8192 &&
            ((f = u.memoizedState !== null),
            (u.stateNode.isHidden = f),
            !f ||
              (u.alternate !== null && u.alternate.memoizedState !== null) ||
              (nc = Ge())),
          i & 4 && fp(e));
        break;
      case 22:
        if (
          ((re = s !== null && s.memoizedState !== null),
          e.mode & 1 ? ((gt = (K = gt) || re), un(t, e), (gt = K)) : un(t, e),
          xn(e),
          i & 8192)
        ) {
          if (
            ((K = e.memoizedState !== null),
            (e.stateNode.isHidden = K) && !re && (e.mode & 1) !== 0)
          )
            for (me = e, re = e.child; re !== null; ) {
              for (oe = me = re; me !== null; ) {
                switch (((ne = me), (he = ne.child), ne.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    ta(4, ne, ne.return);
                    break;
                  case 1:
                    ns(ne, ne.return);
                    var ye = ne.stateNode;
                    if (typeof ye.componentWillUnmount == "function") {
                      ((i = ne), (s = ne.return));
                      try {
                        ((t = i),
                          (ye.props = t.memoizedProps),
                          (ye.state = t.memoizedState),
                          ye.componentWillUnmount());
                      } catch (ge) {
                        Qe(i, s, ge);
                      }
                    }
                    break;
                  case 5:
                    ns(ne, ne.return);
                    break;
                  case 22:
                    if (ne.memoizedState !== null) {
                      yp(oe);
                      continue;
                    }
                }
                he !== null ? ((he.return = ne), (me = he)) : yp(oe);
              }
              re = re.sibling;
            }
          e: for (re = null, oe = e; ; ) {
            if (oe.tag === 5) {
              if (re === null) {
                re = oe;
                try {
                  ((u = oe.stateNode),
                    K
                      ? ((f = u.style),
                        typeof f.setProperty == "function"
                          ? f.setProperty("display", "none", "important")
                          : (f.display = "none"))
                      : ((R = oe.stateNode),
                        (D = oe.memoizedProps.style),
                        (g =
                          D != null && D.hasOwnProperty("display")
                            ? D.display
                            : null),
                        (R.style.display = Qu("display", g))));
                } catch (ge) {
                  Qe(e, e.return, ge);
                }
              }
            } else if (oe.tag === 6) {
              if (re === null)
                try {
                  oe.stateNode.nodeValue = K ? "" : oe.memoizedProps;
                } catch (ge) {
                  Qe(e, e.return, ge);
                }
            } else if (
              ((oe.tag !== 22 && oe.tag !== 23) ||
                oe.memoizedState === null ||
                oe === e) &&
              oe.child !== null
            ) {
              ((oe.child.return = oe), (oe = oe.child));
              continue;
            }
            if (oe === e) break e;
            for (; oe.sibling === null; ) {
              if (oe.return === null || oe.return === e) break e;
              (re === oe && (re = null), (oe = oe.return));
            }
            (re === oe && (re = null),
              (oe.sibling.return = oe.return),
              (oe = oe.sibling));
          }
        }
        break;
      case 19:
        (un(t, e), xn(e), i & 4 && fp(e));
        break;
      case 21:
        break;
      default:
        (un(t, e), xn(e));
    }
  }
  function xn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var s = e.return; s !== null; ) {
            if (cp(s)) {
              var i = s;
              break e;
            }
            s = s.return;
          }
          throw Error(o(160));
        }
        switch (i.tag) {
          case 5:
            var u = i.stateNode;
            i.flags & 32 && (Ss(u, ""), (i.flags &= -33));
            var f = up(e);
            Zi(e, f, u);
            break;
          case 3:
          case 4:
            var g = i.stateNode.containerInfo,
              R = up(e);
            Ji(e, R, g);
            break;
          default:
            throw Error(o(161));
        }
      } catch (D) {
        Qe(e, e.return, D);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ax(e, t, s) {
    ((me = e), hp(e));
  }
  function hp(e, t, s) {
    for (var i = (e.mode & 1) !== 0; me !== null; ) {
      var u = me,
        f = u.child;
      if (u.tag === 22 && i) {
        var g = u.memoizedState !== null || ko;
        if (!g) {
          var R = u.alternate,
            D = (R !== null && R.memoizedState !== null) || gt;
          R = ko;
          var K = gt;
          if (((ko = g), (gt = D) && !K))
            for (me = u; me !== null; )
              ((g = me),
                (D = g.child),
                g.tag === 22 && g.memoizedState !== null
                  ? gp(u)
                  : D !== null
                    ? ((D.return = g), (me = D))
                    : gp(u));
          for (; f !== null; ) ((me = f), hp(f), (f = f.sibling));
          ((me = u), (ko = R), (gt = K));
        }
        mp(e);
      } else
        (u.subtreeFlags & 8772) !== 0 && f !== null
          ? ((f.return = u), (me = f))
          : mp(e);
    }
  }
  function mp(e) {
    for (; me !== null; ) {
      var t = me;
      if ((t.flags & 8772) !== 0) {
        var s = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                gt || Co(5, t);
                break;
              case 1:
                var i = t.stateNode;
                if (t.flags & 4 && !gt)
                  if (s === null) i.componentDidMount();
                  else {
                    var u =
                      t.elementType === t.type
                        ? s.memoizedProps
                        : ln(t.type, s.memoizedProps);
                    i.componentDidUpdate(
                      u,
                      s.memoizedState,
                      i.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var f = t.updateQueue;
                f !== null && yf(t, f, i);
                break;
              case 3:
                var g = t.updateQueue;
                if (g !== null) {
                  if (((s = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        s = t.child.stateNode;
                        break;
                      case 1:
                        s = t.child.stateNode;
                    }
                  yf(t, g, s);
                }
                break;
              case 5:
                var R = t.stateNode;
                if (s === null && t.flags & 4) {
                  s = R;
                  var D = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      D.autoFocus && s.focus();
                      break;
                    case "img":
                      D.src && (s.src = D.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var K = t.alternate;
                  if (K !== null) {
                    var re = K.memoizedState;
                    if (re !== null) {
                      var oe = re.dehydrated;
                      oe !== null && Ls(oe);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(o(163));
            }
          gt || (t.flags & 512 && Xi(t));
        } catch (ne) {
          Qe(t, t.return, ne);
        }
      }
      if (t === e) {
        me = null;
        break;
      }
      if (((s = t.sibling), s !== null)) {
        ((s.return = t.return), (me = s));
        break;
      }
      me = t.return;
    }
  }
  function yp(e) {
    for (; me !== null; ) {
      var t = me;
      if (t === e) {
        me = null;
        break;
      }
      var s = t.sibling;
      if (s !== null) {
        ((s.return = t.return), (me = s));
        break;
      }
      me = t.return;
    }
  }
  function gp(e) {
    for (; me !== null; ) {
      var t = me;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var s = t.return;
            try {
              Co(4, t);
            } catch (D) {
              Qe(t, s, D);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var u = t.return;
              try {
                i.componentDidMount();
              } catch (D) {
                Qe(t, u, D);
              }
            }
            var f = t.return;
            try {
              Xi(t);
            } catch (D) {
              Qe(t, f, D);
            }
            break;
          case 5:
            var g = t.return;
            try {
              Xi(t);
            } catch (D) {
              Qe(t, g, D);
            }
        }
      } catch (D) {
        Qe(t, t.return, D);
      }
      if (t === e) {
        me = null;
        break;
      }
      var R = t.sibling;
      if (R !== null) {
        ((R.return = t.return), (me = R));
        break;
      }
      me = t.return;
    }
  }
  var ox = Math.ceil,
    Eo = O.ReactCurrentDispatcher,
    ec = O.ReactCurrentOwner,
    Kt = O.ReactCurrentBatchConfig,
    _e = 0,
    st = null,
    Je = null,
    ct = 0,
    zt = 0,
    rs = Vn(0),
    tt = 0,
    na = null,
    mr = 0,
    No = 0,
    tc = 0,
    ra = null,
    _t = null,
    nc = 0,
    ss = 1 / 0,
    An = null,
    Ro = !1,
    rc = null,
    Xn = null,
    _o = !1,
    Jn = null,
    To = 0,
    sa = 0,
    sc = null,
    Po = -1,
    Ao = 0;
  function St() {
    return (_e & 6) !== 0 ? Ge() : Po !== -1 ? Po : (Po = Ge());
  }
  function Zn(e) {
    return (e.mode & 1) === 0
      ? 1
      : (_e & 2) !== 0 && ct !== 0
        ? ct & -ct
        : qg.transition !== null
          ? (Ao === 0 && (Ao = cd()), Ao)
          : ((e = De),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : xd(e.type))),
            e);
  }
  function dn(e, t, s, i) {
    if (50 < sa) throw ((sa = 0), (sc = null), Error(o(185)));
    (Rs(e, s, i),
      ((_e & 2) === 0 || e !== st) &&
        (e === st && ((_e & 2) === 0 && (No |= s), tt === 4 && er(e, ct)),
        Tt(e, i),
        s === 1 &&
          _e === 0 &&
          (t.mode & 1) === 0 &&
          ((ss = Ge() + 500), ao && Qn())));
  }
  function Tt(e, t) {
    var s = e.callbackNode;
    qy(e, t);
    var i = Ua(e, e === st ? ct : 0);
    if (i === 0)
      (s !== null && od(s), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((t = i & -i), e.callbackPriority !== t)) {
      if ((s != null && od(s), t === 1))
        (e.tag === 0 ? Bg(vp.bind(null, e)) : rf(vp.bind(null, e)),
          Fg(function () {
            (_e & 6) === 0 && Qn();
          }),
          (s = null));
      else {
        switch (ud(i)) {
          case 1:
            s = Ml;
            break;
          case 4:
            s = ld;
            break;
          case 16:
            s = Ia;
            break;
          case 536870912:
            s = id;
            break;
          default:
            s = Ia;
        }
        s = Np(s, xp.bind(null, e));
      }
      ((e.callbackPriority = t), (e.callbackNode = s));
    }
  }
  function xp(e, t) {
    if (((Po = -1), (Ao = 0), (_e & 6) !== 0)) throw Error(o(327));
    var s = e.callbackNode;
    if (as() && e.callbackNode !== s) return null;
    var i = Ua(e, e === st ? ct : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = Lo(e, i);
    else {
      t = i;
      var u = _e;
      _e |= 2;
      var f = wp();
      (st !== e || ct !== t) && ((An = null), (ss = Ge() + 500), gr(e, t));
      do
        try {
          cx();
          break;
        } catch (R) {
          jp(e, R);
        }
      while (!0);
      (Si(),
        (Eo.current = f),
        (_e = u),
        Je !== null ? (t = 0) : ((st = null), (ct = 0), (t = tt)));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((u = Fl(e)), u !== 0 && ((i = u), (t = ac(e, u)))),
        t === 1)
      )
        throw ((s = na), gr(e, 0), er(e, i), Tt(e, Ge()), s);
      if (t === 6) er(e, i);
      else {
        if (
          ((u = e.current.alternate),
          (i & 30) === 0 &&
            !lx(u) &&
            ((t = Lo(e, i)),
            t === 2 && ((f = Fl(e)), f !== 0 && ((i = f), (t = ac(e, f)))),
            t === 1))
        )
          throw ((s = na), gr(e, 0), er(e, i), Tt(e, Ge()), s);
        switch (((e.finishedWork = u), (e.finishedLanes = i), t)) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            xr(e, _t, An);
            break;
          case 3:
            if (
              (er(e, i),
              (i & 130023424) === i && ((t = nc + 500 - Ge()), 10 < t))
            ) {
              if (Ua(e, 0) !== 0) break;
              if (((u = e.suspendedLanes), (u & i) !== i)) {
                (St(), (e.pingedLanes |= e.suspendedLanes & u));
                break;
              }
              e.timeoutHandle = di(xr.bind(null, e, _t, An), t);
              break;
            }
            xr(e, _t, An);
            break;
          case 4:
            if ((er(e, i), (i & 4194240) === i)) break;
            for (t = e.eventTimes, u = -1; 0 < i; ) {
              var g = 31 - sn(i);
              ((f = 1 << g), (g = t[g]), g > u && (u = g), (i &= ~f));
            }
            if (
              ((i = u),
              (i = Ge() - i),
              (i =
                (120 > i
                  ? 120
                  : 480 > i
                    ? 480
                    : 1080 > i
                      ? 1080
                      : 1920 > i
                        ? 1920
                        : 3e3 > i
                          ? 3e3
                          : 4320 > i
                            ? 4320
                            : 1960 * ox(i / 1960)) - i),
              10 < i)
            ) {
              e.timeoutHandle = di(xr.bind(null, e, _t, An), i);
              break;
            }
            xr(e, _t, An);
            break;
          case 5:
            xr(e, _t, An);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return (Tt(e, Ge()), e.callbackNode === s ? xp.bind(null, e) : null);
  }
  function ac(e, t) {
    var s = ra;
    return (
      e.current.memoizedState.isDehydrated && (gr(e, t).flags |= 256),
      (e = Lo(e, t)),
      e !== 2 && ((t = _t), (_t = s), t !== null && oc(t)),
      e
    );
  }
  function oc(e) {
    _t === null ? (_t = e) : _t.push.apply(_t, e);
  }
  function lx(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var s = t.updateQueue;
        if (s !== null && ((s = s.stores), s !== null))
          for (var i = 0; i < s.length; i++) {
            var u = s[i],
              f = u.getSnapshot;
            u = u.value;
            try {
              if (!an(f(), u)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((s = t.child), t.subtreeFlags & 16384 && s !== null))
        ((s.return = t), (t = s));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function er(e, t) {
    for (
      t &= ~tc,
        t &= ~No,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;
    ) {
      var s = 31 - sn(t),
        i = 1 << s;
      ((e[s] = -1), (t &= ~i));
    }
  }
  function vp(e) {
    if ((_e & 6) !== 0) throw Error(o(327));
    as();
    var t = Ua(e, 0);
    if ((t & 1) === 0) return (Tt(e, Ge()), null);
    var s = Lo(e, t);
    if (e.tag !== 0 && s === 2) {
      var i = Fl(e);
      i !== 0 && ((t = i), (s = ac(e, i)));
    }
    if (s === 1) throw ((s = na), gr(e, 0), er(e, t), Tt(e, Ge()), s);
    if (s === 6) throw Error(o(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      xr(e, _t, An),
      Tt(e, Ge()),
      null
    );
  }
  function lc(e, t) {
    var s = _e;
    _e |= 1;
    try {
      return e(t);
    } finally {
      ((_e = s), _e === 0 && ((ss = Ge() + 500), ao && Qn()));
    }
  }
  function yr(e) {
    Jn !== null && Jn.tag === 0 && (_e & 6) === 0 && as();
    var t = _e;
    _e |= 1;
    var s = Kt.transition,
      i = De;
    try {
      if (((Kt.transition = null), (De = 1), e)) return e();
    } finally {
      ((De = i), (Kt.transition = s), (_e = t), (_e & 6) === 0 && Qn());
    }
  }
  function ic() {
    ((zt = rs.current), Ue(rs));
  }
  function gr(e, t) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var s = e.timeoutHandle;
    if ((s !== -1 && ((e.timeoutHandle = -1), Mg(s)), Je !== null))
      for (s = Je.return; s !== null; ) {
        var i = s;
        switch ((gi(i), i.tag)) {
          case 1:
            ((i = i.type.childContextTypes), i != null && ro());
            break;
          case 3:
            (es(), Ue(Et), Ue(ht), Ti());
            break;
          case 5:
            Ri(i);
            break;
          case 4:
            es();
            break;
          case 13:
            Ue(He);
            break;
          case 19:
            Ue(He);
            break;
          case 10:
            bi(i.type._context);
            break;
          case 22:
          case 23:
            ic();
        }
        s = s.return;
      }
    if (
      ((st = e),
      (Je = e = tr(e.current, null)),
      (ct = zt = t),
      (tt = 0),
      (na = null),
      (tc = No = mr = 0),
      (_t = ra = null),
      fr !== null)
    ) {
      for (t = 0; t < fr.length; t++)
        if (((s = fr[t]), (i = s.interleaved), i !== null)) {
          s.interleaved = null;
          var u = i.next,
            f = s.pending;
          if (f !== null) {
            var g = f.next;
            ((f.next = u), (i.next = g));
          }
          s.pending = i;
        }
      fr = null;
    }
    return e;
  }
  function jp(e, t) {
    do {
      var s = Je;
      try {
        if ((Si(), (yo.current = jo), go)) {
          for (var i = Ve.memoizedState; i !== null; ) {
            var u = i.queue;
            (u !== null && (u.pending = null), (i = i.next));
          }
          go = !1;
        }
        if (
          ((hr = 0),
          (rt = et = Ve = null),
          (Ys = !1),
          (Xs = 0),
          (ec.current = null),
          s === null || s.return === null)
        ) {
          ((tt = 1), (na = t), (Je = null));
          break;
        }
        e: {
          var f = e,
            g = s.return,
            R = s,
            D = t;
          if (
            ((t = ct),
            (R.flags |= 32768),
            D !== null && typeof D == "object" && typeof D.then == "function")
          ) {
            var K = D,
              re = R,
              oe = re.tag;
            if ((re.mode & 1) === 0 && (oe === 0 || oe === 11 || oe === 15)) {
              var ne = re.alternate;
              ne
                ? ((re.updateQueue = ne.updateQueue),
                  (re.memoizedState = ne.memoizedState),
                  (re.lanes = ne.lanes))
                : ((re.updateQueue = null), (re.memoizedState = null));
            }
            var he = Vf(g);
            if (he !== null) {
              ((he.flags &= -257),
                Wf(he, g, R, f, t),
                he.mode & 1 && Hf(f, K, t),
                (t = he),
                (D = K));
              var ye = t.updateQueue;
              if (ye === null) {
                var ge = new Set();
                (ge.add(D), (t.updateQueue = ge));
              } else ye.add(D);
              break e;
            } else {
              if ((t & 1) === 0) {
                (Hf(f, K, t), cc());
                break e;
              }
              D = Error(o(426));
            }
          } else if ($e && R.mode & 1) {
            var Ye = Vf(g);
            if (Ye !== null) {
              ((Ye.flags & 65536) === 0 && (Ye.flags |= 256),
                Wf(Ye, g, R, f, t),
                ji(ts(D, R)));
              break e;
            }
          }
          ((f = D = ts(D, R)),
            tt !== 4 && (tt = 2),
            ra === null ? (ra = [f]) : ra.push(f),
            (f = g));
          do {
            switch (f.tag) {
              case 3:
                ((f.flags |= 65536), (t &= -t), (f.lanes |= t));
                var B = Bf(f, D, t);
                mf(f, B);
                break e;
              case 1:
                R = D;
                var M = f.type,
                  H = f.stateNode;
                if (
                  (f.flags & 128) === 0 &&
                  (typeof M.getDerivedStateFromError == "function" ||
                    (H !== null &&
                      typeof H.componentDidCatch == "function" &&
                      (Xn === null || !Xn.has(H))))
                ) {
                  ((f.flags |= 65536), (t &= -t), (f.lanes |= t));
                  var ie = qf(f, R, t);
                  mf(f, ie);
                  break e;
                }
            }
            f = f.return;
          } while (f !== null);
        }
        bp(s);
      } catch (xe) {
        ((t = xe), Je === s && s !== null && (Je = s = s.return));
        continue;
      }
      break;
    } while (!0);
  }
  function wp() {
    var e = Eo.current;
    return ((Eo.current = jo), e === null ? jo : e);
  }
  function cc() {
    ((tt === 0 || tt === 3 || tt === 2) && (tt = 4),
      st === null ||
        ((mr & 268435455) === 0 && (No & 268435455) === 0) ||
        er(st, ct));
  }
  function Lo(e, t) {
    var s = _e;
    _e |= 2;
    var i = wp();
    (st !== e || ct !== t) && ((An = null), gr(e, t));
    do
      try {
        ix();
        break;
      } catch (u) {
        jp(e, u);
      }
    while (!0);
    if ((Si(), (_e = s), (Eo.current = i), Je !== null)) throw Error(o(261));
    return ((st = null), (ct = 0), tt);
  }
  function ix() {
    for (; Je !== null; ) Sp(Je);
  }
  function cx() {
    for (; Je !== null && !Dy(); ) Sp(Je);
  }
  function Sp(e) {
    var t = Ep(e.alternate, e, zt);
    ((e.memoizedProps = e.pendingProps),
      t === null ? bp(e) : (Je = t),
      (ec.current = null));
  }
  function bp(e) {
    var t = e;
    do {
      var s = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((s = tx(s, t, zt)), s !== null)) {
          Je = s;
          return;
        }
      } else {
        if (((s = nx(s, t)), s !== null)) {
          ((s.flags &= 32767), (Je = s));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((tt = 6), (Je = null));
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        Je = t;
        return;
      }
      Je = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function xr(e, t, s) {
    var i = De,
      u = Kt.transition;
    try {
      ((Kt.transition = null), (De = 1), ux(e, t, s, i));
    } finally {
      ((Kt.transition = u), (De = i));
    }
    return null;
  }
  function ux(e, t, s, i) {
    do as();
    while (Jn !== null);
    if ((_e & 6) !== 0) throw Error(o(327));
    s = e.finishedWork;
    var u = e.finishedLanes;
    if (s === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), s === e.current))
      throw Error(o(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var f = s.lanes | s.childLanes;
    if (
      (Hy(e, f),
      e === st && ((Je = st = null), (ct = 0)),
      ((s.subtreeFlags & 2064) === 0 && (s.flags & 2064) === 0) ||
        _o ||
        ((_o = !0),
        Np(Ia, function () {
          return (as(), null);
        })),
      (f = (s.flags & 15990) !== 0),
      (s.subtreeFlags & 15990) !== 0 || f)
    ) {
      ((f = Kt.transition), (Kt.transition = null));
      var g = De;
      De = 1;
      var R = _e;
      ((_e |= 4),
        (ec.current = null),
        sx(e, s),
        pp(s, e),
        Tg(ci),
        (qa = !!ii),
        (ci = ii = null),
        (e.current = s),
        ax(s),
        Oy(),
        (_e = R),
        (De = g),
        (Kt.transition = f));
    } else e.current = s;
    if (
      (_o && ((_o = !1), (Jn = e), (To = u)),
      (f = e.pendingLanes),
      f === 0 && (Xn = null),
      Fy(s.stateNode),
      Tt(e, Ge()),
      t !== null)
    )
      for (i = e.onRecoverableError, s = 0; s < t.length; s++)
        ((u = t[s]), i(u.value, { componentStack: u.stack, digest: u.digest }));
    if (Ro) throw ((Ro = !1), (e = rc), (rc = null), e);
    return (
      (To & 1) !== 0 && e.tag !== 0 && as(),
      (f = e.pendingLanes),
      (f & 1) !== 0 ? (e === sc ? sa++ : ((sa = 0), (sc = e))) : (sa = 0),
      Qn(),
      null
    );
  }
  function as() {
    if (Jn !== null) {
      var e = ud(To),
        t = Kt.transition,
        s = De;
      try {
        if (((Kt.transition = null), (De = 16 > e ? 16 : e), Jn === null))
          var i = !1;
        else {
          if (((e = Jn), (Jn = null), (To = 0), (_e & 6) !== 0))
            throw Error(o(331));
          var u = _e;
          for (_e |= 4, me = e.current; me !== null; ) {
            var f = me,
              g = f.child;
            if ((me.flags & 16) !== 0) {
              var R = f.deletions;
              if (R !== null) {
                for (var D = 0; D < R.length; D++) {
                  var K = R[D];
                  for (me = K; me !== null; ) {
                    var re = me;
                    switch (re.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ta(8, re, f);
                    }
                    var oe = re.child;
                    if (oe !== null) ((oe.return = re), (me = oe));
                    else
                      for (; me !== null; ) {
                        re = me;
                        var ne = re.sibling,
                          he = re.return;
                        if ((ip(re), re === K)) {
                          me = null;
                          break;
                        }
                        if (ne !== null) {
                          ((ne.return = he), (me = ne));
                          break;
                        }
                        me = he;
                      }
                  }
                }
                var ye = f.alternate;
                if (ye !== null) {
                  var ge = ye.child;
                  if (ge !== null) {
                    ye.child = null;
                    do {
                      var Ye = ge.sibling;
                      ((ge.sibling = null), (ge = Ye));
                    } while (ge !== null);
                  }
                }
                me = f;
              }
            }
            if ((f.subtreeFlags & 2064) !== 0 && g !== null)
              ((g.return = f), (me = g));
            else
              e: for (; me !== null; ) {
                if (((f = me), (f.flags & 2048) !== 0))
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      ta(9, f, f.return);
                  }
                var B = f.sibling;
                if (B !== null) {
                  ((B.return = f.return), (me = B));
                  break e;
                }
                me = f.return;
              }
          }
          var M = e.current;
          for (me = M; me !== null; ) {
            g = me;
            var H = g.child;
            if ((g.subtreeFlags & 2064) !== 0 && H !== null)
              ((H.return = g), (me = H));
            else
              e: for (g = M; me !== null; ) {
                if (((R = me), (R.flags & 2048) !== 0))
                  try {
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Co(9, R);
                    }
                  } catch (xe) {
                    Qe(R, R.return, xe);
                  }
                if (R === g) {
                  me = null;
                  break e;
                }
                var ie = R.sibling;
                if (ie !== null) {
                  ((ie.return = R.return), (me = ie));
                  break e;
                }
                me = R.return;
              }
          }
          if (
            ((_e = u),
            Qn(),
            hn && typeof hn.onPostCommitFiberRoot == "function")
          )
            try {
              hn.onPostCommitFiberRoot(Ma, e);
            } catch {}
          i = !0;
        }
        return i;
      } finally {
        ((De = s), (Kt.transition = t));
      }
    }
    return !1;
  }
  function kp(e, t, s) {
    ((t = ts(s, t)),
      (t = Bf(e, t, 1)),
      (e = Gn(e, t, 1)),
      (t = St()),
      e !== null && (Rs(e, 1, t), Tt(e, t)));
  }
  function Qe(e, t, s) {
    if (e.tag === 3) kp(e, e, s);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          kp(t, e, s);
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof i.componentDidCatch == "function" &&
              (Xn === null || !Xn.has(i)))
          ) {
            ((e = ts(s, e)),
              (e = qf(t, e, 1)),
              (t = Gn(t, e, 1)),
              (e = St()),
              t !== null && (Rs(t, 1, e), Tt(t, e)));
            break;
          }
        }
        t = t.return;
      }
  }
  function dx(e, t, s) {
    var i = e.pingCache;
    (i !== null && i.delete(t),
      (t = St()),
      (e.pingedLanes |= e.suspendedLanes & s),
      st === e &&
        (ct & s) === s &&
        (tt === 4 || (tt === 3 && (ct & 130023424) === ct && 500 > Ge() - nc)
          ? gr(e, 0)
          : (tc |= s)),
      Tt(e, t));
  }
  function Cp(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = za), (za <<= 1), (za & 130023424) === 0 && (za = 4194304)));
    var s = St();
    ((e = _n(e, t)), e !== null && (Rs(e, t, s), Tt(e, s)));
  }
  function fx(e) {
    var t = e.memoizedState,
      s = 0;
    (t !== null && (s = t.retryLane), Cp(e, s));
  }
  function px(e, t) {
    var s = 0;
    switch (e.tag) {
      case 13:
        var i = e.stateNode,
          u = e.memoizedState;
        u !== null && (s = u.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    (i !== null && i.delete(t), Cp(e, s));
  }
  var Ep;
  Ep = function (e, t, s) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || Et.current) Rt = !0;
      else {
        if ((e.lanes & s) === 0 && (t.flags & 128) === 0)
          return ((Rt = !1), ex(e, t, s));
        Rt = (e.flags & 131072) !== 0;
      }
    else ((Rt = !1), $e && (t.flags & 1048576) !== 0 && sf(t, lo, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var i = t.type;
        (bo(e, t), (e = t.pendingProps));
        var u = Qr(t, ht.current);
        (Zr(t, s), (u = Li(null, t, i, e, u, s)));
        var f = Di();
        return (
          (t.flags |= 1),
          typeof u == "object" &&
          u !== null &&
          typeof u.render == "function" &&
          u.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              Nt(i) ? ((f = !0), so(t)) : (f = !1),
              (t.memoizedState =
                u.state !== null && u.state !== void 0 ? u.state : null),
              Ei(t),
              (u.updater = wo),
              (t.stateNode = u),
              (u._reactInternals = t),
              Ui(t, i, e, s),
              (t = Hi(null, t, i, !0, f, s)))
            : ((t.tag = 0), $e && f && yi(t), wt(null, t, u, s), (t = t.child)),
          t
        );
      case 16:
        i = t.elementType;
        e: {
          switch (
            (bo(e, t),
            (e = t.pendingProps),
            (u = i._init),
            (i = u(i._payload)),
            (t.type = i),
            (u = t.tag = mx(i)),
            (e = ln(i, e)),
            u)
          ) {
            case 0:
              t = qi(null, t, i, e, s);
              break e;
            case 1:
              t = Jf(null, t, i, e, s);
              break e;
            case 11:
              t = Qf(null, t, i, e, s);
              break e;
            case 14:
              t = Kf(null, t, i, ln(i.type, e), s);
              break e;
          }
          throw Error(o(306, i, ""));
        }
        return t;
      case 0:
        return (
          (i = t.type),
          (u = t.pendingProps),
          (u = t.elementType === i ? u : ln(i, u)),
          qi(e, t, i, u, s)
        );
      case 1:
        return (
          (i = t.type),
          (u = t.pendingProps),
          (u = t.elementType === i ? u : ln(i, u)),
          Jf(e, t, i, u, s)
        );
      case 3:
        e: {
          if ((Zf(t), e === null)) throw Error(o(387));
          ((i = t.pendingProps),
            (f = t.memoizedState),
            (u = f.element),
            hf(e, t),
            ho(t, i, null, s));
          var g = t.memoizedState;
          if (((i = g.element), f.isDehydrated))
            if (
              ((f = {
                element: i,
                isDehydrated: !1,
                cache: g.cache,
                pendingSuspenseBoundaries: g.pendingSuspenseBoundaries,
                transitions: g.transitions,
              }),
              (t.updateQueue.baseState = f),
              (t.memoizedState = f),
              t.flags & 256)
            ) {
              ((u = ts(Error(o(423)), t)), (t = ep(e, t, i, s, u)));
              break e;
            } else if (i !== u) {
              ((u = ts(Error(o(424)), t)), (t = ep(e, t, i, s, u)));
              break e;
            } else
              for (
                Ft = Hn(t.stateNode.containerInfo.firstChild),
                  Mt = t,
                  $e = !0,
                  on = null,
                  s = ff(t, null, i, s),
                  t.child = s;
                s;
              )
                ((s.flags = (s.flags & -3) | 4096), (s = s.sibling));
          else {
            if ((Yr(), i === u)) {
              t = Pn(e, t, s);
              break e;
            }
            wt(e, t, i, s);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          gf(t),
          e === null && vi(t),
          (i = t.type),
          (u = t.pendingProps),
          (f = e !== null ? e.memoizedProps : null),
          (g = u.children),
          ui(i, u) ? (g = null) : f !== null && ui(i, f) && (t.flags |= 32),
          Xf(e, t),
          wt(e, t, g, s),
          t.child
        );
      case 6:
        return (e === null && vi(t), null);
      case 13:
        return tp(e, t, s);
      case 4:
        return (
          Ni(t, t.stateNode.containerInfo),
          (i = t.pendingProps),
          e === null ? (t.child = Xr(t, null, i, s)) : wt(e, t, i, s),
          t.child
        );
      case 11:
        return (
          (i = t.type),
          (u = t.pendingProps),
          (u = t.elementType === i ? u : ln(i, u)),
          Qf(e, t, i, u, s)
        );
      case 7:
        return (wt(e, t, t.pendingProps, s), t.child);
      case 8:
        return (wt(e, t, t.pendingProps.children, s), t.child);
      case 12:
        return (wt(e, t, t.pendingProps.children, s), t.child);
      case 10:
        e: {
          if (
            ((i = t.type._context),
            (u = t.pendingProps),
            (f = t.memoizedProps),
            (g = u.value),
            Fe(uo, i._currentValue),
            (i._currentValue = g),
            f !== null)
          )
            if (an(f.value, g)) {
              if (f.children === u.children && !Et.current) {
                t = Pn(e, t, s);
                break e;
              }
            } else
              for (f = t.child, f !== null && (f.return = t); f !== null; ) {
                var R = f.dependencies;
                if (R !== null) {
                  g = f.child;
                  for (var D = R.firstContext; D !== null; ) {
                    if (D.context === i) {
                      if (f.tag === 1) {
                        ((D = Tn(-1, s & -s)), (D.tag = 2));
                        var K = f.updateQueue;
                        if (K !== null) {
                          K = K.shared;
                          var re = K.pending;
                          (re === null
                            ? (D.next = D)
                            : ((D.next = re.next), (re.next = D)),
                            (K.pending = D));
                        }
                      }
                      ((f.lanes |= s),
                        (D = f.alternate),
                        D !== null && (D.lanes |= s),
                        ki(f.return, s, t),
                        (R.lanes |= s));
                      break;
                    }
                    D = D.next;
                  }
                } else if (f.tag === 10) g = f.type === t.type ? null : f.child;
                else if (f.tag === 18) {
                  if (((g = f.return), g === null)) throw Error(o(341));
                  ((g.lanes |= s),
                    (R = g.alternate),
                    R !== null && (R.lanes |= s),
                    ki(g, s, t),
                    (g = f.sibling));
                } else g = f.child;
                if (g !== null) g.return = f;
                else
                  for (g = f; g !== null; ) {
                    if (g === t) {
                      g = null;
                      break;
                    }
                    if (((f = g.sibling), f !== null)) {
                      ((f.return = g.return), (g = f));
                      break;
                    }
                    g = g.return;
                  }
                f = g;
              }
          (wt(e, t, u.children, s), (t = t.child));
        }
        return t;
      case 9:
        return (
          (u = t.type),
          (i = t.pendingProps.children),
          Zr(t, s),
          (u = Wt(u)),
          (i = i(u)),
          (t.flags |= 1),
          wt(e, t, i, s),
          t.child
        );
      case 14:
        return (
          (i = t.type),
          (u = ln(i, t.pendingProps)),
          (u = ln(i.type, u)),
          Kf(e, t, i, u, s)
        );
      case 15:
        return Gf(e, t, t.type, t.pendingProps, s);
      case 17:
        return (
          (i = t.type),
          (u = t.pendingProps),
          (u = t.elementType === i ? u : ln(i, u)),
          bo(e, t),
          (t.tag = 1),
          Nt(i) ? ((e = !0), so(t)) : (e = !1),
          Zr(t, s),
          Uf(t, i, u),
          Ui(t, i, u, s),
          Hi(null, t, i, !0, e, s)
        );
      case 19:
        return rp(e, t, s);
      case 22:
        return Yf(e, t, s);
    }
    throw Error(o(156, t.tag));
  };
  function Np(e, t) {
    return ad(e, t);
  }
  function hx(e, t, s, i) {
    ((this.tag = e),
      (this.key = s),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = i),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Gt(e, t, s, i) {
    return new hx(e, t, s, i);
  }
  function uc(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function mx(e) {
    if (typeof e == "function") return uc(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Z)) return 11;
      if (e === G) return 14;
    }
    return 2;
  }
  function tr(e, t) {
    var s = e.alternate;
    return (
      s === null
        ? ((s = Gt(e.tag, t, e.key, e.mode)),
          (s.elementType = e.elementType),
          (s.type = e.type),
          (s.stateNode = e.stateNode),
          (s.alternate = e),
          (e.alternate = s))
        : ((s.pendingProps = t),
          (s.type = e.type),
          (s.flags = 0),
          (s.subtreeFlags = 0),
          (s.deletions = null)),
      (s.flags = e.flags & 14680064),
      (s.childLanes = e.childLanes),
      (s.lanes = e.lanes),
      (s.child = e.child),
      (s.memoizedProps = e.memoizedProps),
      (s.memoizedState = e.memoizedState),
      (s.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (s.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (s.sibling = e.sibling),
      (s.index = e.index),
      (s.ref = e.ref),
      s
    );
  }
  function Do(e, t, s, i, u, f) {
    var g = 2;
    if (((i = e), typeof e == "function")) uc(e) && (g = 1);
    else if (typeof e == "string") g = 5;
    else
      e: switch (e) {
        case U:
          return vr(s.children, u, f, t);
        case Y:
          ((g = 8), (u |= 8));
          break;
        case le:
          return (
            (e = Gt(12, s, t, u | 2)),
            (e.elementType = le),
            (e.lanes = f),
            e
          );
        case ue:
          return (
            (e = Gt(13, s, t, u)),
            (e.elementType = ue),
            (e.lanes = f),
            e
          );
        case V:
          return ((e = Gt(19, s, t, u)), (e.elementType = V), (e.lanes = f), e);
        case ee:
          return Oo(s, u, f, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ae:
                g = 10;
                break e;
              case ce:
                g = 9;
                break e;
              case Z:
                g = 11;
                break e;
              case G:
                g = 14;
                break e;
              case Q:
                ((g = 16), (i = null));
                break e;
            }
          throw Error(o(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = Gt(g, s, t, u)),
      (t.elementType = e),
      (t.type = i),
      (t.lanes = f),
      t
    );
  }
  function vr(e, t, s, i) {
    return ((e = Gt(7, e, i, t)), (e.lanes = s), e);
  }
  function Oo(e, t, s, i) {
    return (
      (e = Gt(22, e, i, t)),
      (e.elementType = ee),
      (e.lanes = s),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function dc(e, t, s) {
    return ((e = Gt(6, e, null, t)), (e.lanes = s), e);
  }
  function fc(e, t, s) {
    return (
      (t = Gt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = s),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function yx(e, t, s, i, u) {
    ((this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = zl(0)),
      (this.expirationTimes = zl(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = zl(0)),
      (this.identifierPrefix = i),
      (this.onRecoverableError = u),
      (this.mutableSourceEagerHydrationData = null));
  }
  function pc(e, t, s, i, u, f, g, R, D) {
    return (
      (e = new yx(e, t, s, R, D)),
      t === 1 ? ((t = 1), f === !0 && (t |= 8)) : (t = 0),
      (f = Gt(3, null, null, t)),
      (e.current = f),
      (f.stateNode = e),
      (f.memoizedState = {
        element: i,
        isDehydrated: s,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Ei(f),
      e
    );
  }
  function gx(e, t, s) {
    var i =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: z,
      key: i == null ? null : "" + i,
      children: e,
      containerInfo: t,
      implementation: s,
    };
  }
  function Rp(e) {
    if (!e) return Wn;
    e = e._reactInternals;
    e: {
      if (lr(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Nt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var s = e.type;
      if (Nt(s)) return tf(e, s, t);
    }
    return t;
  }
  function _p(e, t, s, i, u, f, g, R, D) {
    return (
      (e = pc(s, i, !0, e, u, f, g, R, D)),
      (e.context = Rp(null)),
      (s = e.current),
      (i = St()),
      (u = Zn(s)),
      (f = Tn(i, u)),
      (f.callback = t ?? null),
      Gn(s, f, u),
      (e.current.lanes = u),
      Rs(e, u, i),
      Tt(e, i),
      e
    );
  }
  function Io(e, t, s, i) {
    var u = t.current,
      f = St(),
      g = Zn(u);
    return (
      (s = Rp(s)),
      t.context === null ? (t.context = s) : (t.pendingContext = s),
      (t = Tn(f, g)),
      (t.payload = { element: e }),
      (i = i === void 0 ? null : i),
      i !== null && (t.callback = i),
      (e = Gn(u, t, g)),
      e !== null && (dn(e, u, g, f), po(e, u, g)),
      g
    );
  }
  function Mo(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Tp(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var s = e.retryLane;
      e.retryLane = s !== 0 && s < t ? s : t;
    }
  }
  function hc(e, t) {
    (Tp(e, t), (e = e.alternate) && Tp(e, t));
  }
  function xx() {
    return null;
  }
  var Pp =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function mc(e) {
    this._internalRoot = e;
  }
  ((Fo.prototype.render = mc.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      Io(e, t, null, null);
    }),
    (Fo.prototype.unmount = mc.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (yr(function () {
            Io(null, e, null, null);
          }),
            (t[Cn] = null));
        }
      }));
  function Fo(e) {
    this._internalRoot = e;
  }
  Fo.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = pd();
      e = { blockedOn: null, target: e, priority: t };
      for (var s = 0; s < $n.length && t !== 0 && t < $n[s].priority; s++);
      ($n.splice(s, 0, e), s === 0 && yd(e));
    }
  };
  function yc(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function zo(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Ap() {}
  function vx(e, t, s, i, u) {
    if (u) {
      if (typeof i == "function") {
        var f = i;
        i = function () {
          var K = Mo(g);
          f.call(K);
        };
      }
      var g = _p(t, i, e, 0, null, !1, !1, "", Ap);
      return (
        (e._reactRootContainer = g),
        (e[Cn] = g.current),
        Bs(e.nodeType === 8 ? e.parentNode : e),
        yr(),
        g
      );
    }
    for (; (u = e.lastChild); ) e.removeChild(u);
    if (typeof i == "function") {
      var R = i;
      i = function () {
        var K = Mo(D);
        R.call(K);
      };
    }
    var D = pc(e, 0, !1, null, null, !1, !1, "", Ap);
    return (
      (e._reactRootContainer = D),
      (e[Cn] = D.current),
      Bs(e.nodeType === 8 ? e.parentNode : e),
      yr(function () {
        Io(t, D, s, i);
      }),
      D
    );
  }
  function Uo(e, t, s, i, u) {
    var f = s._reactRootContainer;
    if (f) {
      var g = f;
      if (typeof u == "function") {
        var R = u;
        u = function () {
          var D = Mo(g);
          R.call(D);
        };
      }
      Io(t, g, e, u);
    } else g = vx(s, t, e, u, i);
    return Mo(g);
  }
  ((dd = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var s = Ns(t.pendingLanes);
          s !== 0 &&
            (Ul(t, s | 1),
            Tt(t, Ge()),
            (_e & 6) === 0 && ((ss = Ge() + 500), Qn()));
        }
        break;
      case 13:
        (yr(function () {
          var i = _n(e, 1);
          if (i !== null) {
            var u = St();
            dn(i, e, 1, u);
          }
        }),
          hc(e, 1));
    }
  }),
    ($l = function (e) {
      if (e.tag === 13) {
        var t = _n(e, 134217728);
        if (t !== null) {
          var s = St();
          dn(t, e, 134217728, s);
        }
        hc(e, 134217728);
      }
    }),
    (fd = function (e) {
      if (e.tag === 13) {
        var t = Zn(e),
          s = _n(e, t);
        if (s !== null) {
          var i = St();
          dn(s, e, t, i);
        }
        hc(e, t);
      }
    }),
    (pd = function () {
      return De;
    }),
    (hd = function (e, t) {
      var s = De;
      try {
        return ((De = e), t());
      } finally {
        De = s;
      }
    }),
    (Ll = function (e, t, s) {
      switch (t) {
        case "input":
          if ((pt(e, s), (t = s.name), s.type === "radio" && t != null)) {
            for (s = e; s.parentNode; ) s = s.parentNode;
            for (
              s = s.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < s.length;
              t++
            ) {
              var i = s[t];
              if (i !== e && i.form === e.form) {
                var u = no(i);
                if (!u) throw Error(o(90));
                (Re(i), pt(i, u));
              }
            }
          }
          break;
        case "textarea":
          rn(e, s);
          break;
        case "select":
          ((t = s.value), t != null && Ze(e, !!s.multiple, t, !1));
      }
    }),
    (Ju = lc),
    (Zu = yr));
  var jx = { usingClientEntryPoint: !1, Events: [Vs, Vr, no, Yu, Xu, lc] },
    aa = {
      findFiberByHostInstance: ir,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    wx = {
      bundleType: aa.bundleType,
      version: aa.version,
      rendererPackageName: aa.rendererPackageName,
      rendererConfig: aa.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: O.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = rd(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: aa.findFiberByHostInstance || xx,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $o = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$o.isDisabled && $o.supportsFiber)
      try {
        ((Ma = $o.inject(wx)), (hn = $o));
      } catch {}
  }
  return (
    (Pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jx),
    (Pt.createPortal = function (e, t) {
      var s =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!yc(t)) throw Error(o(200));
      return gx(e, t, null, s);
    }),
    (Pt.createRoot = function (e, t) {
      if (!yc(e)) throw Error(o(299));
      var s = !1,
        i = "",
        u = Pp;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (s = !0),
          t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (u = t.onRecoverableError)),
        (t = pc(e, 1, !1, null, null, s, !1, i, u)),
        (e[Cn] = t.current),
        Bs(e.nodeType === 8 ? e.parentNode : e),
        new mc(t)
      );
    }),
    (Pt.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(o(188))
          : ((e = Object.keys(e).join(",")), Error(o(268, e)));
      return ((e = rd(t)), (e = e === null ? null : e.stateNode), e);
    }),
    (Pt.flushSync = function (e) {
      return yr(e);
    }),
    (Pt.hydrate = function (e, t, s) {
      if (!zo(t)) throw Error(o(200));
      return Uo(null, e, t, !0, s);
    }),
    (Pt.hydrateRoot = function (e, t, s) {
      if (!yc(e)) throw Error(o(405));
      var i = (s != null && s.hydratedSources) || null,
        u = !1,
        f = "",
        g = Pp;
      if (
        (s != null &&
          (s.unstable_strictMode === !0 && (u = !0),
          s.identifierPrefix !== void 0 && (f = s.identifierPrefix),
          s.onRecoverableError !== void 0 && (g = s.onRecoverableError)),
        (t = _p(t, null, e, 1, s ?? null, u, !1, f, g)),
        (e[Cn] = t.current),
        Bs(e),
        i)
      )
        for (e = 0; e < i.length; e++)
          ((s = i[e]),
            (u = s._getVersion),
            (u = u(s._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [s, u])
              : t.mutableSourceEagerHydrationData.push(s, u));
      return new Fo(t);
    }),
    (Pt.render = function (e, t, s) {
      if (!zo(t)) throw Error(o(200));
      return Uo(null, e, t, !1, s);
    }),
    (Pt.unmountComponentAtNode = function (e) {
      if (!zo(e)) throw Error(o(40));
      return e._reactRootContainer
        ? (yr(function () {
            Uo(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[Cn] = null));
            });
          }),
          !0)
        : !1;
    }),
    (Pt.unstable_batchedUpdates = lc),
    (Pt.unstable_renderSubtreeIntoContainer = function (e, t, s, i) {
      if (!zo(s)) throw Error(o(200));
      if (e == null || e._reactInternals === void 0) throw Error(o(38));
      return Uo(e, t, s, !1, i);
    }),
    (Pt.version = "18.3.1-next-f1338f8080-20240426"),
    Pt
  );
}
var Up;
function $h() {
  if (Up) return vc.exports;
  Up = 1;
  function n() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return (n(), (vc.exports = Rx()), vc.exports);
}
var $p;
function _x() {
  if ($p) return Bo;
  $p = 1;
  var n = $h();
  return ((Bo.createRoot = n.createRoot), (Bo.hydrateRoot = n.hydrateRoot), Bo);
}
var Tx = _x();
const Px = Uh(Tx);
/**
 * react-router v7.18.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ var gu = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,
  Bh = /^[\\/]{2}/;
function Ax(n, a) {
  return a + n.replace(/\\/g, "/");
}
var Bp = "popstate";
function qp(n) {
  return (
    typeof n == "object" &&
    n != null &&
    "pathname" in n &&
    "search" in n &&
    "hash" in n &&
    "state" in n &&
    "key" in n
  );
}
function Lx(n = {}) {
  function a(l, c) {
    var v;
    let d = (v = c.state) == null ? void 0 : v.masked,
      { pathname: p, search: h, hash: y } = d || l.location;
    return eu(
      "",
      { pathname: p, search: h, hash: y },
      (c.state && c.state.usr) || null,
      (c.state && c.state.key) || "default",
      d
        ? {
            pathname: l.location.pathname,
            search: l.location.search,
            hash: l.location.hash,
          }
        : void 0,
    );
  }
  function o(l, c) {
    return typeof c == "string" ? c : _r(c);
  }
  return Ox(a, o, null, n);
}
function Be(n, a) {
  if (n === !1 || n === null || typeof n > "u") throw new Error(a);
}
function Jt(n, a) {
  if (!n) {
    typeof console < "u" && console.warn(a);
    try {
      throw new Error(a);
    } catch {}
  }
}
function Dx() {
  return Math.random().toString(36).substring(2, 10);
}
function Hp(n, a) {
  return {
    usr: n.state,
    key: n.key,
    idx: a,
    masked: n.mask
      ? { pathname: n.pathname, search: n.search, hash: n.hash }
      : void 0,
  };
}
function eu(n, a, o = null, l, c) {
  return {
    pathname: typeof n == "string" ? n : n.pathname,
    search: "",
    hash: "",
    ...(typeof a == "string" ? hs(a) : a),
    state: o,
    key: (a && a.key) || l || Dx(),
    mask: c,
  };
}
function _r({ pathname: n = "/", search: a = "", hash: o = "" }) {
  return (
    a && a !== "?" && (n += a.charAt(0) === "?" ? a : "?" + a),
    o && o !== "#" && (n += o.charAt(0) === "#" ? o : "#" + o),
    n
  );
}
function hs(n) {
  let a = {};
  if (n) {
    let o = n.indexOf("#");
    o >= 0 && ((a.hash = n.substring(o)), (n = n.substring(0, o)));
    let l = n.indexOf("?");
    (l >= 0 && ((a.search = n.substring(l)), (n = n.substring(0, l))),
      n && (a.pathname = n));
  }
  return a;
}
function Ox(n, a, o, l = {}) {
  let { window: c = document.defaultView, v5Compat: d = !1 } = l,
    p = c.history,
    h = "POP",
    y = null,
    v = x();
  v == null && ((v = 0), p.replaceState({ ...p.state, idx: v }, ""));
  function x() {
    return (p.state || { idx: null }).idx;
  }
  function w() {
    h = "POP";
    let _ = x(),
      b = _ == null ? null : _ - v;
    ((v = _), y && y({ action: h, location: L.location, delta: b }));
  }
  function E(_, b) {
    h = "PUSH";
    let k = qp(_) ? _ : eu(L.location, _, b);
    v = x() + 1;
    let T = Hp(k, v),
      O = L.createHref(k.mask || k);
    try {
      p.pushState(T, "", O);
    } catch (A) {
      if (A instanceof DOMException && A.name === "DataCloneError") throw A;
      c.location.assign(O);
    }
    d && y && y({ action: h, location: L.location, delta: 1 });
  }
  function N(_, b) {
    h = "REPLACE";
    let k = qp(_) ? _ : eu(L.location, _, b);
    v = x();
    let T = Hp(k, v),
      O = L.createHref(k.mask || k);
    (p.replaceState(T, "", O),
      d && y && y({ action: h, location: L.location, delta: 0 }));
  }
  function P(_) {
    return Ix(c, _);
  }
  let L = {
    get action() {
      return h;
    },
    get location() {
      return n(c, p);
    },
    listen(_) {
      if (y) throw new Error("A history only accepts one active listener");
      return (
        c.addEventListener(Bp, w),
        (y = _),
        () => {
          (c.removeEventListener(Bp, w), (y = null));
        }
      );
    },
    createHref(_) {
      return a(c, _);
    },
    createURL: P,
    encodeLocation(_) {
      let b = P(_);
      return { pathname: b.pathname, search: b.search, hash: b.hash };
    },
    push: E,
    replace: N,
    go(_) {
      return p.go(_);
    },
  };
  return L;
}
function Ix(n, a, o = !1) {
  let l = "http://localhost";
  (n &&
    (l = n.location.origin !== "null" ? n.location.origin : n.location.href),
    Be(l, "No window.location.(origin|href) available to create URL"));
  let c = typeof a == "string" ? a : _r(a);
  return (
    (c = c.replace(/ $/, "%20")),
    !o && Bh.test(c) && (c = l + c),
    new URL(c, l)
  );
}
function qh(n, a, o = "/") {
  return Mx(n, a, o, !1);
}
function Mx(n, a, o, l, c) {
  let d = typeof a == "string" ? hs(a) : a,
    p = Dn(d.pathname || "/", o);
  if (p == null) return null;
  let h = Fx(n),
    y = null,
    v = Gx(p);
  for (let x = 0; y == null && x < h.length; ++x) y = Kx(h[x], v, l);
  return y;
}
function Fx(n) {
  let a = Hh(n);
  return (zx(a), a);
}
function Hh(n, a = [], o = [], l = "", c = !1) {
  let d = (p, h, y = c, v) => {
    let x = {
      relativePath: v === void 0 ? p.path || "" : v,
      caseSensitive: p.caseSensitive === !0,
      childrenIndex: h,
      route: p,
    };
    if (x.relativePath.startsWith("/")) {
      if (!x.relativePath.startsWith(l) && y) return;
      (Be(
        x.relativePath.startsWith(l),
        `Absolute route path "${x.relativePath}" nested under path "${l}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (x.relativePath = x.relativePath.slice(l.length)));
    }
    let w = fn([l, x.relativePath]),
      E = o.concat(x);
    (p.children &&
      p.children.length > 0 &&
      (Be(
        p.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${w}".`,
      ),
      Hh(p.children, a, E, w, y)),
      !(p.path == null && !p.index) &&
        a.push({
          path: w,
          score: Wx(w, p.index),
          routesMeta: E.map((N, P) => {
            let [L, _] = Qh(
              N.relativePath,
              N.caseSensitive,
              P === E.length - 1,
            );
            return { ...N, matcher: L, compiledParams: _ };
          }),
        }));
  };
  return (
    n.forEach((p, h) => {
      var y;
      if (p.path === "" || !((y = p.path) != null && y.includes("?"))) d(p, h);
      else for (let v of Vh(p.path)) d(p, h, !0, v);
    }),
    a
  );
}
function Vh(n) {
  let a = n.split("/");
  if (a.length === 0) return [];
  let [o, ...l] = a,
    c = o.endsWith("?"),
    d = o.replace(/\?$/, "");
  if (l.length === 0) return c ? [d, ""] : [d];
  let p = Vh(l.join("/")),
    h = [];
  return (
    h.push(...p.map((y) => (y === "" ? d : [d, y].join("/")))),
    c && h.push(...p),
    h.map((y) => (n.startsWith("/") && y === "" ? "/" : y))
  );
}
function zx(n) {
  n.sort((a, o) =>
    a.score !== o.score
      ? o.score - a.score
      : Qx(
          a.routesMeta.map((l) => l.childrenIndex),
          o.routesMeta.map((l) => l.childrenIndex),
        ),
  );
}
var Ux = /^:[\w-]+$/,
  $x = 3,
  Bx = 2,
  qx = 1,
  Hx = 10,
  Vx = -2,
  Vp = (n) => n === "*";
function Wx(n, a) {
  let o = n.split("/"),
    l = o.length;
  return (
    o.some(Vp) && (l += Vx),
    a && (l += Bx),
    o
      .filter((c) => !Vp(c))
      .reduce((c, d) => c + (Ux.test(d) ? $x : d === "" ? qx : Hx), l)
  );
}
function Qx(n, a) {
  return n.length === a.length && n.slice(0, -1).every((l, c) => l === a[c])
    ? n[n.length - 1] - a[a.length - 1]
    : 0;
}
function Kx(n, a, o = !1) {
  let { routesMeta: l } = n,
    c = {},
    d = "/",
    p = [];
  for (let h = 0; h < l.length; ++h) {
    let y = l[h],
      v = h === l.length - 1,
      x = d === "/" ? a : a.slice(d.length) || "/",
      w = { path: y.relativePath, caseSensitive: y.caseSensitive, end: v },
      E =
        y.matcher && y.compiledParams
          ? Wh(w, x, y.matcher, y.compiledParams)
          : cl(w, x),
      N = y.route;
    if (
      (!E &&
        v &&
        o &&
        !l[l.length - 1].route.index &&
        (E = cl(
          { path: y.relativePath, caseSensitive: y.caseSensitive, end: !1 },
          x,
        )),
      !E)
    )
      return null;
    (Object.assign(c, E.params),
      p.push({
        params: c,
        pathname: fn([d, E.pathname]),
        pathnameBase: Jx(fn([d, E.pathnameBase])),
        route: N,
      }),
      E.pathnameBase !== "/" && (d = fn([d, E.pathnameBase])));
  }
  return p;
}
function cl(n, a) {
  typeof n == "string" && (n = { path: n, caseSensitive: !1, end: !0 });
  let [o, l] = Qh(n.path, n.caseSensitive, n.end);
  return Wh(n, a, o, l);
}
function Wh(n, a, o, l) {
  let c = a.match(o);
  if (!c) return null;
  let d = c[0],
    p = fs(d, 1),
    h = c.slice(1);
  return {
    params: l.reduce((v, { paramName: x, isOptional: w }, E) => {
      if (x === "*") {
        let P = h[E] || "";
        p = fs(d.slice(0, d.length - P.length), 1);
      }
      const N = h[E];
      return (
        w && !N ? (v[x] = void 0) : (v[x] = (N || "").replace(/%2F/g, "/")),
        v
      );
    }, {}),
    pathname: d,
    pathnameBase: p,
    pattern: n,
  };
}
function Qh(n, a = !1, o = !0) {
  Jt(
    n === "*" || !n.endsWith("*") || n.endsWith("/*"),
    `Route path "${n}" will be treated as if it were "${n.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/, "/*")}".`,
  );
  let l = [],
    c =
      "^" +
      n
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(/\/:([\w-]+)(\?)?/g, (p, h, y, v, x) => {
          if ((l.push({ paramName: h, isOptional: y != null }), y)) {
            let w = x.charAt(v + p.length);
            return w && w !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
          }
          return "/([^\\/]+)";
        })
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    n.endsWith("*")
      ? (l.push({ paramName: "*" }),
        (c += n === "*" || n === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : o
        ? (c += "\\/*$")
        : n !== "" && n !== "/" && (c += "(?:(?=\\/|$))"),
    [new RegExp(c, a ? void 0 : "i"), l]
  );
}
function Gx(n) {
  try {
    return n
      .split("/")
      .map((a) => decodeURIComponent(a).replace(/\//g, "%2F"))
      .join("/");
  } catch (a) {
    return (
      Jt(
        !1,
        `The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`,
      ),
      n
    );
  }
}
function Dn(n, a) {
  if (a === "/") return n;
  if (!n.toLowerCase().startsWith(a.toLowerCase())) return null;
  let o = a.endsWith("/") ? a.length - 1 : a.length,
    l = n.charAt(o);
  return l && l !== "/" ? null : n.slice(o) || "/";
}
function Yx(n, a = "/") {
  let {
      pathname: o,
      search: l = "",
      hash: c = "",
    } = typeof n == "string" ? hs(n) : n,
    d;
  return (
    o
      ? ((o = Kh(o)),
        o.startsWith("/") || o.startsWith("\\")
          ? (d = Wp(o.substring(1), "/"))
          : (d = Wp(o, a)))
      : (d = a),
    { pathname: d, search: Zx(l), hash: ev(c) }
  );
}
function Wp(n, a) {
  let o = fs(a).split("/");
  return (
    n.split("/").forEach((c) => {
      c === ".." ? o.length > 1 && o.pop() : c !== "." && o.push(c);
    }),
    o.length > 1 ? o.join("/") : "/"
  );
}
function Sc(n, a, o, l) {
  return `Cannot include a '${n}' character in a manually specified \`to.${a}\` field [${JSON.stringify(l)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Xx(n) {
  return n.filter(
    (a, o) => o === 0 || (a.route.path && a.route.path.length > 0),
  );
}
function xu(n) {
  let a = Xx(n);
  return a.map((o, l) => (l === a.length - 1 ? o.pathname : o.pathnameBase));
}
function ml(n, a, o, l = !1) {
  let c;
  typeof n == "string"
    ? (c = hs(n))
    : ((c = { ...n }),
      Be(
        !c.pathname || !c.pathname.includes("?"),
        Sc("?", "pathname", "search", c),
      ),
      Be(
        !c.pathname || !c.pathname.includes("#"),
        Sc("#", "pathname", "hash", c),
      ),
      Be(!c.search || !c.search.includes("#"), Sc("#", "search", "hash", c)));
  let d = n === "" || c.pathname === "",
    p = d ? "/" : c.pathname,
    h;
  if (p == null) h = o;
  else {
    let w = a.length - 1;
    if (!l && p.startsWith("..")) {
      let E = p.split("/");
      for (; E[0] === ".."; ) (E.shift(), (w -= 1));
      c.pathname = E.join("/");
    }
    h = w >= 0 ? a[w] : "/";
  }
  let y = Yx(c, h),
    v = p && p !== "/" && p.endsWith("/"),
    x = (d || p === ".") && o.endsWith("/");
  return (!y.pathname.endsWith("/") && (v || x) && (y.pathname += "/"), y);
}
var Kh = (n) => n.replace(/[\\/]{2,}/g, "/"),
  fn = (n) => Kh(n.join("/"));
function fs(n, a = 0) {
  let o = n.length;
  for (; o > a && n.charCodeAt(o - 1) === 47; ) o--;
  return o === n.length ? n : n.slice(0, o);
}
var Jx = (n) => fs(n).replace(/^\/*/, "/"),
  Zx = (n) => (!n || n === "?" ? "" : n.startsWith("?") ? n : "?" + n),
  ev = (n) => (!n || n === "#" ? "" : n.startsWith("#") ? n : "#" + n),
  tv = class {
    constructor(n, a, o, l = !1) {
      ((this.status = n),
        (this.statusText = a || ""),
        (this.internal = l),
        o instanceof Error
          ? ((this.data = o.toString()), (this.error = o))
          : (this.data = o));
    }
  };
function nv(n) {
  return (
    n != null &&
    typeof n.status == "number" &&
    typeof n.statusText == "string" &&
    typeof n.internal == "boolean" &&
    "data" in n
  );
}
function rv(n) {
  let a = n.map((o) => o.route.path).filter(Boolean);
  return fn(a) || "/";
}
var Gh =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function Yh(n, a) {
  let o = n;
  if (typeof o != "string" || !gu.test(o))
    return { absoluteURL: void 0, isExternal: !1, to: o };
  let l = o,
    c = !1;
  if (Gh)
    try {
      let d = new URL(window.location.href),
        p = Bh.test(o) ? new URL(Ax(o, d.protocol)) : new URL(o),
        h = Dn(p.pathname, a);
      p.origin === d.origin && h != null
        ? (o = h + p.search + p.hash)
        : (c = !0);
    } catch {
      Jt(
        !1,
        `<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: l, isExternal: c, to: o };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Qp = new URL("http://localhost");
function vu(n) {
  if (n.createURL) return n.createURL("/");
  try {
    return new URL(n.createHref("/"), Qp);
  } catch {
    return Qp;
  }
}
function bc(n, a) {
  return (
    n.origin === a.origin &&
    (n.origin !== "null" || (n.protocol === a.protocol && n.host === a.host))
  );
}
function sv(n, a) {
  if (n.startsWith("//")) return !0;
  let o = a.protocol.toLowerCase();
  return n.toLowerCase().startsWith(o)
    ? a.host === "" || n.slice(o.length).startsWith("//")
    : !1;
}
function ju(n, a, o, l) {
  let c = null;
  try {
    c = n == null ? null : new URL(n, o);
  } catch {}
  let d = new URL(a, o),
    p = c != null && !bc(c, o),
    h = !bc(d, o);
  if (l === "reject") {
    if (p || h) throw new Error("External navigation is not allowed");
  } else if (h && (c == null || !sv(n, c) || !bc(c, d)))
    throw new Error("External navigation is not allowed");
}
var Xh = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Xh);
var av = ["GET", ...Xh];
new Set(av);
var ov = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  "javascript:",
];
function lv(n) {
  try {
    return ov.includes(new URL(n).protocol);
  } catch {
    return !1;
  }
}
var ms = m.createContext(null);
ms.displayName = "DataRouter";
var yl = m.createContext(null);
yl.displayName = "DataRouterState";
var Jh = m.createContext(!1);
function iv() {
  return m.useContext(Jh);
}
var Zh = m.createContext({ isTransitioning: !1 });
Zh.displayName = "ViewTransition";
var cv = m.createContext(new Map());
cv.displayName = "Fetchers";
var uv = m.createContext(null);
uv.displayName = "Await";
var qt = m.createContext(null);
qt.displayName = "Navigation";
var Ca = m.createContext(null);
Ca.displayName = "Location";
var en = m.createContext({ outlet: null, matches: [], isDataRoute: !1 });
en.displayName = "Route";
var wu = m.createContext(null);
wu.displayName = "RouteError";
var em = "REACT_ROUTER_ERROR",
  dv = "REDIRECT",
  fv = "ROUTE_ERROR_RESPONSE";
function pv(n) {
  if (n.startsWith(`${em}:${dv}:{`))
    try {
      let a = JSON.parse(n.slice(28));
      if (
        typeof a == "object" &&
        a &&
        typeof a.status == "number" &&
        typeof a.statusText == "string" &&
        typeof a.location == "string" &&
        typeof a.reloadDocument == "boolean" &&
        typeof a.replace == "boolean"
      )
        return a;
    } catch {}
}
function hv(n) {
  if (n.startsWith(`${em}:${fv}:{`))
    try {
      let a = JSON.parse(n.slice(40));
      if (
        typeof a == "object" &&
        a &&
        typeof a.status == "number" &&
        typeof a.statusText == "string"
      )
        return new tv(a.status, a.statusText, a.data);
    } catch {}
}
function mv(n, { relative: a } = {}) {
  Be(
    ys(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: o, navigator: l } = m.useContext(qt),
    { hash: c, pathname: d, search: p } = Ea(n, { relative: a }),
    h = d;
  return (
    o !== "/" && (h = d === "/" ? o : fn([o, d])),
    l.createHref({ pathname: h, search: p, hash: c })
  );
}
function ys() {
  return m.useContext(Ca) != null;
}
function Dt() {
  return (
    Be(
      ys(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    m.useContext(Ca).location
  );
}
var tm =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function nm(n) {
  m.useContext(qt).static || m.useLayoutEffect(n);
}
function bn() {
  let { isDataRoute: n } = m.useContext(en);
  return n ? Pv() : yv();
}
function yv() {
  Be(
    ys(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let n = m.useContext(ms),
    { basename: a, navigator: o } = m.useContext(qt),
    { matches: l } = m.useContext(en),
    { pathname: c } = Dt(),
    d = JSON.stringify(xu(l)),
    p = m.useRef(!1);
  return (
    nm(() => {
      p.current = !0;
    }),
    m.useCallback(
      (y, v = {}) => {
        if ((Jt(p.current, tm), !p.current)) return;
        if (typeof y == "number") {
          o.go(y);
          return;
        }
        let x = ml(y, JSON.parse(d), c, v.relative === "path");
        (n == null &&
          a !== "/" &&
          (x.pathname = x.pathname === "/" ? a : fn([a, x.pathname])),
          ju(
            typeof y == "string" ? y : _r(y),
            o.createHref(x),
            vu(o),
            "reject",
          ),
          (v.replace ? o.replace : o.push)(x, v.state, v));
      },
      [a, o, d, c, n],
    )
  );
}
var gv = m.createContext(null);
function xv(n) {
  let a = m.useContext(en).outlet;
  return m.useMemo(
    () => a && m.createElement(gv.Provider, { value: n }, a),
    [a, n],
  );
}
function vv() {
  let { matches: n } = m.useContext(en),
    a = n[n.length - 1];
  return (a == null ? void 0 : a.params) ?? {};
}
function Ea(n, { relative: a } = {}) {
  let { matches: o } = m.useContext(en),
    { pathname: l } = Dt(),
    c = JSON.stringify(xu(o));
  return m.useMemo(() => ml(n, JSON.parse(c), l, a === "path"), [n, c, l, a]);
}
function jv(n, a) {
  return rm(n, a);
}
function rm(n, a, o) {
  var _;
  Be(
    ys(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: l } = m.useContext(qt),
    { matches: c } = m.useContext(en),
    d = c[c.length - 1],
    p = d ? d.params : {},
    h = d ? d.pathname : "/",
    y = d ? d.pathnameBase : "/",
    v = d && d.route;
  {
    let b = (v && v.path) || "";
    am(
      h,
      !v || b.endsWith("*") || b.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${b}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${b}"> to <Route path="${b === "/" ? "*" : `${b}/*`}">.`,
    );
  }
  let x = Dt(),
    w;
  if (a) {
    let b = typeof a == "string" ? hs(a) : a;
    (Be(
      y === "/" || ((_ = b.pathname) == null ? void 0 : _.startsWith(y)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${y}" but pathname "${b.pathname}" was given in the \`location\` prop.`,
    ),
      (w = b));
  } else w = x;
  let E = w.pathname || "/",
    N = E;
  if (y !== "/") {
    let b = y.replace(/^\//, "").split("/");
    N = "/" + E.replace(/^\//, "").split("/").slice(b.length).join("/");
  }
  let P =
    o && o.state.matches.length
      ? o.state.matches.map((b) =>
          Object.assign(b, { route: o.manifest[b.route.id] || b.route }),
        )
      : qh(n, { pathname: N });
  (Jt(
    v || P != null,
    `No routes matched location "${w.pathname}${w.search}${w.hash}" `,
  ),
    Jt(
      P == null ||
        P[P.length - 1].route.element !== void 0 ||
        P[P.length - 1].route.Component !== void 0 ||
        P[P.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${w.pathname}${w.search}${w.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let L = Cv(
    P &&
      P.map((b) =>
        Object.assign({}, b, {
          params: Object.assign({}, p, b.params),
          pathname: fn([
            y,
            l.encodeLocation
              ? l.encodeLocation(
                  b.pathname
                    .replace(/%/g, "%25")
                    .replace(/\?/g, "%3F")
                    .replace(/#/g, "%23"),
                ).pathname
              : b.pathname,
          ]),
          pathnameBase:
            b.pathnameBase === "/"
              ? y
              : fn([
                  y,
                  l.encodeLocation
                    ? l.encodeLocation(
                        b.pathnameBase
                          .replace(/%/g, "%25")
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23"),
                      ).pathname
                    : b.pathnameBase,
                ]),
        }),
      ),
    c,
    o,
  );
  return a && L
    ? m.createElement(
        Ca.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              mask: void 0,
              ...w,
            },
            navigationType: "POP",
          },
        },
        L,
      )
    : L;
}
function wv() {
  let n = Tv(),
    a = nv(n)
      ? `${n.status} ${n.statusText}`
      : n instanceof Error
        ? n.message
        : JSON.stringify(n),
    o = n instanceof Error ? n.stack : null,
    l = "rgba(200,200,200, 0.5)",
    c = { padding: "0.5rem", backgroundColor: l },
    d = { padding: "2px 4px", backgroundColor: l },
    p = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", n),
    (p = m.createElement(
      m.Fragment,
      null,
      m.createElement("p", null, "💿 Hey developer 👋"),
      m.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        m.createElement("code", { style: d }, "ErrorBoundary"),
        " or",
        " ",
        m.createElement("code", { style: d }, "errorElement"),
        " prop on your route.",
      ),
    )),
    m.createElement(
      m.Fragment,
      null,
      m.createElement("h2", null, "Unexpected Application Error!"),
      m.createElement("h3", { style: { fontStyle: "italic" } }, a),
      o ? m.createElement("pre", { style: c }, o) : null,
      p,
    )
  );
}
var Sv = m.createElement(wv, null),
  sm = class extends m.Component {
    constructor(n) {
      (super(n),
        (this.state = {
          location: n.location,
          revalidation: n.revalidation,
          error: n.error,
        }));
    }
    static getDerivedStateFromError(n) {
      return { error: n };
    }
    static getDerivedStateFromProps(n, a) {
      return a.location !== n.location ||
        (a.revalidation !== "idle" && n.revalidation === "idle")
        ? { error: n.error, location: n.location, revalidation: n.revalidation }
        : {
            error: n.error !== void 0 ? n.error : a.error,
            location: a.location,
            revalidation: n.revalidation || a.revalidation,
          };
    }
    componentDidCatch(n, a) {
      this.props.onError
        ? this.props.onError(n, a)
        : console.error(
            "React Router caught the following error during render",
            n,
          );
    }
    render() {
      let n = this.state.error;
      if (
        this.context &&
        typeof n == "object" &&
        n &&
        "digest" in n &&
        typeof n.digest == "string"
      ) {
        const o = hv(n.digest);
        o && (n = o);
      }
      let a =
        n !== void 0
          ? m.createElement(
              en.Provider,
              { value: this.props.routeContext },
              m.createElement(wu.Provider, {
                value: n,
                children: this.props.component,
              }),
            )
          : this.props.children;
      return this.context ? m.createElement(bv, { error: n }, a) : a;
    }
  };
sm.contextType = Jh;
var kc = new WeakMap();
function bv({ children: n, error: a }) {
  let { basename: o, navigator: l } = m.useContext(qt);
  if (
    typeof a == "object" &&
    a &&
    "digest" in a &&
    typeof a.digest == "string"
  ) {
    let c = pv(a.digest);
    if (c) {
      let d = kc.get(a);
      if (d) throw d;
      let p = Yh(c.location, o),
        h = p.absoluteURL || p.to;
      if ((ju(c.location, h, vu(l), "allow-explicit"), lv(h)))
        throw new Error("Invalid redirect location");
      if (Gh && !kc.get(a))
        if (p.isExternal || c.reloadDocument) window.location.href = h;
        else {
          const y = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(p.to, {
              replace: c.replace,
            }),
          );
          throw (kc.set(a, y), y);
        }
      return m.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${h}`,
      });
    }
  }
  return n;
}
function kv({ routeContext: n, match: a, children: o }) {
  let l = m.useContext(ms);
  return (
    l &&
      l.static &&
      l.staticContext &&
      (a.route.errorElement || a.route.ErrorBoundary) &&
      (l.staticContext._deepestRenderedBoundaryId = a.route.id),
    m.createElement(en.Provider, { value: n }, o)
  );
}
function Cv(n, a = [], o) {
  let l = o == null ? void 0 : o.state;
  if (n == null) {
    if (!l) return null;
    if (l.errors) n = l.matches;
    else if (a.length === 0 && !l.initialized && l.matches.length > 0)
      n = l.matches;
    else return null;
  }
  let c = n,
    d = l == null ? void 0 : l.errors;
  if (d != null) {
    let x = c.findIndex(
      (w) => w.route.id && (d == null ? void 0 : d[w.route.id]) !== void 0,
    );
    (Be(
      x >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`,
    ),
      (c = c.slice(0, Math.min(c.length, x + 1))));
  }
  let p = !1,
    h = -1;
  if (o && l) {
    p = l.renderFallback;
    for (let x = 0; x < c.length; x++) {
      let w = c[x];
      if (
        ((w.route.HydrateFallback || w.route.hydrateFallbackElement) && (h = x),
        w.route.id)
      ) {
        let { loaderData: E, errors: N } = l,
          P =
            w.route.loader &&
            !E.hasOwnProperty(w.route.id) &&
            (!N || N[w.route.id] === void 0);
        if (w.route.lazy || P) {
          (o.isStatic && (p = !0),
            h >= 0 ? (c = c.slice(0, h + 1)) : (c = [c[0]]));
          break;
        }
      }
    }
  }
  let y = o == null ? void 0 : o.onError,
    v =
      l && y
        ? (x, w) => {
            var E, N;
            y(x, {
              location: l.location,
              params:
                ((N = (E = l.matches) == null ? void 0 : E[0]) == null
                  ? void 0
                  : N.params) ?? {},
              pattern: rv(l.matches),
              errorInfo: w,
            });
          }
        : void 0;
  return c.reduceRight((x, w, E) => {
    let N,
      P = !1,
      L = null,
      _ = null;
    l &&
      ((N = d && w.route.id ? d[w.route.id] : void 0),
      (L = w.route.errorElement || Sv),
      p &&
        (h < 0 && E === 0
          ? (am(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (P = !0),
            (_ = null))
          : h === E &&
            ((P = !0), (_ = w.route.hydrateFallbackElement || null))));
    let b = a.concat(c.slice(0, E + 1)),
      k = () => {
        let T;
        return (
          N
            ? (T = L)
            : P
              ? (T = _)
              : w.route.Component
                ? (T = m.createElement(w.route.Component, null))
                : w.route.element
                  ? (T = w.route.element)
                  : (T = x),
          m.createElement(kv, {
            match: w,
            routeContext: { outlet: x, matches: b, isDataRoute: l != null },
            children: T,
          })
        );
      };
    return l && (w.route.ErrorBoundary || w.route.errorElement || E === 0)
      ? m.createElement(sm, {
          location: l.location,
          revalidation: l.revalidation,
          component: L,
          error: N,
          children: k(),
          routeContext: { outlet: null, matches: b, isDataRoute: !0 },
          onError: v,
        })
      : k();
  }, null);
}
function Su(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Ev(n) {
  let a = m.useContext(ms);
  return (Be(a, Su(n)), a);
}
function Nv(n) {
  let a = m.useContext(yl);
  return (Be(a, Su(n)), a);
}
function Rv(n) {
  let a = m.useContext(en);
  return (Be(a, Su(n)), a);
}
function bu(n) {
  let a = Rv(n),
    o = a.matches[a.matches.length - 1];
  return (
    Be(
      o.route.id,
      `${n} can only be used on routes that contain a unique "id"`,
    ),
    o.route.id
  );
}
function _v() {
  return bu("useRouteId");
}
function Tv() {
  var l;
  let n = m.useContext(wu),
    a = Nv("useRouteError"),
    o = bu("useRouteError");
  return n !== void 0 ? n : (l = a.errors) == null ? void 0 : l[o];
}
function Pv() {
  let { router: n } = Ev("useNavigate"),
    a = bu("useNavigate"),
    o = m.useRef(!1);
  return (
    nm(() => {
      o.current = !0;
    }),
    m.useCallback(
      async (c, d = {}) => {
        (Jt(o.current, tm),
          o.current &&
            (typeof c == "number"
              ? await n.navigate(c)
              : await n.navigate(c, { fromRouteId: a, ...d })));
      },
      [n, a],
    )
  );
}
var Kp = {};
function am(n, a, o) {
  !a && !Kp[n] && ((Kp[n] = !0), Jt(!1, o));
}
m.memo(Av);
function Av({
  routes: n,
  manifest: a,
  future: o,
  state: l,
  isStatic: c,
  onError: d,
}) {
  return rm(n, void 0, { manifest: a, state: l, isStatic: c, onError: d });
}
function On({ to: n, replace: a, state: o, relative: l }) {
  Be(
    ys(),
    "<Navigate> may be used only in the context of a <Router> component.",
  );
  let { static: c, navigator: d } = m.useContext(qt);
  Jt(
    !c,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.",
  );
  let { matches: p } = m.useContext(en),
    { pathname: h } = Dt(),
    y = bn(),
    v = ml(n, xu(p), h, l === "path");
  ju(typeof n == "string" ? n : _r(n), d.createHref(v), vu(d), "reject");
  let x = JSON.stringify(v);
  return (
    m.useEffect(() => {
      y(JSON.parse(x), { replace: a, state: o, relative: l });
    }, [y, x, l, a, o]),
    null
  );
}
function om(n) {
  return xv(n.context);
}
function Ie(n) {
  Be(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function Lv({
  basename: n = "/",
  children: a = null,
  location: o,
  navigationType: l = "POP",
  navigator: c,
  static: d = !1,
  useTransitions: p,
}) {
  Be(
    !ys(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let h = n.replace(/^\/*/, "/"),
    y = m.useMemo(
      () => ({
        basename: h,
        navigator: c,
        static: d,
        useTransitions: p,
        future: {},
      }),
      [h, c, d, p],
    );
  typeof o == "string" && (o = hs(o));
  let {
      pathname: v = "/",
      search: x = "",
      hash: w = "",
      state: E = null,
      key: N = "default",
      mask: P,
    } = o,
    L = m.useMemo(() => {
      let _ = Dn(v, h);
      return _ == null
        ? null
        : {
            location: {
              pathname: _,
              search: x,
              hash: w,
              state: E,
              key: N,
              mask: P,
            },
            navigationType: l,
          };
    }, [h, v, x, w, E, N, l, P]);
  return (
    Jt(
      L != null,
      `<Router basename="${h}"> is not able to match the URL "${v}${x}${w}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    L == null
      ? null
      : m.createElement(
          qt.Provider,
          { value: y },
          m.createElement(Ca.Provider, { children: a, value: L }),
        )
  );
}
function Dv({ children: n, location: a }) {
  return jv(tu(n), a);
}
function tu(n, a = []) {
  let o = [];
  return (
    m.Children.forEach(n, (l, c) => {
      if (!m.isValidElement(l)) return;
      let d = [...a, c];
      if (l.type === m.Fragment) {
        o.push.apply(o, tu(l.props.children, d));
        return;
      }
      (Be(
        l.type === Ie,
        `[${typeof l.type == "string" ? l.type : l.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        Be(
          !l.props.index || !l.props.children,
          "An index route cannot have child routes.",
        ));
      let p = {
        id: l.props.id || d.join("-"),
        caseSensitive: l.props.caseSensitive,
        element: l.props.element,
        Component: l.props.Component,
        index: l.props.index,
        path: l.props.path,
        middleware: l.props.middleware,
        loader: l.props.loader,
        action: l.props.action,
        hydrateFallbackElement: l.props.hydrateFallbackElement,
        HydrateFallback: l.props.HydrateFallback,
        errorElement: l.props.errorElement,
        ErrorBoundary: l.props.ErrorBoundary,
        hasErrorBoundary:
          l.props.hasErrorBoundary === !0 ||
          l.props.ErrorBoundary != null ||
          l.props.errorElement != null,
        shouldRevalidate: l.props.shouldRevalidate,
        handle: l.props.handle,
        lazy: l.props.lazy,
      };
      (l.props.children && (p.children = tu(l.props.children, d)), o.push(p));
    }),
    o
  );
}
var tl = "get",
  nl = "application/x-www-form-urlencoded";
function gl(n) {
  return typeof HTMLElement < "u" && n instanceof HTMLElement;
}
function Ov(n) {
  return gl(n) && n.tagName.toLowerCase() === "button";
}
function Iv(n) {
  return gl(n) && n.tagName.toLowerCase() === "form";
}
function Mv(n) {
  return gl(n) && n.tagName.toLowerCase() === "input";
}
function Fv(n) {
  return !!(n.metaKey || n.altKey || n.ctrlKey || n.shiftKey);
}
function zv(n, a) {
  return n.button === 0 && (!a || a === "_self") && !Fv(n);
}
function nu(n = "") {
  return new URLSearchParams(
    typeof n == "string" || Array.isArray(n) || n instanceof URLSearchParams
      ? n
      : Object.keys(n).reduce((a, o) => {
          let l = n[o];
          return a.concat(Array.isArray(l) ? l.map((c) => [o, c]) : [[o, l]]);
        }, []),
  );
}
function Uv(n, a) {
  let o = nu(n);
  return (
    a &&
      a.forEach((l, c) => {
        o.has(c) ||
          a.getAll(c).forEach((d) => {
            o.append(c, d);
          });
      }),
    o
  );
}
var qo = null;
function $v() {
  if (qo === null)
    try {
      (new FormData(document.createElement("form"), 0), (qo = !1));
    } catch {
      qo = !0;
    }
  return qo;
}
var Bv = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Cc(n) {
  return n != null && !Bv.has(n)
    ? (Jt(
        !1,
        `"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${nl}"`,
      ),
      null)
    : n;
}
function qv(n, a) {
  let o, l, c, d, p;
  if (Iv(n)) {
    let h = n.getAttribute("action");
    ((l = h ? Dn(h, a) : null),
      (o = n.getAttribute("method") || tl),
      (c = Cc(n.getAttribute("enctype")) || nl),
      (d = new FormData(n)));
  } else if (Ov(n) || (Mv(n) && (n.type === "submit" || n.type === "image"))) {
    let h = n.form;
    if (h == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let y = n.getAttribute("formaction") || h.getAttribute("action");
    if (
      ((l = y ? Dn(y, a) : null),
      (o = n.getAttribute("formmethod") || h.getAttribute("method") || tl),
      (c =
        Cc(n.getAttribute("formenctype")) ||
        Cc(h.getAttribute("enctype")) ||
        nl),
      (d = new FormData(h, n)),
      !$v())
    ) {
      let { name: v, type: x, value: w } = n;
      if (x === "image") {
        let E = v ? `${v}.` : "";
        (d.append(`${E}x`, "0"), d.append(`${E}y`, "0"));
      } else v && d.append(v, w);
    }
  } else {
    if (gl(n))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((o = tl), (l = null), (c = nl), (p = n));
  }
  return (
    d && c === "text/plain" && ((p = d), (d = void 0)),
    { action: l, method: o.toLowerCase(), encType: c, formData: d, body: p }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function ku(n, a) {
  if (n === !1 || n === null || typeof n > "u") throw new Error(a);
}
function lm(n, a, o, l) {
  let c =
    typeof n == "string"
      ? new URL(
          n,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : n;
  return (
    o
      ? c.pathname.endsWith("/")
        ? (c.pathname = `${c.pathname}_.${l}`)
        : (c.pathname = `${c.pathname}.${l}`)
      : c.pathname === "/"
        ? (c.pathname = `_root.${l}`)
        : a && Dn(c.pathname, a) === "/"
          ? (c.pathname = `${fs(a)}/_root.${l}`)
          : (c.pathname = `${fs(c.pathname)}.${l}`),
    c
  );
}
async function Hv(n, a) {
  if (n.id in a) return a[n.id];
  try {
    let o = await import(n.module);
    return ((a[n.id] = o), o);
  } catch (o) {
    return (
      console.error(
        `Error loading route module \`${n.module}\`, reloading page...`,
      ),
      console.error(o),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function Vv(n) {
  return n == null
    ? !1
    : n.href == null
      ? n.rel === "preload" &&
        typeof n.imageSrcSet == "string" &&
        typeof n.imageSizes == "string"
      : typeof n.rel == "string" && typeof n.href == "string";
}
async function Wv(n, a, o) {
  let l = await Promise.all(
    n.map(async (c) => {
      let d = a.routes[c.route.id];
      if (d) {
        let p = await Hv(d, o);
        return p.links ? p.links() : [];
      }
      return [];
    }),
  );
  return Yv(
    l
      .flat(1)
      .filter(Vv)
      .filter((c) => c.rel === "stylesheet" || c.rel === "preload")
      .map((c) =>
        c.rel === "stylesheet"
          ? { ...c, rel: "prefetch", as: "style" }
          : { ...c, rel: "prefetch" },
      ),
  );
}
function Gp(n, a, o, l, c, d) {
  let p = (y, v) => (o[v] ? y.route.id !== o[v].route.id : !0),
    h = (y, v) => {
      var x;
      return (
        o[v].pathname !== y.pathname ||
        (((x = o[v].route.path) == null ? void 0 : x.endsWith("*")) &&
          o[v].params["*"] !== y.params["*"])
      );
    };
  return d === "assets"
    ? a.filter((y, v) => p(y, v) || h(y, v))
    : d === "data"
      ? a.filter((y, v) => {
          var w;
          let x = l.routes[y.route.id];
          if (!x || !x.hasLoader) return !1;
          if (p(y, v) || h(y, v)) return !0;
          if (y.route.shouldRevalidate) {
            let E = y.route.shouldRevalidate({
              currentUrl: new URL(
                c.pathname + c.search + c.hash,
                window.origin,
              ),
              currentParams: ((w = o[0]) == null ? void 0 : w.params) || {},
              nextUrl: new URL(n, window.origin),
              nextParams: y.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof E == "boolean") return E;
          }
          return !0;
        })
      : [];
}
function Qv(n, a, { includeHydrateFallback: o } = {}) {
  return Kv(
    n
      .map((l) => {
        let c = a.routes[l.route.id];
        if (!c) return [];
        let d = [c.module];
        return (
          c.clientActionModule && (d = d.concat(c.clientActionModule)),
          c.clientLoaderModule && (d = d.concat(c.clientLoaderModule)),
          o &&
            c.hydrateFallbackModule &&
            (d = d.concat(c.hydrateFallbackModule)),
          c.imports && (d = d.concat(c.imports)),
          d
        );
      })
      .flat(1),
  );
}
function Kv(n) {
  return [...new Set(n)];
}
function Gv(n) {
  let a = {},
    o = Object.keys(n).sort();
  for (let l of o) a[l] = n[l];
  return a;
}
function Yv(n, a) {
  let o = new Set();
  return (
    new Set(a),
    n.reduce((l, c) => {
      let d = JSON.stringify(Gv(c));
      return (o.has(d) || (o.add(d), l.push({ key: d, link: c })), l);
    }, [])
  );
}
function Cu() {
  let n = m.useContext(ms);
  return (
    ku(
      n,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    n
  );
}
function Xv() {
  let n = m.useContext(yl);
  return (
    ku(
      n,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    n
  );
}
var Eu = m.createContext(void 0);
Eu.displayName = "FrameworkContext";
function xl() {
  let n = m.useContext(Eu);
  return (
    ku(n, "You must render this element inside a <HydratedRouter> element"),
    n
  );
}
function Jv(n, a) {
  let o = m.useContext(Eu),
    [l, c] = m.useState(!1),
    [d, p] = m.useState(!1),
    {
      onFocus: h,
      onBlur: y,
      onMouseEnter: v,
      onMouseLeave: x,
      onTouchStart: w,
    } = a,
    E = m.useRef(null);
  (m.useEffect(() => {
    if ((n === "render" && p(!0), n === "viewport")) {
      let L = (b) => {
          b.forEach((k) => {
            p(k.isIntersecting);
          });
        },
        _ = new IntersectionObserver(L, { threshold: 0.5 });
      return (
        E.current && _.observe(E.current),
        () => {
          _.disconnect();
        }
      );
    }
  }, [n]),
    m.useEffect(() => {
      if (l) {
        let L = setTimeout(() => {
          p(!0);
        }, 100);
        return () => {
          clearTimeout(L);
        };
      }
    }, [l]));
  let N = () => {
      c(!0);
    },
    P = () => {
      (c(!1), p(!1));
    };
  return o
    ? n !== "intent"
      ? [d, E, {}]
      : [
          d,
          E,
          {
            onFocus: la(h, N),
            onBlur: la(y, P),
            onMouseEnter: la(v, N),
            onMouseLeave: la(x, P),
            onTouchStart: la(w, N),
          },
        ]
    : [!1, E, {}];
}
function la(n, a) {
  return (o) => {
    (n && n(o), o.defaultPrevented || a(o));
  };
}
function Zv({ page: n, ...a }) {
  let o = iv(),
    { nonce: l } = xl(),
    { router: c } = Cu(),
    d = m.useMemo(() => qh(c.routes, n, c.basename), [c.routes, n, c.basename]);
  return d
    ? (a.nonce == null && l && (a = { ...a, nonce: l }),
      o
        ? m.createElement(t0, { page: n, matches: d, ...a })
        : m.createElement(n0, { page: n, matches: d, ...a }))
    : null;
}
function e0(n) {
  let { manifest: a, routeModules: o } = xl(),
    [l, c] = m.useState([]);
  return (
    m.useEffect(() => {
      let d = !1;
      return (
        Wv(n, a, o).then((p) => {
          d || c(p);
        }),
        () => {
          d = !0;
        }
      );
    }, [n, a, o]),
    l
  );
}
function t0({ page: n, matches: a, ...o }) {
  let l = Dt(),
    { future: c } = xl(),
    { basename: d } = Cu(),
    p = m.useMemo(() => {
      if (n === l.pathname + l.search + l.hash) return [];
      let h = lm(n, d, c.v8_trailingSlashAwareDataRequests, "rsc"),
        y = !1,
        v = [];
      for (let x of a)
        typeof x.route.shouldRevalidate == "function"
          ? (y = !0)
          : v.push(x.route.id);
      return (
        y && v.length > 0 && h.searchParams.set("_routes", v.join(",")),
        [h.pathname + h.search]
      );
    }, [d, c.v8_trailingSlashAwareDataRequests, n, l, a]);
  return m.createElement(
    m.Fragment,
    null,
    p.map((h) =>
      m.createElement("link", {
        key: h,
        rel: "prefetch",
        as: "fetch",
        href: h,
        ...o,
      }),
    ),
  );
}
function n0({ page: n, matches: a, ...o }) {
  let l = Dt(),
    { future: c, manifest: d, routeModules: p } = xl(),
    { basename: h } = Cu(),
    { loaderData: y, matches: v } = Xv(),
    x = m.useMemo(() => Gp(n, a, v, d, l, "data"), [n, a, v, d, l]),
    w = m.useMemo(() => Gp(n, a, v, d, l, "assets"), [n, a, v, d, l]),
    E = m.useMemo(() => {
      if (n === l.pathname + l.search + l.hash) return [];
      let L = new Set(),
        _ = !1;
      if (
        (a.forEach((k) => {
          var O;
          let T = d.routes[k.route.id];
          !T ||
            !T.hasLoader ||
            ((!x.some((A) => A.route.id === k.route.id) &&
              k.route.id in y &&
              (O = p[k.route.id]) != null &&
              O.shouldRevalidate) ||
            T.hasClientLoader
              ? (_ = !0)
              : L.add(k.route.id));
        }),
        L.size === 0)
      )
        return [];
      let b = lm(n, h, c.v8_trailingSlashAwareDataRequests, "data");
      return (
        _ &&
          L.size > 0 &&
          b.searchParams.set(
            "_routes",
            a
              .filter((k) => L.has(k.route.id))
              .map((k) => k.route.id)
              .join(","),
          ),
        [b.pathname + b.search]
      );
    }, [h, c.v8_trailingSlashAwareDataRequests, y, l, d, x, a, n, p]),
    N = m.useMemo(() => Qv(w, d), [w, d]),
    P = e0(w);
  return m.createElement(
    m.Fragment,
    null,
    E.map((L) =>
      m.createElement("link", {
        key: L,
        rel: "prefetch",
        as: "fetch",
        href: L,
        ...o,
      }),
    ),
    N.map((L) =>
      m.createElement("link", { key: L, rel: "modulepreload", href: L, ...o }),
    ),
    P.map(({ key: L, link: _ }) =>
      m.createElement("link", {
        key: L,
        nonce: o.nonce,
        ..._,
        crossOrigin: _.crossOrigin ?? o.crossOrigin,
      }),
    ),
  );
}
function r0(...n) {
  return (a) => {
    n.forEach((o) => {
      typeof o == "function" ? o(a) : o != null && (o.current = a);
    });
  };
}
var s0 =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  s0 && (window.__reactRouterVersion = "7.18.3");
} catch {}
function a0({ basename: n, children: a, useTransitions: o, window: l }) {
  let c = m.useRef();
  c.current == null && (c.current = Lx({ window: l, v5Compat: !0 }));
  let d = c.current,
    [p, h] = m.useState({ action: d.action, location: d.location }),
    y = m.useCallback(
      (v) => {
        o === !1 ? h(v) : m.startTransition(() => h(v));
      },
      [o],
    );
  return (
    m.useLayoutEffect(() => d.listen(y), [d, y]),
    m.createElement(Lv, {
      basename: n,
      children: a,
      location: p.location,
      navigationType: p.action,
      navigator: d,
      useTransitions: o,
    })
  );
}
var Zt = m.forwardRef(function (
  {
    onClick: a,
    discover: o = "render",
    prefetch: l = "none",
    relative: c,
    reloadDocument: d,
    replace: p,
    mask: h,
    state: y,
    target: v,
    to: x,
    preventScrollReset: w,
    viewTransition: E,
    defaultShouldRevalidate: N,
    ...P
  },
  L,
) {
  let { basename: _, navigator: b, useTransitions: k } = m.useContext(qt),
    T = typeof x == "string" && gu.test(x),
    O = Yh(x, _);
  x = O.to;
  let A = mv(x, { relative: c }),
    z = Dt(),
    U = null;
  if (h) {
    let G = ml(h, [], z.mask ? z.mask.pathname : "/", !0);
    (_ !== "/" && (G.pathname = G.pathname === "/" ? _ : fn([_, G.pathname])),
      (U = b.createHref(G)));
  }
  let [Y, le, ae] = Jv(l, P),
    ce = i0(x, {
      replace: p,
      mask: h,
      state: y,
      target: v,
      preventScrollReset: w,
      relative: c,
      viewTransition: E,
      defaultShouldRevalidate: N,
      useTransitions: k,
    });
  function Z(G) {
    (a && a(G), G.defaultPrevented || ce(G));
  }
  let ue = !(O.isExternal || d),
    V = m.createElement("a", {
      ...P,
      ...ae,
      href: (ue ? U : void 0) || O.absoluteURL || A,
      onClick: ue ? Z : a,
      ref: r0(L, le),
      target: v,
      "data-discover": !T && o === "render" ? "true" : void 0,
    });
  return Y && !T
    ? m.createElement(m.Fragment, null, V, m.createElement(Zv, { page: A }))
    : V;
});
Zt.displayName = "Link";
var im = m.forwardRef(function (
  {
    "aria-current": a = "page",
    caseSensitive: o = !1,
    className: l = "",
    end: c = !1,
    style: d,
    to: p,
    viewTransition: h,
    children: y,
    ...v
  },
  x,
) {
  let w = Ea(p, { relative: v.relative }),
    E = Dt(),
    N = m.useContext(yl),
    { navigator: P, basename: L } = m.useContext(qt),
    _ = N != null && p0(w) && h === !0,
    b = P.encodeLocation ? P.encodeLocation(w).pathname : w.pathname,
    k = E.pathname,
    T =
      N && N.navigation && N.navigation.location
        ? N.navigation.location.pathname
        : null;
  (o ||
    ((k = k.toLowerCase()),
    (T = T ? T.toLowerCase() : null),
    (b = b.toLowerCase())),
    T && L && (T = Dn(T, L) || T));
  const O = b !== "/" && b.endsWith("/") ? b.length - 1 : b.length;
  let A = k === b || (!c && k.startsWith(b) && k.charAt(O) === "/"),
    z =
      T != null &&
      (T === b || (!c && T.startsWith(b) && T.charAt(b.length) === "/")),
    U = { isActive: A, isPending: z, isTransitioning: _ },
    Y = A ? a : void 0,
    le;
  typeof l == "function"
    ? (le = l(U))
    : (le = [
        l,
        A ? "active" : null,
        z ? "pending" : null,
        _ ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let ae = typeof d == "function" ? d(U) : d;
  return m.createElement(
    Zt,
    {
      ...v,
      "aria-current": Y,
      className: le,
      ref: x,
      style: ae,
      to: p,
      viewTransition: h,
    },
    typeof y == "function" ? y(U) : y,
  );
});
im.displayName = "NavLink";
var o0 = m.forwardRef(
  (
    {
      discover: n = "render",
      fetcherKey: a,
      navigate: o,
      reloadDocument: l,
      replace: c,
      state: d,
      method: p = tl,
      action: h,
      onSubmit: y,
      relative: v,
      preventScrollReset: x,
      viewTransition: w,
      defaultShouldRevalidate: E,
      ...N
    },
    P,
  ) => {
    let { useTransitions: L } = m.useContext(qt),
      _ = d0(),
      b = f0(h, { relative: v }),
      k = p.toLowerCase() === "get" ? "get" : "post",
      T = typeof h == "string" && gu.test(h),
      O = (A) => {
        if ((y && y(A), A.defaultPrevented)) return;
        A.preventDefault();
        let z = A.nativeEvent.submitter,
          U = (z == null ? void 0 : z.getAttribute("formmethod")) || p,
          Y = () =>
            _(z || A.currentTarget, {
              fetcherKey: a,
              method: U,
              navigate: o,
              replace: c,
              state: d,
              relative: v,
              preventScrollReset: x,
              viewTransition: w,
              defaultShouldRevalidate: E,
            });
        L && o !== !1 ? m.startTransition(() => Y()) : Y();
      };
    return m.createElement("form", {
      ref: P,
      method: k,
      action: b,
      onSubmit: l ? y : O,
      ...N,
      "data-discover": !T && n === "render" ? "true" : void 0,
    });
  },
);
o0.displayName = "Form";
function l0(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function cm(n) {
  let a = m.useContext(ms);
  return (Be(a, l0(n)), a);
}
function i0(
  n,
  {
    target: a,
    replace: o,
    mask: l,
    state: c,
    preventScrollReset: d,
    relative: p,
    viewTransition: h,
    defaultShouldRevalidate: y,
    useTransitions: v,
  } = {},
) {
  let x = bn(),
    w = Dt(),
    E = Ea(n, { relative: p });
  return m.useCallback(
    (N) => {
      if (zv(N, a)) {
        N.preventDefault();
        let P = o !== void 0 ? o : _r(w) === _r(E),
          L = () =>
            x(n, {
              replace: P,
              mask: l,
              state: c,
              preventScrollReset: d,
              relative: p,
              viewTransition: h,
              defaultShouldRevalidate: y,
            });
        v ? m.startTransition(() => L()) : L();
      }
    },
    [w, x, E, o, l, c, a, n, d, p, h, y, v],
  );
}
function Nu(n) {
  Jt(
    typeof URLSearchParams < "u",
    "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.",
  );
  let a = m.useRef(nu(n)),
    o = m.useRef(!1),
    l = Dt(),
    c = m.useMemo(() => Uv(l.search, o.current ? null : a.current), [l.search]),
    d = bn(),
    p = m.useCallback(
      (h, y) => {
        const v = nu(typeof h == "function" ? h(new URLSearchParams(c)) : h);
        ((o.current = !0), d("?" + v, y));
      },
      [d, c],
    );
  return [c, p];
}
var c0 = 0,
  u0 = () => `__${String(++c0)}__`;
function d0() {
  let { router: n } = cm("useSubmit"),
    { basename: a } = m.useContext(qt),
    o = _v(),
    l = n.fetch,
    c = n.navigate;
  return m.useCallback(
    async (d, p = {}) => {
      let { action: h, method: y, encType: v, formData: x, body: w } = qv(d, a);
      if (p.navigate === !1) {
        let E = p.fetcherKey || u0();
        await l(E, o, p.action || h, {
          defaultShouldRevalidate: p.defaultShouldRevalidate,
          preventScrollReset: p.preventScrollReset,
          formData: x,
          body: w,
          formMethod: p.method || y,
          formEncType: p.encType || v,
          flushSync: p.flushSync,
        });
      } else
        await c(p.action || h, {
          defaultShouldRevalidate: p.defaultShouldRevalidate,
          preventScrollReset: p.preventScrollReset,
          formData: x,
          body: w,
          formMethod: p.method || y,
          formEncType: p.encType || v,
          replace: p.replace,
          state: p.state,
          fromRouteId: o,
          flushSync: p.flushSync,
          viewTransition: p.viewTransition,
        });
    },
    [l, c, a, o],
  );
}
function f0(n, { relative: a } = {}) {
  let { basename: o } = m.useContext(qt),
    l = m.useContext(en);
  Be(l, "useFormAction must be used inside a RouteContext");
  let [c] = l.matches.slice(-1),
    d = { ...Ea(n || ".", { relative: a }) },
    p = Dt();
  if (n == null) {
    d.search = p.search;
    let h = new URLSearchParams(d.search),
      y = h.getAll("index");
    if (y.some((x) => x === "")) {
      (h.delete("index"),
        y.filter((w) => w).forEach((w) => h.append("index", w)));
      let x = h.toString();
      d.search = x ? `?${x}` : "";
    }
  }
  return (
    (!n || n === ".") &&
      c.route.index &&
      (d.search = d.search ? d.search.replace(/^\?/, "?index&") : "?index"),
    o !== "/" && (d.pathname = d.pathname === "/" ? o : fn([o, d.pathname])),
    _r(d)
  );
}
function p0(n, { relative: a } = {}) {
  let o = m.useContext(Zh);
  Be(
    o != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: l } = cm("useViewTransitionState"),
    c = Ea(n, { relative: a });
  if (!o.isTransitioning) return !1;
  let d = Dn(o.currentLocation.pathname, l) || o.currentLocation.pathname,
    p = Dn(o.nextLocation.pathname, l) || o.nextLocation.pathname;
  return cl(c.pathname, p) != null || cl(c.pathname, d) != null;
}
var h0 = $h();
const Tr = console,
  vl = "canteen-create-draft:",
  m0 = [
    "name",
    "siteName",
    "address",
    "pincode",
    "city",
    "state",
    "status",
    "managerUserId",
  ];
function ul(n) {
  try {
    return n ? JSON.parse(sessionStorage.getItem(vl + n) || "null") : null;
  } catch {
    return (Tr.error("Unable to restore canteen draft"), null);
  }
}
function ru(n, a) {
  try {
    return n
      ? (sessionStorage.setItem(
          vl + n,
          JSON.stringify(
            Object.fromEntries(m0.map((o) => [o, String(a[o] || "")])),
          ),
        ),
        Tr.info("Canteen draft saved"),
        !0)
      : !1;
  } catch {
    return (Tr.error("Unable to save canteen draft"), !1);
  }
}
function y0(n) {
  try {
    (sessionStorage.removeItem(vl + n), Tr.info("Canteen draft cleared"));
  } catch {
    Tr.error("Unable to clear canteen draft");
  }
}
function g0() {
  try {
    (Object.keys(sessionStorage)
      .filter((n) => n.startsWith(vl))
      .forEach((n) => sessionStorage.removeItem(n)),
      Tr.info("Session drafts cleared"));
  } catch {
    Tr.error("Unable to clear session drafts");
  }
}
function um(n, a) {
  return function () {
    return n.apply(a, arguments);
  };
}
const { toString: x0 } = Object.prototype,
  { getPrototypeOf: ar } = Object,
  { iterator: Na, toStringTag: dm } = Symbol,
  ga = (
    ({ hasOwnProperty: n }) =>
    (a, o) =>
      n.call(a, o)
  )(Object.prototype),
  fm = (n) =>
    typeof n == "string" &&
    (n === "__proto__" || n === "constructor" || n === "prototype"),
  pm = (n, a, o) => n === Object.prototype || (!o && a === null),
  v0 = (n) => {
    if (!Object.isExtensible(n)) return !1;
    const a = Object.getOwnPropertyNames(n);
    return (
      Object.getOwnPropertySymbols &&
        a.push(...Object.getOwnPropertySymbols(n)),
      a.every((o) => {
        if (fm(o)) return !1;
        const l = Object.getOwnPropertyDescriptor(n, o);
        return !!l && l.configurable && l.writable === !0;
      })
    );
  },
  xa = (n, a) => {
    let o = n;
    const l = [];
    for (; o != null; ) {
      if (l.indexOf(o) !== -1) return !1;
      l.push(o);
      const c = ar(o);
      if (pm(o, c, o === n)) return !1;
      if (ga(o, a)) return !0;
      o = c;
    }
    return !1;
  },
  j0 = (n, a) => (n != null && xa(n, a) ? n[a] : void 0),
  w0 = (n) => {
    if (n == null || (typeof n != "object" && typeof n != "function")) return n;
    const a = ar(n);
    if (a === null && v0(n)) return n;
    const o = Object.create(null),
      l = Object.create(null),
      c = [];
    let d = n;
    for (; d != null && c.indexOf(d) === -1; ) {
      c.push(d);
      const p = d === n ? a : ar(d);
      if (pm(d, p, d === n)) break;
      const h = Object.getOwnPropertyNames(d);
      Object.getOwnPropertySymbols &&
        h.push(...Object.getOwnPropertySymbols(d));
      for (const y of h) fm(y) || ga(l, y) || ((o[y] = n[y]), (l[y] = !0));
      d = p;
    }
    return o;
  },
  Ru = ((n) => (a) => {
    const o = x0.call(a);
    return n[o] || (n[o] = o.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  tn = (n) => ((n = n.toLowerCase()), (a) => Ru(a) === n),
  jl = (n) => (a) => typeof a === n,
  { isArray: Pr } = Array,
  Ar = jl("undefined");
function gs(n) {
  return (
    n !== null &&
    !Ar(n) &&
    n.constructor !== null &&
    !Ar(n.constructor) &&
    At(n.constructor.isBuffer) &&
    n.constructor.isBuffer(n)
  );
}
const hm = tn("ArrayBuffer");
function S0(n) {
  let a;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (a = ArrayBuffer.isView(n))
      : (a = n && n.buffer && hm(n.buffer)),
    a
  );
}
const b0 = jl("string"),
  At = jl("function"),
  mm = jl("number"),
  xs = (n) => n !== null && typeof n == "object",
  k0 = (n) => n === !0 || n === !1,
  rl = (n) => {
    if (!xs(n)) return !1;
    const a = ar(n);
    return (
      (a === null || a === Object.prototype || ar(a) === null) &&
      !xa(n, dm) &&
      !xa(n, Na)
    );
  },
  C0 = (n) => {
    if (!xs(n) || gs(n)) return !1;
    try {
      return (
        Object.keys(n).length === 0 &&
        Object.getPrototypeOf(n) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  E0 = tn("Date"),
  N0 = tn("File"),
  R0 = (n) => !!(n && typeof n.uri < "u"),
  _0 = (n) => n && typeof n.getParts < "u",
  T0 = tn("Blob"),
  P0 = tn("FileList"),
  A0 = tn("Set"),
  L0 = (n) => xs(n) && At(n.pipe);
function D0() {
  return typeof globalThis < "u"
    ? globalThis
    : typeof self < "u"
      ? self
      : typeof window < "u"
        ? window
        : typeof global < "u"
          ? global
          : {};
}
const Yp = D0(),
  Xp = typeof Yp.FormData < "u" ? Yp.FormData : void 0,
  O0 = (n) => {
    if (!n) return !1;
    if (Xp && n instanceof Xp) return !0;
    const a = ar(n);
    if (!a || a === Object.prototype || !At(n.append)) return !1;
    const o = Ru(n);
    return (
      o === "formdata" ||
      (o === "object" && At(n.toString) && n.toString() === "[object FormData]")
    );
  },
  I0 = tn("URLSearchParams"),
  [M0, F0, z0, U0] = ["ReadableStream", "Request", "Response", "Headers"].map(
    tn,
  ),
  $0 = (n) =>
    n.trim ? n.trim() : n.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Ra(n, a, { allOwnKeys: o = !1 } = {}) {
  if (n === null || typeof n > "u") return;
  let l, c;
  if ((typeof n != "object" && (n = [n]), Pr(n)))
    for (l = 0, c = n.length; l < c; l++) a.call(null, n[l], l, n);
  else {
    if (gs(n)) return;
    const d = o ? Object.getOwnPropertyNames(n) : Object.keys(n),
      p = d.length;
    let h;
    for (l = 0; l < p; l++) ((h = d[l]), a.call(null, n[h], h, n));
  }
}
function ym(n, a) {
  if (gs(n)) return null;
  a = a.toLowerCase();
  const o = Object.keys(n);
  let l = o.length,
    c;
  for (; l-- > 0; ) if (((c = o[l]), a === c.toLowerCase())) return c;
  return null;
}
const Cr =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : global,
  gm = (n) => !Ar(n) && n !== Cr;
function su(...n) {
  const { caseless: a, skipUndefined: o } = (gm(this) && this) || {},
    l = {},
    c = (d, p) => {
      if (p === "__proto__" || p === "constructor" || p === "prototype") return;
      const h = (a && typeof p == "string" && ym(l, p)) || p,
        y = ga(l, h) ? l[h] : void 0;
      rl(y) && rl(d)
        ? (l[h] = su(y, d))
        : rl(d)
          ? (l[h] = su({}, d))
          : Pr(d)
            ? (l[h] = d.slice())
            : (!o || !Ar(d)) && (l[h] = d);
    };
  for (let d = 0, p = n.length; d < p; d++) {
    const h = n[d];
    if (!h || gs(h) || (Ra(h, c), typeof h != "object" || Pr(h))) continue;
    const y = Object.getOwnPropertySymbols(h);
    for (let v = 0; v < y.length; v++) {
      const x = y[v];
      Z0.call(h, x) && c(h[x], x);
    }
  }
  return l;
}
const B0 = (n, a, o, { allOwnKeys: l } = {}) => (
    Ra(
      a,
      (c, d) => {
        o && At(c)
          ? Object.defineProperty(n, d, {
              __proto__: null,
              value: um(c, o),
              writable: !0,
              enumerable: !0,
              configurable: !0,
            })
          : Object.defineProperty(n, d, {
              __proto__: null,
              value: c,
              writable: !0,
              enumerable: !0,
              configurable: !0,
            });
      },
      { allOwnKeys: l },
    ),
    n
  ),
  q0 = (n) => (n.charCodeAt(0) === 65279 && (n = n.slice(1)), n),
  H0 = (n, a, o, l) => {
    ((n.prototype = Object.create(a.prototype, l)),
      Object.defineProperty(n.prototype, "constructor", {
        __proto__: null,
        value: n,
        writable: !0,
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(n, "super", {
        __proto__: null,
        value: a.prototype,
      }),
      o && Object.assign(n.prototype, o));
  },
  V0 = (n, a, o, l) => {
    let c, d, p;
    const h = {};
    if (((a = a || {}), n == null)) return a;
    do {
      for (c = Object.getOwnPropertyNames(n), d = c.length; d-- > 0; )
        ((p = c[d]),
          (!l || l(p, n, a)) && !h[p] && ((a[p] = n[p]), (h[p] = !0)));
      n = o !== !1 && ar(n);
    } while (n && (!o || o(n, a)) && n !== Object.prototype);
    return a;
  },
  W0 = (n, a, o) => {
    ((n = String(n)),
      (o === void 0 || o > n.length) && (o = n.length),
      (o -= a.length));
    const l = n.indexOf(a, o);
    return l !== -1 && l === o;
  },
  Q0 = (n) => {
    if (!n) return null;
    if (Pr(n)) return n;
    let a = n.length;
    if (!mm(a)) return null;
    const o = new Array(a);
    for (; a-- > 0; ) o[a] = n[a];
    return o;
  },
  K0 = (
    (n) => (a) =>
      n && a instanceof n
  )(typeof Uint8Array < "u" && ar(Uint8Array)),
  G0 = (n, a) => {
    const l = (n && n[Na]).call(n);
    let c;
    for (; (c = l.next()) && !c.done; ) {
      const d = c.value;
      a.call(n, d[0], d[1]);
    }
  },
  Y0 = (n, a) => {
    let o;
    const l = [];
    for (; (o = n.exec(a)) !== null; ) l.push(o);
    return l;
  },
  X0 = tn("HTMLFormElement"),
  J0 = (n) =>
    n.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (o, l, c) {
      return l.toUpperCase() + c;
    }),
  { propertyIsEnumerable: Z0 } = Object.prototype,
  e1 = tn("RegExp"),
  xm = (n, a) => {
    const o = Object.getOwnPropertyDescriptors(n),
      l = {};
    (Ra(o, (c, d) => {
      let p;
      (p = a(c, d, n)) !== !1 && (l[d] = p || c);
    }),
      Object.defineProperties(n, l));
  },
  t1 = (n) => {
    xm(n, (a, o) => {
      if (At(n) && ["arguments", "caller", "callee"].includes(o)) return !1;
      const l = n[o];
      if (At(l)) {
        if (((a.enumerable = !1), "writable" in a)) {
          a.writable = !1;
          return;
        }
        a.set ||
          (a.set = () => {
            throw Error("Can not rewrite read-only method '" + o + "'");
          });
      }
    });
  },
  n1 = (n, a) => {
    const o = {},
      l = (c) => {
        c.forEach((d) => {
          o[d] = !0;
        });
      };
    return (Pr(n) ? l(n) : l(String(n).split(a)), o);
  },
  r1 = () => {},
  s1 = (n, a) => (n != null && Number.isFinite((n = +n)) ? n : a);
function a1(n) {
  return !!(n && At(n.append) && n[dm] === "FormData" && n[Na]);
}
const o1 = (n) => {
    const a = new WeakSet(),
      o = (l) => {
        if (xs(l)) {
          if (a.has(l)) return;
          if (gs(l)) return l;
          if (!("toJSON" in l)) {
            a.add(l);
            let c;
            if (A0(l)) {
              c = [];
              for (const d of l) {
                const p = o(d);
                !Ar(p) && c.push(p);
              }
            } else
              ((c = Pr(l) ? [] : {}),
                Ra(l, (d, p) => {
                  const h = o(d);
                  !Ar(h) && (c[p] = h);
                }));
            return (a.delete(l), c);
          }
        }
        return l;
      };
    return o(n);
  },
  l1 = tn("AsyncFunction"),
  i1 = (n) => n && (xs(n) || At(n)) && At(n.then) && At(n.catch),
  vm = ((n, a) =>
    n
      ? setImmediate
      : a
        ? ((o, l) => (
            Cr.addEventListener(
              "message",
              ({ source: c, data: d }) => {
                c === Cr && d === o && l.length && l.shift()();
              },
              !1,
            ),
            (c) => {
              (l.push(c), Cr.postMessage(o, "*"));
            }
          ))(`axios@${Math.random()}`, [])
        : (o) => setTimeout(o))(
    typeof setImmediate == "function",
    At(Cr.postMessage),
  ),
  c1 =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind(Cr)
      : (typeof process < "u" && process.nextTick) || vm,
  jm = (n) => n != null && At(n[Na]),
  u1 = (n) => n != null && xa(n, Na) && jm(n),
  I = {
    isArray: Pr,
    isArrayBuffer: hm,
    isBuffer: gs,
    isFormData: O0,
    isArrayBufferView: S0,
    isString: b0,
    isNumber: mm,
    isBoolean: k0,
    isObject: xs,
    isPlainObject: rl,
    isEmptyObject: C0,
    isReadableStream: M0,
    isRequest: F0,
    isResponse: z0,
    isHeaders: U0,
    isUndefined: Ar,
    isDate: E0,
    isFile: N0,
    isReactNativeBlob: R0,
    isReactNative: _0,
    isBlob: T0,
    isRegExp: e1,
    isFunction: At,
    isStream: L0,
    isURLSearchParams: I0,
    isTypedArray: K0,
    isFileList: P0,
    forEach: Ra,
    merge: su,
    extend: B0,
    trim: $0,
    stripBOM: q0,
    inherits: H0,
    toFlatObject: V0,
    kindOf: Ru,
    kindOfTest: tn,
    endsWith: W0,
    toArray: Q0,
    forEachEntry: G0,
    matchAll: Y0,
    isHTMLForm: X0,
    hasOwnProperty: ga,
    hasOwnProp: ga,
    hasOwnInPrototypeChain: xa,
    getSafeProp: j0,
    toSafeFlatObject: w0,
    reduceDescriptors: xm,
    freezeMethods: t1,
    toObjectSet: n1,
    toCamelCase: J0,
    noop: r1,
    toFiniteNumber: s1,
    findKey: ym,
    global: Cr,
    isContextDefined: gm,
    isSpecCompliantForm: a1,
    toJSONObject: o1,
    isAsyncFn: l1,
    isThenable: i1,
    setImmediate: vm,
    asap: c1,
    isIterable: jm,
    isSafeIterable: u1,
  },
  d1 = I.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent",
  ]),
  f1 = (n) => {
    const a = {};
    let o, l, c;
    return (
      n &&
        n
          .split(
            `
`,
          )
          .forEach(function (p) {
            ((c = p.indexOf(":")),
              (o = p.substring(0, c).trim().toLowerCase()),
              (l = p.substring(c + 1).trim()));
            const h = I.hasOwnProp(a, o);
            !o ||
              (h && I.hasOwnProp(d1, o)) ||
              (o === "set-cookie"
                ? h
                  ? a[o].push(l)
                  : (a[o] = [l])
                : (a[o] = h ? a[o] + ", " + l : l));
          }),
      a
    );
  };
function p1(n) {
  let a = 0,
    o = n.length;
  for (; a < o; ) {
    const l = n.charCodeAt(a);
    if (l !== 9 && l !== 32) break;
    a += 1;
  }
  for (; o > a; ) {
    const l = n.charCodeAt(o - 1);
    if (l !== 9 && l !== 32) break;
    o -= 1;
  }
  return a === 0 && o === n.length ? n : n.slice(a, o);
}
const h1 = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"),
  m1 = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function _u(n, a) {
  return I.isArray(n) ? n.map((o) => _u(o, a)) : p1(String(n).replace(a, ""));
}
const y1 = (n) => _u(n, h1),
  g1 = (n) => _u(n, m1);
function wm(n) {
  const a = Object.create(null);
  return (
    I.forEach(n.toJSON(), (o, l) => {
      a[l] = g1(o);
    }),
    a
  );
}
const Jp = Symbol("internals");
function ia(n) {
  return n && String(n).trim().toLowerCase();
}
function sl(n) {
  return n === !1 || n == null ? n : I.isArray(n) ? n.map(sl) : y1(String(n));
}
function x1(n) {
  const a = Object.create(null),
    o = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let l;
  for (; (l = o.exec(n)); ) a[l[1]] = l[2];
  return a;
}
const v1 = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Ec(n) {
  let a = 0,
    o = n.length;
  for (; a < o; ) {
    const l = n.charCodeAt(a);
    if (l !== 9 && l !== 32) break;
    a += 1;
  }
  for (; o > a; ) {
    const l = n.charCodeAt(o - 1);
    if (l !== 9 && l !== 32) break;
    o -= 1;
  }
  return a === 0 && o === n.length ? n : n.slice(a, o);
}
function j1(n) {
  const a = n.length - 1;
  if (a < 1 || n.charCodeAt(0) !== 34 || n.charCodeAt(a) !== 34) return n;
  let o = "";
  for (let l = 1; l < a; l++) {
    const c = n.charCodeAt(l);
    if (c === 34 || (c === 92 && ((l += 1), l >= a))) return n;
    o += n[l];
  }
  return o;
}
function w1(n) {
  const a = Object.create(null),
    o = String(n);
  let l = 0,
    c = !1,
    d = !1;
  function p(h) {
    const y = Ec(o.slice(l, h)),
      v = y.indexOf("=");
    if (v < 1) return;
    const x = Ec(y.slice(0, v));
    if (!v1.test(x)) return;
    const w = x.toLowerCase();
    if (w === "__proto__" || w === "constructor" || w === "prototype") return;
    const E = Ec(y.slice(v + 1));
    a[w] = j1(E);
  }
  for (let h = 0; h < o.length; h++) {
    const y = o.charCodeAt(h);
    c
      ? d
        ? (d = !1)
        : y === 92
          ? (d = !0)
          : y === 34 && (c = !1)
      : y === 34
        ? (c = !0)
        : (y === 44 || y === 59) && (p(h), (l = h + 1));
  }
  return (p(o.length), a);
}
const S1 = (n) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(n.trim());
function Nc(n, a, o, l, c) {
  if (I.isFunction(l)) return l.call(this, a, o);
  if ((c && (a = o), !!I.isString(a))) {
    if (I.isString(l)) return a.indexOf(l) !== -1;
    if (I.isRegExp(l)) return l.test(a);
  }
}
function b1(n) {
  return n
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (a, o, l) => o.toUpperCase() + l);
}
function k1(n, a) {
  const o = I.toCamelCase(" " + a);
  ["get", "set", "has"].forEach((l) => {
    Object.defineProperty(n, l + o, {
      __proto__: null,
      value: function (c, d, p) {
        return this[l].call(this, a, c, d, p);
      },
      configurable: !0,
    });
  });
}
let vt = class {
  constructor(a) {
    a && this.set(a);
  }
  set(a, o, l) {
    const c = this;
    function d(h, y, v) {
      const x = ia(y);
      if (!x) return;
      const w = I.findKey(c, x);
      (!w || c[w] === void 0 || v === !0 || (v === void 0 && c[w] !== !1)) &&
        (c[w || y] = sl(h));
    }
    const p = (h, y) => I.forEach(h, (v, x) => d(v, x, y));
    if (I.isPlainObject(a) || a instanceof this.constructor) p(a, o);
    else if (I.isString(a) && (a = a.trim()) && !S1(a)) p(f1(a), o);
    else if (I.isObject(a) && I.isSafeIterable(a)) {
      let h = Object.create(null),
        y,
        v;
      for (const x of a) {
        if (!I.isArray(x))
          throw new TypeError("Object iterator must return a key-value pair");
        ((v = x[0]),
          I.hasOwnProp(h, v)
            ? ((y = h[v]), (h[v] = I.isArray(y) ? [...y, x[1]] : [y, x[1]]))
            : (h[v] = x[1]));
      }
      p(h, o);
    } else a != null && d(o, a, l);
    return this;
  }
  get(a, o) {
    if (((a = ia(a)), a)) {
      const l = I.findKey(this, a);
      if (l) {
        const c = this[l];
        if (!o) return c;
        if (o === !0) return x1(c);
        if (I.isFunction(o)) return o.call(this, c, l);
        if (I.isRegExp(o)) return o.exec(c);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(a, o) {
    if (((a = ia(a)), a)) {
      const l = I.findKey(this, a);
      return !!(l && this[l] !== void 0 && (!o || Nc(this, this[l], l, o)));
    }
    return !1;
  }
  delete(a, o) {
    const l = this;
    let c = !1;
    function d(p) {
      if (((p = ia(p)), p)) {
        const h = I.findKey(l, p);
        h && (!o || Nc(l, l[h], h, o)) && (delete l[h], (c = !0));
      }
    }
    return (I.isArray(a) ? a.forEach(d) : d(a), c);
  }
  clear(a) {
    const o = Object.keys(this);
    let l = o.length,
      c = !1;
    for (; l--; ) {
      const d = o[l];
      (!a || Nc(this, this[d], d, a, !0)) && (delete this[d], (c = !0));
    }
    return c;
  }
  normalize(a) {
    const o = this,
      l = {};
    return (
      I.forEach(this, (c, d) => {
        const p = I.findKey(l, d);
        if (p) {
          ((o[p] = sl(c)), delete o[d]);
          return;
        }
        const h = a ? b1(d) : String(d).trim();
        (h !== d && delete o[d], (o[h] = sl(c)), (l[h] = !0));
      }),
      this
    );
  }
  concat(...a) {
    return this.constructor.concat(this, ...a);
  }
  toJSON(a) {
    const o = Object.create(null);
    return (
      I.forEach(this, (l, c) => {
        l != null && l !== !1 && (o[c] = a && I.isArray(l) ? l.join(", ") : l);
      }),
      o
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([a, o]) => a + ": " + o).join(`
`);
  }
  getSetCookie() {
    const a = this.get("set-cookie");
    return I.isArray(a) ? a : a == null || a === !1 ? [] : [a];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(a) {
    return a instanceof this ? a : new this(a);
  }
  static parseParameters(a) {
    return w1(a);
  }
  static concat(a, ...o) {
    const l = new this(a);
    return (o.forEach((c) => l.set(c)), l);
  }
  static accessor(a) {
    const l = (this[Jp] = this[Jp] = { accessors: {} }).accessors,
      c = this.prototype;
    function d(p) {
      const h = ia(p);
      l[h] || (k1(c, p), (l[h] = !0));
    }
    return (I.isArray(a) ? a.forEach(d) : d(a), this);
  }
};
vt.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
I.reduceDescriptors(vt.prototype, ({ value: n }, a) => {
  let o = a[0].toUpperCase() + a.slice(1);
  return {
    get: () => n,
    set(l) {
      this[o] = l;
    },
  };
});
I.freezeMethods(vt);
const dl = "[REDACTED ****]";
function C1(n) {
  if (I.hasOwnProp(n, "toJSON")) return !0;
  let a = Object.getPrototypeOf(n);
  for (; a && a !== Object.prototype; ) {
    if (I.hasOwnProp(a, "toJSON")) return !0;
    a = Object.getPrototypeOf(a);
  }
  return !1;
}
function E1(n, a) {
  const o = new Set(a.map((d) => String(d).toLowerCase())),
    l = [],
    c = (d) => {
      if (d === null || typeof d != "object" || I.isBuffer(d)) return d;
      if (l.indexOf(d) !== -1) return;
      (d instanceof vt && (d = d.toJSON()), l.push(d));
      let p;
      if (I.isArray(d))
        ((p = []),
          d.forEach((h, y) => {
            const v = c(h);
            I.isUndefined(v) || (p[y] = v);
          }));
      else {
        if (!I.isPlainObject(d) && C1(d)) return (l.pop(), d);
        p = Object.create(null);
        for (const [h, y] of Object.entries(d)) {
          const v = o.has(h.toLowerCase()) ? dl : c(y);
          I.isUndefined(v) || (p[h] = v);
        }
      }
      return (l.pop(), p);
    };
  return c(n);
}
function Zp(n) {
  try {
    return String(n);
  } catch {
    return "";
  }
}
function N1(n) {
  return (
    n.errors
      .map((o) => {
        try {
          return o && o.message ? Zp(o.message) : Zp(o);
        } catch {
          return "";
        }
      })
      .filter(Boolean)
      .join("; ") ||
    n.name ||
    "AggregateError"
  );
}
let fe = class Sm extends Error {
  static from(a, o, l, c, d, p) {
    let h = a.message;
    !h && I.isArray(a.errors) && a.errors.length && (h = N1(a));
    const y = new Sm(h, o || a.code, l, c, d);
    return (
      Object.defineProperty(y, "cause", {
        __proto__: null,
        value: a,
        writable: !0,
        enumerable: !1,
        configurable: !0,
      }),
      (y.name = a.name),
      a.status != null && y.status == null && (y.status = a.status),
      p && Object.assign(y, p),
      y
    );
  }
  constructor(a, o, l, c, d) {
    (super(a),
      Object.defineProperty(this, "message", {
        __proto__: null,
        value: a,
        enumerable: !0,
        writable: !0,
        configurable: !0,
      }),
      (this.name = "AxiosError"),
      (this.isAxiosError = !0),
      o && (this.code = o),
      l && (this.config = l),
      c && (this.request = c),
      d && ((this.response = d), (this.status = d.status)));
  }
  toJSON() {
    const a = this.config,
      o = a && I.hasOwnProp(a, "redact") ? a.redact : void 0,
      l = I.isArray(o) && o.length > 0 ? E1(a, o) : I.toJSONObject(a);
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: l,
      code: this.code,
      status: this.status,
    };
  }
};
fe.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
fe.ERR_BAD_OPTION = "ERR_BAD_OPTION";
fe.ECONNABORTED = "ECONNABORTED";
fe.ETIMEDOUT = "ETIMEDOUT";
fe.ECONNREFUSED = "ECONNREFUSED";
fe.ERR_NETWORK = "ERR_NETWORK";
fe.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
fe.ERR_DEPRECATED = "ERR_DEPRECATED";
fe.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
fe.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
fe.ERR_CANCELED = "ERR_CANCELED";
fe.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
fe.ERR_INVALID_URL = "ERR_INVALID_URL";
fe.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const R1 = null,
  bm = 100;
function au(n) {
  return I.isPlainObject(n) || I.isArray(n);
}
function km(n) {
  return I.endsWith(n, "[]") ? n.slice(0, -2) : n;
}
function Rc(n, a, o) {
  return n
    ? n
        .concat(a)
        .map(function (c, d) {
          return ((c = km(c)), !o && d ? "[" + c + "]" : c);
        })
        .join(o ? "." : "")
    : a;
}
function _1(n) {
  return I.isArray(n) && !n.some(au);
}
const T1 = I.toFlatObject(I, {}, null, function (a) {
  return /^is[A-Z]/.test(a);
});
function wl(n, a, o) {
  if (!I.isObject(n)) throw new TypeError("target must be an object");
  a = a || new FormData();
  const l = (k, T) => {
      const O = I.getSafeProp(o, k);
      return I.isUndefined(O) ? T : O;
    },
    c = l("metaTokens", !0),
    d = l("visitor") || L,
    p = l("dots", !1),
    h = l("indexes", !1),
    y = l("Blob") || (typeof Blob < "u" && Blob),
    v = l("maxDepth", bm),
    x = y && I.isSpecCompliantForm(a),
    w = [];
  if (!I.isFunction(d)) throw new TypeError("visitor must be a function");
  function E(k) {
    if (k === null) return "";
    if (I.isDate(k)) return k.toISOString();
    if (I.isBoolean(k)) return k.toString();
    if (!x && I.isBlob(k))
      throw new fe("Blob is not supported. Use a Buffer instead.");
    if (I.isArrayBuffer(k) || I.isTypedArray(k)) {
      if (x && typeof y == "function") return new y([k]);
      throw new fe(
        "Blob is not supported. Use a Buffer instead.",
        fe.ERR_NOT_SUPPORT,
      );
    }
    return k;
  }
  function N(k) {
    if (k > v)
      throw new fe(
        "Object is too deeply nested (" + k + " levels). Max depth: " + v,
        fe.ERR_FORM_DATA_DEPTH_EXCEEDED,
      );
  }
  function P(k, T) {
    if (v === 1 / 0) return JSON.stringify(k);
    const O = [];
    return JSON.stringify(k, function (z, U) {
      if (!I.isObject(U)) return U;
      for (; O.length && O[O.length - 1] !== this; ) O.pop();
      return (O.push(U), N(T + O.length - 1), U);
    });
  }
  function L(k, T, O) {
    let A = k;
    if (I.isReactNative(a) && I.isReactNativeBlob(k))
      return (a.append(Rc(O, T, p), E(k)), !1);
    if (k && !O && typeof k == "object") {
      if (I.endsWith(T, "{}")) ((T = c ? T : T.slice(0, -2)), (k = P(k, 1)));
      else if (
        (I.isArray(k) && _1(k)) ||
        ((I.isFileList(k) || I.endsWith(T, "[]")) && (A = I.toArray(k)))
      )
        return (
          (T = km(T)),
          A.forEach(function (U, Y) {
            !(I.isUndefined(U) || U === null) &&
              a.append(
                h === !0 ? Rc([T], Y, p) : h === null ? T : T + "[]",
                E(U),
              );
          }),
          !1
        );
    }
    return au(k) ? !0 : (a.append(Rc(O, T, p), E(k)), !1);
  }
  const _ = Object.assign(T1, {
    defaultVisitor: L,
    convertValue: E,
    isVisitable: au,
  });
  function b(k, T, O = 0) {
    if (!I.isUndefined(k)) {
      if ((N(O), w.indexOf(k) !== -1))
        throw new Error("Circular reference detected in " + T.join("."));
      (w.push(k),
        I.forEach(k, function (z, U) {
          (!(I.isUndefined(z) || z === null) &&
            d.call(a, z, I.isString(U) ? U.trim() : U, T, _)) === !0 &&
            b(z, T ? T.concat(U) : [U], O + 1);
        }),
        w.pop());
    }
  }
  if (!I.isObject(n)) throw new TypeError("data must be an object");
  return (b(n), a);
}
function eh(n) {
  const a = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
  };
  return encodeURIComponent(n).replace(/[!'()~]|%20/g, function (l) {
    return a[l];
  });
}
function Tu(n, a) {
  ((this._pairs = []), n && wl(n, this, a));
}
const Cm = Tu.prototype;
Cm.append = function (a, o) {
  this._pairs.push([a, o]);
};
Cm.toString = function (a) {
  const o = a ? (l) => a.call(this, l, eh) : eh;
  return this._pairs
    .map(function (c) {
      return o(c[0]) + "=" + o(c[1]);
    }, "")
    .join("&");
};
function P1(n) {
  return encodeURIComponent(n)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+");
}
function Em(n, a, o) {
  if (!a) return n;
  n = n || "";
  const l = I.isFunction(o) ? { serialize: o } : o,
    c = I.getSafeProp(l, "encode") || P1,
    d = I.getSafeProp(l, "serialize");
  let p;
  if (
    (d
      ? (p = d(a, l))
      : (p = I.isURLSearchParams(a) ? a.toString() : new Tu(a, l).toString(c)),
    p)
  ) {
    const h = n.indexOf("#");
    (h !== -1 && (n = n.slice(0, h)),
      (n += (n.indexOf("?") === -1 ? "?" : "&") + p));
  }
  return n;
}
const ca = Symbol("internals");
function Nm(n) {
  return n ? n.length : 0;
}
function th(n) {
  if (n) for (; n.length && n[n.length - 1] === null; ) n.pop();
}
function ua(n, a) {
  const o = n.handlers,
    l = Nm(o);
  (o !== a.handlersRef
    ? ((a.handlersRef = o), a.handlerEntries.clear())
    : l !== a.handlersLength &&
      (l
        ? a.handlerEntries.forEach(function (d, p) {
            o[d.index] !== d.handler && a.handlerEntries.delete(p);
          })
        : a.handlerEntries.clear()),
    (a.handlersLength = l));
}
class nh {
  constructor() {
    ((this.handlers = []),
      (this[ca] = {
        handlersRef: this.handlers,
        handlersLength: this.handlers.length,
        handlerEntries: new Map(),
        iterationDepth: 0,
        nextId: 0,
      }));
  }
  use(a, o, l) {
    const c = {
        fulfilled: a,
        rejected: o,
        synchronous: l ? l.synchronous : !1,
        runWhen: l ? l.runWhen : null,
      },
      d = this[ca];
    (this.handlers == null && (this.handlers = []), ua(this, d));
    const p = d.nextId++;
    return (
      this.handlers.push(c),
      d.handlerEntries.set(p, { handler: c, index: this.handlers.length - 1 }),
      (d.handlersLength = this.handlers.length),
      p
    );
  }
  eject(a) {
    const o = this[ca];
    ua(this, o);
    const l = o.handlerEntries.get(a);
    if (l) {
      if ((o.handlerEntries.delete(a), this.handlers[l.index] !== l.handler))
        return;
      ((this.handlers[l.index] = null),
        o.iterationDepth ||
          (th(this.handlers), (o.handlersLength = this.handlers.length)));
    }
  }
  clear() {
    this.handlers && ((this.handlers = []), ua(this, this[ca]));
  }
  forEach(a) {
    const o = this[ca];
    (ua(this, o), o.iterationDepth++);
    try {
      I.forEach(this.handlers, function (c) {
        c !== null && a(c);
      });
    } finally {
      --o.iterationDepth ||
        (ua(this, o),
        th(this.handlers),
        (o.handlersLength = Nm(this.handlers)));
    }
  }
}
const Pu = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0,
    advertiseZstdAcceptEncoding: !1,
    validateStatusUndefinedResolves: !0,
  },
  A1 = typeof URLSearchParams < "u" ? URLSearchParams : Tu,
  L1 = typeof FormData < "u" ? FormData : null,
  D1 = typeof Blob < "u" ? Blob : null,
  O1 = {
    isBrowser: !0,
    classes: { URLSearchParams: A1, FormData: L1, Blob: D1 },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  Au = typeof window < "u" && typeof document < "u",
  ou = (typeof navigator == "object" && navigator) || void 0,
  I1 =
    Au &&
    (!ou || ["ReactNative", "NativeScript", "NS"].indexOf(ou.product) < 0),
  M1 =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  F1 = (Au && window.location.href) || "http://localhost",
  z1 = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: Au,
        hasStandardBrowserEnv: I1,
        hasStandardBrowserWebWorkerEnv: M1,
        navigator: ou,
        origin: F1,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  ot = { ...z1, ...O1 };
function U1(n, a) {
  return wl(n, new ot.classes.URLSearchParams(), {
    visitor: function (o, l, c, d) {
      return ot.isNode && I.isBuffer(o)
        ? (this.append(l, o.toString("base64")), !1)
        : d.defaultVisitor.apply(this, arguments);
    },
    ...a,
  });
}
const rh = bm;
function Rm(n) {
  if (n > rh)
    throw new fe(
      "FormData field is too deeply nested (" +
        n +
        " levels). Max depth: " +
        rh,
      fe.ERR_FORM_DATA_DEPTH_EXCEEDED,
    );
}
function $1(n) {
  const a = [],
    o = /[^.[\]]+|\[([^.[\]]*)]/g;
  let l;
  for (; (l = o.exec(n)) !== null; )
    (Rm(a.length), a.push(l[0] === "[]" ? "" : l[1] || l[0]));
  return a;
}
function B1(n) {
  const a = {},
    o = Object.keys(n);
  let l;
  const c = o.length;
  let d;
  for (l = 0; l < c; l++) ((d = o[l]), (a[d] = n[d]));
  return a;
}
function _m(n) {
  function a(o, l, c, d) {
    Rm(d);
    let p = o[d++];
    if (p === "__proto__") return !0;
    const h = Number.isFinite(+p),
      y = d >= o.length;
    return (
      (p = !p && I.isArray(c) ? c.length : p),
      y
        ? (I.hasOwnProp(c, p)
            ? (c[p] = I.isArray(c[p]) ? c[p].concat(l) : [c[p], l])
            : (c[p] = l),
          !h)
        : ((!I.hasOwnProp(c, p) || !I.isObject(c[p])) && (c[p] = []),
          a(o, l, c[p], d) && I.isArray(c[p]) && (c[p] = B1(c[p])),
          !h)
    );
  }
  if (I.isFormData(n) && I.isFunction(n.entries)) {
    const o = {};
    return (
      I.forEachEntry(n, (l, c) => {
        a($1(l), c, o, 0);
      }),
      o
    );
  }
  return null;
}
const Tm = Object.freeze([
    "get",
    "delete",
    "head",
    "options",
    "post",
    "put",
    "patch",
    "purge",
    "link",
    "unlink",
    "query",
  ]),
  os = (n, a) => (n != null && I.hasOwnProp(n, a) ? n[a] : void 0);
function q1(n, a, o) {
  if (I.isString(n))
    try {
      return ((a || JSON.parse)(n), I.trim(n));
    } catch (l) {
      if (l.name !== "SyntaxError") throw l;
    }
  return (o || JSON.stringify)(n);
}
const _a = {
  transitional: Pu,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (a, o) {
      const l = o.getContentType() || "",
        c = l.indexOf("application/json") > -1,
        d = I.isObject(a);
      if ((d && I.isHTMLForm(a) && (a = new FormData(a)), I.isFormData(a)))
        return c ? JSON.stringify(_m(a)) : a;
      if (
        I.isArrayBuffer(a) ||
        I.isBuffer(a) ||
        I.isStream(a) ||
        I.isFile(a) ||
        I.isBlob(a) ||
        I.isReadableStream(a)
      )
        return a;
      if (I.isArrayBufferView(a)) return a.buffer;
      if (I.isURLSearchParams(a))
        return (
          o.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1,
          ),
          a.toString()
        );
      let h;
      if (d) {
        const y = os(this, "formSerializer");
        if (l.indexOf("application/x-www-form-urlencoded") > -1)
          return U1(a, y).toString();
        if ((h = I.isFileList(a)) || l.indexOf("multipart/form-data") > -1) {
          const v = os(this, "env"),
            x = v && v.FormData;
          return wl(h ? { "files[]": a } : a, x && new x(), y);
        }
      }
      return d || c ? (o.setContentType("application/json", !1), q1(a)) : a;
    },
  ],
  transformResponse: [
    function (a) {
      const o = os(this, "transitional") || _a.transitional,
        l = o && o.forcedJSONParsing,
        c = os(this, "responseType"),
        d = c === "json";
      if (I.isResponse(a) || I.isReadableStream(a)) return a;
      if (a && I.isString(a) && ((l && !c) || d)) {
        const h = !(o && o.silentJSONParsing) && d;
        try {
          return JSON.parse(a, os(this, "parseReviver"));
        } catch (y) {
          if (h)
            throw y.name === "SyntaxError"
              ? fe.from(
                  y,
                  fe.ERR_BAD_RESPONSE,
                  this,
                  null,
                  os(this, "response"),
                )
              : y;
        }
      }
      return a;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: ot.classes.FormData, Blob: ot.classes.Blob },
  validateStatus: function (a) {
    return a >= 200 && a < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
I.forEach(Tm, (n) => {
  _a.headers[n] = {};
});
function _c(n, a) {
  const o = this || _a,
    l = a || o,
    c = vt.from(l.headers);
  let d = l.data;
  return (
    I.forEach(n, function (h) {
      d = h.call(o, d, c.normalize(), a ? a.status : void 0);
    }),
    c.normalize(),
    d
  );
}
function Pm(n) {
  return !!(n && n.__CANCEL__);
}
let Ta = class extends fe {
  constructor(a, o, l) {
    (super(a ?? "canceled", fe.ERR_CANCELED, o, l),
      (this.name = "CanceledError"),
      (this.__CANCEL__ = !0));
  }
};
function Am(n, a, o) {
  const l = o.config.validateStatus;
  !o.status || !l || l(o.status)
    ? n(o)
    : a(
        new fe(
          "Request failed with status code " + o.status,
          o.status >= 400 && o.status < 500
            ? fe.ERR_BAD_REQUEST
            : fe.ERR_BAD_RESPONSE,
          o.config,
          o.request,
          o,
        ),
      );
}
const H1 = /[\t\n\r]/g;
function Lm(n) {
  if (typeof n != "string") return n;
  let a = 0;
  for (; a < n.length && n.charCodeAt(a) <= 32; ) a++;
  return n.slice(a).replace(H1, "");
}
function Tc(n) {
  const a = /^([-+\w]{1,25}):(?:\/\/)?/.exec(n);
  return (a && a[1]) || "";
}
function V1(n, a) {
  n = n || 10;
  const o = new Array(n),
    l = new Array(n);
  let c = 0,
    d = 0,
    p;
  return (
    (a = a !== void 0 ? a : 1e3),
    function (y) {
      const v = Date.now(),
        x = l[d];
      (p || (p = v), (o[c] = y), (l[c] = v));
      let w = d,
        E = 0;
      for (; w !== c; ) ((E += o[w++]), (w = w % n));
      if (((c = (c + 1) % n), c === d && (d = (d + 1) % n), v - p < a)) return;
      const N = x && v - x;
      return N ? Math.round((E * 1e3) / N) : void 0;
    }
  );
}
function W1(n, a) {
  let o = 0,
    l = 1e3 / a,
    c,
    d;
  const p = (x, w = Date.now()) => {
    ((o = w), (c = null), d && (clearTimeout(d), (d = null)), n(...x));
  };
  return [
    (...x) => {
      const w = Date.now(),
        E = w - o;
      E >= l
        ? p(x, w)
        : ((c = x),
          d ||
            (d = setTimeout(() => {
              ((d = null), p(c));
            }, l - E)));
    },
    () => c && p(c),
    (...x) => p(x),
  ];
}
const fl = (n, a, o = 3) => {
    let l = 0;
    const c = V1(50, 250);
    return W1((d) => {
      if (!d || !I.isNumber(d.loaded)) return;
      const p = d.loaded,
        h = d.lengthComputable ? d.total : void 0,
        y = Math.max(0, h != null ? Math.min(p, h) : p),
        v = Math.max(0, y - l),
        x = c(v);
      l = Math.max(l, y);
      const w = {
        loaded: y,
        total: h,
        progress: h ? y / h : void 0,
        bytes: v,
        rate: x || void 0,
        estimated: x && h ? (h - y) / x : void 0,
        event: d,
        lengthComputable: h != null,
        [a ? "download" : "upload"]: !0,
      };
      n(w);
    }, o);
  },
  sh = (n, a) => {
    const o = n != null;
    return [(l) => a[0]({ lengthComputable: o, total: n, loaded: l }), a[1]];
  },
  ah =
    (n, a = I.asap) =>
    (...o) =>
      a(() => n(...o)),
  Q1 = ot.hasStandardBrowserEnv
    ? ((n, a) => (o) => (
        (o = new URL(o, ot.origin)),
        n.protocol === o.protocol &&
          n.host === o.host &&
          (a || n.port === o.port)
      ))(
        new URL(ot.origin),
        ot.navigator && /(msie|trident)/i.test(ot.navigator.userAgent),
      )
    : () => !0,
  K1 = ot.hasStandardBrowserEnv
    ? {
        write(n, a, o, l, c, d, p) {
          if (typeof document > "u") return;
          const h = [`${n}=${encodeURIComponent(a)}`];
          (I.isNumber(o) && h.push(`expires=${new Date(o).toUTCString()}`),
            I.isString(l) && h.push(`path=${l}`),
            I.isString(c) && h.push(`domain=${c}`),
            d === !0 && h.push("secure"),
            I.isString(p) && h.push(`SameSite=${p}`),
            (document.cookie = h.join("; ")));
        },
        read(n) {
          if (typeof document > "u") return null;
          const a = document.cookie.split(";");
          for (let o = 0; o < a.length; o++) {
            const l = a[o].replace(/^\s+/, ""),
              c = l.indexOf("=");
            if (c !== -1 && l.slice(0, c) === n)
              try {
                return decodeURIComponent(l.slice(c + 1));
              } catch {
                return l.slice(c + 1);
              }
          }
          return null;
        },
        remove(n) {
          this.write(n, "", Date.now() - 864e5, "/");
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function G1(n) {
  return typeof n != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(n);
}
function Y1(n, a) {
  if (!a) return n;
  let o = n.length;
  for (; o > 0 && n.charCodeAt(o - 1) === 47; ) o--;
  return n.slice(0, o) + "/" + a.replace(/^\/+/, "");
}
const X1 = /^https?:(?!\/\/)/i;
function J1(n) {
  return (
    n && n.replace(/(^|&)([^=&]*=)?[^&]+/g, (a, o, l = "") => `${o}${l}${dl}`)
  );
}
function Z1(n) {
  const a = n.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${dl}@`),
    o = a.indexOf("#"),
    c = (o === -1 ? a : a.slice(0, o)).replace(
      /([?&][^=&#]*=)[^&#]*/g,
      `$1${dl}`,
    );
  return o === -1 ? c : `${c}#${J1(a.slice(o + 1))}`;
}
function oh(n, a) {
  if (typeof n == "string") {
    const o = Lm(n);
    if (X1.test(o))
      throw new fe(
        `Invalid URL ${JSON.stringify(Z1(o))}: missing "//" after protocol`,
        fe.ERR_INVALID_URL,
        a,
      );
  }
}
function Dm(n, a, o, l) {
  oh(a, l);
  let c = !G1(a);
  return n && (c || o === !1) ? (oh(n, l), Y1(n, a)) : a;
}
const lh = (n) => (n instanceof vt ? { ...n } : n),
  ej = (n) =>
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor
      ? Object.keys(n).concat(
          Object.getOwnPropertySymbols(n).filter(
            (a) => Object.getOwnPropertyDescriptor(n, a).enumerable,
          ),
        )
      : Object.keys(n);
function Lr(n, a) {
  ((n = n || {}), (a = a || {}));
  const o = Object.create(null);
  Object.defineProperty(o, "hasOwnProperty", {
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: !1,
    writable: !0,
    configurable: !0,
  });
  function l(x, w, E, N) {
    return I.isPlainObject(x) && I.isPlainObject(w)
      ? I.merge.call({ caseless: N }, x, w)
      : I.isPlainObject(w)
        ? I.merge({}, w)
        : I.isArray(w)
          ? w.slice()
          : w;
  }
  function c(x, w, E, N) {
    if (I.isUndefined(w)) {
      if (!I.isUndefined(x)) return l(void 0, x, E, N);
    } else return l(x, w, E, N);
  }
  function d(x, w) {
    if (!I.isUndefined(w)) return l(void 0, w);
  }
  function p(x, w) {
    if (I.isUndefined(w)) {
      if (!I.isUndefined(x)) return l(void 0, x);
    } else return l(void 0, w);
  }
  function h(x) {
    const w = I.hasOwnProp(a, "transitional") ? a.transitional : void 0;
    if (!I.isUndefined(w))
      if (I.isPlainObject(w)) {
        if (I.hasOwnProp(w, x)) return w[x];
      } else return;
    const E = I.hasOwnProp(n, "transitional") ? n.transitional : void 0;
    if (I.isPlainObject(E) && I.hasOwnProp(E, x)) return E[x];
  }
  function y(x, w, E) {
    if (I.hasOwnProp(a, E)) return l(x, w);
    if (I.hasOwnProp(n, E)) return l(void 0, x);
  }
  const v = {
    url: d,
    method: d,
    data: d,
    baseURL: p,
    transformRequest: p,
    transformResponse: p,
    paramsSerializer: p,
    timeout: p,
    timeoutErrorMessage: p,
    withCredentials: p,
    withXSRFToken: p,
    adapter: p,
    responseType: p,
    xsrfCookieName: p,
    xsrfHeaderName: p,
    onUploadProgress: p,
    onDownloadProgress: p,
    decompress: p,
    maxContentLength: p,
    maxBodyLength: p,
    beforeRedirect: p,
    transport: p,
    httpAgent: p,
    httpsAgent: p,
    cancelToken: p,
    socketPath: p,
    allowedSocketPaths: p,
    responseEncoding: p,
    validateStatus: y,
    headers: (x, w, E) => c(lh(x), lh(w), E, !0),
  };
  return (
    I.forEach(ej({ ...n, ...a }), function (w) {
      if (w === "__proto__" || w === "constructor" || w === "prototype") return;
      const E = I.hasOwnProp(v, w) ? v[w] : c,
        N = I.hasOwnProp(n, w) ? n[w] : void 0,
        P = I.hasOwnProp(a, w) ? a[w] : void 0,
        L = E(N, P, w);
      (I.isUndefined(L) && E !== y) || (o[w] = L);
    }),
    I.hasOwnProp(a, "validateStatus") &&
      I.isUndefined(a.validateStatus) &&
      h("validateStatusUndefinedResolves") === !1 &&
      (I.hasOwnProp(n, "validateStatus")
        ? (o.validateStatus = l(void 0, n.validateStatus))
        : delete o.validateStatus),
    o
  );
}
const tj = ["content-type", "content-length"];
function nj(n, a, o) {
  if (o !== "content-only") {
    n.set(a);
    return;
  }
  Object.entries(a || {}).forEach(([l, c]) => {
    tj.includes(l.toLowerCase()) && n.set(l, c);
  });
}
const rj = (n) =>
  encodeURIComponent(n).replace(/%([0-9A-F]{2})/gi, (a, o) =>
    String.fromCharCode(parseInt(o, 16)),
  );
function Om(n) {
  const a = Lr({}, n),
    o = (E) => (I.hasOwnProp(a, E) ? a[E] : void 0),
    l = o("data");
  let c = o("withXSRFToken");
  const d = o("xsrfHeaderName"),
    p = o("xsrfCookieName");
  let h = o("headers");
  const y = o("auth"),
    v = o("baseURL"),
    x = o("allowAbsoluteUrls"),
    w = o("url");
  if (
    ((a.headers = h = vt.from(h)),
    (a.url = Em(Dm(v, w, x, a), o("params"), o("paramsSerializer"))),
    y)
  ) {
    const E = I.getSafeProp(y, "username") || "",
      N = I.getSafeProp(y, "password") || "";
    try {
      h.set("Authorization", "Basic " + btoa(E + ":" + (N ? rj(N) : "")));
    } catch (P) {
      throw fe.from(P, fe.ERR_BAD_OPTION_VALUE, n);
    }
  }
  if (I.isFormData(l)) {
    const E = I.getSafeProp(l, "getHeaders");
    ot.hasStandardBrowserEnv ||
    ot.hasStandardBrowserWebWorkerEnv ||
    I.isReactNative(l)
      ? h.setContentType(void 0)
      : I.isFunction(E) && nj(h, E.call(l), o("formDataHeaderPolicy"));
  }
  if (
    ot.hasStandardBrowserEnv &&
    (I.isFunction(c) && (c = c(a)), c === !0 || (c == null && Q1(a.url)))
  ) {
    const N = d && p && K1.read(p);
    N && h.set(d, N);
  }
  return a;
}
const sj = typeof XMLHttpRequest < "u",
  aj =
    sj &&
    function (n) {
      return new Promise(function (o, l) {
        const c = Om(n);
        let d = c.data;
        const p = vt.from(c.headers).normalize();
        let { responseType: h, onUploadProgress: y, onDownloadProgress: v } = c,
          x,
          w,
          E,
          N,
          P,
          L;
        function _() {
          (N && N(),
            P && P(),
            c.cancelToken && c.cancelToken.unsubscribe(x),
            c.signal && c.signal.removeEventListener("abort", x));
        }
        let b = new XMLHttpRequest();
        (b.open(c.method.toUpperCase(), c.url, !0), (b.timeout = c.timeout));
        function k(O) {
          if (!b) return;
          if (
            b.status === 0 &&
            (Tc(Lm(c.url)) || Tc(ot.origin)) !== "file" &&
            !(b.responseURL && b.responseURL.startsWith("file:"))
          ) {
            (l(new fe("Request aborted", fe.ECONNABORTED, n, b)),
              _(),
              (b = null));
            return;
          }
          try {
            O ? L && L(O) : P && P();
          } catch (Y) {
            setTimeout(() => {
              throw Y;
            });
          }
          if (!b) return;
          const A = vt.from(
              "getAllResponseHeaders" in b && b.getAllResponseHeaders(),
            ),
            U = {
              data:
                !h || h === "text" || h === "json"
                  ? b.responseText
                  : b.response,
              status: b.status,
              statusText: b.statusText,
              headers: A,
              config: n,
              request: b,
            };
          (Am(
            function (le) {
              (o(le), _());
            },
            function (le) {
              (l(le), _());
            },
            U,
          ),
            (b = null));
        }
        ("onloadend" in b
          ? (b.onloadend = k)
          : (b.onreadystatechange = function () {
              !b ||
                b.readyState !== 4 ||
                (b.status === 0 &&
                  !(b.responseURL && b.responseURL.startsWith("file:"))) ||
                setTimeout(k);
            }),
          (b.onabort = function () {
            b &&
              (l(new fe("Request aborted", fe.ECONNABORTED, n, b)),
              _(),
              (b = null));
          }),
          (b.onerror = function (A) {
            const z = A && A.message ? A.message : "Network Error",
              U = new fe(z, fe.ERR_NETWORK, n, b);
            ((U.event = A || null), l(U), _(), (b = null));
          }),
          (b.ontimeout = function () {
            let A = c.timeout
              ? "timeout of " + c.timeout + "ms exceeded"
              : "timeout exceeded";
            const z = c.transitional || Pu;
            (c.timeoutErrorMessage && (A = c.timeoutErrorMessage),
              l(
                new fe(
                  A,
                  z.clarifyTimeoutError ? fe.ETIMEDOUT : fe.ECONNABORTED,
                  n,
                  b,
                ),
              ),
              _(),
              (b = null));
          }),
          d === void 0 && p.setContentType(null),
          "setRequestHeader" in b &&
            I.forEach(wm(p), function (A, z) {
              b.setRequestHeader(z, A);
            }),
          I.isUndefined(c.withCredentials) ||
            (b.withCredentials = !!c.withCredentials),
          h && h !== "json" && (b.responseType = c.responseType),
          v && (([E, P, L] = fl(v, !0)), b.addEventListener("progress", E)),
          y &&
            b.upload &&
            (([w, N] = fl(y)),
            b.upload.addEventListener("progress", w),
            b.upload.addEventListener("loadend", N)),
          (c.cancelToken || c.signal) &&
            ((x = (O) => {
              b &&
                (l(!O || O.type ? new Ta(null, n, b) : O),
                b.abort(),
                _(),
                (b = null));
            }),
            c.cancelToken && c.cancelToken.subscribe(x),
            c.signal &&
              (c.signal.aborted
                ? x()
                : c.signal.addEventListener("abort", x))));
        const T = Tc(c.url);
        if (T && !ot.protocols.includes(T)) {
          (l(new fe("Unsupported protocol " + T + ":", fe.ERR_BAD_REQUEST, n)),
            _());
          return;
        }
        b.send(d || null);
      });
    },
  oj = (n, a) => {
    if (((n = n ? n.filter(Boolean) : []), !a && !n.length)) return;
    const o = new AbortController();
    let l = !1;
    const c = function (y) {
      if (!l) {
        ((l = !0), p());
        const v = y instanceof Error ? y : this.reason;
        o.abort(
          v instanceof fe ? v : new Ta(v instanceof Error ? v.message : v),
        );
      }
    };
    let d =
      a &&
      setTimeout(() => {
        ((d = null), c(new fe(`timeout of ${a}ms exceeded`, fe.ETIMEDOUT)));
      }, a);
    const p = () => {
      n &&
        (d && clearTimeout(d),
        (d = null),
        n.forEach((y) => {
          y.unsubscribe ? y.unsubscribe(c) : y.removeEventListener("abort", c);
        }),
        (n = null));
    };
    n.forEach((y) => {
      if (!l) {
        if (y.aborted) {
          c.call(y);
          return;
        }
        y.addEventListener("abort", c, { once: !0 });
      }
    });
    const { signal: h } = o;
    return ((h.unsubscribe = () => I.asap(p)), h);
  },
  lj = function* (n, a) {
    let o = n.byteLength;
    if (o < a) {
      yield n;
      return;
    }
    let l = 0,
      c;
    for (; l < o; ) ((c = l + a), yield n.slice(l, c), (l = c));
  },
  ij = async function* (n, a) {
    for await (const o of cj(n)) yield* lj(o, a);
  },
  cj = async function* (n) {
    if (n[Symbol.asyncIterator]) {
      yield* n;
      return;
    }
    const a = n.getReader();
    try {
      for (;;) {
        const { done: o, value: l } = await a.read();
        if (o) break;
        yield l;
      }
    } finally {
      await a.cancel();
    }
  },
  ih = (n, a, o, l) => {
    const c = ij(n, a);
    let d = 0,
      p,
      h = (y) => {
        p || ((p = !0), l && l(y));
      };
    return new ReadableStream(
      {
        async pull(y) {
          try {
            const { done: v, value: x } = await c.next();
            if (v) {
              (h(), y.close());
              return;
            }
            let w = x.byteLength;
            if (o) {
              let E = (d += w);
              o(E);
            }
            y.enqueue(new Uint8Array(x));
          } catch (v) {
            throw (h(v), v);
          }
        },
        cancel(y) {
          return (h(y), c.return());
        },
      },
      { highWaterMark: 2 },
    );
  },
  ch = (n) =>
    (n >= 48 && n <= 57) || (n >= 65 && n <= 70) || (n >= 97 && n <= 102),
  Im = (n, a, o) =>
    a + 2 < o && ch(n.charCodeAt(a + 1)) && ch(n.charCodeAt(a + 2)),
  uh = (n) => (n <= 57 ? n - 48 : (n & 223) - 55),
  uj = (n) =>
    (n >= 65 && n <= 90) ||
    (n >= 97 && n <= 122) ||
    (n >= 48 && n <= 57) ||
    n === 43 ||
    n === 47 ||
    n === 45 ||
    n === 95,
  dj = (n) => n === 9 || n === 10 || n === 12 || n === 13 || n === 32,
  fj = (n) => {
    const a = Math.floor(n / 4),
      o = n % 4;
    return a * 3 + (o === 2 ? 1 : o === 3 ? 2 : 0);
  },
  pj = (n) => {
    const a = n.length;
    let o = 0;
    return (
      a > 0 &&
        n.charCodeAt(a - 1) === 61 &&
        (o++, a > 1 && n.charCodeAt(a - 2) === 61 && o++),
      Math.floor(((a - o) * 3) / 4)
    );
  },
  hj = (n) => {
    const a = n.length;
    let o = 0,
      l = 0,
      c = !1;
    for (let d = 0; d < a; d++) {
      let p = n.charCodeAt(d);
      if (
        (p === 37 &&
          Im(n, d, a) &&
          ((p = uh(n.charCodeAt(d + 1)) * 16 + uh(n.charCodeAt(d + 2))),
          (d += 2)),
        !dj(p))
      ) {
        if (p === 61) {
          l++;
          continue;
        }
        if (!uj(p) || l > 0) {
          c = !0;
          continue;
        }
        o++;
      }
    }
    return c || l > 2 || (l > 0 && (o + l) % 4 !== 0) || o % 4 === 1
      ? pj(n)
      : fj(o);
  },
  mj = (n, a) => {
    if (!n || typeof n != "string" || !n.startsWith("data:")) return 0;
    const o = n.indexOf(",");
    if (o < 0) return 0;
    const l = n.slice(5, o),
      c = n.slice(o + 1);
    if (/;base64/i.test(l)) return a(c);
    let p = 0;
    for (let h = 0, y = c.length; h < y; h++) {
      const v = c.charCodeAt(h);
      if (v === 37 && Im(c, h, y)) ((p += 1), (h += 2));
      else if (v < 128) p += 1;
      else if (v < 2048) p += 2;
      else if (v >= 55296 && v <= 56319 && h + 1 < y) {
        const x = c.charCodeAt(h + 1);
        x >= 56320 && x <= 57343 ? ((p += 4), h++) : (p += 3);
      } else p += 3;
    }
    return p;
  };
function yj(n) {
  const a = typeof n == "string" ? n.indexOf("#") : -1;
  return mj(a === -1 ? n : n.slice(0, a), hj);
}
const Lu = "1.20.0",
  dh = 64 * 1024,
  gj = {
    cache: "default",
    redirect: "follow",
    referrer: "about:client",
    referrerPolicy: "",
    mode: "cors",
    integrity: "",
    keepalive: !1,
    priority: "auto",
    window: null,
  },
  { isFunction: Ho } = I,
  xj = (n) =>
    encodeURIComponent(n).replace(/%([0-9A-F]{2})/gi, (a, o) =>
      String.fromCharCode(parseInt(o, 16)),
    ),
  fh = (n) => {
    if (!I.isString(n)) return n;
    try {
      return decodeURIComponent(n);
    } catch {
      return n;
    }
  },
  ph = (n, ...a) => {
    try {
      return !!n(...a);
    } catch {
      return !1;
    }
  },
  vj = (n) => {
    const a = n.indexOf("://");
    let o = n;
    return (
      a !== -1 && (o = o.slice(a + 3)),
      o.includes("@") || o.includes(":")
    );
  },
  jj = (n) => {
    const a = I.global !== void 0 && I.global !== null ? I.global : globalThis,
      { ReadableStream: o, TextEncoder: l } = a;
    n = I.merge.call(
      { skipUndefined: !0 },
      { Request: a.Request, Response: a.Response },
      n,
    );
    const { fetch: c, Request: d, Response: p } = n,
      h = c ? Ho(c) : typeof fetch == "function",
      y = Ho(d),
      v = Ho(p);
    if (!h) return !1;
    const x = h && Ho(o),
      w =
        h &&
        (typeof l == "function"
          ? (
              (b) => (k) =>
                b.encode(k)
            )(new l())
          : async (b) => new Uint8Array(await new d(b).arrayBuffer())),
      E =
        y &&
        x &&
        ph(() => {
          let b = !1;
          const k = new d(ot.origin, {
              body: new o(),
              method: "POST",
              get duplex() {
                return ((b = !0), "half");
              },
            }),
            T = k.headers.has("Content-Type");
          return (k.body != null && k.body.cancel(), b && !T);
        }),
      N = v && x && ph(() => I.isReadableStream(new p("").body)),
      P = { stream: N && ((b) => b.body) };
    h &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((b) => {
        !P[b] &&
          (P[b] = (k, T) => {
            let O = k && k[b];
            if (O) return O.call(k);
            throw new fe(
              `Response type '${b}' is not supported`,
              fe.ERR_NOT_SUPPORT,
              T,
            );
          });
      });
    const L = async (b) => {
        if (b == null) return 0;
        if (I.isBlob(b)) return b.size;
        if (I.isSpecCompliantForm(b))
          return (
            await new d(ot.origin, { method: "POST", body: b }).arrayBuffer()
          ).byteLength;
        if (I.isArrayBufferView(b) || I.isArrayBuffer(b)) return b.byteLength;
        if ((I.isURLSearchParams(b) && (b = b + ""), I.isString(b)))
          return (await w(b)).byteLength;
      },
      _ = async (b, k) => {
        const T = I.toFiniteNumber(b.getContentLength());
        return T ?? L(k);
      };
    return async (b) => {
      let {
        url: k,
        method: T,
        data: O,
        signal: A,
        cancelToken: z,
        timeout: U,
        onDownloadProgress: Y,
        onUploadProgress: le,
        responseType: ae,
        headers: ce,
        withCredentials: Z = "same-origin",
        fetchOptions: ue,
        maxContentLength: V,
        maxBodyLength: G,
        maxRedirects: Q,
      } = Om(b);
      const ee = I.isNumber(V) && V > -1,
        X = I.isNumber(G) && G > -1,
        q = (se) => (I.hasOwnProp(b, se) ? b[se] : void 0);
      let W = c || fetch;
      ae = ae ? (ae + "").toLowerCase() : "text";
      let C = oj([A, z && z.toAbortSignal()], U),
        S = null;
      const j =
        C &&
        C.unsubscribe &&
        (() => {
          C.unsubscribe();
        });
      let $,
        F = null;
      const J = () =>
        new fe(
          "Request body larger than maxBodyLength limit",
          fe.ERR_BAD_REQUEST,
          b,
          S,
        );
      try {
        let se;
        const de = q("auth");
        if (de) {
          const Se = I.getSafeProp(de, "username") || "",
            qe = I.getSafeProp(de, "password") || "";
          se = { username: Se, password: qe };
        }
        if (vj(k)) {
          const Se = new URL(k, ot.origin);
          if (!se && (Se.username || Se.password)) {
            const qe = fh(Se.username),
              lt = fh(Se.password);
            se = { username: qe, password: lt };
          }
          (Se.username || Se.password) &&
            ((Se.username = ""), (Se.password = ""), (k = Se.href));
        }
        if (
          (se &&
            (ce.delete("authorization"),
            ce.set(
              "Authorization",
              "Basic " +
                btoa(xj((se.username || "") + ":" + (se.password || ""))),
            )),
          ee && typeof k == "string" && k.startsWith("data:") && yj(k) > V)
        )
          throw new fe(
            "maxContentLength size of " + V + " exceeded",
            fe.ERR_BAD_RESPONSE,
            b,
            S,
          );
        if (X && T !== "get" && T !== "head") {
          const Se = await L(O);
          if (typeof Se == "number" && isFinite(Se) && (($ = Se), Se > G))
            throw J();
        }
        const Ce = X && (I.isReadableStream(O) || I.isStream(O)),
          Ee = (Se, qe, lt) =>
            ih(
              Se,
              dh,
              (Ze) => {
                if (X && Ze > G) throw (F = J());
                qe && qe(Ze);
              },
              lt,
            );
        if (E && T !== "get" && T !== "head" && (le || Ce)) {
          if ((($ = $ ?? (await _(ce, O))), $ !== 0 || Ce)) {
            let Se = new d(k, { method: "POST", body: O, duplex: "half" }),
              qe;
            if (
              (I.isFormData(O) &&
                (qe = Se.headers.get("content-type")) &&
                ce.setContentType(qe),
              Se.body)
            ) {
              const [lt, Ze] = (le && sh($, fl(ah(le)))) || [];
              O = Ee(Se.body, lt, Ze);
            }
          }
        } else if (Ce && !y && x && T !== "get" && T !== "head") O = Ee(O);
        else if (Ce && y && !E && T !== "get" && T !== "head")
          throw new fe(
            "Stream request bodies are not supported by the current fetch implementation",
            fe.ERR_NOT_SUPPORT,
            b,
            S,
          );
        I.isString(Z) || (Z = Z ? "include" : "omit");
        const Ke = y && "credentials" in d.prototype;
        if (I.isFormData(O)) {
          const Se = ce.getContentType();
          Se &&
            /^multipart\/form-data/i.test(Se) &&
            !/boundary=/i.test(Se) &&
            ce.delete("content-type");
        }
        ce.set("User-Agent", "axios/" + Lu, !1);
        const Re = ue == null ? ue : Object.assign(Object.create(null), ue);
        Re &&
          (delete Re.body,
          delete Re.headers,
          delete Re.method,
          delete Re.signal,
          delete Re.duplex,
          delete Re.credentials);
        const te = Object.assign(Object.create(null), Re, {
          signal: C,
          method: T.toUpperCase(),
          headers: wm(ce.normalize()),
          body: O,
          duplex: "half",
          credentials: Ke ? Z : void 0,
        });
        (y &&
          (I.forEach(gj, (Se, qe) => {
            te[qe] === void 0 && (te[qe] = Se);
          }),
          te.signal === void 0 && (te.signal = null),
          te.body === void 0 && (te.body = null)),
          Q === 0 && ((te.redirect = "manual"), Re && (Re.redirect = "manual")),
          (S = y && new d(k, te)));
        let Ae = await (y ? W(S, Re) : W(k, te));
        const ft = vt.from(Ae.headers);
        if (ee) {
          const Se = I.toFiniteNumber(ft.getContentLength());
          if (Se != null && Se > V)
            throw new fe(
              "maxContentLength size of " + V + " exceeded",
              fe.ERR_BAD_RESPONSE,
              b,
              S,
            );
        }
        const kn = N && (ae === "stream" || ae === "response");
        if (N && Ae.body && (Y || ee || (kn && j))) {
          const Se = {};
          ["status", "statusText", "headers"].forEach((rn) => {
            Se[rn] = Ae[rn];
          });
          const qe = I.toFiniteNumber(ft.getContentLength()),
            [lt, Ze] = (Y && sh(qe, fl(ah(Y), !0))) || [];
          let nn = 0;
          const Or = (rn) => {
            if (ee && ((nn = rn), nn > V))
              throw new fe(
                "maxContentLength size of " + V + " exceeded",
                fe.ERR_BAD_RESPONSE,
                b,
                S,
              );
            lt && lt(rn);
          };
          Ae = new p(
            ih(Ae.body, dh, Or, () => {
              (Ze && Ze(), j && j());
            }),
            Se,
          );
        }
        ae = ae || "text";
        let pt = await P[I.findKey(P, ae) || "text"](Ae, b);
        if (ee && !N && !kn) {
          let Se;
          if (
            (pt != null &&
              (typeof pt.byteLength == "number"
                ? (Se = pt.byteLength)
                : typeof pt.size == "number"
                  ? (Se = pt.size)
                  : typeof pt == "string" &&
                    (Se =
                      typeof l == "function"
                        ? new l().encode(pt).byteLength
                        : pt.length)),
            typeof Se == "number" && Se > V)
          )
            throw new fe(
              "maxContentLength size of " + V + " exceeded",
              fe.ERR_BAD_RESPONSE,
              b,
              S,
            );
        }
        return (
          !kn && j && j(),
          await new Promise((Se, qe) => {
            Am(Se, qe, {
              data: pt,
              headers: vt.from(Ae.headers),
              status: Ae.status,
              statusText: Ae.statusText,
              config: b,
              request: S,
            });
          })
        );
      } catch (se) {
        if ((j && j(), C && C.aborted && C.reason instanceof fe)) {
          const de = C.reason;
          throw (
            (de.config = b),
            S && (de.request = S),
            se !== de &&
              Object.defineProperty(de, "cause", {
                __proto__: null,
                value: se,
                writable: !0,
                enumerable: !1,
                configurable: !0,
              }),
            de
          );
        }
        if (F) throw (S && !F.request && (F.request = S), F);
        if (se instanceof fe) throw (S && !se.request && (se.request = S), se);
        if (
          se &&
          se.name === "TypeError" &&
          /Load failed|fetch/i.test(se.message)
        ) {
          const de = new fe(
            "Network Error",
            fe.ERR_NETWORK,
            b,
            S,
            se && se.response,
          );
          throw (
            Object.defineProperty(de, "cause", {
              __proto__: null,
              value: se.cause || se,
              writable: !0,
              enumerable: !1,
              configurable: !0,
            }),
            de
          );
        }
        throw fe.from(se, se && se.code, b, S, se && se.response);
      }
    };
  },
  wj = new Map(),
  Mm = (n) => {
    let a = (n && n.env) || {};
    const { fetch: o, Request: l, Response: c } = a,
      d = [l, c, o];
    let p = d.length,
      h = p,
      y,
      v,
      x = wj;
    for (; h--; )
      ((y = d[h]),
        (v = x.get(y)),
        v === void 0 && x.set(y, (v = h ? new Map() : jj(a))),
        (x = v));
    return v;
  };
Mm();
const Du = { http: R1, xhr: aj, fetch: { get: Mm } };
I.forEach(Du, (n, a) => {
  if (n) {
    try {
      Object.defineProperty(n, "name", { __proto__: null, value: a });
    } catch {}
    Object.defineProperty(n, "adapterName", { __proto__: null, value: a });
  }
});
const hh = (n) => `- ${n}`,
  Sj = (n) => I.isFunction(n) || n === null || n === !1;
function bj(n, a) {
  n = I.isArray(n) ? n : [n];
  const { length: o } = n;
  let l, c;
  const d = {};
  for (let p = 0; p < o; p++) {
    l = n[p];
    let h;
    if (
      ((c = l),
      !Sj(l) && ((c = Du[(h = String(l)).toLowerCase()]), c === void 0))
    )
      throw new fe(`Unknown adapter '${h}'`);
    if (c && (I.isFunction(c) || (c = c.get(a)))) break;
    d[h || "#" + p] = c;
  }
  if (!c) {
    const p = Object.entries(d).map(
      ([y, v]) =>
        `adapter ${y} ` +
        (v === !1
          ? "is not supported by the environment"
          : "is not available in the build"),
    );
    let h = o
      ? p.length > 1
        ? `since :
` +
          p.map(hh).join(`
`)
        : " " + hh(p[0])
      : "as no adapter specified";
    throw new fe(
      "There is no suitable adapter to dispatch the request " + h,
      fe.ERR_NOT_SUPPORT,
    );
  }
  return c;
}
const Fm = { getAdapter: bj, adapters: Du };
function Pc(n) {
  if (
    (n.cancelToken && n.cancelToken.throwIfRequested(),
    n.signal && n.signal.aborted)
  )
    throw new Ta(null, n);
}
function Ac(n) {
  const a = I.toSafeFlatObject(n);
  return (
    Pc(a),
    (a.headers = vt.from(I.getSafeProp(a, "headers"))),
    (a.data = _c.call(a, a.transformRequest)),
    ["post", "put", "patch"].indexOf(a.method) !== -1 &&
      a.headers.setContentType("application/x-www-form-urlencoded", !1),
    Fm.getAdapter(
      a.adapter || _a.adapter,
      a,
    )(a).then(
      function (c) {
        (Pc(a), (a.response = c));
        try {
          c.data = _c.call(a, a.transformResponse, c);
        } finally {
          delete a.response;
        }
        return ((c.headers = vt.from(c.headers)), c);
      },
      function (c) {
        if (!Pm(c) && (Pc(a), c && c.response)) {
          a.response = c.response;
          try {
            c.response.data = _c.call(a, a.transformResponse, c.response);
          } finally {
            delete a.response;
          }
          c.response.headers = vt.from(c.response.headers);
        }
        return Promise.reject(c);
      },
    )
  );
}
const Sl = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (n, a) => {
    Sl[n] = function (l) {
      return typeof l === n || "a" + (a < 1 ? "n " : " ") + n;
    };
  },
);
const mh = {};
Sl.transitional = function (a, o, l) {
  function c(d, p) {
    return (
      "[Axios v" +
      Lu +
      "] Transitional option '" +
      d +
      "'" +
      p +
      (l ? ". " + l : "")
    );
  }
  return (d, p, h) => {
    if (a === !1)
      throw new fe(
        c(p, " has been removed" + (o ? " in " + o : "")),
        fe.ERR_DEPRECATED,
      );
    return (
      o &&
        !mh[p] &&
        ((mh[p] = !0),
        console.warn(
          c(
            p,
            " has been deprecated since v" +
              o +
              " and will be removed in the near future",
          ),
        )),
      a ? a(d, p, h) : !0
    );
  };
};
Sl.spelling = function (a) {
  return (o, l) => (console.warn(`${l} is likely a misspelling of ${a}`), !0);
};
function kj(n, a, o) {
  if (typeof n != "object" || n === null)
    throw new fe("options must be an object", fe.ERR_BAD_OPTION_VALUE);
  const l = Object.keys(n);
  let c = l.length;
  for (; c-- > 0; ) {
    const d = l[c],
      p = Object.prototype.hasOwnProperty.call(a, d) ? a[d] : void 0;
    if (p) {
      const h = n[d],
        y = h === void 0 || p(h, d, n);
      if (y !== !0)
        throw new fe("option " + d + " must be " + y, fe.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (o !== !0) throw new fe("Unknown option " + d, fe.ERR_BAD_OPTION);
  }
}
const al = { assertOptions: kj, validators: Sl },
  xt = al.validators;
let Er = class {
  constructor(a) {
    ((this.defaults = a || {}),
      (this.interceptors = { request: new nh(), response: new nh() }));
  }
  async request(a, o) {
    try {
      return await this._request(a, o);
    } catch (l) {
      if (l instanceof Error)
        try {
          let c = {};
          Error.captureStackTrace
            ? Error.captureStackTrace(c)
            : (c = new Error());
          const d = c.stack;
          let p = "";
          if (typeof d == "string") {
            const h = d.indexOf(`
`);
            p = h === -1 ? "" : d.slice(h + 1);
          }
          if (!l.stack) l.stack = p;
          else if (p) {
            const h = p.indexOf(`
`),
              y =
                h === -1
                  ? -1
                  : p.indexOf(
                      `
`,
                      h + 1,
                    ),
              v = y === -1 ? "" : p.slice(y + 1);
            String(l.stack).endsWith(v) ||
              (l.stack +=
                `
` + p);
          }
        } catch {}
      throw l;
    }
  }
  _request(a, o) {
    (typeof a == "string" ? ((o = o || {}), (o.url = a)) : (o = a || {}),
      (o = Lr(this.defaults, o)));
    const { transitional: l, paramsSerializer: c, headers: d } = o;
    (l !== void 0 &&
      al.assertOptions(
        l,
        {
          silentJSONParsing: xt.transitional(xt.boolean),
          forcedJSONParsing: xt.transitional(xt.boolean),
          clarifyTimeoutError: xt.transitional(xt.boolean),
          legacyInterceptorReqResOrdering: xt.transitional(xt.boolean),
          advertiseZstdAcceptEncoding: xt.transitional(xt.boolean),
          validateStatusUndefinedResolves: xt.transitional(xt.boolean),
        },
        !1,
      ),
      c != null &&
        (I.isFunction(c)
          ? (o.paramsSerializer = { serialize: c })
          : al.assertOptions(
              c,
              { encode: xt.function, serialize: xt.function },
              !0,
            )),
      o.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (o.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (o.allowAbsoluteUrls = !0)),
      al.assertOptions(
        o,
        {
          baseUrl: xt.spelling("baseURL"),
          withXsrfToken: xt.spelling("withXSRFToken"),
        },
        !0,
      ),
      (o.method = (
        I.getSafeProp(o, "method") ||
        I.getSafeProp(this.defaults, "method") ||
        "get"
      ).toLowerCase()));
    let p = d && I.merge(d.common, d[o.method]);
    (d &&
      I.forEach(Tm.concat("common"), (P) => {
        delete d[P];
      }),
      (o.headers = vt.concat(p, d)));
    const h = [];
    let y = !0;
    this.interceptors.request.forEach(function (L) {
      if (typeof L.runWhen == "function" && L.runWhen(o) === !1) return;
      y = y && L.synchronous;
      const _ = o.transitional || Pu;
      _ && _.legacyInterceptorReqResOrdering
        ? h.unshift(L.fulfilled, L.rejected)
        : h.push(L.fulfilled, L.rejected);
    });
    const v = [];
    this.interceptors.response.forEach(function (L) {
      v.push(L.fulfilled, L.rejected);
    });
    let x,
      w = 0,
      E;
    if (!y) {
      const P = [Ac.bind(this), void 0];
      for (
        P.unshift(...h), P.push(...v), E = P.length, x = Promise.resolve(o);
        w < E;
      )
        x = x.then(P[w++], P[w++]);
      return x;
    }
    E = h.length;
    let N = o;
    for (; w < E; ) {
      const P = h[w++],
        L = h[w++];
      try {
        N = P ? P(N) : N;
      } catch (_) {
        if (!L) {
          x = Promise.reject(_);
          break;
        }
        try {
          const b = L.call(this, _);
          I.isThenable(b) &&
            (x = Promise.resolve(b).then(() => Ac.call(this, N)));
        } catch (b) {
          x = Promise.reject(b);
        }
        break;
      }
    }
    if (!x)
      try {
        x = Ac.call(this, N);
      } catch (P) {
        x = Promise.reject(P);
      }
    for (w = 0, E = v.length; w < E; ) x = x.then(v[w++], v[w++]);
    return x;
  }
  getUri(a) {
    a = Lr(this.defaults, a);
    const o = Dm(a.baseURL, a.url, a.allowAbsoluteUrls, a);
    return Em(o, a.params, a.paramsSerializer);
  }
};
I.forEach(["delete", "get", "head", "options"], function (a) {
  Er.prototype[a] = function (o, l) {
    return this.request(
      Lr(l || {}, {
        method: a,
        url: o,
        data: l && I.hasOwnProp(l, "data") ? l.data : void 0,
      }),
    );
  };
});
I.forEach(["post", "put", "patch", "query"], function (a) {
  function o(l) {
    return function (d, p, h) {
      return this.request(
        Lr(h || {}, {
          method: a,
          headers: l ? { "Content-Type": "multipart/form-data" } : {},
          url: d,
          data: p,
        }),
      );
    };
  }
  ((Er.prototype[a] = o()),
    a !== "query" && (Er.prototype[a + "Form"] = o(!0)));
});
let Cj = class zm {
  constructor(a) {
    if (typeof a != "function")
      throw new TypeError("executor must be a function.");
    let o;
    this.promise = new Promise(function (d) {
      o = d;
    });
    const l = this;
    (this.promise.then((c) => {
      if (!l._listeners) return;
      let d = l._listeners.length;
      for (; d-- > 0; ) l._listeners[d](c);
      l._listeners = null;
    }),
      (this.promise.then = (c) => {
        let d;
        const p = new Promise((h) => {
          (l.subscribe(h), (d = h));
        }).then(c);
        return (
          (p.cancel = function () {
            l.unsubscribe(d);
          }),
          p
        );
      }),
      a(function (d, p, h) {
        l.reason || ((l.reason = new Ta(d, p, h)), o(l.reason));
      }));
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(a) {
    if (this.reason) {
      a(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(a) : (this._listeners = [a]);
  }
  unsubscribe(a) {
    if (!this._listeners) return;
    const o = this._listeners.indexOf(a);
    o !== -1 && this._listeners.splice(o, 1);
  }
  toAbortSignal() {
    const a = new AbortController(),
      o = (l) => {
        a.abort(l);
      };
    return (
      this.subscribe(o),
      (a.signal.unsubscribe = () => this.unsubscribe(o)),
      a.signal
    );
  }
  static source() {
    let a;
    return {
      token: new zm(function (c) {
        a = c;
      }),
      cancel: a,
    };
  }
};
function Ej(n) {
  return function (o) {
    return n.apply(null, o);
  };
}
function Nj(n) {
  return I.isObject(n) && n.isAxiosError === !0;
}
const ol = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  ContentTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  UnprocessableContent: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerReturnsAnUnknownError: 520,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(ol).forEach(([n, a]) => {
  ol[a] === void 0 && (ol[a] = n);
});
function Um(n) {
  const a = new Er(n),
    o = um(Er.prototype.request, a);
  return (
    I.extend(o, Er.prototype, a, { allOwnKeys: !0 }),
    I.extend(o, a, null, { allOwnKeys: !0 }),
    (o.create = function (c) {
      return Um(Lr(n, c));
    }),
    o
  );
}
const Xe = Um(_a);
Xe.Axios = Er;
Xe.CanceledError = Ta;
Xe.CancelToken = Cj;
Xe.isCancel = Pm;
Xe.VERSION = Lu;
Xe.toFormData = wl;
Xe.AxiosError = fe;
Xe.Cancel = Xe.CanceledError;
Xe.all = function (a) {
  return Promise.all(a);
};
Xe.spread = Ej;
Xe.isAxiosError = Nj;
Xe.mergeConfig = Lr;
Xe.AxiosHeaders = vt;
Xe.formToJSON = (n) => _m(I.isHTMLForm(n) ? new FormData(n) : n);
Xe.getAdapter = Fm.getAdapter;
Xe.HttpStatusCode = ol;
Xe.default = Xe;
const {
    Axios: xb,
    AxiosError: vb,
    CanceledError: jb,
    isCancel: wb,
    CancelToken: Sb,
    VERSION: bb,
    all: kb,
    Cancel: Cb,
    isAxiosError: Eb,
    spread: Nb,
    toFormData: Rb,
    AxiosHeaders: _b,
    HttpStatusCode: Tb,
    formToJSON: Pb,
    getAdapter: Ab,
    mergeConfig: Lb,
    create: Db,
  } = Xe,
  $m = "http://192.168.1.5:5000/api/v1".trim();
if (!$m)
  throw new Error(
    "VITE_API_URL is required. Copy .env.example to .env and configure the backend API URL.",
  );
const Rj = $m.replace(/\/$/, ""),
  pe = Xe.create({
    baseURL: Rj,
    withCredentials: !0,
    headers: { "Content-Type": "application/json" },
  }),
  is = new Map(),
  pl = (n) =>
    Array.isArray(n)
      ? n.map(pl)
      : n && typeof n == "object"
        ? Object.fromEntries(
            Object.keys(n)
              .sort()
              .map((a) => [a, pl(n[a])]),
          )
        : n,
  _j = (n) => {
    let a = 2166136261;
    for (let o = 0; o < n.length; o += 1)
      ((a ^= n.charCodeAt(o)), (a = Math.imul(a, 16777619)));
    return (a >>> 0).toString(36);
  },
  Tj = () => {
    var n, a;
    return (
      ((a = (n = globalThis.crypto) == null ? void 0 : n.randomUUID) == null
        ? void 0
        : a.call(n)) ||
      `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`
    );
  },
  Pj = (n, a) =>
    ["post", "put", "patch", "delete"].includes(String(n || "").toLowerCase())
      ? [
          /^\/canteens(?:\/|$)/,
          /^\/contracts(?:\/|$)/,
          /^\/purchases(?:\/|$)/,
          /^\/ingredients\/(receive|adjust|wastage)(?:\/|$)/,
          /^\/consumption(?:\/|$)/,
          /^\/daily-sales(?:\/|$)/,
          /^\/expenses(?:\/|$)/,
          /^\/(?:managers|staff|suppliers)(?:\/|$)/,
          /^\/auth\/(forgot-password|reset-password|change-password)(?:\/|$)/,
          /^\/gas(?:\/|$)/,
        ].some((o) => o.test(String(a || "")))
      : !1;
let va = null,
  ja = null,
  Vo = null,
  bl = !1,
  ll = null;
const Bm = (n) => {
    ((ja = n || null), ja && (bl = !1));
  },
  qm = () => {
    ((ja = null), (bl = !0));
  },
  yh = () => {
    bl = !1;
  },
  gh = (n) => {
    ll = n;
  },
  Lc = new Map(),
  Aj = pe.get.bind(pe);
pe.get = (n, a = {}) => {
  const o = a != null && a.params ? JSON.stringify(pl(a.params)) : "",
    l = `${va || ""}|${String(n)}|${o}`,
    c = Lc.get(l);
  if (c) return c;
  const d = Aj(n, a).finally(() => Lc.delete(l));
  return (Lc.set(l, d), d);
};
const Lj = (n) => {
  var a, o, l, c, d, p, h;
  return {
    method: String(
      ((a = n == null ? void 0 : n.config) == null ? void 0 : a.method) ||
        "GET",
    ).toUpperCase(),
    url: String(
      ((o = n == null ? void 0 : n.config) == null ? void 0 : o.url) || "",
    ),
    status:
      ((l = n == null ? void 0 : n.response) == null ? void 0 : l.status) ||
      null,
    code: (n == null ? void 0 : n.code) || null,
    requestId:
      ((d = (c = n == null ? void 0 : n.response) == null ? void 0 : c.data) ==
      null
        ? void 0
        : d.requestId) || null,
    message:
      ((h = (p = n == null ? void 0 : n.response) == null ? void 0 : p.data) ==
      null
        ? void 0
        : h.message) ||
      (n == null ? void 0 : n.message) ||
      "Request failed",
  };
};
async function Hm() {
  if (bl) {
    const n = new Error("Session is not available");
    throw ((n.code = "SESSION_EXPIRED"), n);
  }
  return (
    Vo ||
      (Vo = pe
        .post("/auth/refresh", void 0, { _skipAuthHeader: !0 })
        .then((n) => {
          var o, l;
          const a =
            (l = (o = n.data) == null ? void 0 : o.data) == null
              ? void 0
              : l.accessToken;
          if (!a)
            throw new Error("Refresh response did not include an access token");
          return (Bm(a), a);
        })
        .catch((n) => {
          throw (qm(), ll == null || ll(), n);
        })
        .finally(() => {
          Vo = null;
        })),
    Vo
  );
}
pe.interceptors.request.use((n) => {
  var a, o;
  if (Pj(n.method, n.url)) {
    if ((a = n.url) != null && a.startsWith("/staff")) {
      const l = console;
      (l.info("Preparing idempotent staff request"),
        ((o = globalThis.crypto) != null && o.randomUUID) ||
          l.error("Secure UUID unavailable for request key"));
    }
    if (((n.headers = n.headers || {}), !n.headers["Idempotency-Key"])) {
      const l = _j(
          JSON.stringify(
            pl({ method: n.method, url: n.url, data: n.data, canteen: va }),
          ),
        ),
        c = is.get(l),
        d = (c == null ? void 0 : c.key) || Tj();
      if (
        (is.set(l, { key: d }),
        (n._mutationSignature = l),
        (n.headers["Idempotency-Key"] = d),
        is.size > 250)
      ) {
        const p = is.keys().next().value;
        p && p !== l && is.delete(p);
      }
    }
  }
  return (
    ja &&
      !n._skipAuthHeader &&
      ((n.headers = n.headers || {}),
      (n.headers.Authorization = `Bearer ${ja}`)),
    n
  );
});
pe.interceptors.response.use(
  (n) => {
    var o;
    const a = (o = n.config) == null ? void 0 : o._mutationSignature;
    return (a && is.delete(a), n);
  },
  async (n) => {
    var p;
    const a = n.config,
      o = (p = n.response) == null ? void 0 : p.status,
      l = String((a == null ? void 0 : a.url) || ""),
      c = l.includes("/auth/"),
      d = !!(a != null && a._skipAuthRefresh);
    if (
      ((o === 401 && l.includes("/auth/refresh")) ||
        console.error("[API ERROR]", Lj(n)),
      o !== 401 || !a || a._authRefreshAttempted || c || d)
    )
      return Promise.reject(n);
    a._authRefreshAttempted = !0;
    try {
      const h = await Hm();
      return (
        (a.headers = a.headers || {}),
        (a.headers.Authorization = `Bearer ${h}`),
        pe(a)
      );
    } catch (h) {
      return Promise.reject(h);
    }
  },
);
const Wo = (n) => {
  va = n || null;
};
pe.interceptors.request.use(
  (n) => (
    va &&
      !String(n.url || "").startsWith("/canteens") &&
      !String(n.url || "").startsWith("/auth") &&
      ((n.headers = n.headers || {}), (n.headers["X-Canteen-ID"] = va)),
    n
  ),
);
const cs = {
    login: (n) => pe.post("/auth/login", n),
    refresh: () => pe.post("/auth/refresh", void 0, { _skipAuthHeader: !0 }),
    logout: () => pe.post("/auth/logout"),
    me: () => pe.get("/auth/me"),
    changePassword: (n) => pe.post("/auth/change-password", n),
    forgotPassword: (n) => pe.post("/auth/forgot-password", n),
    resetPassword: (n) => pe.post("/auth/reset-password", n),
  },
  sr = {
    list: () => pe.get("/canteens"),
    get: (n) => pe.get(`/canteens/${n}`),
    eligibleUsers: () => pe.get("/canteens/eligible-users"),
    lookupPincode: (n) => pe.get(`/canteens/pincode/${n}`),
    create: (n) => pe.post("/canteens", n),
    update: (n, a) => pe.put(`/canteens/${n}`, a),
    assignUser: (n, a) => pe.post(`/canteens/${n}/users`, { userId: a }),
    unassignUser: (n, a) => pe.delete(`/canteens/${n}/users/${a}`),
  },
  Dc = {
    list: (n) => pe.get("/contracts", { params: n }),
    get: (n) => pe.get(`/contracts/${n}`),
    create: (n) => pe.post("/contracts", n),
    update: (n, a) => pe.put(`/contracts/${n}`, a),
  },
  Oc = {
    list: (n) => pe.get("/daily-sales", { params: n }),
    get: (n) => pe.get(`/daily-sales/${n}`),
    create: (n) => pe.post("/daily-sales", n),
    update: (n, a) => pe.put(`/daily-sales/${n}`, a),
  },
  Vm = m.createContext(null);
function Dj({ children: n }) {
  const [a, o] = m.useState(null),
    [l, c] = m.useState(!1),
    d = m.useRef(!1),
    p = m.useCallback(() => {
      (g0(), qm(), o(null));
    }, []),
    h = m.useCallback(async () => {
      var E, N;
      try {
        (yh(), await Hm());
        const P = await cs.me();
        o(
          ((N = (E = P.data) == null ? void 0 : E.data) == null
            ? void 0
            : N.user) || null,
        );
      } catch {
        p();
      } finally {
        c(!0);
      }
    }, [p]);
  m.useEffect(
    () => (gh(p), d.current || ((d.current = !0), h()), () => gh(null)),
    [p, h],
  );
  const y = m.useCallback(async (E, N) => {
      var _;
      yh();
      const L =
        (_ = (await cs.login({ email: E, password: N })).data) == null
          ? void 0
          : _.data;
      if (!(L != null && L.accessToken) || !(L != null && L.user))
        throw new Error("Invalid login response from server");
      return (Bm(L.accessToken), o(L.user), L.user);
    }, []),
    v = m.useCallback(
      async (E, N) => {
        (await cs.changePassword({ currentPassword: E, newPassword: N }), p());
      },
      [p],
    ),
    x = m.useCallback(async () => {
      try {
        await cs.logout();
      } finally {
        p();
      }
    }, [p]),
    w = m.useMemo(
      () => ({
        user: a,
        ready: l,
        isAuthenticated: !!a,
        login: y,
        logout: x,
        changePassword: v,
      }),
      [a, l, y, x, v],
    );
  return r.jsx(Vm.Provider, { value: w, children: n });
}
function jt() {
  const n = m.useContext(Vm);
  if (!n) throw new Error("useAuth must be used inside AuthProvider");
  return n;
}
const Wm = m.createContext(null);
function Oj({ children: n }) {
  const { user: a, isAuthenticated: o, ready: l } = jt(),
    [c, d] = m.useState([]),
    [p, h] = m.useState(""),
    [y, v] = m.useState(!1),
    x = m.useCallback(async () => {
      var P, L, _;
      if (!l) {
        v(!1);
        return;
      }
      if (!o) {
        (d([]),
          h(""),
          Wo(null),
          localStorage.removeItem("activeCanteenId"),
          v(!0));
        return;
      }
      v(!1);
      try {
        const k = (
          ((L = (P = (await sr.list()).data) == null ? void 0 : P.data) == null
            ? void 0
            : L.canteens) || []
        ).filter((A) => A.status === "ACTIVE");
        d(k);
        const T = localStorage.getItem("activeCanteenId"),
          O = k.some((A) => A.id === T)
            ? T
            : ((_ = k[0]) == null ? void 0 : _.id) || "";
        (h(O),
          Wo(O),
          O
            ? localStorage.setItem("activeCanteenId", O)
            : localStorage.removeItem("activeCanteenId"));
      } catch {
        (d([]), h(""), Wo(null), localStorage.removeItem("activeCanteenId"));
      } finally {
        v(!0);
      }
    }, [l, o, a == null ? void 0 : a.id]);
  m.useEffect(() => {
    x();
  }, [x]);
  const w = m.useCallback(
      (P) => {
        c.some((L) => L.id === P) &&
          (h(P), Wo(P), localStorage.setItem("activeCanteenId", P));
      },
      [c],
    ),
    E = c.find((P) => P.id === p) || null,
    N = m.useMemo(
      () => ({
        canteens: c,
        activeCanteen: E,
        activeCanteenId: p,
        ready: y,
        selectCanteen: w,
        reloadCanteens: x,
      }),
      [c, E, p, y, w, x],
    );
  return r.jsx(Wm.Provider, { value: N, children: n });
}
const Ou = () => {
  const n = m.useContext(Wm);
  if (!n) throw new Error("useCanteen must be inside CanteenProvider");
  return n;
};
function Qm(n) {
  var a,
    o,
    l = "";
  if (typeof n == "string" || typeof n == "number") l += n;
  else if (typeof n == "object")
    if (Array.isArray(n)) {
      var c = n.length;
      for (a = 0; a < c; a++)
        n[a] && (o = Qm(n[a])) && (l && (l += " "), (l += o));
    } else for (o in n) n[o] && (l && (l += " "), (l += o));
  return l;
}
function Nr() {
  for (var n, a, o = 0, l = "", c = arguments.length; o < c; o++)
    (n = arguments[o]) && (a = Qm(n)) && (l && (l += " "), (l += a));
  return l;
}
var Pa = (n) => typeof n == "number" && !isNaN(n),
  Dr = (n) => typeof n == "string",
  In = (n) => typeof n == "function",
  Ij = (n) => Dr(n) || Pa(n),
  lu = (n) => (Dr(n) || In(n) ? n : null),
  Mj = (n, a) => (n === !1 || (Pa(n) && n > 0) ? n : a),
  iu = (n) => m.isValidElement(n) || Dr(n) || In(n) || Pa(n);
function Fj(n, a, o = 300) {
  let { scrollHeight: l, style: c } = n;
  requestAnimationFrame(() => {
    ((c.minHeight = "initial"),
      (c.height = l + "px"),
      (c.transition = `all ${o}ms`),
      requestAnimationFrame(() => {
        ((c.height = "0"),
          (c.padding = "0"),
          (c.margin = "0"),
          setTimeout(a, o));
      }));
  });
}
function zj({
  enter: n,
  exit: a,
  appendPosition: o = !1,
  collapse: l = !0,
  collapseDuration: c = 300,
}) {
  return function ({
    children: d,
    position: p,
    preventExitTransition: h,
    done: y,
    nodeRef: v,
    isIn: x,
    playToast: w,
  }) {
    let E = o ? `${n}--${p}` : n,
      N = o ? `${a}--${p}` : a,
      P = m.useRef(0);
    return (
      m.useLayoutEffect(() => {
        let L = v.current,
          _ = E.split(" "),
          b = (k) => {
            k.target === v.current &&
              (w(),
              L.removeEventListener("animationend", b),
              L.removeEventListener("animationcancel", b),
              P.current === 0 &&
                k.type !== "animationcancel" &&
                L.classList.remove(..._));
          };
        (L.classList.add(..._),
          L.addEventListener("animationend", b),
          L.addEventListener("animationcancel", b));
      }, []),
      m.useEffect(() => {
        let L = v.current,
          _ = () => {
            (L.removeEventListener("animationend", _), l ? Fj(L, y, c) : y());
          };
        x ||
          (h
            ? _()
            : ((P.current = 1),
              (L.className += ` ${N}`),
              L.addEventListener("animationend", _)));
      }, [x]),
      Me.createElement(Me.Fragment, null, d)
    );
  };
}
function xh(n, a) {
  return {
    content: Km(n.content, n.props),
    containerId: n.props.containerId,
    id: n.props.toastId,
    theme: n.props.theme,
    type: n.props.type,
    data: n.props.data || {},
    isLoading: n.props.isLoading,
    icon: n.props.icon,
    reason: n.removalReason,
    status: a,
  };
}
function Km(n, a, o = !1) {
  return m.isValidElement(n) && !Dr(n.type)
    ? m.cloneElement(n, {
        closeToast: a.closeToast,
        toastProps: a,
        data: a.data,
        isPaused: o,
      })
    : In(n)
      ? n({
          closeToast: a.closeToast,
          toastProps: a,
          data: a.data,
          isPaused: o,
        })
      : n;
}
function Uj({ closeToast: n, theme: a, ariaLabel: o = "close" }) {
  return Me.createElement(
    "button",
    {
      className: `Toastify__close-button Toastify__close-button--${a}`,
      type: "button",
      onClick: (l) => {
        (l.stopPropagation(), n(!0));
      },
      "aria-label": o,
    },
    Me.createElement(
      "svg",
      { "aria-hidden": "true", viewBox: "0 0 14 16" },
      Me.createElement("path", {
        fillRule: "evenodd",
        d: "M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z",
      }),
    ),
  );
}
function $j({
  delay: n,
  isRunning: a,
  closeToast: o,
  type: l = "default",
  hide: c,
  className: d,
  controlledProgress: p,
  progress: h,
  rtl: y,
  isIn: v,
  theme: x,
}) {
  let w = c || (p && h === 0),
    E = {
      animationDuration: `${n}ms`,
      animationPlayState: a ? "running" : "paused",
    };
  p && (E.transform = `scaleX(${h})`);
  let N = Nr(
      "Toastify__progress-bar",
      p
        ? "Toastify__progress-bar--controlled"
        : "Toastify__progress-bar--animated",
      `Toastify__progress-bar-theme--${x}`,
      `Toastify__progress-bar--${l}`,
      { "Toastify__progress-bar--rtl": y },
    ),
    P = In(d) ? d({ rtl: y, type: l, defaultClassName: N }) : Nr(N, d),
    L = {
      [p && h >= 1 ? "onTransitionEnd" : "onAnimationEnd"]:
        p && h < 1
          ? null
          : () => {
              v && o();
            },
    };
  return Me.createElement(
    "div",
    { className: "Toastify__progress-bar--wrp", "data-hidden": w },
    Me.createElement("div", {
      className: `Toastify__progress-bar--bg Toastify__progress-bar-theme--${x} Toastify__progress-bar--${l}`,
    }),
    Me.createElement("div", {
      role: "progressbar",
      "aria-hidden": w ? "true" : "false",
      "aria-label": "notification timer",
      "aria-valuenow": p ? Math.round(h * 100) : void 0,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      className: P,
      style: E,
      ...L,
    }),
  );
}
var Bj = 1,
  Gm = () => `${Bj++}`;
function qj(n, a, o) {
  let l = 1,
    c = 0,
    d = [],
    p = [],
    h = a,
    y = new Map(),
    v = new Set(),
    x = (k) => (v.add(k), () => v.delete(k)),
    w = () => {
      ((p = Array.from(y.values())), v.forEach((k) => k()));
    },
    E = ({ containerId: k, toastId: T, updateId: O }) => {
      let A = k ? k !== n : n !== 1,
        z = y.has(T) && O == null;
      return A || z;
    },
    N = (k, T) => {
      y.forEach((O) => {
        var A;
        (T == null || T === O.props.toastId) &&
          ((A = O.toggle) == null || A.call(O, k));
      });
    },
    P = (k) => {
      var T, O;
      k.isActive &&
        ((O = (T = k.props) == null ? void 0 : T.onClose) == null ||
          O.call(T, k.removalReason),
        (k.isActive = !1),
        o(xh(k, "removed")));
    },
    L = (k) => {
      if (k == null) y.forEach(P);
      else {
        let T = y.get(k);
        T && P(T);
      }
      w();
    },
    _ = () => {
      ((c -= d.length), (d = []));
    },
    b = (k) => {
      var T, O;
      let { toastId: A, updateId: z } = k.props,
        U = z == null;
      (k.staleId && y.delete(k.staleId),
        (k.isActive = !0),
        y.set(A, k),
        w(),
        o(xh(k, U ? "added" : "updated")),
        U && ((O = (T = k.props).onOpen) == null || O.call(T)));
    };
  return {
    id: n,
    props: h,
    observe: x,
    toggle: N,
    removeToast: L,
    toasts: y,
    clearQueue: _,
    buildToast: (k, T) => {
      if (E(T)) return;
      let { toastId: O, updateId: A, data: z, staleId: U, delay: Y } = T,
        le = A == null;
      le && c++;
      let ae = {
        ...h,
        style: h.toastStyle,
        key: l++,
        ...Object.fromEntries(
          Object.entries(T).filter(([Z, ue]) => ue != null),
        ),
        toastId: O,
        updateId: A,
        data: z,
        isIn: !1,
        className: lu(T.className || h.toastClassName),
        progressClassName: lu(T.progressClassName || h.progressClassName),
        autoClose: T.isLoading ? !1 : Mj(T.autoClose, h.autoClose),
        closeToast(Z) {
          let ue = y.get(O);
          ue && ((ue.removalReason = Z), L(O));
        },
        deleteToast() {
          if (y.get(O) != null) {
            if ((y.delete(O), c--, c < 0 && (c = 0), d.length > 0)) {
              b(d.shift());
              return;
            }
            w();
          }
        },
      };
      ((ae.closeButton = h.closeButton),
        T.closeButton === !1 || iu(T.closeButton)
          ? (ae.closeButton = T.closeButton)
          : T.closeButton === !0 &&
            (ae.closeButton = iu(h.closeButton) ? h.closeButton : !0));
      let ce = { content: k, props: ae, staleId: U };
      h.limit && h.limit > 0 && c > h.limit && le
        ? d.push(ce)
        : Pa(Y)
          ? setTimeout(() => {
              b(ce);
            }, Y)
          : b(ce);
    },
    setProps(k) {
      h = k;
    },
    setToggle: (k, T) => {
      let O = y.get(k);
      O && (O.toggle = T);
    },
    isToastActive: (k) => {
      var T;
      return (T = y.get(k)) == null ? void 0 : T.isActive;
    },
    getSnapshot: () => p,
  };
}
var kt = new Map(),
  wa = [],
  cu = new Set(),
  Hj = (n) => cu.forEach((a) => a(n)),
  Ym = () => kt.size > 0;
function Vj() {
  (wa.forEach((n) => Jm(n.content, n.options)), (wa = []));
}
var Wj = (n, { containerId: a }) => {
  var o;
  return (o = kt.get(a || 1)) == null ? void 0 : o.toasts.get(n);
};
function Xm(n, a) {
  var o;
  if (a) return !!((o = kt.get(a)) != null && o.isToastActive(n));
  let l = !1;
  return (
    kt.forEach((c) => {
      c.isToastActive(n) && (l = !0);
    }),
    l
  );
}
function Qj(n) {
  if (!Ym()) {
    wa = wa.filter((a) => n != null && a.options.toastId !== n);
    return;
  }
  if (n == null || Ij(n))
    kt.forEach((a) => {
      a.removeToast(n);
    });
  else if (n && ("containerId" in n || "id" in n)) {
    let a = kt.get(n.containerId);
    a
      ? a.removeToast(n.id)
      : kt.forEach((o) => {
          o.removeToast(n.id);
        });
  }
}
var Kj = (n = {}) => {
  kt.forEach((a) => {
    a.props.limit &&
      (!n.containerId || a.id === n.containerId) &&
      a.clearQueue();
  });
};
function Jm(n, a) {
  iu(n) &&
    (Ym() || wa.push({ content: n, options: a }),
    kt.forEach((o) => {
      o.buildToast(n, a);
    }));
}
function Gj(n) {
  var a;
  (a = kt.get(n.containerId || 1)) == null || a.setToggle(n.id, n.fn);
}
function Zm(n, a) {
  kt.forEach((o) => {
    (a == null ||
      !(a != null && a.containerId) ||
      (a == null ? void 0 : a.containerId) === o.id) &&
      o.toggle(n, a == null ? void 0 : a.id);
  });
}
function Yj(n) {
  let a = n.containerId || 1;
  return {
    subscribe(o) {
      let l = qj(a, n, Hj);
      kt.set(a, l);
      let c = l.observe(o);
      return (
        Vj(),
        () => {
          (c(), kt.delete(a));
        }
      );
    },
    setProps(o) {
      var l;
      (l = kt.get(a)) == null || l.setProps(o);
    },
    getSnapshot() {
      var o;
      return (o = kt.get(a)) == null ? void 0 : o.getSnapshot();
    },
  };
}
function Xj(n) {
  return (
    cu.add(n),
    () => {
      cu.delete(n);
    }
  );
}
function Jj(n) {
  return n && (Dr(n.toastId) || Pa(n.toastId)) ? n.toastId : Gm();
}
function Aa(n, a) {
  return (Jm(n, a), a.toastId);
}
function kl(n, a) {
  return { ...a, type: (a && a.type) || n, toastId: Jj(a) };
}
function Cl(n) {
  return (a, o) => Aa(a, kl(n, o));
}
function Pe(n, a) {
  return Aa(n, kl("default", a));
}
Pe.loading = (n, a) =>
  Aa(
    n,
    kl("default", {
      isLoading: !0,
      autoClose: !1,
      closeOnClick: !1,
      closeButton: !1,
      draggable: !1,
      ...a,
    }),
  );
function Zj(n, { pending: a, error: o, success: l }, c) {
  let d;
  a && (d = Dr(a) ? Pe.loading(a, c) : Pe.loading(a.render, { ...c, ...a }));
  let p = {
      isLoading: null,
      autoClose: null,
      closeOnClick: null,
      closeButton: null,
      draggable: null,
    },
    h = (v, x, w) => {
      if (x == null) {
        Pe.dismiss(d);
        return;
      }
      let E = { type: v, ...p, ...c, data: w },
        N = Dr(x) ? { render: x } : x;
      return (
        d ? Pe.update(d, { ...E, ...N }) : Pe(N.render, { ...E, ...N }),
        w
      );
    },
    y = In(n) ? n() : n;
  return (y.then((v) => h("success", l, v)).catch((v) => h("error", o, v)), y);
}
Pe.promise = Zj;
Pe.success = Cl("success");
Pe.info = Cl("info");
Pe.error = Cl("error");
Pe.warning = Cl("warning");
Pe.warn = Pe.warning;
Pe.dark = (n, a) => Aa(n, kl("default", { theme: "dark", ...a }));
function ew(n) {
  Qj(n);
}
Pe.dismiss = ew;
Pe.clearWaitingQueue = Kj;
Pe.isActive = Xm;
Pe.update = (n, a = {}) => {
  let o = Wj(n, a);
  if (o) {
    let { props: l, content: c } = o,
      d = { delay: 100, ...l, ...a, toastId: a.toastId || n, updateId: Gm() };
    d.toastId !== n && (d.staleId = n);
    let p = d.render || c;
    (delete d.render, Aa(p, d));
  }
};
Pe.done = (n) => {
  Pe.update(n, { progress: 1 });
};
Pe.onChange = Xj;
Pe.play = (n) => Zm(!0, n);
Pe.pause = (n) => Zm(!1, n);
function tw(n) {
  var a;
  let { subscribe: o, getSnapshot: l, setProps: c } = m.useRef(Yj(n)).current;
  c(n);
  let d = (a = m.useSyncExternalStore(o, l, l)) == null ? void 0 : a.slice();
  function p(h) {
    if (!d) return [];
    let y = new Map();
    return (
      n.newestOnTop && d.reverse(),
      d.forEach((v) => {
        let { position: x } = v.props;
        (y.has(x) || y.set(x, []), y.get(x).push(v));
      }),
      Array.from(y, (v) => h(v[0], v[1]))
    );
  }
  return {
    getToastToRender: p,
    isToastActive: Xm,
    count: d == null ? void 0 : d.length,
  };
}
function nw(n) {
  let [a, o] = m.useState(!1),
    [l, c] = m.useState(!1),
    d = m.useRef(null),
    p = m.useRef({
      start: 0,
      delta: 0,
      removalDistance: 0,
      canCloseOnClick: !0,
      canDrag: !1,
      didMove: !1,
    }).current,
    {
      autoClose: h,
      pauseOnHover: y,
      closeToast: v,
      onClick: x,
      closeOnClick: w,
    } = n;
  (Gj({ id: n.toastId, containerId: n.containerId, fn: o }),
    m.useEffect(() => {
      if (n.pauseOnFocusLoss)
        return (
          E(),
          () => {
            N();
          }
        );
    }, [n.pauseOnFocusLoss]));
  function E() {
    (document.hasFocus() || b(),
      window.addEventListener("focus", _),
      window.addEventListener("blur", b));
  }
  function N() {
    (window.removeEventListener("focus", _),
      window.removeEventListener("blur", b));
  }
  function P(U) {
    if (n.draggable === !0 || n.draggable === U.pointerType) {
      k();
      let Y = d.current;
      ((p.canCloseOnClick = !0),
        (p.canDrag = !0),
        (Y.style.transition = "none"),
        n.draggableDirection === "x"
          ? ((p.start = U.clientX),
            (p.removalDistance = Y.offsetWidth * (n.draggablePercent / 100)))
          : ((p.start = U.clientY),
            (p.removalDistance =
              (Y.offsetHeight *
                (n.draggablePercent === 80
                  ? n.draggablePercent * 1.5
                  : n.draggablePercent)) /
              100)));
    }
  }
  function L(U) {
    let {
      top: Y,
      bottom: le,
      left: ae,
      right: ce,
    } = d.current.getBoundingClientRect();
    U.pointerType === "mouse" &&
    n.pauseOnHover &&
    U.clientX >= ae &&
    U.clientX <= ce &&
    U.clientY >= Y &&
    U.clientY <= le
      ? b()
      : _();
  }
  function _() {
    o(!0);
  }
  function b() {
    o(!1);
  }
  function k() {
    ((p.didMove = !1),
      document.addEventListener("pointermove", O),
      document.addEventListener("pointerup", A));
  }
  function T() {
    (document.removeEventListener("pointermove", O),
      document.removeEventListener("pointerup", A));
  }
  function O(U) {
    let Y = d.current;
    if (p.canDrag && Y) {
      ((p.didMove = !0),
        a && b(),
        n.draggableDirection === "x"
          ? (p.delta = U.clientX - p.start)
          : (p.delta = U.clientY - p.start),
        p.start !== U.clientX && (p.canCloseOnClick = !1));
      let le =
        n.draggableDirection === "x"
          ? `${p.delta}px, var(--y)`
          : `0, calc(${p.delta}px + var(--y))`;
      ((Y.style.transform = `translate3d(${le},0)`),
        (Y.style.opacity = `${1 - Math.abs(p.delta / p.removalDistance)}`));
    }
  }
  function A() {
    T();
    let U = d.current;
    if (p.canDrag && p.didMove && U) {
      if (((p.canDrag = !1), Math.abs(p.delta) > p.removalDistance)) {
        (c(!0), n.closeToast(!0), n.collapseAll());
        return;
      }
      ((U.style.transition = "transform 0.2s, opacity 0.2s"),
        U.style.removeProperty("transform"),
        U.style.removeProperty("opacity"));
    }
  }
  let z = { onPointerDown: P, onPointerUp: L };
  return (
    h && y && ((z.onMouseEnter = b), n.stacked || (z.onMouseLeave = _)),
    w &&
      (z.onClick = (U) => {
        (x && x(U), p.canCloseOnClick && v(!0));
      }),
    {
      playToast: _,
      pauseToast: b,
      isRunning: a,
      preventExitTransition: l,
      toastRef: d,
      eventHandlers: z,
    }
  );
}
var ey = typeof window < "u" ? m.useLayoutEffect : m.useEffect,
  El = ({ theme: n, type: a, isLoading: o, ...l }) =>
    Me.createElement("svg", {
      viewBox: "0 0 24 24",
      width: "100%",
      height: "100%",
      fill:
        n === "colored" ? "currentColor" : `var(--toastify-icon-color-${a})`,
      ...l,
    });
function rw(n) {
  return Me.createElement(
    El,
    { ...n },
    Me.createElement("path", {
      d: "M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z",
    }),
  );
}
function sw(n) {
  return Me.createElement(
    El,
    { ...n },
    Me.createElement("path", {
      d: "M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z",
    }),
  );
}
function aw(n) {
  return Me.createElement(
    El,
    { ...n },
    Me.createElement("path", {
      d: "M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z",
    }),
  );
}
function ow(n) {
  return Me.createElement(
    El,
    { ...n },
    Me.createElement("path", {
      d: "M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z",
    }),
  );
}
function lw() {
  return Me.createElement("div", { className: "Toastify__spinner" });
}
var uu = { info: sw, warning: rw, success: aw, error: ow, spinner: lw },
  iw = (n) => n in uu;
function cw({ theme: n, type: a, isLoading: o, icon: l }) {
  let c = null,
    d = { theme: n, type: a };
  return (
    l === !1 ||
      (In(l)
        ? (c = l({ ...d, isLoading: o }))
        : m.isValidElement(l)
          ? (c = m.cloneElement(l, d))
          : o
            ? (c = uu.spinner())
            : iw(a) && (c = uu[a](d))),
    c
  );
}
var uw = (n) => {
    let {
        isRunning: a,
        preventExitTransition: o,
        toastRef: l,
        eventHandlers: c,
        playToast: d,
      } = nw(n),
      {
        closeButton: p,
        children: h,
        autoClose: y,
        onClick: v,
        type: x,
        hideProgressBar: w,
        closeToast: E,
        transition: N,
        position: P,
        className: L,
        style: _,
        progressClassName: b,
        updateId: k,
        role: T,
        progress: O,
        rtl: A,
        toastId: z,
        deleteToast: U,
        isIn: Y,
        isLoading: le,
        closeOnClick: ae,
        theme: ce,
        ariaLabel: Z,
      } = n,
      ue = Nr(
        "Toastify__toast",
        `Toastify__toast-theme--${ce}`,
        `Toastify__toast--${x}`,
        { "Toastify__toast--rtl": A },
        { "Toastify__toast--close-on-click": ae },
      ),
      V = In(L)
        ? L({ rtl: A, position: P, type: x, defaultClassName: ue })
        : Nr(ue, L),
      G = cw(n),
      Q = !!O || !y,
      ee = { closeToast: E, type: x, theme: ce },
      X = null;
    return (
      p === !1 ||
        (In(p)
          ? (X = p(ee))
          : m.isValidElement(p)
            ? (X = m.cloneElement(p, ee))
            : (X = Uj(ee))),
      Me.createElement(
        N,
        {
          isIn: Y,
          done: U,
          position: P,
          preventExitTransition: o,
          nodeRef: l,
          playToast: d,
        },
        Me.createElement(
          "div",
          {
            id: z,
            tabIndex: 0,
            onClick: v,
            "data-in": Y,
            className: V,
            ...c,
            style: _,
            ref: l,
            ...(Y && { role: T, "aria-label": Z }),
          },
          G != null &&
            Me.createElement(
              "div",
              {
                className: Nr("Toastify__toast-icon", {
                  "Toastify--animate-icon Toastify__zoom-enter": !le,
                }),
              },
              G,
            ),
          Km(h, n, !a),
          X,
          !n.customProgressBar &&
            Me.createElement($j, {
              ...(k && !Q ? { key: `p-${k}` } : {}),
              rtl: A,
              theme: ce,
              delay: y,
              isRunning: a,
              isIn: Y,
              closeToast: E,
              hide: w,
              type: x,
              className: b,
              controlledProgress: Q,
              progress: O || 0,
            }),
        ),
      )
    );
  },
  dw = (n, a = !1) => ({
    enter: `Toastify--animate Toastify__${n}-enter`,
    exit: `Toastify--animate Toastify__${n}-exit`,
    appendPosition: a,
  }),
  fw = zj(dw("bounce", !0)),
  pw = {
    position: "top-right",
    transition: fw,
    autoClose: 5e3,
    closeButton: !0,
    pauseOnHover: !0,
    pauseOnFocusLoss: !0,
    draggable: "touch",
    draggablePercent: 80,
    draggableDirection: "x",
    role: "alert",
    theme: "light",
    "aria-label": "Notifications Alt+T",
    hotKeys: (n) => n.altKey && n.code === "KeyT",
  };
function hw(n) {
  let a = { ...pw, ...n },
    o = n.stacked,
    [l, c] = m.useState(!0),
    d = m.useRef(null),
    { getToastToRender: p, isToastActive: h, count: y } = tw(a),
    { className: v, style: x, rtl: w, containerId: E, hotKeys: N } = a;
  function P(_) {
    let b = Nr("Toastify__toast-container", `Toastify__toast-container--${_}`, {
      "Toastify__toast-container--rtl": w,
    });
    return In(v)
      ? v({ position: _, rtl: w, defaultClassName: b })
      : Nr(b, lu(v));
  }
  function L() {
    o && (c(!0), Pe.play());
  }
  return (
    ey(() => {
      var _;
      if (o) {
        let b = d.current.querySelectorAll('[data-in="true"]'),
          k = 12,
          T = (_ = a.position) == null ? void 0 : _.includes("top"),
          O = 0,
          A = 0;
        Array.from(b)
          .reverse()
          .forEach((z, U) => {
            let Y = z;
            (Y.classList.add("Toastify__toast--stacked"),
              U > 0 && (Y.dataset.collapsed = `${l}`),
              Y.dataset.pos || (Y.dataset.pos = T ? "top" : "bot"));
            let le = O * (l ? 0.2 : 1) + (l ? 0 : k * U),
              ae = Math.max(0.5, 1 - (l ? A : 0));
            (Y.style.setProperty("--y", `${T ? le : le * -1}px`),
              Y.style.setProperty("--g", `${k}`),
              Y.style.setProperty("--s", `${ae}`),
              (O += Y.offsetHeight),
              (A += 0.025));
          });
      }
    }, [l, y, o]),
    m.useEffect(() => {
      function _(b) {
        var k;
        let T = d.current;
        (N(b) &&
          ((k = T == null ? void 0 : T.querySelector('[tabIndex="0"]')) ==
            null || k.focus(),
          c(!1),
          Pe.pause()),
          b.key === "Escape" &&
            (document.activeElement === T ||
              (T != null && T.contains(document.activeElement))) &&
            (c(!0), Pe.play()));
      }
      return (
        document.addEventListener("keydown", _),
        () => {
          document.removeEventListener("keydown", _);
        }
      );
    }, [N]),
    Me.createElement(
      "section",
      {
        ref: d,
        className: "Toastify",
        id: E,
        onMouseEnter: () => {
          o && (c(!1), Pe.pause());
        },
        onMouseLeave: L,
        "aria-live": "polite",
        "aria-atomic": "false",
        "aria-relevant": "additions text",
        "aria-label": a["aria-label"],
      },
      p((_, b) => {
        let k = b.length ? { ...x } : { ...x, pointerEvents: "none" };
        return Me.createElement(
          "div",
          {
            tabIndex: -1,
            className: P(_),
            "data-stacked": o,
            style: k,
            key: `c-${_}`,
          },
          b.map(({ content: T, props: O }) =>
            Me.createElement(
              uw,
              {
                ...O,
                stacked: o,
                collapseAll: L,
                isIn: h(O.toastId, O.containerId),
                key: `t-${O.key}`,
              },
              T,
            ),
          ),
        );
      }),
    )
  );
}
var mw = `:root {
  --toastify-color-light: #fff;
  --toastify-color-dark: #121212;
  --toastify-color-info: #3498db;
  --toastify-color-success: #07bc0c;
  --toastify-color-warning: #f1c40f;
  --toastify-color-error: hsl(6, 78%, 57%);
  --toastify-color-transparent: rgba(255, 255, 255, 0.7);

  --toastify-icon-color-info: var(--toastify-color-info);
  --toastify-icon-color-success: var(--toastify-color-success);
  --toastify-icon-color-warning: var(--toastify-color-warning);
  --toastify-icon-color-error: var(--toastify-color-error);

  --toastify-container-width: fit-content;
  --toastify-toast-width: 320px;
  --toastify-toast-offset: 16px;
  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
  --toastify-toast-background: #fff;
  --toastify-toast-padding: 14px;
  --toastify-toast-min-height: 64px;
  --toastify-toast-max-height: 800px;
  --toastify-toast-bd-radius: 6px;
  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  --toastify-font-family: sans-serif;
  --toastify-z-index: 9999;
  --toastify-text-color-light: #757575;
  --toastify-text-color-dark: #fff;

  /* Used only for colored theme */
  --toastify-text-color-info: #fff;
  --toastify-text-color-success: #fff;
  --toastify-text-color-warning: #fff;
  --toastify-text-color-error: #fff;

  --toastify-spinner-color: #616161;
  --toastify-spinner-color-empty-area: #e0e0e0;
  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
  --toastify-color-progress-dark: #bb86fc;
  --toastify-color-progress-info: var(--toastify-color-info);
  --toastify-color-progress-success: var(--toastify-color-success);
  --toastify-color-progress-warning: var(--toastify-color-warning);
  --toastify-color-progress-error: var(--toastify-color-error);
  /* used to control the opacity of the progress trail */
  --toastify-color-progress-bgo: 0.2;
}

.Toastify__toast-container {
  z-index: var(--toastify-z-index);
  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));
  position: fixed;
  width: var(--toastify-container-width);
  box-sizing: border-box;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.Toastify__toast-container--top-left {
  top: var(--toastify-toast-top);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--top-center {
  top: var(--toastify-toast-top);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--top-right {
  top: var(--toastify-toast-top);
  right: var(--toastify-toast-right);
  align-items: end;
}
.Toastify__toast-container--bottom-left {
  bottom: var(--toastify-toast-bottom);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--bottom-center {
  bottom: var(--toastify-toast-bottom);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--bottom-right {
  bottom: var(--toastify-toast-bottom);
  right: var(--toastify-toast-right);
  align-items: end;
}

.Toastify__toast {
  --y: 0px;
  position: relative;
  touch-action: none;
  width: var(--toastify-toast-width);
  min-height: var(--toastify-toast-min-height);
  box-sizing: border-box;
  margin-bottom: 1rem;
  padding: var(--toastify-toast-padding);
  border-radius: var(--toastify-toast-bd-radius);
  box-shadow: var(--toastify-toast-shadow);
  max-height: var(--toastify-toast-max-height);
  font-family: var(--toastify-font-family);
  /* webkit only issue #791 */
  z-index: 0;
  /* inner swag */
  display: flex;
  flex: 1 auto;
  align-items: center;
  word-break: break-word;
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container {
    width: 100vw;
    left: env(safe-area-inset-left);
    margin: 0;
  }
  .Toastify__toast-container--top-left,
  .Toastify__toast-container--top-center,
  .Toastify__toast-container--top-right {
    top: env(safe-area-inset-top);
    transform: translateX(0);
  }
  .Toastify__toast-container--bottom-left,
  .Toastify__toast-container--bottom-center,
  .Toastify__toast-container--bottom-right {
    bottom: env(safe-area-inset-bottom);
    transform: translateX(0);
  }
  .Toastify__toast-container--rtl {
    right: env(safe-area-inset-right);
    left: initial;
  }
  .Toastify__toast {
    --toastify-toast-width: 100%;
    margin-bottom: 0;
    border-radius: 0;
  }
}

.Toastify__toast-container[data-stacked='true'] {
  width: var(--toastify-toast-width);
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container[data-stacked='true'] {
    width: 100vw;
  }
}

.Toastify__toast--stacked {
  position: absolute;
  width: 100%;
  transform: translate3d(0, var(--y), 0) scale(var(--s));
  transition: transform 0.3s;
}

.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,
.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {
  transition: opacity 0.1s;
}

.Toastify__toast--stacked[data-collapsed='false'] {
  overflow: visible;
}

.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {
  opacity: 0;
}

.Toastify__toast--stacked:after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--g) * 1px);
  bottom: 100%;
}

.Toastify__toast--stacked[data-pos='top'] {
  top: 0;
}

.Toastify__toast--stacked[data-pos='bot'] {
  bottom: 0;
}

.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {
  transform-origin: top;
}

.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {
  transform-origin: bottom;
}

.Toastify__toast--stacked:before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  transform: scaleY(3);
  z-index: -1;
}

.Toastify__toast--rtl {
  direction: rtl;
}

.Toastify__toast--close-on-click {
  cursor: pointer;
}

.Toastify__toast-icon {
  margin-inline-end: 10px;
  width: 22px;
  flex-shrink: 0;
  display: flex;
}

.Toastify--animate {
  animation-fill-mode: both;
  animation-duration: 0.5s;
}

.Toastify--animate-icon {
  animation-fill-mode: both;
  animation-duration: 0.3s;
}

.Toastify__toast-theme--dark {
  background: var(--toastify-color-dark);
  color: var(--toastify-text-color-dark);
}

.Toastify__toast-theme--light {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--default {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--info {
  color: var(--toastify-text-color-info);
  background: var(--toastify-color-info);
}

.Toastify__toast-theme--colored.Toastify__toast--success {
  color: var(--toastify-text-color-success);
  background: var(--toastify-color-success);
}

.Toastify__toast-theme--colored.Toastify__toast--warning {
  color: var(--toastify-text-color-warning);
  background: var(--toastify-color-warning);
}

.Toastify__toast-theme--colored.Toastify__toast--error {
  color: var(--toastify-text-color-error);
  background: var(--toastify-color-error);
}

.Toastify__progress-bar-theme--light {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar-theme--dark {
  background: var(--toastify-color-progress-dark);
}

.Toastify__progress-bar--info {
  background: var(--toastify-color-progress-info);
}

.Toastify__progress-bar--success {
  background: var(--toastify-color-progress-success);
}

.Toastify__progress-bar--warning {
  background: var(--toastify-color-progress-warning);
}

.Toastify__progress-bar--error {
  background: var(--toastify-color-progress-error);
}

.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {
  background: var(--toastify-color-transparent);
}

.Toastify__close-button {
  color: #fff;
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  outline: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.3s ease;
  z-index: 1;
}

.Toastify__toast--rtl .Toastify__close-button {
  left: 6px;
  right: unset;
}

.Toastify__close-button--light {
  color: #000;
  opacity: 0.3;
}

.Toastify__close-button > svg {
  fill: currentColor;
  height: 16px;
  width: 14px;
}

.Toastify__close-button:hover,
.Toastify__close-button:focus {
  opacity: 1;
}

@keyframes Toastify__trackProgress {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0);
  }
}

.Toastify__progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0.7;
  transform-origin: left;
}

.Toastify__progress-bar--animated {
  animation: Toastify__trackProgress linear 1 forwards;
}

.Toastify__progress-bar--controlled {
  transition: transform 0.2s;
}

.Toastify__progress-bar--rtl {
  right: 0;
  left: initial;
  transform-origin: right;
  border-bottom-left-radius: initial;
}

.Toastify__progress-bar--wrp {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 5px;
  border-bottom-left-radius: var(--toastify-toast-bd-radius);
  border-bottom-right-radius: var(--toastify-toast-bd-radius);
}

.Toastify__progress-bar--wrp[data-hidden='true'] {
  opacity: 0;
}

.Toastify__progress-bar--bg {
  opacity: var(--toastify-color-progress-bgo);
  width: 100%;
  height: 100%;
}

.Toastify__spinner {
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: var(--toastify-spinner-color-empty-area);
  border-right-color: var(--toastify-spinner-color);
  animation: Toastify__spin 0.65s linear infinite;
}

@keyframes Toastify__bounceInRight {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutRight {
  20% {
    opacity: 1;
    transform: translate3d(-20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInLeft {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutLeft {
  20% {
    opacity: 1;
    transform: translate3d(20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInUp {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0);
  }
  75% {
    transform: translate3d(0, 10px, 0);
  }
  90% {
    transform: translate3d(0, -5px, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes Toastify__bounceOutUp {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
}

@keyframes Toastify__bounceInDown {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0);
  }
  75% {
    transform: translate3d(0, -10px, 0);
  }
  90% {
    transform: translate3d(0, 5px, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutDown {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
}

.Toastify__bounce-enter--top-left,
.Toastify__bounce-enter--bottom-left {
  animation-name: Toastify__bounceInLeft;
}

.Toastify__bounce-enter--top-right,
.Toastify__bounce-enter--bottom-right {
  animation-name: Toastify__bounceInRight;
}

.Toastify__bounce-enter--top-center {
  animation-name: Toastify__bounceInDown;
}

.Toastify__bounce-enter--bottom-center {
  animation-name: Toastify__bounceInUp;
}

.Toastify__bounce-exit--top-left,
.Toastify__bounce-exit--bottom-left {
  animation-name: Toastify__bounceOutLeft;
}

.Toastify__bounce-exit--top-right,
.Toastify__bounce-exit--bottom-right {
  animation-name: Toastify__bounceOutRight;
}

.Toastify__bounce-exit--top-center {
  animation-name: Toastify__bounceOutUp;
}

.Toastify__bounce-exit--bottom-center {
  animation-name: Toastify__bounceOutDown;
}

@keyframes Toastify__zoomIn {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
  50% {
    opacity: 1;
  }
}

@keyframes Toastify__zoomOut {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0;
    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);
  }
  to {
    opacity: 0;
  }
}

.Toastify__zoom-enter {
  animation-name: Toastify__zoomIn;
}

.Toastify__zoom-exit {
  animation-name: Toastify__zoomOut;
}

@keyframes Toastify__flipIn {
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }
  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }
  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }
  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }
  to {
    transform: perspective(400px);
  }
}

@keyframes Toastify__flipOut {
  from {
    transform: translate3d(0, var(--y), 0) perspective(400px);
  }
  30% {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }
  to {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
}

.Toastify__flip-enter {
  animation-name: Toastify__flipIn;
}

.Toastify__flip-exit {
  animation-name: Toastify__flipOut;
}

@keyframes Toastify__slideInRight {
  from {
    transform: translate3d(110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInLeft {
  from {
    transform: translate3d(-110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInUp {
  from {
    transform: translate3d(0, 110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInDown {
  from {
    transform: translate3d(0, -110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideOutRight {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutLeft {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(-110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutDown {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, 500px, 0);
  }
}

@keyframes Toastify__slideOutUp {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, -500px, 0);
  }
}

.Toastify__slide-enter--top-left,
.Toastify__slide-enter--bottom-left {
  animation-name: Toastify__slideInLeft;
}

.Toastify__slide-enter--top-right,
.Toastify__slide-enter--bottom-right {
  animation-name: Toastify__slideInRight;
}

.Toastify__slide-enter--top-center {
  animation-name: Toastify__slideInDown;
}

.Toastify__slide-enter--bottom-center {
  animation-name: Toastify__slideInUp;
}

.Toastify__slide-exit--top-left,
.Toastify__slide-exit--bottom-left {
  animation-name: Toastify__slideOutLeft;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-right,
.Toastify__slide-exit--bottom-right {
  animation-name: Toastify__slideOutRight;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-center {
  animation-name: Toastify__slideOutUp;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--bottom-center {
  animation-name: Toastify__slideOutDown;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

@keyframes Toastify__spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
`,
  vh = new Map(),
  yw = (n, a) => {
    ey(() => {
      if (typeof document > "u") return;
      let o = document,
        l = vh.get(o);
      if (l) {
        a && l.setAttribute("nonce", a);
        return;
      }
      let c = o.createElement("style");
      ((c.textContent = n),
        a && c.setAttribute("nonce", a),
        o.head.appendChild(c),
        vh.set(o, c));
    }, [a]);
  };
function gw(n) {
  return (yw(mw, n.nonce), Me.createElement(hw, { ...n }));
}
const ty = m.createContext(null);
function xw({ children: n }) {
  const a = m.useCallback((o, l = "success") => {
    const c = String(
        o || (l === "error" ? "Something went wrong" : "Saved successfully"),
      ),
      d = {
        position: "top-right",
        autoClose: l === "error" ? 5e3 : 3e3,
        hideProgressBar: !1,
        closeOnClick: !0,
        pauseOnHover: !0,
        draggable: !0,
      };
    l === "error"
      ? Pe.error(c, d)
      : l === "warning"
        ? Pe.warning(c, d)
        : l === "info"
          ? Pe.info(c, d)
          : Pe.success(c, d);
  }, []);
  return r.jsxs(ty.Provider, {
    value: a,
    children: [n, r.jsx(gw, { newestOnTop: !0, limit: 4, theme: "light" })],
  });
}
const Ct = () => m.useContext(ty);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vw = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ny = (...n) =>
    n
      .filter((a, o, l) => !!a && a.trim() !== "" && l.indexOf(a) === o)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var jw = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ww = m.forwardRef(
  (
    {
      color: n = "currentColor",
      size: a = 24,
      strokeWidth: o = 2,
      absoluteStrokeWidth: l,
      className: c = "",
      children: d,
      iconNode: p,
      ...h
    },
    y,
  ) =>
    m.createElement(
      "svg",
      {
        ref: y,
        ...jw,
        width: a,
        height: a,
        stroke: n,
        strokeWidth: l ? (Number(o) * 24) / Number(a) : o,
        className: ny("lucide", c),
        ...h,
      },
      [
        ...p.map(([v, x]) => m.createElement(v, x)),
        ...(Array.isArray(d) ? d : [d]),
      ],
    ),
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const be = (n, a) => {
  const o = m.forwardRef(({ className: l, ...c }, d) =>
    m.createElement(ww, {
      ref: d,
      iconNode: a,
      className: ny(`lucide-${vw(n)}`, l),
      ...c,
    }),
  );
  return ((o.displayName = `${n}`), o);
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ry = be("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const sy = be("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ay = be("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Rr = be("Boxes", [
  [
    "path",
    {
      d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
      key: "lc1i9w",
    },
  ],
  ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
  ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
  ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
  [
    "path",
    {
      d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
      key: "8zsnat",
    },
  ],
  ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
  ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
  ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
  [
    "path",
    {
      d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
      key: "1xygjf",
    },
  ],
  ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
  ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
  ["path", { d: "M12 13.5V8", key: "1io7kd" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const du = be("Building2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Sw = be("CalendarCheck2", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  [
    "path",
    {
      d: "M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8",
      key: "bce9hv",
    },
  ],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m16 20 2 2 4-4", key: "13tcca" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fu = be("CalendarClock", [
  [
    "path",
    {
      d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",
      key: "1osxxc",
    },
  ],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M3 10h5", key: "r794hk" }],
  ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
  ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Iu = be("CalendarDays", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" },
  ],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const oy = be("ChartColumn", [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bw = be("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const kw = be("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mu = be("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cw = be("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ew = be("CircleDollarSign", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 18V6", key: "zqpxq5" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nw = be("ClipboardList", [
  [
    "rect",
    {
      width: "8",
      height: "4",
      x: "8",
      y: "2",
      rx: "1",
      ry: "1",
      key: "tgr4d6",
    },
  ],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196",
    },
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Rw = be("CreditCard", [
  [
    "rect",
    { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" },
  ],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jh = be("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _w = be("EllipsisVertical", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ly = be("EyeOff", [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f",
    },
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a",
    },
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fu = be("Eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Tw = be("FilePenLine", [
  [
    "path",
    {
      d: "m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2",
      key: "142zxg",
    },
  ],
  [
    "path",
    {
      d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
      key: "2t3380",
    },
  ],
  ["path", { d: "M8 18h1", key: "13wk12" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const wh = be("FileText", [
  [
    "path",
    {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
      key: "1rqfz7",
    },
  ],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const iy = be("Flame", [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Sa = be("IndianRupee", [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pw = be("KeyRound", [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t",
    },
  ],
  [
    "circle",
    { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Aw = be("LayoutDashboard", [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  [
    "rect",
    { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" },
  ],
  [
    "rect",
    { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" },
  ],
  [
    "rect",
    { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lw = be("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dw = be("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cy = be("NotebookTabs", [
  ["path", { d: "M2 6h4", key: "aawbzj" }],
  ["path", { d: "M2 10h4", key: "l0bgd4" }],
  ["path", { d: "M2 14h4", key: "1gsvsf" }],
  ["path", { d: "M2 18h4", key: "1bu2t1" }],
  [
    "rect",
    { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" },
  ],
  ["path", { d: "M15 2v20", key: "dcj49h" }],
  ["path", { d: "M15 7h5", key: "1xj5lc" }],
  ["path", { d: "M15 12h5", key: "w5shd9" }],
  ["path", { d: "M15 17h5", key: "1qaofu" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ow = be("PackageCheck", [
  ["path", { d: "m16 16 2 2 4-4", key: "gfu2re" }],
  [
    "path",
    {
      d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
      key: "e7tb2h",
    },
  ],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zu = be("PenLine", [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lt = be("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Iw = be("ReceiptText", [
  [
    "path",
    {
      d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
      key: "q3az6g",
    },
  ],
  ["path", { d: "M14 8H8", key: "1l3xfs" }],
  ["path", { d: "M16 12H8", key: "1fr5h0" }],
  ["path", { d: "M13 16H8", key: "wsln4y" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ot = be("RefreshCw", [
  [
    "path",
    { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" },
  ],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  [
    "path",
    { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" },
  ],
  ["path", { d: "M8 16H3v5", key: "1cv678" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uy = be("Save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476",
    },
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const or = be("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ic = be("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dy = be("ShoppingCart", [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mw = be("SlidersHorizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hl = be("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fy = be("TrendingDown", [
  ["polyline", { points: "22 17 13.5 8.5 8.5 13.5 2 7", key: "1r2t7k" }],
  ["polyline", { points: "16 17 22 17 22 11", key: "11uiuu" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const py = be("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Uu = be("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq",
    },
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hy = be("Truck", [
  [
    "path",
    {
      d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
      key: "wrbu53",
    },
  ],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i",
    },
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fw = be("UserRoundCog", [
  ["path", { d: "M2 21a8 8 0 0 1 10.434-7.62", key: "1yezr2" }],
  ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
  ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
  ["path", { d: "m19.5 14.3-.4.9", key: "1eb35c" }],
  ["path", { d: "m16.9 20.8-.4.9", key: "dfjc4z" }],
  ["path", { d: "m21.7 19.5-.9-.4", key: "q4dx6b" }],
  ["path", { d: "m15.2 16.9-.9-.4", key: "1r0w5f" }],
  ["path", { d: "m21.7 16.5-.9.4", key: "1knoei" }],
  ["path", { d: "m15.2 19.1-.9.4", key: "j188fs" }],
  ["path", { d: "m19.5 21.7-.4-.9", key: "1tonu5" }],
  ["path", { d: "m16.9 15.2-.4-.9", key: "699xu" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zw = be("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $u = be("UtensilsCrossed", [
  [
    "path",
    {
      d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",
      key: "n7qcjb",
    },
  ],
  [
    "path",
    {
      d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",
      key: "d0u48b",
    },
  ],
  ["path", { d: "m2.1 21.8 6.4-6.3", key: "yn04lh" }],
  ["path", { d: "m19 5-7 7", key: "194lzd" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nl = be("WalletCards", [
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
  ],
  ["path", { d: "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2", key: "4125el" }],
  [
    "path",
    {
      d: "M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21",
      key: "1dpki6",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bu = be("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  Uw = new Set(["MASTER_ADMIN", "ADMIN"]);
function $w(n, a) {
  return n != null && n.role
    ? (a instanceof Set ? a : new Set(a || [])).has(n.role)
    : !1;
}
const ps = (n) => $w(n, Uw),
  my = [
    { label: "Overview", items: [["/dashboard", "Dashboard", Aw]] },
    {
      label: "Daily Operations",
      items: [
        ["/kitchen-stock", "Current Stock", Rr],
        ["/purchases", "Purchases", Nw],
        ["/consumption", "Consumption", cy],
        ["/gas", "Gas", iy],
        ["/daily-sales", "Sales", Sa],
        ["/expenses", "Manual Expenses", Nl],
      ],
    },
    {
      label: "Reports",
      items: [
        ["/reports", "Reports", oy],
        ["/daily-closing", "Daily Closing", Sw],
        ["/day-book", "Day Book", ay],
      ],
    },
    {
      label: "Management",
      items: [
        ["/canteens", "Canteens", du],
        ["/contracts", "Contracts", Tw],
        ["/managers", "Manager", Fw],
        ["/staff", "Staff", zw],
      ],
    },
    { label: "Suppliers", items: [["/suppliers", "Suppliers", hy]] },
  ],
  Bw = my.flatMap((n) => n.items),
  Mc = (n, a) => n === a || n.startsWith(`${a}/`),
  Fc = console;
function qw() {
  const [n, a] = m.useState(!1),
    [o, l] = m.useState(!1),
    { user: c, logout: d } = jt(),
    {
      canteens: p,
      activeCanteenId: h,
      activeCanteen: y,
      selectCanteen: v,
    } = Ou(),
    x = bn(),
    w = Dt(),
    E = [...Bw]
      .sort((k, T) => T[0].length - k[0].length)
      .find(([k]) => Mc(w.pathname, k)),
    N = (E == null ? void 0 : E[1]) || "Canteen Operations",
    P = new Set(["/canteens", "/contracts", "/managers", "/members", "/staff"]),
    L = my
      .map((k) => ({
        ...k,
        items: k.items.filter(([T]) => !P.has(T) || ps(c)),
      }))
      .filter((k) => k.items.length);
  (m.useEffect(() => {
    l(!1);
  }, [w.pathname]),
    m.useEffect(() => {
      if (!o) return;
      const k = (T) => {
        T.key === "Escape" && l(!1);
      };
      return (
        document.addEventListener("keydown", k),
        document.body.classList.add("nav-open"),
        () => {
          (document.removeEventListener("keydown", k),
            document.body.classList.remove("nav-open"));
        }
      );
    }, [o]));
  const _ = async () => {
      Fc.info("Signing out");
      try {
        (await d(), x("/login", { replace: !0 }));
      } catch (k) {
        Fc.error("Sign out failed", { message: k.message });
      }
    },
    b = (k) => {
      (Fc.info("Changing active canteen", {
        canteenId: k.target.value,
        path: w.pathname,
      }),
        v(k.target.value));
    };
  return r.jsxs("div", {
    className: "app-shell",
    children: [
      r.jsxs("aside", {
        id: "primary-navigation",
        "aria-label": "Primary navigation",
        className: `sidebar ${n ? "collapsed" : ""} ${o ? "mobile-open" : ""}`,
        children: [
          r.jsxs("div", {
            className: "brand-row",
            children: [
              r.jsx("img", {
                className: "brand-logo-placeholder",
                src: "/krishna.jpeg",
                alt: "",
              }),
              r.jsxs("div", {
                className: "brand-copy",
                children: [
                  r.jsx("strong", { children: "Krishna Facility" }),
                  r.jsx("span", { children: "Canteen Operations" }),
                ],
              }),
              r.jsx("button", {
                className: "sidebar-close",
                "aria-label": "Close navigation",
                onClick: () => l(!1),
                children: r.jsx(Bu, { size: 18 }),
              }),
            ],
          }),
          r.jsx("nav", {
            className: "side-nav",
            children: L.map((k) =>
              r.jsxs(
                "div",
                {
                  className: "nav-group",
                  children: [
                    r.jsx("span", {
                      className: "nav-label",
                      children: k.label,
                    }),
                    k.items.map(([T, O, A]) =>
                      r.jsxs(
                        im,
                        {
                          to: T,
                          className: () =>
                            `side-link ${!(T === "/inventory" && w.pathname !== "/inventory") && Mc(w.pathname, T) ? "active" : ""}`,
                          "aria-current":
                            !(
                              T === "/inventory" && w.pathname !== "/inventory"
                            ) && Mc(w.pathname, T)
                              ? "page"
                              : void 0,
                          title: n ? O : void 0,
                          children: [
                            m.createElement(A, { size: 18 }),
                            r.jsx("span", { children: O }),
                          ],
                        },
                        T,
                      ),
                    ),
                  ],
                },
                k.label,
              ),
            ),
          }),
          r.jsxs("div", {
            className: "sidebar-user sidebar-user-top",
            children: [
              r.jsx("div", {
                className: "avatar sidebar-avatar",
                children: ((c == null ? void 0 : c.name) || "A")
                  .slice(0, 2)
                  .toUpperCase(),
              }),
              r.jsxs("div", {
                children: [
                  r.jsx("strong", {
                    children: (c == null ? void 0 : c.name) || "Admin",
                  }),
                  r.jsx("span", {
                    children: (c == null ? void 0 : c.role) || "ADMIN",
                  }),
                ],
              }),
              r.jsx("button", {
                className: "sidebar-logout",
                "aria-label": "Logout",
                title: "Logout",
                onClick: _,
                children: r.jsx(Lw, { size: 16 }),
              }),
            ],
          }),
          r.jsxs("button", {
            className: "collapse-control",
            "aria-label": n ? "Expand sidebar" : "Collapse sidebar",
            "aria-expanded": !n,
            onClick: () => a((k) => !k),
            children: [
              n ? r.jsx(kw, { size: 18 }) : r.jsx(bw, { size: 18 }),
              r.jsx("span", { children: "Collapse sidebar" }),
            ],
          }),
        ],
      }),
      o &&
        r.jsx("button", {
          className: "mobile-backdrop",
          "aria-label": "Close navigation",
          onClick: () => l(!1),
        }),
      r.jsxs("main", {
        className: `main-shell ${n ? "sidebar-collapsed" : ""}`,
        children: [
          r.jsxs("header", {
            className: "topbar",
            children: [
              r.jsxs("div", {
                className: "topbar-left",
                children: [
                  r.jsx("button", {
                    className: "icon-btn mobile-menu",
                    "aria-label": "Open navigation",
                    "aria-controls": "primary-navigation",
                    "aria-expanded": o,
                    onClick: () => l(!0),
                    children: r.jsx(Dw, { size: 19 }),
                  }),
                  r.jsxs("div", {
                    className: "breadcrumb",
                    "aria-label": "Breadcrumb",
                    children: [
                      r.jsx("span", { children: "Krishna Facility" }),
                      r.jsx("b", { children: "/" }),
                      r.jsx("strong", { children: N }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className: "top-actions",
                children: [
                  ps(c) || p.length > 1
                    ? r.jsxs("label", {
                        className: "canteen-switcher",
                        children: [
                          r.jsx(du, { size: 16 }),
                          r.jsx("select", {
                            "aria-label": "Active canteen",
                            value: h,
                            onChange: b,
                            children: p.map((k) =>
                              r.jsxs(
                                "option",
                                {
                                  value: k.id,
                                  children: [
                                    k.name,
                                    k.siteName ? ` — ${k.siteName}` : "",
                                  ],
                                },
                                k.id,
                              ),
                            ),
                          }),
                        ],
                      })
                    : r.jsxs("div", {
                        className: "canteen-switcher",
                        children: [
                          r.jsx(du, { size: 16 }),
                          r.jsx("strong", {
                            children:
                              (y == null ? void 0 : y.name) ||
                              "Assigned canteen",
                          }),
                        ],
                      }),
                  r.jsxs("div", {
                    className: "user-chip",
                    "aria-label": `Signed in as ${(c == null ? void 0 : c.name) || "Admin"}, ${(c == null ? void 0 : c.role) || "ADMIN"}`,
                    children: [
                      r.jsx("div", {
                        className: "avatar",
                        children: ((c == null ? void 0 : c.name) || "A")
                          .slice(0, 2)
                          .toUpperCase(),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("strong", {
                            children: (c == null ? void 0 : c.name) || "Admin",
                          }),
                          r.jsx("span", {
                            children: (c == null ? void 0 : c.role) || "ADMIN",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          r.jsx("div", {
            className: "content",
            children: r.jsx(om, {}, h || "no-canteen"),
          }),
        ],
      }),
    ],
  });
}
const ut = (n) => (n == null ? void 0 : n.id) || "",
  Hw = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }),
  Vw = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }),
  Ww = (n) => {
    if (n == null || n === "") return null;
    const a = typeof n == "number" ? n : Number(String(n).trim());
    return Number.isFinite(a) ? a : null;
  },
  Qw = (n) => {
    if (!n) return null;
    const a = n instanceof Date ? n : new Date(n);
    return Number.isNaN(a.getTime()) ? null : a;
  },
  ve = (n) => {
    const a = Ww(n);
    return a === null ? "—" : Hw.format(a);
  },
  bt = ve,
  Kw = (n) => {
    const a = Qw(n);
    return a ? Vw.format(a) : "—";
  },
  ya = Kw,
  Gw = (n) => {
    if (typeof n != "string") return !0;
    const a = n.trim();
    return a
      ? /(prisma|postgres|postgresql|sqlstate|stack trace|node_modules|\bat |\bselect\b.+\bfrom\b|\binsert\b.+\binto\b|\bupdate\b.+\bset\b|\bdelete\b.+\bfrom\b)/i.test(
          a,
        )
      : !0;
  },
  Le = (n) => {
    var c, d;
    const a = (c = n == null ? void 0 : n.response) == null ? void 0 : c.data;
    return (n == null ? void 0 : n.code) === "ERR_NETWORK" ||
      (!(n != null && n.response) && n != null && n.request)
      ? "Unable to reach the server. Please check the backend connection and try again."
      : [
          typeof (a == null ? void 0 : a.message) == "string"
            ? a.message
            : null,
          Array.isArray(a == null ? void 0 : a.details)
            ? (d = a.details.find(
                (p) => typeof (p == null ? void 0 : p.msg) == "string",
              )) == null
              ? void 0
              : d.msg
            : null,
          Array.isArray(a == null ? void 0 : a.errors)
            ? a.errors
                .map((p) => (p == null ? void 0 : p.msg))
                .filter(Boolean)
                .join(", ")
            : null,
        ].find((p) => p && !Gw(p)) || "Something went wrong. Please try again.";
  },
  Yw = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function Xw() {
  const { user: n, login: a } = jt(),
    o = bn(),
    [l, c] = m.useState(""),
    [d, p] = m.useState(""),
    [h, y] = m.useState(!1),
    [v, x] = m.useState(!1),
    [w, E] = m.useState(!1),
    [N, P] = m.useState(""),
    L = m.useMemo(
      () => ({
        email: l.trim()
          ? Yw.test(l.trim())
            ? ""
            : "Enter a valid email address."
          : "Email address is required.",
        password: d
          ? d.length < 8
            ? "Password must be at least 8 characters."
            : ""
          : "Password is required.",
      }),
      [l, d],
    );
  if (n) return r.jsx(On, { to: "/dashboard", replace: !0 });
  const _ = async (b) => {
    if ((b.preventDefault(), x(!0), P(""), !(L.email || L.password))) {
      E(!0);
      try {
        (await a(l.trim(), d), o("/dashboard", { replace: !0 }));
      } catch (k) {
        P(Le(k));
      } finally {
        E(!1);
      }
    }
  };
  return r.jsxs("main", {
    className: "login-page",
    children: [
      r.jsx("section", {
        className: "login-brand",
        "aria-label": "Krishna Facility Canteen Management",
        children: r.jsxs("div", {
          className: "login-brand-inner",
          children: [
            r.jsx("div", {
              className: "hero-mark",
              children: r.jsx($u, { "aria-hidden": "true" }),
            }),
            r.jsx("span", {
              className: "section-kicker light",
              children: "Krishna Facility Canteen Management",
            }),
            r.jsx("h1", {
              children:
                "Simple, reliable canteen operations for Krishna Facility.",
            }),
            r.jsx("p", {
              children:
                "Purchases, kitchen stock, consumption, sales, expenses and reports in one focused workspace.",
            }),
            r.jsxs("div", {
              className: "login-points",
              children: [
                r.jsxs("span", {
                  children: [
                    r.jsx(Ic, { "aria-hidden": "true" }),
                    "Secure administrator access",
                  ],
                }),
                r.jsxs("span", {
                  children: [
                    r.jsx(Ic, { "aria-hidden": "true" }),
                    "Live operational data",
                  ],
                }),
                r.jsxs("span", {
                  children: [
                    r.jsx(Ic, { "aria-hidden": "true" }),
                    "End-to-end canteen workflow",
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      r.jsx("section", {
        className: "login-form-wrap",
        children: r.jsxs("form", {
          className: "login-card",
          onSubmit: _,
          noValidate: !0,
          children: [
            r.jsxs("div", {
              children: [
                r.jsx("span", {
                  className: "section-kicker",
                  children: "Welcome back",
                }),
                r.jsx("h2", { children: "Sign in to your workspace" }),
                r.jsx("p", {
                  children: "Use your Krishna Facility account to continue.",
                }),
              ],
            }),
            N &&
              r.jsxs("div", {
                className: "form-error",
                role: "alert",
                children: [
                  r.jsx(Mu, { size: 17, "aria-hidden": "true" }),
                  r.jsx("span", { children: N }),
                ],
              }),
            r.jsxs("label", {
              htmlFor: "login-email",
              children: [
                "Email address",
                r.jsx("input", {
                  id: "login-email",
                  type: "email",
                  value: l,
                  onChange: (b) => {
                    (c(b.target.value), P(""));
                  },
                  disabled: w,
                  autoComplete: "username",
                  autoFocus: !0,
                  "aria-invalid": v && !!L.email,
                  "aria-describedby":
                    v && L.email ? "login-email-error" : void 0,
                }),
                v &&
                  L.email &&
                  r.jsx("span", {
                    className: "field-error",
                    id: "login-email-error",
                    children: L.email,
                  }),
              ],
            }),
            r.jsxs("label", {
              htmlFor: "login-password",
              children: [
                "Password",
                r.jsxs("div", {
                  className: "password-wrap",
                  children: [
                    r.jsx("input", {
                      id: "login-password",
                      type: h ? "text" : "password",
                      value: d,
                      onChange: (b) => {
                        (p(b.target.value), P(""));
                      },
                      disabled: w,
                      autoComplete: "current-password",
                      "aria-invalid": v && !!L.password,
                      "aria-describedby":
                        v && L.password ? "login-password-error" : void 0,
                    }),
                    r.jsx("button", {
                      type: "button",
                      onClick: () => y((b) => !b),
                      disabled: w,
                      "aria-label": h ? "Hide password" : "Show password",
                      "aria-pressed": h,
                      children: h
                        ? r.jsx(ly, { size: 18 })
                        : r.jsx(Fu, { size: 18 }),
                    }),
                  ],
                }),
                v &&
                  L.password &&
                  r.jsx("span", {
                    className: "field-error",
                    id: "login-password-error",
                    children: L.password,
                  }),
              ],
            }),
            r.jsx("div", {
              style: { textAlign: "right" },
              children: r.jsx(Zt, {
                to: "/forgot-password",
                children: "Forgot password?",
              }),
            }),
            r.jsx("button", {
              className: "btn btn-primary btn-lg login-submit",
              type: "submit",
              disabled: w,
              "aria-busy": w,
              children: w
                ? r.jsxs(r.Fragment, {
                    children: [
                      r.jsx("span", {
                        className: "button-spinner",
                        "aria-hidden": "true",
                      }),
                      "Signing in…",
                    ],
                  })
                : "Sign in",
            }),
          ],
        }),
      }),
    ],
  });
}
function dt({
  eyebrow: n = "Canteen Operations",
  title: a,
  description: o,
  actions: l,
}) {
  return r.jsxs("div", {
    className: "page-title",
    children: [
      r.jsxs("div", {
        children: [
          r.jsx("span", { className: "section-kicker", children: n }),
          r.jsx("h1", { children: a }),
          o && r.jsx("p", { children: o }),
        ],
      }),
      l && r.jsx("div", { className: "button-cluster", children: l }),
    ],
  });
}
function Mn({ children: n }) {
  const a = n == null ? "" : String(n),
    o = a.toUpperCase();
  let l = "neutral";
  return (
    [
      "ACTIVE",
      "SUCCESS",
      "PAID",
      "COMPLETED",
      "APPROVED",
      "ISSUED",
      "IN STOCK",
    ].includes(o)
      ? (l = "success")
      : [
            "PENDING",
            "UNPAID",
            "CONFIRMED",
            "PREPARING",
            "READY",
            "LOW STOCK",
          ].includes(o)
        ? (l = "pending")
        : [
              "CANCELLED",
              "TERMINATED",
              "FAILED",
              "REJECTED",
              "VOID",
              "SUSPENDED",
            ].includes(o)
          ? (l = "critical")
          : ["INACTIVE", "EXPIRED", "REFUNDED"].includes(o) && (l = "warning"),
    r.jsx("span", {
      className: `status-badge badge-${l}`,
      "aria-label": `Status: ${a || "Unknown"}`,
      children: a || "—",
    })
  );
}
function Sn({ label: n = "Loading data…" }) {
  return r.jsxs("div", {
    className: "state-box",
    role: "status",
    "aria-live": "polite",
    children: [
      r.jsx("div", { className: "spinner", "aria-hidden": "true" }),
      r.jsx("span", { children: n }),
    ],
  });
}
function Jw({
  title: n = "Nothing here yet",
  description: a = "There is no data to show.",
}) {
  return r.jsxs("div", {
    className: "empty-state",
    children: [
      r.jsx("div", {
        className: "empty-icon",
        "aria-hidden": "true",
        children: "○",
      }),
      r.jsx("strong", { children: n }),
      r.jsx("span", { children: a }),
    ],
  });
}
function nt({ message: n, onRetry: a }) {
  return r.jsxs("div", {
    className: "empty-state error-state",
    role: "alert",
    children: [
      r.jsx(Uu, { "aria-hidden": "true" }),
      r.jsx("strong", { children: "Couldn’t load this page" }),
      r.jsx("span", { children: n }),
      a &&
        r.jsx("button", {
          type: "button",
          className: "btn",
          onClick: a,
          children: "Try again",
        }),
    ],
  });
}
function $t({
  title: n,
  children: a,
  onClose: o,
  footer: l,
  wide: c = !1,
  variant: d = "drawer",
}) {
  const p = m.useId(),
    h = m.useRef(null),
    y = m.useRef(o);
  return (
    (y.current = o),
    m.useEffect(() => {
      const v = document.activeElement,
        x = h.current;
      if (!x) return;
      const w = () => [
        ...x.querySelectorAll(
          'button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',
        ),
      ];
      (w()[0] || x).focus();
      const E = (N) => {
        var b;
        if (N.key === "Escape") {
          (N.preventDefault(), (b = y.current) == null || b.call(y));
          return;
        }
        if (N.key !== "Tab") return;
        const P = w();
        if (!P.length) {
          (N.preventDefault(), x.focus());
          return;
        }
        const L = P[0],
          _ = P[P.length - 1];
        N.shiftKey && document.activeElement === L
          ? (N.preventDefault(), _.focus())
          : !N.shiftKey &&
            document.activeElement === _ &&
            (N.preventDefault(), L.focus());
      };
      return (
        document.addEventListener("keydown", E),
        () => {
          var N;
          (document.removeEventListener("keydown", E),
            (N = v == null ? void 0 : v.focus) == null || N.call(v));
        }
      );
    }, []),
    r.jsx("div", {
      className: "overlay",
      role: "presentation",
      onMouseDown: (v) => {
        var x;
        return (
          v.target === v.currentTarget &&
          ((x = y.current) == null ? void 0 : x.call(y))
        );
      },
      children: r.jsxs("div", {
        ref: h,
        className: `modal ${c ? "modal-wide" : ""} ${d === "dialog" ? "modal-dialog" : "modal-drawer"}`,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": p,
        tabIndex: -1,
        children: [
          r.jsxs("div", {
            className: "modal-head",
            children: [
              r.jsx("h3", { id: p, children: n }),
              r.jsx("button", {
                type: "button",
                className: "icon-btn",
                onClick: () => {
                  var v;
                  return (v = y.current) == null ? void 0 : v.call(y);
                },
                "aria-label": "Close dialog",
                title: "Close",
                children: r.jsx(Bu, { size: 18, "aria-hidden": "true" }),
              }),
            ],
          }),
          r.jsx("div", { className: "modal-body", children: a }),
          l && r.jsx("div", { className: "modal-footer", children: l }),
        ],
      }),
    })
  );
}
function yy({
  title: n = "Confirm action",
  message: a,
  onCancel: o,
  onConfirm: l,
  confirmLabel: c = "Confirm",
  danger: d = !1,
}) {
  return r.jsx($t, {
    variant: "dialog",
    title: n,
    onClose: o,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("button", {
          type: "button",
          className: "btn",
          onClick: o,
          children: "Back",
        }),
        r.jsx("button", {
          type: "button",
          className: `btn ${d ? "btn-danger" : "btn-primary"}`,
          onClick: l,
          children: c,
        }),
      ],
    }),
    children: r.jsx("p", { className: "dialog-copy", children: a }),
  });
}
function Oe({ label: n, children: a, full: o = !1 }) {
  return r.jsxs("label", {
    className: o ? "full" : "",
    children: [r.jsx("span", { children: n }), a],
  });
}
function gy({
  options: n = [],
  value: a,
  onChange: o,
  placeholder: l = "Search…",
  emptyText: c = "No matching records",
  disabled: d = !1,
}) {
  const [p, h] = m.useState(!1),
    [y, v] = m.useState(""),
    x = m.useRef(null),
    w = n.find((N) => String(N.value) === String(a)),
    E = m.useMemo(() => {
      const N = y.trim().toLowerCase();
      return N
        ? n
            .filter((P) =>
              String(P.label || "")
                .toLowerCase()
                .includes(N),
            )
            .slice(0, 8)
        : [];
    }, [n, y]);
  return (
    m.useEffect(() => {
      const N = (P) => {
        var L;
        ((L = x.current) != null && L.contains(P.target)) || h(!1);
      };
      return (
        document.addEventListener("mousedown", N),
        () => document.removeEventListener("mousedown", N)
      );
    }, []),
    r.jsxs("div", {
      className: "search-select",
      ref: x,
      children: [
        r.jsx("input", {
          disabled: d,
          value: p ? y : (w == null ? void 0 : w.label) || "",
          placeholder: l,
          autoComplete: "off",
          onFocus: () => {
            (v(""), h(!0));
          },
          onChange: (N) => {
            (v(N.target.value), h(!0), a && o(""));
          },
        }),
        p &&
          y.trim() &&
          r.jsx("div", {
            className: "search-select-menu",
            children: E.length
              ? E.map((N) =>
                  r.jsxs(
                    "button",
                    {
                      type: "button",
                      onMouseDown: (P) => P.preventDefault(),
                      onClick: () => {
                        (o(N.value), v(""), h(!1));
                      },
                      children: [
                        r.jsx("strong", { children: N.label }),
                        N.meta && r.jsx("small", { children: N.meta }),
                      ],
                    },
                    N.value,
                  ),
                )
              : r.jsx("div", { className: "search-select-empty", children: c }),
          }),
      ],
    })
  );
}
const zc = console,
  jr = (n, a) =>
    `/reports?from=${encodeURIComponent(n)}&to=${encodeURIComponent(n)}&tab=${encodeURIComponent(a)}`,
  Yt = (n) => Number(n || 0);
function Zw() {
  var b;
  const { ready: n, activeCanteenId: a } = Ou(),
    [o, l] = m.useState(null),
    [c, d] = m.useState(""),
    p = m.useCallback(async () => {
      var k;
      if (a) {
        (d(""), zc.info("Loading dashboard", { activeCanteenId: a }));
        try {
          const T = await pe.get("/reports/dashboard");
          (l(T.data.data),
            zc.info("Dashboard loaded", {
              date: (k = T.data.data) == null ? void 0 : k.today,
            }));
        } catch (T) {
          const O = Le(T);
          (zc.error("Dashboard load failed", { message: O }), d(O));
        }
      }
    }, [a]);
  if (
    (m.useEffect(() => {
      (l(null), n && a && p());
    }, [n, a, p]),
    !n)
  )
    return r.jsx(Sn, { label: "Loading canteen..." });
  if (!a)
    return r.jsx(nt, {
      message: "No active canteen is available for this account.",
    });
  if (c) return r.jsx(nt, { message: c, onRetry: p });
  if (!o) return r.jsx(Sn, {});
  const h = o.summary || {},
    y = o.today,
    v = {
      sales: Yt(h.todaySales) / 100,
      cash: Yt(h.cashSales) / 100,
      company: Yt(h.billToCompanySales) / 100,
      stc: Yt(h.stcSales) / 100,
      expenses: Yt(h.todayExpenses),
      purchases: Yt(h.todayPurchases),
      consumption: Yt(h.todayConsumptionCost),
      stockItems: Yt(h.currentStockItems),
      lowStock: Yt(h.lowStock),
      stockValue: Yt(h.stockValue),
    },
    x = v.sales - v.expenses - v.consumption,
    w = x >= 0 ? "positive" : "negative",
    E = [
      {
        label: "Today Sales",
        value: ve(v.sales),
        icon: Sa,
        to: jr(y, "Daily Sales"),
        detail: "Sales breakdown",
      },
      {
        label: "Net Profit / Loss",
        value: ve(x),
        icon: x >= 0 ? py : fy,
        to: jr(y, "Daily Closing"),
        detail: x >= 0 ? "Profit today" : "Loss today",
        tone: w,
      },
      {
        label: "Manual Expenses",
        value: ve(v.expenses),
        icon: Nl,
        to: jr(y, "Daily Expenses"),
        detail: "Expense entries",
      },
      {
        label: "Purchases",
        value: ve(v.purchases),
        icon: dy,
        to: jr(y, "Purchases"),
        detail: "Purchase receipts",
      },
      {
        label: "Total Stock Value",
        value: ve(v.stockValue),
        icon: Rr,
        to: `/kitchen-stock?date=${encodeURIComponent(y)}`,
        detail: "Current inventory value",
      },
      {
        label: "Consumption Cost",
        value: ve(v.consumption),
        icon: cy,
        to: jr(y, "Daily Consumption"),
        detail: "Consumption details",
      },
      {
        label: "Low Stock",
        value: v.lowStock,
        icon: Uu,
        to: `/kitchen-stock?date=${encodeURIComponent(y)}`,
        detail: "Stock attention",
      },
    ],
    N = [
      { label: "Cash", value: v.cash, tone: "success" },
      { label: "BTC", value: v.company, tone: "primary" },
      { label: "STC (Monthly Payment)", value: v.stc, tone: "warning" },
    ],
    P = [
      { label: "Consumption", value: v.consumption, tone: "primary" },
      { label: "Purchases", value: v.purchases, tone: "warning" },
      { label: "Manual Exp.", value: v.expenses, tone: "critical" },
    ],
    L = Math.max(0, v.stockItems - v.lowStock),
    _ = [
      { label: "Healthy", value: L, display: `${L} items`, tone: "success" },
      {
        label: "Low stock",
        value: v.lowStock,
        display: `${v.lowStock} items`,
        tone: "critical",
      },
    ];
  return r.jsxs("main", {
    className: "dashboard-modern",
    children: [
      r.jsx(dt, {
        title: "Dashboard",
        description: `${((b = o.canteen) == null ? void 0 : b.name) || "Current canteen"} · ${y}`,
      }),
      r.jsx("div", {
        className: "metrics-grid dashboard-kpi-grid",
        children: E.map((k) => r.jsx(eS, { ...k }, k.label)),
      }),
      r.jsxs("section", {
        className: "dashboard-analytics-grid",
        children: [
          r.jsx(Uc, {
            title: "Revenue Mix",
            caption: "Cash, BTC and monthly payment",
            total: ve(v.sales),
            bars: N,
            link: jr(y, "Daily Sales"),
            linkText: "Open sales report",
          }),
          r.jsx(Uc, {
            title: "Cost Split",
            caption: "Operating cost for selected day",
            total: ve(v.expenses + v.purchases + v.consumption),
            bars: P,
            link: jr(y, "Daily Closing"),
            linkText: "Review day book",
          }),
          r.jsx(Uc, {
            title: "Stock Position",
            caption: "Current stock exceptions",
            total: `${v.stockItems} items`,
            bars: _,
            link: `/kitchen-stock?date=${encodeURIComponent(y)}`,
            linkText: "Open current stock",
            kicker: null,
          }),
        ],
      }),
      r.jsxs("section", {
        className: "dashboard-profit-card card",
        children: [
          r.jsxs("div", {
            children: [
              r.jsx("span", {
                className: "section-kicker",
                children: "Financial Pulse",
              }),
              r.jsx("h2", {
                children:
                  x >= 0 ? "Profit trend is positive" : "Loss needs attention",
              }),
              r.jsx("p", {
                children:
                  "Net is calculated from today sales minus manual expenses and consumption cost.",
              }),
            ],
          }),
          r.jsxs("div", {
            className: `dashboard-profit-number ${w}`,
            children: [
              r.jsx("span", { children: "Net Profit / Loss" }),
              r.jsx("strong", { children: ve(x) }),
            ],
          }),
        ],
      }),
    ],
  });
}
function eS({ label: n, value: a, icon: o, to: l, detail: c, tone: d }) {
  return r.jsxs(Zt, {
    className: `card metric-card metric-card-link ${d ? `metric-${d}` : ""}`,
    to: l,
    "aria-label": `${n}: ${a}. ${c}`,
    children: [
      r.jsxs("div", {
        className: "metric-head",
        children: [
          r.jsx("span", { children: n }),
          m.createElement(o, { size: 19, "aria-hidden": !0 }),
        ],
      }),
      r.jsx("strong", { className: "metric-value", children: a }),
      r.jsxs("span", {
        className: "metric-link-copy",
        children: [c, r.jsx(sy, { size: 14, "aria-hidden": "true" })],
      }),
    ],
  });
}
function Uc({
  title: n,
  caption: a,
  total: o,
  bars: l,
  link: c,
  linkText: d,
  kicker: p = "Analytics",
}) {
  const h = Math.max(1, ...l.map((y) => Yt(y.value)));
  return r.jsxs("section", {
    className: "card dashboard-chart-card",
    children: [
      r.jsxs("div", {
        className: "chart-card-head",
        children: [
          r.jsxs("div", {
            children: [
              p && r.jsx("span", { className: "section-kicker", children: p }),
              r.jsx("h2", { children: n }),
              r.jsx("p", { children: a }),
            ],
          }),
          r.jsx("strong", { children: o }),
        ],
      }),
      r.jsx("div", {
        className: "dashboard-bars",
        children: l.map((y) =>
          r.jsxs(
            "div",
            {
              className: "dashboard-bar-row",
              children: [
                r.jsx("span", { children: y.label }),
                r.jsx("div", {
                  children: r.jsx("i", {
                    className: `bar-${y.tone}`,
                    style: {
                      width: `${Math.max(4, (Yt(y.value) / h) * 100)}%`,
                    },
                  }),
                }),
                r.jsx("strong", {
                  children:
                    y.display ??
                    (typeof y.value == "number" ? ve(y.value) : y.value),
                }),
              ],
            },
            y.label,
          ),
        ),
      }),
      r.jsxs(Zt, {
        className: "text-link",
        to: c,
        children: [d, r.jsx(sy, { size: 15 })],
      }),
    ],
  });
}
function Bt({
  columns: n,
  rows: a,
  loading: o,
  emptyTitle: l = "No records found",
  label: c = "Data table",
}) {
  return o
    ? r.jsx(Sn, {})
    : a != null && a.length
      ? r.jsx("div", {
          className: "table-shell",
          role: "region",
          "aria-label": c,
          tabIndex: "0",
          children: r.jsxs("table", {
            children: [
              r.jsx("caption", { className: "sr-only", children: c }),
              r.jsx("thead", {
                children: r.jsx("tr", {
                  children: n.map((d) =>
                    r.jsx("th", { scope: "col", children: d.label }, d.key),
                  ),
                }),
              }),
              r.jsx("tbody", {
                children: a.map((d, p) =>
                  r.jsx(
                    "tr",
                    {
                      children: n.map((h) =>
                        r.jsx(
                          "td",
                          {
                            children: h.render
                              ? h.render(d)
                              : (d[h.key] ?? "—"),
                          },
                          h.key,
                        ),
                      ),
                    },
                    d.id || p,
                  ),
                ),
              }),
            ],
          }),
        })
      : r.jsx(Jw, {
          title: l,
          description: "Try creating a record or changing your filters.",
        });
}
const Ln = console,
  $c = [
    "Daily Closing",
    "Stock Movement",
    "Purchases",
    "Supplier Purchases",
    "Gas Details",
    "Daily Consumption",
    "Daily Sales",
    "Daily Expenses",
    "Stock Adjustments",
  ],
  ds = (n) => Number(n || 0),
  Ut = (n) => ds(n).toLocaleString(void 0, { maximumFractionDigits: 3 }),
  Sh = [{ key: "date", label: "Date" }];
function tS() {
  const { user: n } = jt(),
    a = Ct(),
    [o] = Nu(),
    l = ["ADMIN", "MASTER_ADMIN"].includes(n == null ? void 0 : n.role),
    c = new Date().toISOString().slice(0, 10),
    d = `${c.slice(0, 8)}01`,
    p = o.get("from") || d,
    h = o.get("to") || c,
    y = o.get("tab"),
    v = { from: p, to: h, scope: "selected" },
    [x, w] = m.useState(v),
    [E, N] = m.useState(v),
    [P, L] = m.useState(null),
    [_, b] = m.useState($c.includes(y) ? y : $c[0]),
    [k, T] = m.useState(!0),
    [O, A] = m.useState(""),
    [z, U] = m.useState(""),
    [Y, le] = m.useState(""),
    [ae, ce] = m.useState(1),
    [Z, ue] = m.useState(10),
    V = m.useCallback(async () => {
      var F;
      (T(!0),
        A(""),
        Ln.info("Loading operational reports", {
          from: E.from,
          to: E.to,
          scope: E.scope,
        }));
      try {
        const J = await pe.get("/reports/operational", {
          params: {
            from: E.from,
            to: E.to,
            ...(l && E.scope === "all" ? { scope: "all" } : {}),
          },
        });
        (L(J.data.data),
          Ln.info("Operational reports loaded", {
            scope: (F = J.data.data) == null ? void 0 : F.scope,
          }));
      } catch (J) {
        const se = Le(J);
        (Ln.error("Operational reports load failed", { message: se }), A(se));
      } finally {
        T(!1);
      }
    }, [E, l]);
  m.useEffect(() => {
    V();
  }, [V]);
  const G = async (F) => {
      var J, se;
      (U(F),
        Ln.info("Downloading operational report export", {
          type: F,
          from: E.from,
          to: E.to,
        }));
      try {
        const de = await pe.get("/reports/operational/export", {
            params: { from: E.from, to: E.to, type: F },
            responseType: "blob",
          }),
          Ee =
            ((J = (de.headers["content-disposition"] || "").match(
              /filename="?([^";]+)"?/i,
            )) == null
              ? void 0
              : J[1]) || `${F}-${E.from}-to-${E.to}.xlsx`,
          Ke = URL.createObjectURL(de.data),
          Re = document.createElement("a");
        ((Re.href = Ke),
          (Re.download = Ee),
          document.body.appendChild(Re),
          Re.click(),
          Re.remove(),
          URL.revokeObjectURL(Ke),
          Ln.info("Operational report export downloaded", {
            type: F,
            fileName: Ee,
          }),
          a("Excel export downloaded", "success"));
      } catch (de) {
        let Ce = Le(de);
        if (((se = de.response) == null ? void 0 : se.data) instanceof Blob)
          try {
            Ce = JSON.parse(await de.response.data.text()).message || Ce;
          } catch (Ee) {
            Ln.error("Operational report export error blob parse failed", {
              type: F,
              message: Le(Ee),
            });
          }
        (Ln.error("Operational report export failed", { type: F, message: Ce }),
          a(Ce, "error"));
      } finally {
        U("");
      }
    },
    Q = (F) => {
      if (
        (F.preventDefault(),
        Ln.info("Applying report filters", x),
        x.from > x.to)
      ) {
        (Ln.error("Invalid report filter range", x),
          A("From date cannot be after To date."));
        return;
      }
      (ce(1), N({ ...x }));
    },
    ee = m.useMemo(() => sS(P || {}), [P]),
    X = ee[_] || { rows: [], cols: [] },
    q = m.useMemo(() => nS(X.rows, Y), [X.rows, Y]),
    W = Math.max(1, Math.ceil(q.length / Z)),
    C = Math.min(ae, W),
    S = m.useMemo(() => q.slice((C - 1) * Z, C * Z), [q, C, Z]);
  if (
    (m.useEffect(() => {
      ce(1);
    }, [_, Y, Z]),
    m.useEffect(() => {
      ae > W && ce(W);
    }, [ae, W]),
    k && !P)
  )
    return r.jsx(Sn, { label: "Loading reports..." });
  if (O && !P) return r.jsx(nt, { message: O, onRetry: V });
  const j = (P == null ? void 0 : P.summary) || {},
    $ = ds(j.sales) / 100 - ds(j.manualExpenses) - ds(j.consumptionCost);
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Operational Reports",
        description:
          "Canteen reports based on daily sales, purchases, kitchen stock, consumption, gas and expenses.",
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: V,
              disabled: k,
              children: [
                r.jsx(Ot, { size: 16 }),
                k ? "Refreshing..." : "Refresh",
              ],
            }),
            r.jsxs("button", {
              className: "btn",
              onClick: () => G("daily_sales_expense"),
              disabled: !!z,
              children: [
                r.jsx(jh, { size: 16 }),
                z === "daily_sales_expense"
                  ? "Preparing..."
                  : "Sales & Expense Excel",
              ],
            }),
            r.jsxs("button", {
              className: "btn btn-primary",
              onClick: () => G("stock_consumption"),
              disabled: !!z,
              children: [
                r.jsx(jh, { size: 16 }),
                z === "stock_consumption"
                  ? "Preparing..."
                  : "Stock Consumption Excel",
              ],
            }),
          ],
        }),
      }),
      r.jsx("section", {
        className: "card report-filter-card",
        children: r.jsxs("form", {
          className: "report-filter",
          onSubmit: Q,
          children: [
            r.jsxs("div", {
              className: "report-filter-title",
              children: [
                r.jsx(Iu, { size: 18 }),
                r.jsxs("div", {
                  children: [
                    r.jsx("strong", { children: "Report period" }),
                    r.jsx("span", {
                      children: "Choose the dates you want to review.",
                    }),
                  ],
                }),
              ],
            }),
            r.jsxs("label", {
              children: [
                r.jsx("span", { children: "From" }),
                r.jsx("input", {
                  required: !0,
                  type: "date",
                  value: x.from,
                  onChange: (F) => w((J) => ({ ...J, from: F.target.value })),
                }),
              ],
            }),
            r.jsxs("label", {
              children: [
                r.jsx("span", { children: "To" }),
                r.jsx("input", {
                  required: !0,
                  type: "date",
                  value: x.to,
                  onChange: (F) => w((J) => ({ ...J, to: F.target.value })),
                }),
              ],
            }),
            l &&
              r.jsxs("label", {
                children: [
                  r.jsx("span", { children: "Canteens" }),
                  r.jsxs("select", {
                    value: x.scope,
                    onChange: (F) =>
                      w((J) => ({ ...J, scope: F.target.value })),
                    children: [
                      r.jsx("option", {
                        value: "selected",
                        children: "Selected canteen",
                      }),
                      r.jsx("option", {
                        value: "all",
                        children: "All canteens",
                      }),
                    ],
                  }),
                ],
              }),
            r.jsx("button", {
              className: "btn btn-primary report-apply-btn",
              disabled: k,
              children: "Apply",
            }),
          ],
        }),
      }),
      O && r.jsx("div", { className: "alert alert-error", children: O }),
      r.jsxs("div", {
        className: "metrics-grid compact-metrics report-metrics",
        children: [
          r.jsx(ls, {
            icon: oy,
            label: "Sales",
            value: ve(j.sales),
            meta: `${ve(j.cashSales)} cash - ${ve(j.billToCompany)} company`,
          }),
          r.jsx(ls, {
            icon: $ >= 0 ? py : fy,
            label: "Net Profit / Loss",
            value: ve($),
            meta: "Sales - manual expenses - consumption cost",
            tone: $ >= 0 ? "positive" : "negative",
          }),
          r.jsx(ls, {
            icon: Nl,
            label: "Manual Expenses",
            value: ve(j.manualExpenses),
            meta: "Used in Day Book totals",
          }),
          r.jsx(ls, {
            icon: dy,
            label: "Purchases",
            value: ve(j.purchases),
            meta: "Completed purchase value",
          }),
          r.jsx(ls, {
            icon: Rr,
            label: "Total Stock Value",
            value: ve(j.stockValue),
            meta: "Current inventory value",
          }),
          r.jsx(ls, {
            icon: Sa,
            label: "Consumption Cost",
            value: ve(j.consumptionCost),
            meta: "Operational cost from consumed stock",
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card section-space report-results-card",
        children: [
          r.jsx("div", {
            className: "report-tabbar",
            children: $c.map((F) =>
              r.jsx(
                "button",
                {
                  type: "button",
                  className: `btn ${_ === F ? "btn-primary" : ""}`,
                  onClick: () => b(F),
                  children: F,
                },
                F,
              ),
            ),
          }),
          r.jsxs("div", {
            className: "card-head report-results-head",
            children: [
              r.jsxs("div", {
                children: [
                  r.jsx("span", {
                    className: "section-kicker",
                    children:
                      (P == null ? void 0 : P.scope) === "ALL_CANTEENS"
                        ? "All canteens"
                        : "Selected canteen",
                  }),
                  r.jsx("h2", { children: _ }),
                  _ === "Daily Expenses" &&
                    r.jsx("p", {
                      children:
                        "Manual expenses only. Consumption cost is reported separately to avoid double-counting.",
                    }),
                ],
              }),
              r.jsxs("span", {
                className: "record-count",
                children: [q.length, " records"],
              }),
            ],
          }),
          r.jsxs("div", {
            className: "report-table-toolbar",
            children: [
              r.jsxs("div", {
                className: "search-box report-search",
                children: [
                  r.jsx(or, { size: 17 }),
                  r.jsx("input", {
                    "aria-label": `Search ${_}`,
                    placeholder: `Search ${_.toLowerCase()}`,
                    value: Y,
                    onChange: (F) => le(F.target.value),
                  }),
                ],
              }),
              r.jsxs("label", {
                className: "report-page-size",
                children: [
                  r.jsx("span", { children: "Rows" }),
                  r.jsxs("select", {
                    value: Z,
                    onChange: (F) => ue(Number(F.target.value)),
                    children: [
                      r.jsx("option", { value: 10, children: "10" }),
                      r.jsx("option", { value: 25, children: "25" }),
                      r.jsx("option", { value: 50, children: "50" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          r.jsx(Bt, {
            columns: X.cols,
            rows: S,
            emptyTitle: "No report rows found",
          }),
          r.jsx(rS, {
            page: C,
            totalPages: W,
            total: q.length,
            pageSize: Z,
            onPage: ce,
          }),
        ],
      }),
    ],
  });
}
function ls({ icon: n, label: a, value: o, meta: l, tone: c }) {
  return r.jsxs("div", {
    className: `card metric-card report-metric ${c ? `metric-${c}` : ""}`,
    children: [
      r.jsxs("div", {
        className: "metric-head",
        children: [
          r.jsx("span", { children: a }),
          r.jsx("span", {
            className: "metric-icon",
            children: m.createElement(n, { size: 16 }),
          }),
        ],
      }),
      r.jsx("strong", { className: "metric-value", children: o }),
      r.jsx("span", { className: "metric-meta", children: l }),
    ],
  });
}
function nS(n, a) {
  const o = a.trim().toLowerCase();
  return o
    ? n.filter((l) =>
        Object.values(l || {}).some((c) =>
          String(c ?? "")
            .toLowerCase()
            .includes(o),
        ),
      )
    : n;
}
function rS({ page: n, totalPages: a, total: o, pageSize: l, onPage: c }) {
  const d = o ? (n - 1) * l + 1 : 0,
    p = Math.min(o, n * l);
  return r.jsxs("div", {
    className: "report-pagination",
    children: [
      r.jsxs("span", { children: [d, "-", p, " of ", o] }),
      r.jsxs("div", {
        children: [
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n <= 1,
            onClick: () => c(n - 1),
            children: "Previous",
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n >= a,
            onClick: () => c(n + 1),
            children: "Next",
          }),
        ],
      }),
    ],
  });
}
function sS(n) {
  const a = { key: "canteenName", label: "Canteen" },
    o = (l) => (n.scope === "ALL_CANTEENS" ? [...Sh, a, ...l] : [...Sh, ...l]);
  return {
    "Daily Closing": {
      rows: n.closing || [],
      cols: o([
        { key: "itemName", label: "Item" },
        { key: "opening", label: "Opening", render: (l) => Ut(l.opening) },
        { key: "received", label: "Received", render: (l) => Ut(l.received) },
        { key: "consumed", label: "Consumed", render: (l) => Ut(l.consumed) },
        {
          key: "adjustment",
          label: "Adjustment",
          render: (l) => Ut(l.adjustment),
        },
        {
          key: "closing",
          label: "Closing",
          render: (l) =>
            r.jsxs("strong", { children: [Ut(l.closing), " ", l.unit] }),
        },
      ]),
    },
    "Stock Movement": {
      rows: n.stockMovements || [],
      cols: o([
        { key: "itemName", label: "Item" },
        { key: "type", label: "Movement" },
        {
          key: "quantity",
          label: "Quantity",
          render: (l) => `${Ut(l.quantity)} ${l.unit || ""}`,
        },
        { key: "note", label: "Reference / Notes" },
      ]),
    },
    Purchases: {
      rows: n.purchases || [],
      cols: o([
        { key: "purchaseNo", label: "Purchase No." },
        { key: "supplier", label: "Supplier" },
        { key: "invoiceNo", label: "Invoice No." },
        { key: "total", label: "Grand Total", render: (l) => ve(l.total) },
        { key: "amountPaid", label: "Paid", render: (l) => ve(l.amountPaid) },
        { key: "balanceDue", label: "Due", render: (l) => ve(l.balanceDue) },
        { key: "status", label: "Status" },
      ]),
    },
    "Supplier Purchases": {
      rows: n.supplierPurchases || [],
      cols: [
        { key: "supplier", label: "Supplier" },
        { key: "purchases", label: "Purchases" },
        { key: "total", label: "Purchase Value", render: (l) => ve(l.total) },
        {
          key: "balanceDue",
          label: "Balance Due",
          render: (l) => ve(l.balanceDue),
        },
      ],
    },
    "Gas Details": {
      rows: n.gas || [],
      cols: o([
        { key: "direction", label: "Movement" },
        {
          key: "quantity",
          label: "Quantity",
          render: (l) => `${Ut(l.quantity)} ${l.unit || ""}`,
        },
        { key: "rate", label: "Rate", render: (l) => ve(l.rate) },
        { key: "amount", label: "Amount", render: (l) => ve(l.amount) },
        { key: "reference", label: "Reference" },
      ]),
    },
    "Daily Consumption": {
      rows: n.consumption || [],
      cols: o([
        { key: "itemName", label: "Item" },
        { key: "rate", label: "Rate", render: (l) => ve(l.rate) },
        { key: "aQty", label: "A Qty", render: (l) => Ut(l.aQty) },
        { key: "aAmount", label: "A Amount", render: (l) => ve(l.aAmount) },
        { key: "bQty", label: "B Qty", render: (l) => Ut(l.bQty) },
        { key: "bAmount", label: "B Amount", render: (l) => ve(l.bAmount) },
        { key: "cQty", label: "C Qty", render: (l) => Ut(l.cQty) },
        { key: "cAmount", label: "C Amount", render: (l) => ve(l.cAmount) },
        { key: "totalQty", label: "Total Qty", render: (l) => Ut(l.totalQty) },
        {
          key: "totalAmount",
          label: "Total Cost",
          render: (l) => r.jsx("strong", { children: ve(l.totalAmount) }),
        },
      ]),
    },
    "Daily Sales": {
      rows: n.sales || [],
      cols: o([
        { key: "category", label: "Category" },
        {
          key: "rate",
          label: "Rate",
          render: (l) => (l.rate == null ? "-" : ve(ds(l.rate) / 100)),
        },
        {
          key: "quantity",
          label: "Qty",
          render: (l) => (l.quantity == null ? "-" : Ut(l.quantity)),
        },
        {
          key: "amount",
          label: "Amount",
          render: (l) => ve(ds(l.amount) / 100),
        },
        {
          key: "channel",
          label: "Payment Mode",
          render: (l) =>
            l.channel === "BILL_TO_COMPANY"
              ? "BTC"
              : l.channel === "STC"
                ? "STC (Monthly Payment)"
                : "Cash",
        },
      ]),
    },
    "Daily Expenses": {
      rows: n.expenses || [],
      cols: o([
        { key: "category", label: "Category" },
        { key: "amount", label: "Amount", render: (l) => ve(l.amount) },
        { key: "paymentMode", label: "Payment Mode" },
        { key: "reference", label: "Reference" },
        { key: "status", label: "Status" },
      ]),
    },
    "Stock Adjustments": {
      rows: n.adjustments || [],
      cols: o([
        { key: "itemName", label: "Item" },
        { key: "direction", label: "Direction" },
        {
          key: "quantity",
          label: "Quantity",
          render: (l) => `${Ut(l.quantity)} ${l.unit || ""}`,
        },
        { key: "reason", label: "Reason" },
        { key: "notes", label: "Notes" },
      ]),
    },
  };
}
const bh = console,
  kh = () => new Date().toISOString().slice(0, 10),
  Ch = () => {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
  };
function aS() {
  const [n, a] = m.useState({ from: Ch(), to: kh() }),
    [o, l] = m.useState({ from: Ch(), to: kh() }),
    [c, d] = m.useState(null),
    [p, h] = m.useState(!0),
    [y, v] = m.useState(""),
    x = async () => {
      (h(!0), v(""), bh.info("Loading Day Book"));
      try {
        const N = await pe.get("/reports/day-book", { params: o });
        d(N.data.data);
      } catch (N) {
        (bh.error("Day Book failed", { message: Le(N) }), v(Le(N)));
      } finally {
        h(!1);
      }
    };
  if (
    (m.useEffect(() => {
      x();
    }, [o.from, o.to]),
    p && !c)
  )
    return r.jsx(Sn, { label: "Loading Day Book…" });
  if (y && !c) return r.jsx(nt, { message: y, onRetry: x });
  const w = (c == null ? void 0 : c.summary) || {},
    E = (c == null ? void 0 : c.rows) || [];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Day Book",
        description:
          "Daily consolidated receipts/sales versus actual manual expenses. Consumption cost is shown separately and never double-counted.",
        actions: r.jsxs("button", {
          className: "btn",
          onClick: x,
          children: [r.jsx(Ot, { size: 16 }), "Refresh"],
        }),
      }),
      r.jsx("section", {
        className: "card report-filter-card",
        children: r.jsxs("form", {
          className: "report-filter",
          onSubmit: (N) => {
            if ((N.preventDefault(), n.from > n.to)) {
              v("From date cannot be after To date.");
              return;
            }
            l({ ...n });
          },
          children: [
            r.jsxs("div", {
              className: "report-filter-title",
              children: [
                r.jsx(ay, { size: 18 }),
                r.jsxs("div", {
                  children: [
                    r.jsx("strong", { children: "Day Book period" }),
                    r.jsx("span", {
                      children: "Choose the operational date range.",
                    }),
                  ],
                }),
              ],
            }),
            r.jsxs("label", {
              children: [
                r.jsx("span", { children: "From" }),
                r.jsx("input", {
                  type: "date",
                  value: n.from,
                  onChange: (N) => a((P) => ({ ...P, from: N.target.value })),
                }),
              ],
            }),
            r.jsxs("label", {
              children: [
                r.jsx("span", { children: "To" }),
                r.jsx("input", {
                  type: "date",
                  value: n.to,
                  onChange: (N) => a((P) => ({ ...P, to: N.target.value })),
                }),
              ],
            }),
            r.jsx("button", {
              className: "btn btn-primary",
              children: "Apply",
            }),
          ],
        }),
      }),
      y && r.jsx("div", { className: "alert error", children: y }),
      r.jsxs("div", {
        className: "metrics-grid metrics-four compact-metrics report-metrics",
        children: [
          r.jsx(Qo, {
            icon: Sa,
            label: "Total Sales / Receipts",
            value: ve(Number(w.sales || 0) / 100),
            meta: `Cash ${ve(Number(w.cash || 0) / 100)} · BTC ${ve(Number(w.billToCompany || 0) / 100)} ? STC ${ve(Number(w.stc || 0) / 100)}`,
          }),
          r.jsx(Qo, {
            icon: Nl,
            label: "Manual Expenses",
            value: ve(w.manualExpenses),
            meta: "Actual Day Book expense entries",
          }),
          r.jsx(Qo, {
            icon: Sa,
            label: "Net Position",
            value: ve(Number(w.netCashPosition || 0) / 100),
            meta: "Sales minus manual expenses",
          }),
          r.jsx(Qo, {
            icon: Rr,
            label: "Consumption Cost",
            value: ve(w.consumptionCost),
            meta: "Operational stock cost · excluded from net",
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card table-wrap",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("span", {
                className: "section-kicker",
                children: "Daily register",
              }),
              r.jsx("h2", { children: "Receipts and expenses" }),
              r.jsx("p", { children: c == null ? void 0 : c.accountingNote }),
            ],
          }),
          r.jsxs("table", {
            children: [
              r.jsx("thead", {
                children: r.jsxs("tr", {
                  children: [
                    r.jsx("th", { children: "Date" }),
                    r.jsx("th", { children: "Cash / Employee" }),
                    r.jsx("th", { children: "BTC" }),
                    r.jsx("th", { children: "STC (Monthly Payment)" }),
                    r.jsx("th", { children: "Total Sales" }),
                    r.jsx("th", { children: "Manual Expenses" }),
                    r.jsx("th", { children: "Net Position" }),
                    r.jsx("th", { children: "Consumption Cost*" }),
                  ],
                }),
              }),
              r.jsx("tbody", {
                children: E.map((N) =>
                  r.jsxs(
                    "tr",
                    {
                      children: [
                        r.jsx("td", {
                          children: r.jsx("strong", { children: N.date }),
                        }),
                        r.jsx("td", {
                          children: ve(Number(N.cash || 0) / 100),
                        }),
                        r.jsx("td", {
                          children: ve(Number(N.billToCompany || 0) / 100),
                        }),
                        r.jsx("td", { children: ve(Number(N.stc || 0) / 100) }),
                        r.jsx("td", {
                          children: r.jsx("strong", {
                            children: ve(Number(N.sales || 0) / 100),
                          }),
                        }),
                        r.jsx("td", { children: r.jsx(oS, { row: N }) }),
                        r.jsx("td", {
                          children: r.jsx("strong", {
                            children: ve(Number(N.netCashPosition || 0) / 100),
                          }),
                        }),
                        r.jsx("td", { children: ve(N.consumptionCost) }),
                      ],
                    },
                    N.date,
                  ),
                ),
              }),
            ],
          }),
          !E.length &&
            r.jsx("div", {
              className: "report-empty",
              children: "No Day Book activity for this period.",
            }),
          r.jsx("p", {
            className: "muted section-space",
            children:
              "* Consumption Cost is an operational stock-cost view only. It is not added to Manual Expenses in Day Book financial totals.",
          }),
        ],
      }),
    ],
  });
}
function oS({ row: n }) {
  var a;
  return r.jsxs("div", {
    children: [
      r.jsx("strong", { children: ve(n.manualExpenses) }),
      ((a = n.expenses) == null ? void 0 : a.length) > 0 &&
        r.jsx("div", {
          className: "muted",
          children: n.expenses.map((o, l) =>
            r.jsxs(
              "span",
              { children: [l ? " · " : "", o.category, ": ", ve(o.amount)] },
              l,
            ),
          ),
        }),
    ],
  });
}
function Qo({ icon: n, label: a, value: o, meta: l }) {
  return r.jsxs("div", {
    className: "card metric-card report-metric",
    children: [
      r.jsxs("div", {
        className: "metric-head",
        children: [
          r.jsx("span", { children: a }),
          r.jsx("span", { className: "metric-icon", children: r.jsx(n, {}) }),
        ],
      }),
      r.jsx("strong", { className: "metric-value", children: o }),
      r.jsx("span", { className: "metric-meta", children: l }),
    ],
  });
}
function lS() {
  return r.jsxs("div", {
    className: "not-found",
    children: [
      r.jsx("span", { children: "404" }),
      r.jsx("h1", { children: "Page not found" }),
      r.jsx("p", {
        children:
          "The page you requested does not exist in this Phase-1 application.",
      }),
      r.jsx(Zt, {
        className: "btn btn-primary",
        to: "/dashboard",
        children: "Back to Dashboard",
      }),
    ],
  });
}
const ba = (n) =>
  Object.fromEntries(
    Object.entries(n).map(([a, o]) => [
      a,
      typeof o == "string"
        ? ["phone", "mobile"].includes(a)
          ? o.trim().replace(/^\+91/, "")
          : o.trim()
        : o,
    ]),
  );
function iS(n, a) {
  const o = ba(a),
    l = {},
    c =
      n === "canteen"
        ? {
            name: [2, 120],
            siteName: [1, 160],
            address: [0, 300],
            city: [0, 100],
            state: [0, 100],
          }
        : n === "manager"
          ? { name: [2, 80], email: [1, 160] }
          : {
              name: [2, 100],
              employeeId: [2, 50],
              email: [0, 160],
              department: [0, 80],
              designation: [0, 80],
            };
  for (const [p, [h, y]] of Object.entries(c))
    ((o[p] || "").length < h || (o[p] || "").length > y) &&
      (l[p] = h
        ? "Enter " + h + " to " + y + " characters."
        : "Use at most " + y + " characters.");
  o.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email) &&
    (l.email = "Enter a valid email address.");
  for (const p of ["phone", "mobile"])
    o[p] &&
      !/^[6-9]\d{9}$/.test(o[p]) &&
      (l[p] =
        "Enter a 10-digit Indian mobile number, optionally prefixed with +91.");
  return (
    o.pincode &&
      !/^[1-9]\d{5}$/.test(o.pincode) &&
      (l.pincode = "Enter a valid six-digit pincode."),
    o.joinedAt &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(o.joinedAt) ||
        !Number.isFinite(Date.parse(o.joinedAt)) ||
        new Date(o.joinedAt).toISOString().slice(0, 10) !== o.joinedAt) &&
      (l.joinedAt = "Enter a valid calendar date."),
    (n === "manager"
      ? ["ACTIVE", "INACTIVE", "SUSPENDED"]
      : n === "staff"
        ? ["ACTIVE", "INACTIVE", "ON_LEAVE"]
        : ["ACTIVE", "INACTIVE"]
    ).includes(o.status) || (l.status = "Select a valid status."),
    l
  );
}
function qu(n, a) {
  var p, h;
  const o = console,
    l = (p = n == null ? void 0 : n.response) == null ? void 0 : p.data,
    c = l == null ? void 0 : l.details,
    d = Object.fromEntries(
      (Array.isArray(c) ? c : [])
        .filter((y) => y.field)
        .map((y) => [y.field, y.message]),
    );
  return (
    ((h = n == null ? void 0 : n.response) == null ? void 0 : h.status) ===
      409 &&
      !Object.keys(d).length &&
      (d[
        a === "manager"
          ? "email"
          : a === "staff"
            ? "employeeId"
            : "managerUserId"
      ] = l.message),
    Object.keys(d).length
      ? o.error("Server rejected form fields", {
          kind: a,
          fields: Object.keys(d),
        })
      : o.info("Server error has no field details", { kind: a }),
    d
  );
}
const xy = m.createContext({}),
  Eh = console;
function Hu({
  kind: n,
  values: a,
  onSubmit: o,
  children: l,
  serverErrors: c = {},
  ...d
}) {
  const [p, h] = m.useState({}),
    y = m.useRef(null);
  return (
    m.useEffect(() => {
      var x, w;
      const v = Object.keys(c)[0];
      v &&
        ((w = (x = y.current) == null ? void 0 : x.elements.namedItem(v)) ==
          null ||
          w.focus());
    }, [c]),
    r.jsx(xy.Provider, {
      value: { ...p, ...c },
      children: r.jsx("form", {
        ref: y,
        ...d,
        noValidate: !0,
        onSubmit: (v) => {
          var w;
          const x = iS(n, a);
          for (const E of v.currentTarget.querySelectorAll("select[name]"))
            a[E.name] &&
              !Array.from(E.options).some(
                (N) => N.value === a[E.name] && !N.disabled,
              ) &&
              (x[E.name] = "Select an available record.");
          if ((h(x), Object.keys(x).length)) {
            (v.preventDefault(),
              Eh.error("Form validation failed", {
                kind: n,
                fields: Object.keys(x),
              }),
              (w = v.currentTarget.elements.namedItem(Object.keys(x)[0])) ==
                null || w.focus());
            return;
          }
          (Eh.info("Form validation passed", { kind: n }), o(v));
        },
        children: l,
      }),
    })
  );
}
function We({ label: n, children: a, full: o = !1 }) {
  var p;
  const l = m.useContext(xy),
    c = (Array.isArray(a) ? a : [a]).find((h) => {
      var y;
      return (y = h == null ? void 0 : h.props) == null ? void 0 : y.name;
    }),
    d = l[(p = c == null ? void 0 : c.props) == null ? void 0 : p.name];
  return r.jsxs("label", {
    className: o ? "full" : "",
    children: [
      r.jsx("span", { children: n }),
      a,
      d &&
        r.jsx("small", { className: "form-error", role: "alert", children: d }),
    ],
  });
}
function pn() {
  const n = m.useRef(!1);
  return m.useCallback(async (a) => {
    if (n.current) return { skipped: !0 };
    n.current = !0;
    try {
      return { skipped: !1, value: await a() };
    } finally {
      n.current = !1;
    }
  }, []);
}
const Ko = {
    name: "",
    siteName: "",
    address: "",
    pincode: "",
    city: "",
    state: "",
    status: "ACTIVE",
    managerUserId: "",
  },
  Bc = (n) => {
    var a, o, l, c, d, p;
    return (
      ((o = (a = n == null ? void 0 : n.response) == null ? void 0 : a.data) ==
      null
        ? void 0
        : o.message) ||
      ((p =
        (d =
          (c =
            (l = n == null ? void 0 : n.response) == null ? void 0 : l.data) ==
          null
            ? void 0
            : c.errors) == null
          ? void 0
          : d.map) == null
        ? void 0
        : p.call(d, (h) => h.msg).join(", ")) ||
      (n == null ? void 0 : n.message) ||
      "Request failed"
    );
  };
function cS() {
  const [n, a] = m.useState({}),
    o = pn(),
    l = bn(),
    c = Dt(),
    d = m.useRef(0),
    p = console,
    { user: h } = jt(),
    y = ps(h),
    v = Ct(),
    [x, w] = m.useState([]),
    [E, N] = m.useState([]),
    [P, L] = m.useState(!0),
    [_, b] = m.useState(""),
    [k, T] = m.useState(!1),
    [O, A] = m.useState(null),
    [z, U] = m.useState(Ko),
    [Y, le] = m.useState(!1),
    ae = m.useCallback(async () => {
      (L(!0), b(""));
      try {
        const [Q, ee] = await Promise.all([
          sr.list(),
          y
            ? sr.eligibleUsers()
            : Promise.resolve({ data: { data: { users: [] } } }),
        ]);
        (w(Q.data.data.canteens || []), N(ee.data.data.users || []));
      } catch (Q) {
        b(Bc(Q));
      } finally {
        L(!1);
      }
    }, [y]);
  (m.useEffect(() => {
    ae();
  }, [ae]),
    m.useEffect(() => {
      if (
        new URLSearchParams(c.search).get("resumeCanteen") === "1" &&
        h != null &&
        h.id
      ) {
        const Q = ul(h.id);
        (Q && (U({ ...Ko, ...Q }), A(null), T(!0)),
          l("/canteens", { replace: !0 }));
      }
    }, [c.search, h == null ? void 0 : h.id, l]),
    m.useEffect(() => {
      k && !O && h != null && h.id && ru(h.id, z);
    }, [k, O, h == null ? void 0 : h.id, z]));
  const ce = () => {
      if (!ru(h.id, z)) {
        v(
          "Unable to preserve the draft. Please enable session storage.",
          "error",
        );
        return;
      }
      l("/managers?createManager=1&returnTo=canteen");
    },
    Z = (Q = null) => {
      (d.current++,
        a({}),
        A(Q),
        U(
          Q
            ? {
                ...Ko,
                name: Q.name || "",
                siteName: Q.siteName || Q.location || "",
                address: Q.address || "",
                pincode: Q.pincode || "",
                city: Q.city || "",
                state: Q.state || "",
                status: Q.status || "ACTIVE",
                managerUserId: Q.managerUserId || "",
              }
            : { ...Ko, ...ul(h == null ? void 0 : h.id) },
        ),
        T(!0));
    },
    ue = async (Q) => {
      var C;
      const ee = ++d.current,
        X = String(Q || "")
          .replace(/\D/g, "")
          .slice(0, 6);
      if ((U((S) => ({ ...S, pincode: X })), !/^[1-9]\d{5}$/.test(X))) return;
      const q = z.city,
        W = z.state;
      try {
        const S = await sr.lookupPincode(X),
          j = ((C = S.data) == null ? void 0 : C.data) || {};
        if (ee !== d.current) return;
        (U(($) =>
          $.pincode !== X
            ? $
            : {
                ...$,
                city: ($.city === q && j.city) || $.city,
                state: ($.state === W && j.state) || $.state,
              },
        ),
          p.info("Pincode lookup completed"));
      } catch {
        if (ee !== d.current) return;
        (p.error("Pincode lookup failed"),
          v(
            "Pincode lookup unavailable. Enter city and state manually.",
            "warning",
          ));
      }
    },
    V = async (Q) => {
      (Q.preventDefault(),
        await o(async () => {
          var X, q, W;
          const ee = console;
          (a({}), le(!0));
          try {
            const C = {
              ...ba(z),
              companyName: "Krishna Facility",
              location: z.siteName.trim(),
            };
            let S;
            O
              ? (delete C.managerName,
                delete C.managerMobile,
                delete C.managerEmail,
                (S = await sr.update(ut(O), C)))
              : (S = await sr.create(C));
            const j =
              (q = (X = S.data) == null ? void 0 : X.data) == null
                ? void 0
                : q.onboardingEmail;
            ((j == null ? void 0 : j.sent) === !1 && !j.skipped
              ? (ee.error("Canteen onboarding email failed", {
                  message: j.message,
                }),
                v(
                  "Canteen created, but email failed: " +
                    (j.message || "Contact your administrator."),
                  "warning",
                ))
              : (ee.info("Canteen saved", {
                  emailSent: j == null ? void 0 : j.sent,
                }),
                v(
                  ((W = S.data) == null ? void 0 : W.message) ||
                    (O ? "Canteen updated" : "Canteen created"),
                  "success",
                )),
              O || y0(h.id),
              d.current++,
              T(!1),
              await ae());
          } catch (C) {
            (a(qu(C, "canteen")),
              ee.error("Canteen save failed", { message: Bc(C) }),
              v(Bc(C), "error"));
          } finally {
            le(!1);
          }
        }));
    },
    G = [
      { key: "code", label: "Code" },
      { key: "name", label: "Canteen" },
      {
        key: "site",
        label: "Site / Location",
        render: (Q) =>
          r.jsxs(r.Fragment, {
            children: [
              r.jsx("strong", { children: Q.siteName || Q.location || "—" }),
              r.jsx("div", {
                className: "muted-note",
                children:
                  Q.address ||
                  [Q.city, Q.state].filter(Boolean).join(", ") ||
                  "—",
              }),
            ],
          }),
      },
      {
        key: "manager",
        label: "Manager",
        render: (Q) => {
          var ee;
          return (
            ((ee = Q.manager) == null ? void 0 : ee.name) ||
            Q.contactPerson ||
            "—"
          );
        },
      },
      {
        key: "status",
        label: "Status",
        render: (Q) => r.jsx(Mn, { children: Q.status }),
      },
      {
        key: "actions",
        label: "Actions",
        render: (Q) =>
          y
            ? r.jsx("button", {
                className: "icon-btn",
                onClick: () => Z(Q),
                "aria-label": "Edit canteen",
                children: r.jsx(zu, { size: 16 }),
              })
            : "—",
      },
    ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Canteens",
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: ae,
              children: [r.jsx(Ot, { size: 16 }), "Refresh"],
            }),
            y &&
              r.jsxs("button", {
                className: "btn btn-primary",
                onClick: () => Z(),
                children: [r.jsx(Lt, { size: 16 }), "Add Canteen"],
              }),
          ],
        }),
      }),
      r.jsx("section", {
        className: "panel",
        children: _
          ? r.jsx(nt, { message: _, onRetry: ae })
          : r.jsx(Bt, {
              columns: G,
              rows: x,
              loading: P,
              emptyTitle: "No canteens found",
            }),
      }),
      k &&
        r.jsx($t, {
          title: O ? "Edit Canteen" : "Add Canteen",
          onClose: () => !Y && T(!1),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                onClick: () => T(!1),
                disabled: Y,
                children: "Cancel",
              }),
              r.jsx("button", {
                className: "btn btn-primary",
                form: "canteen-form",
                disabled: Y || P,
                children: Y ? "Saving…" : "Save Canteen",
              }),
            ],
          }),
          children: r.jsxs(Hu, {
            serverErrors: n,
            onChange: () => a({}),
            kind: "canteen",
            values: z,
            id: "canteen-form",
            className: "form-grid",
            onSubmit: V,
            children: [
              r.jsx(We, {
                label: "Canteen name",
                children: r.jsx("input", {
                  required: !0,
                  minLength: "2",
                  maxLength: "120",
                  name: "name",
                  value: z.name,
                  onChange: (Q) => U((ee) => ({ ...ee, name: Q.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Site / location",
                children: r.jsx("input", {
                  required: !0,
                  maxLength: "160",
                  name: "siteName",
                  value: z.siteName,
                  onChange: (Q) =>
                    U((ee) => ({ ...ee, siteName: Q.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Address",
                full: !0,
                children: r.jsx("input", {
                  maxLength: "300",
                  name: "address",
                  value: z.address,
                  onChange: (Q) =>
                    U((ee) => ({ ...ee, address: Q.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Pincode",
                children: r.jsx("input", {
                  inputMode: "numeric",
                  pattern: "[1-9][0-9]{5}",
                  maxLength: "6",
                  name: "pincode",
                  value: z.pincode,
                  onChange: (Q) => ue(Q.target.value),
                }),
              }),
              r.jsx(We, {
                label: "City / District",
                children: r.jsx("input", {
                  maxLength: "100",
                  name: "city",
                  value: z.city,
                  onChange: (Q) => U((ee) => ({ ...ee, city: Q.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "State",
                children: r.jsx("input", {
                  maxLength: "100",
                  name: "state",
                  value: z.state,
                  onChange: (Q) =>
                    U((ee) => ({ ...ee, state: Q.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Canteen manager",
                children: r.jsxs("select", {
                  name: "managerUserId",
                  value: z.managerUserId,
                  onChange: (Q) =>
                    U((ee) => ({ ...ee, managerUserId: Q.target.value })),
                  disabled: P,
                  children: [
                    r.jsx("option", { value: "", children: "Not assigned" }),
                    E.filter(
                      (Q) =>
                        Q.role === "CANTEEN_MANAGER" && Q.status === "ACTIVE",
                    ).map((Q) =>
                      r.jsxs(
                        "option",
                        { value: Q.id, children: [Q.name, " ? ", Q.email] },
                        Q.id,
                      ),
                    ),
                  ],
                }),
              }),
              r.jsx(We, {
                label: "Status",
                children: r.jsxs("select", {
                  name: "status",
                  value: z.status,
                  onChange: (Q) =>
                    U((ee) => ({ ...ee, status: Q.target.value })),
                  children: [
                    r.jsx("option", { children: "ACTIVE" }),
                    r.jsx("option", { children: "INACTIVE" }),
                  ],
                }),
              }),
              !O &&
                r.jsxs("div", {
                  className: "full",
                  children: [
                    r.jsxs("button", {
                      type: "button",
                      className: "btn",
                      disabled: Y,
                      onClick: ce,
                      children: [r.jsx(Lt, { size: 16 }), "Create new manager"],
                    }),
                    r.jsx("p", {
                      className: "muted-note",
                      children:
                        "Your canteen draft will be kept while you create the manager.",
                    }),
                  ],
                }),
            ],
          }),
        }),
    ],
  });
}
const ka = {
    "01": "Jammu and Kashmir",
    "02": "Himachal Pradesh",
    "03": "Punjab",
    "04": "Chandigarh",
    "05": "Uttarakhand",
    "06": "Haryana",
    "07": "Delhi",
    "08": "Rajasthan",
    "09": "Uttar Pradesh",
    10: "Bihar",
    11: "Sikkim",
    12: "Arunachal Pradesh",
    13: "Nagaland",
    14: "Manipur",
    15: "Mizoram",
    16: "Tripura",
    17: "Meghalaya",
    18: "Assam",
    19: "West Bengal",
    20: "Jharkhand",
    21: "Odisha",
    22: "Chhattisgarh",
    23: "Madhya Pradesh",
    24: "Gujarat",
    26: "Dadra and Nagar Haveli and Daman and Diu",
    27: "Maharashtra",
    29: "Karnataka",
    30: "Goa",
    31: "Lakshadweep",
    32: "Kerala",
    33: "Tamil Nadu",
    34: "Puducherry",
    35: "Andaman and Nicobar Islands",
    36: "Telangana",
    37: "Andhra Pradesh",
    38: "Ladakh",
  },
  us = (n) =>
    String(n || "")
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z]/g, "")
      .replace("orissa", "odisha")
      .replace("pondicherry", "puducherry");
function uS(n) {
  if (
    typeof n != "string" ||
    !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(n) ||
    !ka[n.slice(0, 2)]
  )
    return !1;
  const a = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let o = 0,
    l = 2;
  for (let c = 13; c >= 0; c--) {
    const d = a.indexOf(n[c]) * l;
    ((o += Math.floor(d / 36) + (d % 36)), (l = l === 2 ? 1 : 2));
  }
  return a[(36 - (o % 36)) % 36] === n[14];
}
function pu(n) {
  return Object.fromEntries(
    [
      "name",
      "company",
      "phone",
      "email",
      "address",
      "city",
      "state",
      "pincode",
      "gstNumber",
      "status",
    ]
      .filter((o) => n[o] !== void 0)
      .map((o) => [
        o,
        typeof n[o] == "string"
          ? o === "gstNumber"
            ? n[o].trim().toUpperCase()
            : o === "phone"
              ? n[o].trim().replace(/^\+91/, "")
              : n[o].trim()
          : n[o],
      ]),
  );
}
function dS(n) {
  const a = pu(n),
    o = {};
  for (const [l, c, d] of [
    ["name", 2, 120],
    ["company", 0, 120],
    ["phone", 10, 10],
    ["email", 0, 160],
    ["address", 0, 300],
    ["city", 0, 100],
    ["state", 0, 100],
    ["pincode", 0, 6],
    ["gstNumber", 0, 15],
  ])
    (typeof (a[l] ?? "") != "string" ||
      (a[l] || "").length < c ||
      (a[l] || "").length > d) &&
      (o[l] = "Enter " + c + " to " + d + " characters.");
  if (
    (/^[6-9]\d{9}$/.test(a.phone || "") ||
      (o.phone = "Enter a valid Indian mobile number (+91 optional)."),
    a.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email) &&
      (o.email = "Enter a valid email address."),
    a.pincode &&
      !/^[1-9]\d{5}$/.test(a.pincode) &&
      (o.pincode = "Enter a six-digit pincode starting with 1-9."),
    a.state &&
      !Object.values(ka).some((l) => us(l) === us(a.state)) &&
      (o.state = "Select a valid state."),
    a.gstNumber)
  ) {
    uS(a.gstNumber)
      ? us(ka[a.gstNumber.slice(0, 2)]) !== us(a.state) &&
        (o.gstNumber =
          "GSTIN state must match the supplier registered address state.")
      : (o.gstNumber = "Enter a valid GSTIN with a correct checksum.");
    for (const l of ["address", "city", "state", "pincode"])
      a[l] || (o[l] = "Required for the GST registered address.");
  }
  return (
    a.status !== void 0 &&
      !["ACTIVE", "INACTIVE"].includes(a.status) &&
      (o.status = "Select a valid status."),
    o
  );
}
const qc = console;
function Rl({ items: n, label: a = "Row actions", disabled: o = !1 }) {
  const [l, c] = m.useState(null),
    d = m.useRef(null),
    p = m.useRef(null);
  m.useEffect(() => {
    var w, E;
    if (!l) return;
    (E =
      (w = p.current) == null
        ? void 0
        : w.querySelector("button:not(:disabled)")) == null || E.focus();
    const y = (N) => {
        var P, L;
        !((P = p.current) != null && P.contains(N.target)) &&
          !((L = d.current) != null && L.contains(N.target)) &&
          c(null);
      },
      v = (N) => {
        var P;
        N.key === "Escape" && (c(null), (P = d.current) == null || P.focus());
      },
      x = () => c(null);
    return (
      document.addEventListener("pointerdown", y),
      document.addEventListener("keydown", v),
      window.addEventListener("resize", x),
      window.addEventListener("scroll", x, !0),
      () => {
        (document.removeEventListener("pointerdown", y),
          document.removeEventListener("keydown", v),
          window.removeEventListener("resize", x),
          window.removeEventListener("scroll", x, !0));
      }
    );
  }, [l]);
  const h = () => {
    if (l) {
      c(null);
      return;
    }
    const y = d.current.getBoundingClientRect(),
      v = n.length * 42 + 12;
    (c({
      left: Math.max(8, Math.min(y.right - 190, window.innerWidth - 198)),
      top:
        y.bottom + v > window.innerHeight
          ? Math.max(8, y.top - v)
          : y.bottom + 4,
    }),
      qc.info("Opened row actions"));
  };
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx("button", {
        ref: d,
        type: "button",
        className: "icon-btn",
        "aria-label": a,
        "aria-expanded": !!l,
        "aria-haspopup": "true",
        disabled: o,
        onClick: h,
        children: r.jsx(_w, { size: 18 }),
      }),
      l &&
        h0.createPortal(
          r.jsx("div", {
            ref: p,
            className: "row-actions-popup",
            style: l,
            children: n.map((y) =>
              r.jsx(
                "button",
                {
                  type: "button",
                  disabled: y.disabled,
                  className: y.danger ? "danger-action" : "",
                  onClick: async () => {
                    var v;
                    (c(null), (v = d.current) == null || v.focus());
                    try {
                      (qc.info("Selected row action", { action: y.label }),
                        await y.onClick());
                    } catch (x) {
                      qc.error("Row action failed", { message: x.message });
                    }
                  },
                  children: y.label,
                },
                y.label,
              ),
            ),
          }),
          document.body,
        ),
    ],
  });
}
const fS = console,
  hu = "+91",
  vy = (n) =>
    String(n || "")
      .replace(/^\+91/, "")
      .replace(/\D/g, "")
      .slice(0, 10),
  pS = (n) => hu + vy(n);
function Vu({ value: n, onChange: a, name: o = "mobile", ...l }) {
  return r.jsx("input", {
    ...l,
    name: o,
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    maxLength: 13,
    value: pS(n),
    onChange: (c) => {
      const d = hu + vy(c.target.value);
      (fS.info("Mobile country code applied", { name: o }),
        a(d === hu ? "" : d));
    },
  });
}
const wr = console,
  Hc = {
    name: "",
    company: "",
    phone: "",
    email: "",
    gstNumber: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    status: "ACTIVE",
  },
  hS = [
    ["name", "Contact name", 120],
    ["company", "Company", 120],
    ["phone", "Mobile", 13],
    ["email", "Email", 160],
    ["gstNumber", "GSTIN (optional)", 15],
    ["address", "Registered address / street", 300],
    ["pincode", "Pincode", 6],
    ["city", "City / District", 100],
  ];
function mS() {
  const { user: n } = jt(),
    a = ps(n),
    o = Ct(),
    l = pn(),
    [c, d] = m.useState([]),
    [p, h] = m.useState(!0),
    [y, v] = m.useState(""),
    [x, w] = m.useState(!1),
    [E, N] = m.useState(null),
    [P, L] = m.useState(Hc),
    [_, b] = m.useState({}),
    [k, T] = m.useState(!1),
    [O, A] = m.useState(""),
    z = m.useRef(null),
    U = m.useRef(0),
    Y = m.useCallback(async () => {
      var G, Q, ee, X;
      h(!0);
      try {
        const q = await pe.get("/suppliers", {
          params: a ? { scope: "all" } : {},
        });
        (d(
          ((Q = (G = q.data) == null ? void 0 : G.data) == null
            ? void 0
            : Q.suppliers) || [],
        ),
          v(""),
          wr.info("Supplier master loaded"));
      } catch (q) {
        (wr.error("Supplier loading failed"),
          v(
            ((X = (ee = q.response) == null ? void 0 : ee.data) == null
              ? void 0
              : X.message) || "Unable to load suppliers",
          ));
      } finally {
        h(!1);
      }
    }, [a]);
  m.useEffect(() => {
    Y();
  }, [Y]);
  const le = (G, Q) => {
      (L((ee) => ({ ...ee, [G]: Q })), b((ee) => ({ ...ee, [G]: void 0 })));
    },
    ae = (G) => {
      (U.current++,
        N(G || null),
        b({}),
        A(""),
        L(G ? { ...Hc, ...pu(G) } : { ...Hc }),
        w(!0));
    },
    ce = async (G) => {
      var W;
      le("pincode", G);
      const Q = ++U.current;
      if ((A(""), !/^[1-9]\d{5}$/.test(G))) return;
      const ee = P.address,
        X = P.city,
        q = P.state;
      try {
        const C = await pe.get("/suppliers/pincode/" + G);
        if (Q !== U.current) return;
        const S = ((W = C.data) == null ? void 0 : W.data) || {},
          j = Object.values(ka).find((F) => us(F) === us(S.state)) || "",
          $ = [S.postOffice, S.district].filter(Boolean).join(", ");
        (L((F) =>
          F.pincode !== G
            ? F
            : {
                ...F,
                address: (F.address === ee && $) || F.address,
                city: (F.city === X && S.city) || F.city,
                state: (F.state === q && j) || F.state,
              },
        ),
          wr.info("Supplier pincode lookup completed"));
      } catch {
        if (Q !== U.current) return;
        (wr.error("Supplier pincode lookup failed"),
          A("Lookup unavailable. Enter city and state manually."));
      }
    },
    Z = (G) => {
      (b(G),
        requestAnimationFrame(() => {
          var Q, ee;
          return (ee =
            (Q = z.current) == null
              ? void 0
              : Q.elements.namedItem(Object.keys(G)[0])) == null
            ? void 0
            : ee.focus();
        }));
    },
    ue = (G) => {
      (G.preventDefault(),
        l(async () => {
          var ee, X, q, W;
          const Q = dS(P);
          if (Object.keys(Q).length) {
            (wr.error("Supplier form validation failed", {
              fields: Object.keys(Q),
            }),
              Z(Q));
            return;
          }
          T(!0);
          try {
            const C = pu(P);
            (E
              ? await pe.put("/suppliers/" + E.id, C)
              : await pe.post("/suppliers", C),
              wr.info("Supplier saved"),
              o(E ? "Supplier updated" : "Supplier created"),
              U.current++,
              w(!1),
              await Y());
          } catch (C) {
            wr.error("Supplier save failed");
            const S =
                (X = (ee = C.response) == null ? void 0 : ee.data) == null
                  ? void 0
                  : X.details,
              j = Object.fromEntries(
                (Array.isArray(S) ? S : [])
                  .filter(($) => $.field)
                  .map(($) => [$.field, $.message]),
              );
            (Z(j),
              o(
                ((W = (q = C.response) == null ? void 0 : q.data) == null
                  ? void 0
                  : W.message) || "Unable to save supplier",
                "error",
              ));
          } finally {
            T(!1);
          }
        }));
    },
    V = [
      { key: "name", label: "Supplier" },
      { key: "company", label: "Company" },
      { key: "phone", label: "Mobile" },
      { key: "gstNumber", label: "GSTIN" },
      {
        key: "address",
        label: "Address",
        render: (G) =>
          [G.address, G.city, G.state, G.pincode].filter(Boolean).join(", "),
      },
      {
        key: "status",
        label: "Status",
        render: (G) => r.jsx(Mn, { children: G.status }),
      },
      {
        key: "actions",
        label: "Actions",
        render: (G) =>
          r.jsx(Rl, {
            label: "Actions for " + G.name,
            items: [{ label: "Edit", onClick: () => ae(G) }],
          }),
      },
    ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Suppliers",
        description: "Manage supplier details and the canteens they supply.",
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: Y,
              children: [r.jsx(Ot, { size: 16 }), "Refresh"],
            }),
            r.jsxs("button", {
              className: "btn btn-primary",
              onClick: () => ae(),
              children: [r.jsx(Lt, { size: 16 }), "Add Supplier"],
            }),
          ],
        }),
      }),
      r.jsx("section", {
        className: "panel",
        children: y
          ? r.jsx(nt, { message: y, onRetry: Y })
          : r.jsx(Bt, {
              columns: V,
              rows: c,
              loading: p,
              emptyTitle: "No suppliers found",
            }),
      }),
      x &&
        r.jsx($t, {
          title: E ? "Edit Supplier" : "Add Supplier",
          onClose: () => {
            k || (U.current++, w(!1));
          },
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                disabled: k,
                onClick: () => {
                  (U.current++, w(!1));
                },
                children: "Cancel",
              }),
              r.jsx("button", {
                className: "btn btn-primary",
                form: "supplier-form",
                disabled: k || p,
                children: k ? "Saving..." : "Save Supplier",
              }),
            ],
          }),
          children: r.jsxs("form", {
            ref: z,
            id: "supplier-form",
            className: "form-grid",
            noValidate: !0,
            onSubmit: ue,
            children: [
              hS.map(([G, Q, ee]) =>
                r.jsxs(
                  "label",
                  {
                    className: G === "address" ? "full" : "",
                    children: [
                      r.jsxs("span", {
                        children: [
                          Q,
                          ["name", "phone"].includes(G) ? " *" : "",
                        ],
                      }),
                      G === "phone"
                        ? r.jsx(Vu, {
                            name: G,
                            value: P[G],
                            "aria-invalid": !!_[G],
                            onChange: (X) => le(G, X),
                          })
                        : r.jsx("input", {
                            name: G,
                            maxLength: ee,
                            value: P[G],
                            type: G === "email" ? "email" : "text",
                            inputMode: G === "pincode" ? "tel" : void 0,
                            "aria-invalid": !!_[G],
                            onChange: (X) =>
                              G === "pincode"
                                ? ce(X.target.value)
                                : le(
                                    G,
                                    G === "gstNumber"
                                      ? X.target.value.toUpperCase()
                                      : X.target.value,
                                  ),
                          }),
                      " ",
                      _[G] &&
                        r.jsx("small", {
                          className: "form-error",
                          role: "alert",
                          children: _[G],
                        }),
                    ],
                  },
                  G,
                ),
              ),
              r.jsxs("label", {
                children: [
                  r.jsx("span", { children: "State" }),
                  r.jsxs("select", {
                    name: "state",
                    value: P.state,
                    onChange: (G) => le("state", G.target.value),
                    children: [
                      r.jsx("option", { value: "", children: "Select state" }),
                      Object.values(ka).map((G) =>
                        r.jsx("option", { children: G }, G),
                      ),
                    ],
                  }),
                  _.state &&
                    r.jsx("small", {
                      className: "form-error",
                      children: _.state,
                    }),
                ],
              }),
              r.jsxs("label", {
                children: [
                  r.jsx("span", { children: "Status" }),
                  r.jsxs("select", {
                    name: "status",
                    value: P.status,
                    onChange: (G) => le("status", G.target.value),
                    children: [
                      r.jsx("option", { children: "ACTIVE" }),
                      r.jsx("option", { children: "INACTIVE" }),
                    ],
                  }),
                  _.status &&
                    r.jsx("small", {
                      className: "form-error",
                      children: _.status,
                    }),
                ],
              }),
              O &&
                r.jsx("p", { className: "full", role: "status", children: O }),
              r.jsxs("p", {
                className: "full muted-note",
                children: [
                  "GSTIN checks cover format, checksum and address state. Confirm the legal name and registered address using ",
                  r.jsx("a", {
                    href: "https://www.gst.gov.in/",
                    target: "_blank",
                    rel: "noreferrer",
                    children: "GST Portal Search Taxpayer",
                  }),
                  ". These checks do not confirm registration status or street address.",
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
const Sr = console,
  Go = { name: "", email: "", mobile: "", canteenIds: [], status: "ACTIVE" },
  yS = ["ACTIVE", "INACTIVE", "SUSPENDED"];
function gS() {
  const [n, a] = m.useState({}),
    o = bn(),
    l = Dt(),
    { user: c } = jt(),
    d =
      new URLSearchParams(l.search).get("returnTo") === "canteen" &&
      !!ul(c == null ? void 0 : c.id),
    p = () => {
      z || (d ? o("/canteens?resumeCanteen=1") : b(!1));
    };
  m.useEffect(() => {
    new URLSearchParams(l.search).get("createManager") === "1" &&
      (T(null), A({ ...Go }), b(!0));
  }, [l.search]);
  const h = pn(),
    [y, v] = m.useState([]),
    [x, w] = m.useState([]),
    [E, N] = m.useState(!0),
    [P, L] = m.useState(""),
    [_, b] = m.useState(!1),
    [k, T] = m.useState(null),
    [O, A] = m.useState(Go),
    [z, U] = m.useState(!1),
    [Y, le] = m.useState(""),
    [ae, ce] = m.useState(""),
    [Z, ue] = m.useState(null),
    [V, G] = m.useState(""),
    Q = Ct(),
    ee = async () => {
      var j, $, F, J;
      N(!0);
      try {
        const [se, de] = await Promise.all([pe.get("/managers"), sr.list()]);
        (v(
          (($ = (j = se.data) == null ? void 0 : j.data) == null
            ? void 0
            : $.managers) || [],
        ),
          w(
            (
              ((J = (F = de.data) == null ? void 0 : F.data) == null
                ? void 0
                : J.canteens) || []
            ).filter((Ce) => Ce.status === "ACTIVE"),
          ),
          le(""));
      } catch (se) {
        le(Le(se));
      } finally {
        N(!1);
      }
    };
  m.useEffect(() => {
    ee();
  }, []);
  const X = y.filter(
      (j) =>
        !P ||
        `${j.name} ${j.email} ${(j.canteens || [j.canteen])
          .filter(Boolean)
          .map(($) => $.name)
          .join(" ")}`
          .toLowerCase()
          .includes(P.toLowerCase()),
    ),
    q = (j) => {
      var $;
      (a({}),
        T(j),
        A({
          name: j.name || "",
          email: j.email || "",
          mobile: j.mobile || "",
          canteenIds:
            j.canteenIds ||
            (($ = j.canteen) != null && $.id ? [j.canteen.id] : []),
          status: j.status || "ACTIVE",
        }),
        ce(""),
        b(!0));
    },
    W = async (j) => {
      (j.preventDefault(),
        await h(async () => {
          var $, F, J, se, de, Ce, Ee;
          (U(!0), a({}), ce(""));
          try {
            if (
              k &&
              ($ = k.canteenIds) != null &&
              $.length &&
              !O.canteenIds.length
            ) {
              (Sr.error("No canteens selected"),
                ce("Select at least one canteen."));
              return;
            }
            if (
              (Sr.info("Saving manager assignments", {
                count: O.canteenIds.length,
              }),
              k)
            )
              await pe.put(`/managers/${ut(k)}`, {
                ...ba({ name: O.name, mobile: O.mobile, status: O.status }),
                ...(O.canteenIds.length ? { canteenIds: O.canteenIds } : {}),
              });
            else {
              const Ke = await pe.post("/managers", ba(O)),
                Re =
                  (J = (F = Ke.data) == null ? void 0 : F.data) == null
                    ? void 0
                    : J.onboardingEmail;
              if (
                ((Re == null ? void 0 : Re.sent) === !1
                  ? (Sr.error("Manager onboarding email failed", {
                      message: Re.message,
                    }),
                    Q(
                      "Manager created, but email failed: " +
                        (Re.message || "Contact your administrator."),
                      "warning",
                    ))
                  : (Sr.info("Manager created and onboarding email sent"),
                    Q(
                      ((se = Ke.data) == null ? void 0 : se.message) ||
                        "Canteen Manager created",
                    )),
                d)
              ) {
                const te = ul(c.id),
                  Ae =
                    (Ee =
                      (Ce = (de = Ke.data) == null ? void 0 : de.data) == null
                        ? void 0
                        : Ce.manager) == null
                      ? void 0
                      : Ee.id;
                if (te && Ae) {
                  if (!ru(c.id, { ...te, managerUserId: Ae })) {
                    (ce(
                      "Manager created. Draft could not be saved. Return to canteens and select the existing manager.",
                    ),
                      b(!1));
                    return;
                  }
                  o("/canteens?resumeCanteen=1");
                  return;
                }
              }
            }
            (k && Q("Manager updated"), b(!1), T(null), A(Go), await ee());
          } catch (Ke) {
            (a(qu(Ke, "manager")), Sr.error("Manager save failed"));
            const Re = Le(Ke);
            (ce(Re), Q(Re, "error"));
          } finally {
            U(!1);
          }
        }));
    },
    C = async (j) => {
      (j.preventDefault(),
        await h(async () => {
          var $, F, J;
          U(!0);
          try {
            const se = await pe.post(
                `/managers/${ut(Z)}/reset-password`,
                V ? { password: V } : {},
              ),
              de =
                (F = ($ = se.data) == null ? void 0 : $.data) == null
                  ? void 0
                  : F.onboardingEmail;
            ((de == null ? void 0 : de.sent) === !1
              ? (Sr.error("Manager reset email failed", {
                  message: de.message,
                }),
                Q(
                  "Manager access reset, but email failed: " +
                    (de.message || "Contact your administrator."),
                  "warning",
                ))
              : (Sr.info("Manager reset email sent"),
                Q(
                  ((J = se.data) == null ? void 0 : J.message) ||
                    "Manager access reset",
                )),
              ue(null),
              G(""),
              await ee());
          } catch (se) {
            Q(Le(se), "error");
          } finally {
            U(!1);
          }
        }));
    },
    S = [
      {
        key: "name",
        label: "Manager",
        render: (j) =>
          r.jsxs(r.Fragment, {
            children: [
              r.jsx("strong", { children: j.name }),
              r.jsx("div", { className: "subtext", children: j.email }),
            ],
          }),
      },
      {
        key: "canteen",
        label: "Assigned Canteens",
        render: (j) =>
          (j.canteens || [j.canteen])
            .filter(Boolean)
            .map(($) => $.name)
            .join(", ") || "Unassigned ? no operational access",
      },
      { key: "mobile", label: "Mobile", render: (j) => j.mobile || "—" },
      {
        key: "status",
        label: "Access",
        render: (j) => r.jsx(Mn, { children: j.status }),
      },
      {
        key: "actions",
        label: "Actions",
        render: (j) =>
          r.jsx(Rl, {
            label: `Actions for ${j.name}`,
            disabled: z,
            items: [
              { label: "Edit / disable", onClick: () => q(j) },
              {
                label: "Reset password",
                onClick: () => {
                  (ue(j), G(""));
                },
              },
            ],
          }),
      },
    ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Canteen Managers",
        description:
          "Create managers, assign multiple canteens, disable access, or reset passwords.",
        actions: r.jsxs("button", {
          className: "btn btn-primary",
          onClick: () => {
            (a({}), T(null), A(Go), ce(""), b(!0));
          },
          children: [r.jsx(Lt, { size: 17 }), "Add Manager"],
        }),
      }),
      r.jsxs("div", {
        className: "card table-card",
        children: [
          r.jsx("div", {
            className: "table-toolbar",
            children: r.jsxs("div", {
              className: "search-box",
              children: [
                r.jsx(or, { size: 17 }),
                r.jsx("input", {
                  placeholder: "Search manager or canteen",
                  value: P,
                  onChange: (j) => L(j.target.value),
                }),
              ],
            }),
          }),
          Y
            ? r.jsx(nt, { message: Y, onRetry: ee })
            : r.jsx(Bt, {
                columns: S,
                rows: X,
                loading: E,
                emptyTitle: "No canteen managers found",
              }),
        ],
      }),
      _ &&
        r.jsx($t, {
          title: k ? "Edit Canteen Manager" : "Add Canteen Manager",
          onClose: p,
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                disabled: z,
                onClick: p,
                children: "Cancel",
              }),
              r.jsx("button", {
                form: "manager-form",
                className: "btn btn-primary",
                disabled: z,
                children: z ? "Saving…" : "Save",
              }),
            ],
          }),
          children: r.jsxs(Hu, {
            serverErrors: n,
            onChange: () => a({}),
            kind: "manager",
            values: O,
            id: "manager-form",
            className: "form-grid",
            onSubmit: W,
            children: [
              ae &&
                r.jsx("div", {
                  className: "form-error form-full",
                  children: ae,
                }),
              r.jsx(We, {
                label: "Full name",
                children: r.jsx("input", {
                  required: !0,
                  minLength: 2,
                  maxLength: 80,
                  name: "name",
                  value: O.name,
                  onChange: (j) => A({ ...O, name: j.target.value }),
                }),
              }),
              r.jsx(We, {
                label: "Mobile",
                children: r.jsx(Vu, {
                  name: "mobile",
                  value: O.mobile,
                  onChange: (j) => A({ ...O, mobile: j }),
                }),
              }),
              r.jsx(We, {
                label: "Email",
                full: !0,
                children: r.jsx("input", {
                  type: "email",
                  maxLength: 160,
                  required: !0,
                  disabled: !!k,
                  name: "email",
                  value: O.email,
                  onChange: (j) => A({ ...O, email: j.target.value }),
                }),
              }),
              r.jsxs(We, {
                label: "Assigned canteens",
                full: !0,
                children: [
                  r.jsx("div", {
                    className: "manager-canteen-options",
                    children: x
                      .filter(
                        (j) =>
                          !j.managerUserId ||
                          j.managerUserId === (k == null ? void 0 : k.id),
                      )
                      .map((j) =>
                        r.jsxs(
                          "label",
                          {
                            children: [
                              r.jsx("input", {
                                type: "checkbox",
                                checked: O.canteenIds.includes(j.id),
                                onChange: ($) =>
                                  A((F) => ({
                                    ...F,
                                    canteenIds: $.target.checked
                                      ? [...F.canteenIds, j.id]
                                      : F.canteenIds.filter((J) => J !== j.id),
                                  })),
                              }),
                              r.jsx("span", { children: j.name }),
                            ],
                          },
                          j.id,
                        ),
                      ),
                  }),
                  r.jsx("small", {
                    children:
                      "Optional for new managers. Unassigned managers cannot access operational data.",
                  }),
                ],
              }),
              r.jsx(We, {
                label: "Access status",
                children: r.jsx("select", {
                  name: "status",
                  value: O.status,
                  onChange: (j) => A({ ...O, status: j.target.value }),
                  children: yS
                    .filter((j) => !d || j === "ACTIVE")
                    .map((j) => r.jsx("option", { children: j }, j)),
                }),
              }),
            ],
          }),
        }),
      Z &&
        r.jsx($t, {
          title: `Reset password — ${Z.name}`,
          onClose: () => !z && ue(null),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                onClick: () => ue(null),
                children: "Cancel",
              }),
              r.jsx("button", {
                form: "reset-form",
                className: "btn btn-primary",
                disabled: z,
                children: "Reset Password",
              }),
            ],
          }),
          children: r.jsx("form", {
            id: "reset-form",
            onSubmit: C,
            children: r.jsx(We, {
              label:
                "New temporary password (optional — leave blank to generate securely)",
              children: r.jsx("input", {
                type: "password",
                minLength: 8,
                maxLength: 128,
                value: V,
                onChange: (j) => G(j.target.value),
              }),
            }),
          }),
        }),
    ],
  });
}
const Yo = console,
  Nh = ut,
  Xo = (n) => {
    var a, o, l, c, d, p;
    return (
      ((o = (a = n == null ? void 0 : n.response) == null ? void 0 : a.data) ==
      null
        ? void 0
        : o.message) ||
      ((p =
        (d =
          (c =
            (l = n == null ? void 0 : n.response) == null ? void 0 : l.data) ==
          null
            ? void 0
            : c.errors) == null
          ? void 0
          : d.map) == null
        ? void 0
        : p.call(d, (h) => h.msg).join(", ")) ||
      (n == null ? void 0 : n.message) ||
      "Request failed"
    );
  },
  Vc = {
    name: "",
    employeeId: "",
    phone: "",
    email: "",
    department: "",
    designation: "",
    status: "ACTIVE",
    joinedAt: "",
    canteenId: "",
  };
function xS() {
  const [n, a] = m.useState({}),
    o = pn(),
    { user: l } = jt(),
    c = ps(l),
    [d, p] = m.useState([]),
    [h, y] = m.useState([]),
    [v, x] = m.useState(""),
    [w, E] = m.useState(!0),
    [N, P] = m.useState(""),
    [L, _] = m.useState(""),
    [b, k] = m.useState(""),
    [T, O] = m.useState(!1),
    [A, z] = m.useState(null),
    [U, Y] = m.useState(Vc),
    [le, ae] = m.useState(!1),
    [ce, Z] = m.useState(null),
    [ue, V] = m.useState(!1),
    G = Ct(),
    Q = m.useCallback(async () => {
      var S, j, $, F;
      (E(!0), P(""), Yo.info("Loading staff"));
      try {
        const [J, se] = await Promise.all([
          pe.get("/staff", {
            params: {
              ...(L && { q: L }),
              ...(b && { status: b }),
              ...(v && { canteenId: v }),
            },
          }),
          sr.list(),
        ]);
        (p(
          ((j = (S = J.data) == null ? void 0 : S.data) == null
            ? void 0
            : j.staff) || [],
        ),
          y(
            ((F = ($ = se.data) == null ? void 0 : $.data) == null
              ? void 0
              : F.canteens) || [],
          ));
      } catch (J) {
        (Yo.error("Staff load failed", { message: Xo(J) }), P(Xo(J)));
      } finally {
        E(!1);
      }
    }, [L, b, v]);
  m.useEffect(() => {
    const S = setTimeout(Q, 250);
    return () => clearTimeout(S);
  }, [Q]);
  const ee = () => {
      (a({}), z(null), Y({ ...Vc }), O(!0));
    },
    X = (S) => {
      var j;
      (a({}),
        z(S),
        Y({
          name: S.name || "",
          employeeId: S.employeeId || "",
          phone: S.phone || "",
          email: S.email || "",
          department: S.department || "",
          designation: S.designation || "",
          status: S.status || "ACTIVE",
          joinedAt: S.joinedAt ? String(S.joinedAt).slice(0, 10) : "",
          canteenId:
            S.canteenId || ((j = S.canteen) == null ? void 0 : j.id) || "",
        }),
        O(!0));
    },
    q = async (S) => {
      (S.preventDefault(),
        await o(async () => {
          (a({}), ae(!0));
          try {
            const j = ba({
              name: U.name.trim(),
              employeeId: U.employeeId.trim(),
              phone: U.phone.trim(),
              email: U.email.trim(),
              department: U.department.trim(),
              designation: U.designation.trim(),
              status: U.status,
              canteenId: U.canteenId || null,
              ...(U.joinedAt && { joinedAt: U.joinedAt }),
            });
            (A
              ? await pe.put(`/staff/${Nh(A)}`, j)
              : await pe.post("/staff", j),
              Yo.info("Staff saved"),
              G(A ? "Staff member updated" : "Staff member created", "success"),
              O(!1),
              z(null),
              Y({ ...Vc }));
            try {
              await Q();
            } catch {
              G(
                "Staff record was saved, but the list could not be refreshed. Use Refresh to reload it.",
                "error",
              );
            }
          } catch (j) {
            (a(qu(j, "staff")),
              Yo.error("Staff save failed"),
              G(Xo(j), "error"));
          } finally {
            ae(!1);
          }
        }));
    },
    W = async () => {
      if (!(!ce || ue)) {
        V(!0);
        try {
          (await pe.delete(`/staff/${Nh(ce)}`),
            G("Staff member deleted", "success"),
            Z(null),
            await Q());
        } catch (S) {
          G(Xo(S), "error");
        } finally {
          V(!1);
        }
      }
    },
    C = [
      { key: "employeeId", label: "Employee ID" },
      { key: "name", label: "Name" },
      {
        key: "canteen",
        label: "Canteen",
        render: (S) => {
          var j;
          return ((j = S.canteen) == null ? void 0 : j.name) || "Unassigned";
        },
      },
      {
        key: "department",
        label: "Department",
        render: (S) => S.department || "—",
      },
      {
        key: "designation",
        label: "Designation",
        render: (S) => S.designation || "—",
      },
      { key: "phone", label: "Phone", render: (S) => S.phone || "—" },
      { key: "email", label: "Email", render: (S) => S.email || "—" },
      {
        key: "status",
        label: "Status",
        render: (S) => r.jsx(Mn, { children: S.status }),
      },
      {
        key: "actions",
        label: "Actions",
        render: (S) =>
          c
            ? r.jsx(Rl, {
                label: `Actions for ${S.name}`,
                items: [
                  { label: "Edit", onClick: () => X(S) },
                  { label: "Delete", danger: !0, onClick: () => Z(S) },
                ],
              })
            : r.jsx("span", { className: "muted-note", children: "Read only" }),
      },
    ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Staff",
        description:
          "Maintain canteen staff records. Attendance, payroll and shift scheduling are outside Phase 1.",
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: Q,
              children: [r.jsx(Ot, { size: 16 }), "Refresh"],
            }),
            c &&
              r.jsxs("button", {
                className: "btn btn-primary",
                onClick: ee,
                children: [r.jsx(Lt, { size: 16 }), "Add Staff"],
              }),
          ],
        }),
      }),
      r.jsxs("section", {
        className: "panel",
        children: [
          r.jsxs("div", {
            className: "table-toolbar",
            children: [
              r.jsx("div", {
                className: "search-wrap",
                children: r.jsx("input", {
                  value: L,
                  onChange: (S) => _(S.target.value),
                  placeholder: "Search name, employee ID or department",
                }),
              }),
              r.jsxs("select", {
                value: v,
                onChange: (S) => x(S.target.value),
                children: [
                  r.jsx("option", { value: "", children: "All canteens" }),
                  h.map((S) =>
                    r.jsx("option", { value: ut(S), children: S.name }, ut(S)),
                  ),
                ],
              }),
              r.jsxs("select", {
                value: b,
                onChange: (S) => k(S.target.value),
                children: [
                  r.jsx("option", { value: "", children: "All statuses" }),
                  r.jsx("option", { children: "ACTIVE" }),
                  r.jsx("option", { children: "INACTIVE" }),
                  r.jsx("option", { children: "ON_LEAVE" }),
                ],
              }),
              r.jsxs("span", {
                className: "record-count",
                children: [d.length, " records"],
              }),
            ],
          }),
          N
            ? r.jsx(nt, { message: N, onRetry: Q })
            : r.jsx(Bt, {
                columns: C,
                rows: d,
                loading: w,
                emptyTitle: "No staff found",
              }),
        ],
      }),
      T &&
        r.jsx($t, {
          title: A ? "Edit Staff" : "Add Staff",
          onClose: () => !le && O(!1),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                disabled: le,
                onClick: () => O(!1),
                children: "Cancel",
              }),
              r.jsx("button", {
                className: "btn btn-primary",
                form: "staff-form",
                disabled: le,
                children: le ? "Saving…" : A ? "Save Changes" : "Add Staff",
              }),
            ],
          }),
          children: r.jsxs(Hu, {
            serverErrors: n,
            onChange: () => a({}),
            kind: "staff",
            values: U,
            id: "staff-form",
            className: "form-grid",
            onSubmit: q,
            children: [
              r.jsx(We, {
                label: "Name",
                children: r.jsx("input", {
                  required: !0,
                  minLength: "2",
                  maxLength: "100",
                  name: "name",
                  value: U.name,
                  onChange: (S) => Y((j) => ({ ...j, name: S.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Employee ID",
                children: r.jsx("input", {
                  required: !0,
                  minLength: "2",
                  maxLength: "50",
                  name: "employeeId",
                  value: U.employeeId,
                  onChange: (S) =>
                    Y((j) => ({ ...j, employeeId: S.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Phone",
                children: r.jsx(Vu, {
                  name: "phone",
                  value: U.phone,
                  onChange: (S) => Y((j) => ({ ...j, phone: S })),
                }),
              }),
              r.jsx(We, {
                label: "Email",
                children: r.jsx("input", {
                  type: "email",
                  maxLength: 160,
                  name: "email",
                  value: U.email,
                  onChange: (S) => Y((j) => ({ ...j, email: S.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Canteen",
                children: r.jsxs("select", {
                  name: "canteenId",
                  value: U.canteenId,
                  onChange: (S) =>
                    Y((j) => ({ ...j, canteenId: S.target.value })),
                  children: [
                    r.jsx("option", { value: "", children: "Unassigned" }),
                    h
                      .filter((S) => S.status === "ACTIVE")
                      .map((S) =>
                        r.jsx(
                          "option",
                          { value: ut(S), children: S.name },
                          ut(S),
                        ),
                      ),
                  ],
                }),
              }),
              r.jsx(We, {
                label: "Department",
                children: r.jsx("input", {
                  maxLength: "80",
                  name: "department",
                  value: U.department,
                  onChange: (S) =>
                    Y((j) => ({ ...j, department: S.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Designation",
                children: r.jsx("input", {
                  maxLength: "80",
                  name: "designation",
                  value: U.designation,
                  onChange: (S) =>
                    Y((j) => ({ ...j, designation: S.target.value })),
                }),
              }),
              r.jsx(We, {
                label: "Status",
                children: r.jsxs("select", {
                  name: "status",
                  value: U.status,
                  onChange: (S) => Y((j) => ({ ...j, status: S.target.value })),
                  children: [
                    r.jsx("option", { children: "ACTIVE" }),
                    r.jsx("option", { children: "INACTIVE" }),
                    r.jsx("option", { children: "ON_LEAVE" }),
                  ],
                }),
              }),
              r.jsx(We, {
                label: "Joined date",
                children: r.jsx("input", {
                  type: "date",
                  name: "joinedAt",
                  value: U.joinedAt,
                  onChange: (S) =>
                    Y((j) => ({ ...j, joinedAt: S.target.value })),
                }),
              }),
            ],
          }),
        }),
      ce &&
        r.jsx(yy, {
          title: "Delete staff member?",
          message: `Delete ${ce.name}? This removes the staff profile from active administration.`,
          confirmLabel: ue ? "Deleting…" : "Delete",
          danger: !0,
          onCancel: () => !ue && Z(null),
          onConfirm: W,
        }),
    ],
  });
}
const Wc = console,
  vS = [10, 25, 50],
  jS = (n) => {
    var a, o;
    return (
      ((o = (a = n == null ? void 0 : n.response) == null ? void 0 : a.data) ==
      null
        ? void 0
        : o.message) ||
      (n == null ? void 0 : n.message) ||
      "Unable to load purchases"
    );
  };
function wS() {
  const { user: n } = jt(),
    a = ["MASTER_ADMIN", "ADMIN", "CANTEEN_MANAGER"].includes(
      n == null ? void 0 : n.role,
    ),
    [o, l] = m.useState([]),
    [c, d] = m.useState(!0),
    [p, h] = m.useState(""),
    [y, v] = m.useState(""),
    [x, w] = m.useState(""),
    [E, N] = m.useState(1),
    [P, L] = m.useState(10),
    _ = m.useCallback(async () => {
      var z, U;
      (d(!0), h(""), Wc.info("Loading purchases"));
      try {
        const le =
          ((U =
            (z = (await pe.get("/purchases")).data) == null
              ? void 0
              : z.data) == null
            ? void 0
            : U.purchases) || [];
        (l(le), Wc.info("Purchases loaded", { count: le.length }));
      } catch (Y) {
        const le = jS(Y);
        (Wc.error("Purchases load failed", { message: le }), h(le));
      } finally {
        d(!1);
      }
    }, []);
  m.useEffect(() => {
    _();
  }, [_]);
  const b = m.useMemo(() => SS(o, y, x), [o, y, x]),
    k = Math.max(1, Math.ceil(b.length / P)),
    T = Math.min(E, k),
    O = m.useMemo(
      () =>
        b
          .slice((T - 1) * P, T * P)
          .map((z, U) => ({ ...z, rowIndex: (T - 1) * P + U + 1 })),
      [b, T, P],
    );
  (m.useEffect(() => {
    N(1);
  }, [y, x, P]),
    m.useEffect(() => {
      E > k && N(k);
    }, [E, k]));
  const A = [
    { key: "rowIndex", label: "#" },
    { key: "purchaseNo", label: "Purchase No." },
    {
      key: "supplier",
      label: "Supplier",
      render: (z) => {
        var U, Y;
        return (
          ((U = z.supplier) == null ? void 0 : U.company) ||
          ((Y = z.supplier) == null ? void 0 : Y.name) ||
          "-"
        );
      },
    },
    {
      key: "items",
      label: "Items",
      render: (z) => {
        var U;
        return ((U = z.items) == null ? void 0 : U.length) || 0;
      },
    },
    { key: "total", label: "Total", render: (z) => bt(z.total) },
    {
      key: "status",
      label: "Status",
      render: (z) => r.jsx(Mn, { children: z.status }),
    },
    {
      key: "purchaseDate",
      label: "Purchase Date",
      render: (z) => ya(z.purchaseDate),
    },
    {
      key: "actions",
      label: "Actions",
      render: (z) =>
        r.jsxs(Zt, {
          className: "btn btn-sm",
          to: `/purchases/${z.id}`,
          children: [r.jsx(Fu, { size: 15 }), "View"],
        }),
    },
  ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Purchases",
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: _,
              disabled: c,
              children: [
                r.jsx(Ot, { size: 16 }),
                c ? "Refreshing..." : "Refresh",
              ],
            }),
            a &&
              r.jsxs(Zt, {
                className: "btn btn-primary",
                to: "/purchases/new",
                children: [r.jsx(Lt, { size: 16 }), "New Purchase"],
              }),
          ],
        }),
      }),
      r.jsxs("section", {
        className: "panel operational-register",
        children: [
          r.jsxs("div", {
            className: "stock-filter-grid register-filter-grid",
            children: [
              r.jsxs("label", {
                className: "stock-search",
                children: [
                  r.jsx("span", { children: "Search" }),
                  r.jsxs("div", {
                    children: [
                      r.jsx(or, { size: 16 }),
                      r.jsx("input", {
                        value: y,
                        onChange: (z) => v(z.target.value),
                        placeholder: "Purchase no, supplier or status",
                      }),
                      y &&
                        r.jsx("button", {
                          type: "button",
                          className: "stock-search-clear",
                          "aria-label": "Clear search",
                          onClick: () => v(""),
                          children: "×",
                        }),
                    ],
                  }),
                ],
              }),
              r.jsxs("label", {
                children: [
                  r.jsx("span", { children: "Status" }),
                  r.jsxs("select", {
                    value: x,
                    onChange: (z) => w(z.target.value),
                    children: [
                      r.jsx("option", { value: "", children: "All statuses" }),
                      r.jsx("option", {
                        value: "COMPLETED",
                        children: "Completed",
                      }),
                      r.jsx("option", {
                        value: "CANCELLED",
                        children: "Cancelled",
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("label", {
                children: [
                  r.jsx("span", { children: "Rows" }),
                  r.jsx("select", {
                    value: P,
                    onChange: (z) => L(Number(z.target.value)),
                    children: vS.map((z) =>
                      r.jsx("option", { value: z, children: z }, z),
                    ),
                  }),
                ],
              }),
              r.jsxs("span", {
                className: "record-count",
                children: [b.length, " records"],
              }),
            ],
          }),
          p
            ? r.jsx(nt, { message: p, onRetry: _ })
            : r.jsxs(r.Fragment, {
                children: [
                  r.jsx(Bt, {
                    columns: A,
                    rows: O,
                    loading: c,
                    emptyTitle: "No purchases found",
                  }),
                  r.jsx(bS, {
                    page: T,
                    totalPages: k,
                    total: b.length,
                    pageSize: P,
                    onPage: N,
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
function SS(n, a, o) {
  const l = a.trim().toLowerCase();
  return n.filter((c) => {
    var d, p;
    return (
      (!o || c.status === o) &&
      (!l ||
        [
          c.purchaseNo,
          (d = c.supplier) == null ? void 0 : d.company,
          (p = c.supplier) == null ? void 0 : p.name,
          c.status,
          c.invoiceNo,
        ].some((h) =>
          String(h || "")
            .toLowerCase()
            .includes(l),
        ))
    );
  });
}
function bS({ page: n, totalPages: a, total: o, pageSize: l, onPage: c }) {
  const d = o ? (n - 1) * l + 1 : 0,
    p = Math.min(o, n * l);
  return r.jsxs("div", {
    className: "table-pagination current-stock-pagination",
    children: [
      r.jsxs("span", { children: [d, "-", p, " of ", o] }),
      r.jsxs("div", {
        children: [
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n <= 1,
            onClick: () => c(n - 1),
            children: "Previous",
          }),
          r.jsxs("span", {
            className: "page-indicator",
            children: ["Page ", n, " of ", a],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n >= a,
            onClick: () => c(n + 1),
            children: "Next",
          }),
        ],
      }),
    ],
  });
}
const jy = (n) => {
    if (n === "" || n === null || n === void 0) return null;
    const a = typeof n == "number" ? n : Number(String(n).trim());
    return Number.isFinite(a) ? a : null;
  },
  Rh = (n) => {
    const a = jy(n);
    return a !== null && a > 0 ? a : null;
  },
  kS = (n) => {
    const a = jy(n);
    return a !== null && a >= 0 ? a : null;
  },
  Jo = console,
  _h = ["kg", "g", "mg", "l", "ml", "pcs", "dozen"],
  CS = [
    "GROCERY",
    "VEGETABLE",
    "SPICE",
    "OIL_FAT",
    "DISPOSABLE",
    "HOUSEKEEPING",
    "OTHER",
  ],
  ES = [
    ["CASH", "Cash"],
    ["UPI", "UPI"],
    ["BANK_TRANSFER", "Bank Transfer"],
    ["CARD", "Card"],
    ["OTHER", "Other"],
  ];
let wy = 0;
const Th = () => ({
    clientKey: `item-${Date.now()}-${++wy}`,
    stockItem: "",
    quantity: 1,
    unit: "kg",
    rate: "",
    batchNo: "",
    expiryDate: "",
    createNew: !1,
    newName: "",
    newCategory: "GROCERY",
    newUnit: "kg",
  }),
  NS = () => ({
    clientKey: `pay-${Date.now()}-${++wy}`,
    mode: "CASH",
    amount: "",
    reference: "",
  });
function RS() {
  const n = bn(),
    a = Ct(),
    o = m.useRef(!1),
    l = m.useRef(!1),
    [c, d] = m.useState([]),
    [p, h] = m.useState([]),
    [y, v] = m.useState(!0),
    [x, w] = m.useState(""),
    [E, N] = m.useState(""),
    [P, L] = m.useState(!1),
    [_, b] = m.useState({
      supplier: "",
      invoiceNo: "",
      purchaseDate: new Date().toISOString().slice(0, 10),
      purchaseType: "GROCERY",
      dueDate: "",
      tax: "0",
      otherCharges: "0",
      discount: "0",
      notes: "",
    }),
    [k, T] = m.useState([Th()]),
    [O, A] = m.useState([]);
  m.useEffect(() => {
    (async () => {
      var q, W, C, S;
      try {
        const [j, $] = await Promise.all([
          pe.get("/suppliers?status=ACTIVE"),
          pe.get("/ingredients?status=ACTIVE"),
        ]);
        (d(
          ((W = (q = j.data) == null ? void 0 : q.data) == null
            ? void 0
            : W.suppliers) || [],
        ),
          h(
            ((S = (C = $.data) == null ? void 0 : C.data) == null
              ? void 0
              : S.ingredients) || [],
          ),
          Jo.info("Purchase form options loaded"));
      } catch (j) {
        (Jo.error("Failed to load purchase form options"), w(Le(j)));
      } finally {
        v(!1);
      }
    })();
  }, []);
  const z = (q, W) => b((C) => ({ ...C, [q]: W })),
    U = (q, W, C) =>
      T((S) => S.map((j, $) => ($ === q ? { ...j, [W]: C } : j))),
    Y = (q, W, C) =>
      A((S) => S.map((j, $) => ($ === q ? { ...j, [W]: C } : j))),
    le = m.useMemo(
      () =>
        k.reduce(
          (q, W) => q + (Number(W.quantity) || 0) * (Number(W.rate) || 0),
          0,
        ),
      [k],
    ),
    ae = Number(_.tax) || 0,
    ce = Number(_.otherCharges) || 0,
    Z = Number(_.discount) || 0,
    ue = Math.max(0, le + ae + ce - Z),
    V = O.reduce((q, W) => q + (Number(W.amount) || 0), 0),
    G = Math.max(0, ue - V),
    Q = V === 0 ? "UNPAID" : V < ue ? "PARTIALLY_PAID" : "PAID",
    ee = (q) => {
      (N(q), a(q, "error"));
    },
    X = async (q) => {
      var W, C, S;
      if ((q.preventDefault(), !(o.current || l.current))) {
        if ((N(""), !_.supplier)) return ee("Select a supplier first.");
        for (const j of k) {
          if (
            (!j.createNew && !j.stockItem) ||
            (j.createNew && !j.newName.trim())
          )
            return ee(
              "Select an existing Stock Item or enter a genuinely new item.",
            );
          if (Rh(j.quantity) === null || kS(j.rate) === null)
            return ee("Every item needs a valid quantity and rate.");
        }
        if (Z > le + ae + ce) return ee("Discount is too high.");
        if (V > ue)
          return ee("Payment allocations cannot exceed the Purchase Total.");
        for (const j of O)
          if (Rh(j.amount) === null)
            return ee("Each payment row needs a positive amount.");
        ((o.current = !0), L(!0));
        try {
          const j = {
              ..._,
              tax: ae,
              otherCharges: ce,
              discount: Z,
              payments: O.map((J) => ({
                mode: J.mode,
                amount: Number(J.amount),
                reference: J.reference || void 0,
              })),
              items: k.map((J) => ({
                stockItem: J.createNew ? void 0 : J.stockItem,
                newStockItem: J.createNew
                  ? {
                      name: J.newName.trim(),
                      category: J.newCategory,
                      baseUnit: J.newUnit,
                    }
                  : void 0,
                quantity: Number(J.quantity),
                unit: J.unit,
                rate: Number(J.rate),
                batchNo: J.batchNo || void 0,
                expiryDate: J.expiryDate || void 0,
              })),
            },
            $ = await pe.post("/purchases", j);
          ((l.current = !0),
            Jo.info("Purchase created successfully"),
            a(
              ((W = $.data) == null ? void 0 : W.message) ||
                "Purchase completed",
              "success",
            ));
          const F = ut(
            (S = (C = $.data) == null ? void 0 : C.data) == null
              ? void 0
              : S.purchase,
          );
          n(F ? `/purchases/${F}` : "/purchases", { replace: !0 });
        } catch (j) {
          (Jo.error("Failed to create purchase"), ee(Le(j)));
        } finally {
          ((o.current = !1), l.current || L(!1));
        }
      }
    };
  return x
    ? r.jsx(nt, { message: x })
    : r.jsxs(r.Fragment, {
        children: [
          r.jsx(dt, {
            title: "New Purchase",
            description:
              "Select supplier, record the supplier bill, receive Stock Items, allocate payments, review totals, then save.",
            actions: r.jsxs(Zt, {
              className: "btn",
              to: "/purchases",
              children: [r.jsx(ry, { size: 16 }), "Back"],
            }),
          }),
          r.jsxs("form", {
            onSubmit: X,
            className: "purchase-create-grid",
            children: [
              r.jsxs("section", {
                className: "panel",
                children: [
                  r.jsx("div", {
                    className: "panel-head",
                    children: r.jsxs("div", {
                      children: [
                        r.jsx("h2", { children: "1. Supplier & bill" }),
                        r.jsx("p", {
                          children:
                            "Supplier is selected before stock is received.",
                        }),
                      ],
                    }),
                  }),
                  r.jsxs("div", {
                    className: "form-grid purchase-form",
                    children: [
                      r.jsxs("label", {
                        children: [
                          r.jsx("span", { children: "Supplier *" }),
                          r.jsxs("select", {
                            value: _.supplier,
                            onChange: (q) => z("supplier", q.target.value),
                            disabled: P,
                            children: [
                              r.jsx("option", {
                                value: "",
                                children: "Select supplier",
                              }),
                              c.map((q) =>
                                r.jsx(
                                  "option",
                                  {
                                    value: ut(q),
                                    children: q.company || q.name,
                                  },
                                  ut(q),
                                ),
                              ),
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("label", {
                        children: [
                          r.jsx("span", { children: "Purchase Date *" }),
                          r.jsx("input", {
                            required: !0,
                            type: "date",
                            value: _.purchaseDate,
                            onChange: (q) => z("purchaseDate", q.target.value),
                          }),
                        ],
                      }),
                      r.jsxs("label", {
                        children: [
                          r.jsxs("span", {
                            children: [
                              "Supplier Invoice / Bill No. ",
                              r.jsx("small", { children: "(optional)" }),
                            ],
                          }),
                          r.jsx("input", {
                            value: _.invoiceNo,
                            onChange: (q) => z("invoiceNo", q.target.value),
                          }),
                        ],
                      }),
                      r.jsxs("label", {
                        children: [
                          r.jsx("span", { children: "Purchase Type" }),
                          r.jsxs("select", {
                            value: _.purchaseType,
                            onChange: (q) => z("purchaseType", q.target.value),
                            children: [
                              r.jsx("option", { children: "GROCERY" }),
                              r.jsx("option", { children: "VEGETABLE" }),
                              r.jsx("option", { children: "KITCHEN_RESOURCE" }),
                              r.jsx("option", { children: "HOUSEKEEPING" }),
                              r.jsx("option", { children: "OTHER" }),
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("label", {
                        className: "full",
                        children: [
                          r.jsxs("span", {
                            children: [
                              "Notes / Reference ",
                              r.jsx("small", { children: "(optional)" }),
                            ],
                          }),
                          r.jsx("textarea", {
                            value: _.notes,
                            onChange: (q) => z("notes", q.target.value),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("section", {
                className: "panel purchase-items-section",
                children: [
                  r.jsxs("div", {
                    className: "panel-head",
                    children: [
                      r.jsxs("div", {
                        children: [
                          r.jsx("h2", { children: "2. Purchased Stock Items" }),
                          r.jsx("p", {
                            children:
                              "Stock Master is the item. Supplier, rate, batch, expiry and purchase date belong to this receipt and never create a second logical item.",
                          }),
                        ],
                      }),
                      r.jsxs("button", {
                        type: "button",
                        className: "btn",
                        onClick: () => T((q) => [...q, Th()]),
                        children: [r.jsx(Lt, { size: 16 }), "Add Item"],
                      }),
                    ],
                  }),
                  k.map((q, W) =>
                    r.jsxs(
                      "div",
                      {
                        className: "panel",
                        style: { padding: 14, marginBottom: 10 },
                        children: [
                          r.jsxs("div", {
                            className: "form-grid",
                            children: [
                              r.jsxs("label", {
                                className: "full",
                                children: [
                                  r.jsx("span", { children: "Stock Item *" }),
                                  q.createNew
                                    ? r.jsx("input", {
                                        value: q.newName,
                                        onChange: (C) =>
                                          U(W, "newName", C.target.value),
                                        placeholder: "Standard item name",
                                      })
                                    : r.jsx(gy, {
                                        value: q.stockItem,
                                        placeholder: "Type item name to search",
                                        options: p.map((C) => ({
                                          value: ut(C),
                                          label: C.name,
                                          meta: C.baseUnit,
                                        })),
                                        onChange: (C) => {
                                          U(W, "stockItem", C);
                                          const S = p.find((j) => ut(j) === C);
                                          S && U(W, "unit", S.baseUnit || "kg");
                                        },
                                      }),
                                  r.jsx("button", {
                                    type: "button",
                                    className: "text-link",
                                    onClick: () =>
                                      U(W, "createNew", !q.createNew),
                                    children: q.createNew
                                      ? "Use existing item"
                                      : "Item genuinely missing? Create new Stock Master item",
                                  }),
                                ],
                              }),
                              q.createNew &&
                                r.jsxs(r.Fragment, {
                                  children: [
                                    r.jsxs("label", {
                                      children: [
                                        r.jsx("span", { children: "Category" }),
                                        r.jsx("select", {
                                          value: q.newCategory,
                                          onChange: (C) =>
                                            U(W, "newCategory", C.target.value),
                                          children: CS.map((C) =>
                                            r.jsx("option", { children: C }, C),
                                          ),
                                        }),
                                      ],
                                    }),
                                    r.jsxs("label", {
                                      children: [
                                        r.jsx("span", {
                                          children: "Standard UOM",
                                        }),
                                        r.jsx("select", {
                                          value: q.newUnit,
                                          onChange: (C) =>
                                            U(W, "newUnit", C.target.value),
                                          children: _h.map((C) =>
                                            r.jsx("option", { children: C }, C),
                                          ),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Quantity *" }),
                                  r.jsx("input", {
                                    type: "number",
                                    min: "0.001",
                                    step: "any",
                                    value: q.quantity,
                                    onChange: (C) =>
                                      U(W, "quantity", C.target.value),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "UOM *" }),
                                  r.jsx("select", {
                                    value: q.unit,
                                    onChange: (C) =>
                                      U(W, "unit", C.target.value),
                                    children: _h.map((C) =>
                                      r.jsx("option", { children: C }, C),
                                    ),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Rate *" }),
                                  r.jsx("input", {
                                    type: "number",
                                    min: "0",
                                    step: "0.01",
                                    value: q.rate,
                                    onChange: (C) =>
                                      U(W, "rate", C.target.value),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Amount" }),
                                  r.jsx("input", {
                                    readOnly: !0,
                                    value: bt(
                                      (Number(q.quantity) || 0) *
                                        (Number(q.rate) || 0),
                                    ),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsxs("span", {
                                    children: [
                                      "Batch / Lot ",
                                      r.jsx("small", {
                                        children: "(optional)",
                                      }),
                                    ],
                                  }),
                                  r.jsx("input", {
                                    value: q.batchNo,
                                    onChange: (C) =>
                                      U(W, "batchNo", C.target.value),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsxs("span", {
                                    children: [
                                      "Expiry Date ",
                                      r.jsx("small", {
                                        children: "(optional)",
                                      }),
                                    ],
                                  }),
                                  r.jsx("input", {
                                    type: "date",
                                    value: q.expiryDate,
                                    onChange: (C) =>
                                      U(W, "expiryDate", C.target.value),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          k.length > 1 &&
                            r.jsxs("button", {
                              type: "button",
                              className: "btn btn-danger",
                              onClick: () =>
                                T((C) => C.filter((S, j) => j !== W)),
                              children: [r.jsx(hl, { size: 15 }), "Remove"],
                            }),
                        ],
                      },
                      q.clientKey,
                    ),
                  ),
                ],
              }),
              r.jsxs("section", {
                className: "panel",
                children: [
                  r.jsxs("div", {
                    className: "panel-head",
                    children: [
                      r.jsxs("div", {
                        children: [
                          r.jsx("h2", { children: "3. Payment details" }),
                          r.jsx("p", {
                            children:
                              "Add each actual payment. The remaining balance is the due amount.",
                          }),
                        ],
                      }),
                      r.jsxs("button", {
                        type: "button",
                        className: "btn",
                        onClick: () => A((q) => [...q, NS()]),
                        children: [r.jsx(Lt, { size: 16 }), "Add Payment"],
                      }),
                    ],
                  }),
                  O.length === 0
                    ? r.jsx("p", {
                        className: "muted-note",
                        children:
                          "No payment recorded — this purchase will be Unpaid.",
                      })
                    : O.map((q, W) =>
                        r.jsxs(
                          "div",
                          {
                            className: "form-grid",
                            children: [
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Payment Mode" }),
                                  r.jsx("select", {
                                    value: q.mode,
                                    onChange: (C) =>
                                      Y(W, "mode", C.target.value),
                                    children: ES.map(([C, S]) =>
                                      r.jsx(
                                        "option",
                                        { value: C, children: S },
                                        C,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Amount" }),
                                  r.jsx("input", {
                                    type: "number",
                                    min: "0.01",
                                    step: "0.01",
                                    value: q.amount,
                                    onChange: (C) =>
                                      Y(W, "amount", C.target.value),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsxs("span", {
                                    children: [
                                      "Reference / Transaction No. ",
                                      r.jsx("small", {
                                        children: "(optional)",
                                      }),
                                    ],
                                  }),
                                  r.jsx("input", {
                                    value: q.reference,
                                    onChange: (C) =>
                                      Y(W, "reference", C.target.value),
                                  }),
                                ],
                              }),
                              r.jsxs("button", {
                                type: "button",
                                className: "btn btn-danger",
                                onClick: () =>
                                  A((C) => C.filter((S, j) => j !== W)),
                                children: [r.jsx(hl, { size: 15 }), "Remove"],
                              }),
                            ],
                          },
                          q.clientKey,
                        ),
                      ),
                ],
              }),
              r.jsxs("aside", {
                className: "panel purchase-summary",
                children: [
                  r.jsx("h2", { children: "4. Review totals" }),
                  r.jsxs("div", {
                    className: "summary-line",
                    children: [
                      r.jsx("span", { children: "Subtotal" }),
                      r.jsx("strong", { children: bt(le) }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Tax / GST" }),
                      r.jsx("input", {
                        type: "number",
                        min: "0",
                        step: "0.01",
                        value: _.tax,
                        onChange: (q) => z("tax", q.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Other Charges" }),
                      r.jsx("input", {
                        type: "number",
                        min: "0",
                        step: "0.01",
                        value: _.otherCharges,
                        onChange: (q) => z("otherCharges", q.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Discount" }),
                      r.jsx("input", {
                        type: "number",
                        min: "0",
                        step: "0.01",
                        value: _.discount,
                        onChange: (q) => z("discount", q.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "summary-line",
                    children: [
                      r.jsx("span", { children: "Purchase Total" }),
                      r.jsx("strong", { children: bt(ue) }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "summary-line",
                    children: [
                      r.jsx("span", { children: "Total Paid" }),
                      r.jsx("strong", { children: bt(V) }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "summary-line",
                    children: [
                      r.jsx("span", { children: "Balance / Due" }),
                      r.jsx("strong", { children: bt(G) }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "summary-line",
                    children: [
                      r.jsx("span", { children: "Payment Status" }),
                      r.jsx("strong", { children: Q }),
                    ],
                  }),
                  E &&
                    r.jsx("div", {
                      className: "inline-alert",
                      role: "alert",
                      children: E,
                    }),
                  r.jsx("button", {
                    className: "btn btn-primary btn-block",
                    disabled: P || y,
                    children: P ? "Saving…" : "Save Purchase & Receive Stock",
                  }),
                ],
              }),
            ],
          }),
        ],
      });
}
const _S = ["MASTER_ADMIN", "ADMIN", "CANTEEN_MANAGER"],
  TS = ["kg", "g", "mg", "l", "ml", "pcs", "dozen"],
  Qc = (n) => (n ? String(n).slice(0, 10) : ""),
  Ph = (n) => (Number(n.quantity) || 0) * (Number(n.rate) || 0),
  PS = () => ({
    stockItem: "",
    quantity: "",
    unit: "kg",
    rate: "",
    expiryDate: "",
  });
function Zo({ icon: n, label: a, value: o, detail: l }) {
  return r.jsxs("div", {
    className: "purchase-detail-metric",
    children: [
      m.createElement(n, { size: 17, "aria-hidden": !0 }),
      r.jsxs("div", {
        children: [
          r.jsx("span", { children: a }),
          r.jsx("strong", { children: o }),
          l && r.jsx("small", { children: l }),
        ],
      }),
    ],
  });
}
function da({ label: n, value: a, negative: o = !1, grand: l = !1 }) {
  return r.jsxs("div", {
    className: `purchase-money-row${l ? " grand" : ""}`,
    children: [
      r.jsx("span", { children: n }),
      r.jsxs("strong", { children: [o && "- ", bt(a)] }),
    ],
  });
}
function AS() {
  var X, q, W, C, S;
  const { id: n } = vv(),
    { user: a } = jt(),
    { push: o } = Ct(),
    [l, c] = m.useState(null),
    [d, p] = m.useState(!0),
    [h, y] = m.useState(""),
    [v, x] = m.useState(!1),
    [w, E] = m.useState(!1),
    [N, P] = m.useState(!1),
    [L, _] = m.useState(""),
    [b, k] = m.useState([]),
    [T, O] = m.useState([]),
    [A, z] = m.useState(null),
    U = m.useCallback(async () => {
      var j, $;
      (p(!0), y(""));
      try {
        c(
          (($ =
            (j = (await pe.get(`/purchases/${n}`)).data) == null
              ? void 0
              : j.data) == null
            ? void 0
            : $.purchase) || null,
        );
      } catch (F) {
        y(Le(F));
      } finally {
        p(!1);
      }
    }, [n]);
  m.useEffect(() => {
    U();
  }, [U]);
  const Y = async () => {
      var j, $, F;
      E(!0);
      try {
        const J = await pe.patch(`/purchases/${n}/cancel`);
        (c(
          ($ = (j = J.data) == null ? void 0 : j.data) == null
            ? void 0
            : $.purchase,
        ),
          x(!1),
          o(
            ((F = J.data) == null ? void 0 : F.message) || "Purchase cancelled",
            "success",
          ));
      } catch (J) {
        const se = Le(J);
        (x(!1), y(se), o(se, "error"));
      } finally {
        E(!1);
      }
    },
    le = async () => {
      var j, $, F, J, se;
      (E(!0), _(""));
      try {
        const [de, Ce] = await Promise.all([
          pe.get("/suppliers?status=ACTIVE"),
          pe.get("/ingredients?status=ACTIVE"),
        ]);
        (k(
          (($ = (j = de.data) == null ? void 0 : j.data) == null
            ? void 0
            : $.suppliers) || [],
        ),
          O(
            ((J = (F = Ce.data) == null ? void 0 : F.data) == null
              ? void 0
              : J.ingredients) || [],
          ),
          z({
            supplier: ((se = l.supplier) == null ? void 0 : se.id) || "",
            invoiceNo: l.invoiceNo || "",
            purchaseDate: Qc(l.purchaseDate),
            purchaseType: l.purchaseType || "GROCERY",
            dueDate: Qc(l.dueDate),
            tax: String(l.tax ?? 0),
            otherCharges: String(l.otherCharges ?? 0),
            discount: String(l.discount ?? 0),
            notes: l.notes || "",
            payments: (l.payments || []).map((Ee) => ({
              mode: Ee.mode || "CASH",
              amount: String(Ee.amount ?? ""),
              reference: Ee.reference || "",
            })),
            items: (l.items || []).map((Ee) => {
              var Ke, Re, te, Ae;
              return {
                stockItem:
                  ((Ke = Ee.ingredient) == null ? void 0 : Ke.id) || "",
                quantity: String(Ee.quantity ?? ""),
                unit:
                  Ee.unit ||
                  ((Re = Ee.ingredient) == null ? void 0 : Re.baseUnit) ||
                  "kg",
                rate: String(Ee.unitPrice ?? ""),
                batchNo:
                  Ee.batchNo ||
                  ((te = Ee.ingredientBatch) == null ? void 0 : te.batchNo) ||
                  "",
                expiryDate: Qc(
                  Ee.expiryDate ||
                    ((Ae = Ee.ingredientBatch) == null
                      ? void 0
                      : Ae.expiryDate),
                ),
              };
            }),
          }),
          P(!0));
      } catch (de) {
        _(Le(de));
      } finally {
        E(!1);
      }
    },
    ae = (j, $) => z((F) => ({ ...F, [j]: $ })),
    ce = (j, $, F) =>
      z((J) => ({
        ...J,
        items: J.items.map((se, de) => (de === j ? { ...se, [$]: F } : se)),
      })),
    Z = (j, $, F) =>
      z((J) => ({
        ...J,
        payments: J.payments.map((se, de) =>
          de === j ? { ...se, [$]: F } : se,
        ),
      })),
    ue = async () => {
      var j, $, F;
      if (!A || !A.supplier || !A.items.length) {
        _("Select a supplier and add at least one stock item.");
        return;
      }
      if (
        A.items.some(
          (J) => !J.stockItem || Number(J.quantity) <= 0 || Number(J.rate) < 0,
        )
      ) {
        _(
          "Every stock line needs an item, positive quantity and a valid rate.",
        );
        return;
      }
      (E(!0), _(""));
      try {
        const J = {
            ...A,
            tax: Number(A.tax) || 0,
            otherCharges: Number(A.otherCharges) || 0,
            discount: Number(A.discount) || 0,
            payments: A.payments
              .filter((de) => Number(de.amount) > 0)
              .map((de) => ({ ...de, amount: Number(de.amount) })),
            items: A.items.map((de) => ({
              ...de,
              quantity: Number(de.quantity),
              rate: Number(de.rate),
            })),
          },
          se = await pe.put(`/purchases/${n}`, J);
        (c(
          ($ = (j = se.data) == null ? void 0 : j.data) == null
            ? void 0
            : $.purchase,
        ),
          P(!1),
          o(
            ((F = se.data) == null ? void 0 : F.message) || "Purchase updated",
            "success",
          ));
      } catch (J) {
        _(Le(J));
      } finally {
        E(!1);
      }
    };
  if (d) return r.jsx(Sn, {});
  if (h && !l) return r.jsx(nt, { message: h, onRetry: U });
  if (!l) return r.jsx(nt, { message: "Purchase not found" });
  const V = l.items || [],
    G = Number(l.amountPaid || 0),
    Q = Number(l.balanceDue ?? Math.max(0, Number(l.total || 0) - G)),
    ee = _S.includes(a == null ? void 0 : a.role) && l.status !== "CANCELLED";
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        eyebrow: "Procurement",
        title: l.purchaseNo || "Purchase",
        description: "Supplier receipt and stock intake record.",
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs(Zt, {
              className: "btn",
              to: "/purchases",
              children: [r.jsx(ry, { size: 16 }), "Purchases"],
            }),
            r.jsxs("button", {
              className: "btn",
              onClick: U,
              children: [r.jsx(Ot, { size: 16 }), "Refresh"],
            }),
            ee &&
              r.jsxs("button", {
                className: "btn",
                onClick: le,
                disabled: w,
                children: [r.jsx(zu, { size: 16 }), "Edit Purchase"],
              }),
            ee &&
              r.jsx("button", {
                className: "btn btn-danger",
                onClick: () => x(!0),
                children: "Cancel Purchase",
              }),
          ],
        }),
      }),
      h && r.jsx("div", { className: "inline-alert", children: h }),
      r.jsxs("div", {
        className: "purchase-detail-layout",
        children: [
          r.jsxs("main", {
            className: "purchase-detail-main",
            children: [
              r.jsxs("section", {
                className: "panel purchase-detail-hero",
                children: [
                  r.jsx("div", {
                    className: "purchase-detail-hero-icon",
                    children: r.jsx(Iw, { size: 23 }),
                  }),
                  r.jsxs("div", {
                    className: "purchase-detail-hero-copy",
                    children: [
                      r.jsx("span", {
                        className: "section-kicker",
                        children: "Purchase record",
                      }),
                      r.jsx("h2", { children: l.purchaseNo || "Purchase" }),
                      r.jsxs("p", {
                        children: [
                          ((X = l.supplier) == null ? void 0 : X.company) ||
                            ((q = l.supplier) == null ? void 0 : q.name) ||
                            "Supplier not specified",
                          l.invoiceNo ? ` · Bill ${l.invoiceNo}` : "",
                        ],
                      }),
                    ],
                  }),
                  r.jsx(Mn, { children: l.status }),
                ],
              }),
              r.jsxs("section", {
                className: "purchase-detail-metrics",
                "aria-label": "Purchase summary",
                children: [
                  r.jsx(Zo, {
                    icon: hy,
                    label: "Supplier",
                    value:
                      ((W = l.supplier) == null ? void 0 : W.company) ||
                      ((C = l.supplier) == null ? void 0 : C.name) ||
                      "Not specified",
                    detail: (S = l.supplier) == null ? void 0 : S.name,
                  }),
                  r.jsx(Zo, {
                    icon: Iu,
                    label: "Purchase date",
                    value: ya(l.purchaseDate),
                    detail: l.dueDate ? `Due ${ya(l.dueDate)}` : null,
                  }),
                  r.jsx(Zo, {
                    icon: Ow,
                    label: "Received items",
                    value: `${V.length} ${V.length === 1 ? "line" : "lines"}`,
                    detail: l.purchaseType || "Standard purchase",
                  }),
                  r.jsx(Zo, {
                    icon: Ew,
                    label: "Grand total",
                    value: bt(l.total),
                    detail: l.paymentStatus || "Payment status unavailable",
                  }),
                ],
              }),
              r.jsxs("section", {
                className: "panel purchase-lines-card",
                children: [
                  r.jsxs("div", {
                    className: "panel-head purchase-lines-head",
                    children: [
                      r.jsxs("div", {
                        children: [
                          r.jsx("span", {
                            className: "section-kicker",
                            children: "Stock intake",
                          }),
                          r.jsx("h2", { children: "Received stock items" }),
                          r.jsx("p", {
                            children:
                              "Item history is preserved here while current quantities remain consolidated in Stock Master.",
                          }),
                        ],
                      }),
                      r.jsxs("span", {
                        className: "record-count",
                        children: [
                          V.length,
                          " ",
                          V.length === 1 ? "line" : "lines",
                        ],
                      }),
                    ],
                  }),
                  V.length
                    ? r.jsx("div", {
                        className: "table-shell purchase-detail-table-wrap",
                        children: r.jsxs("table", {
                          className: "purchase-detail-table",
                          children: [
                            r.jsx("thead", {
                              children: r.jsxs("tr", {
                                children: [
                                  r.jsx("th", { children: "Stock item" }),
                                  r.jsx("th", { children: "Quantity" }),
                                  r.jsx("th", { children: "Rate" }),
                                  r.jsx("th", { children: "Amount" }),
                                  r.jsx("th", { children: "Batch" }),
                                  r.jsx("th", { children: "Expiry" }),
                                ],
                              }),
                            }),
                            r.jsx("tbody", {
                              children: V.map((j, $) => {
                                var F, J, se, de;
                                return r.jsxs(
                                  "tr",
                                  {
                                    children: [
                                      r.jsxs("td", {
                                        children: [
                                          r.jsx("strong", {
                                            children:
                                              ((F = j.ingredient) == null
                                                ? void 0
                                                : F.name) || "Legacy item",
                                          }),
                                          r.jsx("small", {
                                            children:
                                              j.unit ||
                                              ((J = j.ingredient) == null
                                                ? void 0
                                                : J.baseUnit) ||
                                              "Unit not set",
                                          }),
                                        ],
                                      }),
                                      r.jsxs("td", {
                                        children: [
                                          j.quantity ?? "—",
                                          " ",
                                          j.unit ||
                                            ((se = j.ingredient) == null
                                              ? void 0
                                              : se.baseUnit) ||
                                            "",
                                        ],
                                      }),
                                      r.jsx("td", {
                                        children: bt(j.unitPrice),
                                      }),
                                      r.jsx("td", {
                                        children: r.jsx("strong", {
                                          children: bt(j.total),
                                        }),
                                      }),
                                      r.jsx("td", {
                                        children:
                                          j.batchNo ||
                                          ((de = j.ingredientBatch) == null
                                            ? void 0
                                            : de.batchNo) ||
                                          "—",
                                      }),
                                      r.jsx("td", {
                                        children: j.expiryDate
                                          ? ya(j.expiryDate)
                                          : "—",
                                      }),
                                    ],
                                  },
                                  j.id || $,
                                );
                              }),
                            }),
                          ],
                        }),
                      })
                    : r.jsx("div", {
                        className: "empty-inline",
                        children:
                          "No received stock lines are attached to this purchase.",
                      }),
                ],
              }),
            ],
          }),
          r.jsxs("aside", {
            className: "purchase-detail-side",
            children: [
              r.jsxs("section", {
                className: "panel purchase-total-card",
                children: [
                  r.jsxs("div", {
                    className: "panel-head",
                    children: [
                      r.jsxs("div", {
                        children: [
                          r.jsx("span", {
                            className: "section-kicker",
                            children: "Settlement",
                          }),
                          r.jsx("h2", { children: "Purchase total" }),
                        ],
                      }),
                      r.jsx(Rw, { size: 19 }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "purchase-money-list",
                    children: [
                      r.jsx(da, { label: "Subtotal", value: l.subtotal }),
                      r.jsx(da, { label: "Tax / GST", value: l.tax }),
                      r.jsx(da, {
                        label: "Other charges",
                        value: l.otherCharges || 0,
                      }),
                      r.jsx(da, {
                        label: "Discount",
                        value: l.discount || 0,
                        negative: !0,
                      }),
                      r.jsx(da, {
                        label: "Grand total",
                        value: l.total,
                        grand: !0,
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "purchase-payment-state",
                    children: [
                      r.jsx("span", { children: "Payment status" }),
                      r.jsx(Mn, { children: l.paymentStatus }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "purchase-balance",
                    children: [
                      r.jsx("span", { children: "Balance due" }),
                      r.jsx("strong", { children: bt(Q) }),
                    ],
                  }),
                ],
              }),
              r.jsxs("section", {
                className: "panel purchase-info-card",
                children: [
                  r.jsx("div", {
                    className: "panel-head",
                    children: r.jsxs("div", {
                      children: [
                        r.jsx("span", {
                          className: "section-kicker",
                          children: "Record details",
                        }),
                        r.jsx("h2", { children: "Reference" }),
                      ],
                    }),
                  }),
                  r.jsxs("dl", {
                    className: "purchase-detail-list",
                    children: [
                      r.jsxs("div", {
                        children: [
                          r.jsx("dt", { children: "Supplier bill" }),
                          r.jsx("dd", { children: l.invoiceNo || "—" }),
                        ],
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("dt", { children: "Purchase type" }),
                          r.jsx("dd", { children: l.purchaseType || "—" }),
                        ],
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("dt", { children: "Total paid" }),
                          r.jsx("dd", { children: bt(G) }),
                        ],
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("dt", { children: "Due date" }),
                          r.jsx("dd", {
                            children: l.dueDate ? ya(l.dueDate) : "—",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (l.payments || []).length > 0 &&
                r.jsxs("section", {
                  className: "panel purchase-info-card",
                  children: [
                    r.jsx("div", {
                      className: "panel-head",
                      children: r.jsxs("div", {
                        children: [
                          r.jsx("span", {
                            className: "section-kicker",
                            children: "Settlement history",
                          }),
                          r.jsx("h2", { children: "Payment allocations" }),
                        ],
                      }),
                    }),
                    r.jsx("div", {
                      className: "purchase-payment-list",
                      children: l.payments.map((j) =>
                        r.jsxs(
                          "div",
                          {
                            children: [
                              r.jsxs("div", {
                                children: [
                                  r.jsx("strong", {
                                    children: String(
                                      j.mode || "Payment",
                                    ).replaceAll("_", " "),
                                  }),
                                  j.reference &&
                                    r.jsx("small", { children: j.reference }),
                                ],
                              }),
                              r.jsx("strong", { children: bt(j.amount) }),
                            ],
                          },
                          j.id,
                        ),
                      ),
                    }),
                  ],
                }),
              l.notes &&
                r.jsxs("section", {
                  className: "panel purchase-info-card",
                  children: [
                    r.jsx("div", {
                      className: "panel-head",
                      children: r.jsxs("div", {
                        children: [
                          r.jsx("span", {
                            className: "section-kicker",
                            children: "Internal note",
                          }),
                          r.jsx("h2", { children: "Notes" }),
                        ],
                      }),
                    }),
                    r.jsx("p", {
                      className: "purchase-note",
                      children: l.notes,
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
      v &&
        r.jsx(yy, {
          title: "Cancel purchase?",
          message:
            "Cancellation reverses only unconsumed stock received by this purchase. It is rejected if the received batch has already been consumed or adjusted.",
          confirmLabel: w ? "Cancelling..." : "Cancel Purchase",
          danger: !0,
          onCancel: () => !w && x(!1),
          onConfirm: Y,
        }),
      N &&
        A &&
        r.jsx($t, {
          wide: !0,
          title: `Edit ${l.purchaseNo || "purchase"}`,
          onClose: () => !w && P(!1),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsxs("span", {
                className: "purchase-edit-footer-amount",
                children: [
                  "Items amount ",
                  r.jsx("strong", {
                    children: bt(A.items.reduce((j, $) => j + Ph($), 0)),
                  }),
                ],
              }),
              r.jsx("button", {
                className: "btn",
                type: "button",
                onClick: () => P(!1),
                disabled: w,
                children: "Discard",
              }),
              r.jsxs("button", {
                className: "btn btn-primary",
                type: "button",
                onClick: ue,
                disabled: w,
                children: [
                  r.jsx(uy, { size: 16 }),
                  w ? "Saving..." : "Save changes",
                ],
              }),
            ],
          }),
          children: r.jsxs("div", {
            className: "purchase-edit-form",
            children: [
              L && r.jsx("div", { className: "inline-alert", children: L }),
              r.jsxs("div", {
                className: "form-grid",
                children: [
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Supplier *" }),
                      r.jsxs("select", {
                        value: A.supplier,
                        onChange: (j) => ae("supplier", j.target.value),
                        children: [
                          r.jsx("option", {
                            value: "",
                            children: "Select supplier",
                          }),
                          b.map((j) =>
                            r.jsx(
                              "option",
                              { value: j.id, children: j.company || j.name },
                              j.id,
                            ),
                          ),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Purchase date" }),
                      r.jsx("input", {
                        type: "date",
                        value: A.purchaseDate,
                        onChange: (j) => ae("purchaseDate", j.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Supplier bill" }),
                      r.jsx("input", {
                        value: A.invoiceNo,
                        onChange: (j) => ae("invoiceNo", j.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Purchase type" }),
                      r.jsxs("select", {
                        value: A.purchaseType,
                        onChange: (j) => ae("purchaseType", j.target.value),
                        children: [
                          r.jsx("option", { children: "GROCERY" }),
                          r.jsx("option", { children: "VEGETABLE" }),
                          r.jsx("option", { children: "KITCHEN_RESOURCE" }),
                          r.jsx("option", { children: "HOUSEKEEPING" }),
                          r.jsx("option", { children: "OTHER" }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    className: "full",
                    children: [
                      r.jsx("span", { children: "Notes" }),
                      r.jsx("textarea", {
                        value: A.notes,
                        onChange: (j) => ae("notes", j.target.value),
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className: "purchase-edit-lines-head",
                children: [
                  r.jsxs("div", {
                    children: [
                      r.jsx("h3", { children: "Stock items" }),
                      r.jsx("p", {
                        children:
                          "Add a missed item or correct quantity, rate, batch and expiry.",
                      }),
                    ],
                  }),
                  r.jsxs("button", {
                    className: "btn",
                    type: "button",
                    onClick: () =>
                      z((j) => ({ ...j, items: [...j.items, PS()] })),
                    children: [r.jsx(Lt, { size: 16 }), "Add item"],
                  }),
                ],
              }),
              r.jsx("div", {
                className: "purchase-edit-lines",
                children: A.items.map((j, $) =>
                  r.jsxs(
                    "div",
                    {
                      className: "purchase-edit-line",
                      children: [
                        r.jsxs("label", {
                          children: [
                            r.jsx("span", { children: "Stock item" }),
                            r.jsxs("select", {
                              value: j.stockItem,
                              onChange: (F) =>
                                ce($, "stockItem", F.target.value),
                              children: [
                                r.jsx("option", {
                                  value: "",
                                  children: "Select stock item",
                                }),
                                T.map((F) =>
                                  r.jsxs(
                                    "option",
                                    {
                                      value: F.id,
                                      children: [F.name, " · ", F.baseUnit],
                                    },
                                    F.id,
                                  ),
                                ),
                              ],
                            }),
                          ],
                        }),
                        r.jsxs("label", {
                          children: [
                            r.jsx("span", { children: "Quantity" }),
                            r.jsx("input", {
                              type: "number",
                              min: "0.001",
                              step: "any",
                              value: j.quantity,
                              onChange: (F) =>
                                ce($, "quantity", F.target.value),
                            }),
                          ],
                        }),
                        r.jsxs("label", {
                          children: [
                            r.jsx("span", { children: "Unit" }),
                            r.jsx("select", {
                              value: j.unit,
                              onChange: (F) => ce($, "unit", F.target.value),
                              children: TS.map((F) =>
                                r.jsx("option", { children: F }, F),
                              ),
                            }),
                          ],
                        }),
                        r.jsxs("label", {
                          children: [
                            r.jsx("span", { children: "Rate" }),
                            r.jsx("input", {
                              type: "number",
                              min: "0",
                              step: "0.01",
                              value: j.rate,
                              onChange: (F) => ce($, "rate", F.target.value),
                            }),
                          ],
                        }),
                        r.jsxs("label", {
                          children: [
                            r.jsx("span", { children: "Amount" }),
                            r.jsx("output", {
                              className: "purchase-edit-amount",
                              children: bt(Ph(j)),
                            }),
                          ],
                        }),
                        r.jsxs("label", {
                          children: [
                            r.jsx("span", { children: "Batch" }),
                            r.jsx("input", {
                              value: j.batchNo,
                              onChange: (F) => ce($, "batchNo", F.target.value),
                            }),
                          ],
                        }),
                        r.jsxs("label", {
                          children: [
                            r.jsx("span", { children: "Expiry" }),
                            r.jsx("input", {
                              type: "date",
                              value: j.expiryDate,
                              onChange: (F) =>
                                ce($, "expiryDate", F.target.value),
                            }),
                          ],
                        }),
                        A.items.length > 1 &&
                          r.jsx("button", {
                            className: "icon-btn purchase-remove-line",
                            type: "button",
                            title: "Remove item",
                            "aria-label": "Remove item",
                            onClick: () =>
                              z((F) => ({
                                ...F,
                                items: F.items.filter((J, se) => se !== $),
                              })),
                            children: r.jsx(hl, { size: 16 }),
                          }),
                      ],
                    },
                    `${j.stockItem}-${$}`,
                  ),
                ),
              }),
              r.jsxs("div", {
                className: "purchase-edit-payments",
                children: [
                  r.jsx("div", {
                    className: "purchase-edit-lines-head",
                    children: r.jsxs("div", {
                      children: [
                        r.jsx("h3", { children: "Payment allocations" }),
                        r.jsx("p", {
                          children:
                            "Edit the amount paid against this purchase.",
                        }),
                      ],
                    }),
                  }),
                  A.payments.length
                    ? A.payments.map((j, $) =>
                        r.jsxs(
                          "div",
                          {
                            className: "purchase-edit-payment",
                            children: [
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Mode" }),
                                  r.jsx("select", {
                                    value: j.mode,
                                    onChange: (F) =>
                                      Z($, "mode", F.target.value),
                                    children: [
                                      "CASH",
                                      "UPI",
                                      "BANK_TRANSFER",
                                      "CARD",
                                      "OTHER",
                                    ].map((F) =>
                                      r.jsx("option", { children: F }, F),
                                    ),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Amount" }),
                                  r.jsx("input", {
                                    type: "number",
                                    min: "0",
                                    step: "0.01",
                                    value: j.amount,
                                    onChange: (F) =>
                                      Z($, "amount", F.target.value),
                                  }),
                                ],
                              }),
                              r.jsxs("label", {
                                children: [
                                  r.jsx("span", { children: "Reference" }),
                                  r.jsx("input", {
                                    value: j.reference,
                                    onChange: (F) =>
                                      Z($, "reference", F.target.value),
                                  }),
                                ],
                              }),
                            ],
                          },
                          `${j.mode}-${$}`,
                        ),
                      )
                    : r.jsx("p", {
                        className: "muted-note",
                        children: "No payment allocation recorded.",
                      }),
                ],
              }),
              r.jsxs("div", {
                className: "form-grid purchase-edit-costs",
                children: [
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Tax / GST" }),
                      r.jsx("input", {
                        type: "number",
                        min: "0",
                        step: "0.01",
                        value: A.tax,
                        onChange: (j) => ae("tax", j.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Other charges" }),
                      r.jsx("input", {
                        type: "number",
                        min: "0",
                        step: "0.01",
                        value: A.otherCharges,
                        onChange: (j) => ae("otherCharges", j.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Discount" }),
                      r.jsx("input", {
                        type: "number",
                        min: "0",
                        step: "0.01",
                        value: A.discount,
                        onChange: (j) => ae("discount", j.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Due date" }),
                      r.jsx("input", {
                        type: "date",
                        value: A.dueDate,
                        onChange: (j) => ae("dueDate", j.target.value),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
const Ah = ["DRAFT", "ACTIVE", "EXPIRED", "TERMINATED", "CANCELLED"],
  Kc = {
    contractNumber: "",
    title: "",
    startDate: "",
    endDate: "",
    status: "DRAFT",
    contractValue: "",
    billingType: "",
    billingCycle: "",
    notes: "",
  },
  Lh = (n) => {
    var a, o, l, c, d, p;
    return (
      ((o = (a = n == null ? void 0 : n.response) == null ? void 0 : a.data) ==
      null
        ? void 0
        : o.message) ||
      ((p =
        (d =
          (c =
            (l = n == null ? void 0 : n.response) == null ? void 0 : l.data) ==
          null
            ? void 0
            : c.errors) == null
          ? void 0
          : d.map) == null
        ? void 0
        : p.call(d, (h) => h.msg).join(", ")) ||
      (n == null ? void 0 : n.message) ||
      "Request failed"
    );
  },
  LS = (n) =>
    n == null || n === ""
      ? "—"
      : new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 2,
        }).format(Number(n)),
  Gc = (n) =>
    n
      ? new Date(`${String(n).slice(0, 10)}T00:00:00`).toLocaleDateString(
          "en-IN",
        )
      : "—";
function DS() {
  const n = pn(),
    { user: a } = jt(),
    { activeCanteen: o } = Ou(),
    l = Ct(),
    c = ["MASTER_ADMIN", "ADMIN", "CANTEEN_MANAGER"].includes(
      a == null ? void 0 : a.role,
    ),
    [d, p] = m.useState([]),
    [h, y] = m.useState({}),
    [v, x] = m.useState(!0),
    [w, E] = m.useState(""),
    [N, P] = m.useState(""),
    [L, _] = m.useState(!1),
    [b, k] = m.useState(null),
    [T, O] = m.useState(Kc),
    [A, z] = m.useState(!1),
    U = m.useCallback(async () => {
      if (o != null && o.id) {
        (x(!0), E(""));
        try {
          const Z = await Dc.list(N ? { status: N } : void 0);
          (p(Z.data.data.contracts || []), y(Z.data.data.summary || {}));
        } catch (Z) {
          E(Lh(Z));
        } finally {
          x(!1);
        }
      }
    }, [o == null ? void 0 : o.id, N]);
  m.useEffect(() => {
    U();
  }, [U]);
  const Y = (Z) => {
      (k(Z || null),
        O(
          Z
            ? Object.fromEntries(Object.keys(Kc).map((ue) => [ue, Z[ue] ?? ""]))
            : { ...Kc },
        ),
        _(!0));
    },
    le = async (Z) => {
      if ((Z.preventDefault(), T.endDate < T.startDate)) {
        l("End Date cannot be before Start Date", "error");
        return;
      }
      await n(async () => {
        z(!0);
        try {
          (b ? await Dc.update(b.id, T) : await Dc.create(T),
            l(b ? "Contract updated" : "Contract created", "success"),
            _(!1));
          try {
            await U();
          } catch {
            l(
              "Contract was saved, but the list could not be refreshed. Use Refresh to reload it.",
              "error",
            );
          }
        } catch (ue) {
          l(Lh(ue), "error");
        } finally {
          z(!1);
        }
      });
    },
    ae = h.activeContract,
    ce = [
      { key: "contractNumber", label: "Contract No." },
      {
        key: "title",
        label: "Contract Title",
        render: (Z) =>
          r.jsxs(r.Fragment, {
            children: [
              r.jsx("strong", { children: Z.title }),
              r.jsxs("div", {
                className: "muted-note",
                children: [
                  Z.billingType || "—",
                  Z.billingCycle ? ` · ${Z.billingCycle}` : "",
                ],
              }),
            ],
          }),
      },
      { key: "startDate", label: "Start", render: (Z) => Gc(Z.startDate) },
      {
        key: "endDate",
        label: "Expiry",
        render: (Z) =>
          r.jsxs(r.Fragment, {
            children: [
              r.jsx("strong", { children: Gc(Z.endDate) }),
              r.jsx("div", {
                className: "muted-note",
                children:
                  Z.daysRemaining >= 0
                    ? `${Z.daysRemaining} days remaining`
                    : `Expired ${Math.abs(Z.daysRemaining)} days ago`,
              }),
            ],
          }),
      },
      {
        key: "contractValue",
        label: "Value",
        render: (Z) => LS(Z.contractValue),
      },
      {
        key: "status",
        label: "Status",
        render: (Z) => r.jsx(Mn, { children: Z.status }),
      },
      {
        key: "actions",
        label: "Actions",
        render: (Z) =>
          c
            ? r.jsx("button", {
                className: "icon-btn",
                onClick: () => Y(Z),
                "aria-label": "Edit contract",
                children: r.jsx(zu, { size: 16 }),
              })
            : "—",
      },
    ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Contracts",
        description: `Contracts for ${(o == null ? void 0 : o.name) || "the selected canteen"}. Expiry is informational and does not block normal operations.`,
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: U,
              children: [r.jsx(Ot, { size: 16 }), "Refresh"],
            }),
            c &&
              r.jsxs("button", {
                className: "btn btn-primary",
                onClick: () => Y(),
                children: [r.jsx(Lt, { size: 16 }), "Add Contract"],
              }),
          ],
        }),
      }),
      r.jsxs("div", {
        className: "metrics-grid metrics-four compact-metrics",
        children: [
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsxs("div", {
                className: "metric-head",
                children: [
                  r.jsx("span", { children: "Active contract" }),
                  r.jsx(wh, {}),
                ],
              }),
              r.jsx("strong", {
                className: "metric-value",
                children: (ae == null ? void 0 : ae.contractNumber) || "None",
              }),
              r.jsx("span", {
                className: "metric-meta",
                children:
                  (ae == null ? void 0 : ae.title) ||
                  "No currently active contract",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsxs("div", {
                className: "metric-head",
                children: [
                  r.jsx("span", { children: "Expiry date" }),
                  r.jsx(fu, {}),
                ],
              }),
              r.jsx("strong", {
                className: "metric-value",
                children: ae ? Gc(ae.endDate) : "—",
              }),
              r.jsx("span", {
                className: "metric-meta",
                children: ae
                  ? `${ae.daysRemaining} days remaining`
                  : "No active expiry",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsxs("div", {
                className: "metric-head",
                children: [
                  r.jsx("span", { children: "Expiring soon" }),
                  r.jsx(fu, {}),
                ],
              }),
              r.jsx("strong", {
                className: "metric-value",
                children: h.expiringSoonCount || 0,
              }),
              r.jsxs("span", {
                className: "metric-meta",
                children: [
                  "Active contracts within ",
                  h.soonDays || 30,
                  " days",
                ],
              }),
            ],
          }),
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsxs("div", {
                className: "metric-head",
                children: [
                  r.jsx("span", { children: "Total contracts" }),
                  r.jsx(wh, {}),
                ],
              }),
              r.jsx("strong", {
                className: "metric-value",
                children: d.length,
              }),
              r.jsx("span", {
                className: "metric-meta",
                children: "In current filter",
              }),
            ],
          }),
        ],
      }),
      r.jsxs("section", {
        className: "panel",
        children: [
          r.jsx("div", {
            className: "toolbar",
            children: r.jsxs("select", {
              className: "large-select",
              value: N,
              onChange: (Z) => P(Z.target.value),
              children: [
                r.jsx("option", { value: "", children: "All statuses" }),
                Ah.map((Z) => r.jsx("option", { children: Z }, Z)),
              ],
            }),
          }),
          w
            ? r.jsx(nt, { message: w, onRetry: U })
            : r.jsx(Bt, {
                columns: ce,
                rows: d,
                loading: v,
                emptyTitle: "No contracts found",
              }),
        ],
      }),
      L &&
        r.jsx($t, {
          wide: !0,
          title: b ? "Edit Contract" : "Add Contract",
          onClose: () => !A && _(!1),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                onClick: () => _(!1),
                disabled: A,
                children: "Cancel",
              }),
              r.jsx("button", {
                className: "btn btn-primary",
                form: "contract-form",
                disabled: A,
                children: A ? "Saving…" : "Save Contract",
              }),
            ],
          }),
          children: r.jsxs("form", {
            id: "contract-form",
            className: "form-grid",
            onSubmit: le,
            children: [
              r.jsx(Oe, {
                label: "Contract Number",
                children: r.jsx("input", {
                  required: !0,
                  maxLength: "60",
                  value: T.contractNumber,
                  onChange: (Z) =>
                    O((ue) => ({
                      ...ue,
                      contractNumber: Z.target.value.toUpperCase(),
                    })),
                }),
              }),
              r.jsx(Oe, {
                label: "Contract Title",
                children: r.jsx("input", {
                  required: !0,
                  minLength: "2",
                  maxLength: "160",
                  value: T.title,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, title: Z.target.value })),
                }),
              }),
              r.jsx(Oe, {
                label: "Canteen",
                children: r.jsx("input", {
                  value: (o == null ? void 0 : o.name) || "",
                  disabled: !0,
                }),
              }),
              r.jsx(Oe, {
                label: "Status",
                children: r.jsx("select", {
                  value: T.status,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, status: Z.target.value })),
                  children: Ah.map((Z) => r.jsx("option", { children: Z }, Z)),
                }),
              }),
              r.jsx(Oe, {
                label: "Start Date",
                children: r.jsx("input", {
                  required: !0,
                  type: "date",
                  value: T.startDate,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, startDate: Z.target.value })),
                }),
              }),
              r.jsx(Oe, {
                label: "End Date",
                children: r.jsx("input", {
                  required: !0,
                  type: "date",
                  min: T.startDate || void 0,
                  value: T.endDate,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, endDate: Z.target.value })),
                }),
              }),
              r.jsx(Oe, {
                label: "Contract Value (optional)",
                children: r.jsx("input", {
                  type: "number",
                  min: "0",
                  step: "0.01",
                  value: T.contractValue,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, contractValue: Z.target.value })),
                }),
              }),
              r.jsx(Oe, {
                label: "Billing Type (optional)",
                children: r.jsx("input", {
                  maxLength: "60",
                  placeholder: "e.g. Fixed, Per Meal",
                  value: T.billingType,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, billingType: Z.target.value })),
                }),
              }),
              r.jsx(Oe, {
                label: "Billing Cycle (optional)",
                children: r.jsx("input", {
                  maxLength: "60",
                  placeholder: "e.g. Monthly",
                  value: T.billingCycle,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, billingCycle: Z.target.value })),
                }),
              }),
              r.jsx(Oe, {
                label: "Notes",
                full: !0,
                children: r.jsx("textarea", {
                  rows: "4",
                  maxLength: "2000",
                  value: T.notes,
                  onChange: (Z) =>
                    O((ue) => ({ ...ue, notes: Z.target.value })),
                }),
              }),
            ],
          }),
        }),
    ],
  });
}
function OS() {
  const n = pn(),
    { user: a, changePassword: o } = jt(),
    l = bn(),
    [c, d] = m.useState(""),
    [p, h] = m.useState(""),
    [y, v] = m.useState(""),
    [x, w] = m.useState(!1),
    [E, N] = m.useState(!1),
    [P, L] = m.useState(""),
    _ = m.useMemo(() => p.length >= 8 && p === y && p !== c, [c, p, y]);
  if (!a) return r.jsx(On, { to: "/login", replace: !0 });
  if (!a.mustChangePassword)
    return r.jsx(On, { to: "/dashboard", replace: !0 });
  const b = async (k) => {
    (k.preventDefault(),
      await n(async () => {
        if ((L(""), !_)) {
          L(
            p !== y
              ? "New passwords do not match."
              : "Use a new password of at least 8 characters.",
          );
          return;
        }
        N(!0);
        try {
          (await o(c, p),
            l("/login", { replace: !0, state: { passwordChanged: !0 } }));
        } catch (T) {
          L(Le(T));
        } finally {
          N(!1);
        }
      }));
  };
  return r.jsxs("main", {
    className: "login-page",
    children: [
      r.jsx("section", {
        className: "login-brand",
        children: r.jsxs("div", {
          className: "login-brand-inner",
          children: [
            r.jsx("div", { className: "hero-mark", children: r.jsx(Pw, {}) }),
            r.jsx("h1", { children: "Secure your manager account" }),
            r.jsx("p", {
              children:
                "Your temporary password worked. Set a private password before accessing canteen operations.",
            }),
          ],
        }),
      }),
      r.jsx("section", {
        className: "login-form-wrap",
        children: r.jsxs("form", {
          className: "login-card",
          onSubmit: b,
          children: [
            r.jsxs("div", {
              children: [
                r.jsx("h2", { children: "Change password" }),
                r.jsx("p", {
                  children: "This is required on your first successful login.",
                }),
              ],
            }),
            P && r.jsx("div", { className: "form-error", children: P }),
            r.jsxs("label", {
              children: [
                "Temporary password",
                r.jsx("input", {
                  type: x ? "text" : "password",
                  value: c,
                  onChange: (k) => d(k.target.value),
                  required: !0,
                  minLength: 8,
                }),
              ],
            }),
            r.jsxs("label", {
              children: [
                "New password",
                r.jsx("input", {
                  type: x ? "text" : "password",
                  value: p,
                  onChange: (k) => h(k.target.value),
                  required: !0,
                  minLength: 8,
                }),
              ],
            }),
            r.jsxs("label", {
              children: [
                "Confirm new password",
                r.jsx("input", {
                  type: x ? "text" : "password",
                  value: y,
                  onChange: (k) => v(k.target.value),
                  required: !0,
                  minLength: 8,
                }),
              ],
            }),
            r.jsxs("button", {
              type: "button",
              className: "btn",
              onClick: () => w((k) => !k),
              children: [
                x ? r.jsx(ly, { size: 16 }) : r.jsx(Fu, { size: 16 }),
                " ",
                x ? "Hide" : "Show",
                " passwords",
              ],
            }),
            r.jsx("button", {
              className: "btn btn-primary btn-lg login-submit",
              disabled: E,
              children: E ? "Changing…" : "Change password",
            }),
          ],
        }),
      }),
    ],
  });
}
function IS() {
  const n = pn(),
    a = Ct(),
    [o, l] = m.useState(""),
    [c, d] = m.useState(!1),
    [p, h] = m.useState(""),
    [y, v] = m.useState("");
  async function x(w) {
    (w.preventDefault(),
      await n(async () => {
        var E;
        (v(""), d(!0));
        try {
          const P =
            ((E = (await cs.forgotPassword({ email: o })).data) == null
              ? void 0
              : E.message) ||
            "If an active account exists for that email, a password reset link has been sent.";
          (h(P), a(P, "success"));
        } catch (N) {
          const P = Le(N);
          (v(P), a(P, "error"));
        } finally {
          d(!1);
        }
      }));
  }
  return r.jsxs("main", {
    className: "login-page",
    children: [
      r.jsx("section", {
        className: "login-brand",
        children: r.jsxs("div", {
          className: "login-brand-inner",
          children: [
            r.jsx("div", { className: "hero-mark", children: r.jsx($u, {}) }),
            r.jsx("span", {
              className: "section-kicker light",
              children: "Account recovery",
            }),
            r.jsx("h1", { children: "Reset your password securely." }),
            r.jsx("p", {
              children:
                "We will email a time-limited, single-use reset link to the registered address.",
            }),
          ],
        }),
      }),
      r.jsx("section", {
        className: "login-form-wrap",
        children: r.jsxs("form", {
          className: "login-card",
          onSubmit: x,
          children: [
            r.jsxs("div", {
              children: [
                r.jsx("span", {
                  className: "section-kicker",
                  children: "Forgot password",
                }),
                r.jsx("h2", { children: "Request a reset link" }),
                r.jsx("p", {
                  children: "Enter the email used for your account.",
                }),
              ],
            }),
            p &&
              r.jsxs("div", {
                className: "form-success",
                children: [
                  r.jsx(Cw, { size: 17 }),
                  r.jsx("span", { children: p }),
                ],
              }),
            y &&
              r.jsxs("div", {
                className: "form-error",
                children: [
                  r.jsx(Mu, { size: 17 }),
                  r.jsx("span", { children: y }),
                ],
              }),
            r.jsxs("label", {
              children: [
                "Email address",
                r.jsx("input", {
                  type: "email",
                  required: !0,
                  autoComplete: "email",
                  value: o,
                  onChange: (w) => l(w.target.value),
                  disabled: c,
                }),
              ],
            }),
            r.jsx("button", {
              className: "btn btn-primary btn-lg login-submit",
              disabled: c,
              children: c ? "Sending…" : "Send reset link",
            }),
            r.jsx(Zt, { to: "/login", children: "Back to sign in" }),
          ],
        }),
      }),
    ],
  });
}
function MS() {
  const n = pn(),
    a = Ct(),
    [o] = Nu(),
    l = o.get("token") || "",
    c = bn(),
    [d, p] = m.useState(""),
    [h, y] = m.useState(""),
    [v, x] = m.useState(!1),
    [w, E] = m.useState(""),
    N = m.useMemo(() => !l, [l]);
  async function P(L) {
    (L.preventDefault(),
      await n(async () => {
        if ((E(""), d.length < 8)) {
          const _ = "Password must be at least 8 characters.";
          (E(_), a(_, "error"));
          return;
        }
        if (d !== h) {
          const _ = "Passwords do not match.";
          (E(_), a(_, "error"));
          return;
        }
        x(!0);
        try {
          (await cs.resetPassword({ token: l, newPassword: d }),
            a("Password reset successfully", "success"),
            c("/login", { replace: !0, state: { passwordReset: !0 } }));
        } catch (_) {
          const b = Le(_);
          (E(b), a(b, "error"));
        } finally {
          x(!1);
        }
      }));
  }
  return r.jsxs("main", {
    className: "login-page",
    children: [
      r.jsx("section", {
        className: "login-brand",
        children: r.jsxs("div", {
          className: "login-brand-inner",
          children: [
            r.jsx("div", { className: "hero-mark", children: r.jsx($u, {}) }),
            r.jsx("span", {
              className: "section-kicker light",
              children: "Account recovery",
            }),
            r.jsx("h1", { children: "Choose a new password." }),
            r.jsx("p", {
              children:
                "Your reset link is time-limited and can only be used once.",
            }),
          ],
        }),
      }),
      r.jsx("section", {
        className: "login-form-wrap",
        children: r.jsxs("form", {
          className: "login-card",
          onSubmit: P,
          children: [
            r.jsxs("div", {
              children: [
                r.jsx("span", {
                  className: "section-kicker",
                  children: "Reset password",
                }),
                r.jsx("h2", { children: "Set a new password" }),
              ],
            }),
            (w || N) &&
              r.jsxs("div", {
                className: "form-error",
                children: [
                  r.jsx(Mu, { size: 17 }),
                  r.jsx("span", {
                    children: N ? "This reset link is missing or invalid." : w,
                  }),
                ],
              }),
            r.jsxs("label", {
              children: [
                "New password",
                r.jsx("input", {
                  type: "password",
                  minLength: "8",
                  required: !0,
                  autoComplete: "new-password",
                  value: d,
                  onChange: (L) => p(L.target.value),
                  disabled: v || N,
                }),
              ],
            }),
            r.jsxs("label", {
              children: [
                "Confirm new password",
                r.jsx("input", {
                  type: "password",
                  minLength: "8",
                  required: !0,
                  autoComplete: "new-password",
                  value: h,
                  onChange: (L) => y(L.target.value),
                  disabled: v || N,
                }),
              ],
            }),
            r.jsx("button", {
              className: "btn btn-primary btn-lg login-submit",
              disabled: v || N,
              children: v ? "Resetting…" : "Reset password",
            }),
            r.jsx(Zt, { to: "/login", children: "Back to sign in" }),
          ],
        }),
      }),
    ],
  });
}
const fa = console,
  mu = ["Breakfast", "Lunch", "Snacks", "Dinner", "Night", "Extra Food"],
  Dh = [
    ["CASH", "Cash"],
    ["BTC", "BTC"],
    ["STC", "STC (Monthly Payment)"],
  ],
  FS = () => new Date().toISOString().slice(0, 10);
let zS = 0;
const il = (n) => ({
    key: `sales-row-${++zS}`,
    category: n,
    rate: "",
    quantity: "",
    paymentMode: "CASH",
  }),
  Oh = () => ({ saleDate: FS(), notes: "", entries: mu.map(il) }),
  Sy = (n) => {
    if (!/^\d+(\.\d{1,2})?$/.test(String(n)))
      throw new Error(
        "Rate must be a positive number with up to two decimal places.",
      );
    const [a, o = ""] = String(n).split("."),
      l = Number(a) * 100 + Number(o.padEnd(2, "0"));
    if (!Number.isSafeInteger(l) || l > 99999999999999)
      throw new Error("Rate is too large.");
    return l;
  },
  by = (n) => {
    if (n.legacyAmount != null && n.rate === "" && n.quantity === "")
      return n.legacyAmount;
    if (n.rate === "" || n.quantity === "") return 0;
    const a = Sy(n.rate),
      o = Number(n.quantity);
    if (
      !Number.isFinite(o) ||
      o <= 0 ||
      o > 999999999999 ||
      !/^\d+(\.\d{1,3})?$/.test(String(n.quantity))
    )
      throw new Error(
        "Qty must be greater than zero, with up to three decimal places.",
      );
    return Number((BigInt(a) * BigInt(Math.round(o * 1e3)) + 500n) / 1000n);
  },
  Yc = (n) => {
    try {
      return by(n);
    } catch {
      return 0;
    }
  },
  jn = (n) => ve(Number(n || 0) / 100),
  ky = (n) =>
    n === "BILL_TO_COMPANY"
      ? "BTC"
      : n === "STC"
        ? "STC (Monthly Payment)"
        : "Cash";
function US() {
  const n = Ct(),
    a = pn(),
    [o, l] = m.useState(null),
    [c, d] = m.useState([]),
    [p, h] = m.useState(!0),
    [y, v] = m.useState(""),
    [x, w] = m.useState(""),
    [E, N] = m.useState(!1),
    [P, L] = m.useState(!1),
    [_, b] = m.useState(null),
    [k, T] = m.useState(""),
    [O, A] = m.useState(1),
    [z, U] = m.useState(10),
    [Y, le] = m.useState(Oh),
    ae = async () => {
      (h(!0), v(""), fa.info("Loading daily sales"));
      try {
        const S = await Oc.list();
        d(S.data.data.sales || []);
      } catch (S) {
        (fa.error("Daily sales load failed", { message: Le(S) }), v(Le(S)));
      } finally {
        h(!1);
      }
    };
  m.useEffect(() => {
    ae();
  }, []);
  const ce = (S, j, $) =>
      le((F) => ({
        ...F,
        entries: F.entries.map((J) => (J.key === S ? { ...J, [j]: $ } : J)),
      })),
    Z = (S) => {
      (fa.info("Adding sales rate row", { category: S }),
        le((j) => ({ ...j, entries: [...j.entries, il(S)] })));
    },
    ue = (S) =>
      le((j) => ({ ...j, entries: j.entries.filter(($) => $.key !== S) })),
    V = m.useMemo(
      () =>
        Y.entries.reduce(
          (S, j) => {
            const $ = Yc(j);
            return ((S[j.paymentMode] += $), (S.total += $), S);
          },
          { CASH: 0, BTC: 0, STC: 0, total: 0 },
        ),
      [Y.entries],
    ),
    G = () => {
      (b(null), le(Oh()), w(""), N(!0));
    },
    Q = (S) => {
      const j = (S.entries || []).map(($) => ({
        ...il($.category),
        rate: $.rate == null ? "" : String(Number($.rate) / 100),
        quantity: $.quantity == null ? "" : String($.quantity),
        paymentMode: $.channel === "BILL_TO_COMPANY" ? "BTC" : $.channel,
        legacyAmount: $.rate == null ? Number($.amount) : null,
        notes: $.notes,
      }));
      for (const $ of mu) j.some((F) => F.category === $) || j.push(il($));
      (b(S.id),
        le({
          saleDate: String(S.saleDate).slice(0, 10),
          notes: S.notes || "",
          entries: j,
        }),
        w(""),
        N(!0));
    },
    ee = async (S) => {
      (S.preventDefault(),
        await a(async () => {
          (L(!0), w(""));
          try {
            const j = Y.entries
              .filter(
                (F) =>
                  F.rate !== "" || F.quantity !== "" || F.legacyAmount != null,
              )
              .map((F) => {
                const J = by(F);
                if (
                  F.legacyAmount != null &&
                  F.rate === "" &&
                  F.quantity === ""
                )
                  return {
                    category: F.category,
                    channel:
                      F.paymentMode === "BTC"
                        ? "BILL_TO_COMPANY"
                        : F.paymentMode,
                    amount: J,
                    rate: null,
                    quantity: null,
                    notes: F.notes,
                  };
                if (F.rate === "" || F.quantity === "")
                  throw new Error(`Enter rate and qty for ${F.category}.`);
                return {
                  category: F.category,
                  paymentMode: F.paymentMode,
                  rate: Sy(F.rate),
                  quantity: Number(F.quantity),
                  amount: J,
                  notes: F.notes,
                };
              });
            if (!j.length) throw new Error("Add at least one sales row.");
            fa.info("Saving daily sales", {
              saleDate: Y.saleDate,
              rows: j.length,
            });
            const $ = {
              saleDate: Y.saleDate,
              notes: Y.notes,
              entries: j,
              moneyUnit: "PAISA",
            };
            (_ ? await Oc.update(_, $) : await Oc.create($),
              n("Daily sales saved", "success"),
              N(!1),
              await ae());
          } catch (j) {
            const $ = j.response ? Le(j) : j.message;
            (fa.error("Daily sales save failed", { message: $ }),
              w($),
              n($, "error"));
          } finally {
            L(!1);
          }
        }));
    },
    X = m.useMemo(
      () =>
        c.filter((S) =>
          [
            S.saleDate,
            S.notes,
            ...(S.entries || []).map((j) => `${j.category} ${ky(j.channel)}`),
          ]
            .join(" ")
            .toLowerCase()
            .includes(k.trim().toLowerCase()),
        ),
      [c, k],
    ),
    q = Math.max(1, Math.ceil(X.length / z)),
    W = Math.min(O, q);
  m.useEffect(() => {
    A(1);
  }, [k, z]);
  const C = [
    {
      key: "saleDate",
      label: "Date",
      render: (S) => String(S.saleDate).slice(0, 10),
    },
    {
      key: "cash",
      label: "Cash",
      render: (S) => {
        var j;
        return jn((j = S.totals) == null ? void 0 : j.cash);
      },
    },
    {
      key: "btc",
      label: "BTC",
      render: (S) => {
        var j;
        return jn((j = S.totals) == null ? void 0 : j.billToCompany);
      },
    },
    {
      key: "stc",
      label: "STC (Monthly Payment)",
      render: (S) => {
        var j;
        return jn((j = S.totals) == null ? void 0 : j.stc);
      },
    },
    {
      key: "total",
      label: "Total",
      render: (S) => {
        var j;
        return r.jsx("strong", {
          children: jn((j = S.totals) == null ? void 0 : j.total),
        });
      },
    },
    {
      key: "actions",
      label: "Action",
      render: (S) =>
        r.jsx(Rl, {
          label: "Sales actions",
          items: [
            { label: "View", onClick: () => l(S) },
            { label: "Edit", onClick: () => Q(S) },
          ],
        }),
    },
  ];
  return p && !c.length
    ? r.jsx(Sn, { label: "Loading daily sales..." })
    : r.jsxs(r.Fragment, {
        children: [
          r.jsx(dt, {
            title: "Daily Sales",
            actions: r.jsxs(r.Fragment, {
              children: [
                r.jsxs("button", {
                  className: "btn",
                  onClick: ae,
                  disabled: p,
                  children: [r.jsx(Ot, { size: 16 }), "Refresh"],
                }),
                r.jsx("button", {
                  className: "btn btn-primary",
                  onClick: G,
                  children: "Add Daily Sales",
                }),
              ],
            }),
          }),
          y && r.jsx(nt, { message: y, onRetry: ae }),
          r.jsxs("section", {
            className: "panel operational-register daily-sales-register",
            children: [
              r.jsxs("div", {
                className:
                  "stock-filter-grid register-filter-grid daily-sales-filters",
                children: [
                  r.jsxs("label", {
                    className: "stock-search",
                    children: [
                      r.jsx("span", { children: "Search" }),
                      r.jsxs("div", {
                        children: [
                          r.jsx(or, { size: 16 }),
                          r.jsx("input", {
                            value: k,
                            onChange: (S) => T(S.target.value),
                            placeholder: "Date, category or payment mode",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("label", {
                    children: [
                      r.jsx("span", { children: "Rows" }),
                      r.jsx("select", {
                        value: z,
                        onChange: (S) => U(Number(S.target.value)),
                        children: [10, 25, 50].map((S) =>
                          r.jsx("option", { children: S }, S),
                        ),
                      }),
                    ],
                  }),
                  r.jsxs("span", {
                    className: "record-count",
                    children: [
                      X.length,
                      " ",
                      X.length === 1 ? "record" : "records",
                    ],
                  }),
                ],
              }),
              r.jsx(Bt, {
                label: "Daily sales register",
                columns: C,
                rows: X.slice((W - 1) * z, W * z),
                loading: p,
                emptyTitle: "No daily sales found",
              }),
              r.jsxs("div", {
                className: "daily-sales-pagination",
                children: [
                  r.jsxs("span", {
                    children: [
                      X.length ? (W - 1) * z + 1 : 0,
                      "-",
                      Math.min(W * z, X.length),
                      " of ",
                      X.length,
                      " records",
                    ],
                  }),
                  r.jsxs("nav", {
                    className: "daily-sales-pagination-controls",
                    "aria-label": "Daily sales pagination",
                    children: [
                      r.jsx("button", {
                        type: "button",
                        className: "btn btn-sm",
                        disabled: W <= 1,
                        onClick: () => A(W - 1),
                        children: "Previous",
                      }),
                      r.jsxs("span", {
                        "aria-live": "polite",
                        children: ["Page ", W, " of ", q],
                      }),
                      r.jsx("button", {
                        type: "button",
                        className: "btn btn-sm",
                        disabled: W >= q,
                        onClick: () => A(W + 1),
                        children: "Next",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          o && r.jsx($S, { sale: o, onClose: () => l(null) }),
          E &&
            r.jsx($t, {
              title: _ ? "Edit Daily Sales" : "Daily Sales Entry",
              onClose: () => !P && N(!1),
              wide: !0,
              children: r.jsx("form", {
                onSubmit: ee,
                className: "daily-sales-form",
                children: r.jsxs("fieldset", {
                  disabled: P,
                  className: "daily-sales-fieldset",
                  children: [
                    r.jsxs("div", {
                      className: "daily-sales-body",
                      children: [
                        r.jsxs("div", {
                          className: "daily-sales-meta",
                          children: [
                            r.jsxs("label", {
                              children: [
                                r.jsx("span", { children: "Sale Date" }),
                                r.jsx("input", {
                                  type: "date",
                                  required: !0,
                                  value: Y.saleDate,
                                  onChange: (S) =>
                                    le((j) => ({
                                      ...j,
                                      saleDate: S.target.value,
                                    })),
                                }),
                              ],
                            }),
                            r.jsxs("label", {
                              children: [
                                r.jsx("span", { children: "Notes" }),
                                r.jsx("input", {
                                  maxLength: 500,
                                  value: Y.notes,
                                  onChange: (S) =>
                                    le((j) => ({
                                      ...j,
                                      notes: S.target.value,
                                    })),
                                }),
                              ],
                            }),
                          ],
                        }),
                        x &&
                          r.jsx("div", {
                            role: "alert",
                            className: "form-error",
                            children: x,
                          }),
                        [
                          ...new Set([
                            ...mu,
                            ...Y.entries.map((S) => S.category),
                          ]),
                        ].map((S) =>
                          r.jsxs(
                            "section",
                            {
                              className: "sales-rate-group",
                              children: [
                                r.jsxs("div", {
                                  className: "sales-rate-heading",
                                  children: [
                                    r.jsx("h3", { children: S }),
                                    r.jsxs("button", {
                                      type: "button",
                                      className: "btn btn-sm",
                                      onClick: () => Z(S),
                                      children: [
                                        r.jsx(Lt, { size: 14 }),
                                        "Add Row",
                                      ],
                                    }),
                                  ],
                                }),
                                r.jsxs("div", {
                                  className: "sales-rate-header",
                                  children: [
                                    r.jsx("span", { children: "Rate (₹)" }),
                                    r.jsx("span", { children: "Qty" }),
                                    r.jsx("span", { children: "Amount" }),
                                    r.jsx("span", { children: "Payment Mode" }),
                                    r.jsx("span", {}),
                                  ],
                                }),
                                Y.entries
                                  .filter((j) => j.category === S)
                                  .map((j, $) =>
                                    r.jsxs(
                                      "div",
                                      {
                                        className: "sales-rate-row",
                                        children: [
                                          r.jsxs("label", {
                                            children: [
                                              r.jsx("span", {
                                                children: "Rate (₹)",
                                              }),
                                              r.jsx("input", {
                                                "aria-label": `${S} row ${$ + 1} rate`,
                                                type: "number",
                                                min: "0",
                                                step: "0.01",
                                                value: j.rate,
                                                onChange: (F) =>
                                                  ce(
                                                    j.key,
                                                    "rate",
                                                    F.target.value,
                                                  ),
                                                placeholder:
                                                  j.legacyAmount != null
                                                    ? "Not recorded"
                                                    : "0.00",
                                              }),
                                            ],
                                          }),
                                          r.jsxs("label", {
                                            children: [
                                              r.jsx("span", {
                                                children: "Qty",
                                              }),
                                              r.jsx("input", {
                                                "aria-label": `${S} row ${$ + 1} quantity`,
                                                type: "number",
                                                min: "0.001",
                                                step: "0.001",
                                                value: j.quantity,
                                                onChange: (F) =>
                                                  ce(
                                                    j.key,
                                                    "quantity",
                                                    F.target.value,
                                                  ),
                                                placeholder:
                                                  j.legacyAmount != null
                                                    ? "Not recorded"
                                                    : "0",
                                              }),
                                            ],
                                          }),
                                          r.jsxs("div", {
                                            className: "sales-rate-amount",
                                            children: [
                                              r.jsx("span", {
                                                children: "Amount",
                                              }),
                                              r.jsx("strong", {
                                                children: jn(Yc(j)),
                                              }),
                                              j.legacyAmount != null &&
                                                j.rate === "" &&
                                                j.quantity === "" &&
                                                r.jsx("small", {
                                                  children: "Historical amount",
                                                }),
                                            ],
                                          }),
                                          r.jsxs("label", {
                                            children: [
                                              r.jsx("span", {
                                                children: "Payment Mode",
                                              }),
                                              r.jsx("select", {
                                                "aria-label": `${S} row ${$ + 1} payment mode`,
                                                value: j.paymentMode,
                                                onChange: (F) =>
                                                  ce(
                                                    j.key,
                                                    "paymentMode",
                                                    F.target.value,
                                                  ),
                                                children: Dh.map(([F, J]) =>
                                                  r.jsx(
                                                    "option",
                                                    { value: F, children: J },
                                                    F,
                                                  ),
                                                ),
                                              }),
                                            ],
                                          }),
                                          r.jsx("button", {
                                            type: "button",
                                            className: "icon-btn",
                                            "aria-label": `Remove ${S} row ${$ + 1}`,
                                            onClick: () => ue(j.key),
                                            children: r.jsx(hl, { size: 16 }),
                                          }),
                                        ],
                                      },
                                      j.key,
                                    ),
                                  ),
                                r.jsxs("div", {
                                  className: "sales-rate-subtotal",
                                  children: [
                                    S,
                                    " Total: ",
                                    r.jsx("strong", {
                                      children: jn(
                                        Y.entries
                                          .filter((j) => j.category === S)
                                          .reduce((j, $) => j + Yc($), 0),
                                      ),
                                    }),
                                  ],
                                }),
                              ],
                            },
                            S,
                          ),
                        ),
                      ],
                    }),
                    r.jsx("aside", {
                      className: "daily-sales-summary sales-payment-summary",
                      children: [...Dh, ["total", "Total Sales"]].map(
                        ([S, j]) =>
                          r.jsxs(
                            "div",
                            {
                              children: [
                                r.jsx("span", { children: j }),
                                r.jsx("strong", { children: jn(V[S]) }),
                              ],
                            },
                            S,
                          ),
                      ),
                    }),
                    r.jsxs("div", {
                      className: "modal-actions",
                      children: [
                        r.jsx("button", {
                          type: "button",
                          className: "btn",
                          onClick: () => N(!1),
                          children: "Cancel",
                        }),
                        r.jsx("button", {
                          className: "btn btn-primary",
                          children: P ? "Saving..." : "Save Daily Sales",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
        ],
      });
}
function $S({ sale: n, onClose: a }) {
  const o = [
    { key: "category", label: "Category" },
    {
      key: "rate",
      label: "Rate",
      render: (l) => (l.rate == null ? "Not recorded" : jn(l.rate)),
    },
    {
      key: "quantity",
      label: "Qty",
      render: (l) => l.quantity ?? "Not recorded",
    },
    { key: "amount", label: "Amount", render: (l) => jn(l.amount) },
    { key: "channel", label: "Payment Mode", render: (l) => ky(l.channel) },
  ];
  return r.jsxs($t, {
    title: "View Daily Sales",
    onClose: a,
    wide: !0,
    footer: r.jsx("button", {
      type: "button",
      className: "btn",
      onClick: a,
      children: "Close",
    }),
    children: [
      r.jsxs("p", {
        children: [
          r.jsx("strong", { children: "Date:" }),
          " ",
          String(n.saleDate).slice(0, 10),
        ],
      }),
      n.notes && r.jsx("p", { children: n.notes }),
      r.jsx(Bt, {
        label: "Daily sales details",
        columns: o,
        rows: n.entries || [],
      }),
      r.jsx("aside", {
        className: "daily-sales-summary sales-payment-summary",
        children: [
          ["cash", "Cash"],
          ["billToCompany", "BTC"],
          ["stc", "STC (Monthly Payment)"],
          ["total", "Total"],
        ].map(([l, c]) => {
          var d;
          return r.jsxs(
            "div",
            {
              children: [
                r.jsx("span", { children: c }),
                r.jsx("strong", {
                  children: jn((d = n.totals) == null ? void 0 : d[l]),
                }),
              ],
            },
            l,
          );
        }),
      }),
    ],
  });
}
const vn = console,
  Ih = ["g", "kg", "ml", "l", "pcs", "dozen"],
  BS = [10, 25, 50],
  Cy = () => new Date().toISOString().slice(0, 10),
  wn = (n) => Number(n || 0),
  br = (n) => wn(n).toLocaleString("en-IN", { maximumFractionDigits: 3 }),
  Xc = {
    name: "",
    category: "GROCERY",
    baseUnit: "kg",
    ingredient: "",
    quantity: "",
    unit: "kg",
    date: Cy(),
    direction: "DECREASE",
    reason: "PHYSICAL_MISMATCH",
    notes: "",
  };
function qS() {
  const n = Ct(),
    [a] = Nu(),
    o = a.get("date"),
    [l, c] = m.useState(/^\d{4}-\d{2}-\d{2}$/.test(o || "") ? o : Cy()),
    [d, p] = m.useState([]),
    [h, y] = m.useState([]),
    [v, x] = m.useState([]),
    [w, E] = m.useState(0),
    [N, P] = m.useState(!0),
    [L, _] = m.useState(""),
    [b, k] = m.useState(""),
    [T, O] = m.useState(!1),
    [A, z] = m.useState(Xc),
    [U, Y] = m.useState(""),
    [le, ae] = m.useState(""),
    [ce, Z] = m.useState(""),
    [ue, V] = m.useState(1),
    [G, Q] = m.useState(10),
    [ee, X] = m.useState(""),
    q = m.useCallback(async () => {
      var te, Ae, ft, kn, pt, Se, qe, lt;
      (P(!0), _(""), vn.info("Loading current stock", { date: l }));
      try {
        const [Ze, nn, Or] = await Promise.all([
            pe.get("/ingredients/stock-history", { params: { date: l } }),
            pe.get("/ingredients"),
            pe.get("/ingredients/adjustments", { params: { date: l } }),
          ]),
          rn =
            ((Ae = (te = Ze.data) == null ? void 0 : te.data) == null
              ? void 0
              : Ae.items) || [],
          vs = (
            ((kn = (ft = nn.data) == null ? void 0 : ft.data) == null
              ? void 0
              : kn.ingredients) || []
          ).filter((ws) => ws.active !== !1),
          js =
            ((Se = (pt = Or.data) == null ? void 0 : pt.data) == null
              ? void 0
              : Se.adjustments) || [];
        (p(rn),
          y(vs),
          x(js),
          E(
            Number(
              ((lt = (qe = Ze.data) == null ? void 0 : qe.data) == null
                ? void 0
                : lt.stockValue) || 0,
            ),
          ),
          vn.info("Current stock loaded", {
            items: rn.length,
            master: vs.length,
            adjustments: js.length,
          }));
      } catch (Ze) {
        const nn = Le(Ze);
        (vn.error("Current stock load failed", { message: nn }), _(nn));
      } finally {
        P(!1);
      }
    }, [l]);
  m.useEffect(() => {
    q();
  }, [q]);
  const W = m.useMemo(() => d.map((te) => HS(te, h)), [d, h]),
    C = m.useMemo(
      () => [...new Set(W.map((te) => te.category).filter(Boolean))].sort(),
      [W],
    ),
    S = m.useMemo(
      () => VS(W, { query: U, category: le, status: ce }),
      [W, U, le, ce],
    ),
    j = Math.max(1, Math.ceil(S.length / G)),
    $ = Math.min(ue, j),
    F = m.useMemo(() => S.slice(($ - 1) * G, $ * G), [S, $, G]),
    J = m.useMemo(() => WS(v, ee), [v, ee]),
    se = m.useMemo(() => QS(W), [W]);
  (m.useEffect(() => {
    V(1);
  }, [U, le, ce, G, l]),
    m.useEffect(() => {
      ue > j && V(j);
    }, [ue, j]));
  async function de(te) {
    (te.preventDefault(),
      O(!0),
      vn.info("Creating stock master item", {
        name: A.name,
        category: A.category,
        baseUnit: A.baseUnit,
      }));
    try {
      (await pe.post("/ingredients", {
        name: A.name.trim(),
        category: A.category || "GROCERY",
        baseUnit: A.baseUnit,
      }),
        n("Stock item created", "success"),
        k(""),
        await q(),
        vn.info("Stock master item created", { name: A.name }));
    } catch (Ae) {
      const ft = Le(Ae);
      (vn.error("Stock master item create failed", { message: ft }),
        n(ft, "error"));
    } finally {
      O(!1);
    }
  }
  async function Ce(te) {
    (te.preventDefault(),
      O(!0),
      vn.info("Creating stock adjustment", {
        date: A.date,
        ingredient: A.ingredient,
        direction: A.direction,
      }));
    try {
      (await pe.post("/ingredients/adjust", {
        date: A.date,
        ingredient: A.ingredient,
        quantity: Number(A.quantity),
        direction: A.direction,
        reason: A.reason,
        unit: A.unit,
        notes: A.notes.trim(),
      }),
        n("Stock adjusted", "success"),
        k(""),
        await q(),
        vn.info("Stock adjustment created", {
          date: A.date,
          ingredient: A.ingredient,
        }));
    } catch (Ae) {
      const ft = Le(Ae);
      (vn.error("Stock adjustment failed", { message: ft }), n(ft, "error"));
    } finally {
      O(!1);
    }
  }
  const Ee = [
      { key: "rowIndex", label: "#" },
      {
        key: "name",
        label: "Item",
        render: (te) => r.jsx("strong", { children: te.name }),
      },
      { key: "category", label: "Category" },
      { key: "baseUnit", label: "Unit" },
      { key: "opening", label: "Opening", render: (te) => br(te.opening) },
      {
        key: "received",
        label: "Received",
        render: (te) =>
          r.jsx("span", { className: "qty-in", children: br(te.received) }),
      },
      {
        key: "consumption",
        label: "Consumed",
        render: (te) =>
          r.jsx("span", { className: "qty-out", children: br(te.consumption) }),
      },
      {
        key: "adjustments",
        label: "Adjustment",
        render: (te) =>
          r.jsxs("span", {
            className: wn(te.adjustments) < 0 ? "negative" : "positive",
            children: [wn(te.adjustments) > 0 ? "+" : "", br(te.adjustments)],
          }),
      },
      {
        key: "closing",
        label: "Current Stock",
        render: (te) => r.jsx("strong", { children: br(te.closing) }),
      },
      { key: "nextExpiryDate", label: "Expiry", render: (te) => Ey(te) },
      {
        key: "status",
        label: "Status",
        render: (te) => r.jsx(Mh, { status: te.status }),
      },
    ],
    Ke = [
      { key: "itemName", label: "Item" },
      {
        key: "direction",
        label: "Direction",
        render: (te) =>
          r.jsx(Mh, {
            status: te.direction === "INCREASE" ? "Increase" : "Decrease",
          }),
      },
      {
        key: "adjustmentQuantity",
        label: "Quantity",
        render: (te) => `${br(te.adjustmentQuantity)} ${te.unit || ""}`,
      },
      {
        key: "adjustmentReason",
        label: "Reason",
        render: (te) => (te.adjustmentReason || "OTHER").replaceAll("_", " "),
      },
      {
        key: "createdByName",
        label: "Recorded By",
        render: (te) => te.createdByName || "-",
      },
      {
        key: "adjustmentNotes",
        label: "Notes",
        render: (te) => te.adjustmentNotes || "-",
      },
    ],
    Re = () => {
      (vn.info("Resetting current stock filters"), Y(""), ae(""), Z(""), V(1));
    };
  return r.jsxs("div", {
    className: "current-stock-content",
    children: [
      r.jsx(dt, {
        eyebrow: "Inventory",
        title: "Current Stock",
        actions: r.jsxs(r.Fragment, {
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: q,
              disabled: N,
              children: [
                r.jsx(Ot, { size: 16 }),
                N ? "Refreshing..." : "Refresh",
              ],
            }),
            r.jsxs("button", {
              className: "btn",
              onClick: () => {
                (z({ ...Xc, name: "", category: "GROCERY", baseUnit: "kg" }),
                  k("master"));
              },
              children: [r.jsx(Lt, { size: 16 }), "Stock Item"],
            }),
            r.jsxs("button", {
              className: "btn btn-primary",
              onClick: () => {
                (z({ ...Xc, date: l }), k("adjust"));
              },
              children: [r.jsx(Mw, { size: 16 }), "Adjustment"],
            }),
          ],
        }),
      }),
      r.jsxs("section", {
        className: "stock-kpi-grid",
        children: [
          r.jsx(pa, { icon: Rr, label: "Items", value: W.length }),
          r.jsx(pa, { icon: Rr, label: "Inventory Value", value: ve(w) }),
          r.jsx(pa, { icon: Uu, label: "Low Stock", value: se.low }),
          r.jsx(pa, { icon: Rr, label: "Out of Stock", value: se.out }),
          r.jsx(pa, { icon: fu, label: "Expiry", value: se.expiry }),
        ],
      }),
      r.jsxs("section", {
        className: "card current-stock-card",
        children: [
          r.jsx("div", {
            className: "stock-toolbar",
            children: r.jsxs("div", {
              className: "stock-filter-grid",
              children: [
                r.jsxs("label", {
                  className: "stock-search",
                  children: [
                    r.jsx("span", { children: "Search stock" }),
                    r.jsxs("div", {
                      children: [
                        r.jsx(or, { size: 16 }),
                        r.jsx("input", {
                          value: U,
                          onChange: (te) => Y(te.target.value),
                          placeholder:
                            "Search item, category, status or expiry",
                        }),
                        U &&
                          r.jsx("button", {
                            type: "button",
                            className: "stock-search-clear",
                            "aria-label": "Clear search",
                            onClick: () => Y(""),
                            children: r.jsx(Bu, { size: 14 }),
                          }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("label", {
                  children: [
                    r.jsx("span", { children: "Date" }),
                    r.jsx("input", {
                      type: "date",
                      value: l,
                      onChange: (te) => c(te.target.value),
                    }),
                  ],
                }),
                r.jsxs("label", {
                  children: [
                    r.jsx("span", { children: "Category" }),
                    r.jsxs("select", {
                      value: le,
                      onChange: (te) => ae(te.target.value),
                      children: [
                        r.jsx("option", {
                          value: "",
                          children: "All categories",
                        }),
                        C.map((te) =>
                          r.jsx("option", { value: te, children: te }, te),
                        ),
                      ],
                    }),
                  ],
                }),
                r.jsxs("label", {
                  children: [
                    r.jsx("span", { children: "Status" }),
                    r.jsxs("select", {
                      value: ce,
                      onChange: (te) => Z(te.target.value),
                      children: [
                        r.jsx("option", {
                          value: "",
                          children: "All statuses",
                        }),
                        r.jsx("option", {
                          value: "Healthy",
                          children: "Healthy",
                        }),
                        r.jsx("option", {
                          value: "Low Stock",
                          children: "Low Stock",
                        }),
                        r.jsx("option", {
                          value: "Expiring Soon",
                          children: "Expiring Soon",
                        }),
                        r.jsx("option", {
                          value: "Out of Stock",
                          children: "Out of Stock",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("label", {
                  children: [
                    r.jsx("span", { children: "Rows" }),
                    r.jsx("select", {
                      value: G,
                      onChange: (te) => Q(Number(te.target.value)),
                      children: BS.map((te) =>
                        r.jsx("option", { value: te, children: te }, te),
                      ),
                    }),
                  ],
                }),
                r.jsx("button", {
                  type: "button",
                  className: "btn stock-reset",
                  onClick: Re,
                  children: "Reset",
                }),
              ],
            }),
          }),
          L
            ? r.jsx(nt, { message: L, onRetry: q })
            : r.jsxs(r.Fragment, {
                children: [
                  r.jsx(Bt, {
                    columns: Ee,
                    rows: KS(F, $, G),
                    loading: N,
                    emptyTitle: "No stock found",
                  }),
                  r.jsx(GS, {
                    page: $,
                    totalPages: j,
                    total: S.length,
                    pageSize: G,
                    onPage: V,
                  }),
                ],
              }),
        ],
      }),
      r.jsxs("section", {
        className: "card table-card section-space current-stock-audit",
        children: [
          r.jsxs("div", {
            className: "card-head split",
            children: [
              r.jsx("div", {
                children: r.jsx("h2", { children: "Adjustment Audit" }),
              }),
              r.jsxs("div", {
                className: "search-box stock-audit-search",
                children: [
                  r.jsx(or, { size: 16 }),
                  r.jsx("input", {
                    value: ee,
                    onChange: (te) => X(te.target.value),
                    placeholder: "Search adjustments",
                  }),
                ],
              }),
            ],
          }),
          r.jsx(Bt, {
            columns: Ke,
            rows: J,
            loading: N,
            emptyTitle: "No adjustments found",
          }),
        ],
      }),
      b === "master" &&
        r.jsx($t, {
          title: "Add Stock Master Item",
          onClose: () => !T && k(""),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                onClick: () => k(""),
                disabled: T,
                children: "Cancel",
              }),
              r.jsx("button", {
                className: "btn btn-primary",
                form: "stock-master-form",
                disabled: T,
                children: T ? "Saving..." : "Save Item",
              }),
            ],
          }),
          children: r.jsxs("form", {
            id: "stock-master-form",
            className: "form-grid",
            onSubmit: de,
            children: [
              r.jsx(Oe, {
                label: "Item name",
                full: !0,
                children: r.jsx("input", {
                  required: !0,
                  minLength: "2",
                  maxLength: "120",
                  value: A.name,
                  onChange: (te) => z({ ...A, name: te.target.value }),
                }),
              }),
              r.jsx(Oe, {
                label: "Category",
                children: r.jsxs("select", {
                  value: A.category || "GROCERY",
                  onChange: (te) => z({ ...A, category: te.target.value }),
                  children: [
                    r.jsx("option", { value: "GROCERY", children: "Grocery" }),
                    r.jsx("option", {
                      value: "VEGETABLE",
                      children: "Vegetable",
                    }),
                    r.jsx("option", { value: "SPICE", children: "Spice" }),
                    r.jsx("option", {
                      value: "OIL_FAT",
                      children: "Oil / Fat",
                    }),
                    r.jsx("option", {
                      value: "DISPOSABLE",
                      children: "Disposable",
                    }),
                    r.jsx("option", {
                      value: "HOUSEKEEPING",
                      children: "Housekeeping",
                    }),
                    r.jsx("option", { value: "OTHER", children: "Other" }),
                  ],
                }),
              }),
              r.jsx(Oe, {
                label: "Base unit",
                children: r.jsx("select", {
                  value: A.baseUnit,
                  onChange: (te) => z({ ...A, baseUnit: te.target.value }),
                  children: Ih.map((te) =>
                    r.jsx("option", { children: te }, te),
                  ),
                }),
              }),
            ],
          }),
        }),
      b === "adjust" &&
        r.jsx($t, {
          title: "Stock Adjustment",
          onClose: () => !T && k(""),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                onClick: () => k(""),
                disabled: T,
                children: "Cancel",
              }),
              r.jsx("button", {
                className: "btn btn-primary",
                form: "stock-adjust-form",
                disabled: T,
                children: T ? "Saving..." : "Save Adjustment",
              }),
            ],
          }),
          children: r.jsxs("form", {
            id: "stock-adjust-form",
            className: "form-grid",
            onSubmit: Ce,
            children: [
              r.jsx(Oe, {
                label: "Stock item",
                full: !0,
                children: r.jsx(gy, {
                  value: A.ingredient,
                  placeholder: "Type item name to search",
                  options: h.map((te) => ({
                    value: ut(te),
                    label: te.name,
                    meta: `${br(te.stock)} ${te.baseUnit}`,
                  })),
                  onChange: (te) => {
                    const Ae = h.find((ft) => ut(ft) === te);
                    z({
                      ...A,
                      ingredient: te,
                      unit: (Ae == null ? void 0 : Ae.baseUnit) || "kg",
                    });
                  },
                }),
              }),
              r.jsx(Oe, {
                label: "Adjustment date",
                children: r.jsx("input", {
                  required: !0,
                  type: "date",
                  value: A.date,
                  onChange: (te) => z({ ...A, date: te.target.value }),
                }),
              }),
              r.jsx(Oe, {
                label: "Direction",
                children: r.jsxs("select", {
                  value: A.direction,
                  onChange: (te) => z({ ...A, direction: te.target.value }),
                  children: [
                    r.jsx("option", {
                      value: "INCREASE",
                      children: "Increase",
                    }),
                    r.jsx("option", {
                      value: "DECREASE",
                      children: "Decrease",
                    }),
                  ],
                }),
              }),
              r.jsx(Oe, {
                label: "Quantity",
                children: r.jsx("input", {
                  required: !0,
                  min: "0.0001",
                  type: "number",
                  step: "any",
                  value: A.quantity,
                  onChange: (te) => z({ ...A, quantity: te.target.value }),
                }),
              }),
              r.jsx(Oe, {
                label: "Unit",
                children: r.jsx("select", {
                  value: A.unit,
                  onChange: (te) => z({ ...A, unit: te.target.value }),
                  children: Ih.map((te) =>
                    r.jsx("option", { children: te }, te),
                  ),
                }),
              }),
              r.jsx(Oe, {
                label: "Reason",
                children: r.jsxs("select", {
                  required: !0,
                  value: A.reason,
                  onChange: (te) => z({ ...A, reason: te.target.value }),
                  children: [
                    r.jsx("option", {
                      value: "PHYSICAL_MISMATCH",
                      children: "Physical stock mismatch",
                    }),
                    r.jsx("option", { value: "WASTAGE", children: "Wastage" }),
                    r.jsx("option", { value: "DAMAGE", children: "Damage" }),
                    r.jsx("option", {
                      value: "CORRECTION",
                      children: "Correction",
                    }),
                    r.jsx("option", { value: "OTHER", children: "Other" }),
                  ],
                }),
              }),
              r.jsx(Oe, {
                label: "Notes",
                full: !0,
                children: r.jsx("textarea", {
                  maxLength: "500",
                  value: A.notes,
                  onChange: (te) => z({ ...A, notes: te.target.value }),
                }),
              }),
            ],
          }),
        }),
    ],
  });
}
function HS(n, a) {
  const o =
      a.find(
        (d) =>
          ut(d) === ut(n) ||
          String(d.name || "").toLowerCase() ===
            String(n.name || "").toLowerCase(),
      ) || {},
    l = wn(n.closing),
    c = wn(n.expiringBatches) > 0;
  return {
    ...n,
    category: n.category || o.category || "GROCERY",
    baseUnit: n.baseUnit || o.baseUnit || n.unit || "",
    expiring: c,
    status:
      l <= 0
        ? "Out of Stock"
        : c
          ? "Expiring Soon"
          : l <= wn(n.consumption)
            ? "Low Stock"
            : "Healthy",
  };
}
function VS(n, { query: a, category: o, status: l }) {
  const c = a.trim().toLowerCase();
  return n.filter(
    (d) =>
      (!o || d.category === o) &&
      (!l || d.status === l) &&
      (!c ||
        [d.name, d.category, d.baseUnit, d.status, Ey(d)].some((p) =>
          String(p || "")
            .toLowerCase()
            .includes(c),
        )),
  );
}
function WS(n, a) {
  const o = a.trim().toLowerCase();
  return o
    ? n.filter((l) =>
        [
          l.itemName,
          l.direction,
          l.adjustmentReason,
          l.adjustmentNotes,
          l.createdByName,
        ].some((c) =>
          String(c || "")
            .toLowerCase()
            .includes(o),
        ),
      )
    : n;
}
function QS(n) {
  return n.reduce(
    (a, o) => (
      (a.received += wn(o.received)),
      (a.consumption += wn(o.consumption)),
      (a.closing += wn(o.closing)),
      o.status === "Low Stock" && (a.low += 1),
      o.status === "Out of Stock" && (a.out += 1),
      o.expiring && (a.expiry += 1),
      a
    ),
    { received: 0, consumption: 0, closing: 0, low: 0, out: 0, expiry: 0 },
  );
}
function pa({ icon: n, label: a, value: o }) {
  return r.jsxs("div", {
    className: "card stock-kpi-card",
    children: [
      r.jsxs("span", { children: [m.createElement(n, { size: 18 }), a] }),
      r.jsx("strong", { children: o }),
    ],
  });
}
function Mh({ status: n }) {
  const a =
    n === "Healthy" || n === "Increase"
      ? "badge-success"
      : n === "Decrease" || n === "Expiring Soon"
        ? "badge-warning"
        : "badge-critical";
  return r.jsx("span", { className: `status-badge ${a}`, children: n });
}
function Ey(n) {
  if (!n.nextExpiryDate) return "-";
  const a = String(n.nextExpiryDate).slice(0, 10);
  return wn(n.expiringBatches) > 1 ? `${a} (${n.expiringBatches} batches)` : a;
}
function KS(n, a, o) {
  return n.map((l, c) => ({ ...l, rowIndex: (a - 1) * o + c + 1 }));
}
function GS({ page: n, totalPages: a, total: o, pageSize: l, onPage: c }) {
  const d = o ? (n - 1) * l + 1 : 0,
    p = Math.min(o, n * l);
  return r.jsxs("div", {
    className: "table-pagination current-stock-pagination",
    children: [
      r.jsxs("span", { children: [d, "-", p, " of ", o] }),
      r.jsxs("div", {
        children: [
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n <= 1,
            onClick: () => c(n - 1),
            children: "Previous",
          }),
          r.jsxs("span", {
            className: "page-indicator",
            children: ["Page ", n, " of ", a],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n >= a,
            onClick: () => c(n + 1),
            children: "Next",
          }),
        ],
      }),
    ],
  });
}
const Fh = () => new Date().toISOString().slice(0, 10),
  rr = (n) => Number(n || 0),
  Jc = (n) => `₹${rr(n).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
function YS() {
  const n = Ct(),
    a = pn(),
    [o, l] = m.useState(Fh()),
    [c, d] = m.useState({}),
    [p, h] = m.useState([]),
    [y, v] = m.useState(!0),
    [x, w] = m.useState(""),
    [E, N] = m.useState(!1),
    [P, L] = m.useState(!1),
    [_, b] = m.useState({
      date: Fh(),
      direction: "INWARD",
      quantity: "",
      unit: "cylinder",
      rate: "",
      reference: "",
      notes: "",
    }),
    k = m.useCallback(async () => {
      var A, z, U;
      (v(!0), w(""));
      try {
        const [Y, le] = await Promise.all([
          pe.get("/gas/daily", { params: { date: o } }),
          pe.get("/gas", { params: { date: o } }),
        ]);
        (d(((A = Y.data) == null ? void 0 : A.data) || {}),
          h(
            ((U = (z = le.data) == null ? void 0 : z.data) == null
              ? void 0
              : U.movements) || [],
          ));
      } catch (Y) {
        w(Le(Y));
      } finally {
        v(!1);
      }
    }, [o]);
  m.useEffect(() => {
    k();
  }, [k]);
  async function T(A) {
    (A.preventDefault(),
      await a(async () => {
        L(!0);
        try {
          (await pe.post("/gas", {
            ..._,
            quantity: Number(_.quantity),
            rate: Number(_.rate || 0),
          }),
            n("Gas movement recorded", "success"),
            N(!1));
          try {
            await k();
          } catch {
            n(
              "Gas movement was saved, but the register could not be refreshed. Use Refresh to reload it.",
              "error",
            );
          }
        } catch (z) {
          n(Le(z), "error");
        } finally {
          L(!1);
        }
      }));
  }
  const O = [
    {
      key: "movementDate",
      label: "Date",
      render: (A) => String(A.movementDate).slice(0, 10),
    },
    {
      key: "direction",
      label: "Movement",
      render: (A) =>
        r.jsx("strong", {
          className: A.direction === "INWARD" ? "positive" : "negative",
          children: A.direction,
        }),
    },
    {
      key: "quantity",
      label: "Quantity",
      render: (A) =>
        `${rr(A.quantity).toLocaleString("en-IN", { maximumFractionDigits: 3 })} ${A.unit}`,
    },
    { key: "rate", label: "Rate", render: (A) => Jc(A.rate) },
    { key: "amount", label: "Amount", render: (A) => Jc(A.amount) },
    { key: "reference", label: "Reference", render: (A) => A.reference || "—" },
    {
      key: "createdByName",
      label: "Recorded By",
      render: (A) => A.createdByName || "—",
    },
  ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Gas Management",
        description:
          "Separate cylinder/resource tracking for kitchen gas, without mixing gas into grocery Stock Master.",
        actions: r.jsxs("div", {
          className: "button-cluster",
          children: [
            r.jsxs("button", {
              className: "btn",
              onClick: k,
              children: [r.jsx(Ot, { size: 16 }), "Refresh"],
            }),
            r.jsxs("button", {
              className: "btn btn-primary",
              onClick: () => {
                (b({
                  date: o,
                  direction: "INWARD",
                  quantity: "",
                  unit: "cylinder",
                  rate: "",
                  reference: "",
                  notes: "",
                }),
                  N(!0));
              },
              children: [r.jsx(Lt, { size: 16 }), "Gas Movement"],
            }),
          ],
        }),
      }),
      r.jsxs("div", {
        className: "metrics-grid metrics-four compact-metrics",
        children: [
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsx("span", { className: "metric-head", children: "Opening" }),
              r.jsx("strong", {
                className: "metric-value",
                children: rr(c.opening).toLocaleString("en-IN"),
              }),
            ],
          }),
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsx("span", { className: "metric-head", children: "Inward" }),
              r.jsx("strong", {
                className: "metric-value",
                children: rr(c.inward).toLocaleString("en-IN"),
              }),
            ],
          }),
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsx("span", { className: "metric-head", children: "Outward" }),
              r.jsx("strong", {
                className: "metric-value",
                children: rr(c.outward).toLocaleString("en-IN"),
              }),
            ],
          }),
          r.jsxs("div", {
            className: "card metric-card",
            children: [
              r.jsx("span", { className: "metric-head", children: "Closing" }),
              r.jsx("strong", {
                className: "metric-value",
                children: rr(c.closing).toLocaleString("en-IN"),
              }),
            ],
          }),
        ],
      }),
      r.jsxs("div", {
        className: "card table-card section-space",
        children: [
          r.jsxs("div", {
            className: "card-head split",
            children: [
              r.jsxs("div", {
                children: [
                  r.jsxs("h2", {
                    children: [
                      r.jsx(iy, { size: 18 }),
                      " Gas Resource Register",
                    ],
                  }),
                  r.jsx("p", {
                    children:
                      "Inward/outward cylinder or gas-resource movements. Inward amount is calculated from quantity × rate.",
                  }),
                ],
              }),
              r.jsxs("label", {
                className: "date-filter",
                children: [
                  "Date ",
                  r.jsx("input", {
                    type: "date",
                    value: o,
                    onChange: (A) => l(A.target.value),
                  }),
                ],
              }),
            ],
          }),
          x
            ? r.jsx(nt, { message: x, onRetry: k })
            : r.jsx(Bt, {
                columns: O,
                rows: p,
                loading: y,
                emptyTitle: "No gas movements for this date",
              }),
        ],
      }),
      E &&
        r.jsx($t, {
          title: "Record Gas Movement",
          onClose: () => !P && N(!1),
          footer: r.jsxs(r.Fragment, {
            children: [
              r.jsx("button", {
                className: "btn",
                disabled: P,
                onClick: () => N(!1),
                children: "Cancel",
              }),
              r.jsx("button", {
                className: "btn btn-primary",
                form: "gas-form",
                disabled: P,
                children: P ? "Saving…" : "Save Movement",
              }),
            ],
          }),
          children: r.jsxs("form", {
            id: "gas-form",
            className: "form-grid",
            onSubmit: T,
            children: [
              r.jsx(Oe, {
                label: "Date",
                children: r.jsx("input", {
                  required: !0,
                  type: "date",
                  value: _.date,
                  onChange: (A) => b({ ..._, date: A.target.value }),
                }),
              }),
              r.jsx(Oe, {
                label: "Movement",
                children: r.jsxs("select", {
                  value: _.direction,
                  onChange: (A) => b({ ..._, direction: A.target.value }),
                  children: [
                    r.jsx("option", {
                      value: "INWARD",
                      children: "Inward / Received",
                    }),
                    r.jsx("option", {
                      value: "OUTWARD",
                      children: "Outward / Used",
                    }),
                  ],
                }),
              }),
              r.jsx(Oe, {
                label: "Quantity",
                children: r.jsx("input", {
                  required: !0,
                  type: "number",
                  min: "0.0001",
                  step: "any",
                  value: _.quantity,
                  onChange: (A) => b({ ..._, quantity: A.target.value }),
                }),
              }),
              r.jsx(Oe, {
                label: "Unit",
                children: r.jsxs("select", {
                  value: _.unit,
                  onChange: (A) => b({ ..._, unit: A.target.value }),
                  children: [
                    r.jsx("option", {
                      value: "cylinder",
                      children: "Cylinder",
                    }),
                    r.jsx("option", { value: "pcs", children: "Pieces" }),
                    r.jsx("option", { value: "kg", children: "kg" }),
                  ],
                }),
              }),
              r.jsx(Oe, {
                label: "Rate",
                children: r.jsx("input", {
                  type: "number",
                  min: "0",
                  step: "0.01",
                  value: _.rate,
                  onChange: (A) => b({ ..._, rate: A.target.value }),
                  placeholder: "0.00",
                }),
              }),
              r.jsx(Oe, {
                label: "Calculated amount",
                children: r.jsx("input", {
                  readOnly: !0,
                  value: Jc(rr(_.quantity) * rr(_.rate)),
                }),
              }),
              r.jsx(Oe, {
                label: "Reference",
                full: !0,
                children: r.jsx("input", {
                  maxLength: "120",
                  value: _.reference,
                  onChange: (A) => b({ ..._, reference: A.target.value }),
                  placeholder: "Purchase/challan/reference (optional)",
                }),
              }),
              r.jsx(Oe, {
                label: "Notes",
                full: !0,
                children: r.jsx("textarea", {
                  maxLength: "500",
                  value: _.notes,
                  onChange: (A) => b({ ..._, notes: A.target.value }),
                }),
              }),
            ],
          }),
        }),
    ],
  });
}
const ha = console,
  XS = [10, 25, 50],
  JS = () => new Date().toISOString().slice(0, 10),
  Xt = (n) => Number(n || 0);
function ZS() {
  const n = Ct(),
    a = m.useRef(new Set()),
    [o, l] = m.useState(JS()),
    [c, d] = m.useState({ A: "A", B: "B", C: "C" }),
    [p, h] = m.useState([]),
    [y, v] = m.useState({}),
    [x, w] = m.useState(() => new Set()),
    [E, N] = m.useState(!0),
    [P, L] = m.useState(""),
    [_, b] = m.useState(""),
    [k, T] = m.useState(1),
    [O, A] = m.useState(10),
    z = m.useCallback(async () => {
      var V, G, Q, ee, X, q;
      (N(!0), L(""), ha.info("Loading consumption", { date: o }));
      try {
        const [W, C, S] = await Promise.all([
            pe.get("/consumption/rates"),
            pe.get("/consumption", { params: { date: o } }),
            pe.get("/consumption/bucket-labels"),
          ]),
          j =
            ((G = (V = C.data) == null ? void 0 : V.data) == null
              ? void 0
              : G.items) || [],
          $ =
            ((ee = (Q = S.data) == null ? void 0 : Q.data) == null
              ? void 0
              : ee.buckets) || [],
          F =
            ((q = (X = W.data) == null ? void 0 : X.data) == null
              ? void 0
              : q.items) || [];
        (d({
          A: "A",
          B: "B",
          C: "C",
          ...Object.fromEntries($.map((J) => [J.code, J.label])),
        }),
          h(F),
          v(
            Object.fromEntries(
              j.map((J) => [
                J.ingredientId,
                {
                  aQty: J.aQty,
                  bQty: J.bQty,
                  cQty: J.cQty,
                  rate: J.rate,
                  notes: J.notes || "",
                },
              ]),
            ),
          ),
          ha.info("Consumption loaded", { count: F.length }));
      } catch (W) {
        const C = Le(W);
        (ha.error("Consumption load failed", { message: C }), L(C));
      } finally {
        N(!1);
      }
    }, [o]);
  m.useEffect(() => {
    z();
  }, [z]);
  const U = (V, G, Q) =>
      v((ee) => ({ ...ee, [V]: { ...(ee[V] || {}), [G]: Q } })),
    Y = async (V) => {
      if (a.current.has(V.id)) return;
      (a.current.add(V.id), w((Q) => new Set(Q).add(V.id)));
      const G = y[V.id] || {};
      try {
        (ha.info("Saving consumption item", { date: o, item: V.id }),
          await pe.post("/consumption", {
            date: o,
            item: V.id,
            aQty: Xt(G.aQty),
            bQty: Xt(G.bQty),
            cQty: Xt(G.cQty),
            rate: Xt(G.rate ?? V.rate),
            notes: G.notes || "",
          }),
          n(`${V.name} consumption saved`, "success"),
          await z());
      } catch (Q) {
        const ee = Le(Q);
        (ha.error("Consumption save failed", { message: ee }), n(ee, "error"));
      } finally {
        (a.current.delete(V.id),
          w((Q) => {
            const ee = new Set(Q);
            return (ee.delete(V.id), ee);
          }));
      }
    },
    le = m.useMemo(
      () =>
        p.reduce(
          (V, G) => {
            const Q = y[G.id] || {},
              ee = Xt(Q.aQty) + Xt(Q.bQty) + Xt(Q.cQty);
            return {
              quantity: V.quantity + ee,
              amount: V.amount + ee * Xt(Q.rate ?? G.rate),
            };
          },
          { quantity: 0, amount: 0 },
        ),
      [p, y],
    ),
    ae = m.useMemo(() => tb(p, _), [p, _]),
    ce = Math.max(1, Math.ceil(ae.length / O)),
    Z = Math.min(k, ce),
    ue = m.useMemo(() => ae.slice((Z - 1) * O, Z * O), [ae, Z, O]);
  return (
    m.useEffect(() => {
      T(1);
    }, [_, O, o]),
    m.useEffect(() => {
      k > ce && T(ce);
    }, [k, ce]),
    E && !p.length
      ? r.jsx(Sn, { label: "Loading consumption..." })
      : r.jsxs(r.Fragment, {
          children: [
            r.jsx(dt, {
              title: "Daily Consumption",
              actions: r.jsxs(r.Fragment, {
                children: [
                  r.jsxs("label", {
                    className: "date-filter",
                    children: [
                      "Date",
                      r.jsx("input", {
                        type: "date",
                        value: o,
                        onChange: (V) => l(V.target.value),
                      }),
                    ],
                  }),
                  r.jsxs("button", {
                    type: "button",
                    className: "btn",
                    onClick: z,
                    disabled: E,
                    children: [
                      r.jsx(Ot, { size: 16 }),
                      E ? "Refreshing..." : "Refresh",
                    ],
                  }),
                ],
              }),
            }),
            r.jsxs("section", {
              className: "consumption-summary",
              "aria-label": "Consumption totals",
              children: [
                r.jsxs("div", {
                  children: [
                    r.jsx("span", { children: "Items" }),
                    r.jsx("strong", { children: p.length }),
                  ],
                }),
                r.jsxs("div", {
                  children: [
                    r.jsx("span", { children: "Total Qty" }),
                    r.jsx("strong", {
                      children: le.quantity.toLocaleString("en-IN", {
                        maximumFractionDigits: 3,
                      }),
                    }),
                  ],
                }),
                r.jsxs("div", {
                  children: [
                    r.jsx("span", { children: "Total Value" }),
                    r.jsx("strong", { children: ve(le.amount) }),
                  ],
                }),
              ],
            }),
            r.jsxs("section", {
              className: "card table-card consumption-card",
              children: [
                r.jsxs("div", {
                  className:
                    "stock-filter-grid register-filter-grid consumption-register-filter",
                  children: [
                    r.jsxs("label", {
                      className: "stock-search",
                      children: [
                        r.jsx("span", { children: "Search" }),
                        r.jsxs("div", {
                          children: [
                            r.jsx(or, { size: 16 }),
                            r.jsx("input", {
                              value: _,
                              onChange: (V) => b(V.target.value),
                              placeholder: "Search item",
                            }),
                            _ &&
                              r.jsx("button", {
                                type: "button",
                                className: "stock-search-clear",
                                "aria-label": "Clear search",
                                onClick: () => b(""),
                                children: "x",
                              }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("label", {
                      children: [
                        r.jsx("span", { children: "Rows" }),
                        r.jsx("select", {
                          value: O,
                          onChange: (V) => A(Number(V.target.value)),
                          children: XS.map((V) =>
                            r.jsx("option", { value: V, children: V }, V),
                          ),
                        }),
                      ],
                    }),
                    r.jsxs("span", {
                      className: "record-count",
                      children: [ae.length, " records"],
                    }),
                  ],
                }),
                P
                  ? r.jsx(nt, { message: P, onRetry: z })
                  : r.jsxs(r.Fragment, {
                      children: [
                        r.jsx("div", {
                          className: "table-shell consumption-table-shell",
                          tabIndex: "0",
                          "aria-label": "Daily consumption register",
                          children: r.jsxs("table", {
                            className: "consumption-table",
                            children: [
                              r.jsx("thead", {
                                children: r.jsxs("tr", {
                                  children: [
                                    r.jsx("th", {
                                      scope: "col",
                                      children: "#",
                                    }),
                                    r.jsx("th", {
                                      scope: "col",
                                      children: "Item",
                                    }),
                                    r.jsx("th", {
                                      scope: "col",
                                      children: "Rate",
                                    }),
                                    r.jsxs("th", {
                                      scope: "col",
                                      children: [c.A, " qty"],
                                    }),
                                    r.jsxs("th", {
                                      scope: "col",
                                      children: [c.A, " amount"],
                                    }),
                                    r.jsxs("th", {
                                      scope: "col",
                                      children: [c.B, " qty"],
                                    }),
                                    r.jsxs("th", {
                                      scope: "col",
                                      children: [c.B, " amount"],
                                    }),
                                    r.jsxs("th", {
                                      scope: "col",
                                      children: [c.C, " qty"],
                                    }),
                                    r.jsxs("th", {
                                      scope: "col",
                                      children: [c.C, " amount"],
                                    }),
                                    r.jsx("th", {
                                      scope: "col",
                                      children: "Total qty",
                                    }),
                                    r.jsx("th", {
                                      scope: "col",
                                      children: "Total amount",
                                    }),
                                    r.jsx("th", {
                                      scope: "col",
                                      children: r.jsx("span", {
                                        className: "sr-only",
                                        children: "Actions",
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              r.jsx("tbody", {
                                children: ue.map((V, G) =>
                                  r.jsx(
                                    eb,
                                    {
                                      item: V,
                                      row: y[V.id] || {},
                                      index: (Z - 1) * O + G + 1,
                                      labels: c,
                                      edit: U,
                                      save: Y,
                                      saving: x.has(V.id),
                                    },
                                    V.id,
                                  ),
                                ),
                              }),
                              r.jsx("tfoot", {
                                children: r.jsxs("tr", {
                                  children: [
                                    r.jsx("th", {
                                      colSpan: "9",
                                      children: "Daily total",
                                    }),
                                    r.jsx("th", {
                                      children: le.quantity.toLocaleString(
                                        "en-IN",
                                        { maximumFractionDigits: 3 },
                                      ),
                                    }),
                                    r.jsx("th", { children: ve(le.amount) }),
                                    r.jsx("th", {}),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        }),
                        r.jsx(nb, {
                          page: Z,
                          totalPages: ce,
                          total: ae.length,
                          pageSize: O,
                          onPage: T,
                        }),
                      ],
                    }),
              ],
            }),
          ],
        })
  );
}
function eb({
  item: n,
  row: a,
  index: o,
  labels: l,
  edit: c,
  save: d,
  saving: p,
}) {
  const h = Xt(a.rate ?? n.rate),
    y = { a: Xt(a.aQty), b: Xt(a.bQty), c: Xt(a.cQty) },
    v = y.a + y.b + y.c,
    x = (w, E) =>
      r.jsx("input", {
        "aria-label": `${n.name} ${E}`,
        className: "cell-input",
        type: "number",
        min: "0",
        step: "0.001",
        value: a[w] ?? "",
        placeholder: "0",
        onChange: (N) => c(n.id, w, N.target.value),
      });
  return r.jsxs("tr", {
    children: [
      r.jsx("td", { children: o }),
      r.jsxs("td", {
        className: "consumption-item",
        children: [
          r.jsx("strong", { children: n.name }),
          r.jsx("small", { children: n.unit }),
        ],
      }),
      r.jsx("td", {
        children: r.jsx("input", {
          "aria-label": `${n.name} rate`,
          className: "cell-input rate-input",
          type: "number",
          min: "0",
          step: "0.01",
          value: a.rate ?? n.rate ?? "",
          onChange: (w) => c(n.id, "rate", w.target.value),
        }),
      }),
      r.jsx("td", { children: x("aQty", `${l.A} quantity`) }),
      r.jsx("td", { children: ve(y.a * h) }),
      r.jsx("td", { children: x("bQty", `${l.B} quantity`) }),
      r.jsx("td", { children: ve(y.b * h) }),
      r.jsx("td", { children: x("cQty", `${l.C} quantity`) }),
      r.jsx("td", { children: ve(y.c * h) }),
      r.jsx("td", {
        children: r.jsx("strong", {
          children: v.toLocaleString("en-IN", { maximumFractionDigits: 3 }),
        }),
      }),
      r.jsx("td", { children: r.jsx("strong", { children: ve(v * h) }) }),
      r.jsx("td", {
        children: r.jsxs("button", {
          type: "button",
          className: "btn btn-primary consumption-save",
          disabled: p,
          onClick: () => d(n),
          children: [r.jsx(uy, { size: 15 }), p ? "Saving..." : "Save"],
        }),
      }),
    ],
  });
}
function tb(n, a) {
  const o = a.trim().toLowerCase();
  return o
    ? n.filter((l) =>
        [l.name, l.unit].some((c) =>
          String(c || "")
            .toLowerCase()
            .includes(o),
        ),
      )
    : n;
}
function nb({ page: n, totalPages: a, total: o, pageSize: l, onPage: c }) {
  const d = o ? (n - 1) * l + 1 : 0,
    p = Math.min(o, n * l);
  return r.jsxs("div", {
    className: "table-pagination current-stock-pagination",
    children: [
      r.jsxs("span", { children: [d, "-", p, " of ", o] }),
      r.jsxs("div", {
        children: [
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n <= 1,
            onClick: () => c(n - 1),
            children: "Previous",
          }),
          r.jsxs("span", {
            className: "page-indicator",
            children: ["Page ", n, " of ", a],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n >= a,
            onClick: () => c(n + 1),
            children: "Next",
          }),
        ],
      }),
    ],
  });
}
const kr = console,
  rb = [10, 25, 50],
  sb = () => new Date().toISOString().slice(0, 10),
  zh = () => ({
    date: sb(),
    category: "",
    amount: "",
    paymentMode: "CASH",
    reference: "",
    notes: "",
  }),
  Zc = (n) => {
    var a, o;
    return (
      ((o = (a = n == null ? void 0 : n.response) == null ? void 0 : a.data) ==
      null
        ? void 0
        : o.message) ||
      (n == null ? void 0 : n.message) ||
      "Unable to process expense"
    );
  };
function ab() {
  const n = Ct(),
    [a, o] = m.useState(zh()),
    [l, c] = m.useState([]),
    [d, p] = m.useState([]),
    [h, y] = m.useState(!1),
    [v, x] = m.useState(!0),
    [w, E] = m.useState(""),
    [N, P] = m.useState(""),
    [L, _] = m.useState(""),
    [b, k] = m.useState(1),
    [T, O] = m.useState(10),
    A = pn(),
    z = m.useCallback(async () => {
      var V;
      (x(!0), E(""), kr.info("Loading expenses", { date: a.date }));
      try {
        const [G, Q] = await Promise.all([
          pe.get("/expenses", { params: { date: a.date } }),
          pe.get("/expenses/categories"),
        ]);
        (c(G.data.data.expenses || []),
          p(Q.data.data.categories || []),
          kr.info("Expenses loaded", {
            count:
              ((V = G.data.data.expenses) == null ? void 0 : V.length) || 0,
          }));
      } catch (G) {
        const Q = Zc(G);
        (kr.error("Expenses load failed", { message: Q }), E(Q));
      } finally {
        x(!1);
      }
    }, [a.date]);
  m.useEffect(() => {
    z();
  }, [z]);
  const U = async (V) => {
      const G =
        window.prompt("Reason for cancelling this expense (optional)") ?? null;
      if (G !== null)
        try {
          (kr.info("Cancelling expense", { id: V }),
            await pe.delete(`/expenses/${V}`, { data: { reason: G } }),
            n("Expense cancelled", "success"),
            await z());
        } catch (Q) {
          const ee = Zc(Q);
          (kr.error("Expense cancel failed", { message: ee }), n(ee, "error"));
        }
    },
    Y = async (V) => {
      (V.preventDefault(),
        await A(async () => {
          y(!0);
          try {
            (kr.info("Creating expense", {
              date: a.date,
              category: a.category,
            }),
              await pe.post("/expenses", a),
              n("Expense recorded", "success"),
              o((G) => ({ ...zh(), date: G.date })),
              await z());
          } catch (G) {
            const Q = Zc(G);
            (kr.error("Expense save failed", { message: Q }), n(Q, "error"));
          } finally {
            y(!1);
          }
        }));
    },
    le = m.useMemo(() => ob(l, N, L), [l, N, L]),
    ae = Math.max(1, Math.ceil(le.length / T)),
    ce = Math.min(b, ae),
    Z = m.useMemo(
      () =>
        le
          .slice((ce - 1) * T, ce * T)
          .map((V, G) => ({ ...V, rowIndex: (ce - 1) * T + G + 1 })),
      [le, ce, T],
    );
  (m.useEffect(() => {
    k(1);
  }, [N, L, T, a.date]),
    m.useEffect(() => {
      b > ae && k(ae);
    }, [b, ae]));
  const ue = [
    { key: "rowIndex", label: "#" },
    {
      key: "expenseDate",
      label: "Date",
      render: (V) => String(V.expenseDate).slice(0, 10),
    },
    { key: "category", label: "Category" },
    { key: "amount", label: "Amount", render: (V) => ve(V.amount) },
    { key: "paymentMode", label: "Payment" },
    {
      key: "reference",
      label: "Reference / Notes",
      render: (V) => V.reference || V.notes || "-",
    },
    {
      key: "createdByName",
      label: "Recorded By",
      render: (V) => V.createdByName || "-",
    },
    {
      key: "status",
      label: "Status",
      render: (V) => r.jsx(Mn, { children: V.status || "ACTIVE" }),
    },
    {
      key: "action",
      label: "Action",
      render: (V) =>
        V.status === "CANCELLED"
          ? r.jsx("span", {
              className: "muted",
              children: V.cancellationReason || "Cancelled",
            })
          : r.jsx("button", {
              type: "button",
              className: "btn btn-sm",
              onClick: () => U(V.id),
              children: "Cancel",
            }),
    },
  ];
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Manual Expenses",
        actions: r.jsxs("button", {
          className: "btn",
          onClick: z,
          disabled: v,
          children: [r.jsx(Ot, { size: 16 }), v ? "Refreshing..." : "Refresh"],
        }),
      }),
      r.jsxs("form", {
        className: "card form-grid expense-entry-form",
        onSubmit: Y,
        children: [
          r.jsxs("label", {
            children: [
              "Date",
              r.jsx("input", {
                type: "date",
                value: a.date,
                onChange: (V) => o({ ...a, date: V.target.value }),
              }),
            ],
          }),
          r.jsxs("label", {
            children: [
              "Category",
              r.jsxs("select", {
                value: a.category,
                onChange: (V) => o({ ...a, category: V.target.value }),
                children: [
                  r.jsx("option", { value: "", children: "Select category" }),
                  d.map((V) => r.jsx("option", { value: V, children: V }, V)),
                ],
              }),
            ],
          }),
          r.jsxs("label", {
            children: [
              "Amount",
              r.jsx("input", {
                type: "number",
                min: "0.01",
                step: "0.01",
                value: a.amount,
                onChange: (V) => o({ ...a, amount: V.target.value }),
              }),
            ],
          }),
          r.jsxs("label", {
            children: [
              "Payment",
              r.jsxs("select", {
                value: a.paymentMode,
                onChange: (V) => o({ ...a, paymentMode: V.target.value }),
                children: [
                  r.jsx("option", { children: "CASH" }),
                  r.jsx("option", { children: "UPI" }),
                  r.jsx("option", { children: "CARD" }),
                  r.jsx("option", { children: "BANK" }),
                  r.jsx("option", { children: "CREDIT" }),
                ],
              }),
            ],
          }),
          r.jsxs("label", {
            children: [
              "Reference",
              r.jsx("input", {
                value: a.reference,
                onChange: (V) => o({ ...a, reference: V.target.value }),
              }),
            ],
          }),
          r.jsxs("label", {
            children: [
              "Notes",
              r.jsx("input", {
                value: a.notes,
                onChange: (V) => o({ ...a, notes: V.target.value }),
              }),
            ],
          }),
          r.jsx("div", {
            children: r.jsxs("button", {
              className: "btn btn-primary",
              disabled: h,
              children: [
                r.jsx(Lt, { size: 16 }),
                h ? "Adding..." : "Add Expense",
              ],
            }),
          }),
        ],
      }),
      r.jsxs("section", {
        className: "panel operational-register section-space",
        children: [
          r.jsxs("div", {
            className: "stock-filter-grid register-filter-grid",
            children: [
              r.jsxs("label", {
                className: "stock-search",
                children: [
                  r.jsx("span", { children: "Search" }),
                  r.jsxs("div", {
                    children: [
                      r.jsx(or, { size: 16 }),
                      r.jsx("input", {
                        value: N,
                        onChange: (V) => P(V.target.value),
                        placeholder: "Category, payment or reference",
                      }),
                      N &&
                        r.jsx("button", {
                          type: "button",
                          className: "stock-search-clear",
                          "aria-label": "Clear search",
                          onClick: () => P(""),
                          children: "×",
                        }),
                    ],
                  }),
                ],
              }),
              r.jsxs("label", {
                children: [
                  r.jsx("span", { children: "Status" }),
                  r.jsxs("select", {
                    value: L,
                    onChange: (V) => _(V.target.value),
                    children: [
                      r.jsx("option", { value: "", children: "All statuses" }),
                      r.jsx("option", { value: "ACTIVE", children: "Active" }),
                      r.jsx("option", {
                        value: "CANCELLED",
                        children: "Cancelled",
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("label", {
                children: [
                  r.jsx("span", { children: "Rows" }),
                  r.jsx("select", {
                    value: T,
                    onChange: (V) => O(Number(V.target.value)),
                    children: rb.map((V) =>
                      r.jsx("option", { value: V, children: V }, V),
                    ),
                  }),
                ],
              }),
              r.jsxs("span", {
                className: "record-count",
                children: [le.length, " records"],
              }),
            ],
          }),
          w
            ? r.jsx(nt, { message: w, onRetry: z })
            : r.jsxs(r.Fragment, {
                children: [
                  r.jsx(Bt, {
                    columns: ue,
                    rows: Z,
                    loading: v,
                    emptyTitle: "No expenses found",
                  }),
                  r.jsx(lb, {
                    page: ce,
                    totalPages: ae,
                    total: le.length,
                    pageSize: T,
                    onPage: k,
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
function ob(n, a, o) {
  const l = a.trim().toLowerCase();
  return n.filter(
    (c) =>
      (!o || (c.status || "ACTIVE") === o) &&
      (!l ||
        [
          c.category,
          c.paymentMode,
          c.reference,
          c.notes,
          c.createdByName,
          c.status,
        ].some((d) =>
          String(d || "")
            .toLowerCase()
            .includes(l),
        )),
  );
}
function lb({ page: n, totalPages: a, total: o, pageSize: l, onPage: c }) {
  const d = o ? (n - 1) * l + 1 : 0,
    p = Math.min(o, n * l);
  return r.jsxs("div", {
    className: "table-pagination current-stock-pagination",
    children: [
      r.jsxs("span", { children: [d, "-", p, " of ", o] }),
      r.jsxs("div", {
        children: [
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n <= 1,
            onClick: () => c(n - 1),
            children: "Previous",
          }),
          r.jsxs("span", {
            className: "page-indicator",
            children: ["Page ", n, " of ", a],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: n >= a,
            onClick: () => c(n + 1),
            children: "Next",
          }),
        ],
      }),
    ],
  });
}
const ib = () => new Date().toISOString().slice(0, 10),
  ma = (n, a) =>
    `${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 3 })} ${a || ""}`;
function cb() {
  const [n, a] = m.useState(ib()),
    [o, l] = m.useState([]),
    [c, d] = m.useState(!0),
    [p, h] = m.useState(""),
    y = async () => {
      var x, w;
      (d(!0), h(""));
      try {
        const E = await pe.get("/ingredients/stock-history", {
          params: { date: n },
        });
        l(
          ((w = (x = E.data) == null ? void 0 : x.data) == null
            ? void 0
            : w.items) || [],
        );
      } catch (E) {
        h(Le(E));
      } finally {
        d(!1);
      }
    };
  m.useEffect(() => {
    y();
  }, [n]);
  const v = m.useMemo(
    () =>
      o.filter((x) =>
        [x.opening, x.received, x.consumption, x.adjustments, x.closing].some(
          (w) => Number(w) !== 0,
        ),
      ),
    [o],
  );
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(dt, {
        title: "Daily Closing",
        description:
          "Day-wise kitchen stock summary. Opening and closing quantities are calculated automatically from stock movements.",
        actions: r.jsxs("button", {
          className: "btn",
          onClick: y,
          children: [r.jsx(Ot, { size: 16 }), "Refresh"],
        }),
      }),
      r.jsxs("section", {
        className: "panel",
        children: [
          r.jsxs("div", {
            className: "table-toolbar",
            children: [
              r.jsxs("label", {
                className: "filter-control",
                children: [
                  r.jsx(Iu, { size: 16 }),
                  r.jsx("span", {
                    className: "sr-only",
                    children: "Closing date",
                  }),
                  r.jsx("input", {
                    type: "date",
                    value: n,
                    onChange: (x) => a(x.target.value),
                  }),
                ],
              }),
              r.jsxs("span", {
                className: "record-count",
                children: [v.length, " items with movement or balance"],
              }),
            ],
          }),
          p
            ? r.jsx(nt, { message: p, onRetry: y })
            : c
              ? r.jsx(Sn, { label: "Loading daily closing…" })
              : r.jsx("div", {
                  className: "table-shell",
                  children: r.jsxs("table", {
                    children: [
                      r.jsx("thead", {
                        children: r.jsxs("tr", {
                          children: [
                            r.jsx("th", { children: "Stock Item" }),
                            r.jsx("th", { children: "Opening" }),
                            r.jsx("th", { children: "Received" }),
                            r.jsx("th", { children: "Consumed" }),
                            r.jsx("th", { children: "Adjustment" }),
                            r.jsx("th", { children: "Closing" }),
                          ],
                        }),
                      }),
                      r.jsx("tbody", {
                        children: v.length
                          ? v.map((x) =>
                              r.jsxs(
                                "tr",
                                {
                                  children: [
                                    r.jsx("td", {
                                      children: r.jsx("strong", {
                                        children: x.name,
                                      }),
                                    }),
                                    r.jsx("td", {
                                      children: ma(x.opening, x.baseUnit),
                                    }),
                                    r.jsx("td", {
                                      children: ma(x.received, x.baseUnit),
                                    }),
                                    r.jsx("td", {
                                      children: ma(x.consumption, x.baseUnit),
                                    }),
                                    r.jsxs("td", {
                                      children: [
                                        Number(x.adjustments) > 0 ? "+" : "",
                                        ma(x.adjustments, x.baseUnit),
                                      ],
                                    }),
                                    r.jsx("td", {
                                      children: r.jsx("strong", {
                                        children: ma(x.closing, x.baseUnit),
                                      }),
                                    }),
                                  ],
                                },
                                x.id,
                              ),
                            )
                          : r.jsx("tr", {
                              children: r.jsx("td", {
                                colSpan: "6",
                                className: "empty-cell",
                                children:
                                  "No stock balance or movement for this date.",
                              }),
                            }),
                      }),
                    ],
                  }),
                }),
          r.jsx("p", {
            className: "muted-note",
            children:
              "Closing = Opening + Received − Consumed ± Adjustment. Each date is calculated from the stock history, so viewing an older date never overwrites later records.",
          }),
        ],
      }),
    ],
  });
}
function ub() {
  const { ready: n } = jt();
  return n
    ? r.jsx(om, {})
    : r.jsx("div", {
        className: "full-loader",
        role: "status",
        "aria-live": "polite",
        children: r.jsx(Sn, { label: "Verifying session…" }),
      });
}
function db() {
  const { user: n } = jt();
  return n
    ? n.mustChangePassword
      ? r.jsx(On, { to: "/change-password", replace: !0 })
      : r.jsx(qw, {})
    : r.jsx(On, { to: "/login", replace: !0 });
}
function el({ children: n }) {
  const { user: a } = jt(),
    o = ps(a);
  return (
    m.useEffect(() => {
      const l = console;
      o
        ? l.info("Admin page access allowed")
        : l.error("Admin page access denied");
    }, [o]),
    o ? n : r.jsx(On, { to: "/dashboard", replace: !0 })
  );
}
function fb() {
  const { user: n } = jt();
  return n
    ? r.jsx(On, {
        to: n.mustChangePassword ? "/change-password" : "/dashboard",
        replace: !0,
      })
    : r.jsx(Xw, {});
}
function pb() {
  return r.jsx(Dv, {
    children: r.jsxs(Ie, {
      element: r.jsx(ub, {}),
      children: [
        r.jsx(Ie, { path: "/login", element: r.jsx(fb, {}) }),
        r.jsx(Ie, { path: "/forgot-password", element: r.jsx(IS, {}) }),
        r.jsx(Ie, { path: "/reset-password", element: r.jsx(MS, {}) }),
        r.jsx(Ie, { path: "/change-password", element: r.jsx(OS, {}) }),
        r.jsxs(Ie, {
          element: r.jsx(db, {}),
          children: [
            r.jsx(Ie, { path: "/dashboard", element: r.jsx(Zw, {}) }),
            r.jsx(Ie, {
              path: "/canteens",
              element: r.jsx(el, { children: r.jsx(cS, {}) }),
            }),
            r.jsx(Ie, { path: "/kitchen-stock", element: r.jsx(qS, {}) }),
            r.jsx(Ie, { path: "/gas", element: r.jsx(YS, {}) }),
            r.jsx(Ie, { path: "/consumption", element: r.jsx(ZS, {}) }),
            r.jsx(Ie, { path: "/expenses", element: r.jsx(ab, {}) }),
            r.jsx(Ie, { path: "/daily-closing", element: r.jsx(cb, {}) }),
            r.jsx(Ie, { path: "/daily-sales", element: r.jsx(US, {}) }),
            r.jsx(Ie, { path: "/reports", element: r.jsx(tS, {}) }),
            r.jsx(Ie, { path: "/day-book", element: r.jsx(aS, {}) }),
            r.jsx(Ie, {
              path: "/staff",
              element: r.jsx(el, { children: r.jsx(xS, {}) }),
            }),
            r.jsx(Ie, {
              path: "/contracts",
              element: r.jsx(el, { children: r.jsx(DS, {}) }),
            }),
            r.jsx(Ie, {
              path: "/managers",
              element: r.jsx(el, { children: r.jsx(gS, {}) }),
            }),
            r.jsx(Ie, { path: "/suppliers", element: r.jsx(mS, {}) }),
            r.jsx(Ie, { path: "/purchases", element: r.jsx(wS, {}) }),
            r.jsx(Ie, { path: "/purchases/new", element: r.jsx(RS, {}) }),
            r.jsx(Ie, { path: "/purchases/:id", element: r.jsx(AS, {}) }),
            r.jsx(Ie, {
              path: "/ingredients",
              element: r.jsx(On, { to: "/kitchen-stock", replace: !0 }),
            }),
          ],
        }),
        r.jsx(Ie, {
          path: "/",
          element: r.jsx(On, { to: "/dashboard", replace: !0 }),
        }),
        r.jsx(Ie, { path: "*", element: r.jsx(lS, {}) }),
      ],
    }),
  });
}
function hb() {
  return r.jsx(pb, {});
}
Px.createRoot(document.getElementById("root")).render(
  r.jsx(Me.StrictMode, {
    children: r.jsx(a0, {
      children: r.jsx(xw, {
        children: r.jsx(Dj, {
          children: r.jsx(Oj, { children: r.jsx(hb, {}) }),
        }),
      }),
    }),
  }),
);
