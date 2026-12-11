(function () {
  const s = document.createElement("link").relList;
  if (s && s.supports && s.supports("modulepreload")) return;
  for (const f of document.querySelectorAll('link[rel="modulepreload"]')) u(f);
  new MutationObserver((f) => {
    for (const d of f)
      if (d.type === "childList")
        for (const y of d.addedNodes)
          y.tagName === "LINK" && y.rel === "modulepreload" && u(y);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(f) {
    const d = {};
    return (
      f.integrity && (d.integrity = f.integrity),
      f.referrerPolicy && (d.referrerPolicy = f.referrerPolicy),
      f.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : f.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function u(f) {
    if (f.ep) return;
    f.ep = !0;
    const d = o(f);
    fetch(f.href, d);
  }
})();
var Kc = { exports: {} },
  Pn = {};
var T0;
function K1() {
  if (T0) return Pn;
  T0 = 1;
  var c = Symbol.for("react.transitional.element"),
    s = Symbol.for("react.fragment");
  function o(u, f, d) {
    var y = null;
    if (
      (d !== void 0 && (y = "" + d),
      f.key !== void 0 && (y = "" + f.key),
      "key" in f)
    ) {
      d = {};
      for (var h in f) h !== "key" && (d[h] = f[h]);
    } else d = f;
    return (
      (f = d.ref),
      { $$typeof: c, type: u, key: y, ref: f !== void 0 ? f : null, props: d }
    );
  }
  return ((Pn.Fragment = s), (Pn.jsx = o), (Pn.jsxs = o), Pn);
}
var z0;
function J1() {
  return (z0 || ((z0 = 1), (Kc.exports = K1())), Kc.exports);
}
var p = J1(),
  Jc = { exports: {} },
  I = {};
var A0;
function $1() {
  if (A0) return I;
  A0 = 1;
  var c = Symbol.for("react.transitional.element"),
    s = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    f = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    y = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    b = Symbol.for("react.suspense"),
    v = Symbol.for("react.memo"),
    g = Symbol.for("react.lazy"),
    _ = Symbol.for("react.activity"),
    U = Symbol.iterator;
  function q(M) {
    return M === null || typeof M != "object"
      ? null
      : ((M = (U && M[U]) || M["@@iterator"]),
        typeof M == "function" ? M : null);
  }
  var V = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    ht = Object.assign,
    At = {};
  function F(M, O, H) {
    ((this.props = M),
      (this.context = O),
      (this.refs = At),
      (this.updater = H || V));
  }
  ((F.prototype.isReactComponent = {}),
    (F.prototype.setState = function (M, O) {
      if (typeof M != "object" && typeof M != "function" && M != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, M, O, "setState");
    }),
    (F.prototype.forceUpdate = function (M) {
      this.updater.enqueueForceUpdate(this, M, "forceUpdate");
    }));
  function kt() {}
  kt.prototype = F.prototype;
  function rt(M, O, H) {
    ((this.props = M),
      (this.context = O),
      (this.refs = At),
      (this.updater = H || V));
  }
  var mt = (rt.prototype = new kt());
  ((mt.constructor = rt), ht(mt, F.prototype), (mt.isPureReactComponent = !0));
  var dt = Array.isArray;
  function Ot() {}
  var tt = { H: null, A: null, T: null, S: null },
    Q = Object.prototype.hasOwnProperty;
  function lt(M, O, H) {
    var B = H.ref;
    return {
      $$typeof: c,
      type: M,
      key: O,
      ref: B !== void 0 ? B : null,
      props: H,
    };
  }
  function ue(M, O) {
    return lt(M.type, O, M.props);
  }
  function jt(M) {
    return typeof M == "object" && M !== null && M.$$typeof === c;
  }
  function St(M) {
    var O = { "=": "=0", ":": "=2" };
    return (
      "$" +
      M.replace(/[=:]/g, function (H) {
        return O[H];
      })
    );
  }
  var Ft = /\/+/g;
  function Ht(M, O) {
    return typeof M == "object" && M !== null && M.key != null
      ? St("" + M.key)
      : O.toString(36);
  }
  function Lt(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (
          (typeof M.status == "string"
            ? M.then(Ot, Ot)
            : ((M.status = "pending"),
              M.then(
                function (O) {
                  M.status === "pending" &&
                    ((M.status = "fulfilled"), (M.value = O));
                },
                function (O) {
                  M.status === "pending" &&
                    ((M.status = "rejected"), (M.reason = O));
                },
              )),
          M.status)
        ) {
          case "fulfilled":
            return M.value;
          case "rejected":
            throw M.reason;
        }
    }
    throw M;
  }
  function j(M, O, H, B, W) {
    var nt = typeof M;
    (nt === "undefined" || nt === "boolean") && (M = null);
    var $ = !1;
    if (M === null) $ = !0;
    else
      switch (nt) {
        case "bigint":
        case "string":
        case "number":
          $ = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case c:
            case s:
              $ = !0;
              break;
            case g:
              return (($ = M._init), j($(M._payload), O, H, B, W));
          }
      }
    if ($)
      return (
        (W = W(M)),
        ($ = B === "" ? "." + Ht(M, 0) : B),
        dt(W)
          ? ((H = ""),
            $ != null && (H = $.replace(Ft, "$&/") + "/"),
            j(W, O, H, "", function (Ve) {
              return Ve;
            }))
          : W != null &&
            (jt(W) &&
              (W = ue(
                W,
                H +
                  (W.key == null || (M && M.key === W.key)
                    ? ""
                    : ("" + W.key).replace(Ft, "$&/") + "/") +
                  $,
              )),
            O.push(W)),
        1
      );
    $ = 0;
    var It = B === "" ? "." : B + ":";
    if (dt(M))
      for (var Ct = 0; Ct < M.length; Ct++)
        ((B = M[Ct]), (nt = It + Ht(B, Ct)), ($ += j(B, O, H, nt, W)));
    else if (((Ct = q(M)), typeof Ct == "function"))
      for (M = Ct.call(M), Ct = 0; !(B = M.next()).done;)
        ((B = B.value), (nt = It + Ht(B, Ct++)), ($ += j(B, O, H, nt, W)));
    else if (nt === "object") {
      if (typeof M.then == "function") return j(Lt(M), O, H, B, W);
      throw (
        (O = String(M)),
        Error(
          "Objects are not valid as a React child (found: " +
            (O === "[object Object]"
              ? "object with keys {" + Object.keys(M).join(", ") + "}"
              : O) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return $;
  }
  function k(M, O, H) {
    if (M == null) return M;
    var B = [],
      W = 0;
    return (
      j(M, B, "", "", function (nt) {
        return O.call(H, nt, W++);
      }),
      B
    );
  }
  function R(M) {
    if (M._status === -1) {
      var O = M._result;
      ((O = O()),
        O.then(
          function (H) {
            (M._status === 0 || M._status === -1) &&
              ((M._status = 1), (M._result = H));
          },
          function (H) {
            (M._status === 0 || M._status === -1) &&
              ((M._status = 2), (M._result = H));
          },
        ),
        M._status === -1 && ((M._status = 0), (M._result = O)));
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var bt =
      typeof reportError == "function"
        ? reportError
        : function (M) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var O = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof M == "object" &&
                  M !== null &&
                  typeof M.message == "string"
                    ? String(M.message)
                    : String(M),
                error: M,
              });
              if (!window.dispatchEvent(O)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", M);
              return;
            }
            console.error(M);
          },
    xt = {
      map: k,
      forEach: function (M, O, H) {
        k(
          M,
          function () {
            O.apply(this, arguments);
          },
          H,
        );
      },
      count: function (M) {
        var O = 0;
        return (
          k(M, function () {
            O++;
          }),
          O
        );
      },
      toArray: function (M) {
        return (
          k(M, function (O) {
            return O;
          }) || []
        );
      },
      only: function (M) {
        if (!jt(M))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return M;
      },
    };
  return (
    (I.Activity = _),
    (I.Children = xt),
    (I.Component = F),
    (I.Fragment = o),
    (I.Profiler = f),
    (I.PureComponent = rt),
    (I.StrictMode = u),
    (I.Suspense = b),
    (I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tt),
    (I.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (M) {
        return tt.H.useMemoCache(M);
      },
    }),
    (I.cache = function (M) {
      return function () {
        return M.apply(null, arguments);
      };
    }),
    (I.cacheSignal = function () {
      return null;
    }),
    (I.cloneElement = function (M, O, H) {
      if (M == null)
        throw Error(
          "The argument must be a React element, but you passed " + M + ".",
        );
      var B = ht({}, M.props),
        W = M.key;
      if (O != null)
        for (nt in (O.key !== void 0 && (W = "" + O.key), O))
          !Q.call(O, nt) ||
            nt === "key" ||
            nt === "__self" ||
            nt === "__source" ||
            (nt === "ref" && O.ref === void 0) ||
            (B[nt] = O[nt]);
      var nt = arguments.length - 2;
      if (nt === 1) B.children = H;
      else if (1 < nt) {
        for (var $ = Array(nt), It = 0; It < nt; It++)
          $[It] = arguments[It + 2];
        B.children = $;
      }
      return lt(M.type, W, B);
    }),
    (I.createContext = function (M) {
      return (
        (M = {
          $$typeof: y,
          _currentValue: M,
          _currentValue2: M,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (M.Provider = M),
        (M.Consumer = { $$typeof: d, _context: M }),
        M
      );
    }),
    (I.createElement = function (M, O, H) {
      var B,
        W = {},
        nt = null;
      if (O != null)
        for (B in (O.key !== void 0 && (nt = "" + O.key), O))
          Q.call(O, B) &&
            B !== "key" &&
            B !== "__self" &&
            B !== "__source" &&
            (W[B] = O[B]);
      var $ = arguments.length - 2;
      if ($ === 1) W.children = H;
      else if (1 < $) {
        for (var It = Array($), Ct = 0; Ct < $; Ct++)
          It[Ct] = arguments[Ct + 2];
        W.children = It;
      }
      if (M && M.defaultProps)
        for (B in (($ = M.defaultProps), $)) W[B] === void 0 && (W[B] = $[B]);
      return lt(M, nt, W);
    }),
    (I.createRef = function () {
      return { current: null };
    }),
    (I.forwardRef = function (M) {
      return { $$typeof: h, render: M };
    }),
    (I.isValidElement = jt),
    (I.lazy = function (M) {
      return { $$typeof: g, _payload: { _status: -1, _result: M }, _init: R };
    }),
    (I.memo = function (M, O) {
      return { $$typeof: v, type: M, compare: O === void 0 ? null : O };
    }),
    (I.startTransition = function (M) {
      var O = tt.T,
        H = {};
      tt.T = H;
      try {
        var B = M(),
          W = tt.S;
        (W !== null && W(H, B),
          typeof B == "object" &&
            B !== null &&
            typeof B.then == "function" &&
            B.then(Ot, bt));
      } catch (nt) {
        bt(nt);
      } finally {
        (O !== null && H.types !== null && (O.types = H.types), (tt.T = O));
      }
    }),
    (I.unstable_useCacheRefresh = function () {
      return tt.H.useCacheRefresh();
    }),
    (I.use = function (M) {
      return tt.H.use(M);
    }),
    (I.useActionState = function (M, O, H) {
      return tt.H.useActionState(M, O, H);
    }),
    (I.useCallback = function (M, O) {
      return tt.H.useCallback(M, O);
    }),
    (I.useContext = function (M) {
      return tt.H.useContext(M);
    }),
    (I.useDebugValue = function () {}),
    (I.useDeferredValue = function (M, O) {
      return tt.H.useDeferredValue(M, O);
    }),
    (I.useEffect = function (M, O) {
      return tt.H.useEffect(M, O);
    }),
    (I.useEffectEvent = function (M) {
      return tt.H.useEffectEvent(M);
    }),
    (I.useId = function () {
      return tt.H.useId();
    }),
    (I.useImperativeHandle = function (M, O, H) {
      return tt.H.useImperativeHandle(M, O, H);
    }),
    (I.useInsertionEffect = function (M, O) {
      return tt.H.useInsertionEffect(M, O);
    }),
    (I.useLayoutEffect = function (M, O) {
      return tt.H.useLayoutEffect(M, O);
    }),
    (I.useMemo = function (M, O) {
      return tt.H.useMemo(M, O);
    }),
    (I.useOptimistic = function (M, O) {
      return tt.H.useOptimistic(M, O);
    }),
    (I.useReducer = function (M, O, H) {
      return tt.H.useReducer(M, O, H);
    }),
    (I.useRef = function (M) {
      return tt.H.useRef(M);
    }),
    (I.useState = function (M) {
      return tt.H.useState(M);
    }),
    (I.useSyncExternalStore = function (M, O, H) {
      return tt.H.useSyncExternalStore(M, O, H);
    }),
    (I.useTransition = function () {
      return tt.H.useTransition();
    }),
    (I.version = "19.2.6"),
    I
  );
}
var E0;
function bo() {
  return (E0 || ((E0 = 1), (Jc.exports = $1())), Jc.exports);
}
var zt = bo(),
  $c = { exports: {} },
  ti = {},
  Wc = { exports: {} },
  Fc = {};
var _0;
function W1() {
  return (
    _0 ||
      ((_0 = 1),
      (function (c) {
        function s(j, k) {
          var R = j.length;
          j.push(k);
          t: for (; 0 < R;) {
            var bt = (R - 1) >>> 1,
              xt = j[bt];
            if (0 < f(xt, k)) ((j[bt] = k), (j[R] = xt), (R = bt));
            else break t;
          }
        }
        function o(j) {
          return j.length === 0 ? null : j[0];
        }
        function u(j) {
          if (j.length === 0) return null;
          var k = j[0],
            R = j.pop();
          if (R !== k) {
            j[0] = R;
            t: for (var bt = 0, xt = j.length, M = xt >>> 1; bt < M;) {
              var O = 2 * (bt + 1) - 1,
                H = j[O],
                B = O + 1,
                W = j[B];
              if (0 > f(H, R))
                B < xt && 0 > f(W, H)
                  ? ((j[bt] = W), (j[B] = R), (bt = B))
                  : ((j[bt] = H), (j[O] = R), (bt = O));
              else if (B < xt && 0 > f(W, R))
                ((j[bt] = W), (j[B] = R), (bt = B));
              else break t;
            }
          }
          return k;
        }
        function f(j, k) {
          var R = j.sortIndex - k.sortIndex;
          return R !== 0 ? R : j.id - k.id;
        }
        if (
          ((c.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          c.unstable_now = function () {
            return d.now();
          };
        } else {
          var y = Date,
            h = y.now();
          c.unstable_now = function () {
            return y.now() - h;
          };
        }
        var b = [],
          v = [],
          g = 1,
          _ = null,
          U = 3,
          q = !1,
          V = !1,
          ht = !1,
          At = !1,
          F = typeof setTimeout == "function" ? setTimeout : null,
          kt = typeof clearTimeout == "function" ? clearTimeout : null,
          rt = typeof setImmediate < "u" ? setImmediate : null;
        function mt(j) {
          for (var k = o(v); k !== null;) {
            if (k.callback === null) u(v);
            else if (k.startTime <= j)
              (u(v), (k.sortIndex = k.expirationTime), s(b, k));
            else break;
            k = o(v);
          }
        }
        function dt(j) {
          if (((ht = !1), mt(j), !V))
            if (o(b) !== null) ((V = !0), Ot || ((Ot = !0), St()));
            else {
              var k = o(v);
              k !== null && Lt(dt, k.startTime - j);
            }
        }
        var Ot = !1,
          tt = -1,
          Q = 5,
          lt = -1;
        function ue() {
          return At ? !0 : !(c.unstable_now() - lt < Q);
        }
        function jt() {
          if (((At = !1), Ot)) {
            var j = c.unstable_now();
            lt = j;
            var k = !0;
            try {
              t: {
                ((V = !1), ht && ((ht = !1), kt(tt), (tt = -1)), (q = !0));
                var R = U;
                try {
                  e: {
                    for (
                      mt(j), _ = o(b);
                      _ !== null && !(_.expirationTime > j && ue());
                    ) {
                      var bt = _.callback;
                      if (typeof bt == "function") {
                        ((_.callback = null), (U = _.priorityLevel));
                        var xt = bt(_.expirationTime <= j);
                        if (((j = c.unstable_now()), typeof xt == "function")) {
                          ((_.callback = xt), mt(j), (k = !0));
                          break e;
                        }
                        (_ === o(b) && u(b), mt(j));
                      } else u(b);
                      _ = o(b);
                    }
                    if (_ !== null) k = !0;
                    else {
                      var M = o(v);
                      (M !== null && Lt(dt, M.startTime - j), (k = !1));
                    }
                  }
                  break t;
                } finally {
                  ((_ = null), (U = R), (q = !1));
                }
                k = void 0;
              }
            } finally {
              k ? St() : (Ot = !1);
            }
          }
        }
        var St;
        if (typeof rt == "function")
          St = function () {
            rt(jt);
          };
        else if (typeof MessageChannel < "u") {
          var Ft = new MessageChannel(),
            Ht = Ft.port2;
          ((Ft.port1.onmessage = jt),
            (St = function () {
              Ht.postMessage(null);
            }));
        } else
          St = function () {
            F(jt, 0);
          };
        function Lt(j, k) {
          tt = F(function () {
            j(c.unstable_now());
          }, k);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (j) {
            j.callback = null;
          }),
          (c.unstable_forceFrameRate = function (j) {
            0 > j || 125 < j
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Q = 0 < j ? Math.floor(1e3 / j) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return U;
          }),
          (c.unstable_next = function (j) {
            switch (U) {
              case 1:
              case 2:
              case 3:
                var k = 3;
                break;
              default:
                k = U;
            }
            var R = U;
            U = k;
            try {
              return j();
            } finally {
              U = R;
            }
          }),
          (c.unstable_requestPaint = function () {
            At = !0;
          }),
          (c.unstable_runWithPriority = function (j, k) {
            switch (j) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                j = 3;
            }
            var R = U;
            U = j;
            try {
              return k();
            } finally {
              U = R;
            }
          }),
          (c.unstable_scheduleCallback = function (j, k, R) {
            var bt = c.unstable_now();
            switch (
              (typeof R == "object" && R !== null
                ? ((R = R.delay),
                  (R = typeof R == "number" && 0 < R ? bt + R : bt))
                : (R = bt),
              j)
            ) {
              case 1:
                var xt = -1;
                break;
              case 2:
                xt = 250;
                break;
              case 5:
                xt = 1073741823;
                break;
              case 4:
                xt = 1e4;
                break;
              default:
                xt = 5e3;
            }
            return (
              (xt = R + xt),
              (j = {
                id: g++,
                callback: k,
                priorityLevel: j,
                startTime: R,
                expirationTime: xt,
                sortIndex: -1,
              }),
              R > bt
                ? ((j.sortIndex = R),
                  s(v, j),
                  o(b) === null &&
                    j === o(v) &&
                    (ht ? (kt(tt), (tt = -1)) : (ht = !0), Lt(dt, R - bt)))
                : ((j.sortIndex = xt),
                  s(b, j),
                  V || q || ((V = !0), Ot || ((Ot = !0), St()))),
              j
            );
          }),
          (c.unstable_shouldYield = ue),
          (c.unstable_wrapCallback = function (j) {
            var k = U;
            return function () {
              var R = U;
              U = k;
              try {
                return j.apply(this, arguments);
              } finally {
                U = R;
              }
            };
          }));
      })(Fc)),
    Fc
  );
}
var N0;
function F1() {
  return (N0 || ((N0 = 1), (Wc.exports = W1())), Wc.exports);
}
var Ic = { exports: {} },
  se = {};
var j0;
function I1() {
  if (j0) return se;
  j0 = 1;
  var c = bo();
  function s(b) {
    var v = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var g = 2; g < arguments.length; g++)
        v += "&args[]=" + encodeURIComponent(arguments[g]);
    }
    return (
      "Minified React error #" +
      b +
      "; visit " +
      v +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function o() {}
  var u = {
      d: {
        f: o,
        r: function () {
          throw Error(s(522));
        },
        D: o,
        C: o,
        L: o,
        m: o,
        X: o,
        S: o,
        M: o,
      },
      p: 0,
      findDOMNode: null,
    },
    f = Symbol.for("react.portal");
  function d(b, v, g) {
    var _ =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: _ == null ? null : "" + _,
      children: b,
      containerInfo: v,
      implementation: g,
    };
  }
  var y = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(b, v) {
    if (b === "font") return "";
    if (typeof v == "string") return v === "use-credentials" ? v : "";
  }
  return (
    (se.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u),
    (se.createPortal = function (b, v) {
      var g =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!v || (v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11))
        throw Error(s(299));
      return d(b, v, null, g);
    }),
    (se.flushSync = function (b) {
      var v = y.T,
        g = u.p;
      try {
        if (((y.T = null), (u.p = 2), b)) return b();
      } finally {
        ((y.T = v), (u.p = g), u.d.f());
      }
    }),
    (se.preconnect = function (b, v) {
      typeof b == "string" &&
        (v
          ? ((v = v.crossOrigin),
            (v =
              typeof v == "string"
                ? v === "use-credentials"
                  ? v
                  : ""
                : void 0))
          : (v = null),
        u.d.C(b, v));
    }),
    (se.prefetchDNS = function (b) {
      typeof b == "string" && u.d.D(b);
    }),
    (se.preinit = function (b, v) {
      if (typeof b == "string" && v && typeof v.as == "string") {
        var g = v.as,
          _ = h(g, v.crossOrigin),
          U = typeof v.integrity == "string" ? v.integrity : void 0,
          q = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
        g === "style"
          ? u.d.S(b, typeof v.precedence == "string" ? v.precedence : void 0, {
              crossOrigin: _,
              integrity: U,
              fetchPriority: q,
            })
          : g === "script" &&
            u.d.X(b, {
              crossOrigin: _,
              integrity: U,
              fetchPriority: q,
              nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            });
      }
    }),
    (se.preinitModule = function (b, v) {
      if (typeof b == "string")
        if (typeof v == "object" && v !== null) {
          if (v.as == null || v.as === "script") {
            var g = h(v.as, v.crossOrigin);
            u.d.M(b, {
              crossOrigin: g,
              integrity: typeof v.integrity == "string" ? v.integrity : void 0,
              nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            });
          }
        } else v == null && u.d.M(b);
    }),
    (se.preload = function (b, v) {
      if (
        typeof b == "string" &&
        typeof v == "object" &&
        v !== null &&
        typeof v.as == "string"
      ) {
        var g = v.as,
          _ = h(g, v.crossOrigin);
        u.d.L(b, g, {
          crossOrigin: _,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          type: typeof v.type == "string" ? v.type : void 0,
          fetchPriority:
            typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
          referrerPolicy:
            typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
          imageSrcSet:
            typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
          imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
          media: typeof v.media == "string" ? v.media : void 0,
        });
      }
    }),
    (se.preloadModule = function (b, v) {
      if (typeof b == "string")
        if (v) {
          var g = h(v.as, v.crossOrigin);
          u.d.m(b, {
            as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
            crossOrigin: g,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          });
        } else u.d.m(b);
    }),
    (se.requestFormReset = function (b) {
      u.d.r(b);
    }),
    (se.unstable_batchedUpdates = function (b, v) {
      return b(v);
    }),
    (se.useFormState = function (b, v, g) {
      return y.H.useFormState(b, v, g);
    }),
    (se.useFormStatus = function () {
      return y.H.useHostTransitionStatus();
    }),
    (se.version = "19.2.6"),
    se
  );
}
var w0;
function P1() {
  if (w0) return Ic.exports;
  w0 = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (s) {
        console.error(s);
      }
  }
  return (c(), (Ic.exports = I1()), Ic.exports);
}
var C0;
function ty() {
  if (C0) return ti;
  C0 = 1;
  var c = F1(),
    s = bo(),
    o = P1();
  function u(t) {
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
  function f(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function d(t) {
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
  function h(t) {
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
  function b(t) {
    if (d(t) !== t) throw Error(u(188));
  }
  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(u(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ;) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i;) {
          if (i === l) return (b(n), t);
          if (i === a) return (b(n), e);
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (l.return !== a.return) ((l = n), (a = i));
      else {
        for (var r = !1, m = n.child; m;) {
          if (m === l) {
            ((r = !0), (l = n), (a = i));
            break;
          }
          if (m === a) {
            ((r = !0), (a = n), (l = i));
            break;
          }
          m = m.sibling;
        }
        if (!r) {
          for (m = i.child; m;) {
            if (m === l) {
              ((r = !0), (l = i), (a = n));
              break;
            }
            if (m === a) {
              ((r = !0), (a = i), (l = n));
              break;
            }
            m = m.sibling;
          }
          if (!r) throw Error(u(189));
        }
      }
      if (l.alternate !== a) throw Error(u(190));
    }
    if (l.tag !== 3) throw Error(u(188));
    return l.stateNode.current === l ? t : e;
  }
  function g(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = g(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var _ = Object.assign,
    U = Symbol.for("react.element"),
    q = Symbol.for("react.transitional.element"),
    V = Symbol.for("react.portal"),
    ht = Symbol.for("react.fragment"),
    At = Symbol.for("react.strict_mode"),
    F = Symbol.for("react.profiler"),
    kt = Symbol.for("react.consumer"),
    rt = Symbol.for("react.context"),
    mt = Symbol.for("react.forward_ref"),
    dt = Symbol.for("react.suspense"),
    Ot = Symbol.for("react.suspense_list"),
    tt = Symbol.for("react.memo"),
    Q = Symbol.for("react.lazy"),
    lt = Symbol.for("react.activity"),
    ue = Symbol.for("react.memo_cache_sentinel"),
    jt = Symbol.iterator;
  function St(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (jt && t[jt]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Ft = Symbol.for("react.client.reference");
  function Ht(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Ft ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case ht:
        return "Fragment";
      case F:
        return "Profiler";
      case At:
        return "StrictMode";
      case dt:
        return "Suspense";
      case Ot:
        return "SuspenseList";
      case lt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case V:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case kt:
          return (t._context.displayName || "Context") + ".Consumer";
        case mt:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case tt:
          return (
            (e = t.displayName || null),
            e !== null ? e : Ht(t.type) || "Memo"
          );
        case Q:
          ((e = t._payload), (t = t._init));
          try {
            return Ht(t(e));
          } catch {}
      }
    return null;
  }
  var Lt = Array.isArray,
    j = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    k = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    R = { pending: !1, data: null, method: null, action: null },
    bt = [],
    xt = -1;
  function M(t) {
    return { current: t };
  }
  function O(t) {
    0 > xt || ((t.current = bt[xt]), (bt[xt] = null), xt--);
  }
  function H(t, e) {
    (xt++, (bt[xt] = t.current), (t.current = e));
  }
  var B = M(null),
    W = M(null),
    nt = M(null),
    $ = M(null);
  function It(t, e) {
    switch ((H(nt, e), H(W, t), H(B, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Vd(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = Vd(e)), (t = Kd(e, t)));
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
    (O(B), H(B, t));
  }
  function Ct() {
    (O(B), O(W), O(nt));
  }
  function Ve(t) {
    t.memoizedState !== null && H($, t);
    var e = B.current,
      l = Kd(e, t.type);
    e !== l && (H(W, t), H(B, l));
  }
  function vl(t) {
    (W.current === t && (O(B), O(W)),
      $.current === t && (O($), ($n._currentValue = R)));
  }
  var bl, So;
  function Zl(t) {
    if (bl === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((bl = (e && e[1]) || ""),
          (So =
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
      bl +
      t +
      So
    );
  }
  var ws = !1;
  function Cs(t, e) {
    if (!t || ws) return "";
    ws = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var D = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(D.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(D, []);
                } catch (N) {
                  var E = N;
                }
                Reflect.construct(t, [], D);
              } else {
                try {
                  D.call();
                } catch (N) {
                  E = N;
                }
                t.call(D.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (N) {
                E = N;
              }
              (D = t()) &&
                typeof D.catch == "function" &&
                D.catch(function () {});
            }
          } catch (N) {
            if (N && E && typeof N.stack == "string") return [N.stack, E.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = a.DetermineComponentFrameRoot(),
        r = i[0],
        m = i[1];
      if (r && m) {
        var x = r.split(`
`),
          A = m.split(`
`);
        for (
          n = a = 0;
          a < x.length && !x[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < A.length && !A[n].includes("DetermineComponentFrameRoot");)
          n++;
        if (a === x.length || n === A.length)
          for (
            a = x.length - 1, n = A.length - 1;
            1 <= a && 0 <= n && x[a] !== A[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (x[a] !== A[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || x[a] !== A[n])) {
                  var w =
                    `
` + x[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      w.includes("<anonymous>") &&
                      (w = w.replace("<anonymous>", t.displayName)),
                    w
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((ws = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? Zl(l) : "";
  }
  function zh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Zl(t.type);
      case 16:
        return Zl("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Zl("Suspense Fallback")
          : Zl("Suspense");
      case 19:
        return Zl("SuspenseList");
      case 0:
      case 15:
        return Cs(t.type, !1);
      case 11:
        return Cs(t.type.render, !1);
      case 1:
        return Cs(t.type, !0);
      case 31:
        return Zl("Activity");
      default:
        return "";
    }
  }
  function Mo(t) {
    try {
      var e = "",
        l = null;
      do ((e += zh(t, l)), (l = t), (t = t.return));
      while (t);
      return e;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Os = Object.prototype.hasOwnProperty,
    Ds = c.unstable_scheduleCallback,
    Rs = c.unstable_cancelCallback,
    Ah = c.unstable_shouldYield,
    Eh = c.unstable_requestPaint,
    ge = c.unstable_now,
    _h = c.unstable_getCurrentPriorityLevel,
    To = c.unstable_ImmediatePriority,
    zo = c.unstable_UserBlockingPriority,
    ni = c.unstable_NormalPriority,
    Nh = c.unstable_LowPriority,
    Ao = c.unstable_IdlePriority,
    jh = c.log,
    wh = c.unstable_setDisableYieldValue,
    un = null,
    Se = null;
  function pl(t) {
    if (
      (typeof jh == "function" && wh(t),
      Se && typeof Se.setStrictMode == "function")
    )
      try {
        Se.setStrictMode(un, t);
      } catch {}
  }
  var Me = Math.clz32 ? Math.clz32 : Dh,
    Ch = Math.log,
    Oh = Math.LN2;
  function Dh(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Ch(t) / Oh) | 0)) | 0);
  }
  var ii = 256,
    si = 262144,
    ui = 4194304;
  function Vl(t) {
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
  function ci(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      i = t.suspendedLanes,
      r = t.pingedLanes;
    t = t.warmLanes;
    var m = a & 134217727;
    return (
      m !== 0
        ? ((a = m & ~i),
          a !== 0
            ? (n = Vl(a))
            : ((r &= m),
              r !== 0
                ? (n = Vl(r))
                : l || ((l = m & ~t), l !== 0 && (n = Vl(l)))))
        : ((m = a & ~i),
          m !== 0
            ? (n = Vl(m))
            : r !== 0
              ? (n = Vl(r))
              : l || ((l = a & ~t), l !== 0 && (n = Vl(l)))),
      n === 0
        ? 0
        : e !== 0 &&
            e !== n &&
            (e & i) === 0 &&
            ((i = n & -n),
            (l = e & -e),
            i >= l || (i === 32 && (l & 4194048) !== 0))
          ? e
          : n
    );
  }
  function cn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Rh(t, e) {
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
  function Eo() {
    var t = ui;
    return ((ui <<= 1), (ui & 62914560) === 0 && (ui = 4194304), t);
  }
  function Hs(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function on(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Hh(t, e, l, a, n, i) {
    var r = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var m = t.entanglements,
      x = t.expirationTimes,
      A = t.hiddenUpdates;
    for (l = r & ~l; 0 < l;) {
      var w = 31 - Me(l),
        D = 1 << w;
      ((m[w] = 0), (x[w] = -1));
      var E = A[w];
      if (E !== null)
        for (A[w] = null, w = 0; w < E.length; w++) {
          var N = E[w];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~D;
    }
    (a !== 0 && _o(t, a, 0),
      i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(r & ~e)));
  }
  function _o(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var a = 31 - Me(e);
    ((t.entangledLanes |= e),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function No(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var a = 31 - Me(l),
        n = 1 << a;
      ((n & e) | (t[a] & e) && (t[a] |= e), (l &= ~n));
    }
  }
  function jo(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : Us(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function Us(t) {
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
  function ks(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function wo() {
    var t = k.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : v0(t.type));
  }
  function Co(t, e) {
    var l = k.p;
    try {
      return ((k.p = t), e());
    } finally {
      k.p = l;
    }
  }
  var xl = Math.random().toString(36).slice(2),
    ee = "__reactFiber$" + xl,
    fe = "__reactProps$" + xl,
    ya = "__reactContainer$" + xl,
    Bs = "__reactEvents$" + xl,
    Uh = "__reactListeners$" + xl,
    kh = "__reactHandles$" + xl,
    Oo = "__reactResources$" + xl,
    fn = "__reactMarker$" + xl;
  function qs(t) {
    (delete t[ee], delete t[fe], delete t[Bs], delete t[Uh], delete t[kh]);
  }
  function va(t) {
    var e = t[ee];
    if (e) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[ya] || l[ee])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = t0(t); t !== null;) {
            if ((l = t[ee])) return l;
            t = t0(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function ba(t) {
    if ((t = t[ee] || t[ya])) {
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
  function rn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(u(33));
  }
  function pa(t) {
    var e = t[Oo];
    return (
      e ||
        (e = t[Oo] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function Pt(t) {
    t[fn] = !0;
  }
  var Do = new Set(),
    Ro = {};
  function Kl(t, e) {
    (xa(t, e), xa(t + "Capture", e));
  }
  function xa(t, e) {
    for (Ro[t] = e, t = 0; t < e.length; t++) Do.add(e[t]);
  }
  var Bh = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Ho = {},
    Uo = {};
  function qh(t) {
    return Os.call(Uo, t)
      ? !0
      : Os.call(Ho, t)
        ? !1
        : Bh.test(t)
          ? (Uo[t] = !0)
          : ((Ho[t] = !0), !1);
  }
  function oi(t, e, l) {
    if (qh(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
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
  function Fe(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + a);
    }
  }
  function Ce(t) {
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
  function ko(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Gh(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        i = a.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (r) {
            ((l = "" + r), i.call(this, r));
          },
        }),
        Object.defineProperty(t, e, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (r) {
            l = "" + r;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function Gs(t) {
    if (!t._valueTracker) {
      var e = ko(t) ? "checked" : "value";
      t._valueTracker = Gh(t, e, "" + t[e]);
    }
  }
  function Bo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      a = "";
    return (
      t && (a = ko(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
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
  var Yh = /[\n"\\]/g;
  function Oe(t) {
    return t.replace(Yh, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Ys(t, e, l, a, n, i, r, m) {
    ((t.name = ""),
      r != null &&
      typeof r != "function" &&
      typeof r != "symbol" &&
      typeof r != "boolean"
        ? (t.type = r)
        : t.removeAttribute("type"),
      e != null
        ? r === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Ce(e))
          : t.value !== "" + Ce(e) && (t.value = "" + Ce(e))
        : (r !== "submit" && r !== "reset") || t.removeAttribute("value"),
      e != null
        ? Ls(t, r, Ce(e))
        : l != null
          ? Ls(t, r, Ce(l))
          : a != null && t.removeAttribute("value"),
      n == null && i != null && (t.defaultChecked = !!i),
      n != null &&
        (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      m != null &&
      typeof m != "function" &&
      typeof m != "symbol" &&
      typeof m != "boolean"
        ? (t.name = "" + Ce(m))
        : t.removeAttribute("name"));
  }
  function qo(t, e, l, a, n, i, r, m) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (t.type = i),
      e != null || l != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || e != null)) {
        Gs(t);
        return;
      }
      ((l = l != null ? "" + Ce(l) : ""),
        (e = e != null ? "" + Ce(e) : l),
        m || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = m ? t.checked : !!a),
      (t.defaultChecked = !!a),
      r != null &&
        typeof r != "function" &&
        typeof r != "symbol" &&
        typeof r != "boolean" &&
        (t.name = r),
      Gs(t));
  }
  function Ls(t, e, l) {
    (e === "number" && ri(t.ownerDocument) === t) ||
      t.defaultValue === "" + l ||
      (t.defaultValue = "" + l);
  }
  function ga(t, e, l, a) {
    if (((t = t.options), e)) {
      e = {};
      for (var n = 0; n < l.length; n++) e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        ((n = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== n && (t[l].selected = n),
          n && a && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + Ce(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Go(t, e, l) {
    if (
      e != null &&
      ((e = "" + Ce(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ce(l) : "";
  }
  function Yo(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(u(92));
        if (Lt(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (e = l));
    }
    ((l = Ce(e)),
      (t.defaultValue = l),
      (a = t.textContent),
      a === l && a !== "" && a !== null && (t.value = a),
      Gs(t));
  }
  function Sa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Lh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Lo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : a
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || Lh.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function Xo(t, e, l) {
    if (e != null && typeof e != "object") throw Error(u(62));
    if (((t = t.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (e != null && e.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
              ? (t.cssFloat = "")
              : (t[a] = ""));
      for (var n in e)
        ((a = e[n]), e.hasOwnProperty(n) && l[n] !== a && Lo(t, n, a));
    } else for (var i in e) e.hasOwnProperty(i) && Lo(t, i, e[i]);
  }
  function Xs(t) {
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
  var Xh = new Map([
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
    Qh =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function di(t) {
    return Qh.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Ie() {}
  var Qs = null;
  function Zs(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Ma = null,
    Ta = null;
  function Qo(t) {
    var e = ba(t);
    if (e && (t = e.stateNode)) {
      var l = t[fe] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Ys(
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
                'input[name="' + Oe("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[fe] || null;
                if (!n) throw Error(u(90));
                Ys(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (e = 0; e < l.length; e++)
              ((a = l[e]), a.form === t.form && Bo(a));
          }
          break t;
        case "textarea":
          Go(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && ga(t, !!l.multiple, e, !1));
      }
    }
  }
  var Vs = !1;
  function Zo(t, e, l) {
    if (Vs) return t(e, l);
    Vs = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (
        ((Vs = !1),
        (Ma !== null || Ta !== null) &&
          (Pi(), Ma && ((e = Ma), (t = Ta), (Ta = Ma = null), Qo(e), t)))
      )
        for (e = 0; e < t.length; e++) Qo(t[e]);
    }
  }
  function dn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[fe] || null;
    if (a === null) return null;
    l = a[e];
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
        ((a = !a.disabled) ||
          ((t = t.type),
          (a = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !a));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(u(231, e, typeof l));
    return l;
  }
  var Pe = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Ks = !1;
  if (Pe)
    try {
      var hn = {};
      (Object.defineProperty(hn, "passive", {
        get: function () {
          Ks = !0;
        },
      }),
        window.addEventListener("test", hn, hn),
        window.removeEventListener("test", hn, hn));
    } catch {
      Ks = !1;
    }
  var gl = null,
    Js = null,
    hi = null;
  function Vo() {
    if (hi) return hi;
    var t,
      e = Js,
      l = e.length,
      a,
      n = "value" in gl ? gl.value : gl.textContent,
      i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++);
    var r = l - t;
    for (a = 1; a <= r && e[l - a] === n[i - a]; a++);
    return (hi = n.slice(t, 1 < a ? 1 - a : void 0));
  }
  function mi(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function yi() {
    return !0;
  }
  function Ko() {
    return !1;
  }
  function re(t) {
    function e(l, a, n, i, r) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = i),
        (this.target = r),
        (this.currentTarget = null));
      for (var m in t)
        t.hasOwnProperty(m) && ((l = t[m]), (this[m] = l ? l(i) : i[m]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? yi
          : Ko),
        (this.isPropagationStopped = Ko),
        this
      );
    }
    return (
      _(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = yi));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = yi));
        },
        persist: function () {},
        isPersistent: yi,
      }),
      e
    );
  }
  var Jl = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    vi = re(Jl),
    mn = _({}, Jl, { view: 0, detail: 0 }),
    Zh = re(mn),
    $s,
    Ws,
    yn,
    bi = _({}, mn, {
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
      getModifierState: Is,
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
                ? (($s = t.screenX - yn.screenX), (Ws = t.screenY - yn.screenY))
                : (Ws = $s = 0),
              (yn = t)),
            $s);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Ws;
      },
    }),
    Jo = re(bi),
    Vh = _({}, bi, { dataTransfer: 0 }),
    Kh = re(Vh),
    Jh = _({}, mn, { relatedTarget: 0 }),
    Fs = re(Jh),
    $h = _({}, Jl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Wh = re($h),
    Fh = _({}, Jl, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Ih = re(Fh),
    Ph = _({}, Jl, { data: 0 }),
    $o = re(Ph),
    tm = {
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
    em = {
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
    lm = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function am(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = lm[t])
        ? !!e[t]
        : !1;
  }
  function Is() {
    return am;
  }
  var nm = _({}, mn, {
      key: function (t) {
        if (t.key) {
          var e = tm[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = mi(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? em[t.keyCode] || "Unidentified"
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
      getModifierState: Is,
      charCode: function (t) {
        return t.type === "keypress" ? mi(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? mi(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    im = re(nm),
    sm = _({}, bi, {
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
    Wo = re(sm),
    um = _({}, mn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Is,
    }),
    cm = re(um),
    om = _({}, Jl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    fm = re(om),
    rm = _({}, bi, {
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
    dm = re(rm),
    hm = _({}, Jl, { newState: 0, oldState: 0 }),
    mm = re(hm),
    ym = [9, 13, 27, 32],
    Ps = Pe && "CompositionEvent" in window,
    vn = null;
  Pe && "documentMode" in document && (vn = document.documentMode);
  var vm = Pe && "TextEvent" in window && !vn,
    Fo = Pe && (!Ps || (vn && 8 < vn && 11 >= vn)),
    Io = " ",
    Po = !1;
  function tf(t, e) {
    switch (t) {
      case "keyup":
        return ym.indexOf(e.keyCode) !== -1;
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
  function ef(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var za = !1;
  function bm(t, e) {
    switch (t) {
      case "compositionend":
        return ef(e);
      case "keypress":
        return e.which !== 32 ? null : ((Po = !0), Io);
      case "textInput":
        return ((t = e.data), t === Io && Po ? null : t);
      default:
        return null;
    }
  }
  function pm(t, e) {
    if (za)
      return t === "compositionend" || (!Ps && tf(t, e))
        ? ((t = Vo()), (hi = Js = gl = null), (za = !1), t)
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
        return Fo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var xm = {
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
  function lf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!xm[t.type] : e === "textarea";
  }
  function af(t, e, l, a) {
    (Ma ? (Ta ? Ta.push(a) : (Ta = [a])) : (Ma = a),
      (e = ss(e, "onChange")),
      0 < e.length &&
        ((l = new vi("onChange", "change", null, l, a)),
        t.push({ event: l, listeners: e })));
  }
  var bn = null,
    pn = null;
  function gm(t) {
    Gd(t, 0);
  }
  function pi(t) {
    var e = rn(t);
    if (Bo(e)) return t;
  }
  function nf(t, e) {
    if (t === "change") return e;
  }
  var sf = !1;
  if (Pe) {
    var tu;
    if (Pe) {
      var eu = "oninput" in document;
      if (!eu) {
        var uf = document.createElement("div");
        (uf.setAttribute("oninput", "return;"),
          (eu = typeof uf.oninput == "function"));
      }
      tu = eu;
    } else tu = !1;
    sf = tu && (!document.documentMode || 9 < document.documentMode);
  }
  function cf() {
    bn && (bn.detachEvent("onpropertychange", of), (pn = bn = null));
  }
  function of(t) {
    if (t.propertyName === "value" && pi(pn)) {
      var e = [];
      (af(e, pn, t, Zs(t)), Zo(gm, e));
    }
  }
  function Sm(t, e, l) {
    t === "focusin"
      ? (cf(), (bn = e), (pn = l), bn.attachEvent("onpropertychange", of))
      : t === "focusout" && cf();
  }
  function Mm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return pi(pn);
  }
  function Tm(t, e) {
    if (t === "click") return pi(e);
  }
  function zm(t, e) {
    if (t === "input" || t === "change") return pi(e);
  }
  function Am(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Te = typeof Object.is == "function" ? Object.is : Am;
  function xn(t, e) {
    if (Te(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Os.call(e, n) || !Te(t[n], e[n])) return !1;
    }
    return !0;
  }
  function ff(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function rf(t, e) {
    var l = ff(t);
    t = 0;
    for (var a; l;) {
      if (l.nodeType === 3) {
        if (((a = t + l.textContent.length), t <= e && a >= e))
          return { node: l, offset: e - t };
        t = a;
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
      l = ff(l);
    }
  }
  function df(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? df(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function hf(t) {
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
  function lu(t) {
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
  var Em = Pe && "documentMode" in document && 11 >= document.documentMode,
    Aa = null,
    au = null,
    gn = null,
    nu = !1;
  function mf(t, e, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    nu ||
      Aa == null ||
      Aa !== ri(a) ||
      ((a = Aa),
      "selectionStart" in a && lu(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (gn && xn(gn, a)) ||
        ((gn = a),
        (a = ss(au, "onSelect")),
        0 < a.length &&
          ((e = new vi("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: a }),
          (e.target = Aa))));
  }
  function $l(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var Ea = {
      animationend: $l("Animation", "AnimationEnd"),
      animationiteration: $l("Animation", "AnimationIteration"),
      animationstart: $l("Animation", "AnimationStart"),
      transitionrun: $l("Transition", "TransitionRun"),
      transitionstart: $l("Transition", "TransitionStart"),
      transitioncancel: $l("Transition", "TransitionCancel"),
      transitionend: $l("Transition", "TransitionEnd"),
    },
    iu = {},
    yf = {};
  Pe &&
    ((yf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Ea.animationend.animation,
      delete Ea.animationiteration.animation,
      delete Ea.animationstart.animation),
    "TransitionEvent" in window || delete Ea.transitionend.transition);
  function Wl(t) {
    if (iu[t]) return iu[t];
    if (!Ea[t]) return t;
    var e = Ea[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in yf) return (iu[t] = e[l]);
    return t;
  }
  var vf = Wl("animationend"),
    bf = Wl("animationiteration"),
    pf = Wl("animationstart"),
    _m = Wl("transitionrun"),
    Nm = Wl("transitionstart"),
    jm = Wl("transitioncancel"),
    xf = Wl("transitionend"),
    gf = new Map(),
    su =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  su.push("scrollEnd");
  function Le(t, e) {
    (gf.set(t, e), Kl(e, [t]));
  }
  var xi =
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
    De = [],
    _a = 0,
    uu = 0;
  function gi() {
    for (var t = _a, e = (uu = _a = 0); e < t;) {
      var l = De[e];
      De[e++] = null;
      var a = De[e];
      De[e++] = null;
      var n = De[e];
      De[e++] = null;
      var i = De[e];
      if (((De[e++] = null), a !== null && n !== null)) {
        var r = a.pending;
        (r === null ? (n.next = n) : ((n.next = r.next), (r.next = n)),
          (a.pending = n));
      }
      i !== 0 && Sf(l, n, i);
    }
  }
  function Si(t, e, l, a) {
    ((De[_a++] = t),
      (De[_a++] = e),
      (De[_a++] = l),
      (De[_a++] = a),
      (uu |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a));
  }
  function cu(t, e, l, a) {
    return (Si(t, e, l, a), Mi(t));
  }
  function Fl(t, e) {
    return (Si(t, null, null, e), Mi(t));
  }
  function Sf(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null;)
      ((i.childLanes |= l),
        (a = i.alternate),
        a !== null && (a.childLanes |= l),
        i.tag === 22 &&
          ((t = i.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = i),
        (i = i.return));
    return t.tag === 3
      ? ((i = t.stateNode),
        n &&
          e !== null &&
          ((n = 31 - Me(l)),
          (t = i.hiddenUpdates),
          (a = t[n]),
          a === null ? (t[n] = [e]) : a.push(e),
          (e.lane = l | 536870912)),
        i)
      : null;
  }
  function Mi(t) {
    if (50 < Ln) throw ((Ln = 0), (bc = null), Error(u(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var Na = {};
  function wm(t, e, l, a) {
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
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ze(t, e, l, a) {
    return new wm(t, e, l, a);
  }
  function ou(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function tl(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = ze(t.tag, e, t.key, t.mode)),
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
  function Mf(t, e) {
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
  function Ti(t, e, l, a, n, i) {
    var r = 0;
    if (((a = t), typeof t == "function")) ou(t) && (r = 1);
    else if (typeof t == "string")
      r = H1(t, l, B.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case lt:
          return (
            (t = ze(31, l, e, n)),
            (t.elementType = lt),
            (t.lanes = i),
            t
          );
        case ht:
          return Il(l.children, n, i, e);
        case At:
          ((r = 8), (n |= 24));
          break;
        case F:
          return (
            (t = ze(12, l, e, n | 2)),
            (t.elementType = F),
            (t.lanes = i),
            t
          );
        case dt:
          return (
            (t = ze(13, l, e, n)),
            (t.elementType = dt),
            (t.lanes = i),
            t
          );
        case Ot:
          return (
            (t = ze(19, l, e, n)),
            (t.elementType = Ot),
            (t.lanes = i),
            t
          );
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case rt:
                r = 10;
                break t;
              case kt:
                r = 9;
                break t;
              case mt:
                r = 11;
                break t;
              case tt:
                r = 14;
                break t;
              case Q:
                ((r = 16), (a = null));
                break t;
            }
          ((r = 29),
            (l = Error(u(130, t === null ? "null" : typeof t, ""))),
            (a = null));
      }
    return (
      (e = ze(r, l, e, n)),
      (e.elementType = t),
      (e.type = a),
      (e.lanes = i),
      e
    );
  }
  function Il(t, e, l, a) {
    return ((t = ze(7, t, a, e)), (t.lanes = l), t);
  }
  function fu(t, e, l) {
    return ((t = ze(6, t, null, e)), (t.lanes = l), t);
  }
  function Tf(t) {
    var e = ze(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function ru(t, e, l) {
    return (
      (e = ze(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var zf = new WeakMap();
  function Re(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = zf.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: Mo(e) }), zf.set(t, e), e);
    }
    return { value: t, source: e, stack: Mo(e) };
  }
  var ja = [],
    wa = 0,
    zi = null,
    Sn = 0,
    He = [],
    Ue = 0,
    Sl = null,
    Ke = 1,
    Je = "";
  function el(t, e) {
    ((ja[wa++] = Sn), (ja[wa++] = zi), (zi = t), (Sn = e));
  }
  function Af(t, e, l) {
    ((He[Ue++] = Ke), (He[Ue++] = Je), (He[Ue++] = Sl), (Sl = t));
    var a = Ke;
    t = Je;
    var n = 32 - Me(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var i = 32 - Me(e) + n;
    if (30 < i) {
      var r = n - (n % 5);
      ((i = (a & ((1 << r) - 1)).toString(32)),
        (a >>= r),
        (n -= r),
        (Ke = (1 << (32 - Me(e) + n)) | (l << n) | a),
        (Je = i + t));
    } else ((Ke = (1 << i) | (l << n) | a), (Je = t));
  }
  function du(t) {
    t.return !== null && (el(t, 1), Af(t, 1, 0));
  }
  function hu(t) {
    for (; t === zi;)
      ((zi = ja[--wa]), (ja[wa] = null), (Sn = ja[--wa]), (ja[wa] = null));
    for (; t === Sl;)
      ((Sl = He[--Ue]),
        (He[Ue] = null),
        (Je = He[--Ue]),
        (He[Ue] = null),
        (Ke = He[--Ue]),
        (He[Ue] = null));
  }
  function Ef(t, e) {
    ((He[Ue++] = Ke),
      (He[Ue++] = Je),
      (He[Ue++] = Sl),
      (Ke = e.id),
      (Je = e.overflow),
      (Sl = t));
  }
  var le = null,
    Dt = null,
    ft = !1,
    Ml = null,
    ke = !1,
    mu = Error(u(519));
  function Tl(t) {
    var e = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Mn(Re(e, t)), mu);
  }
  function _f(t) {
    var e = t.stateNode,
      l = t.type,
      a = t.memoizedProps;
    switch (((e[ee] = t), (e[fe] = a), l)) {
      case "dialog":
        (ut("cancel", e), ut("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Qn.length; l++) ut(Qn[l], e);
        break;
      case "source":
        ut("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (ut("error", e), ut("load", e));
        break;
      case "details":
        ut("toggle", e);
        break;
      case "input":
        (ut("invalid", e),
          qo(
            e,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        ut("invalid", e);
        break;
      case "textarea":
        (ut("invalid", e), Yo(e, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      Qd(e.textContent, l)
        ? (a.popover != null && (ut("beforetoggle", e), ut("toggle", e)),
          a.onScroll != null && ut("scroll", e),
          a.onScrollEnd != null && ut("scrollend", e),
          a.onClick != null && (e.onclick = Ie),
          (e = !0))
        : (e = !1),
      e || Tl(t, !0));
  }
  function Nf(t) {
    for (le = t.return; le;)
      switch (le.tag) {
        case 5:
        case 31:
        case 13:
          ke = !1;
          return;
        case 27:
        case 3:
          ke = !0;
          return;
        default:
          le = le.return;
      }
  }
  function Ca(t) {
    if (t !== le) return !1;
    if (!ft) return (Nf(t), (ft = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || Oc(t.type, t.memoizedProps))),
        (l = !l)),
      l && Dt && Tl(t),
      Nf(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(u(317));
      Dt = Pd(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(u(317));
      Dt = Pd(t);
    } else
      e === 27
        ? ((e = Dt), kl(t.type) ? ((t = kc), (kc = null), (Dt = t)) : (Dt = e))
        : (Dt = le ? qe(t.stateNode.nextSibling) : null);
    return !0;
  }
  function Pl() {
    ((Dt = le = null), (ft = !1));
  }
  function yu() {
    var t = Ml;
    return (
      t !== null &&
        (ye === null ? (ye = t) : ye.push.apply(ye, t), (Ml = null)),
      t
    );
  }
  function Mn(t) {
    Ml === null ? (Ml = [t]) : Ml.push(t);
  }
  var vu = M(null),
    ta = null,
    ll = null;
  function zl(t, e, l) {
    (H(vu, e._currentValue), (e._currentValue = l));
  }
  function al(t) {
    ((t._currentValue = vu.current), O(vu));
  }
  function bu(t, e, l) {
    for (; t !== null;) {
      var a = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), a !== null && (a.childLanes |= e))
          : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function pu(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null;) {
      var i = n.dependencies;
      if (i !== null) {
        var r = n.child;
        i = i.firstContext;
        t: for (; i !== null;) {
          var m = i;
          i = n;
          for (var x = 0; x < e.length; x++)
            if (m.context === e[x]) {
              ((i.lanes |= l),
                (m = i.alternate),
                m !== null && (m.lanes |= l),
                bu(i.return, l, t),
                a || (r = null));
              break t;
            }
          i = m.next;
        }
      } else if (n.tag === 18) {
        if (((r = n.return), r === null)) throw Error(u(341));
        ((r.lanes |= l),
          (i = r.alternate),
          i !== null && (i.lanes |= l),
          bu(r, l, t),
          (r = null));
      } else r = n.child;
      if (r !== null) r.return = n;
      else
        for (r = n; r !== null;) {
          if (r === t) {
            r = null;
            break;
          }
          if (((n = r.sibling), n !== null)) {
            ((n.return = r.return), (r = n));
            break;
          }
          r = r.return;
        }
      n = r;
    }
  }
  function Oa(t, e, l, a) {
    t = null;
    for (var n = e, i = !1; n !== null;) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var r = n.alternate;
        if (r === null) throw Error(u(387));
        if (((r = r.memoizedProps), r !== null)) {
          var m = n.type;
          Te(n.pendingProps.value, r.value) ||
            (t !== null ? t.push(m) : (t = [m]));
        }
      } else if (n === $.current) {
        if (((r = n.alternate), r === null)) throw Error(u(387));
        r.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push($n) : (t = [$n]));
      }
      n = n.return;
    }
    (t !== null && pu(e, t, l, a), (e.flags |= 262144));
  }
  function Ai(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Te(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function ea(t) {
    ((ta = t),
      (ll = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function ae(t) {
    return jf(ta, t);
  }
  function Ei(t, e) {
    return (ta === null && ea(t), jf(t, e));
  }
  function jf(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), ll === null)) {
      if (t === null) throw Error(u(308));
      ((ll = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else ll = ll.next = e;
    return l;
  }
  var Cm =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                }));
            };
          },
    Om = c.unstable_scheduleCallback,
    Dm = c.unstable_NormalPriority,
    Xt = {
      $$typeof: rt,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function xu() {
    return { controller: new Cm(), data: new Map(), refCount: 0 };
  }
  function Tn(t) {
    (t.refCount--,
      t.refCount === 0 &&
        Om(Dm, function () {
          t.controller.abort();
        }));
  }
  var zn = null,
    gu = 0,
    Da = 0,
    Ra = null;
  function Rm(t, e) {
    if (zn === null) {
      var l = (zn = []);
      ((gu = 0),
        (Da = Tc()),
        (Ra = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (gu++, e.then(wf, wf), e);
  }
  function wf() {
    if (--gu === 0 && zn !== null) {
      Ra !== null && (Ra.status = "fulfilled");
      var t = zn;
      ((zn = null), (Da = 0), (Ra = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Hm(t, e) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      t.then(
        function () {
          ((a.status = "fulfilled"), (a.value = e));
          for (var n = 0; n < l.length; n++) (0, l[n])(e);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var Cf = j.S;
  j.S = function (t, e) {
    ((md = ge()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        Rm(t, e),
      Cf !== null && Cf(t, e));
  };
  var la = M(null);
  function Su() {
    var t = la.current;
    return t !== null ? t : wt.pooledCache;
  }
  function _i(t, e) {
    e === null ? H(la, la.current) : H(la, e.pool);
  }
  function Of() {
    var t = Su();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var Ha = Error(u(460)),
    Mu = Error(u(474)),
    Ni = Error(u(542)),
    ji = { then: function () {} };
  function Df(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function Rf(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(Ie, Ie), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), Uf(t), t);
      default:
        if (typeof e.status == "string") e.then(Ie, Ie);
        else {
          if (((t = wt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(u(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), Uf(t), t);
        }
        throw ((na = e), Ha);
    }
  }
  function aa(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((na = l), Ha)
        : l;
    }
  }
  var na = null;
  function Hf() {
    if (na === null) throw Error(u(459));
    var t = na;
    return ((na = null), t);
  }
  function Uf(t) {
    if (t === Ha || t === Ni) throw Error(u(483));
  }
  var Ua = null,
    An = 0;
  function wi(t) {
    var e = An;
    return ((An += 1), Ua === null && (Ua = []), Rf(Ua, t, e));
  }
  function En(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function Ci(t, e) {
    throw e.$$typeof === U
      ? Error(u(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          u(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function kf(t) {
    function e(T, S) {
      if (t) {
        var z = T.deletions;
        z === null ? ((T.deletions = [S]), (T.flags |= 16)) : z.push(S);
      }
    }
    function l(T, S) {
      if (!t) return null;
      for (; S !== null;) (e(T, S), (S = S.sibling));
      return null;
    }
    function a(T) {
      for (var S = new Map(); T !== null;)
        (T.key !== null ? S.set(T.key, T) : S.set(T.index, T), (T = T.sibling));
      return S;
    }
    function n(T, S) {
      return ((T = tl(T, S)), (T.index = 0), (T.sibling = null), T);
    }
    function i(T, S, z) {
      return (
        (T.index = z),
        t
          ? ((z = T.alternate),
            z !== null
              ? ((z = z.index), z < S ? ((T.flags |= 67108866), S) : z)
              : ((T.flags |= 67108866), S))
          : ((T.flags |= 1048576), S)
      );
    }
    function r(T) {
      return (t && T.alternate === null && (T.flags |= 67108866), T);
    }
    function m(T, S, z, C) {
      return S === null || S.tag !== 6
        ? ((S = fu(z, T.mode, C)), (S.return = T), S)
        : ((S = n(S, z)), (S.return = T), S);
    }
    function x(T, S, z, C) {
      var Z = z.type;
      return Z === ht
        ? w(T, S, z.props.children, C, z.key)
        : S !== null &&
            (S.elementType === Z ||
              (typeof Z == "object" &&
                Z !== null &&
                Z.$$typeof === Q &&
                aa(Z) === S.type))
          ? ((S = n(S, z.props)), En(S, z), (S.return = T), S)
          : ((S = Ti(z.type, z.key, z.props, null, T.mode, C)),
            En(S, z),
            (S.return = T),
            S);
    }
    function A(T, S, z, C) {
      return S === null ||
        S.tag !== 4 ||
        S.stateNode.containerInfo !== z.containerInfo ||
        S.stateNode.implementation !== z.implementation
        ? ((S = ru(z, T.mode, C)), (S.return = T), S)
        : ((S = n(S, z.children || [])), (S.return = T), S);
    }
    function w(T, S, z, C, Z) {
      return S === null || S.tag !== 7
        ? ((S = Il(z, T.mode, C, Z)), (S.return = T), S)
        : ((S = n(S, z)), (S.return = T), S);
    }
    function D(T, S, z) {
      if (
        (typeof S == "string" && S !== "") ||
        typeof S == "number" ||
        typeof S == "bigint"
      )
        return ((S = fu("" + S, T.mode, z)), (S.return = T), S);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case q:
            return (
              (z = Ti(S.type, S.key, S.props, null, T.mode, z)),
              En(z, S),
              (z.return = T),
              z
            );
          case V:
            return ((S = ru(S, T.mode, z)), (S.return = T), S);
          case Q:
            return ((S = aa(S)), D(T, S, z));
        }
        if (Lt(S) || St(S))
          return ((S = Il(S, T.mode, z, null)), (S.return = T), S);
        if (typeof S.then == "function") return D(T, wi(S), z);
        if (S.$$typeof === rt) return D(T, Ei(T, S), z);
        Ci(T, S);
      }
      return null;
    }
    function E(T, S, z, C) {
      var Z = S !== null ? S.key : null;
      if (
        (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
      )
        return Z !== null ? null : m(T, S, "" + z, C);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case q:
            return z.key === Z ? x(T, S, z, C) : null;
          case V:
            return z.key === Z ? A(T, S, z, C) : null;
          case Q:
            return ((z = aa(z)), E(T, S, z, C));
        }
        if (Lt(z) || St(z)) return Z !== null ? null : w(T, S, z, C, null);
        if (typeof z.then == "function") return E(T, S, wi(z), C);
        if (z.$$typeof === rt) return E(T, S, Ei(T, z), C);
        Ci(T, z);
      }
      return null;
    }
    function N(T, S, z, C, Z) {
      if (
        (typeof C == "string" && C !== "") ||
        typeof C == "number" ||
        typeof C == "bigint"
      )
        return ((T = T.get(z) || null), m(S, T, "" + C, Z));
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case q:
            return (
              (T = T.get(C.key === null ? z : C.key) || null),
              x(S, T, C, Z)
            );
          case V:
            return (
              (T = T.get(C.key === null ? z : C.key) || null),
              A(S, T, C, Z)
            );
          case Q:
            return ((C = aa(C)), N(T, S, z, C, Z));
        }
        if (Lt(C) || St(C))
          return ((T = T.get(z) || null), w(S, T, C, Z, null));
        if (typeof C.then == "function") return N(T, S, z, wi(C), Z);
        if (C.$$typeof === rt) return N(T, S, z, Ei(S, C), Z);
        Ci(S, C);
      }
      return null;
    }
    function G(T, S, z, C) {
      for (
        var Z = null, yt = null, X = S, at = (S = 0), ot = null;
        X !== null && at < z.length;
        at++
      ) {
        X.index > at ? ((ot = X), (X = null)) : (ot = X.sibling);
        var vt = E(T, X, z[at], C);
        if (vt === null) {
          X === null && (X = ot);
          break;
        }
        (t && X && vt.alternate === null && e(T, X),
          (S = i(vt, S, at)),
          yt === null ? (Z = vt) : (yt.sibling = vt),
          (yt = vt),
          (X = ot));
      }
      if (at === z.length) return (l(T, X), ft && el(T, at), Z);
      if (X === null) {
        for (; at < z.length; at++)
          ((X = D(T, z[at], C)),
            X !== null &&
              ((S = i(X, S, at)),
              yt === null ? (Z = X) : (yt.sibling = X),
              (yt = X)));
        return (ft && el(T, at), Z);
      }
      for (X = a(X); at < z.length; at++)
        ((ot = N(X, T, at, z[at], C)),
          ot !== null &&
            (t &&
              ot.alternate !== null &&
              X.delete(ot.key === null ? at : ot.key),
            (S = i(ot, S, at)),
            yt === null ? (Z = ot) : (yt.sibling = ot),
            (yt = ot)));
      return (
        t &&
          X.forEach(function (Ll) {
            return e(T, Ll);
          }),
        ft && el(T, at),
        Z
      );
    }
    function K(T, S, z, C) {
      if (z == null) throw Error(u(151));
      for (
        var Z = null, yt = null, X = S, at = (S = 0), ot = null, vt = z.next();
        X !== null && !vt.done;
        at++, vt = z.next()
      ) {
        X.index > at ? ((ot = X), (X = null)) : (ot = X.sibling);
        var Ll = E(T, X, vt.value, C);
        if (Ll === null) {
          X === null && (X = ot);
          break;
        }
        (t && X && Ll.alternate === null && e(T, X),
          (S = i(Ll, S, at)),
          yt === null ? (Z = Ll) : (yt.sibling = Ll),
          (yt = Ll),
          (X = ot));
      }
      if (vt.done) return (l(T, X), ft && el(T, at), Z);
      if (X === null) {
        for (; !vt.done; at++, vt = z.next())
          ((vt = D(T, vt.value, C)),
            vt !== null &&
              ((S = i(vt, S, at)),
              yt === null ? (Z = vt) : (yt.sibling = vt),
              (yt = vt)));
        return (ft && el(T, at), Z);
      }
      for (X = a(X); !vt.done; at++, vt = z.next())
        ((vt = N(X, T, at, vt.value, C)),
          vt !== null &&
            (t &&
              vt.alternate !== null &&
              X.delete(vt.key === null ? at : vt.key),
            (S = i(vt, S, at)),
            yt === null ? (Z = vt) : (yt.sibling = vt),
            (yt = vt)));
      return (
        t &&
          X.forEach(function (V1) {
            return e(T, V1);
          }),
        ft && el(T, at),
        Z
      );
    }
    function Nt(T, S, z, C) {
      if (
        (typeof z == "object" &&
          z !== null &&
          z.type === ht &&
          z.key === null &&
          (z = z.props.children),
        typeof z == "object" && z !== null)
      ) {
        switch (z.$$typeof) {
          case q:
            t: {
              for (var Z = z.key; S !== null;) {
                if (S.key === Z) {
                  if (((Z = z.type), Z === ht)) {
                    if (S.tag === 7) {
                      (l(T, S.sibling),
                        (C = n(S, z.props.children)),
                        (C.return = T),
                        (T = C));
                      break t;
                    }
                  } else if (
                    S.elementType === Z ||
                    (typeof Z == "object" &&
                      Z !== null &&
                      Z.$$typeof === Q &&
                      aa(Z) === S.type)
                  ) {
                    (l(T, S.sibling),
                      (C = n(S, z.props)),
                      En(C, z),
                      (C.return = T),
                      (T = C));
                    break t;
                  }
                  l(T, S);
                  break;
                } else e(T, S);
                S = S.sibling;
              }
              z.type === ht
                ? ((C = Il(z.props.children, T.mode, C, z.key)),
                  (C.return = T),
                  (T = C))
                : ((C = Ti(z.type, z.key, z.props, null, T.mode, C)),
                  En(C, z),
                  (C.return = T),
                  (T = C));
            }
            return r(T);
          case V:
            t: {
              for (Z = z.key; S !== null;) {
                if (S.key === Z)
                  if (
                    S.tag === 4 &&
                    S.stateNode.containerInfo === z.containerInfo &&
                    S.stateNode.implementation === z.implementation
                  ) {
                    (l(T, S.sibling),
                      (C = n(S, z.children || [])),
                      (C.return = T),
                      (T = C));
                    break t;
                  } else {
                    l(T, S);
                    break;
                  }
                else e(T, S);
                S = S.sibling;
              }
              ((C = ru(z, T.mode, C)), (C.return = T), (T = C));
            }
            return r(T);
          case Q:
            return ((z = aa(z)), Nt(T, S, z, C));
        }
        if (Lt(z)) return G(T, S, z, C);
        if (St(z)) {
          if (((Z = St(z)), typeof Z != "function")) throw Error(u(150));
          return ((z = Z.call(z)), K(T, S, z, C));
        }
        if (typeof z.then == "function") return Nt(T, S, wi(z), C);
        if (z.$$typeof === rt) return Nt(T, S, Ei(T, z), C);
        Ci(T, z);
      }
      return (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
        ? ((z = "" + z),
          S !== null && S.tag === 6
            ? (l(T, S.sibling), (C = n(S, z)), (C.return = T), (T = C))
            : (l(T, S), (C = fu(z, T.mode, C)), (C.return = T), (T = C)),
          r(T))
        : l(T, S);
    }
    return function (T, S, z, C) {
      try {
        An = 0;
        var Z = Nt(T, S, z, C);
        return ((Ua = null), Z);
      } catch (X) {
        if (X === Ha || X === Ni) throw X;
        var yt = ze(29, X, null, T.mode);
        return ((yt.lanes = C), (yt.return = T), yt);
      }
    };
  }
  var ia = kf(!0),
    Bf = kf(!1),
    Al = !1;
  function Tu(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function zu(t, e) {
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
  function El(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function _l(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (pt & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (a.pending = e),
        (e = Mi(t)),
        Sf(t, null, l),
        e
      );
    }
    return (Si(t, a, e, l), Mi(t));
  }
  function _n(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), No(t, l));
    }
  }
  function Au(t, e) {
    var l = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        i = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var r = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (i === null ? (n = i = r) : (i = i.next = r), (l = l.next));
        } while (l !== null);
        i === null ? (n = i = e) : (i = i.next = e);
      } else n = i = e;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e));
  }
  var Eu = !1;
  function Nn() {
    if (Eu) {
      var t = Ra;
      if (t !== null) throw t;
    }
  }
  function jn(t, e, l, a) {
    Eu = !1;
    var n = t.updateQueue;
    Al = !1;
    var i = n.firstBaseUpdate,
      r = n.lastBaseUpdate,
      m = n.shared.pending;
    if (m !== null) {
      n.shared.pending = null;
      var x = m,
        A = x.next;
      ((x.next = null), r === null ? (i = A) : (r.next = A), (r = x));
      var w = t.alternate;
      w !== null &&
        ((w = w.updateQueue),
        (m = w.lastBaseUpdate),
        m !== r &&
          (m === null ? (w.firstBaseUpdate = A) : (m.next = A),
          (w.lastBaseUpdate = x)));
    }
    if (i !== null) {
      var D = n.baseState;
      ((r = 0), (w = A = x = null), (m = i));
      do {
        var E = m.lane & -536870913,
          N = E !== m.lane;
        if (N ? (ct & E) === E : (a & E) === E) {
          (E !== 0 && E === Da && (Eu = !0),
            w !== null &&
              (w = w.next =
                {
                  lane: 0,
                  tag: m.tag,
                  payload: m.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var G = t,
              K = m;
            E = e;
            var Nt = l;
            switch (K.tag) {
              case 1:
                if (((G = K.payload), typeof G == "function")) {
                  D = G.call(Nt, D, E);
                  break t;
                }
                D = G;
                break t;
              case 3:
                G.flags = (G.flags & -65537) | 128;
              case 0:
                if (
                  ((G = K.payload),
                  (E = typeof G == "function" ? G.call(Nt, D, E) : G),
                  E == null)
                )
                  break t;
                D = _({}, D, E);
                break t;
              case 2:
                Al = !0;
            }
          }
          ((E = m.callback),
            E !== null &&
              ((t.flags |= 64),
              N && (t.flags |= 8192),
              (N = n.callbacks),
              N === null ? (n.callbacks = [E]) : N.push(E)));
        } else
          ((N = {
            lane: E,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null,
          }),
            w === null ? ((A = w = N), (x = D)) : (w = w.next = N),
            (r |= E));
        if (((m = m.next), m === null)) {
          if (((m = n.shared.pending), m === null)) break;
          ((N = m),
            (m = N.next),
            (N.next = null),
            (n.lastBaseUpdate = N),
            (n.shared.pending = null));
        }
      } while (!0);
      (w === null && (x = D),
        (n.baseState = x),
        (n.firstBaseUpdate = A),
        (n.lastBaseUpdate = w),
        i === null && (n.shared.lanes = 0),
        (Ol |= r),
        (t.lanes = r),
        (t.memoizedState = D));
    }
  }
  function qf(t, e) {
    if (typeof t != "function") throw Error(u(191, t));
    t.call(e);
  }
  function Gf(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) qf(l[t], e);
  }
  var ka = M(null),
    Oi = M(0);
  function Yf(t, e) {
    ((t = dl), H(Oi, t), H(ka, e), (dl = t | e.baseLanes));
  }
  function _u() {
    (H(Oi, dl), H(ka, ka.current));
  }
  function Nu() {
    ((dl = Oi.current), O(ka), O(Oi));
  }
  var Ae = M(null),
    Be = null;
  function Nl(t) {
    var e = t.alternate;
    (H(Gt, Gt.current & 1),
      H(Ae, t),
      Be === null &&
        (e === null || ka.current !== null || e.memoizedState !== null) &&
        (Be = t));
  }
  function ju(t) {
    (H(Gt, Gt.current), H(Ae, t), Be === null && (Be = t));
  }
  function Lf(t) {
    t.tag === 22
      ? (H(Gt, Gt.current), H(Ae, t), Be === null && (Be = t))
      : jl();
  }
  function jl() {
    (H(Gt, Gt.current), H(Ae, Ae.current));
  }
  function Ee(t) {
    (O(Ae), Be === t && (Be = null), O(Gt));
  }
  var Gt = M(0);
  function Di(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Hc(l) || Uc(l)))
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
  var nl = 0,
    et = null,
    Et = null,
    Qt = null,
    Ri = !1,
    Ba = !1,
    sa = !1,
    Hi = 0,
    wn = 0,
    qa = null,
    Um = 0;
  function Bt() {
    throw Error(u(321));
  }
  function wu(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Te(t[l], e[l])) return !1;
    return !0;
  }
  function Cu(t, e, l, a, n, i) {
    return (
      (nl = i),
      (et = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (j.H = t === null || t.memoizedState === null ? Ar : Vu),
      (sa = !1),
      (i = l(a, n)),
      (sa = !1),
      Ba && (i = Qf(e, l, a, n)),
      Xf(t),
      i
    );
  }
  function Xf(t) {
    j.H = Dn;
    var e = Et !== null && Et.next !== null;
    if (((nl = 0), (Qt = Et = et = null), (Ri = !1), (wn = 0), (qa = null), e))
      throw Error(u(300));
    t === null ||
      Zt ||
      ((t = t.dependencies), t !== null && Ai(t) && (Zt = !0));
  }
  function Qf(t, e, l, a) {
    et = t;
    var n = 0;
    do {
      if ((Ba && (qa = null), (wn = 0), (Ba = !1), 25 <= n))
        throw Error(u(301));
      if (((n += 1), (Qt = Et = null), t.updateQueue != null)) {
        var i = t.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((j.H = Er), (i = e(l, a)));
    } while (Ba);
    return i;
  }
  function km() {
    var t = j.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Cn(e) : e),
      (t = t.useState()[0]),
      (Et !== null ? Et.memoizedState : null) !== t && (et.flags |= 1024),
      e
    );
  }
  function Ou() {
    var t = Hi !== 0;
    return ((Hi = 0), t);
  }
  function Du(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function Ru(t) {
    if (Ri) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      Ri = !1;
    }
    ((nl = 0), (Qt = Et = et = null), (Ba = !1), (wn = Hi = 0), (qa = null));
  }
  function ce() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Qt === null ? (et.memoizedState = Qt = t) : (Qt = Qt.next = t), Qt);
  }
  function Yt() {
    if (Et === null) {
      var t = et.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Et.next;
    var e = Qt === null ? et.memoizedState : Qt.next;
    if (e !== null) ((Qt = e), (Et = t));
    else {
      if (t === null)
        throw et.alternate === null ? Error(u(467)) : Error(u(310));
      ((Et = t),
        (t = {
          memoizedState: Et.memoizedState,
          baseState: Et.baseState,
          baseQueue: Et.baseQueue,
          queue: Et.queue,
          next: null,
        }),
        Qt === null ? (et.memoizedState = Qt = t) : (Qt = Qt.next = t));
    }
    return Qt;
  }
  function Ui() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Cn(t) {
    var e = wn;
    return (
      (wn += 1),
      qa === null && (qa = []),
      (t = Rf(qa, t, e)),
      (e = et),
      (Qt === null ? e.memoizedState : Qt.next) === null &&
        ((e = e.alternate),
        (j.H = e === null || e.memoizedState === null ? Ar : Vu)),
      t
    );
  }
  function ki(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Cn(t);
      if (t.$$typeof === rt) return ae(t);
    }
    throw Error(u(438, String(t)));
  }
  function Hu(t) {
    var e = null,
      l = et.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var a = et.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (e = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = Ui()), (et.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++) l[a] = ue;
    return (e.index++, l);
  }
  function il(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Bi(t) {
    var e = Yt();
    return Uu(e, Et, t);
  }
  function Uu(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue,
      i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var r = n.next;
        ((n.next = i.next), (i.next = r));
      }
      ((e.baseQueue = n = i), (a.pending = null));
    }
    if (((i = t.baseState), n === null)) t.memoizedState = i;
    else {
      e = n.next;
      var m = (r = null),
        x = null,
        A = e,
        w = !1;
      do {
        var D = A.lane & -536870913;
        if (D !== A.lane ? (ct & D) === D : (nl & D) === D) {
          var E = A.revertLane;
          if (E === 0)
            (x !== null &&
              (x = x.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: A.action,
                  hasEagerState: A.hasEagerState,
                  eagerState: A.eagerState,
                  next: null,
                }),
              D === Da && (w = !0));
          else if ((nl & E) === E) {
            ((A = A.next), E === Da && (w = !0));
            continue;
          } else
            ((D = {
              lane: 0,
              revertLane: A.revertLane,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null,
            }),
              x === null ? ((m = x = D), (r = i)) : (x = x.next = D),
              (et.lanes |= E),
              (Ol |= E));
          ((D = A.action),
            sa && l(i, D),
            (i = A.hasEagerState ? A.eagerState : l(i, D)));
        } else
          ((E = {
            lane: D,
            revertLane: A.revertLane,
            gesture: A.gesture,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null,
          }),
            x === null ? ((m = x = E), (r = i)) : (x = x.next = E),
            (et.lanes |= D),
            (Ol |= D));
        A = A.next;
      } while (A !== null && A !== e);
      if (
        (x === null ? (r = i) : (x.next = m),
        !Te(i, t.memoizedState) && ((Zt = !0), w && ((l = Ra), l !== null)))
      )
        throw l;
      ((t.memoizedState = i),
        (t.baseState = r),
        (t.baseQueue = x),
        (a.lastRenderedState = i));
    }
    return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
  }
  function ku(t) {
    var e = Yt(),
      l = e.queue;
    if (l === null) throw Error(u(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch,
      n = l.pending,
      i = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var r = (n = n.next);
      do ((i = t(i, r.action)), (r = r.next));
      while (r !== n);
      (Te(i, e.memoizedState) || (Zt = !0),
        (e.memoizedState = i),
        e.baseQueue === null && (e.baseState = i),
        (l.lastRenderedState = i));
    }
    return [i, a];
  }
  function Zf(t, e, l) {
    var a = et,
      n = Yt(),
      i = ft;
    if (i) {
      if (l === void 0) throw Error(u(407));
      l = l();
    } else l = e();
    var r = !Te((Et || n).memoizedState, l);
    if (
      (r && ((n.memoizedState = l), (Zt = !0)),
      (n = n.queue),
      Gu(Jf.bind(null, a, n, t), [t]),
      n.getSnapshot !== e || r || (Qt !== null && Qt.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        Ga(9, { destroy: void 0 }, Kf.bind(null, a, n, l, e), null),
        wt === null)
      )
        throw Error(u(349));
      i || (nl & 127) !== 0 || Vf(a, e, l);
    }
    return l;
  }
  function Vf(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = et.updateQueue),
      e === null
        ? ((e = Ui()), (et.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function Kf(t, e, l, a) {
    ((e.value = l), (e.getSnapshot = a), $f(e) && Wf(t));
  }
  function Jf(t, e, l) {
    return l(function () {
      $f(e) && Wf(t);
    });
  }
  function $f(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Te(t, l);
    } catch {
      return !0;
    }
  }
  function Wf(t) {
    var e = Fl(t, 2);
    e !== null && ve(e, t, 2);
  }
  function Bu(t) {
    var e = ce();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), sa)) {
        pl(!0);
        try {
          l();
        } finally {
          pl(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: il,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Ff(t, e, l, a) {
    return ((t.baseState = l), Uu(t, Et, typeof a == "function" ? a : il));
  }
  function Bm(t, e, l, a, n) {
    if (Yi(t)) throw Error(u(485));
    if (((t = e.action), t !== null)) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (r) {
          i.listeners.push(r);
        },
      };
      (j.T !== null ? l(!0) : (i.isTransition = !1),
        a(i),
        (l = e.pending),
        l === null
          ? ((i.next = e.pending = i), If(e, i))
          : ((i.next = l.next), (e.pending = l.next = i)));
    }
  }
  function If(t, e) {
    var l = e.action,
      a = e.payload,
      n = t.state;
    if (e.isTransition) {
      var i = j.T,
        r = {};
      j.T = r;
      try {
        var m = l(n, a),
          x = j.S;
        (x !== null && x(r, m), Pf(t, e, m));
      } catch (A) {
        qu(t, e, A);
      } finally {
        (i !== null && r.types !== null && (i.types = r.types), (j.T = i));
      }
    } else
      try {
        ((i = l(n, a)), Pf(t, e, i));
      } catch (A) {
        qu(t, e, A);
      }
  }
  function Pf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            tr(t, e, a);
          },
          function (a) {
            return qu(t, e, a);
          },
        )
      : tr(t, e, l);
  }
  function tr(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      er(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), If(t, l))));
  }
  function qu(t, e, l) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do ((e.status = "rejected"), (e.reason = l), er(e), (e = e.next));
      while (e !== a);
    }
    t.action = null;
  }
  function er(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function lr(t, e) {
    return e;
  }
  function ar(t, e) {
    if (ft) {
      var l = wt.formState;
      if (l !== null) {
        t: {
          var a = et;
          if (ft) {
            if (Dt) {
              e: {
                for (var n = Dt, i = ke; n.nodeType !== 8;) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (((n = qe(n.nextSibling)), n === null)) {
                    n = null;
                    break e;
                  }
                }
                ((i = n.data), (n = i === "F!" || i === "F" ? n : null));
              }
              if (n) {
                ((Dt = qe(n.nextSibling)), (a = n.data === "F!"));
                break t;
              }
            }
            Tl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return (
      (l = ce()),
      (l.memoizedState = l.baseState = e),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: lr,
        lastRenderedState: e,
      }),
      (l.queue = a),
      (l = Mr.bind(null, et, a)),
      (a.dispatch = l),
      (a = Bu(!1)),
      (i = Zu.bind(null, et, !1, a.queue)),
      (a = ce()),
      (n = { state: e, dispatch: null, action: t, pending: null }),
      (a.queue = n),
      (l = Bm.bind(null, et, n, i, l)),
      (n.dispatch = l),
      (a.memoizedState = t),
      [e, l, !1]
    );
  }
  function nr(t) {
    var e = Yt();
    return ir(e, Et, t);
  }
  function ir(t, e, l) {
    if (
      ((e = Uu(t, e, lr)[0]),
      (t = Bi(il)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var a = Cn(e);
      } catch (r) {
        throw r === Ha ? Ni : r;
      }
    else a = e;
    e = Yt();
    var n = e.queue,
      i = n.dispatch;
    return (
      l !== e.memoizedState &&
        ((et.flags |= 2048),
        Ga(9, { destroy: void 0 }, qm.bind(null, n, l), null)),
      [a, i, t]
    );
  }
  function qm(t, e) {
    t.action = e;
  }
  function sr(t) {
    var e = Yt(),
      l = Et;
    if (l !== null) return ir(e, l, t);
    (Yt(), (e = e.memoizedState), (l = Yt()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = t), [e, a, !1]);
  }
  function Ga(t, e, l, a) {
    return (
      (t = { tag: t, create: l, deps: a, inst: e, next: null }),
      (e = et.updateQueue),
      e === null && ((e = Ui()), (et.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((a = l.next), (l.next = t), (t.next = a), (e.lastEffect = t)),
      t
    );
  }
  function ur() {
    return Yt().memoizedState;
  }
  function qi(t, e, l, a) {
    var n = ce();
    ((et.flags |= t),
      (n.memoizedState = Ga(
        1 | e,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function Gi(t, e, l, a) {
    var n = Yt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Et !== null && a !== null && wu(a, Et.memoizedState.deps)
      ? (n.memoizedState = Ga(e, i, l, a))
      : ((et.flags |= t), (n.memoizedState = Ga(1 | e, i, l, a)));
  }
  function cr(t, e) {
    qi(8390656, 8, t, e);
  }
  function Gu(t, e) {
    Gi(2048, 8, t, e);
  }
  function Gm(t) {
    et.flags |= 4;
    var e = et.updateQueue;
    if (e === null) ((e = Ui()), (et.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function or(t) {
    var e = Yt().memoizedState;
    return (
      Gm({ ref: e, nextImpl: t }),
      function () {
        if ((pt & 2) !== 0) throw Error(u(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function fr(t, e) {
    return Gi(4, 2, t, e);
  }
  function rr(t, e) {
    return Gi(4, 4, t, e);
  }
  function dr(t, e) {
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
  function hr(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), Gi(4, 4, dr.bind(null, e, t), l));
  }
  function Yu() {}
  function mr(t, e) {
    var l = Yt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && wu(e, a[1]) ? a[0] : ((l.memoizedState = [t, e]), t);
  }
  function yr(t, e) {
    var l = Yt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && wu(e, a[1])) return a[0];
    if (((a = t()), sa)) {
      pl(!0);
      try {
        t();
      } finally {
        pl(!1);
      }
    }
    return ((l.memoizedState = [a, e]), a);
  }
  function Lu(t, e, l) {
    return l === void 0 || ((nl & 1073741824) !== 0 && (ct & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = vd()), (et.lanes |= t), (Ol |= t), l);
  }
  function vr(t, e, l, a) {
    return Te(l, e)
      ? l
      : ka.current !== null
        ? ((t = Lu(t, l, a)), Te(t, e) || (Zt = !0), t)
        : (nl & 42) === 0 || ((nl & 1073741824) !== 0 && (ct & 261930) === 0)
          ? ((Zt = !0), (t.memoizedState = l))
          : ((t = vd()), (et.lanes |= t), (Ol |= t), e);
  }
  function br(t, e, l, a, n) {
    var i = k.p;
    k.p = i !== 0 && 8 > i ? i : 8;
    var r = j.T,
      m = {};
    ((j.T = m), Zu(t, !1, e, l));
    try {
      var x = n(),
        A = j.S;
      if (
        (A !== null && A(m, x),
        x !== null && typeof x == "object" && typeof x.then == "function")
      ) {
        var w = Hm(x, a);
        On(t, e, w, je(t));
      } else On(t, e, a, je(t));
    } catch (D) {
      On(t, e, { then: function () {}, status: "rejected", reason: D }, je());
    } finally {
      ((k.p = i),
        r !== null && m.types !== null && (r.types = m.types),
        (j.T = r));
    }
  }
  function Ym() {}
  function Xu(t, e, l, a) {
    if (t.tag !== 5) throw Error(u(476));
    var n = pr(t).queue;
    br(
      t,
      n,
      e,
      R,
      l === null
        ? Ym
        : function () {
            return (xr(t), l(a));
          },
    );
  }
  function pr(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: R,
      baseState: R,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: il,
        lastRenderedState: R,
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
          lastRenderedReducer: il,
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
  function xr(t) {
    var e = pr(t);
    (e.next === null && (e = t.alternate.memoizedState),
      On(t, e.next.queue, {}, je()));
  }
  function Qu() {
    return ae($n);
  }
  function gr() {
    return Yt().memoizedState;
  }
  function Sr() {
    return Yt().memoizedState;
  }
  function Lm(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = je();
          t = El(l);
          var a = _l(e, t, l);
          (a !== null && (ve(a, e, l), _n(a, e, l)),
            (e = { cache: xu() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function Xm(t, e, l) {
    var a = je();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Yi(t)
        ? Tr(e, l)
        : ((l = cu(t, e, l, a)), l !== null && (ve(l, t, a), zr(l, e, a))));
  }
  function Mr(t, e, l) {
    var a = je();
    On(t, e, l, a);
  }
  function On(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Yi(t)) Tr(e, n);
    else {
      var i = t.alternate;
      if (
        t.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = e.lastRenderedReducer), i !== null)
      )
        try {
          var r = e.lastRenderedState,
            m = i(r, l);
          if (((n.hasEagerState = !0), (n.eagerState = m), Te(m, r)))
            return (Si(t, e, n, 0), wt === null && gi(), !1);
        } catch {}
      if (((l = cu(t, e, n, a)), l !== null))
        return (ve(l, t, a), zr(l, e, a), !0);
    }
    return !1;
  }
  function Zu(t, e, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Tc(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Yi(t))
    ) {
      if (e) throw Error(u(479));
    } else ((e = cu(t, l, a, 2)), e !== null && ve(e, t, 2));
  }
  function Yi(t) {
    var e = t.alternate;
    return t === et || (e !== null && e === et);
  }
  function Tr(t, e) {
    Ba = Ri = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function zr(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), No(t, l));
    }
  }
  var Dn = {
    readContext: ae,
    use: ki,
    useCallback: Bt,
    useContext: Bt,
    useEffect: Bt,
    useImperativeHandle: Bt,
    useLayoutEffect: Bt,
    useInsertionEffect: Bt,
    useMemo: Bt,
    useReducer: Bt,
    useRef: Bt,
    useState: Bt,
    useDebugValue: Bt,
    useDeferredValue: Bt,
    useTransition: Bt,
    useSyncExternalStore: Bt,
    useId: Bt,
    useHostTransitionStatus: Bt,
    useFormState: Bt,
    useActionState: Bt,
    useOptimistic: Bt,
    useMemoCache: Bt,
    useCacheRefresh: Bt,
  };
  Dn.useEffectEvent = Bt;
  var Ar = {
      readContext: ae,
      use: ki,
      useCallback: function (t, e) {
        return ((ce().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: ae,
      useEffect: cr,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          qi(4194308, 4, dr.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return qi(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        qi(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = ce();
        e = e === void 0 ? null : e;
        var a = t();
        if (sa) {
          pl(!0);
          try {
            t();
          } finally {
            pl(!1);
          }
        }
        return ((l.memoizedState = [a, e]), a);
      },
      useReducer: function (t, e, l) {
        var a = ce();
        if (l !== void 0) {
          var n = l(e);
          if (sa) {
            pl(!0);
            try {
              l(e);
            } finally {
              pl(!1);
            }
          }
        } else n = e;
        return (
          (a.memoizedState = a.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (a.queue = t),
          (t = t.dispatch = Xm.bind(null, et, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = ce();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = Bu(t);
        var e = t.queue,
          l = Mr.bind(null, et, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: Yu,
      useDeferredValue: function (t, e) {
        var l = ce();
        return Lu(l, t, e);
      },
      useTransition: function () {
        var t = Bu(!1);
        return (
          (t = br.bind(null, et, t.queue, !0, !1)),
          (ce().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var a = et,
          n = ce();
        if (ft) {
          if (l === void 0) throw Error(u(407));
          l = l();
        } else {
          if (((l = e()), wt === null)) throw Error(u(349));
          (ct & 127) !== 0 || Vf(a, e, l);
        }
        n.memoizedState = l;
        var i = { value: l, getSnapshot: e };
        return (
          (n.queue = i),
          cr(Jf.bind(null, a, i, t), [t]),
          (a.flags |= 2048),
          Ga(9, { destroy: void 0 }, Kf.bind(null, a, i, l, e), null),
          l
        );
      },
      useId: function () {
        var t = ce(),
          e = wt.identifierPrefix;
        if (ft) {
          var l = Je,
            a = Ke;
          ((l = (a & ~(1 << (32 - Me(a) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = Hi++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = Um++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Qu,
      useFormState: ar,
      useActionState: ar,
      useOptimistic: function (t) {
        var e = ce();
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
          (e = Zu.bind(null, et, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Hu,
      useCacheRefresh: function () {
        return (ce().memoizedState = Lm.bind(null, et));
      },
      useEffectEvent: function (t) {
        var e = ce(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if ((pt & 2) !== 0) throw Error(u(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Vu = {
      readContext: ae,
      use: ki,
      useCallback: mr,
      useContext: ae,
      useEffect: Gu,
      useImperativeHandle: hr,
      useInsertionEffect: fr,
      useLayoutEffect: rr,
      useMemo: yr,
      useReducer: Bi,
      useRef: ur,
      useState: function () {
        return Bi(il);
      },
      useDebugValue: Yu,
      useDeferredValue: function (t, e) {
        var l = Yt();
        return vr(l, Et.memoizedState, t, e);
      },
      useTransition: function () {
        var t = Bi(il)[0],
          e = Yt().memoizedState;
        return [typeof t == "boolean" ? t : Cn(t), e];
      },
      useSyncExternalStore: Zf,
      useId: gr,
      useHostTransitionStatus: Qu,
      useFormState: nr,
      useActionState: nr,
      useOptimistic: function (t, e) {
        var l = Yt();
        return Ff(l, Et, t, e);
      },
      useMemoCache: Hu,
      useCacheRefresh: Sr,
    };
  Vu.useEffectEvent = or;
  var Er = {
    readContext: ae,
    use: ki,
    useCallback: mr,
    useContext: ae,
    useEffect: Gu,
    useImperativeHandle: hr,
    useInsertionEffect: fr,
    useLayoutEffect: rr,
    useMemo: yr,
    useReducer: ku,
    useRef: ur,
    useState: function () {
      return ku(il);
    },
    useDebugValue: Yu,
    useDeferredValue: function (t, e) {
      var l = Yt();
      return Et === null ? Lu(l, t, e) : vr(l, Et.memoizedState, t, e);
    },
    useTransition: function () {
      var t = ku(il)[0],
        e = Yt().memoizedState;
      return [typeof t == "boolean" ? t : Cn(t), e];
    },
    useSyncExternalStore: Zf,
    useId: gr,
    useHostTransitionStatus: Qu,
    useFormState: sr,
    useActionState: sr,
    useOptimistic: function (t, e) {
      var l = Yt();
      return Et !== null
        ? Ff(l, Et, t, e)
        : ((l.baseState = t), [t, l.queue.dispatch]);
    },
    useMemoCache: Hu,
    useCacheRefresh: Sr,
  };
  Er.useEffectEvent = or;
  function Ku(t, e, l, a) {
    ((e = t.memoizedState),
      (l = l(a, e)),
      (l = l == null ? e : _({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var Ju = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var a = je(),
        n = El(a);
      ((n.payload = e),
        l != null && (n.callback = l),
        (e = _l(t, n, a)),
        e !== null && (ve(e, t, a), _n(e, t, a)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var a = je(),
        n = El(a);
      ((n.tag = 1),
        (n.payload = e),
        l != null && (n.callback = l),
        (e = _l(t, n, a)),
        e !== null && (ve(e, t, a), _n(e, t, a)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = je(),
        a = El(l);
      ((a.tag = 2),
        e != null && (a.callback = e),
        (e = _l(t, a, l)),
        e !== null && (ve(e, t, l), _n(e, t, l)));
    },
  };
  function _r(t, e, l, a, n, i, r) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, i, r)
        : e.prototype && e.prototype.isPureReactComponent
          ? !xn(l, a) || !xn(n, i)
          : !0
    );
  }
  function Nr(t, e, l, a) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, a),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, a),
      e.state !== t && Ju.enqueueReplaceState(e, e.state, null));
  }
  function ua(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e) a !== "ref" && (l[a] = e[a]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = _({}, l));
      for (var n in t) l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function jr(t) {
    xi(t);
  }
  function wr(t) {
    console.error(t);
  }
  function Cr(t) {
    xi(t);
  }
  function Li(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Or(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function $u(t, e, l) {
    return (
      (l = El(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        Li(t, e);
      }),
      l
    );
  }
  function Dr(t) {
    return ((t = El(t)), (t.tag = 3), t);
  }
  function Rr(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      ((t.payload = function () {
        return n(i);
      }),
        (t.callback = function () {
          Or(e, l, a);
        }));
    }
    var r = l.stateNode;
    r !== null &&
      typeof r.componentDidCatch == "function" &&
      (t.callback = function () {
        (Or(e, l, a),
          typeof n != "function" &&
            (Dl === null ? (Dl = new Set([this])) : Dl.add(this)));
        var m = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: m !== null ? m : "",
        });
      });
  }
  function Qm(t, e, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && Oa(e, l, n, !0),
        (l = Ae.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              Be === null ? ts() : l.alternate === null && qt === 0 && (qt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === ji
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([a])) : e.add(a),
                  gc(t, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === ji
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([a])) : l.add(a)),
                  gc(t, a, n)),
              !1
            );
        }
        throw Error(u(435, l.tag));
      }
      return (gc(t, a, n), ts(), !1);
    }
    if (ft)
      return (
        (e = Ae.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = n),
            a !== mu && ((t = Error(u(422), { cause: a })), Mn(Re(t, l))))
          : (a !== mu && ((e = Error(u(423), { cause: a })), Mn(Re(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (a = Re(a, l)),
            (n = $u(t.stateNode, a, n)),
            Au(t, n),
            qt !== 4 && (qt = 2)),
        !1
      );
    var i = Error(u(520), { cause: a });
    if (
      ((i = Re(i, l)),
      Yn === null ? (Yn = [i]) : Yn.push(i),
      qt !== 4 && (qt = 2),
      e === null)
    )
      return !0;
    ((a = Re(a, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = n & -n),
            (l.lanes |= t),
            (t = $u(l.stateNode, a, t)),
            Au(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (i = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (Dl === null || !Dl.has(i)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = Dr(n)),
              Rr(n, t, l, a),
              Au(l, n),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Wu = Error(u(461)),
    Zt = !1;
  function ne(t, e, l, a) {
    e.child = t === null ? Bf(e, null, l, a) : ia(e, t.child, l, a);
  }
  function Hr(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var r = {};
      for (var m in a) m !== "ref" && (r[m] = a[m]);
    } else r = a;
    return (
      ea(e),
      (a = Cu(t, e, l, r, i, n)),
      (m = Ou()),
      t !== null && !Zt
        ? (Du(t, e, n), sl(t, e, n))
        : (ft && m && du(e), (e.flags |= 1), ne(t, e, a, n), e.child)
    );
  }
  function Ur(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" &&
        !ou(i) &&
        i.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = i), kr(t, e, i, a, n))
        : ((t = Ti(l.type, null, a, e, e.mode, n)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((i = t.child), !nc(t, n))) {
      var r = i.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : xn), l(r, a) && t.ref === e.ref)
      )
        return sl(t, e, n);
    }
    return (
      (e.flags |= 1),
      (t = tl(i, a)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function kr(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (xn(i, a) && t.ref === e.ref)
        if (((Zt = !1), (e.pendingProps = a = i), nc(t, n)))
          (t.flags & 131072) !== 0 && (Zt = !0);
        else return ((e.lanes = t.lanes), sl(t, e, n));
    }
    return Fu(t, e, l, a, n);
  }
  function Br(t, e, l, a) {
    var n = a.children,
      i = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((i = i !== null ? i.baseLanes | l : l), t !== null)) {
          for (a = e.child = t.child, n = 0; a !== null;)
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~i;
        } else ((a = 0), (e.child = null));
        return qr(t, e, i, l, a);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && _i(e, i !== null ? i.cachePool : null),
          i !== null ? Yf(e, i) : _u(),
          Lf(e));
      else
        return (
          (a = e.lanes = 536870912),
          qr(t, e, i !== null ? i.baseLanes | l : l, l, a)
        );
    } else
      i !== null
        ? (_i(e, i.cachePool), Yf(e, i), jl(), (e.memoizedState = null))
        : (t !== null && _i(e, null), _u(), jl());
    return (ne(t, e, n, l), e.child);
  }
  function Rn(t, e) {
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
  function qr(t, e, l, a, n) {
    var i = Su();
    return (
      (i = i === null ? null : { parent: Xt._currentValue, pool: i }),
      (e.memoizedState = { baseLanes: l, cachePool: i }),
      t !== null && _i(e, null),
      _u(),
      Lf(e),
      t !== null && Oa(t, e, a, !0),
      (e.childLanes = n),
      null
    );
  }
  function Xi(t, e) {
    return (
      (e = Zi({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function Gr(t, e, l) {
    return (
      ia(e, t.child, null, l),
      (t = Xi(e, e.pendingProps)),
      (t.flags |= 2),
      Ee(e),
      (e.memoizedState = null),
      t
    );
  }
  function Zm(t, e, l) {
    var a = e.pendingProps,
      n = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (ft) {
        if (a.mode === "hidden")
          return ((t = Xi(e, a)), (e.lanes = 536870912), Rn(null, t));
        if (
          (ju(e),
          (t = Dt)
            ? ((t = Id(t, ke)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Sl !== null ? { id: Ke, overflow: Je } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Tf(t)),
                (l.return = e),
                (e.child = l),
                (le = e),
                (Dt = null)))
            : (t = null),
          t === null)
        )
          throw Tl(e);
        return ((e.lanes = 536870912), null);
      }
      return Xi(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var r = i.dehydrated;
      if ((ju(e), n))
        if (e.flags & 256) ((e.flags &= -257), (e = Gr(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(u(558));
      else if (
        (Zt || Oa(t, e, l, !1), (n = (l & t.childLanes) !== 0), Zt || n)
      ) {
        if (
          ((a = wt),
          a !== null && ((r = jo(a, l)), r !== 0 && r !== i.retryLane))
        )
          throw ((i.retryLane = r), Fl(t, r), ve(a, t, r), Wu);
        (ts(), (e = Gr(t, e, l)));
      } else
        ((t = i.treeContext),
          (Dt = qe(r.nextSibling)),
          (le = e),
          (ft = !0),
          (Ml = null),
          (ke = !1),
          t !== null && Ef(e, t),
          (e = Xi(e, a)),
          (e.flags |= 4096));
      return e;
    }
    return (
      (t = tl(t.child, { mode: a.mode, children: a.children })),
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
      if (typeof l != "function" && typeof l != "object") throw Error(u(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Fu(t, e, l, a, n) {
    return (
      ea(e),
      (l = Cu(t, e, l, a, void 0, n)),
      (a = Ou()),
      t !== null && !Zt
        ? (Du(t, e, n), sl(t, e, n))
        : (ft && a && du(e), (e.flags |= 1), ne(t, e, l, n), e.child)
    );
  }
  function Yr(t, e, l, a, n, i) {
    return (
      ea(e),
      (e.updateQueue = null),
      (l = Qf(e, a, l, n)),
      Xf(t),
      (a = Ou()),
      t !== null && !Zt
        ? (Du(t, e, i), sl(t, e, i))
        : (ft && a && du(e), (e.flags |= 1), ne(t, e, l, i), e.child)
    );
  }
  function Lr(t, e, l, a, n) {
    if ((ea(e), e.stateNode === null)) {
      var i = Na,
        r = l.contextType;
      (typeof r == "object" && r !== null && (i = ae(r)),
        (i = new l(a, i)),
        (e.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = Ju),
        (e.stateNode = i),
        (i._reactInternals = e),
        (i = e.stateNode),
        (i.props = a),
        (i.state = e.memoizedState),
        (i.refs = {}),
        Tu(e),
        (r = l.contextType),
        (i.context = typeof r == "object" && r !== null ? ae(r) : Na),
        (i.state = e.memoizedState),
        (r = l.getDerivedStateFromProps),
        typeof r == "function" && (Ku(e, l, r, a), (i.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((r = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          r !== i.state && Ju.enqueueReplaceState(i, i.state, null),
          jn(e, a, i, n),
          Nn(),
          (i.state = e.memoizedState)),
        typeof i.componentDidMount == "function" && (e.flags |= 4194308),
        (a = !0));
    } else if (t === null) {
      i = e.stateNode;
      var m = e.memoizedProps,
        x = ua(l, m);
      i.props = x;
      var A = i.context,
        w = l.contextType;
      ((r = Na), typeof w == "object" && w !== null && (r = ae(w)));
      var D = l.getDerivedStateFromProps;
      ((w =
        typeof D == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (m = e.pendingProps !== m),
        w ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((m || A !== r) && Nr(e, i, a, r)),
        (Al = !1));
      var E = e.memoizedState;
      ((i.state = E),
        jn(e, a, i, n),
        Nn(),
        (A = e.memoizedState),
        m || E !== A || Al
          ? (typeof D == "function" && (Ku(e, l, D, a), (A = e.memoizedState)),
            (x = Al || _r(e, l, x, a, E, A, r))
              ? (w ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = a),
                (e.memoizedState = A)),
            (i.props = a),
            (i.state = A),
            (i.context = r),
            (a = x))
          : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
            (a = !1)));
    } else {
      ((i = e.stateNode),
        zu(t, e),
        (r = e.memoizedProps),
        (w = ua(l, r)),
        (i.props = w),
        (D = e.pendingProps),
        (E = i.context),
        (A = l.contextType),
        (x = Na),
        typeof A == "object" && A !== null && (x = ae(A)),
        (m = l.getDerivedStateFromProps),
        (A =
          typeof m == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((r !== D || E !== x) && Nr(e, i, a, x)),
        (Al = !1),
        (E = e.memoizedState),
        (i.state = E),
        jn(e, a, i, n),
        Nn());
      var N = e.memoizedState;
      r !== D ||
      E !== N ||
      Al ||
      (t !== null && t.dependencies !== null && Ai(t.dependencies))
        ? (typeof m == "function" && (Ku(e, l, m, a), (N = e.memoizedState)),
          (w =
            Al ||
            _r(e, l, w, a, E, N, x) ||
            (t !== null && t.dependencies !== null && Ai(t.dependencies)))
            ? (A ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(a, N, x),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(a, N, x)),
              typeof i.componentDidUpdate == "function" && (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (r === t.memoizedProps && E === t.memoizedState) ||
                (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (r === t.memoizedProps && E === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = a),
              (e.memoizedState = N)),
          (i.props = a),
          (i.state = N),
          (i.context = x),
          (a = w))
        : (typeof i.componentDidUpdate != "function" ||
            (r === t.memoizedProps && E === t.memoizedState) ||
            (e.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (r === t.memoizedProps && E === t.memoizedState) ||
            (e.flags |= 1024),
          (a = !1));
    }
    return (
      (i = a),
      Qi(t, e),
      (a = (e.flags & 128) !== 0),
      i || a
        ? ((i = e.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (e.flags |= 1),
          t !== null && a
            ? ((e.child = ia(e, t.child, null, n)),
              (e.child = ia(e, null, l, n)))
            : ne(t, e, l, n),
          (e.memoizedState = i.state),
          (t = e.child))
        : (t = sl(t, e, n)),
      t
    );
  }
  function Xr(t, e, l, a) {
    return (Pl(), (e.flags |= 256), ne(t, e, l, a), e.child);
  }
  var Iu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Pu(t) {
    return { baseLanes: t, cachePool: Of() };
  }
  function tc(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= Ne), t);
  }
  function Qr(t, e, l) {
    var a = e.pendingProps,
      n = !1,
      i = (e.flags & 128) !== 0,
      r;
    if (
      ((r = i) ||
        (r =
          t !== null && t.memoizedState === null ? !1 : (Gt.current & 2) !== 0),
      r && ((n = !0), (e.flags &= -129)),
      (r = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (ft) {
        if (
          (n ? Nl(e) : jl(),
          (t = Dt)
            ? ((t = Id(t, ke)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Sl !== null ? { id: Ke, overflow: Je } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Tf(t)),
                (l.return = e),
                (e.child = l),
                (le = e),
                (Dt = null)))
            : (t = null),
          t === null)
        )
          throw Tl(e);
        return (Uc(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      var m = a.children;
      return (
        (a = a.fallback),
        n
          ? (jl(),
            (n = e.mode),
            (m = Zi({ mode: "hidden", children: m }, n)),
            (a = Il(a, n, l, null)),
            (m.return = e),
            (a.return = e),
            (m.sibling = a),
            (e.child = m),
            (a = e.child),
            (a.memoizedState = Pu(l)),
            (a.childLanes = tc(t, r, l)),
            (e.memoizedState = Iu),
            Rn(null, a))
          : (Nl(e), ec(e, m))
      );
    }
    var x = t.memoizedState;
    if (x !== null && ((m = x.dehydrated), m !== null)) {
      if (i)
        e.flags & 256
          ? (Nl(e), (e.flags &= -257), (e = lc(t, e, l)))
          : e.memoizedState !== null
            ? (jl(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (jl(),
              (m = a.fallback),
              (n = e.mode),
              (a = Zi({ mode: "visible", children: a.children }, n)),
              (m = Il(m, n, l, null)),
              (m.flags |= 2),
              (a.return = e),
              (m.return = e),
              (a.sibling = m),
              (e.child = a),
              ia(e, t.child, null, l),
              (a = e.child),
              (a.memoizedState = Pu(l)),
              (a.childLanes = tc(t, r, l)),
              (e.memoizedState = Iu),
              (e = Rn(null, a)));
      else if ((Nl(e), Uc(m))) {
        if (((r = m.nextSibling && m.nextSibling.dataset), r)) var A = r.dgst;
        ((r = A),
          (a = Error(u(419))),
          (a.stack = ""),
          (a.digest = r),
          Mn({ value: a, source: null, stack: null }),
          (e = lc(t, e, l)));
      } else if (
        (Zt || Oa(t, e, l, !1), (r = (l & t.childLanes) !== 0), Zt || r)
      ) {
        if (
          ((r = wt),
          r !== null && ((a = jo(r, l)), a !== 0 && a !== x.retryLane))
        )
          throw ((x.retryLane = a), Fl(t, a), ve(r, t, a), Wu);
        (Hc(m) || ts(), (e = lc(t, e, l)));
      } else
        Hc(m)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = x.treeContext),
            (Dt = qe(m.nextSibling)),
            (le = e),
            (ft = !0),
            (Ml = null),
            (ke = !1),
            t !== null && Ef(e, t),
            (e = ec(e, a.children)),
            (e.flags |= 4096));
      return e;
    }
    return n
      ? (jl(),
        (m = a.fallback),
        (n = e.mode),
        (x = t.child),
        (A = x.sibling),
        (a = tl(x, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = x.subtreeFlags & 65011712),
        A !== null ? (m = tl(A, m)) : ((m = Il(m, n, l, null)), (m.flags |= 2)),
        (m.return = e),
        (a.return = e),
        (a.sibling = m),
        (e.child = a),
        Rn(null, a),
        (a = e.child),
        (m = t.child.memoizedState),
        m === null
          ? (m = Pu(l))
          : ((n = m.cachePool),
            n !== null
              ? ((x = Xt._currentValue),
                (n = n.parent !== x ? { parent: x, pool: x } : n))
              : (n = Of()),
            (m = { baseLanes: m.baseLanes | l, cachePool: n })),
        (a.memoizedState = m),
        (a.childLanes = tc(t, r, l)),
        (e.memoizedState = Iu),
        Rn(t.child, a))
      : (Nl(e),
        (l = t.child),
        (t = l.sibling),
        (l = tl(l, { mode: "visible", children: a.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((r = e.deletions),
          r === null ? ((e.deletions = [t]), (e.flags |= 16)) : r.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function ec(t, e) {
    return (
      (e = Zi({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function Zi(t, e) {
    return ((t = ze(22, t, null, e)), (t.lanes = 0), t);
  }
  function lc(t, e, l) {
    return (
      ia(e, t.child, null, l),
      (t = ec(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function Zr(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    (a !== null && (a.lanes |= e), bu(t.return, e, l));
  }
  function ac(t, e, l, a, n, i) {
    var r = t.memoizedState;
    r === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
          treeForkCount: i,
        })
      : ((r.isBackwards = e),
        (r.rendering = null),
        (r.renderingStartTime = 0),
        (r.last = a),
        (r.tail = l),
        (r.tailMode = n),
        (r.treeForkCount = i));
  }
  function Vr(t, e, l) {
    var a = e.pendingProps,
      n = a.revealOrder,
      i = a.tail;
    a = a.children;
    var r = Gt.current,
      m = (r & 2) !== 0;
    if (
      (m ? ((r = (r & 1) | 2), (e.flags |= 128)) : (r &= 1),
      H(Gt, r),
      ne(t, e, a, l),
      (a = ft ? Sn : 0),
      !m && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && Zr(t, l, e);
        else if (t.tag === 19) Zr(t, l, e);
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
    switch (n) {
      case "forwards":
        for (l = e.child, n = null; l !== null;)
          ((t = l.alternate),
            t !== null && Di(t) === null && (n = l),
            (l = l.sibling));
        ((l = n),
          l === null
            ? ((n = e.child), (e.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          ac(e, !1, n, l, i, a));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null;) {
          if (((t = n.alternate), t !== null && Di(t) === null)) {
            e.child = n;
            break;
          }
          ((t = n.sibling), (n.sibling = l), (l = n), (n = t));
        }
        ac(e, !0, l, null, i, a);
        break;
      case "together":
        ac(e, !1, null, null, void 0, a);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function sl(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Ol |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Oa(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(u(153));
    if (e.child !== null) {
      for (
        t = e.child, l = tl(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = tl(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function nc(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Ai(t)));
  }
  function Vm(t, e, l) {
    switch (e.tag) {
      case 3:
        (It(e, e.stateNode.containerInfo),
          zl(e, Xt, t.memoizedState.cache),
          Pl());
        break;
      case 27:
      case 5:
        Ve(e);
        break;
      case 4:
        It(e, e.stateNode.containerInfo);
        break;
      case 10:
        zl(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), ju(e), null);
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (Nl(e), (e.flags |= 128), null)
            : (l & e.child.childLanes) !== 0
              ? Qr(t, e, l)
              : (Nl(e), (t = sl(t, e, l)), t !== null ? t.sibling : null);
        Nl(e);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (
          ((a = (l & e.childLanes) !== 0),
          a || (Oa(t, e, l, !1), (a = (l & e.childLanes) !== 0)),
          n)
        ) {
          if (a) return Vr(t, e, l);
          e.flags |= 128;
        }
        if (
          ((n = e.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          H(Gt, Gt.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), Br(t, e, l, e.pendingProps));
      case 24:
        zl(e, Xt, t.memoizedState.cache);
    }
    return sl(t, e, l);
  }
  function Kr(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Zt = !0;
      else {
        if (!nc(t, l) && (e.flags & 128) === 0) return ((Zt = !1), Vm(t, e, l));
        Zt = (t.flags & 131072) !== 0;
      }
    else ((Zt = !1), ft && (e.flags & 1048576) !== 0 && Af(e, Sn, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (((t = aa(e.elementType)), (e.type = t), typeof t == "function"))
            ou(t)
              ? ((a = ua(t, a)), (e.tag = 1), (e = Lr(null, e, t, a, l)))
              : ((e.tag = 0), (e = Fu(null, e, t, a, l)));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === mt) {
                ((e.tag = 11), (e = Hr(null, e, t, a, l)));
                break t;
              } else if (n === tt) {
                ((e.tag = 14), (e = Ur(null, e, t, a, l)));
                break t;
              }
            }
            throw ((e = Ht(t) || t), Error(u(306, e, "")));
          }
        }
        return e;
      case 0:
        return Fu(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((a = e.type), (n = ua(a, e.pendingProps)), Lr(t, e, a, n, l));
      case 3:
        t: {
          if ((It(e, e.stateNode.containerInfo), t === null))
            throw Error(u(387));
          a = e.pendingProps;
          var i = e.memoizedState;
          ((n = i.element), zu(t, e), jn(e, a, null, l));
          var r = e.memoizedState;
          if (
            ((a = r.cache),
            zl(e, Xt, a),
            a !== i.cache && pu(e, [Xt], l, !0),
            Nn(),
            (a = r.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: a, isDehydrated: !1, cache: r.cache }),
              (e.updateQueue.baseState = i),
              (e.memoizedState = i),
              e.flags & 256)
            ) {
              e = Xr(t, e, a, l);
              break t;
            } else if (a !== n) {
              ((n = Re(Error(u(424)), e)), Mn(n), (e = Xr(t, e, a, l)));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Dt = qe(t.firstChild),
                  le = e,
                  ft = !0,
                  Ml = null,
                  ke = !0,
                  l = Bf(e, null, a, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
          else {
            if ((Pl(), a === n)) {
              e = sl(t, e, l);
              break t;
            }
            ne(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          Qi(t, e),
          t === null
            ? (l = n0(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : ft ||
                ((l = e.type),
                (t = e.pendingProps),
                (a = us(nt.current).createElement(l)),
                (a[ee] = e),
                (a[fe] = t),
                ie(a, l, t),
                Pt(a),
                (e.stateNode = a))
            : (e.memoizedState = n0(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Ve(e),
          t === null &&
            ft &&
            ((a = e.stateNode = e0(e.type, e.pendingProps, nt.current)),
            (le = e),
            (ke = !0),
            (n = Dt),
            kl(e.type) ? ((kc = n), (Dt = qe(a.firstChild))) : (Dt = n)),
          ne(t, e, e.pendingProps.children, l),
          Qi(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            ft &&
            ((n = a = Dt) &&
              ((a = M1(a, e.type, e.pendingProps, ke)),
              a !== null
                ? ((e.stateNode = a),
                  (le = e),
                  (Dt = qe(a.firstChild)),
                  (ke = !1),
                  (n = !0))
                : (n = !1)),
            n || Tl(e)),
          Ve(e),
          (n = e.type),
          (i = e.pendingProps),
          (r = t !== null ? t.memoizedProps : null),
          (a = i.children),
          Oc(n, i) ? (a = null) : r !== null && Oc(n, r) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((n = Cu(t, e, km, null, null, l)), ($n._currentValue = n)),
          Qi(t, e),
          ne(t, e, a, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            ft &&
            ((t = l = Dt) &&
              ((l = T1(l, e.pendingProps, ke)),
              l !== null
                ? ((e.stateNode = l), (le = e), (Dt = null), (t = !0))
                : (t = !1)),
            t || Tl(e)),
          null
        );
      case 13:
        return Qr(t, e, l);
      case 4:
        return (
          It(e, e.stateNode.containerInfo),
          (a = e.pendingProps),
          t === null ? (e.child = ia(e, null, a, l)) : ne(t, e, a, l),
          e.child
        );
      case 11:
        return Hr(t, e, e.type, e.pendingProps, l);
      case 7:
        return (ne(t, e, e.pendingProps, l), e.child);
      case 8:
        return (ne(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return (ne(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return (
          (a = e.pendingProps),
          zl(e, e.type, a.value),
          ne(t, e, a.children, l),
          e.child
        );
      case 9:
        return (
          (n = e.type._context),
          (a = e.pendingProps.children),
          ea(e),
          (n = ae(n)),
          (a = a(n)),
          (e.flags |= 1),
          ne(t, e, a, l),
          e.child
        );
      case 14:
        return Ur(t, e, e.type, e.pendingProps, l);
      case 15:
        return kr(t, e, e.type, e.pendingProps, l);
      case 19:
        return Vr(t, e, l);
      case 31:
        return Zm(t, e, l);
      case 22:
        return Br(t, e, l, e.pendingProps);
      case 24:
        return (
          ea(e),
          (a = ae(Xt)),
          t === null
            ? ((n = Su()),
              n === null &&
                ((n = wt),
                (i = xu()),
                (n.pooledCache = i),
                i.refCount++,
                i !== null && (n.pooledCacheLanes |= l),
                (n = i)),
              (e.memoizedState = { parent: a, cache: n }),
              Tu(e),
              zl(e, Xt, n))
            : ((t.lanes & l) !== 0 && (zu(t, e), jn(e, null, null, l), Nn()),
              (n = t.memoizedState),
              (i = e.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (e.memoizedState = n),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = n),
                  zl(e, Xt, a))
                : ((a = i.cache),
                  zl(e, Xt, a),
                  a !== n.cache && pu(e, [Xt], l, !0))),
          ne(t, e, e.pendingProps.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(u(156, e.tag));
  }
  function ul(t) {
    t.flags |= 4;
  }
  function ic(t, e, l, a, n) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (n & 335544128) === n))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (gd()) t.flags |= 8192;
        else throw ((na = ji), Mu);
    } else t.flags &= -16777217;
  }
  function Jr(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !o0(e)))
      if (gd()) t.flags |= 8192;
      else throw ((na = ji), Mu);
  }
  function Vi(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Eo() : 536870912), (t.lanes |= e), (Qa |= e)));
  }
  function Hn(t, e) {
    if (!ft)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null;)
            (e.alternate !== null && (l = e), (e = e.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = t.tail;
          for (var a = null; l !== null;)
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function Rt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      a = 0;
    if (e)
      for (var n = t.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 65011712),
          (a |= n.flags & 65011712),
          (n.return = t),
          (n = n.sibling));
    else
      for (n = t.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = t),
          (n = n.sibling));
    return ((t.subtreeFlags |= a), (t.childLanes = l), e);
  }
  function Km(t, e, l) {
    var a = e.pendingProps;
    switch ((hu(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Rt(e), null);
      case 1:
        return (Rt(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          al(Xt),
          Ct(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (Ca(e)
              ? ul(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), yu())),
          Rt(e),
          null
        );
      case 26:
        var n = e.type,
          i = e.memoizedState;
        return (
          t === null
            ? (ul(e),
              i !== null ? (Rt(e), Jr(e, i)) : (Rt(e), ic(e, n, null, a, l)))
            : i
              ? i !== t.memoizedState
                ? (ul(e), Rt(e), Jr(e, i))
                : (Rt(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== a && ul(e),
                Rt(e),
                ic(e, n, t, a, l)),
          null
        );
      case 27:
        if (
          (vl(e),
          (l = nt.current),
          (n = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== a && ul(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(u(166));
            return (Rt(e), null);
          }
          ((t = B.current),
            Ca(e) ? _f(e) : ((t = e0(n, a, l)), (e.stateNode = t), ul(e)));
        }
        return (Rt(e), null);
      case 5:
        if ((vl(e), (n = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== a && ul(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(u(166));
            return (Rt(e), null);
          }
          if (((i = B.current), Ca(e))) _f(e);
          else {
            var r = us(nt.current);
            switch (i) {
              case 1:
                i = r.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                i = r.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    i = r.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    i = r.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((i = r.createElement("div")),
                      (i.innerHTML = "<script><\/script>"),
                      (i = i.removeChild(i.firstChild)));
                    break;
                  case "select":
                    ((i =
                      typeof a.is == "string"
                        ? r.createElement("select", { is: a.is })
                        : r.createElement("select")),
                      a.multiple
                        ? (i.multiple = !0)
                        : a.size && (i.size = a.size));
                    break;
                  default:
                    i =
                      typeof a.is == "string"
                        ? r.createElement(n, { is: a.is })
                        : r.createElement(n);
                }
            }
            ((i[ee] = e), (i[fe] = a));
            t: for (r = e.child; r !== null;) {
              if (r.tag === 5 || r.tag === 6) i.appendChild(r.stateNode);
              else if (r.tag !== 4 && r.tag !== 27 && r.child !== null) {
                ((r.child.return = r), (r = r.child));
                continue;
              }
              if (r === e) break t;
              for (; r.sibling === null;) {
                if (r.return === null || r.return === e) break t;
                r = r.return;
              }
              ((r.sibling.return = r.return), (r = r.sibling));
            }
            e.stateNode = i;
            t: switch ((ie(i, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && ul(e);
          }
        }
        return (
          Rt(e),
          ic(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== a && ul(e);
        else {
          if (typeof a != "string" && e.stateNode === null) throw Error(u(166));
          if (((t = nt.current), Ca(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (a = null),
              (n = le),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((t[ee] = e),
              (t = !!(
                t.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                Qd(t.nodeValue, l)
              )),
              t || Tl(e, !0));
          } else
            ((t = us(t).createTextNode(a)), (t[ee] = e), (e.stateNode = t));
        }
        return (Rt(e), null);
      case 31:
        if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((a = Ca(e)), l !== null)) {
            if (t === null) {
              if (!a) throw Error(u(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(u(557));
              t[ee] = e;
            } else
              (Pl(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (Rt(e), (t = !1));
          } else
            ((l = yu()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (t = !0));
          if (!t) return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
          if ((e.flags & 128) !== 0) throw Error(u(558));
        }
        return (Rt(e), null);
      case 13:
        if (
          ((a = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = Ca(e)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(u(318));
              if (
                ((n = e.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(u(317));
              n[ee] = e;
            } else
              (Pl(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (Rt(e), (n = !1));
          } else
            ((n = yu()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
        }
        return (
          Ee(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = l), e)
            : ((l = a !== null),
              (t = t !== null && t.memoizedState !== null),
              l &&
                ((a = e.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (i = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (i = a.memoizedState.cachePool.pool),
                i !== n && (a.flags |= 2048)),
              l !== t && l && (e.child.flags |= 8192),
              Vi(e, e.updateQueue),
              Rt(e),
              null)
        );
      case 4:
        return (Ct(), t === null && _c(e.stateNode.containerInfo), Rt(e), null);
      case 10:
        return (al(e.type), Rt(e), null);
      case 19:
        if ((O(Gt), (a = e.memoizedState), a === null)) return (Rt(e), null);
        if (((n = (e.flags & 128) !== 0), (i = a.rendering), i === null))
          if (n) Hn(a, !1);
          else {
            if (qt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((i = Di(t)), i !== null)) {
                  for (
                    e.flags |= 128,
                      Hn(a, !1),
                      t = i.updateQueue,
                      e.updateQueue = t,
                      Vi(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (Mf(l, t), (l = l.sibling));
                  return (
                    H(Gt, (Gt.current & 1) | 2),
                    ft && el(e, a.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            a.tail !== null &&
              ge() > Fi &&
              ((e.flags |= 128), (n = !0), Hn(a, !1), (e.lanes = 4194304));
          }
        else {
          if (!n)
            if (((t = Di(i)), t !== null)) {
              if (
                ((e.flags |= 128),
                (n = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Vi(e, t),
                Hn(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !i.alternate &&
                  !ft)
              )
                return (Rt(e), null);
            } else
              2 * ge() - a.renderingStartTime > Fi &&
                l !== 536870912 &&
                ((e.flags |= 128), (n = !0), Hn(a, !1), (e.lanes = 4194304));
          a.isBackwards
            ? ((i.sibling = e.child), (e.child = i))
            : ((t = a.last),
              t !== null ? (t.sibling = i) : (e.child = i),
              (a.last = i));
        }
        return a.tail !== null
          ? ((t = a.tail),
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = ge()),
            (t.sibling = null),
            (l = Gt.current),
            H(Gt, n ? (l & 1) | 2 : l & 1),
            ft && el(e, a.treeForkCount),
            t)
          : (Rt(e), null);
      case 22:
      case 23:
        return (
          Ee(e),
          Nu(),
          (a = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (e.flags |= 8192)
            : a && (e.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Rt(e),
          (l = e.updateQueue),
          l !== null && Vi(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (a = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          a !== l && (e.flags |= 2048),
          t !== null && O(la),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          al(Xt),
          Rt(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, e.tag));
  }
  function Jm(t, e) {
    switch ((hu(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          al(Xt),
          Ct(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (vl(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((Ee(e), e.alternate === null)) throw Error(u(340));
          Pl();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (Ee(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(u(340));
          Pl();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (O(Gt), null);
      case 4:
        return (Ct(), null);
      case 10:
        return (al(e.type), null);
      case 22:
      case 23:
        return (
          Ee(e),
          Nu(),
          t !== null && O(la),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (al(Xt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function $r(t, e) {
    switch ((hu(e), e.tag)) {
      case 3:
        (al(Xt), Ct());
        break;
      case 26:
      case 27:
      case 5:
        vl(e);
        break;
      case 4:
        Ct();
        break;
      case 31:
        e.memoizedState !== null && Ee(e);
        break;
      case 13:
        Ee(e);
        break;
      case 19:
        O(Gt);
        break;
      case 10:
        al(e.type);
        break;
      case 22:
      case 23:
        (Ee(e), Nu(), t !== null && O(la));
        break;
      case 24:
        al(Xt);
    }
  }
  function Un(t, e) {
    try {
      var l = e.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var i = l.create,
              r = l.inst;
            ((a = i()), (r.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (m) {
      Tt(e, e.return, m);
    }
  }
  function wl(t, e, l) {
    try {
      var a = e.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var r = a.inst,
              m = r.destroy;
            if (m !== void 0) {
              ((r.destroy = void 0), (n = e));
              var x = l,
                A = m;
              try {
                A();
              } catch (w) {
                Tt(n, x, w);
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (w) {
      Tt(e, e.return, w);
    }
  }
  function Wr(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Gf(e, l);
      } catch (a) {
        Tt(t, t.return, a);
      }
    }
  }
  function Fr(t, e, l) {
    ((l.props = ua(t.type, t.memoizedProps)), (l.state = t.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      Tt(t, e, a);
    }
  }
  function kn(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(a)) : (l.current = a);
      }
    } catch (n) {
      Tt(t, e, n);
    }
  }
  function $e(t, e) {
    var l = t.ref,
      a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Tt(t, e, n);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Tt(t, e, n);
        }
      else l.current = null;
  }
  function Ir(t) {
    var e = t.type,
      l = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function sc(t, e, l) {
    try {
      var a = t.stateNode;
      (v1(a, t.type, l, e), (a[fe] = e));
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function Pr(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && kl(t.type)) ||
      t.tag === 4
    );
  }
  function uc(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || Pr(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && kl(t.type)) ||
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
  function cc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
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
            l != null || e.onclick !== null || (e.onclick = Ie)));
    else if (
      a !== 4 &&
      (a === 27 && kl(t.type) && ((l = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (cc(t, e, l), t = t.sibling; t !== null;)
        (cc(t, e, l), (t = t.sibling));
  }
  function Ki(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode), e ? l.insertBefore(t, e) : l.appendChild(t));
    else if (
      a !== 4 &&
      (a === 27 && kl(t.type) && (l = t.stateNode), (t = t.child), t !== null)
    )
      for (Ki(t, e, l), t = t.sibling; t !== null;)
        (Ki(t, e, l), (t = t.sibling));
  }
  function td(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length;)
        e.removeAttributeNode(n[0]);
      (ie(e, a, l), (e[ee] = t), (e[fe] = l));
    } catch (i) {
      Tt(t, t.return, i);
    }
  }
  var cl = !1,
    Vt = !1,
    oc = !1,
    ed = typeof WeakSet == "function" ? WeakSet : Set,
    te = null;
  function $m(t, e) {
    if (((t = t.containerInfo), (wc = ms), (t = hf(t)), lu(t))) {
      if ("selectionStart" in t)
        var l = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          l = ((l = t.ownerDocument) && l.defaultView) || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset,
              i = a.focusNode;
            a = a.focusOffset;
            try {
              (l.nodeType, i.nodeType);
            } catch {
              l = null;
              break t;
            }
            var r = 0,
              m = -1,
              x = -1,
              A = 0,
              w = 0,
              D = t,
              E = null;
            e: for (;;) {
              for (
                var N;
                D !== l || (n !== 0 && D.nodeType !== 3) || (m = r + n),
                  D !== i || (a !== 0 && D.nodeType !== 3) || (x = r + a),
                  D.nodeType === 3 && (r += D.nodeValue.length),
                  (N = D.firstChild) !== null;
              )
                ((E = D), (D = N));
              for (;;) {
                if (D === t) break e;
                if (
                  (E === l && ++A === n && (m = r),
                  E === i && ++w === a && (x = r),
                  (N = D.nextSibling) !== null)
                )
                  break;
                ((D = E), (E = D.parentNode));
              }
              D = N;
            }
            l = m === -1 || x === -1 ? null : { start: m, end: x };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      Cc = { focusedElem: t, selectionRange: l }, ms = !1, te = e;
      te !== null;
    )
      if (
        ((e = te), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = e), (te = t));
      else
        for (; te !== null;) {
          switch (((e = te), (i = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (l = 0; l < t.length; l++)
                  ((n = t[l]), (n.ref.impl = n.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && i !== null) {
                ((t = void 0),
                  (l = e),
                  (n = i.memoizedProps),
                  (i = i.memoizedState),
                  (a = l.stateNode));
                try {
                  var G = ua(l.type, n);
                  ((t = a.getSnapshotBeforeUpdate(G, i)),
                    (a.__reactInternalSnapshotBeforeUpdate = t));
                } catch (K) {
                  Tt(l, l.return, K);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (l = t.nodeType), l === 9)
                )
                  Rc(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Rc(t);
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
              if ((t & 1024) !== 0) throw Error(u(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (te = t));
            break;
          }
          te = e.return;
        }
  }
  function ld(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (fl(t, l), a & 4 && Un(5, l));
        break;
      case 1:
        if ((fl(t, l), a & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (r) {
              Tt(l, l.return, r);
            }
          else {
            var n = ua(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(n, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (r) {
              Tt(l, l.return, r);
            }
          }
        (a & 64 && Wr(l), a & 512 && kn(l, l.return));
        break;
      case 3:
        if ((fl(t, l), a & 64 && ((t = l.updateQueue), t !== null))) {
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
            Gf(t, e);
          } catch (r) {
            Tt(l, l.return, r);
          }
        }
        break;
      case 27:
        e === null && a & 4 && td(l);
      case 26:
      case 5:
        (fl(t, l), e === null && a & 4 && Ir(l), a & 512 && kn(l, l.return));
        break;
      case 12:
        fl(t, l);
        break;
      case 31:
        (fl(t, l), a & 4 && id(t, l));
        break;
      case 13:
        (fl(t, l),
          a & 4 && sd(t, l),
          a & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = n1.bind(null, l)), z1(t, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || cl), !a)) {
          ((e = (e !== null && e.memoizedState !== null) || Vt), (n = cl));
          var i = Vt;
          ((cl = a),
            (Vt = e) && !i ? rl(t, l, (l.subtreeFlags & 8772) !== 0) : fl(t, l),
            (cl = n),
            (Vt = i));
        }
        break;
      case 30:
        break;
      default:
        fl(t, l);
    }
  }
  function ad(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), ad(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && qs(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Ut = null,
    de = !1;
  function ol(t, e, l) {
    for (l = l.child; l !== null;) (nd(t, e, l), (l = l.sibling));
  }
  function nd(t, e, l) {
    if (Se && typeof Se.onCommitFiberUnmount == "function")
      try {
        Se.onCommitFiberUnmount(un, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (Vt || $e(l, e),
          ol(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        Vt || $e(l, e);
        var a = Ut,
          n = de;
        (kl(l.type) && ((Ut = l.stateNode), (de = !1)),
          ol(t, e, l),
          Vn(l.stateNode),
          (Ut = a),
          (de = n));
        break;
      case 5:
        Vt || $e(l, e);
      case 6:
        if (
          ((a = Ut),
          (n = de),
          (Ut = null),
          ol(t, e, l),
          (Ut = a),
          (de = n),
          Ut !== null)
        )
          if (de)
            try {
              (Ut.nodeType === 9
                ? Ut.body
                : Ut.nodeName === "HTML"
                  ? Ut.ownerDocument.body
                  : Ut
              ).removeChild(l.stateNode);
            } catch (i) {
              Tt(l, e, i);
            }
          else
            try {
              Ut.removeChild(l.stateNode);
            } catch (i) {
              Tt(l, e, i);
            }
        break;
      case 18:
        Ut !== null &&
          (de
            ? ((t = Ut),
              Wd(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              Ia(t))
            : Wd(Ut, l.stateNode));
        break;
      case 4:
        ((a = Ut),
          (n = de),
          (Ut = l.stateNode.containerInfo),
          (de = !0),
          ol(t, e, l),
          (Ut = a),
          (de = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (wl(2, l, e), Vt || wl(4, l, e), ol(t, e, l));
        break;
      case 1:
        (Vt ||
          ($e(l, e),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && Fr(l, e, a)),
          ol(t, e, l));
        break;
      case 21:
        ol(t, e, l);
        break;
      case 22:
        ((Vt = (a = Vt) || l.memoizedState !== null), ol(t, e, l), (Vt = a));
        break;
      default:
        ol(t, e, l);
    }
  }
  function id(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        Ia(t);
      } catch (l) {
        Tt(e, e.return, l);
      }
    }
  }
  function sd(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Ia(t);
      } catch (l) {
        Tt(e, e.return, l);
      }
  }
  function Wm(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new ed()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new ed()),
          e
        );
      default:
        throw Error(u(435, t.tag));
    }
  }
  function Ji(t, e) {
    var l = Wm(t);
    e.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var n = i1.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function he(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a],
          i = t,
          r = e,
          m = r;
        t: for (; m !== null;) {
          switch (m.tag) {
            case 27:
              if (kl(m.type)) {
                ((Ut = m.stateNode), (de = !1));
                break t;
              }
              break;
            case 5:
              ((Ut = m.stateNode), (de = !1));
              break t;
            case 3:
            case 4:
              ((Ut = m.stateNode.containerInfo), (de = !0));
              break t;
          }
          m = m.return;
        }
        if (Ut === null) throw Error(u(160));
        (nd(i, r, n),
          (Ut = null),
          (de = !1),
          (i = n.alternate),
          i !== null && (i.return = null),
          (n.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (ud(e, t), (e = e.sibling));
  }
  var Xe = null;
  function ud(t, e) {
    var l = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (he(e, t),
          me(t),
          a & 4 && (wl(3, t, t.return), Un(3, t), wl(5, t, t.return)));
        break;
      case 1:
        (he(e, t),
          me(t),
          a & 512 && (Vt || l === null || $e(l, l.return)),
          a & 64 &&
            cl &&
            ((t = t.updateQueue),
            t !== null &&
              ((a = t.callbacks),
              a !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? a : l.concat(a))))));
        break;
      case 26:
        var n = Xe;
        if (
          (he(e, t),
          me(t),
          a & 512 && (Vt || l === null || $e(l, l.return)),
          a & 4)
        ) {
          var i = l !== null ? l.memoizedState : null;
          if (((a = t.memoizedState), l === null))
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  ((a = t.type),
                    (l = t.memoizedProps),
                    (n = n.ownerDocument || n));
                  e: switch (a) {
                    case "title":
                      ((i = n.getElementsByTagName("title")[0]),
                        (!i ||
                          i[fn] ||
                          i[ee] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                          ((i = n.createElement(a)),
                          n.head.insertBefore(
                            i,
                            n.querySelector("head > title"),
                          )),
                        ie(i, a, l),
                        (i[ee] = t),
                        Pt(i),
                        (a = i));
                      break t;
                    case "link":
                      var r = u0("link", "href", n).get(a + (l.href || ""));
                      if (r) {
                        for (var m = 0; m < r.length; m++)
                          if (
                            ((i = r[m]),
                            i.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              i.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              i.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              i.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            r.splice(m, 1);
                            break e;
                          }
                      }
                      ((i = n.createElement(a)),
                        ie(i, a, l),
                        n.head.appendChild(i));
                      break;
                    case "meta":
                      if (
                        (r = u0("meta", "content", n).get(
                          a + (l.content || ""),
                        ))
                      ) {
                        for (m = 0; m < r.length; m++)
                          if (
                            ((i = r[m]),
                            i.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              i.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              i.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              i.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              i.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            r.splice(m, 1);
                            break e;
                          }
                      }
                      ((i = n.createElement(a)),
                        ie(i, a, l),
                        n.head.appendChild(i));
                      break;
                    default:
                      throw Error(u(468, a));
                  }
                  ((i[ee] = t), Pt(i), (a = i));
                }
                t.stateNode = a;
              } else c0(n, t.type, t.stateNode);
            else t.stateNode = s0(n, a, t.memoizedProps);
          else
            i !== a
              ? (i === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : i.count--,
                a === null
                  ? c0(n, t.type, t.stateNode)
                  : s0(n, a, t.memoizedProps))
              : a === null &&
                t.stateNode !== null &&
                sc(t, t.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (he(e, t),
          me(t),
          a & 512 && (Vt || l === null || $e(l, l.return)),
          l !== null && a & 4 && sc(t, t.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (he(e, t),
          me(t),
          a & 512 && (Vt || l === null || $e(l, l.return)),
          t.flags & 32)
        ) {
          n = t.stateNode;
          try {
            Sa(n, "");
          } catch (G) {
            Tt(t, t.return, G);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((n = t.memoizedProps), sc(t, n, l !== null ? l.memoizedProps : n)),
          a & 1024 && (oc = !0));
        break;
      case 6:
        if ((he(e, t), me(t), a & 4)) {
          if (t.stateNode === null) throw Error(u(162));
          ((a = t.memoizedProps), (l = t.stateNode));
          try {
            l.nodeValue = a;
          } catch (G) {
            Tt(t, t.return, G);
          }
        }
        break;
      case 3:
        if (
          ((fs = null),
          (n = Xe),
          (Xe = cs(e.containerInfo)),
          he(e, t),
          (Xe = n),
          me(t),
          a & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Ia(e.containerInfo);
          } catch (G) {
            Tt(t, t.return, G);
          }
        oc && ((oc = !1), cd(t));
        break;
      case 4:
        ((a = Xe),
          (Xe = cs(t.stateNode.containerInfo)),
          he(e, t),
          me(t),
          (Xe = a));
        break;
      case 12:
        (he(e, t), me(t));
        break;
      case 31:
        (he(e, t),
          me(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Ji(t, a))));
        break;
      case 13:
        (he(e, t),
          me(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (Wi = ge()),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Ji(t, a))));
        break;
      case 22:
        n = t.memoizedState !== null;
        var x = l !== null && l.memoizedState !== null,
          A = cl,
          w = Vt;
        if (
          ((cl = A || n),
          (Vt = w || x),
          he(e, t),
          (Vt = w),
          (cl = A),
          me(t),
          a & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = n ? e._visibility & -2 : e._visibility | 1,
              n && (l === null || x || cl || Vt || ca(t)),
              l = null,
              e = t;
            ;
          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                x = l = e;
                try {
                  if (((i = x.stateNode), n))
                    ((r = i.style),
                      typeof r.setProperty == "function"
                        ? r.setProperty("display", "none", "important")
                        : (r.display = "none"));
                  else {
                    m = x.stateNode;
                    var D = x.memoizedProps.style,
                      E =
                        D != null && D.hasOwnProperty("display")
                          ? D.display
                          : null;
                    m.style.display =
                      E == null || typeof E == "boolean" ? "" : ("" + E).trim();
                  }
                } catch (G) {
                  Tt(x, x.return, G);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                x = e;
                try {
                  x.stateNode.nodeValue = n ? "" : x.memoizedProps;
                } catch (G) {
                  Tt(x, x.return, G);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                x = e;
                try {
                  var N = x.stateNode;
                  n ? Fd(N, !0) : Fd(x.stateNode, !1);
                } catch (G) {
                  Tt(x, x.return, G);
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
        a & 4 &&
          ((a = t.updateQueue),
          a !== null &&
            ((l = a.retryQueue),
            l !== null && ((a.retryQueue = null), Ji(t, l))));
        break;
      case 19:
        (he(e, t),
          me(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Ji(t, a))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (he(e, t), me(t));
    }
  }
  function me(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null;) {
          if (Pr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(u(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode,
              i = uc(t);
            Ki(t, i, n);
            break;
          case 5:
            var r = l.stateNode;
            l.flags & 32 && (Sa(r, ""), (l.flags &= -33));
            var m = uc(t);
            Ki(t, m, r);
            break;
          case 3:
          case 4:
            var x = l.stateNode.containerInfo,
              A = uc(t);
            cc(t, A, x);
            break;
          default:
            throw Error(u(161));
        }
      } catch (w) {
        Tt(t, t.return, w);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function cd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (cd(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function fl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (ld(t, e.alternate, e), (e = e.sibling));
  }
  function ca(t) {
    for (t = t.child; t !== null;) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (wl(4, e, e.return), ca(e));
          break;
        case 1:
          $e(e, e.return);
          var l = e.stateNode;
          (typeof l.componentWillUnmount == "function" && Fr(e, e.return, l),
            ca(e));
          break;
        case 27:
          Vn(e.stateNode);
        case 26:
        case 5:
          ($e(e, e.return), ca(e));
          break;
        case 22:
          e.memoizedState === null && ca(e);
          break;
        case 30:
          ca(e);
          break;
        default:
          ca(e);
      }
      t = t.sibling;
    }
  }
  function rl(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
      var a = e.alternate,
        n = t,
        i = e,
        r = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (rl(n, i, l), Un(4, i));
          break;
        case 1:
          if (
            (rl(n, i, l),
            (a = i),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (A) {
              Tt(a, a.return, A);
            }
          if (((a = i), (n = a.updateQueue), n !== null)) {
            var m = a.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  qf(x[n], m);
            } catch (A) {
              Tt(a, a.return, A);
            }
          }
          (l && r & 64 && Wr(i), kn(i, i.return));
          break;
        case 27:
          td(i);
        case 26:
        case 5:
          (rl(n, i, l), l && a === null && r & 4 && Ir(i), kn(i, i.return));
          break;
        case 12:
          rl(n, i, l);
          break;
        case 31:
          (rl(n, i, l), l && r & 4 && id(n, i));
          break;
        case 13:
          (rl(n, i, l), l && r & 4 && sd(n, i));
          break;
        case 22:
          (i.memoizedState === null && rl(n, i, l), kn(i, i.return));
          break;
        case 30:
          break;
        default:
          rl(n, i, l);
      }
      e = e.sibling;
    }
  }
  function fc(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && Tn(l)));
  }
  function rc(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Tn(t)));
  }
  function Qe(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (od(t, e, l, a), (e = e.sibling));
  }
  function od(t, e, l, a) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Qe(t, e, l, a), n & 2048 && Un(9, e));
        break;
      case 1:
        Qe(t, e, l, a);
        break;
      case 3:
        (Qe(t, e, l, a),
          n & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && Tn(t))));
        break;
      case 12:
        if (n & 2048) {
          (Qe(t, e, l, a), (t = e.stateNode));
          try {
            var i = e.memoizedProps,
              r = i.id,
              m = i.onPostCommit;
            typeof m == "function" &&
              m(
                r,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (x) {
            Tt(e, e.return, x);
          }
        } else Qe(t, e, l, a);
        break;
      case 31:
        Qe(t, e, l, a);
        break;
      case 13:
        Qe(t, e, l, a);
        break;
      case 23:
        break;
      case 22:
        ((i = e.stateNode),
          (r = e.alternate),
          e.memoizedState !== null
            ? i._visibility & 2
              ? Qe(t, e, l, a)
              : Bn(t, e)
            : i._visibility & 2
              ? Qe(t, e, l, a)
              : ((i._visibility |= 2),
                Ya(t, e, l, a, (e.subtreeFlags & 10256) !== 0 || !1)),
          n & 2048 && fc(r, e));
        break;
      case 24:
        (Qe(t, e, l, a), n & 2048 && rc(e.alternate, e));
        break;
      default:
        Qe(t, e, l, a);
    }
  }
  function Ya(t, e, l, a, n) {
    for (
      n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var i = t,
        r = e,
        m = l,
        x = a,
        A = r.flags;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          (Ya(i, r, m, x, n), Un(8, r));
          break;
        case 23:
          break;
        case 22:
          var w = r.stateNode;
          (r.memoizedState !== null
            ? w._visibility & 2
              ? Ya(i, r, m, x, n)
              : Bn(i, r)
            : ((w._visibility |= 2), Ya(i, r, m, x, n)),
            n && A & 2048 && fc(r.alternate, r));
          break;
        case 24:
          (Ya(i, r, m, x, n), n && A & 2048 && rc(r.alternate, r));
          break;
        default:
          Ya(i, r, m, x, n);
      }
      e = e.sibling;
    }
  }
  function Bn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          a = e,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (Bn(l, a), n & 2048 && fc(a.alternate, a));
            break;
          case 24:
            (Bn(l, a), n & 2048 && rc(a.alternate, a));
            break;
          default:
            Bn(l, a);
        }
        e = e.sibling;
      }
  }
  var qn = 8192;
  function La(t, e, l) {
    if (t.subtreeFlags & qn)
      for (t = t.child; t !== null;) (fd(t, e, l), (t = t.sibling));
  }
  function fd(t, e, l) {
    switch (t.tag) {
      case 26:
        (La(t, e, l),
          t.flags & qn &&
            t.memoizedState !== null &&
            U1(l, Xe, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        La(t, e, l);
        break;
      case 3:
      case 4:
        var a = Xe;
        ((Xe = cs(t.stateNode.containerInfo)), La(t, e, l), (Xe = a));
        break;
      case 22:
        t.memoizedState === null &&
          ((a = t.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = qn), (qn = 16777216), La(t, e, l), (qn = a))
            : La(t, e, l));
        break;
      default:
        La(t, e, l);
    }
  }
  function rd(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function Gn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ((te = a), hd(a, t));
        }
      rd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (dd(t), (t = t.sibling));
  }
  function dd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Gn(t), t.flags & 2048 && wl(9, t, t.return));
        break;
      case 3:
        Gn(t);
        break;
      case 12:
        Gn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), $i(t))
          : Gn(t);
        break;
      default:
        Gn(t);
    }
  }
  function $i(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ((te = a), hd(a, t));
        }
      rd(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (wl(8, e, e.return), $i(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), $i(e)));
          break;
        default:
          $i(e);
      }
      t = t.sibling;
    }
  }
  function hd(t, e) {
    for (; te !== null;) {
      var l = te;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          wl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Tn(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (te = a));
      else
        t: for (l = t; te !== null;) {
          a = te;
          var n = a.sibling,
            i = a.return;
          if ((ad(a), a === l)) {
            te = null;
            break t;
          }
          if (n !== null) {
            ((n.return = i), (te = n));
            break t;
          }
          te = i;
        }
    }
  }
  var Fm = {
      getCacheForType: function (t) {
        var e = ae(Xt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return ae(Xt).controller.signal;
      },
    },
    Im = typeof WeakMap == "function" ? WeakMap : Map,
    pt = 0,
    wt = null,
    st = null,
    ct = 0,
    Mt = 0,
    _e = null,
    Cl = !1,
    Xa = !1,
    dc = !1,
    dl = 0,
    qt = 0,
    Ol = 0,
    oa = 0,
    hc = 0,
    Ne = 0,
    Qa = 0,
    Yn = null,
    ye = null,
    mc = !1,
    Wi = 0,
    md = 0,
    Fi = 1 / 0,
    Ii = null,
    Dl = null,
    Jt = 0,
    Rl = null,
    Za = null,
    hl = 0,
    yc = 0,
    vc = null,
    yd = null,
    Ln = 0,
    bc = null;
  function je() {
    return (pt & 2) !== 0 && ct !== 0 ? ct & -ct : j.T !== null ? Tc() : wo();
  }
  function vd() {
    if (Ne === 0)
      if ((ct & 536870912) === 0 || ft) {
        var t = si;
        ((si <<= 1), (si & 3932160) === 0 && (si = 262144), (Ne = t));
      } else Ne = 536870912;
    return ((t = Ae.current), t !== null && (t.flags |= 32), Ne);
  }
  function ve(t, e, l) {
    (((t === wt && (Mt === 2 || Mt === 9)) || t.cancelPendingCommit !== null) &&
      (Va(t, 0), Hl(t, ct, Ne, !1)),
      on(t, l),
      ((pt & 2) === 0 || t !== wt) &&
        (t === wt &&
          ((pt & 2) === 0 && (oa |= l), qt === 4 && Hl(t, ct, Ne, !1)),
        We(t)));
  }
  function bd(t, e, l) {
    if ((pt & 6) !== 0) throw Error(u(327));
    var a = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || cn(t, e),
      n = a ? e1(t, e) : xc(t, e, !0),
      i = a;
    do {
      if (n === 0) {
        Xa && !a && Hl(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), i && !Pm(l))) {
          ((n = xc(t, e, !1)), (i = !1));
          continue;
        }
        if (n === 2) {
          if (((i = e), t.errorRecoveryDisabledLanes & i)) var r = 0;
          else
            ((r = t.pendingLanes & -536870913),
              (r = r !== 0 ? r : r & 536870912 ? 536870912 : 0));
          if (r !== 0) {
            e = r;
            t: {
              var m = t;
              n = Yn;
              var x = m.current.memoizedState.isDehydrated;
              if ((x && (Va(m, r).flags |= 256), (r = xc(m, r, !1)), r !== 2)) {
                if (dc && !x) {
                  ((m.errorRecoveryDisabledLanes |= i), (oa |= i), (n = 4));
                  break t;
                }
                ((i = ye),
                  (ye = n),
                  i !== null &&
                    (ye === null ? (ye = i) : ye.push.apply(ye, i)));
              }
              n = r;
            }
            if (((i = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Va(t, 0), Hl(t, e, 0, !0));
          break;
        }
        t: {
          switch (((a = t), (i = n), i)) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Hl(a, e, Ne, !Cl);
              break t;
            case 2:
              ye = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((e & 62914560) === e && ((n = Wi + 300 - ge()), 10 < n)) {
            if ((Hl(a, e, Ne, !Cl), ci(a, 0, !0) !== 0)) break t;
            ((hl = e),
              (a.timeoutHandle = Jd(
                pd.bind(
                  null,
                  a,
                  l,
                  ye,
                  Ii,
                  mc,
                  e,
                  Ne,
                  oa,
                  Qa,
                  Cl,
                  i,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break t;
          }
          pd(a, l, ye, Ii, mc, e, Ne, oa, Qa, Cl, i, null, -0, 0);
        }
      }
      break;
    } while (!0);
    We(t);
  }
  function pd(t, e, l, a, n, i, r, m, x, A, w, D, E, N) {
    if (
      ((t.timeoutHandle = -1),
      (D = e.subtreeFlags),
      D & 8192 || (D & 16785408) === 16785408)
    ) {
      ((D = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ie,
      }),
        fd(e, i, D));
      var G =
        (i & 62914560) === i ? Wi - ge() : (i & 4194048) === i ? md - ge() : 0;
      if (((G = k1(D, G)), G !== null)) {
        ((hl = i),
          (t.cancelPendingCommit = G(
            Ed.bind(null, t, e, i, l, a, n, r, m, x, w, D, null, E, N),
          )),
          Hl(t, i, r, !A));
        return;
      }
    }
    Ed(t, e, i, l, a, n, r, m, x);
  }
  function Pm(t) {
    for (var e = t; ;) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            i = n.getSnapshot;
          n = n.value;
          try {
            if (!Te(i(), n)) return !1;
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
  function Hl(t, e, l, a) {
    ((e &= ~hc),
      (e &= ~oa),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      a && (t.warmLanes |= e),
      (a = t.expirationTimes));
    for (var n = e; 0 < n;) {
      var i = 31 - Me(n),
        r = 1 << i;
      ((a[i] = -1), (n &= ~r));
    }
    l !== 0 && _o(t, l, e);
  }
  function Pi() {
    return (pt & 6) === 0 ? (Xn(0), !1) : !0;
  }
  function pc() {
    if (st !== null) {
      if (Mt === 0) var t = st.return;
      else ((t = st), (ll = ta = null), Ru(t), (Ua = null), (An = 0), (t = st));
      for (; t !== null;) ($r(t.alternate, t), (t = t.return));
      st = null;
    }
  }
  function Va(t, e) {
    var l = t.timeoutHandle;
    (l !== -1 && ((t.timeoutHandle = -1), x1(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (hl = 0),
      pc(),
      (wt = t),
      (st = l = tl(t.current, null)),
      (ct = e),
      (Mt = 0),
      (_e = null),
      (Cl = !1),
      (Xa = cn(t, e)),
      (dc = !1),
      (Qa = Ne = hc = oa = Ol = qt = 0),
      (ye = Yn = null),
      (mc = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a;) {
        var n = 31 - Me(a),
          i = 1 << n;
        ((e |= t[n]), (a &= ~i));
      }
    return ((dl = e), gi(), l);
  }
  function xd(t, e) {
    ((et = null),
      (j.H = Dn),
      e === Ha || e === Ni
        ? ((e = Hf()), (Mt = 3))
        : e === Mu
          ? ((e = Hf()), (Mt = 4))
          : (Mt =
              e === Wu
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (_e = e),
      st === null && ((qt = 1), Li(t, Re(e, t.current))));
  }
  function gd() {
    var t = Ae.current;
    return t === null
      ? !0
      : (ct & 4194048) === ct
        ? Be === null
        : (ct & 62914560) === ct || (ct & 536870912) !== 0
          ? t === Be
          : !1;
  }
  function Sd() {
    var t = j.H;
    return ((j.H = Dn), t === null ? Dn : t);
  }
  function Md() {
    var t = j.A;
    return ((j.A = Fm), t);
  }
  function ts() {
    ((qt = 4),
      Cl || ((ct & 4194048) !== ct && Ae.current !== null) || (Xa = !0),
      ((Ol & 134217727) === 0 && (oa & 134217727) === 0) ||
        wt === null ||
        Hl(wt, ct, Ne, !1));
  }
  function xc(t, e, l) {
    var a = pt;
    pt |= 2;
    var n = Sd(),
      i = Md();
    ((wt !== t || ct !== e) && ((Ii = null), Va(t, e)), (e = !1));
    var r = qt;
    t: do
      try {
        if (Mt !== 0 && st !== null) {
          var m = st,
            x = _e;
          switch (Mt) {
            case 8:
              (pc(), (r = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ae.current === null && (e = !0);
              var A = Mt;
              if (((Mt = 0), (_e = null), Ka(t, m, x, A), l && Xa)) {
                r = 0;
                break t;
              }
              break;
            default:
              ((A = Mt), (Mt = 0), (_e = null), Ka(t, m, x, A));
          }
        }
        (t1(), (r = qt));
        break;
      } catch (w) {
        xd(t, w);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (ll = ta = null),
      (pt = a),
      (j.H = n),
      (j.A = i),
      st === null && ((wt = null), (ct = 0), gi()),
      r
    );
  }
  function t1() {
    for (; st !== null;) Td(st);
  }
  function e1(t, e) {
    var l = pt;
    pt |= 2;
    var a = Sd(),
      n = Md();
    wt !== t || ct !== e
      ? ((Ii = null), (Fi = ge() + 500), Va(t, e))
      : (Xa = cn(t, e));
    t: do
      try {
        if (Mt !== 0 && st !== null) {
          e = st;
          var i = _e;
          e: switch (Mt) {
            case 1:
              ((Mt = 0), (_e = null), Ka(t, e, i, 1));
              break;
            case 2:
            case 9:
              if (Df(i)) {
                ((Mt = 0), (_e = null), zd(e));
                break;
              }
              ((e = function () {
                ((Mt !== 2 && Mt !== 9) || wt !== t || (Mt = 7), We(t));
              }),
                i.then(e, e));
              break t;
            case 3:
              Mt = 7;
              break t;
            case 4:
              Mt = 5;
              break t;
            case 7:
              Df(i)
                ? ((Mt = 0), (_e = null), zd(e))
                : ((Mt = 0), (_e = null), Ka(t, e, i, 7));
              break;
            case 5:
              var r = null;
              switch (st.tag) {
                case 26:
                  r = st.memoizedState;
                case 5:
                case 27:
                  var m = st;
                  if (r ? o0(r) : m.stateNode.complete) {
                    ((Mt = 0), (_e = null));
                    var x = m.sibling;
                    if (x !== null) st = x;
                    else {
                      var A = m.return;
                      A !== null ? ((st = A), es(A)) : (st = null);
                    }
                    break e;
                  }
              }
              ((Mt = 0), (_e = null), Ka(t, e, i, 5));
              break;
            case 6:
              ((Mt = 0), (_e = null), Ka(t, e, i, 6));
              break;
            case 8:
              (pc(), (qt = 6));
              break t;
            default:
              throw Error(u(462));
          }
        }
        l1();
        break;
      } catch (w) {
        xd(t, w);
      }
    while (!0);
    return (
      (ll = ta = null),
      (j.H = a),
      (j.A = n),
      (pt = l),
      st !== null ? 0 : ((wt = null), (ct = 0), gi(), qt)
    );
  }
  function l1() {
    for (; st !== null && !Ah();) Td(st);
  }
  function Td(t) {
    var e = Kr(t.alternate, t, dl);
    ((t.memoizedProps = t.pendingProps), e === null ? es(t) : (st = e));
  }
  function zd(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Yr(l, e, e.pendingProps, e.type, void 0, ct);
        break;
      case 11:
        e = Yr(l, e, e.pendingProps, e.type.render, e.ref, ct);
        break;
      case 5:
        Ru(e);
      default:
        ($r(l, e), (e = st = Mf(e, dl)), (e = Kr(l, e, dl)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? es(t) : (st = e));
  }
  function Ka(t, e, l, a) {
    ((ll = ta = null), Ru(e), (Ua = null), (An = 0));
    var n = e.return;
    try {
      if (Qm(t, n, e, l, ct)) {
        ((qt = 1), Li(t, Re(l, t.current)), (st = null));
        return;
      }
    } catch (i) {
      if (n !== null) throw ((st = n), i);
      ((qt = 1), Li(t, Re(l, t.current)), (st = null));
      return;
    }
    e.flags & 32768
      ? (ft || a === 1
          ? (t = !0)
          : Xa || (ct & 536870912) !== 0
            ? (t = !1)
            : ((Cl = t = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = Ae.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        Ad(e, t))
      : es(e);
  }
  function es(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Ad(e, Cl);
        return;
      }
      t = e.return;
      var l = Km(e.alternate, e, dl);
      if (l !== null) {
        st = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        st = e;
        return;
      }
      st = e = t;
    } while (e !== null);
    qt === 0 && (qt = 5);
  }
  function Ad(t, e) {
    do {
      var l = Jm(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (st = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        st = t;
        return;
      }
      st = t = l;
    } while (t !== null);
    ((qt = 6), (st = null));
  }
  function Ed(t, e, l, a, n, i, r, m, x) {
    t.cancelPendingCommit = null;
    do ls();
    while (Jt !== 0);
    if ((pt & 6) !== 0) throw Error(u(327));
    if (e !== null) {
      if (e === t.current) throw Error(u(177));
      if (
        ((i = e.lanes | e.childLanes),
        (i |= uu),
        Hh(t, l, i, r, m, x),
        t === wt && ((st = wt = null), (ct = 0)),
        (Za = e),
        (Rl = t),
        (hl = l),
        (yc = i),
        (vc = n),
        (yd = a),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            s1(ni, function () {
              return (Cd(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (a = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = j.T), (j.T = null), (n = k.p), (k.p = 2), (r = pt), (pt |= 4));
        try {
          $m(t, e, l);
        } finally {
          ((pt = r), (k.p = n), (j.T = a));
        }
      }
      ((Jt = 1), _d(), Nd(), jd());
    }
  }
  function _d() {
    if (Jt === 1) {
      Jt = 0;
      var t = Rl,
        e = Za,
        l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        ((l = j.T), (j.T = null));
        var a = k.p;
        k.p = 2;
        var n = pt;
        pt |= 4;
        try {
          ud(e, t);
          var i = Cc,
            r = hf(t.containerInfo),
            m = i.focusedElem,
            x = i.selectionRange;
          if (
            r !== m &&
            m &&
            m.ownerDocument &&
            df(m.ownerDocument.documentElement, m)
          ) {
            if (x !== null && lu(m)) {
              var A = x.start,
                w = x.end;
              if ((w === void 0 && (w = A), "selectionStart" in m))
                ((m.selectionStart = A),
                  (m.selectionEnd = Math.min(w, m.value.length)));
              else {
                var D = m.ownerDocument || document,
                  E = (D && D.defaultView) || window;
                if (E.getSelection) {
                  var N = E.getSelection(),
                    G = m.textContent.length,
                    K = Math.min(x.start, G),
                    Nt = x.end === void 0 ? K : Math.min(x.end, G);
                  !N.extend && K > Nt && ((r = Nt), (Nt = K), (K = r));
                  var T = rf(m, K),
                    S = rf(m, Nt);
                  if (
                    T &&
                    S &&
                    (N.rangeCount !== 1 ||
                      N.anchorNode !== T.node ||
                      N.anchorOffset !== T.offset ||
                      N.focusNode !== S.node ||
                      N.focusOffset !== S.offset)
                  ) {
                    var z = D.createRange();
                    (z.setStart(T.node, T.offset),
                      N.removeAllRanges(),
                      K > Nt
                        ? (N.addRange(z), N.extend(S.node, S.offset))
                        : (z.setEnd(S.node, S.offset), N.addRange(z)));
                  }
                }
              }
            }
            for (D = [], N = m; (N = N.parentNode);)
              N.nodeType === 1 &&
                D.push({ element: N, left: N.scrollLeft, top: N.scrollTop });
            for (
              typeof m.focus == "function" && m.focus(), m = 0;
              m < D.length;
              m++
            ) {
              var C = D[m];
              ((C.element.scrollLeft = C.left), (C.element.scrollTop = C.top));
            }
          }
          ((ms = !!wc), (Cc = wc = null));
        } finally {
          ((pt = n), (k.p = a), (j.T = l));
        }
      }
      ((t.current = e), (Jt = 2));
    }
  }
  function Nd() {
    if (Jt === 2) {
      Jt = 0;
      var t = Rl,
        e = Za,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = j.T), (j.T = null));
        var a = k.p;
        k.p = 2;
        var n = pt;
        pt |= 4;
        try {
          ld(t, e.alternate, e);
        } finally {
          ((pt = n), (k.p = a), (j.T = l));
        }
      }
      Jt = 3;
    }
  }
  function jd() {
    if (Jt === 4 || Jt === 3) {
      ((Jt = 0), Eh());
      var t = Rl,
        e = Za,
        l = hl,
        a = yd;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Jt = 5)
        : ((Jt = 0), (Za = Rl = null), wd(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (
        (n === 0 && (Dl = null),
        ks(l),
        (e = e.stateNode),
        Se && typeof Se.onCommitFiberRoot == "function")
      )
        try {
          Se.onCommitFiberRoot(un, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((e = j.T), (n = k.p), (k.p = 2), (j.T = null));
        try {
          for (var i = t.onRecoverableError, r = 0; r < a.length; r++) {
            var m = a[r];
            i(m.value, { componentStack: m.stack });
          }
        } finally {
          ((j.T = e), (k.p = n));
        }
      }
      ((hl & 3) !== 0 && ls(),
        We(t),
        (n = t.pendingLanes),
        (l & 261930) !== 0 && (n & 42) !== 0
          ? t === bc
            ? Ln++
            : ((Ln = 0), (bc = t))
          : (Ln = 0),
        Xn(0));
    }
  }
  function wd(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Tn(e)));
  }
  function ls() {
    return (_d(), Nd(), jd(), Cd());
  }
  function Cd() {
    if (Jt !== 5) return !1;
    var t = Rl,
      e = yc;
    yc = 0;
    var l = ks(hl),
      a = j.T,
      n = k.p;
    try {
      ((k.p = 32 > l ? 32 : l), (j.T = null), (l = vc), (vc = null));
      var i = Rl,
        r = hl;
      if (((Jt = 0), (Za = Rl = null), (hl = 0), (pt & 6) !== 0))
        throw Error(u(331));
      var m = pt;
      if (
        ((pt |= 4),
        dd(i.current),
        od(i, i.current, r, l),
        (pt = m),
        Xn(0, !1),
        Se && typeof Se.onPostCommitFiberRoot == "function")
      )
        try {
          Se.onPostCommitFiberRoot(un, i);
        } catch {}
      return !0;
    } finally {
      ((k.p = n), (j.T = a), wd(t, e));
    }
  }
  function Od(t, e, l) {
    ((e = Re(l, e)),
      (e = $u(t.stateNode, e, 2)),
      (t = _l(t, e, 2)),
      t !== null && (on(t, 2), We(t)));
  }
  function Tt(t, e, l) {
    if (t.tag === 3) Od(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Od(e, t, l);
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (Dl === null || !Dl.has(a)))
          ) {
            ((t = Re(l, t)),
              (l = Dr(2)),
              (a = _l(e, l, 2)),
              a !== null && (Rr(l, a, e, t), on(a, 2), We(a)));
            break;
          }
        }
        e = e.return;
      }
  }
  function gc(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Im();
      var n = new Set();
      a.set(e, n);
    } else ((n = a.get(e)), n === void 0 && ((n = new Set()), a.set(e, n)));
    n.has(l) ||
      ((dc = !0), n.add(l), (t = a1.bind(null, t, e, l)), e.then(t, t));
  }
  function a1(t, e, l) {
    var a = t.pingCache;
    (a !== null && a.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      wt === t &&
        (ct & l) === l &&
        (qt === 4 || (qt === 3 && (ct & 62914560) === ct && 300 > ge() - Wi)
          ? (pt & 2) === 0 && Va(t, 0)
          : (hc |= l),
        Qa === ct && (Qa = 0)),
      We(t));
  }
  function Dd(t, e) {
    (e === 0 && (e = Eo()), (t = Fl(t, e)), t !== null && (on(t, e), We(t)));
  }
  function n1(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), Dd(t, l));
  }
  function i1(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode,
          n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    (a !== null && a.delete(e), Dd(t, l));
  }
  function s1(t, e) {
    return Ds(t, e);
  }
  var as = null,
    Ja = null,
    Sc = !1,
    ns = !1,
    Mc = !1,
    Ul = 0;
  function We(t) {
    (t !== Ja &&
      t.next === null &&
      (Ja === null ? (as = Ja = t) : (Ja = Ja.next = t)),
      (ns = !0),
      Sc || ((Sc = !0), c1()));
  }
  function Xn(t, e) {
    if (!Mc && ns) {
      Mc = !0;
      do
        for (var l = !1, a = as; a !== null;) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var r = a.suspendedLanes,
                m = a.pingedLanes;
              ((i = (1 << (31 - Me(42 | t) + 1)) - 1),
                (i &= n & ~(r & ~m)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((l = !0), kd(a, i));
          } else
            ((i = ct),
              (i = ci(
                a,
                a === wt ? i : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || cn(a, i) || ((l = !0), kd(a, i)));
          a = a.next;
        }
      while (l);
      Mc = !1;
    }
  }
  function u1() {
    Rd();
  }
  function Rd() {
    ns = Sc = !1;
    var t = 0;
    Ul !== 0 && p1() && (t = Ul);
    for (var e = ge(), l = null, a = as; a !== null;) {
      var n = a.next,
        i = Hd(a, e);
      (i === 0
        ? ((a.next = null),
          l === null ? (as = n) : (l.next = n),
          n === null && (Ja = l))
        : ((l = a), (t !== 0 || (i & 3) !== 0) && (ns = !0)),
        (a = n));
    }
    ((Jt !== 0 && Jt !== 5) || Xn(t), Ul !== 0 && (Ul = 0));
  }
  function Hd(t, e) {
    for (
      var l = t.suspendedLanes,
        a = t.pingedLanes,
        n = t.expirationTimes,
        i = t.pendingLanes & -62914561;
      0 < i;
    ) {
      var r = 31 - Me(i),
        m = 1 << r,
        x = n[r];
      (x === -1
        ? ((m & l) === 0 || (m & a) !== 0) && (n[r] = Rh(m, e))
        : x <= e && (t.expiredLanes |= m),
        (i &= ~m));
    }
    if (
      ((e = wt),
      (l = ct),
      (l = ci(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (a = t.callbackNode),
      l === 0 ||
        (t === e && (Mt === 2 || Mt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Rs(a),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || cn(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((a !== null && Rs(a), ks(l))) {
        case 2:
        case 8:
          l = zo;
          break;
        case 32:
          l = ni;
          break;
        case 268435456:
          l = Ao;
          break;
        default:
          l = ni;
      }
      return (
        (a = Ud.bind(null, t)),
        (l = Ds(l, a)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      a !== null && a !== null && Rs(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function Ud(t, e) {
    if (Jt !== 0 && Jt !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (ls() && t.callbackNode !== l) return null;
    var a = ct;
    return (
      (a = ci(
        t,
        t === wt ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (bd(t, a, e),
          Hd(t, ge()),
          t.callbackNode != null && t.callbackNode === l
            ? Ud.bind(null, t)
            : null)
    );
  }
  function kd(t, e) {
    if (ls()) return null;
    bd(t, e, !0);
  }
  function c1() {
    g1(function () {
      (pt & 6) !== 0 ? Ds(To, u1) : Rd();
    });
  }
  function Tc() {
    if (Ul === 0) {
      var t = Da;
      (t === 0 && ((t = ii), (ii <<= 1), (ii & 261888) === 0 && (ii = 256)),
        (Ul = t));
    }
    return Ul;
  }
  function Bd(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : di("" + t);
  }
  function qd(t, e) {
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
  function o1(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = Bd((n[fe] || null).action),
        r = a.submitter;
      r &&
        ((e = (e = r[fe] || null)
          ? Bd(e.formAction)
          : r.getAttribute("formAction")),
        e !== null && ((i = e), (r = null)));
      var m = new vi("action", "action", null, a, n);
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Ul !== 0) {
                  var x = r ? qd(n, r) : new FormData(n);
                  Xu(
                    l,
                    { pending: !0, data: x, method: n.method, action: i },
                    null,
                    x,
                  );
                }
              } else
                typeof i == "function" &&
                  (m.preventDefault(),
                  (x = r ? qd(n, r) : new FormData(n)),
                  Xu(
                    l,
                    { pending: !0, data: x, method: n.method, action: i },
                    i,
                    x,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var zc = 0; zc < su.length; zc++) {
    var Ac = su[zc],
      f1 = Ac.toLowerCase(),
      r1 = Ac[0].toUpperCase() + Ac.slice(1);
    Le(f1, "on" + r1);
  }
  (Le(vf, "onAnimationEnd"),
    Le(bf, "onAnimationIteration"),
    Le(pf, "onAnimationStart"),
    Le("dblclick", "onDoubleClick"),
    Le("focusin", "onFocus"),
    Le("focusout", "onBlur"),
    Le(_m, "onTransitionRun"),
    Le(Nm, "onTransitionStart"),
    Le(jm, "onTransitionCancel"),
    Le(xf, "onTransitionEnd"),
    xa("onMouseEnter", ["mouseout", "mouseover"]),
    xa("onMouseLeave", ["mouseout", "mouseover"]),
    xa("onPointerEnter", ["pointerout", "pointerover"]),
    xa("onPointerLeave", ["pointerout", "pointerover"]),
    Kl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Kl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Kl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Kl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Kl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Kl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Qn =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    d1 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Qn),
    );
  function Gd(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l],
        n = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var r = a.length - 1; 0 <= r; r--) {
            var m = a[r],
              x = m.instance,
              A = m.currentTarget;
            if (((m = m.listener), x !== i && n.isPropagationStopped()))
              break t;
            ((i = m), (n.currentTarget = A));
            try {
              i(n);
            } catch (w) {
              xi(w);
            }
            ((n.currentTarget = null), (i = x));
          }
        else
          for (r = 0; r < a.length; r++) {
            if (
              ((m = a[r]),
              (x = m.instance),
              (A = m.currentTarget),
              (m = m.listener),
              x !== i && n.isPropagationStopped())
            )
              break t;
            ((i = m), (n.currentTarget = A));
            try {
              i(n);
            } catch (w) {
              xi(w);
            }
            ((n.currentTarget = null), (i = x));
          }
      }
    }
  }
  function ut(t, e) {
    var l = e[Bs];
    l === void 0 && (l = e[Bs] = new Set());
    var a = t + "__bubble";
    l.has(a) || (Yd(e, t, 2, !1), l.add(a));
  }
  function Ec(t, e, l) {
    var a = 0;
    (e && (a |= 4), Yd(l, t, a, e));
  }
  var is = "_reactListening" + Math.random().toString(36).slice(2);
  function _c(t) {
    if (!t[is]) {
      ((t[is] = !0),
        Do.forEach(function (l) {
          l !== "selectionchange" && (d1.has(l) || Ec(l, !1, t), Ec(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[is] || ((e[is] = !0), Ec("selectionchange", !1, e));
    }
  }
  function Yd(t, e, l, a) {
    switch (v0(e)) {
      case 2:
        var n = G1;
        break;
      case 8:
        n = Y1;
        break;
      default:
        n = Lc;
    }
    ((l = n.bind(null, e, l, t)),
      (n = void 0),
      !Ks ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: n })
          : t.addEventListener(e, l, !0)
        : n !== void 0
          ? t.addEventListener(e, l, { passive: n })
          : t.addEventListener(e, l, !1));
  }
  function Nc(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var r = a.tag;
        if (r === 3 || r === 4) {
          var m = a.stateNode.containerInfo;
          if (m === n) break;
          if (r === 4)
            for (r = a.return; r !== null;) {
              var x = r.tag;
              if ((x === 3 || x === 4) && r.stateNode.containerInfo === n)
                return;
              r = r.return;
            }
          for (; m !== null;) {
            if (((r = va(m)), r === null)) return;
            if (((x = r.tag), x === 5 || x === 6 || x === 26 || x === 27)) {
              a = i = r;
              continue t;
            }
            m = m.parentNode;
          }
        }
        a = a.return;
      }
    Zo(function () {
      var A = i,
        w = Zs(l),
        D = [];
      t: {
        var E = gf.get(t);
        if (E !== void 0) {
          var N = vi,
            G = t;
          switch (t) {
            case "keypress":
              if (mi(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = im;
              break;
            case "focusin":
              ((G = "focus"), (N = Fs));
              break;
            case "focusout":
              ((G = "blur"), (N = Fs));
              break;
            case "beforeblur":
            case "afterblur":
              N = Fs;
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
              N = Jo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = Kh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = cm;
              break;
            case vf:
            case bf:
            case pf:
              N = Wh;
              break;
            case xf:
              N = fm;
              break;
            case "scroll":
            case "scrollend":
              N = Zh;
              break;
            case "wheel":
              N = dm;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = Ih;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = Wo;
              break;
            case "toggle":
            case "beforetoggle":
              N = mm;
          }
          var K = (e & 4) !== 0,
            Nt = !K && (t === "scroll" || t === "scrollend"),
            T = K ? (E !== null ? E + "Capture" : null) : E;
          K = [];
          for (var S = A, z; S !== null;) {
            var C = S;
            if (
              ((z = C.stateNode),
              (C = C.tag),
              (C !== 5 && C !== 26 && C !== 27) ||
                z === null ||
                T === null ||
                ((C = dn(S, T)), C != null && K.push(Zn(S, C, z))),
              Nt)
            )
              break;
            S = S.return;
          }
          0 < K.length &&
            ((E = new N(E, G, null, l, w)), D.push({ event: E, listeners: K }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((E = t === "mouseover" || t === "pointerover"),
            (N = t === "mouseout" || t === "pointerout"),
            E &&
              l !== Qs &&
              (G = l.relatedTarget || l.fromElement) &&
              (va(G) || G[ya]))
          )
            break t;
          if (
            (N || E) &&
            ((E =
              w.window === w
                ? w
                : (E = w.ownerDocument)
                  ? E.defaultView || E.parentWindow
                  : window),
            N
              ? ((G = l.relatedTarget || l.toElement),
                (N = A),
                (G = G ? va(G) : null),
                G !== null &&
                  ((Nt = d(G)),
                  (K = G.tag),
                  G !== Nt || (K !== 5 && K !== 27 && K !== 6)) &&
                  (G = null))
              : ((N = null), (G = A)),
            N !== G)
          ) {
            if (
              ((K = Jo),
              (C = "onMouseLeave"),
              (T = "onMouseEnter"),
              (S = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((K = Wo),
                (C = "onPointerLeave"),
                (T = "onPointerEnter"),
                (S = "pointer")),
              (Nt = N == null ? E : rn(N)),
              (z = G == null ? E : rn(G)),
              (E = new K(C, S + "leave", N, l, w)),
              (E.target = Nt),
              (E.relatedTarget = z),
              (C = null),
              va(w) === A &&
                ((K = new K(T, S + "enter", G, l, w)),
                (K.target = z),
                (K.relatedTarget = Nt),
                (C = K)),
              (Nt = C),
              N && G)
            )
              e: {
                for (K = h1, T = N, S = G, z = 0, C = T; C; C = K(C)) z++;
                C = 0;
                for (var Z = S; Z; Z = K(Z)) C++;
                for (; 0 < z - C;) ((T = K(T)), z--);
                for (; 0 < C - z;) ((S = K(S)), C--);
                for (; z--;) {
                  if (T === S || (S !== null && T === S.alternate)) {
                    K = T;
                    break e;
                  }
                  ((T = K(T)), (S = K(S)));
                }
                K = null;
              }
            else K = null;
            (N !== null && Ld(D, E, N, K, !1),
              G !== null && Nt !== null && Ld(D, Nt, G, K, !0));
          }
        }
        t: {
          if (
            ((E = A ? rn(A) : window),
            (N = E.nodeName && E.nodeName.toLowerCase()),
            N === "select" || (N === "input" && E.type === "file"))
          )
            var yt = nf;
          else if (lf(E))
            if (sf) yt = zm;
            else {
              yt = Mm;
              var X = Sm;
            }
          else
            ((N = E.nodeName),
              !N ||
              N.toLowerCase() !== "input" ||
              (E.type !== "checkbox" && E.type !== "radio")
                ? A && Xs(A.elementType) && (yt = nf)
                : (yt = Tm));
          if (yt && (yt = yt(t, A))) {
            af(D, yt, l, w);
            break t;
          }
          (X && X(t, E, A),
            t === "focusout" &&
              A &&
              E.type === "number" &&
              A.memoizedProps.value != null &&
              Ls(E, "number", E.value));
        }
        switch (((X = A ? rn(A) : window), t)) {
          case "focusin":
            (lf(X) || X.contentEditable === "true") &&
              ((Aa = X), (au = A), (gn = null));
            break;
          case "focusout":
            gn = au = Aa = null;
            break;
          case "mousedown":
            nu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((nu = !1), mf(D, l, w));
            break;
          case "selectionchange":
            if (Em) break;
          case "keydown":
          case "keyup":
            mf(D, l, w);
        }
        var at;
        if (Ps)
          t: {
            switch (t) {
              case "compositionstart":
                var ot = "onCompositionStart";
                break t;
              case "compositionend":
                ot = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ot = "onCompositionUpdate";
                break t;
            }
            ot = void 0;
          }
        else
          za
            ? tf(t, l) && (ot = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (ot = "onCompositionStart");
        (ot &&
          (Fo &&
            l.locale !== "ko" &&
            (za || ot !== "onCompositionStart"
              ? ot === "onCompositionEnd" && za && (at = Vo())
              : ((gl = w),
                (Js = "value" in gl ? gl.value : gl.textContent),
                (za = !0))),
          (X = ss(A, ot)),
          0 < X.length &&
            ((ot = new $o(ot, t, null, l, w)),
            D.push({ event: ot, listeners: X }),
            at
              ? (ot.data = at)
              : ((at = ef(l)), at !== null && (ot.data = at)))),
          (at = vm ? bm(t, l) : pm(t, l)) &&
            ((ot = ss(A, "onBeforeInput")),
            0 < ot.length &&
              ((X = new $o("onBeforeInput", "beforeinput", null, l, w)),
              D.push({ event: X, listeners: ot }),
              (X.data = at))),
          o1(D, t, A, l, w));
      }
      Gd(D, e);
    });
  }
  function Zn(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function ss(t, e) {
    for (var l = e + "Capture", a = []; t !== null;) {
      var n = t,
        i = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          i === null ||
          ((n = dn(t, l)),
          n != null && a.unshift(Zn(t, n, i)),
          (n = dn(t, e)),
          n != null && a.push(Zn(t, n, i))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function h1(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Ld(t, e, l, a, n) {
    for (var i = e._reactName, r = []; l !== null && l !== a;) {
      var m = l,
        x = m.alternate,
        A = m.stateNode;
      if (((m = m.tag), x !== null && x === a)) break;
      ((m !== 5 && m !== 26 && m !== 27) ||
        A === null ||
        ((x = A),
        n
          ? ((A = dn(l, i)), A != null && r.unshift(Zn(l, A, x)))
          : n || ((A = dn(l, i)), A != null && r.push(Zn(l, A, x)))),
        (l = l.return));
    }
    r.length !== 0 && t.push({ event: e, listeners: r });
  }
  var m1 = /\r\n?/g,
    y1 = /\u0000|\uFFFD/g;
  function Xd(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        m1,
        `
`,
      )
      .replace(y1, "");
  }
  function Qd(t, e) {
    return ((e = Xd(e)), Xd(t) === e);
  }
  function _t(t, e, l, a, n, i) {
    switch (l) {
      case "children":
        typeof a == "string"
          ? e === "body" || (e === "textarea" && a === "") || Sa(t, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            e !== "body" &&
            Sa(t, "" + a);
        break;
      case "className":
        fi(t, "class", a);
        break;
      case "tabIndex":
        fi(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        fi(t, l, a);
        break;
      case "style":
        Xo(t, a, i);
        break;
      case "data":
        if (e !== "object") {
          fi(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        ((a = di("" + a)), t.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (l === "formAction"
              ? (e !== "input" && _t(t, e, "name", n.name, n, null),
                _t(t, e, "formEncType", n.formEncType, n, null),
                _t(t, e, "formMethod", n.formMethod, n, null),
                _t(t, e, "formTarget", n.formTarget, n, null))
              : (_t(t, e, "encType", n.encType, n, null),
                _t(t, e, "method", n.method, n, null),
                _t(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        ((a = di("" + a)), t.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (t.onclick = Ie);
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(u(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(u(60));
            t.innerHTML = l;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((l = di("" + a)),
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
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "" + a)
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
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? t.setAttribute(l, a)
            : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? t.setAttribute(l, a)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(l)
          : t.setAttribute(l, a);
        break;
      case "popover":
        (ut("beforetoggle", t), ut("toggle", t), oi(t, "popover", a));
        break;
      case "xlinkActuate":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Fe(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Fe(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Fe(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        oi(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = Xh.get(l) || l), oi(t, l, a));
    }
  }
  function jc(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        Xo(t, a, i);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(u(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(u(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? Sa(t, a)
          : (typeof a == "number" || typeof a == "bigint") && Sa(t, "" + a);
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Ie);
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
        if (!Ro.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (e = l.slice(2, n ? l.length - 7 : void 0)),
              (i = t[fe] || null),
              (i = i != null ? i[l] : null),
              typeof i == "function" && t.removeEventListener(e, i, n),
              typeof a == "function")
            ) {
              (typeof i != "function" &&
                i !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(e, a, n));
              break t;
            }
            l in t
              ? (t[l] = a)
              : a === !0
                ? t.setAttribute(l, "")
                : oi(t, l, a);
          }
    }
  }
  function ie(t, e, l) {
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
        (ut("error", t), ut("load", t));
        var a = !1,
          n = !1,
          i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var r = l[i];
            if (r != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, e));
                default:
                  _t(t, e, i, r, l, null);
              }
          }
        (n && _t(t, e, "srcSet", l.srcSet, l, null),
          a && _t(t, e, "src", l.src, l, null));
        return;
      case "input":
        ut("invalid", t);
        var m = (i = r = n = null),
          x = null,
          A = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var w = l[a];
            if (w != null)
              switch (a) {
                case "name":
                  n = w;
                  break;
                case "type":
                  r = w;
                  break;
                case "checked":
                  x = w;
                  break;
                case "defaultChecked":
                  A = w;
                  break;
                case "value":
                  i = w;
                  break;
                case "defaultValue":
                  m = w;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (w != null) throw Error(u(137, e));
                  break;
                default:
                  _t(t, e, a, w, l, null);
              }
          }
        qo(t, i, m, x, A, r, n, !1);
        return;
      case "select":
        (ut("invalid", t), (a = r = i = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((m = l[n]), m != null))
            switch (n) {
              case "value":
                i = m;
                break;
              case "defaultValue":
                r = m;
                break;
              case "multiple":
                a = m;
              default:
                _t(t, e, n, m, l, null);
            }
        ((e = i),
          (l = r),
          (t.multiple = !!a),
          e != null ? ga(t, !!a, e, !1) : l != null && ga(t, !!a, l, !0));
        return;
      case "textarea":
        (ut("invalid", t), (i = n = a = null));
        for (r in l)
          if (l.hasOwnProperty(r) && ((m = l[r]), m != null))
            switch (r) {
              case "value":
                a = m;
                break;
              case "defaultValue":
                n = m;
                break;
              case "children":
                i = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(u(91));
                break;
              default:
                _t(t, e, r, m, l, null);
            }
        Yo(t, a, n, i);
        return;
      case "option":
        for (x in l)
          l.hasOwnProperty(x) &&
            ((a = l[x]), a != null) &&
            (x === "selected"
              ? (t.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : _t(t, e, x, a, l, null));
        return;
      case "dialog":
        (ut("beforetoggle", t),
          ut("toggle", t),
          ut("cancel", t),
          ut("close", t));
        break;
      case "iframe":
      case "object":
        ut("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Qn.length; a++) ut(Qn[a], t);
        break;
      case "image":
        (ut("error", t), ut("load", t));
        break;
      case "details":
        ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (ut("error", t), ut("load", t));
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
        for (A in l)
          if (l.hasOwnProperty(A) && ((a = l[A]), a != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, e));
              default:
                _t(t, e, A, a, l, null);
            }
        return;
      default:
        if (Xs(e)) {
          for (w in l)
            l.hasOwnProperty(w) &&
              ((a = l[w]), a !== void 0 && jc(t, e, w, a, l, void 0));
          return;
        }
    }
    for (m in l)
      l.hasOwnProperty(m) && ((a = l[m]), a != null && _t(t, e, m, a, l, null));
  }
  function v1(t, e, l, a) {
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
        var n = null,
          i = null,
          r = null,
          m = null,
          x = null,
          A = null,
          w = null;
        for (N in l) {
          var D = l[N];
          if (l.hasOwnProperty(N) && D != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                x = D;
              default:
                a.hasOwnProperty(N) || _t(t, e, N, null, a, D);
            }
        }
        for (var E in a) {
          var N = a[E];
          if (((D = l[E]), a.hasOwnProperty(E) && (N != null || D != null)))
            switch (E) {
              case "type":
                i = N;
                break;
              case "name":
                n = N;
                break;
              case "checked":
                A = N;
                break;
              case "defaultChecked":
                w = N;
                break;
              case "value":
                r = N;
                break;
              case "defaultValue":
                m = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null) throw Error(u(137, e));
                break;
              default:
                N !== D && _t(t, e, E, N, a, D);
            }
        }
        Ys(t, r, m, x, A, w, i, n);
        return;
      case "select":
        N = r = m = E = null;
        for (i in l)
          if (((x = l[i]), l.hasOwnProperty(i) && x != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                N = x;
              default:
                a.hasOwnProperty(i) || _t(t, e, i, null, a, x);
            }
        for (n in a)
          if (
            ((i = a[n]),
            (x = l[n]),
            a.hasOwnProperty(n) && (i != null || x != null))
          )
            switch (n) {
              case "value":
                E = i;
                break;
              case "defaultValue":
                m = i;
                break;
              case "multiple":
                r = i;
              default:
                i !== x && _t(t, e, n, i, a, x);
            }
        ((e = m),
          (l = r),
          (a = N),
          E != null
            ? ga(t, !!l, E, !1)
            : !!a != !!l &&
              (e != null ? ga(t, !!l, e, !0) : ga(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        N = E = null;
        for (m in l)
          if (
            ((n = l[m]),
            l.hasOwnProperty(m) && n != null && !a.hasOwnProperty(m))
          )
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                _t(t, e, m, null, a, n);
            }
        for (r in a)
          if (
            ((n = a[r]),
            (i = l[r]),
            a.hasOwnProperty(r) && (n != null || i != null))
          )
            switch (r) {
              case "value":
                E = n;
                break;
              case "defaultValue":
                N = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(u(91));
                break;
              default:
                n !== i && _t(t, e, r, n, a, i);
            }
        Go(t, E, N);
        return;
      case "option":
        for (var G in l)
          ((E = l[G]),
            l.hasOwnProperty(G) &&
              E != null &&
              !a.hasOwnProperty(G) &&
              (G === "selected" ? (t.selected = !1) : _t(t, e, G, null, a, E)));
        for (x in a)
          ((E = a[x]),
            (N = l[x]),
            a.hasOwnProperty(x) &&
              E !== N &&
              (E != null || N != null) &&
              (x === "selected"
                ? (t.selected =
                    E && typeof E != "function" && typeof E != "symbol")
                : _t(t, e, x, E, a, N)));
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
        for (var K in l)
          ((E = l[K]),
            l.hasOwnProperty(K) &&
              E != null &&
              !a.hasOwnProperty(K) &&
              _t(t, e, K, null, a, E));
        for (A in a)
          if (
            ((E = a[A]),
            (N = l[A]),
            a.hasOwnProperty(A) && E !== N && (E != null || N != null))
          )
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null) throw Error(u(137, e));
                break;
              default:
                _t(t, e, A, E, a, N);
            }
        return;
      default:
        if (Xs(e)) {
          for (var Nt in l)
            ((E = l[Nt]),
              l.hasOwnProperty(Nt) &&
                E !== void 0 &&
                !a.hasOwnProperty(Nt) &&
                jc(t, e, Nt, void 0, a, E));
          for (w in a)
            ((E = a[w]),
              (N = l[w]),
              !a.hasOwnProperty(w) ||
                E === N ||
                (E === void 0 && N === void 0) ||
                jc(t, e, w, E, a, N));
          return;
        }
    }
    for (var T in l)
      ((E = l[T]),
        l.hasOwnProperty(T) &&
          E != null &&
          !a.hasOwnProperty(T) &&
          _t(t, e, T, null, a, E));
    for (D in a)
      ((E = a[D]),
        (N = l[D]),
        !a.hasOwnProperty(D) ||
          E === N ||
          (E == null && N == null) ||
          _t(t, e, D, E, a, N));
  }
  function Zd(t) {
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
  function b1() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var n = l[a],
          i = n.transferSize,
          r = n.initiatorType,
          m = n.duration;
        if (i && m && Zd(r)) {
          for (r = 0, m = n.responseEnd, a += 1; a < l.length; a++) {
            var x = l[a],
              A = x.startTime;
            if (A > m) break;
            var w = x.transferSize,
              D = x.initiatorType;
            w &&
              Zd(D) &&
              ((x = x.responseEnd), (r += w * (x < m ? 1 : (m - A) / (x - A))));
          }
          if ((--a, (e += (8 * (i + r)) / (n.duration / 1e3)), t++, 10 < t))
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
  var wc = null,
    Cc = null;
  function us(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Vd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Kd(t, e) {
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
  function Oc(t, e) {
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
  var Dc = null;
  function p1() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Dc
        ? !1
        : ((Dc = t), !0)
      : ((Dc = null), !1);
  }
  var Jd = typeof setTimeout == "function" ? setTimeout : void 0,
    x1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    $d = typeof Promise == "function" ? Promise : void 0,
    g1 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof $d < "u"
          ? function (t) {
              return $d.resolve(null).then(t).catch(S1);
            }
          : Jd;
  function S1(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function kl(t) {
    return t === "head";
  }
  function Wd(t, e) {
    var l = e,
      a = 0;
    do {
      var n = l.nextSibling;
      if ((t.removeChild(l), n && n.nodeType === 8))
        if (((l = n.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (t.removeChild(n), Ia(e));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") Vn(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), Vn(l));
          for (var i = l.firstChild; i;) {
            var r = i.nextSibling,
              m = i.nodeName;
            (i[fn] ||
              m === "SCRIPT" ||
              m === "STYLE" ||
              (m === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(i),
              (i = r));
          }
        } else l === "body" && Vn(t.ownerDocument.body);
      l = n;
    } while (l);
    Ia(e);
  }
  function Fd(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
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
        a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (t === 0) break;
          t--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || t++;
      l = a;
    } while (l);
  }
  function Rc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Rc(l), qs(l));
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
  function M1(t, e, l, a) {
    for (; t.nodeType === 1;) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[fn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((i = t.getAttribute("rel")),
                i === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== n.rel ||
                t.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((i = t.getAttribute("src")),
                (i !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  i &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i) return t;
      } else return t;
      if (((t = qe(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function T1(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = qe(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Id(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = qe(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Hc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Uc(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function z1(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading") e();
    else {
      var a = function () {
        (e(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
    }
  }
  function qe(t) {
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
  var kc = null;
  function Pd(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return qe(t.nextSibling);
          e--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function t0(t) {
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
  function e0(t, e, l) {
    switch (((e = us(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(u(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(u(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(u(454));
        return t;
      default:
        throw Error(u(451));
    }
  }
  function Vn(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    qs(t);
  }
  var Ge = new Map(),
    l0 = new Set();
  function cs(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var ml = k.d;
  k.d = { f: A1, r: E1, D: _1, C: N1, L: j1, m: w1, X: O1, S: C1, M: D1 };
  function A1() {
    var t = ml.f(),
      e = Pi();
    return t || e;
  }
  function E1(t) {
    var e = ba(t);
    e !== null && e.tag === 5 && e.type === "form" ? xr(e) : ml.r(t);
  }
  var $a = typeof document > "u" ? null : document;
  function a0(t, e, l) {
    var a = $a;
    if (a && typeof e == "string" && e) {
      var n = Oe(e);
      ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        l0.has(n) ||
          (l0.add(n),
          (t = { rel: t, crossOrigin: l, href: e }),
          a.querySelector(n) === null &&
            ((e = a.createElement("link")),
            ie(e, "link", t),
            Pt(e),
            a.head.appendChild(e))));
    }
  }
  function _1(t) {
    (ml.D(t), a0("dns-prefetch", t, null));
  }
  function N1(t, e) {
    (ml.C(t, e), a0("preconnect", t, e));
  }
  function j1(t, e, l) {
    ml.L(t, e, l);
    var a = $a;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Oe(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + Oe(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + Oe(l.imageSizes) + '"]'))
        : (n += '[href="' + Oe(t) + '"]');
      var i = n;
      switch (e) {
        case "style":
          i = Wa(t);
          break;
        case "script":
          i = Fa(t);
      }
      Ge.has(i) ||
        ((t = _(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        Ge.set(i, t),
        a.querySelector(n) !== null ||
          (e === "style" && a.querySelector(Kn(i))) ||
          (e === "script" && a.querySelector(Jn(i))) ||
          ((e = a.createElement("link")),
          ie(e, "link", t),
          Pt(e),
          a.head.appendChild(e)));
    }
  }
  function w1(t, e) {
    ml.m(t, e);
    var l = $a;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script",
        n =
          'link[rel="modulepreload"][as="' + Oe(a) + '"][href="' + Oe(t) + '"]',
        i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Fa(t);
      }
      if (
        !Ge.has(i) &&
        ((t = _({ rel: "modulepreload", href: t }, e)),
        Ge.set(i, t),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Jn(i))) return;
        }
        ((a = l.createElement("link")),
          ie(a, "link", t),
          Pt(a),
          l.head.appendChild(a));
      }
    }
  }
  function C1(t, e, l) {
    ml.S(t, e, l);
    var a = $a;
    if (a && t) {
      var n = pa(a).hoistableStyles,
        i = Wa(t);
      e = e || "default";
      var r = n.get(i);
      if (!r) {
        var m = { loading: 0, preload: null };
        if ((r = a.querySelector(Kn(i)))) m.loading = 5;
        else {
          ((t = _({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ge.get(i)) && Bc(t, l));
          var x = (r = a.createElement("link"));
          (Pt(x),
            ie(x, "link", t),
            (x._p = new Promise(function (A, w) {
              ((x.onload = A), (x.onerror = w));
            })),
            x.addEventListener("load", function () {
              m.loading |= 1;
            }),
            x.addEventListener("error", function () {
              m.loading |= 2;
            }),
            (m.loading |= 4),
            os(r, e, a));
        }
        ((r = { type: "stylesheet", instance: r, count: 1, state: m }),
          n.set(i, r));
      }
    }
  }
  function O1(t, e) {
    ml.X(t, e);
    var l = $a;
    if (l && t) {
      var a = pa(l).hoistableScripts,
        n = Fa(t),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Jn(n))),
        i ||
          ((t = _({ src: t, async: !0 }, e)),
          (e = Ge.get(n)) && qc(t, e),
          (i = l.createElement("script")),
          Pt(i),
          ie(i, "link", t),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        a.set(n, i));
    }
  }
  function D1(t, e) {
    ml.M(t, e);
    var l = $a;
    if (l && t) {
      var a = pa(l).hoistableScripts,
        n = Fa(t),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Jn(n))),
        i ||
          ((t = _({ src: t, async: !0, type: "module" }, e)),
          (e = Ge.get(n)) && qc(t, e),
          (i = l.createElement("script")),
          Pt(i),
          ie(i, "link", t),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        a.set(n, i));
    }
  }
  function n0(t, e, l, a) {
    var n = (n = nt.current) ? cs(n) : null;
    if (!n) throw Error(u(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((e = Wa(l.href)),
            (l = pa(n).hoistableStyles),
            (a = l.get(e)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              l.set(e, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = Wa(l.href);
          var i = pa(n).hoistableStyles,
            r = i.get(t);
          if (
            (r ||
              ((n = n.ownerDocument || n),
              (r = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(t, r),
              (i = n.querySelector(Kn(t))) &&
                !i._p &&
                ((r.instance = i), (r.state.loading = 5)),
              Ge.has(t) ||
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
                Ge.set(t, l),
                i || R1(n, t, l, r.state))),
            e && a === null)
          )
            throw Error(u(528, ""));
          return r;
        }
        if (e && a !== null) throw Error(u(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = Fa(l)),
              (l = pa(n).hoistableScripts),
              (a = l.get(e)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(u(444, t));
    }
  }
  function Wa(t) {
    return 'href="' + Oe(t) + '"';
  }
  function Kn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function i0(t) {
    return _({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function R1(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (a.loading = 1)
      : ((e = t.createElement("link")),
        (a.preload = e),
        e.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        ie(e, "link", l),
        Pt(e),
        t.head.appendChild(e));
  }
  function Fa(t) {
    return '[src="' + Oe(t) + '"]';
  }
  function Jn(t) {
    return "script[async]" + t;
  }
  function s0(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + Oe(l.href) + '"]');
          if (a) return ((e.instance = a), Pt(a), a);
          var n = _({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            Pt(a),
            ie(a, "style", n),
            os(a, l.precedence, t),
            (e.instance = a)
          );
        case "stylesheet":
          n = Wa(l.href);
          var i = t.querySelector(Kn(n));
          if (i) return ((e.state.loading |= 4), (e.instance = i), Pt(i), i);
          ((a = i0(l)),
            (n = Ge.get(n)) && Bc(a, n),
            (i = (t.ownerDocument || t).createElement("link")),
            Pt(i));
          var r = i;
          return (
            (r._p = new Promise(function (m, x) {
              ((r.onload = m), (r.onerror = x));
            })),
            ie(i, "link", a),
            (e.state.loading |= 4),
            os(i, l.precedence, t),
            (e.instance = i)
          );
        case "script":
          return (
            (i = Fa(l.src)),
            (n = t.querySelector(Jn(i)))
              ? ((e.instance = n), Pt(n), n)
              : ((a = l),
                (n = Ge.get(i)) && ((a = _({}, l)), qc(a, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                Pt(n),
                ie(n, "link", a),
                t.head.appendChild(n),
                (e.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(u(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((a = e.instance), (e.state.loading |= 4), os(a, l.precedence, t));
    return e.instance;
  }
  function os(t, e, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        i = n,
        r = 0;
      r < a.length;
      r++
    ) {
      var m = a[r];
      if (m.dataset.precedence === e) i = m;
      else if (i !== n) break;
    }
    i
      ? i.parentNode.insertBefore(t, i.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function Bc(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function qc(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var fs = null;
  function u0(t, e, l) {
    if (fs === null) {
      var a = new Map(),
        n = (fs = new Map());
      n.set(l, a);
    } else ((n = fs), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(t)) return a;
    for (
      a.set(t, null), l = l.getElementsByTagName(t), n = 0;
      n < l.length;
      n++
    ) {
      var i = l[n];
      if (
        !(
          i[fn] ||
          i[ee] ||
          (t === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var r = i.getAttribute(e) || "";
        r = t + r;
        var m = a.get(r);
        m ? m.push(i) : a.set(r, [i]);
      }
    }
    return a;
  }
  function c0(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function H1(t, e, l) {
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
  function o0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function U1(t, e, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var n = Wa(a.href),
          i = e.querySelector(Kn(n));
        if (i) {
          ((e = i._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = rs.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = i),
            Pt(i));
          return;
        }
        ((i = e.ownerDocument || e),
          (a = i0(a)),
          (n = Ge.get(n)) && Bc(a, n),
          (i = i.createElement("link")),
          Pt(i));
        var r = i;
        ((r._p = new Promise(function (m, x) {
          ((r.onload = m), (r.onerror = x));
        })),
          ie(i, "link", a),
          (l.instance = i));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = rs.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var Gc = 0;
  function k1(t, e) {
    return (
      t.stylesheets && t.count === 0 && hs(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var a = setTimeout(function () {
              if ((t.stylesheets && hs(t, t.stylesheets), t.unsuspend)) {
                var i = t.unsuspend;
                ((t.unsuspend = null), i());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Gc === 0 && (Gc = 62500 * b1());
            var n = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && hs(t, t.stylesheets), t.unsuspend))
                ) {
                  var i = t.unsuspend;
                  ((t.unsuspend = null), i());
                }
              },
              (t.imgBytes > Gc ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = l),
              function () {
                ((t.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function rs() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) hs(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var ds = null;
  function hs(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (ds = new Map()),
        e.forEach(B1, t),
        (ds = null),
        rs.call(t)));
  }
  function B1(t, e) {
    if (!(e.state.loading & 4)) {
      var l = ds.get(t);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), ds.set(t, l));
        for (
          var n = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < n.length;
          i++
        ) {
          var r = n[i];
          (r.nodeName === "LINK" || r.getAttribute("media") !== "not all") &&
            (l.set(r.dataset.precedence, r), (a = r));
        }
        a && l.set(null, a);
      }
      ((n = e.instance),
        (r = n.getAttribute("data-precedence")),
        (i = l.get(r) || a),
        i === a && l.set(null, n),
        l.set(r, n),
        this.count++,
        (a = rs.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        i
          ? i.parentNode.insertBefore(n, i.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(n, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var $n = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: R,
    _currentValue2: R,
    _threadCount: 0,
  };
  function q1(t, e, l, a, n, i, r, m, x) {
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
      (this.expirationTimes = Hs(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Hs(0)),
      (this.hiddenUpdates = Hs(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = i),
      (this.onRecoverableError = r),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = x),
      (this.incompleteTransitions = new Map()));
  }
  function f0(t, e, l, a, n, i, r, m, x, A, w, D) {
    return (
      (t = new q1(t, e, l, r, x, A, w, D, m)),
      (e = 1),
      i === !0 && (e |= 24),
      (i = ze(3, null, null, e)),
      (t.current = i),
      (i.stateNode = t),
      (e = xu()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (i.memoizedState = { element: a, isDehydrated: l, cache: e }),
      Tu(i),
      t
    );
  }
  function r0(t) {
    return t ? ((t = Na), t) : Na;
  }
  function d0(t, e, l, a, n, i) {
    ((n = r0(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = El(e)),
      (a.payload = { element: l }),
      (i = i === void 0 ? null : i),
      i !== null && (a.callback = i),
      (l = _l(t, a, e)),
      l !== null && (ve(l, t, e), _n(l, t, e)));
  }
  function h0(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Yc(t, e) {
    (h0(t, e), (t = t.alternate) && h0(t, e));
  }
  function m0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Fl(t, 67108864);
      (e !== null && ve(e, t, 67108864), Yc(t, 67108864));
    }
  }
  function y0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = je();
      e = Us(e);
      var l = Fl(t, e);
      (l !== null && ve(l, t, e), Yc(t, e));
    }
  }
  var ms = !0;
  function G1(t, e, l, a) {
    var n = j.T;
    j.T = null;
    var i = k.p;
    try {
      ((k.p = 2), Lc(t, e, l, a));
    } finally {
      ((k.p = i), (j.T = n));
    }
  }
  function Y1(t, e, l, a) {
    var n = j.T;
    j.T = null;
    var i = k.p;
    try {
      ((k.p = 8), Lc(t, e, l, a));
    } finally {
      ((k.p = i), (j.T = n));
    }
  }
  function Lc(t, e, l, a) {
    if (ms) {
      var n = Xc(a);
      if (n === null) (Nc(t, e, a, ys, l), b0(t, a));
      else if (X1(n, t, e, l, a)) a.stopPropagation();
      else if ((b0(t, a), e & 4 && -1 < L1.indexOf(t))) {
        for (; n !== null;) {
          var i = ba(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var r = Vl(i.pendingLanes);
                  if (r !== 0) {
                    var m = i;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; r;) {
                      var x = 1 << (31 - Me(r));
                      ((m.entanglements[1] |= x), (r &= ~x));
                    }
                    (We(i), (pt & 6) === 0 && ((Fi = ge() + 500), Xn(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((m = Fl(i, 2)), m !== null && ve(m, i, 2), Pi(), Yc(i, 2));
            }
          if (((i = Xc(a)), i === null && Nc(t, e, a, ys, l), i === n)) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else Nc(t, e, a, null, l);
    }
  }
  function Xc(t) {
    return ((t = Zs(t)), Qc(t));
  }
  var ys = null;
  function Qc(t) {
    if (((ys = null), (t = va(t)), t !== null)) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = y(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = h(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((ys = t), null);
  }
  function v0(t) {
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
        switch (_h()) {
          case To:
            return 2;
          case zo:
            return 8;
          case ni:
          case Nh:
            return 32;
          case Ao:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Zc = !1,
    Bl = null,
    ql = null,
    Gl = null,
    Wn = new Map(),
    Fn = new Map(),
    Yl = [],
    L1 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function b0(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Bl = null;
        break;
      case "dragenter":
      case "dragleave":
        ql = null;
        break;
      case "mouseover":
      case "mouseout":
        Gl = null;
        break;
      case "pointerover":
      case "pointerout":
        Wn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fn.delete(e.pointerId);
    }
  }
  function In(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: i,
          targetContainers: [n],
        }),
        e !== null && ((e = ba(e)), e !== null && m0(e)),
        t)
      : ((t.eventSystemFlags |= a),
        (e = t.targetContainers),
        n !== null && e.indexOf(n) === -1 && e.push(n),
        t);
  }
  function X1(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ((Bl = In(Bl, t, e, l, a, n)), !0);
      case "dragenter":
        return ((ql = In(ql, t, e, l, a, n)), !0);
      case "mouseover":
        return ((Gl = In(Gl, t, e, l, a, n)), !0);
      case "pointerover":
        var i = n.pointerId;
        return (Wn.set(i, In(Wn.get(i) || null, t, e, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (i = n.pointerId),
          Fn.set(i, In(Fn.get(i) || null, t, e, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function p0(t) {
    var e = va(t.target);
    if (e !== null) {
      var l = d(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = y(l)), e !== null)) {
            ((t.blockedOn = e),
              Co(t.priority, function () {
                y0(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = h(l)), e !== null)) {
            ((t.blockedOn = e),
              Co(t.priority, function () {
                y0(l);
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
  function vs(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Xc(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((Qs = a), l.target.dispatchEvent(a), (Qs = null));
      } else return ((e = ba(l)), e !== null && m0(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function x0(t, e, l) {
    vs(t) && l.delete(e);
  }
  function Q1() {
    ((Zc = !1),
      Bl !== null && vs(Bl) && (Bl = null),
      ql !== null && vs(ql) && (ql = null),
      Gl !== null && vs(Gl) && (Gl = null),
      Wn.forEach(x0),
      Fn.forEach(x0));
  }
  function bs(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Zc ||
        ((Zc = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, Q1)));
  }
  var ps = null;
  function g0(t) {
    ps !== t &&
      ((ps = t),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        ps === t && (ps = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            a = t[e + 1],
            n = t[e + 2];
          if (typeof a != "function") {
            if (Qc(a || l) === null) continue;
            break;
          }
          var i = ba(l);
          i !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Xu(i, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function Ia(t) {
    function e(x) {
      return bs(x, t);
    }
    (Bl !== null && bs(Bl, t),
      ql !== null && bs(ql, t),
      Gl !== null && bs(Gl, t),
      Wn.forEach(e),
      Fn.forEach(e));
    for (var l = 0; l < Yl.length; l++) {
      var a = Yl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Yl.length && ((l = Yl[0]), l.blockedOn === null);)
      (p0(l), l.blockedOn === null && Yl.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          i = l[a + 1],
          r = n[fe] || null;
        if (typeof i == "function") r || g0(l);
        else if (r) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (((n = i), (r = i[fe] || null))) m = r.formAction;
            else if (Qc(n) !== null) continue;
          } else m = r.action;
          (typeof m == "function" ? (l[a + 1] = m) : (l.splice(a, 3), (a -= 3)),
            g0(l));
        }
      }
  }
  function S0() {
    function t(i) {
      i.canIntercept &&
        i.info === "react-transition" &&
        i.intercept({
          handler: function () {
            return new Promise(function (r) {
              return (n = r);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i &&
          i.url != null &&
          navigation.navigate(i.url, {
            state: i.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function Vc(t) {
    this._internalRoot = t;
  }
  ((xs.prototype.render = Vc.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(u(409));
      var l = e.current,
        a = je();
      d0(l, a, t, e, null, null);
    }),
    (xs.prototype.unmount = Vc.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (d0(t.current, 2, null, t, null, null), Pi(), (e[ya] = null));
        }
      }));
  function xs(t) {
    this._internalRoot = t;
  }
  xs.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = wo();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Yl.length && e !== 0 && e < Yl[l].priority; l++);
      (Yl.splice(l, 0, t), l === 0 && p0(t));
    }
  };
  var M0 = s.version;
  if (M0 !== "19.2.6") throw Error(u(527, M0, "19.2.6"));
  k.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(u(188))
        : ((t = Object.keys(t).join(",")), Error(u(268, t)));
    return (
      (t = v(e)),
      (t = t !== null ? g(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Z1 = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: j,
    reconcilerVersion: "19.2.6",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gs.isDisabled && gs.supportsFiber)
      try {
        ((un = gs.inject(Z1)), (Se = gs));
      } catch {}
  }
  return (
    (ti.createRoot = function (t, e) {
      if (!f(t)) throw Error(u(299));
      var l = !1,
        a = "",
        n = jr,
        i = wr,
        r = Cr;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (r = e.onRecoverableError)),
        (e = f0(t, 1, !1, null, null, l, a, null, n, i, r, S0)),
        (t[ya] = e.current),
        _c(t),
        new Vc(e)
      );
    }),
    (ti.hydrateRoot = function (t, e, l) {
      if (!f(t)) throw Error(u(299));
      var a = !1,
        n = "",
        i = jr,
        r = wr,
        m = Cr,
        x = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (i = l.onUncaughtError),
          l.onCaughtError !== void 0 && (r = l.onCaughtError),
          l.onRecoverableError !== void 0 && (m = l.onRecoverableError),
          l.formState !== void 0 && (x = l.formState)),
        (e = f0(t, 1, !0, e, l ?? null, a, n, x, i, r, m, S0)),
        (e.context = r0(null)),
        (l = e.current),
        (a = je()),
        (a = Us(a)),
        (n = El(a)),
        (n.callback = null),
        _l(l, n, a),
        (l = a),
        (e.current.lanes = l),
        on(e, l),
        We(e),
        (t[ya] = e.current),
        _c(t),
        new xs(e)
      );
    }),
    (ti.version = "19.2.6"),
    ti
  );
}
var O0;
function ey() {
  if (O0) return $c.exports;
  O0 = 1;
  function c() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (s) {
        console.error(s);
      }
  }
  return (c(), ($c.exports = ty()), $c.exports);
}
var ly = ey();
const D0 = [
    {
      id: "atk",
      name: "Атака",
      icon: "⚔️",
      color: "#ff5d73",
      desc: "Урон, скорострельность, криты",
    },
    {
      id: "def",
      name: "Защита",
      icon: "🛡️",
      color: "#4cc9f0",
      desc: "Корпус, щиты, ремонт",
    },
    {
      id: "eco",
      name: "Добыча",
      icon: "💎",
      color: "#ffd166",
      desc: "Осколки, опыт, удача",
    },
  ],
  be = (c) => `${Math.round(c * 100)}%`,
  Ns = [
    {
      id: "m_dmg",
      branch: "atk",
      name: "Плазменный заряд",
      icon: "💥",
      max: 25,
      base: 15,
      growth: 1.27,
      req: 0,
      per: 0.08,
      fmt: (c) => `+${be(c)} урона`,
    },
    {
      id: "m_rate",
      branch: "atk",
      name: "Разгон затвора",
      icon: "⚡",
      max: 20,
      base: 25,
      growth: 1.29,
      req: 0,
      per: 0.04,
      fmt: (c) => `+${be(c)} скорострельности`,
    },
    {
      id: "m_crit",
      branch: "atk",
      name: "Тактический прицел",
      icon: "🎯",
      max: 15,
      base: 45,
      growth: 1.3,
      req: 4,
      per: 0.02,
      fmt: (c) => `+${be(c)} шанс крита`,
    },
    {
      id: "m_critd",
      branch: "atk",
      name: "Резонатор",
      icon: "✴️",
      max: 15,
      base: 70,
      growth: 1.3,
      req: 8,
      per: 0.1,
      fmt: (c) => `+${be(c)} урон крита`,
    },
    {
      id: "m_gun",
      branch: "atk",
      name: "Второй ствол",
      icon: "🔫",
      max: 2,
      base: 600,
      growth: 5,
      req: 14,
      per: 1,
      fmt: (c) => `+${c} ствол на старте`,
    },
    {
      id: "m_hp",
      branch: "def",
      name: "Прочная обшивка",
      icon: "🧱",
      max: 25,
      base: 15,
      growth: 1.27,
      req: 0,
      per: 10,
      fmt: (c) => `+${c} макс. HP`,
    },
    {
      id: "m_regen",
      branch: "def",
      name: "Ремонтный дрон",
      icon: "🔧",
      max: 15,
      base: 40,
      growth: 1.3,
      req: 3,
      per: 0.15,
      fmt: (c) => `+${c.toFixed(2)} HP/с`,
    },
    {
      id: "m_armor",
      branch: "def",
      name: "Ионная броня",
      icon: "🛡️",
      max: 15,
      base: 55,
      growth: 1.3,
      req: 6,
      per: 0.02,
      fmt: (c) => `−${be(c)} получаемого урона`,
    },
    {
      id: "m_shield",
      branch: "def",
      name: "Силовое поле",
      icon: "🔵",
      max: 3,
      base: 350,
      growth: 3.2,
      req: 10,
      per: 1,
      fmt: (c) => `+${c} щит на старте`,
    },
    {
      id: "m_revive",
      branch: "def",
      name: "Феникс",
      icon: "🔥",
      max: 1,
      base: 1800,
      growth: 1,
      req: 16,
      per: 1,
      fmt: (c) => (c ? "1 воскрешение за забег" : "Нет воскрешения"),
    },
    {
      id: "m_shards",
      branch: "eco",
      name: "Мародёр",
      icon: "💰",
      max: 25,
      base: 20,
      growth: 1.27,
      req: 0,
      per: 0.07,
      fmt: (c) => `+${be(c)} осколков`,
    },
    {
      id: "m_xp",
      branch: "eco",
      name: "Наставник",
      icon: "📘",
      max: 20,
      base: 35,
      growth: 1.3,
      req: 3,
      per: 0.05,
      fmt: (c) => `+${be(c)} опыта`,
    },
    {
      id: "m_magnet",
      branch: "eco",
      name: "Гравитационный захват",
      icon: "🧲",
      max: 15,
      base: 30,
      growth: 1.28,
      req: 3,
      per: 0.08,
      fmt: (c) => `+${be(c)} радиус сбора`,
    },
    {
      id: "m_start",
      branch: "eco",
      name: "Ускоренный старт",
      icon: "🚀",
      max: 5,
      base: 220,
      growth: 2.3,
      req: 8,
      per: 1,
      fmt: (c) => `+${c} ур. на старте`,
    },
    {
      id: "m_luck",
      branch: "eco",
      name: "Удача",
      icon: "🍀",
      max: 10,
      base: 120,
      growth: 1.4,
      req: 12,
      per: 0.03,
      fmt: (c) => `+${be(c)} шанс редких карт`,
    },
  ],
  po = Object.fromEntries(Ns.map((c) => [c.id, c])),
  W0 = [
    {
      id: "c_dmg",
      name: "Сила предков",
      icon: "🔱",
      max: 20,
      base: 1,
      growth: 1.28,
      per: 0.12,
      fmt: (c) => `+${be(c)} урона`,
    },
    {
      id: "c_hp",
      name: "Живучесть",
      icon: "❤️",
      max: 20,
      base: 1,
      growth: 1.28,
      per: 0.12,
      fmt: (c) => `+${be(c)} макс. HP`,
    },
    {
      id: "c_shards",
      name: "Алчность",
      icon: "🪙",
      max: 20,
      base: 1,
      growth: 1.28,
      per: 0.2,
      fmt: (c) => `+${be(c)} осколков`,
    },
    {
      id: "c_xp",
      name: "Мудрость",
      icon: "🧠",
      max: 15,
      base: 1,
      growth: 1.3,
      per: 0.08,
      fmt: (c) => `+${be(c)} опыта`,
    },
    {
      id: "c_keep",
      name: "Сейф",
      icon: "🏦",
      max: 10,
      base: 2,
      growth: 1.35,
      per: 0.04,
      fmt: (c) => `${be(c)} осколков сохраняется`,
    },
    {
      id: "c_reroll",
      name: "Переброс",
      icon: "🎲",
      max: 3,
      base: 3,
      growth: 2,
      per: 1,
      fmt: (c) => `+${c} переброса карт за забег`,
    },
    {
      id: "c_choice",
      name: "Расширенный выбор",
      icon: "🃏",
      max: 1,
      base: 12,
      growth: 1,
      per: 1,
      fmt: (c) => (c ? "4 карты на выбор" : "3 карты на выбор"),
    },
  ],
  js = Object.fromEntries(W0.map((c) => [c.id, c]));
function F0(c, s) {
  return Math.round(c.base * Math.pow(c.growth, s));
}
function I0(c, s) {
  return Math.max(1, Math.ceil(c.base * Math.pow(c.growth, s)));
}
const As = [
    {
      id: "guardian",
      name: "Страж",
      desc: "Сбалансированный корабль. Хорош для старта.",
      hue: 195,
      hp: 1,
      dmg: 1,
      rate: 1,
      crit: 0,
      armor: 0,
      start: {},
      cost: {},
    },
    {
      id: "hawk",
      name: "Ястреб",
      desc: "Очень быстрая стрельба, но хрупкий корпус.",
      hue: 28,
      hp: 0.75,
      dmg: 0.88,
      rate: 1.4,
      crit: 0.05,
      armor: 0,
      start: {},
      cost: { shards: 700 },
    },
    {
      id: "titan",
      name: "Титан",
      desc: "Тяжёлая броня и мощные, но редкие выстрелы.",
      hue: 140,
      hp: 1.7,
      dmg: 1.45,
      rate: 0.78,
      crit: 0,
      armor: 0.1,
      start: {},
      cost: { shards: 3500 },
    },
    {
      id: "phantom",
      name: "Призрак",
      desc: "Криты и 2 орбитальных клинка с самого старта.",
      hue: 275,
      hp: 0.85,
      dmg: 1.05,
      rate: 1.05,
      crit: 0.14,
      armor: 0,
      start: { orbit: 2 },
      cost: { cores: 4 },
    },
    {
      id: "tesla",
      name: "Тесла",
      desc: "Стартует с цепной молнией. Любит толпы.",
      hue: 58,
      hp: 1,
      dmg: 0.95,
      rate: 1,
      crit: 0,
      armor: 0,
      start: { chain: 2 },
      cost: { cores: 8 },
    },
    {
      id: "herald",
      name: "Вестник",
      desc: "Начинает с ракетами и повышенным запасом HP.",
      hue: 335,
      hp: 1.15,
      dmg: 1,
      rate: 0.95,
      crit: 0.04,
      armor: 0.05,
      start: { missile: 2 },
      cost: { cores: 15 },
    },
  ],
  Es = Object.fromEntries(As.map((c) => [c.id, c])),
  Pa = (c) => ({
    enemyHp: 1,
    enemySpeed: 1,
    spawn: 1,
    xp: 1,
    shards: 1,
    playerHp: 1,
    playerDmg: 1,
    magnet: 1,
    rocks: 0,
    ...c,
  }),
  Pc = [
    Pa({
      id: "calm",
      name: "Тихий сектор",
      icon: "🌌",
      desc: "Без особенностей",
      weight: 2,
    }),
    Pa({
      id: "rain",
      name: "Метеоритный дождь",
      icon: "☄️",
      desc: "Много астероидов, больше опыта",
      weight: 1,
      rocks: 1,
      xp: 1.25,
    }),
    Pa({
      id: "gold",
      name: "Золотая лихорадка",
      icon: "💰",
      desc: "Осколков ×1.5, враги крепче",
      weight: 1,
      shards: 1.5,
      enemyHp: 1.25,
    }),
    Pa({
      id: "swarm",
      name: "Быстрый рой",
      icon: "🐝",
      desc: "Врагов больше и они быстрее, опыта ×1.3",
      weight: 1,
      enemySpeed: 1.2,
      spawn: 1.35,
      xp: 1.3,
    }),
    Pa({
      id: "brittle",
      name: "Хрупкий корпус",
      icon: "🔩",
      desc: "HP −30%, урон +35%",
      weight: 1,
      playerHp: 0.7,
      playerDmg: 1.35,
    }),
    Pa({
      id: "storm",
      name: "Магнитная буря",
      icon: "🧲",
      desc: "Радиус сбора ×2, враги крепче на 10%",
      weight: 1,
      magnet: 2,
      enemyHp: 1.1,
    }),
  ],
  oo = [
    { id: 0, name: "Обычная", mult: 1, color: "#9fb3c8" },
    { id: 1, name: "Редкая", mult: 1.6, color: "#4cc9f0" },
    { id: 2, name: "Эпическая", mult: 2.5, color: "#d67bff" },
  ],
  Ze = Math.round,
  P0 = [
    {
      id: "dmg",
      name: "Усиленные заряды",
      icon: "💥",
      cat: "atk",
      max: 10,
      weight: 10,
      desc: (c) => `+${Ze(12 * c)}% урона`,
      apply: (c, s) => {
        c.dmgMul *= 1 + 0.12 * s;
      },
    },
    {
      id: "rate",
      name: "Ускоритель",
      icon: "⚡",
      cat: "atk",
      max: 10,
      weight: 10,
      desc: (c) => `+${Ze(10 * c)}% скорострельности`,
      apply: (c, s) => {
        c.rateMul *= 1 + 0.1 * s;
      },
    },
    {
      id: "gun",
      name: "Дополнительный ствол",
      icon: "🔫",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 6,
      desc: () => "+1 снаряд за выстрел",
      apply: (c) => {
        c.guns += 1;
      },
    },
    {
      id: "pierce",
      name: "Бронебойные",
      icon: "🏹",
      cat: "atk",
      max: 4,
      fixed: !0,
      weight: 6,
      desc: () => "Пули пробивают +1 врага",
      apply: (c) => {
        c.pierce += 1;
      },
    },
    {
      id: "crit",
      name: "Меткость",
      icon: "🎯",
      cat: "atk",
      max: 6,
      weight: 7,
      desc: (c) => `+${Ze(7 * c)}% шанс крита`,
      apply: (c, s) => {
        c.crit += 0.07 * s;
      },
    },
    {
      id: "critd",
      name: "Смертельный удар",
      icon: "☠️",
      cat: "atk",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(25 * c)}% урон крита`,
      apply: (c, s) => {
        c.critMul += 0.25 * s;
      },
    },
    {
      id: "missile",
      name: "Рой ракет",
      icon: "🚀",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 6,
      desc: (c, s) =>
        `Залп ${s + 1} ракет каждые ${(3.4 - 0.3 * s).toFixed(1)}с`,
      apply: (c, s, o) => {
        c.missile = o;
      },
    },
    {
      id: "chain",
      name: "Цепная молния",
      icon: "🌩️",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 6,
      desc: (c, s) => `Молния: ${Ze(15 + 7 * s)}% шанс, ${s + 1} прыжков`,
      apply: (c, s, o) => {
        c.chain = o;
      },
    },
    {
      id: "orbit",
      name: "Орбитальные клинки",
      icon: "🌀",
      cat: "atk",
      max: 6,
      fixed: !0,
      weight: 6,
      desc: (c, s) => `Клинков вокруг корабля: ${s}`,
      apply: (c, s, o) => {
        c.orbit = o;
      },
    },
    {
      id: "nova",
      name: "Импульс",
      icon: "🌟",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 5,
      desc: (c, s) =>
        `Взрыв каждые ${(7.5 - 0.8 * s).toFixed(1)}с, чистит снаряды`,
      apply: (c, s, o) => {
        c.nova = o;
      },
    },
    {
      id: "slow",
      name: "Криопули",
      icon: "❄️",
      cat: "atk",
      max: 3,
      fixed: !0,
      weight: 5,
      desc: (c, s) => `Пули замедляют врагов на ${20 * s}%`,
      apply: (c, s, o) => {
        c.slow = o;
      },
    },
    {
      id: "explode",
      name: "Взрывчатка",
      icon: "🧨",
      cat: "atk",
      max: 4,
      fixed: !0,
      weight: 5,
      desc: (c, s) => `Пули взрываются (радиус ${45 + 10 * s})`,
      apply: (c, s, o) => {
        c.explode = o;
      },
    },
    {
      id: "hp",
      name: "Бронепластина",
      icon: "❤️",
      cat: "def",
      max: 8,
      weight: 9,
      desc: (c) => `+${Ze(20 * c)} макс. HP и лечение`,
      apply: (c, s) => {
        const o = Ze(20 * s);
        ((c.maxHp += o), (c.hp = Math.min(c.maxHp, c.hp + o)));
      },
    },
    {
      id: "regen",
      name: "Наноремонт",
      icon: "🩹",
      cat: "def",
      max: 6,
      weight: 6,
      desc: (c) => `+${(0.7 * c).toFixed(1)} HP/с`,
      apply: (c, s) => {
        c.regen += 0.7 * s;
      },
    },
    {
      id: "shield",
      name: "Энергощит",
      icon: "🔵",
      cat: "def",
      max: 4,
      fixed: !0,
      weight: 6,
      desc: () => "+1 щит (блок удара, восстанавливается)",
      apply: (c) => {
        ((c.shieldMax += 1), (c.shields += 1));
      },
    },
    {
      id: "armor",
      name: "Укрепление",
      icon: "🛡️",
      cat: "def",
      max: 6,
      weight: 6,
      desc: (c) => `−${Ze(6 * c)}% получаемого урона`,
      apply: (c, s) => {
        c.armor = Math.min(0.75, c.armor + 0.06 * s);
      },
    },
    {
      id: "vamp",
      name: "Вампиризм",
      icon: "🩸",
      cat: "def",
      max: 5,
      weight: 5,
      desc: (c) => `+${(0.3 * c).toFixed(1)} HP за убийство`,
      apply: (c, s) => {
        c.vamp += 0.3 * s;
      },
    },
    {
      id: "heal",
      name: "Аптечка",
      icon: "💊",
      cat: "def",
      max: 999,
      fixed: !0,
      weight: 4,
      desc: () => "Восстановить 40% HP",
      apply: (c) => {
        c.hp = Math.min(c.maxHp, c.hp + c.maxHp * 0.4);
      },
    },
    {
      id: "magnet",
      name: "Магнит",
      icon: "🧲",
      cat: "tech",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(35 * c)}% радиус сбора`,
      apply: (c, s) => {
        c.magnet *= 1 + 0.35 * s;
      },
    },
    {
      id: "xp",
      name: "Обучение",
      icon: "📘",
      cat: "tech",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(12 * c)}% опыта`,
      apply: (c, s) => {
        c.xpMul *= 1 + 0.12 * s;
      },
    },
    {
      id: "loot",
      name: "Сборщик",
      icon: "💎",
      cat: "tech",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(15 * c)}% осколков`,
      apply: (c, s) => {
        c.shardMul *= 1 + 0.15 * s;
      },
    },
  ],
  ha = Object.fromEntries(P0.map((c) => [c.id, c])),
  ay = { atk: "#ff5d73", def: "#4cc9f0", tech: "#ffd166" },
  ny = { atk: "Оружие", def: "Защита", tech: "Тех" },
  th = "zvezdny-razlom-save-v1",
  eh = "zvezdny-razlom",
  lh = 1;
function xo() {
  return {
    shards: 0,
    cores: 0,
    meta: {},
    perks: {},
    ships: ["guardian"],
    ship: "guardian",
    diff: 1,
    maxDiff: 1,
    rebirths: 0,
    cycleBest: 0,
    bestWave: 0,
    stats: { runs: 0, kills: 0, bosses: 0, time: 0, shardsTotal: 0 },
    settings: { sound: !0, vibe: !0, quality: 0 },
    savedAt: Date.now(),
  };
}
const oe = (c, s, o = 0, u = 1e15) => {
  const f = typeof c == "number" && Number.isFinite(c) ? c : s;
  return Math.min(u, Math.max(o, f));
};
function R0(c, s) {
  const o = {};
  if (c && typeof c == "object")
    for (const [u, f] of Object.entries(c)) {
      const d = s[u];
      d && (o[u] = Math.floor(oe(f, 0, 0, d.max)));
    }
  return o;
}
function ah(c) {
  if (!c || typeof c != "object") return null;
  const s = c,
    o = xo(),
    u = Array.isArray(s.ships)
      ? s.ships.filter((b) => typeof b == "string" && Es[b])
      : [];
  u.includes("guardian") || u.unshift("guardian");
  const f =
      typeof s.ship == "string" && u.includes(s.ship) ? s.ship : "guardian",
    d = Math.floor(oe(s.maxDiff, 1, 1, 10)),
    y = s.stats && typeof s.stats == "object" ? s.stats : {},
    h = s.settings && typeof s.settings == "object" ? s.settings : {};
  return {
    shards: Math.floor(oe(s.shards, 0)),
    cores: Math.floor(oe(s.cores, 0)),
    meta: R0(s.meta, po),
    perks: R0(s.perks, js),
    ships: Array.from(new Set(u)),
    ship: f,
    diff: Math.floor(oe(s.diff, 1, 1, d)),
    maxDiff: d,
    rebirths: Math.floor(oe(s.rebirths, 0)),
    cycleBest: Math.floor(oe(s.cycleBest, 0, 0, 9999)),
    bestWave: Math.floor(oe(s.bestWave, 0, 0, 9999)),
    stats: {
      runs: Math.floor(oe(y.runs, 0)),
      kills: Math.floor(oe(y.kills, 0)),
      bosses: Math.floor(oe(y.bosses, 0)),
      time: Math.floor(oe(y.time, 0)),
      shardsTotal: Math.floor(oe(y.shardsTotal, 0)),
    },
    settings: {
      sound: h.sound !== !1,
      vibe: h.vibe !== !1,
      quality: Math.floor(oe(h.quality, 0, 0, 2)),
    },
    savedAt: oe(s.savedAt, o.savedAt),
  };
}
function iy() {
  try {
    const c = localStorage.getItem(th);
    if (c) {
      const s = ah(JSON.parse(c));
      if (s) return s;
    }
  } catch {}
  return xo();
}
function H0(c) {
  try {
    localStorage.setItem(th, JSON.stringify({ ...c, savedAt: Date.now() }));
  } catch {}
}
function nh(c) {
  let s = 2166136261;
  for (let o = 0; o < c.length; o++)
    ((s ^= c.charCodeAt(o)), (s = Math.imul(s, 16777619)));
  return (s >>> 0).toString(16);
}
function sy(c) {
  const s = JSON.stringify({ ...c, savedAt: Date.now() }),
    o = JSON.stringify(
      { game: eh, version: lh, sum: nh(s), data: JSON.parse(s) },
      null,
      1,
    ),
    u = new Date(),
    f = (v) => String(v).padStart(2, "0"),
    d = `zvezdny-razlom_${u.getFullYear()}-${f(u.getMonth() + 1)}-${f(u.getDate())}_${f(u.getHours())}-${f(u.getMinutes())}.json`,
    y = new Blob([o], { type: "application/json" }),
    h = URL.createObjectURL(y),
    b = document.createElement("a");
  return (
    (b.href = h),
    (b.download = d),
    document.body.appendChild(b),
    b.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(h), b.remove());
    }, 1500),
    d
  );
}
async function uy(c) {
  if (c.size > 2e6) throw new Error("Файл слишком большой");
  const s = await c.text();
  let o;
  try {
    o = JSON.parse(s);
  } catch {
    throw new Error("Файл не является сохранением (ошибка чтения)");
  }
  if (!o || o.game !== eh || !o.data)
    throw new Error("Это не файл сохранения «Звёздного разлома»");
  if (typeof o.version == "number" && o.version > lh)
    throw new Error("Сохранение создано в более новой версии игры");
  if (o.sum !== nh(JSON.stringify(o.data)))
    throw new Error("Файл повреждён или изменён");
  const u = ah(o.data);
  if (!u) throw new Error("Данные сохранения некорректны");
  return u;
}
class cy {
  ctx = null;
  master = null;
  noise = null;
  enabled = !0;
  last = {};
  pitch = 0;
  pitchT = 0;
  unlock() {
    if (this.enabled)
      try {
        if (!this.ctx) {
          const s = window.AudioContext || window.webkitAudioContext;
          if (!s) return;
          ((this.ctx = new s()),
            (this.master = this.ctx.createGain()),
            (this.master.gain.value = 0.35),
            this.master.connect(this.ctx.destination));
          const o = this.ctx.sampleRate * 0.5;
          this.noise = this.ctx.createBuffer(1, o, this.ctx.sampleRate);
          const u = this.noise.getChannelData(0);
          for (let f = 0; f < o; f++) u[f] = Math.random() * 2 - 1;
        }
        this.ctx.state === "suspended" && this.ctx.resume();
      } catch {}
  }
  tone(s, o, u, f, d, y = 0) {
    const h = this.ctx;
    if (!h || !this.master) return;
    const b = h.currentTime + y,
      v = h.createOscillator(),
      g = h.createGain();
    ((v.type = s),
      v.frequency.setValueAtTime(o, b),
      v.frequency.exponentialRampToValueAtTime(Math.max(20, u), b + f),
      g.gain.setValueAtTime(d, b),
      g.gain.exponentialRampToValueAtTime(1e-4, b + f),
      v.connect(g).connect(this.master),
      v.start(b),
      v.stop(b + f + 0.02));
  }
  burst(s, o, u) {
    const f = this.ctx;
    if (!f || !this.master || !this.noise) return;
    const d = f.currentTime,
      y = f.createBufferSource();
    y.buffer = this.noise;
    const h = f.createBiquadFilter();
    ((h.type = "lowpass"),
      h.frequency.setValueAtTime(u, d),
      h.frequency.exponentialRampToValueAtTime(80, d + s));
    const b = f.createGain();
    (b.gain.setValueAtTime(o, d),
      b.gain.exponentialRampToValueAtTime(1e-4, d + s),
      y.connect(h).connect(b).connect(this.master),
      y.start(d),
      y.stop(d + s + 0.02));
  }
  play(s) {
    if (!this.enabled || !this.ctx) return;
    const o = performance.now(),
      u = {
        hit: 45,
        boom: 60,
        pick: 40,
        level: 200,
        hurt: 150,
        boss: 500,
        nova: 200,
        click: 40,
        shoot: 90,
        wave: 400,
        coin: 50,
      };
    if (!(o - (this.last[s] || 0) < u[s]))
      switch (((this.last[s] = o), s)) {
        case "hit":
          this.tone("square", 260, 120, 0.05, 0.05);
          break;
        case "shoot":
          this.tone("sawtooth", 700, 300, 0.06, 0.025);
          break;
        case "boom":
          (this.burst(0.28, 0.35, 1800), this.tone("sine", 140, 40, 0.25, 0.3));
          break;
        case "pick": {
          (o - this.pitchT > 300 && (this.pitch = 0),
            (this.pitchT = o),
            (this.pitch = Math.min(this.pitch + 1, 10)),
            this.tone(
              "triangle",
              600 + this.pitch * 55,
              900 + this.pitch * 60,
              0.08,
              0.09,
            ));
          break;
        }
        case "coin":
          (this.tone("square", 988, 1318, 0.1, 0.05),
            this.tone("square", 1318, 1318, 0.12, 0.05, 0.07));
          break;
        case "level":
          [523, 659, 784, 1047].forEach((f, d) =>
            this.tone("triangle", f, f * 1.01, 0.18, 0.18, d * 0.07),
          );
          break;
        case "hurt":
          (this.tone("sawtooth", 220, 55, 0.3, 0.25),
            this.burst(0.2, 0.25, 900));
          break;
        case "boss":
          (this.tone("sawtooth", 90, 60, 0.9, 0.3),
            this.tone("square", 135, 90, 0.9, 0.15));
          break;
        case "nova":
          (this.tone("sine", 220, 880, 0.35, 0.25), this.burst(0.35, 0.2, 3e3));
          break;
        case "wave":
          this.tone("triangle", 330, 495, 0.25, 0.12);
          break;
        case "click":
          this.tone("triangle", 520, 700, 0.06, 0.12);
          break;
      }
  }
}
const gt = new cy();
function ih(c) {
  var s,
    o,
    u = "";
  if (typeof c == "string" || typeof c == "number") u += c;
  else if (typeof c == "object")
    if (Array.isArray(c)) {
      var f = c.length;
      for (s = 0; s < f; s++)
        c[s] && (o = ih(c[s])) && (u && (u += " "), (u += o));
    } else for (o in c) c[o] && (u && (u += " "), (u += o));
  return u;
}
function oy() {
  for (var c, s, o = 0, u = "", f = arguments.length; o < f; o++)
    (c = arguments[o]) && (s = ih(c)) && (u && (u += " "), (u += s));
  return u;
}
const fy = (c, s) => {
    const o = new Array(c.length + s.length);
    for (let u = 0; u < c.length; u++) o[u] = c[u];
    for (let u = 0; u < s.length; u++) o[c.length + u] = s[u];
    return o;
  },
  ry = (c, s) => ({ classGroupId: c, validator: s }),
  sh = (c = new Map(), s = null, o) => ({
    nextPart: c,
    validators: s,
    classGroupId: o,
  }),
  _s = "-",
  U0 = [],
  dy = "arbitrary..",
  hy = (c) => {
    const s = yy(c),
      { conflictingClassGroups: o, conflictingClassGroupModifiers: u } = c;
    return {
      getClassGroupId: (y) => {
        if (y.startsWith("[") && y.endsWith("]")) return my(y);
        const h = y.split(_s),
          b = h[0] === "" && h.length > 1 ? 1 : 0;
        return uh(h, b, s);
      },
      getConflictingClassGroupIds: (y, h) => {
        if (h) {
          const b = u[y],
            v = o[y];
          return b ? (v ? fy(v, b) : b) : v || U0;
        }
        return o[y] || U0;
      },
    };
  },
  uh = (c, s, o) => {
    if (c.length - s === 0) return o.classGroupId;
    const f = c[s],
      d = o.nextPart.get(f);
    if (d) {
      const v = uh(c, s + 1, d);
      if (v) return v;
    }
    const y = o.validators;
    if (y === null) return;
    const h = s === 0 ? c.join(_s) : c.slice(s).join(_s),
      b = y.length;
    for (let v = 0; v < b; v++) {
      const g = y[v];
      if (g.validator(h)) return g.classGroupId;
    }
  },
  my = (c) =>
    c.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const s = c.slice(1, -1),
            o = s.indexOf(":"),
            u = s.slice(0, o);
          return u ? dy + u : void 0;
        })(),
  yy = (c) => {
    const { theme: s, classGroups: o } = c;
    return vy(o, s);
  },
  vy = (c, s) => {
    const o = sh();
    for (const u in c) {
      const f = c[u];
      go(f, o, u, s);
    }
    return o;
  },
  go = (c, s, o, u) => {
    const f = c.length;
    for (let d = 0; d < f; d++) {
      const y = c[d];
      by(y, s, o, u);
    }
  },
  by = (c, s, o, u) => {
    if (typeof c == "string") {
      py(c, s, o);
      return;
    }
    if (typeof c == "function") {
      xy(c, s, o, u);
      return;
    }
    gy(c, s, o, u);
  },
  py = (c, s, o) => {
    const u = c === "" ? s : ch(s, c);
    u.classGroupId = o;
  },
  xy = (c, s, o, u) => {
    if (Sy(c)) {
      go(c(u), s, o, u);
      return;
    }
    (s.validators === null && (s.validators = []), s.validators.push(ry(o, c)));
  },
  gy = (c, s, o, u) => {
    const f = Object.entries(c),
      d = f.length;
    for (let y = 0; y < d; y++) {
      const [h, b] = f[y];
      go(b, ch(s, h), o, u);
    }
  },
  ch = (c, s) => {
    let o = c;
    const u = s.split(_s),
      f = u.length;
    for (let d = 0; d < f; d++) {
      const y = u[d];
      let h = o.nextPart.get(y);
      (h || ((h = sh()), o.nextPart.set(y, h)), (o = h));
    }
    return o;
  },
  Sy = (c) => "isThemeGetter" in c && c.isThemeGetter === !0,
  My = (c) => {
    if (c < 1) return { get: () => {}, set: () => {} };
    let s = 0,
      o = Object.create(null),
      u = Object.create(null);
    const f = (d, y) => {
      ((o[d] = y), s++, s > c && ((s = 0), (u = o), (o = Object.create(null))));
    };
    return {
      get(d) {
        let y = o[d];
        if (y !== void 0) return y;
        if ((y = u[d]) !== void 0) return (f(d, y), y);
      },
      set(d, y) {
        d in o ? (o[d] = y) : f(d, y);
      },
    };
  },
  fo = "!",
  k0 = ":",
  Ty = [],
  B0 = (c, s, o, u, f) => ({
    modifiers: c,
    hasImportantModifier: s,
    baseClassName: o,
    maybePostfixModifierPosition: u,
    isExternal: f,
  }),
  zy = (c) => {
    const { prefix: s, experimentalParseClassName: o } = c;
    let u = (f) => {
      const d = [];
      let y = 0,
        h = 0,
        b = 0,
        v;
      const g = f.length;
      for (let ht = 0; ht < g; ht++) {
        const At = f[ht];
        if (y === 0 && h === 0) {
          if (At === k0) {
            (d.push(f.slice(b, ht)), (b = ht + 1));
            continue;
          }
          if (At === "/") {
            v = ht;
            continue;
          }
        }
        At === "["
          ? y++
          : At === "]"
            ? y--
            : At === "("
              ? h++
              : At === ")" && h--;
      }
      const _ = d.length === 0 ? f : f.slice(b);
      let U = _,
        q = !1;
      _.endsWith(fo)
        ? ((U = _.slice(0, -1)), (q = !0))
        : _.startsWith(fo) && ((U = _.slice(1)), (q = !0));
      const V = v && v > b ? v - b : void 0;
      return B0(d, q, U, V);
    };
    if (s) {
      const f = s + k0,
        d = u;
      u = (y) =>
        y.startsWith(f) ? d(y.slice(f.length)) : B0(Ty, !1, y, void 0, !0);
    }
    if (o) {
      const f = u;
      u = (d) => o({ className: d, parseClassName: f });
    }
    return u;
  },
  Ay = (c) => {
    const s = new Map();
    return (
      c.orderSensitiveModifiers.forEach((o, u) => {
        s.set(o, 1e6 + u);
      }),
      (o) => {
        const u = [];
        let f = [];
        for (let d = 0; d < o.length; d++) {
          const y = o[d],
            h = y[0] === "[",
            b = s.has(y);
          h || b
            ? (f.length > 0 && (f.sort(), u.push(...f), (f = [])), u.push(y))
            : f.push(y);
        }
        return (f.length > 0 && (f.sort(), u.push(...f)), u);
      }
    );
  },
  Ey = (c) => ({
    cache: My(c.cacheSize),
    parseClassName: zy(c),
    sortModifiers: Ay(c),
    ...hy(c),
  }),
  _y = /\s+/,
  Ny = (c, s) => {
    const {
        parseClassName: o,
        getClassGroupId: u,
        getConflictingClassGroupIds: f,
        sortModifiers: d,
      } = s,
      y = [],
      h = c.trim().split(_y);
    let b = "";
    for (let v = h.length - 1; v >= 0; v -= 1) {
      const g = h[v],
        {
          isExternal: _,
          modifiers: U,
          hasImportantModifier: q,
          baseClassName: V,
          maybePostfixModifierPosition: ht,
        } = o(g);
      if (_) {
        b = g + (b.length > 0 ? " " + b : b);
        continue;
      }
      let At = !!ht,
        F = u(At ? V.substring(0, ht) : V);
      if (!F) {
        if (!At) {
          b = g + (b.length > 0 ? " " + b : b);
          continue;
        }
        if (((F = u(V)), !F)) {
          b = g + (b.length > 0 ? " " + b : b);
          continue;
        }
        At = !1;
      }
      const kt = U.length === 0 ? "" : U.length === 1 ? U[0] : d(U).join(":"),
        rt = q ? kt + fo : kt,
        mt = rt + F;
      if (y.indexOf(mt) > -1) continue;
      y.push(mt);
      const dt = f(F, At);
      for (let Ot = 0; Ot < dt.length; ++Ot) {
        const tt = dt[Ot];
        y.push(rt + tt);
      }
      b = g + (b.length > 0 ? " " + b : b);
    }
    return b;
  },
  jy = (...c) => {
    let s = 0,
      o,
      u,
      f = "";
    for (; s < c.length;)
      (o = c[s++]) && (u = oh(o)) && (f && (f += " "), (f += u));
    return f;
  },
  oh = (c) => {
    if (typeof c == "string") return c;
    let s,
      o = "";
    for (let u = 0; u < c.length; u++)
      c[u] && (s = oh(c[u])) && (o && (o += " "), (o += s));
    return o;
  },
  wy = (c, ...s) => {
    let o, u, f, d;
    const y = (b) => {
        const v = s.reduce((g, _) => _(g), c());
        return (
          (o = Ey(v)),
          (u = o.cache.get),
          (f = o.cache.set),
          (d = h),
          h(b)
        );
      },
      h = (b) => {
        const v = u(b);
        if (v) return v;
        const g = Ny(b, o);
        return (f(b, g), g);
      };
    return ((d = y), (...b) => d(jy(...b)));
  },
  Cy = [],
  $t = (c) => {
    const s = (o) => o[c] || Cy;
    return ((s.isThemeGetter = !0), s);
  },
  fh = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  rh = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  Oy = /^\d+\/\d+$/,
  Dy = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  Ry =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  Hy = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  Uy = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  ky =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  tn = (c) => Oy.test(c),
  it = (c) => !!c && !Number.isNaN(Number(c)),
  Xl = (c) => !!c && Number.isInteger(Number(c)),
  to = (c) => c.endsWith("%") && it(c.slice(0, -1)),
  yl = (c) => Dy.test(c),
  By = () => !0,
  qy = (c) => Ry.test(c) && !Hy.test(c),
  dh = () => !1,
  Gy = (c) => Uy.test(c),
  Yy = (c) => ky.test(c),
  Ly = (c) => !Y(c) && !L(c),
  Xy = (c) => nn(c, yh, dh),
  Y = (c) => fh.test(c),
  fa = (c) => nn(c, vh, qy),
  eo = (c) => nn(c, Jy, it),
  q0 = (c) => nn(c, hh, dh),
  Qy = (c) => nn(c, mh, Yy),
  Ss = (c) => nn(c, bh, Gy),
  L = (c) => rh.test(c),
  ei = (c) => sn(c, vh),
  Zy = (c) => sn(c, $y),
  G0 = (c) => sn(c, hh),
  Vy = (c) => sn(c, yh),
  Ky = (c) => sn(c, mh),
  Ms = (c) => sn(c, bh, !0),
  nn = (c, s, o) => {
    const u = fh.exec(c);
    return u ? (u[1] ? s(u[1]) : o(u[2])) : !1;
  },
  sn = (c, s, o = !1) => {
    const u = rh.exec(c);
    return u ? (u[1] ? s(u[1]) : o) : !1;
  },
  hh = (c) => c === "position" || c === "percentage",
  mh = (c) => c === "image" || c === "url",
  yh = (c) => c === "length" || c === "size" || c === "bg-size",
  vh = (c) => c === "length",
  Jy = (c) => c === "number",
  $y = (c) => c === "family-name",
  bh = (c) => c === "shadow",
  Wy = () => {
    const c = $t("color"),
      s = $t("font"),
      o = $t("text"),
      u = $t("font-weight"),
      f = $t("tracking"),
      d = $t("leading"),
      y = $t("breakpoint"),
      h = $t("container"),
      b = $t("spacing"),
      v = $t("radius"),
      g = $t("shadow"),
      _ = $t("inset-shadow"),
      U = $t("text-shadow"),
      q = $t("drop-shadow"),
      V = $t("blur"),
      ht = $t("perspective"),
      At = $t("aspect"),
      F = $t("ease"),
      kt = $t("animate"),
      rt = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      mt = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      dt = () => [...mt(), L, Y],
      Ot = () => ["auto", "hidden", "clip", "visible", "scroll"],
      tt = () => ["auto", "contain", "none"],
      Q = () => [L, Y, b],
      lt = () => [tn, "full", "auto", ...Q()],
      ue = () => [Xl, "none", "subgrid", L, Y],
      jt = () => ["auto", { span: ["full", Xl, L, Y] }, Xl, L, Y],
      St = () => [Xl, "auto", L, Y],
      Ft = () => ["auto", "min", "max", "fr", L, Y],
      Ht = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      Lt = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      j = () => ["auto", ...Q()],
      k = () => [
        tn,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...Q(),
      ],
      R = () => [c, L, Y],
      bt = () => [...mt(), G0, q0, { position: [L, Y] }],
      xt = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      M = () => ["auto", "cover", "contain", Vy, Xy, { size: [L, Y] }],
      O = () => [to, ei, fa],
      H = () => ["", "none", "full", v, L, Y],
      B = () => ["", it, ei, fa],
      W = () => ["solid", "dashed", "dotted", "double"],
      nt = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      $ = () => [it, to, G0, q0],
      It = () => ["", "none", V, L, Y],
      Ct = () => ["none", it, L, Y],
      Ve = () => ["none", it, L, Y],
      vl = () => [it, L, Y],
      bl = () => [tn, "full", ...Q()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [yl],
        breakpoint: [yl],
        color: [By],
        container: [yl],
        "drop-shadow": [yl],
        ease: ["in", "out", "in-out"],
        font: [Ly],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [yl],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [yl],
        shadow: [yl],
        spacing: ["px", it],
        text: [yl],
        "text-shadow": [yl],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", tn, Y, L, At] }],
        container: ["container"],
        columns: [{ columns: [it, Y, L, h] }],
        "break-after": [{ "break-after": rt() }],
        "break-before": [{ "break-before": rt() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: dt() }],
        overflow: [{ overflow: Ot() }],
        "overflow-x": [{ "overflow-x": Ot() }],
        "overflow-y": [{ "overflow-y": Ot() }],
        overscroll: [{ overscroll: tt() }],
        "overscroll-x": [{ "overscroll-x": tt() }],
        "overscroll-y": [{ "overscroll-y": tt() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: lt() }],
        "inset-x": [{ "inset-x": lt() }],
        "inset-y": [{ "inset-y": lt() }],
        start: [{ start: lt() }],
        end: [{ end: lt() }],
        top: [{ top: lt() }],
        right: [{ right: lt() }],
        bottom: [{ bottom: lt() }],
        left: [{ left: lt() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Xl, "auto", L, Y] }],
        basis: [{ basis: [tn, "full", "auto", h, ...Q()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [it, tn, "auto", "initial", "none", Y] }],
        grow: [{ grow: ["", it, L, Y] }],
        shrink: [{ shrink: ["", it, L, Y] }],
        order: [{ order: [Xl, "first", "last", "none", L, Y] }],
        "grid-cols": [{ "grid-cols": ue() }],
        "col-start-end": [{ col: jt() }],
        "col-start": [{ "col-start": St() }],
        "col-end": [{ "col-end": St() }],
        "grid-rows": [{ "grid-rows": ue() }],
        "row-start-end": [{ row: jt() }],
        "row-start": [{ "row-start": St() }],
        "row-end": [{ "row-end": St() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": Ft() }],
        "auto-rows": [{ "auto-rows": Ft() }],
        gap: [{ gap: Q() }],
        "gap-x": [{ "gap-x": Q() }],
        "gap-y": [{ "gap-y": Q() }],
        "justify-content": [{ justify: [...Ht(), "normal"] }],
        "justify-items": [{ "justify-items": [...Lt(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...Lt()] }],
        "align-content": [{ content: ["normal", ...Ht()] }],
        "align-items": [{ items: [...Lt(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...Lt(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": Ht() }],
        "place-items": [{ "place-items": [...Lt(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...Lt()] }],
        p: [{ p: Q() }],
        px: [{ px: Q() }],
        py: [{ py: Q() }],
        ps: [{ ps: Q() }],
        pe: [{ pe: Q() }],
        pt: [{ pt: Q() }],
        pr: [{ pr: Q() }],
        pb: [{ pb: Q() }],
        pl: [{ pl: Q() }],
        m: [{ m: j() }],
        mx: [{ mx: j() }],
        my: [{ my: j() }],
        ms: [{ ms: j() }],
        me: [{ me: j() }],
        mt: [{ mt: j() }],
        mr: [{ mr: j() }],
        mb: [{ mb: j() }],
        ml: [{ ml: j() }],
        "space-x": [{ "space-x": Q() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": Q() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: k() }],
        w: [{ w: [h, "screen", ...k()] }],
        "min-w": [{ "min-w": [h, "screen", "none", ...k()] }],
        "max-w": [
          { "max-w": [h, "screen", "none", "prose", { screen: [y] }, ...k()] },
        ],
        h: [{ h: ["screen", "lh", ...k()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...k()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...k()] }],
        "font-size": [{ text: ["base", o, ei, fa] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [u, L, eo] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              to,
              Y,
            ],
          },
        ],
        "font-family": [{ font: [Zy, Y, s] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [f, L, Y] }],
        "line-clamp": [{ "line-clamp": [it, "none", L, eo] }],
        leading: [{ leading: [d, ...Q()] }],
        "list-image": [{ "list-image": ["none", L, Y] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", L, Y] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: R() }],
        "text-color": [{ text: R() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...W(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [it, "from-font", "auto", L, fa] },
        ],
        "text-decoration-color": [{ decoration: R() }],
        "underline-offset": [{ "underline-offset": [it, "auto", L, Y] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: Q() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              L,
              Y,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", L, Y] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: bt() }],
        "bg-repeat": [{ bg: xt() }],
        "bg-size": [{ bg: M() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Xl,
                  L,
                  Y,
                ],
                radial: ["", L, Y],
                conic: [Xl, L, Y],
              },
              Ky,
              Qy,
            ],
          },
        ],
        "bg-color": [{ bg: R() }],
        "gradient-from-pos": [{ from: O() }],
        "gradient-via-pos": [{ via: O() }],
        "gradient-to-pos": [{ to: O() }],
        "gradient-from": [{ from: R() }],
        "gradient-via": [{ via: R() }],
        "gradient-to": [{ to: R() }],
        rounded: [{ rounded: H() }],
        "rounded-s": [{ "rounded-s": H() }],
        "rounded-e": [{ "rounded-e": H() }],
        "rounded-t": [{ "rounded-t": H() }],
        "rounded-r": [{ "rounded-r": H() }],
        "rounded-b": [{ "rounded-b": H() }],
        "rounded-l": [{ "rounded-l": H() }],
        "rounded-ss": [{ "rounded-ss": H() }],
        "rounded-se": [{ "rounded-se": H() }],
        "rounded-ee": [{ "rounded-ee": H() }],
        "rounded-es": [{ "rounded-es": H() }],
        "rounded-tl": [{ "rounded-tl": H() }],
        "rounded-tr": [{ "rounded-tr": H() }],
        "rounded-br": [{ "rounded-br": H() }],
        "rounded-bl": [{ "rounded-bl": H() }],
        "border-w": [{ border: B() }],
        "border-w-x": [{ "border-x": B() }],
        "border-w-y": [{ "border-y": B() }],
        "border-w-s": [{ "border-s": B() }],
        "border-w-e": [{ "border-e": B() }],
        "border-w-t": [{ "border-t": B() }],
        "border-w-r": [{ "border-r": B() }],
        "border-w-b": [{ "border-b": B() }],
        "border-w-l": [{ "border-l": B() }],
        "divide-x": [{ "divide-x": B() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": B() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...W(), "hidden", "none"] }],
        "divide-style": [{ divide: [...W(), "hidden", "none"] }],
        "border-color": [{ border: R() }],
        "border-color-x": [{ "border-x": R() }],
        "border-color-y": [{ "border-y": R() }],
        "border-color-s": [{ "border-s": R() }],
        "border-color-e": [{ "border-e": R() }],
        "border-color-t": [{ "border-t": R() }],
        "border-color-r": [{ "border-r": R() }],
        "border-color-b": [{ "border-b": R() }],
        "border-color-l": [{ "border-l": R() }],
        "divide-color": [{ divide: R() }],
        "outline-style": [{ outline: [...W(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [it, L, Y] }],
        "outline-w": [{ outline: ["", it, ei, fa] }],
        "outline-color": [{ outline: R() }],
        shadow: [{ shadow: ["", "none", g, Ms, Ss] }],
        "shadow-color": [{ shadow: R() }],
        "inset-shadow": [{ "inset-shadow": ["none", _, Ms, Ss] }],
        "inset-shadow-color": [{ "inset-shadow": R() }],
        "ring-w": [{ ring: B() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: R() }],
        "ring-offset-w": [{ "ring-offset": [it, fa] }],
        "ring-offset-color": [{ "ring-offset": R() }],
        "inset-ring-w": [{ "inset-ring": B() }],
        "inset-ring-color": [{ "inset-ring": R() }],
        "text-shadow": [{ "text-shadow": ["none", U, Ms, Ss] }],
        "text-shadow-color": [{ "text-shadow": R() }],
        opacity: [{ opacity: [it, L, Y] }],
        "mix-blend": [
          { "mix-blend": [...nt(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": nt() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [it] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": $() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": $() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": R() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": R() }],
        "mask-image-t-from-pos": [{ "mask-t-from": $() }],
        "mask-image-t-to-pos": [{ "mask-t-to": $() }],
        "mask-image-t-from-color": [{ "mask-t-from": R() }],
        "mask-image-t-to-color": [{ "mask-t-to": R() }],
        "mask-image-r-from-pos": [{ "mask-r-from": $() }],
        "mask-image-r-to-pos": [{ "mask-r-to": $() }],
        "mask-image-r-from-color": [{ "mask-r-from": R() }],
        "mask-image-r-to-color": [{ "mask-r-to": R() }],
        "mask-image-b-from-pos": [{ "mask-b-from": $() }],
        "mask-image-b-to-pos": [{ "mask-b-to": $() }],
        "mask-image-b-from-color": [{ "mask-b-from": R() }],
        "mask-image-b-to-color": [{ "mask-b-to": R() }],
        "mask-image-l-from-pos": [{ "mask-l-from": $() }],
        "mask-image-l-to-pos": [{ "mask-l-to": $() }],
        "mask-image-l-from-color": [{ "mask-l-from": R() }],
        "mask-image-l-to-color": [{ "mask-l-to": R() }],
        "mask-image-x-from-pos": [{ "mask-x-from": $() }],
        "mask-image-x-to-pos": [{ "mask-x-to": $() }],
        "mask-image-x-from-color": [{ "mask-x-from": R() }],
        "mask-image-x-to-color": [{ "mask-x-to": R() }],
        "mask-image-y-from-pos": [{ "mask-y-from": $() }],
        "mask-image-y-to-pos": [{ "mask-y-to": $() }],
        "mask-image-y-from-color": [{ "mask-y-from": R() }],
        "mask-image-y-to-color": [{ "mask-y-to": R() }],
        "mask-image-radial": [{ "mask-radial": [L, Y] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": $() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": $() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": R() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": R() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": mt() }],
        "mask-image-conic-pos": [{ "mask-conic": [it] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": $() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": $() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": R() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": R() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: bt() }],
        "mask-repeat": [{ mask: xt() }],
        "mask-size": [{ mask: M() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", L, Y] }],
        filter: [{ filter: ["", "none", L, Y] }],
        blur: [{ blur: It() }],
        brightness: [{ brightness: [it, L, Y] }],
        contrast: [{ contrast: [it, L, Y] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", q, Ms, Ss] }],
        "drop-shadow-color": [{ "drop-shadow": R() }],
        grayscale: [{ grayscale: ["", it, L, Y] }],
        "hue-rotate": [{ "hue-rotate": [it, L, Y] }],
        invert: [{ invert: ["", it, L, Y] }],
        saturate: [{ saturate: [it, L, Y] }],
        sepia: [{ sepia: ["", it, L, Y] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", L, Y] }],
        "backdrop-blur": [{ "backdrop-blur": It() }],
        "backdrop-brightness": [{ "backdrop-brightness": [it, L, Y] }],
        "backdrop-contrast": [{ "backdrop-contrast": [it, L, Y] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", it, L, Y] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [it, L, Y] }],
        "backdrop-invert": [{ "backdrop-invert": ["", it, L, Y] }],
        "backdrop-opacity": [{ "backdrop-opacity": [it, L, Y] }],
        "backdrop-saturate": [{ "backdrop-saturate": [it, L, Y] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", it, L, Y] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": Q() }],
        "border-spacing-x": [{ "border-spacing-x": Q() }],
        "border-spacing-y": [{ "border-spacing-y": Q() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              L,
              Y,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [it, "initial", L, Y] }],
        ease: [{ ease: ["linear", "initial", F, L, Y] }],
        delay: [{ delay: [it, L, Y] }],
        animate: [{ animate: ["none", kt, L, Y] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [ht, L, Y] }],
        "perspective-origin": [{ "perspective-origin": dt() }],
        rotate: [{ rotate: Ct() }],
        "rotate-x": [{ "rotate-x": Ct() }],
        "rotate-y": [{ "rotate-y": Ct() }],
        "rotate-z": [{ "rotate-z": Ct() }],
        scale: [{ scale: Ve() }],
        "scale-x": [{ "scale-x": Ve() }],
        "scale-y": [{ "scale-y": Ve() }],
        "scale-z": [{ "scale-z": Ve() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: vl() }],
        "skew-x": [{ "skew-x": vl() }],
        "skew-y": [{ "skew-y": vl() }],
        transform: [{ transform: [L, Y, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: dt() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: bl() }],
        "translate-x": [{ "translate-x": bl() }],
        "translate-y": [{ "translate-y": bl() }],
        "translate-z": [{ "translate-z": bl() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: R() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: R() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              L,
              Y,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": Q() }],
        "scroll-mx": [{ "scroll-mx": Q() }],
        "scroll-my": [{ "scroll-my": Q() }],
        "scroll-ms": [{ "scroll-ms": Q() }],
        "scroll-me": [{ "scroll-me": Q() }],
        "scroll-mt": [{ "scroll-mt": Q() }],
        "scroll-mr": [{ "scroll-mr": Q() }],
        "scroll-mb": [{ "scroll-mb": Q() }],
        "scroll-ml": [{ "scroll-ml": Q() }],
        "scroll-p": [{ "scroll-p": Q() }],
        "scroll-px": [{ "scroll-px": Q() }],
        "scroll-py": [{ "scroll-py": Q() }],
        "scroll-ps": [{ "scroll-ps": Q() }],
        "scroll-pe": [{ "scroll-pe": Q() }],
        "scroll-pt": [{ "scroll-pt": Q() }],
        "scroll-pr": [{ "scroll-pr": Q() }],
        "scroll-pb": [{ "scroll-pb": Q() }],
        "scroll-pl": [{ "scroll-pl": Q() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", L, Y] },
        ],
        fill: [{ fill: ["none", ...R()] }],
        "stroke-w": [{ stroke: [it, ei, fa, eo] }],
        stroke: [{ stroke: ["none", ...R()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  Fy = wy(Wy);
function xe(...c) {
  return Fy(oy(c));
}
const ro = 12,
  ho = (c) => 1 + 0.4 * (c - 1),
  Y0 = (c) => 1 + 0.03 * (c - 1),
  ph = (c) => 1 + 0.5 * (c - 1),
  an = (c, s) => c.meta[s] ?? 0,
  ln = (c, s) => c.perks[s] ?? 0;
function mo(c, s) {
  let o = 0;
  for (const u of Ns) u.branch === s && (o += an(c, u.id));
  return o;
}
function yo(c) {
  return c < ro ? 0 : Math.floor(2 * Math.pow((c - 6) / 6, 1.4));
}
function Iy(c = Math.random) {
  let s = 0;
  for (const u of Pc) s += u.weight;
  let o = c() * s;
  for (const u of Pc) if (((o -= u.weight), o <= 0)) return u;
  return Pc[0];
}
function Py(c, s) {
  const o = Es[c.ship] ?? Es.guardian,
    u = c.rebirths,
    f = (y) => an(c, y) * po[y].per,
    d = (y) => ln(c, y) * js[y].per;
  return {
    maxHp: Math.round(
      (100 + f("m_hp")) * o.hp * (1 + d("c_hp")) * (1 + 0.05 * u) * s.playerHp,
    ),
    dmgMul:
      o.dmg *
      (1 + f("m_dmg")) *
      (1 + d("c_dmg")) *
      (1 + 0.05 * u) *
      s.playerDmg,
    rateMul: o.rate * (1 + f("m_rate")),
    crit: 0.05 + o.crit + f("m_crit"),
    critMul: 1.8 + f("m_critd"),
    regen: f("m_regen"),
    armor: Math.min(0.7, o.armor + f("m_armor")),
    shields: Math.round(f("m_shield")),
    magnet: 110 * (1 + f("m_magnet")) * s.magnet,
    xpMul: (1 + f("m_xp")) * (1 + d("c_xp")) * s.xp,
    shardMul:
      (1 + f("m_shards")) * (1 + d("c_shards")) * (1 + 0.1 * u) * s.shards,
    guns: 1 + Math.round(f("m_gun")),
    startLevel: Math.round(f("m_start")),
    revives: Math.round(f("m_revive")),
    rerolls: 1 + Math.round(d("c_reroll")),
    choices: 3 + Math.round(d("c_choice")),
    luck: f("m_luck"),
    startCards: { ...o.start },
    anomaly: s,
    diff: c.diff,
    hue: o.hue,
    shipId: o.id,
  };
}
function L0(c, s) {
  const o = po[s],
    u = an(c, s),
    f = F0(o, u);
  return u >= o.max
    ? { ok: !1, reason: "Максимум", cost: f }
    : mo(c, o.branch) < o.req
      ? { ok: !1, reason: `Нужно ${o.req} ур. в ветке`, cost: f }
      : c.shards < f
        ? { ok: !1, reason: "Не хватает осколков", cost: f }
        : { ok: !0, cost: f };
}
function tv(c, s) {
  const o = js[s],
    u = ln(c, s),
    f = I0(o, u);
  return u >= o.max
    ? { ok: !1, reason: "Максимум", cost: f }
    : c.cores < f
      ? { ok: !1, reason: "Не хватает ядер", cost: f }
      : { ok: !0, cost: f };
}
function ev(c) {
  const s = yo(c.cycleBest),
    o = Math.floor(c.shards * Math.min(0.5, ln(c, "c_keep") * js.c_keep.per));
  return {
    ...c,
    cores: c.cores + s,
    shards: o,
    meta: {},
    rebirths: c.rebirths + 1,
    cycleBest: 0,
    diff: 1,
  };
}
function lv(c) {
  let s = 0;
  for (const o of Ns) s += an(c, o.id);
  return s;
}
function Ye(c) {
  if (c < 1e4) return String(Math.floor(c));
  const s = ["", "K", "M", "B", "T"];
  let o = 0;
  for (; c >= 1e3 && o < s.length - 1;) ((c /= 1e3), o++);
  return (
    (c >= 100 ? c.toFixed(0) : c >= 10 ? c.toFixed(1) : c.toFixed(2)).replace(
      /\.?0+$/,
      "",
    ) + s[o]
  );
}
function xh(c) {
  const s = Math.floor(c / 60),
    o = Math.floor(c % 60);
  return `${s}:${String(o).padStart(2, "0")}`;
}
function Kt({
  children: c,
  onClick: s,
  disabled: o,
  className: u,
  tone: f = "cyan",
}) {
  const d = {
    cyan: "from-cyan-400 to-blue-600 text-white shadow-cyan-500/30",
    gold: "from-amber-300 to-orange-500 text-slate-900 shadow-amber-500/30",
    red: "from-rose-400 to-red-600 text-white shadow-rose-500/30",
    violet: "from-fuchsia-400 to-violet-600 text-white shadow-violet-500/30",
    green: "from-emerald-300 to-teal-600 text-white shadow-emerald-500/30",
    gray: "from-slate-600 to-slate-700 text-slate-200 shadow-black/20",
  };
  return p.jsx("button", {
    disabled: o,
    onClick: () => {
      (gt.unlock(), gt.play("click"), s?.());
    },
    className: xe(
      "rounded-2xl bg-gradient-to-b px-4 py-3 text-base font-extrabold shadow-lg transition active:scale-95",
      d[f],
      o && "opacity-45 saturate-50 active:scale-100",
      u,
    ),
    children: c,
  });
}
function ai({ children: c, className: s }) {
  return p.jsx("div", {
    className: xe("rounded-2xl border border-white/10 bg-slate-900/70 p-3", s),
    children: c,
  });
}
function X0({ icon: c, value: s, color: o, label: u }) {
  return p.jsxs("div", {
    className:
      "flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5",
    "aria-label": u,
    children: [
      p.jsx("span", { className: "text-lg leading-none", children: c }),
      p.jsx("span", {
        className: "text-base font-extrabold tabular-nums",
        style: { color: o },
        children: Ye(s),
      }),
    ],
  });
}
function vo({ children: c, onClose: s }) {
  return p.jsx("div", {
    className:
      "absolute inset-0 z-50 flex items-center justify-center bg-black/75 p-5",
    onClick: s,
    children: p.jsx("div", {
      className:
        "pop w-full max-w-sm rounded-3xl border border-white/15 bg-slate-900 p-5 shadow-2xl",
      onClick: (o) => o.stopPropagation(),
      children: c,
    }),
  });
}
const J = (c, s, o, u = 1) => `hsla(${c},${s}%,${o}%,${u})`;
function we(c, s, o, u) {
  const f = document.createElement("canvas");
  ((f.width = Math.max(1, Math.ceil(s * c))),
    (f.height = Math.max(1, Math.ceil(o * c))));
  const d = f.getContext("2d");
  return (
    d.scale(f.width / s, f.height / o),
    d.translate(s / 2, o / 2),
    (d.lineJoin = "round"),
    (d.lineCap = "round"),
    u(d),
    { c: f, w: s, h: o }
  );
}
function Q0(c) {
  const s = document.createElement("canvas");
  ((s.width = c.c.width), (s.height = c.c.height));
  const o = s.getContext("2d");
  return (
    o.drawImage(c.c, 0, 0),
    (o.globalCompositeOperation = "source-in"),
    (o.fillStyle = "#fff"),
    o.fillRect(0, 0, s.width, s.height),
    { c: s, w: c.w, h: c.h }
  );
}
function ma(c, s) {
  (c.beginPath(), c.moveTo(s[0][0], s[0][1]));
  for (let o = 1; o < s.length; o++) c.lineTo(s[o][0], s[o][1]);
  for (let o = s.length - 2; o >= 1; o--) c.lineTo(-s[o][0], s[o][1]);
  c.closePath();
}
function da(c, s, o, u, f = 10, d = 60) {
  const y = c.createLinearGradient(-u, 0, u, 0);
  (y.addColorStop(0, J(o, d, 16)),
    y.addColorStop(0.5, J(o, d - 10, 48)),
    y.addColorStop(1, J(o, d, 16)),
    ma(c, s),
    (c.fillStyle = y),
    (c.shadowColor = J(o, 100, 60)),
    (c.shadowBlur = f),
    c.fill(),
    (c.shadowBlur = 0),
    (c.lineWidth = 2),
    (c.strokeStyle = J(o, 100, 72)),
    c.stroke());
}
function Wt(c, s, o, u, f, d = 70) {
  const y = c.createRadialGradient(s, o, 0, s, o, u);
  (y.addColorStop(0, "#fff"),
    y.addColorStop(0.35, J(f, 100, d)),
    y.addColorStop(1, J(f, 100, 50, 0)),
    (c.fillStyle = y),
    c.beginPath(),
    c.arc(s, o, u, 0, 6.2832),
    c.fill());
}
const Z0 = {
  guardian: {
    pts: [
      [0, -44],
      [8, -30],
      [10, -10],
      [34, 14],
      [42, 32],
      [28, 32],
      [14, 22],
      [10, 38],
      [0, 34],
    ],
    inner: [
      [0, -32],
      [5, -14],
      [6, 8],
      [0, 22],
    ],
  },
  hawk: {
    pts: [
      [0, -48],
      [6, -26],
      [8, -6],
      [44, -14],
      [48, 6],
      [16, 20],
      [10, 40],
      [0, 34],
    ],
    inner: [
      [0, -34],
      [4, -12],
      [4, 10],
      [0, 24],
    ],
    extra: (c, s) => {
      (Wt(c, 40, -4, 5, s), Wt(c, -40, -4, 5, s));
    },
  },
  titan: {
    pts: [
      [0, -38],
      [14, -34],
      [18, -14],
      [40, -8],
      [46, 22],
      [32, 38],
      [12, 36],
      [0, 40],
    ],
    inner: [
      [0, -28],
      [8, -12],
      [9, 14],
      [0, 28],
    ],
    extra: (c, s) => {
      for (const o of [-1, 1])
        ((c.fillStyle = J(s, 30, 25)),
          (c.strokeStyle = J(s, 100, 70)),
          (c.lineWidth = 2),
          c.beginPath(),
          c.roundRect(o * 28 - 5, -34, 10, 28, 3),
          c.fill(),
          c.stroke());
    },
  },
  phantom: {
    pts: [
      [0, -48],
      [6, -18],
      [40, 8],
      [46, 36],
      [18, 26],
      [8, 42],
      [0, 32],
    ],
    inner: [
      [0, -34],
      [3, -12],
      [12, 14],
      [0, 22],
    ],
    extra: (c, s) => Wt(c, 0, -16, 6, s, 80),
  },
  tesla: {
    pts: [
      [0, -42],
      [14, -26],
      [16, 0],
      [34, 10],
      [38, 30],
      [16, 28],
      [10, 40],
      [0, 36],
    ],
    inner: [
      [0, -30],
      [6, -12],
      [7, 10],
      [0, 24],
    ],
    extra: (c, s) => {
      for (const o of [-1, 1])
        (Wt(c, o * 38, 14, 9, s, 75),
          (c.strokeStyle = J(s, 100, 75)),
          (c.lineWidth = 2),
          c.beginPath(),
          c.arc(0, 0, 34, o > 0 ? -0.5 : 2.64, o > 0 ? 0.5 : 3.64),
          c.stroke());
    },
  },
  herald: {
    pts: [
      [0, -44],
      [10, -30],
      [12, -6],
      [30, -4],
      [34, 12],
      [34, 34],
      [22, 30],
      [12, 42],
      [0, 38],
    ],
    inner: [
      [0, -32],
      [5, -14],
      [6, 10],
      [0, 26],
    ],
    extra: (c, s) => {
      for (const o of [-1, 1])
        ((c.fillStyle = J(s, 20, 80)),
          c.beginPath(),
          c.moveTo(o * 40, -6),
          c.lineTo(o * 44, 6),
          c.lineTo(o * 36, 6),
          c.closePath(),
          c.fill(),
          c.fillRect(o * 40 - 4, 6, 8, 20));
    },
  },
};
function gh(c, s, o) {
  const u = Z0[s] ?? Z0.guardian;
  return we(c, 120, 120, (f) => {
    (da(f, u.pts, o, 44),
      ma(f, u.inner),
      (f.fillStyle = J(o, 70, 30, 0.85)),
      f.fill(),
      (f.strokeStyle = J(o, 100, 80, 0.6)),
      (f.lineWidth = 1.2),
      f.stroke(),
      u.extra?.(f, o));
    const d = f.createLinearGradient(0, -22, 0, 2);
    (d.addColorStop(0, "#e8fdff"),
      d.addColorStop(1, J(o + 20, 100, 55)),
      (f.fillStyle = d),
      (f.shadowColor = "#bff"),
      (f.shadowBlur = 8),
      f.beginPath(),
      f.ellipse(0, -10, 6, 12, 0, 0, 6.2832),
      f.fill(),
      (f.shadowBlur = 0),
      (f.fillStyle = J(o, 40, 20)),
      (f.strokeStyle = J(o, 100, 70)),
      (f.lineWidth = 1.5));
    for (const y of [-1, 1])
      (f.beginPath(),
        f.roundRect(y * 9 - 4, 30, 8, 9, 2),
        f.fill(),
        f.stroke());
  });
}
function av(c, s) {
  const o = [64, 64, 100, 80, 60, 90][s];
  return we(c, o, o, (u) => {
    switch ((u.scale(1, -1), s)) {
      case 0: {
        (da(
          u,
          [
            [0, -24],
            [14, -10],
            [22, 8],
            [12, 22],
            [0, 16],
          ],
          355,
          22,
          10,
          70,
        ),
          ma(u, [
            [0, -14],
            [8, -2],
            [10, 8],
            [0, 10],
          ]),
          (u.fillStyle = "rgba(60,0,10,.7)"),
          u.fill(),
          Wt(u, 0, 2, 8, 50, 65));
        break;
      }
      case 1: {
        (da(
          u,
          [
            [0, -24],
            [10, -12],
            [28, 4],
            [26, 16],
            [9, 8],
            [0, 20],
          ],
          140,
          26,
          10,
          60,
        ),
          Wt(u, 0, -2, 7, 90, 65),
          (u.strokeStyle = J(140, 100, 80, 0.7)),
          (u.lineWidth = 1.5),
          u.beginPath(),
          u.moveTo(-18, 8),
          u.lineTo(-6, -2),
          u.moveTo(18, 8),
          u.lineTo(6, -2),
          u.stroke());
        break;
      }
      case 2: {
        (da(
          u,
          [
            [0, -36],
            [20, -32],
            [36, -14],
            [36, 14],
            [22, 34],
            [0, 38],
          ],
          28,
          36,
          12,
          45,
        ),
          ma(u, [
            [0, -24],
            [14, -20],
            [22, -6],
            [22, 12],
            [12, 24],
            [0, 26],
          ]),
          (u.fillStyle = "rgba(40,20,0,.55)"),
          u.fill(),
          (u.strokeStyle = J(28, 100, 65, 0.8)),
          (u.lineWidth = 1.5),
          u.stroke(),
          (u.fillStyle = J(28, 30, 22)),
          (u.strokeStyle = J(28, 100, 70)),
          u.beginPath(),
          u.roundRect(-6, 18, 12, 28, 3),
          u.fill(),
          u.stroke(),
          Wt(u, 0, -2, 11, 20, 62));
        for (const f of [-1, 1]) Wt(u, f * 26, -8, 4, 45, 70);
        break;
      }
      case 3: {
        const f = u.createLinearGradient(0, -16, 0, 18);
        (f.addColorStop(0, J(280, 50, 55)),
          f.addColorStop(1, J(280, 60, 16)),
          (u.fillStyle = f),
          (u.shadowColor = J(280, 100, 65)),
          (u.shadowBlur = 12),
          u.beginPath(),
          u.ellipse(0, 4, 32, 15, 0, 0, 6.2832),
          u.fill(),
          (u.shadowBlur = 0),
          (u.strokeStyle = J(280, 100, 75)),
          (u.lineWidth = 2),
          u.stroke(),
          (u.fillStyle = J(280, 80, 80, 0.35)),
          u.beginPath(),
          u.ellipse(0, -2, 15, 11, 0, Math.PI, 0),
          u.fill(),
          u.stroke());
        for (const d of [-20, 0, 20]) Wt(u, d, 8, 4, 300, 70);
        ((u.fillStyle = J(280, 30, 25)), u.fillRect(-3, 16, 6, 14));
        break;
      }
      case 4: {
        (da(
          u,
          [
            [0, -26],
            [14, 4],
            [10, 10],
            [0, 24],
          ],
          52,
          16,
          14,
          80,
        ),
          ma(u, [
            [0, -16],
            [5, 2],
            [0, 12],
          ]),
          (u.fillStyle = "rgba(70,20,0,.8)"),
          u.fill(),
          Wt(u, 0, 4, 7, 5, 60),
          (u.strokeStyle = J(52, 100, 70)),
          (u.lineWidth = 2));
        for (const f of [-1, 1])
          (u.beginPath(),
            u.moveTo(f * 12, 0),
            u.lineTo(f * 24, 12),
            u.stroke());
        break;
      }
      case 5: {
        const f = Sh(7),
          d = [],
          y = 11;
        for (let b = 0; b < y; b++) {
          const v = (b / y) * 6.2832,
            g = 30 + f() * 12 - 6;
          d.push([Math.cos(v) * g, Math.sin(v) * g]);
        }
        const h = u.createRadialGradient(-10, -10, 4, 0, 0, 42);
        (h.addColorStop(0, "#9a8574"),
          h.addColorStop(1, "#40342c"),
          (u.fillStyle = h),
          (u.shadowColor = "#f95"),
          (u.shadowBlur = 8),
          u.beginPath(),
          d.forEach((b, v) =>
            v ? u.lineTo(b[0], b[1]) : u.moveTo(b[0], b[1]),
          ),
          u.closePath(),
          u.fill(),
          (u.shadowBlur = 0),
          (u.strokeStyle = "rgba(255,170,110,.7)"),
          (u.lineWidth = 2),
          u.stroke(),
          (u.fillStyle = "rgba(0,0,0,.28)"));
        for (let b = 0; b < 4; b++)
          (u.beginPath(),
            u.arc((f() - 0.5) * 34, (f() - 0.5) * 34, 4 + f() * 6, 0, 6.2832),
            u.fill());
        break;
      }
    }
  });
}
function Sh(c) {
  let s = c >>> 0;
  return () => (
    (s = (Math.imul(s, 1664525) + 1013904223) >>> 0),
    s / 4294967296
  );
}
function nv(c, s) {
  return we(c, 260, 240, (o) => {
    if ((o.scale(1, -1), s === 0)) {
      (da(
        o,
        [
          [0, -76],
          [40, -68],
          [88, -24],
          [84, 28],
          [46, 70],
          [0, 84],
        ],
        355,
        90,
        18,
        55,
      ),
        ma(o, [
          [0, -56],
          [30, -48],
          [62, -16],
          [58, 22],
          [32, 52],
          [0, 60],
        ]),
        (o.fillStyle = "rgba(40,0,10,.55)"),
        o.fill(),
        (o.strokeStyle = J(355, 100, 70, 0.7)),
        (o.lineWidth = 2),
        o.stroke());
      for (const f of [-1, 1])
        ((o.fillStyle = J(355, 70, 40)),
          (o.strokeStyle = J(355, 100, 75)),
          o.beginPath(),
          o.moveTo(f * 80, -10),
          o.lineTo(f * 118, 14),
          o.lineTo(f * 84, 34),
          o.closePath(),
          o.fill(),
          o.stroke(),
          Wt(o, f * 40, 4, 13, 45, 65));
      (Wt(o, 0, -4, 24, 40, 65), Wt(o, 0, 40, 11, 355, 65));
    } else if (s === 1) {
      (da(
        o,
        [
          [0, -64],
          [22, -52],
          [52, -74],
          [112, -34],
          [96, 14],
          [44, 12],
          [30, 54],
          [0, 78],
        ],
        285,
        100,
        18,
        55,
      ),
        ma(o, [
          [0, -46],
          [18, -38],
          [42, -54],
          [78, -28],
          [62, 0],
          [20, 0],
          [0, 40],
        ]),
        (o.fillStyle = "rgba(20,0,40,.6)"),
        o.fill(),
        (o.strokeStyle = J(285, 100, 75, 0.7)),
        (o.lineWidth = 2),
        o.stroke(),
        Wt(o, 0, -12, 28, 320, 65));
      for (const f of [-1, 1])
        (Wt(o, f * 80, -26, 10, 300, 70), Wt(o, f * 36, 28, 8, 300, 70));
    } else {
      const f = o.createRadialGradient(0, -10, 10, 0, 0, 110);
      (f.addColorStop(0, J(170, 50, 45)),
        f.addColorStop(1, J(170, 60, 12)),
        (o.fillStyle = f),
        (o.shadowColor = J(170, 100, 60)),
        (o.shadowBlur = 20),
        o.beginPath(),
        o.ellipse(0, 0, 112, 82, 0, 0, 6.2832),
        o.fill(),
        (o.shadowBlur = 0),
        (o.strokeStyle = J(170, 100, 70)),
        (o.lineWidth = 3),
        o.stroke(),
        (o.lineWidth = 2));
      for (const d of [0.78, 0.55])
        ((o.strokeStyle = J(170, 100, 70, 0.55)),
          o.beginPath(),
          o.ellipse(0, 0, 112 * d, 82 * d, 0, 0, 6.2832),
          o.stroke());
      for (let d = 0; d < 6; d++) {
        const y = (d / 6) * 6.2832 + 0.5;
        Wt(o, Math.cos(y) * 80, Math.sin(y) * 58, 9, 190, 70);
      }
      (Wt(o, 0, 0, 30, 60, 65),
        (o.fillStyle = J(170, 40, 18)),
        (o.strokeStyle = J(170, 100, 70)),
        (o.lineWidth = 2));
      for (const d of [-1, 1])
        (o.beginPath(),
          o.roundRect(d * 56 - 7, 60, 14, 30, 4),
          o.fill(),
          o.stroke());
    }
  });
}
const Mh = [
  "#ffffff",
  "#ffb347",
  "#ff5d73",
  "#7dffb0",
  "#d67bff",
  "#ffd166",
  "#4cc9f0",
];
function iv(c, s, o) {
  const u = [0, 1, 2, 3, 4, 5].map((d) => av(c, d)),
    f = [0, 1, 2].map((d) => nv(c, d));
  return {
    S: c,
    hue: o,
    ship: gh(c, s, o),
    flame: we(c, 30, 56, (d) => {
      const y = d.createLinearGradient(0, -26, 0, 26);
      (y.addColorStop(0, "rgba(255,255,255,.95)"),
        y.addColorStop(0.25, J(o + 10, 100, 70, 0.9)),
        y.addColorStop(1, J(o, 100, 50, 0)),
        (d.fillStyle = y),
        d.beginPath(),
        d.moveTo(-8, -26),
        d.quadraticCurveTo(-11, 0, 0, 26),
        d.quadraticCurveTo(11, 0, 8, -26),
        d.closePath(),
        d.fill());
    }),
    pb: we(c, 24, 48, (d) => {
      const y = d.createLinearGradient(0, -22, 0, 22);
      (y.addColorStop(0, "#fff"),
        y.addColorStop(0.5, J(o, 100, 70)),
        y.addColorStop(1, J(o, 100, 55, 0)),
        (d.shadowColor = J(o, 100, 65)),
        (d.shadowBlur = 8),
        (d.fillStyle = y),
        d.beginPath(),
        d.roundRect(-4, -22, 8, 44, 4),
        d.fill());
    }),
    eb: we(c, 36, 36, (d) => {
      (Wt(d, 0, 0, 17, 335, 62),
        (d.fillStyle = "#fff"),
        d.beginPath(),
        d.arc(0, 0, 4.5, 0, 6.2832),
        d.fill());
    }),
    missile: we(c, 30, 56, (d) => {
      d.scale(1, -1);
      const y = d.createLinearGradient(0, 0, 0, 26);
      (y.addColorStop(0, "rgba(255,200,80,.9)"),
        y.addColorStop(1, "rgba(255,80,0,0)"),
        (d.fillStyle = y),
        d.beginPath(),
        d.moveTo(-4, 6),
        d.lineTo(0, 26),
        d.lineTo(4, 6),
        d.fill(),
        (d.fillStyle = "#dfe6ee"),
        (d.strokeStyle = "#8aa"),
        (d.lineWidth = 1),
        d.beginPath(),
        d.roundRect(-4, -14, 8, 22, 2),
        d.fill(),
        d.stroke(),
        (d.fillStyle = "#ff4d5e"),
        d.beginPath(),
        d.moveTo(-4, -14),
        d.lineTo(0, -24),
        d.lineTo(4, -14),
        d.fill(),
        (d.fillStyle = "#789"),
        d.fillRect(-8, 0, 4, 8),
        d.fillRect(4, 0, 4, 8));
    }),
    gem: [150, 200, 285].map((d, y) =>
      we(c, 30 + y * 8, 30 + y * 8, (h) => {
        const b = 8 + y * 3.5;
        ((h.shadowColor = J(d, 100, 60)), (h.shadowBlur = 10));
        const v = h.createLinearGradient(-b, -b, b, b);
        (v.addColorStop(0, "#fff"),
          v.addColorStop(0.45, J(d, 100, 62)),
          v.addColorStop(1, J(d, 90, 35)),
          (h.fillStyle = v),
          h.beginPath(),
          h.moveTo(0, -b * 1.25),
          h.lineTo(b, 0),
          h.lineTo(0, b * 1.25),
          h.lineTo(-b, 0),
          h.closePath(),
          h.fill(),
          (h.shadowBlur = 0),
          (h.strokeStyle = "rgba(255,255,255,.8)"),
          (h.lineWidth = 1.2),
          h.stroke());
      }),
    ),
    coin: we(c, 34, 34, (d) => {
      ((d.shadowColor = "#ffcf40"), (d.shadowBlur = 10));
      const y = d.createRadialGradient(-3, -3, 1, 0, 0, 12);
      (y.addColorStop(0, "#fff7c2"),
        y.addColorStop(0.6, "#ffc928"),
        y.addColorStop(1, "#c98a00"),
        (d.fillStyle = y),
        d.beginPath(),
        d.arc(0, 0, 11, 0, 6.2832),
        d.fill(),
        (d.shadowBlur = 0),
        (d.strokeStyle = "#fff0a0"),
        (d.lineWidth = 1.5),
        d.stroke(),
        (d.fillStyle = "rgba(160,90,0,.7)"),
        d.beginPath(),
        d.moveTo(0, -6),
        d.lineTo(5, 0),
        d.lineTo(0, 6),
        d.lineTo(-5, 0),
        d.closePath(),
        d.fill());
    }),
    blade: we(c, 44, 44, (d) => {
      ((d.shadowColor = "#9ff"), (d.shadowBlur = 10));
      const y = d.createLinearGradient(-16, -16, 16, 16);
      (y.addColorStop(0, "#fff"),
        y.addColorStop(1, "#5ad7ff"),
        (d.fillStyle = y),
        d.beginPath(),
        d.moveTo(0, -18),
        d.quadraticCurveTo(10, -4, 4, 8),
        d.lineTo(0, 18),
        d.lineTo(-4, 8),
        d.quadraticCurveTo(-10, -4, 0, -18),
        d.fill());
    }),
    heart: we(c, 30, 30, (d) => {
      ((d.fillStyle = "#ff5d73"),
        (d.shadowColor = "#ff5d73"),
        (d.shadowBlur = 6),
        d.beginPath(),
        d.moveTo(0, 10),
        d.bezierCurveTo(-16, -2, -8, -14, 0, -6),
        d.bezierCurveTo(8, -14, 16, -2, 0, 10),
        d.fill());
    }),
    enemy: u,
    enemyW: u.map(Q0),
    boss: f,
    bossW: f.map(Q0),
    glow: Mh.map((d) =>
      we(c * 0.5, 40, 40, (y) => {
        const h = y.createRadialGradient(0, 0, 0, 0, 0, 20);
        (h.addColorStop(0, "rgba(255,255,255,1)"),
          h.addColorStop(0.25, d),
          h.addColorStop(1, "rgba(0,0,0,0)"),
          (y.fillStyle = h),
          y.fillRect(-20, -20, 40, 40));
      }),
    ),
    shield: we(c, 120, 120, (d) => {
      const y = d.createRadialGradient(0, 0, 36, 0, 0, 54);
      (y.addColorStop(0, "rgba(80,180,255,0)"),
        y.addColorStop(0.8, "rgba(100,200,255,.35)"),
        y.addColorStop(1, "rgba(180,240,255,.9)"),
        (d.fillStyle = y),
        d.beginPath(),
        d.arc(0, 0, 54, 0, 6.2832),
        d.fill());
    }),
  };
}
const en = 540,
  pe = 1024;
function sv(c, s) {
  const o = Sh(s * 13 + 5),
    u = Math.min(c, 1.25),
    f = document.createElement("canvas");
  ((f.width = Math.ceil(en * u)), (f.height = Math.ceil(pe * u)));
  const d = f.getContext("2d");
  (d.scale(u, u), (d.fillStyle = J(s, 60, 5)), d.fillRect(0, 0, en, pe));
  for (let b = 0; b < 9; b++) {
    const v = o() * en,
      g = o() * pe,
      _ = 120 + o() * 220,
      U = s + (o() - 0.5) * 70;
    for (const q of [-pe, 0, pe]) {
      const V = d.createRadialGradient(v, g + q, 0, v, g + q, _);
      (V.addColorStop(0, J(U, 80, 38, 0.32)),
        V.addColorStop(0.5, J(U, 80, 28, 0.14)),
        V.addColorStop(1, J(U, 80, 20, 0)),
        (d.fillStyle = V),
        d.fillRect(v - _, g + q - _, _ * 2, _ * 2));
    }
  }
  for (let b = 0; b < 170; b++) {
    const v = o() * en,
      g = o() * pe,
      _ = 0.6 + o() * 0.8;
    ((d.fillStyle = J(s + o() * 80 - 20, 70, 85, 0.4 + o() * 0.5)),
      d.beginPath(),
      d.arc(v, g, _, 0, 6.2832),
      d.fill());
  }
  const y = 44,
    h = new Float32Array(y * 4);
  for (let b = 0; b < y; b++)
    ((h[b * 4] = o() * en),
      (h[b * 4 + 1] = o() * pe),
      (h[b * 4 + 2] = 1 + o() * 1.6),
      (h[b * 4 + 3] = 0.45 + o() * 0.55));
  return { hue: s, nebula: f, near: h };
}
const lo = {};
function Th(c, s) {
  const o = c + s;
  return (lo[o] || (lo[o] = gh(1.6, c, s).c.toDataURL("image/png")), lo[o]);
}
function uv({ save: c, update: s, onStart: o }) {
  const u = As.filter((b) => c.ships.includes(b.id)),
    f = Es[c.ship] ?? As[0],
    d = u.findIndex((b) => b.id === f.id),
    y = (b) => {
      const v = u[(d + b + u.length) % u.length];
      s((g) => ({ ...g, ship: v.id }));
    },
    h = (b) =>
      s((v) => ({ ...v, diff: Math.min(v.maxDiff, Math.max(1, v.diff + b)) }));
  return p.jsxs("div", {
    className: "flex h-full flex-col items-center px-4 pb-3",
    children: [
      p.jsxs("div", {
        className: "pt-1 text-center",
        children: [
          p.jsxs("h1", {
            className:
              "bg-gradient-to-b from-white via-cyan-200 to-sky-500 bg-clip-text text-[34px] font-black leading-[1.12] tracking-wide text-transparent drop-shadow-[0_0_14px_rgba(76,201,240,.6)]",
            children: ["ЗВЁЗДНЫЙ", p.jsx("br", {}), "РАЗЛОМ"],
          }),
          p.jsx("p", {
            className:
              "mt-1.5 text-sm font-semibold tracking-widest text-cyan-200/80",
            children: "РОГАЛИК-ШУТЕР",
          }),
        ],
      }),
      p.jsxs("div", {
        className:
          "relative my-1 flex min-h-0 w-full flex-1 flex-col items-center justify-center",
        children: [
          p.jsx("div", {
            className:
              "absolute inset-x-6 top-1/2 h-40 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-2xl",
          }),
          p.jsxs("div", {
            className: "flex w-full items-center justify-between",
            children: [
              p.jsx("button", {
                disabled: u.length < 2,
                onClick: () => y(-1),
                className:
                  "h-14 w-14 rounded-full border border-white/15 bg-black/40 text-2xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Предыдущий корабль",
                children: "◀",
              }),
              p.jsx("img", {
                src: Th(f.id, f.hue),
                alt: f.name,
                className:
                  "floaty relative h-[150px] w-[150px] drop-shadow-[0_8px_22px_rgba(76,201,240,.45)]",
                draggable: !1,
              }),
              p.jsx("button", {
                disabled: u.length < 2,
                onClick: () => y(1),
                className:
                  "h-14 w-14 rounded-full border border-white/15 bg-black/40 text-2xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Следующий корабль",
                children: "▶",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "mt-1 text-center",
            children: [
              p.jsx("div", {
                className: "text-2xl font-black",
                children: f.name,
              }),
              p.jsx("div", {
                className:
                  "mx-auto mt-0.5 max-w-[300px] text-sm leading-snug text-slate-300",
                children: f.desc,
              }),
            ],
          }),
        ],
      }),
      p.jsxs(ai, {
        className: "mb-3 w-full",
        children: [
          p.jsxs("div", {
            className: "flex items-center justify-between",
            children: [
              p.jsx("button", {
                disabled: c.diff <= 1,
                onClick: () => h(-1),
                className:
                  "h-11 w-11 rounded-xl bg-white/10 text-xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Сложность меньше",
                children: "−",
              }),
              p.jsxs("div", {
                className: "text-center",
                children: [
                  p.jsxs("div", {
                    className: "text-lg font-black",
                    children: ["Сложность ", c.diff],
                  }),
                  p.jsxs("div", {
                    className: "text-[13px] leading-tight text-slate-300",
                    children: [
                      "Враги ×",
                      ho(c.diff).toFixed(1),
                      " HP · награда ×",
                      ph(c.diff).toFixed(1),
                    ],
                  }),
                ],
              }),
              p.jsx("button", {
                disabled: c.diff >= c.maxDiff,
                onClick: () => h(1),
                className:
                  "h-11 w-11 rounded-xl bg-white/10 text-xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Сложность больше",
                children: "+",
              }),
            ],
          }),
          c.diff === c.maxDiff &&
            c.maxDiff < 10 &&
            p.jsxs("div", {
              className: "mt-1.5 text-center text-[13px] text-amber-200/90",
              children: [
                "Дойди до волны 10 — откроется сложность ",
                c.maxDiff + 1,
              ],
            }),
        ],
      }),
      p.jsx(Kt, {
        onClick: o,
        className: "pulse-glow w-full py-4 text-2xl tracking-wide",
        children: "▶ В БОЙ",
      }),
      p.jsxs("div", {
        className: "mt-3 grid w-full grid-cols-3 gap-2 text-center",
        children: [
          p.jsx(ao, {
            label: "Рекорд",
            value: `${c.bestWave || "—"}`,
            icon: "🏆",
          }),
          p.jsx(ao, { label: "Забегов", value: Ye(c.stats.runs), icon: "🚀" }),
          p.jsx(ao, { label: "Перерожд.", value: `${c.rebirths}`, icon: "♻️" }),
        ],
      }),
    ],
  });
}
function ao({ label: c, value: s, icon: o }) {
  return p.jsxs("div", {
    className: "rounded-xl border border-white/10 bg-black/30 py-1.5",
    children: [
      p.jsxs("div", {
        className: "text-base font-extrabold leading-tight",
        children: [o, " ", s],
      }),
      p.jsx("div", { className: "text-xs text-slate-400", children: c }),
    ],
  });
}
function cv({ save: c, update: s, toast: o }) {
  const [u, f] = zt.useState("atk"),
    d = D0.find((v) => v.id === u),
    y = mo(c, u),
    h = Ns.filter((v) => v.branch === u),
    b = (v) => {
      const g = L0(c, v);
      if (!g.ok) {
        o(g.reason ?? "Нельзя");
        return;
      }
      (gt.play("level"),
        s((_) => ({
          ..._,
          shards: _.shards - g.cost,
          meta: { ..._.meta, [v]: an(_, v) + 1 },
        })));
    };
  return p.jsxs("div", {
    className: "flex h-full flex-col px-3",
    children: [
      p.jsx("div", {
        className: "mb-2 grid grid-cols-3 gap-2",
        children: D0.map((v) =>
          p.jsxs(
            "button",
            {
              onClick: () => f(v.id),
              className: xe(
                "rounded-xl border-2 py-2 text-center transition active:scale-95",
                v.id === u
                  ? "bg-white/10"
                  : "border-white/10 bg-black/30 opacity-70",
              ),
              style:
                v.id === u
                  ? { borderColor: v.color, boxShadow: `0 0 14px ${v.color}66` }
                  : void 0,
              children: [
                p.jsx("div", {
                  className: "text-xl leading-none",
                  children: v.icon,
                }),
                p.jsx("div", {
                  className: "mt-0.5 text-sm font-extrabold",
                  children: v.name,
                }),
                p.jsxs("div", {
                  className: "text-xs text-slate-400",
                  children: [mo(c, v.id), " ур."],
                }),
              ],
            },
            v.id,
          ),
        ),
      }),
      p.jsxs("div", {
        className: "mb-2 text-center text-sm text-slate-300",
        children: [
          d.desc,
          " · вложено ",
          p.jsx("b", { style: { color: d.color }, children: y }),
        ],
      }),
      p.jsxs("div", {
        className: "scroll-y relative min-h-0 flex-1 pb-3",
        children: [
          p.jsx("div", {
            className:
              "absolute bottom-6 left-[27px] top-6 w-1 rounded-full opacity-40",
            style: { background: d.color },
          }),
          p.jsx("div", {
            className: "space-y-2.5",
            children: h.map((v) => {
              const g = an(c, v.id),
                _ = g >= v.max,
                U = y < v.req,
                q = L0(c, v.id);
              return p.jsxs(
                "div",
                {
                  className: xe(
                    "relative flex items-center gap-3 rounded-2xl border p-2.5",
                    U
                      ? "border-white/5 bg-black/40 opacity-60"
                      : "border-white/15 bg-slate-900/80",
                  ),
                  children: [
                    p.jsx("div", {
                      className:
                        "relative z-10 flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl border-2 text-2xl",
                      style: {
                        borderColor: U ? "#445" : d.color,
                        background: "#0b1030",
                      },
                      children: U ? "🔒" : v.icon,
                    }),
                    p.jsxs("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        p.jsxs("div", {
                          className:
                            "flex items-baseline justify-between gap-2",
                          children: [
                            p.jsx("div", {
                              className:
                                "text-[15px] font-extrabold leading-tight",
                              children: v.name,
                            }),
                            p.jsxs("div", {
                              className:
                                "shrink-0 text-sm font-bold text-slate-300",
                              children: [g, "/", v.max],
                            }),
                          ],
                        }),
                        p.jsx("div", {
                          className: "text-[13px] leading-snug text-slate-300",
                          children: U
                            ? `Нужно ${v.req} ур. в ветке`
                            : _
                              ? v.fmt(g * v.per)
                              : g === 0
                                ? v.fmt(v.per)
                                : `${v.fmt(g * v.per)} → ${v.fmt((g + 1) * v.per).replace(/^[+−]/, "")}`,
                        }),
                        p.jsx("div", {
                          className:
                            "mt-1 h-1.5 overflow-hidden rounded-full bg-black/50",
                          children: p.jsx("div", {
                            className: "h-full rounded-full",
                            style: {
                              width: `${(g / v.max) * 100}%`,
                              background: d.color,
                            },
                          }),
                        }),
                      ],
                    }),
                    p.jsx("button", {
                      onClick: () => b(v.id),
                      disabled: U || _,
                      className: xe(
                        "w-[78px] shrink-0 rounded-xl px-1 py-2 text-center text-sm font-extrabold transition active:scale-90",
                        _
                          ? "bg-emerald-600/40 text-emerald-200"
                          : q.ok
                            ? "bg-gradient-to-b from-amber-300 to-orange-500 text-slate-900"
                            : "bg-slate-700/80 text-slate-300",
                      ),
                      children: _
                        ? "МАКС"
                        : p.jsxs(p.Fragment, {
                            children: ["💎 ", Ye(F0(v, g))],
                          }),
                    }),
                  ],
                },
                v.id,
              );
            }),
          }),
        ],
      }),
    ],
  });
}
const no = (c) => (c === 1 ? "×1" : `×${c.toFixed(2).replace(/0$/, "")}`);
function ov({ save: c, update: s, toast: o }) {
  return p.jsx("div", {
    className: "scroll-y h-full space-y-3 px-3 pb-3",
    children: As.map((u) => {
      const f = c.ships.includes(u.id),
        d = c.ship === u.id,
        y = u.cost.shards ?? 0,
        h = u.cost.cores ?? 0,
        b = c.shards >= y && c.cores >= h,
        v = Object.entries(u.start)
          .map(([g, _]) => `${ha[g].icon} ${ha[g].name} ${_}`)
          .join(", ");
      return p.jsxs(
        "div",
        {
          className: xe(
            "rounded-2xl border-2 bg-slate-900/80 p-3",
            d
              ? "border-cyan-400 shadow-[0_0_16px_rgba(76,201,240,.4)]"
              : "border-white/10",
          ),
          children: [
            p.jsxs("div", {
              className: "flex items-center gap-3",
              children: [
                p.jsx("img", {
                  src: Th(u.id, u.hue),
                  alt: u.name,
                  className: xe(
                    "h-[84px] w-[84px] shrink-0",
                    !f && "brightness-50 grayscale",
                  ),
                  draggable: !1,
                }),
                p.jsxs("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    p.jsx("div", {
                      className: "text-xl font-black leading-tight",
                      children: u.name,
                    }),
                    p.jsx("div", {
                      className: "text-[13px] leading-snug text-slate-300",
                      children: u.desc,
                    }),
                  ],
                }),
              ],
            }),
            p.jsxs("div", {
              className: "mt-2 grid grid-cols-4 gap-1.5 text-center text-xs",
              children: [
                p.jsx(Ts, { label: "HP", v: no(u.hp), good: u.hp >= 1 }),
                p.jsx(Ts, { label: "Урон", v: no(u.dmg), good: u.dmg >= 1 }),
                p.jsx(Ts, {
                  label: "Скорость",
                  v: no(u.rate),
                  good: u.rate >= 1,
                }),
                p.jsx(Ts, {
                  label: "Крит",
                  v: `+${Math.round(u.crit * 100 + 5)}%`,
                  good: u.crit > 0,
                }),
              ],
            }),
            v &&
              p.jsxs("div", {
                className: "mt-1.5 text-[13px] text-amber-200",
                children: ["Старт: ", v],
              }),
            p.jsx("div", {
              className: "mt-2.5",
              children: f
                ? p.jsx(Kt, {
                    tone: d ? "gray" : "cyan",
                    disabled: d,
                    className: "w-full py-2.5",
                    onClick: () => s((g) => ({ ...g, ship: u.id })),
                    children: d ? "✔ Выбран" : "Выбрать",
                  })
                : p.jsxs(Kt, {
                    tone: b ? "gold" : "gray",
                    className: "w-full py-2.5",
                    onClick: () => {
                      if (!b)
                        return o(
                          h && c.cores < h
                            ? "Не хватает ядер перерождения"
                            : "Не хватает осколков",
                        );
                      (gt.play("level"),
                        s((g) => ({
                          ...g,
                          shards: g.shards - y,
                          cores: g.cores - h,
                          ships: [...g.ships, u.id],
                          ship: u.id,
                        })),
                        o(`${u.name} открыт!`));
                    },
                    children: [
                      "Открыть: ",
                      y > 0 && p.jsxs(p.Fragment, { children: ["💎 ", Ye(y)] }),
                      h > 0 && p.jsxs(p.Fragment, { children: ["⚛️ ", h] }),
                    ],
                  }),
            }),
          ],
        },
        u.id,
      );
    }),
  });
}
function Ts({ label: c, v: s, good: o }) {
  return p.jsxs("div", {
    className: "rounded-lg bg-black/40 py-1",
    children: [
      p.jsx("div", {
        className: xe(
          "text-sm font-extrabold",
          o ? "text-emerald-300" : "text-rose-300",
        ),
        children: s,
      }),
      p.jsx("div", { className: "text-slate-400", children: c }),
    ],
  });
}
function fv({ save: c, update: s, toast: o }) {
  const [u, f] = zt.useState(!1),
    d = yo(c.cycleBest),
    y = c.cycleBest >= ro,
    h = yo(c.cycleBest + 5);
  return p.jsxs("div", {
    className: "scroll-y h-full space-y-3 px-3 pb-3",
    children: [
      p.jsxs(ai, {
        className:
          "border-violet-400/30 bg-gradient-to-b from-violet-900/40 to-slate-900/70",
        children: [
          p.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              p.jsx("div", { className: "text-5xl", children: "♻️" }),
              p.jsxs("div", {
                children: [
                  p.jsx("div", {
                    className: "text-xl font-black leading-tight",
                    children: "Перерождение",
                  }),
                  p.jsxs("div", {
                    className: "text-[13px] leading-snug text-slate-300",
                    children: [
                      "Сбрасывает древо улучшений и осколки, но даёт ",
                      p.jsx("b", {
                        className: "text-violet-300",
                        children: "ядра ⚛️",
                      }),
                      " и постоянный бонус: +5% урона/HP и +10% осколков за каждое перерождение.",
                    ],
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "mt-3 grid grid-cols-3 gap-2 text-center",
            children: [
              p.jsx(io, {
                label: "Лучшая волна цикла",
                value: String(c.cycleBest),
              }),
              p.jsx(io, {
                label: "Получишь ядер",
                value: `⚛️ ${d}`,
                accent: !0,
              }),
              p.jsx(io, { label: "Перерождений", value: String(c.rebirths) }),
            ],
          }),
          y
            ? p.jsxs("div", {
                className: "mt-3 text-center text-[13px] text-slate-300",
                children: [
                  "Дойдёшь до волны ",
                  c.cycleBest + 5,
                  " — получишь ⚛️ ",
                  h,
                  ". Вложено в древо: ",
                  lv(c),
                  " ур.",
                ],
              })
            : p.jsxs("div", {
                className:
                  "mt-3 rounded-xl bg-black/40 p-2.5 text-center text-sm text-amber-200",
                children: [
                  "Доберись до волны ",
                  ro,
                  ", чтобы переродиться. Сейчас: ",
                  c.cycleBest,
                  ".",
                ],
              }),
          p.jsx(Kt, {
            tone: "violet",
            disabled: !y,
            className: "mt-3 w-full py-3 text-lg",
            onClick: () => f(!0),
            children: "♻️ Переродиться",
          }),
        ],
      }),
      p.jsxs("div", {
        className: "flex items-center justify-between px-1",
        children: [
          p.jsx("div", {
            className: "text-lg font-black",
            children: "Дар предков",
          }),
          p.jsxs("div", {
            className:
              "rounded-full bg-black/40 px-3 py-1 text-base font-extrabold text-violet-300",
            children: ["⚛️ ", c.cores],
          }),
        ],
      }),
      W0.map((b) => {
        const v = ln(c, b.id),
          g = v >= b.max,
          _ = tv(c, b.id);
        return p.jsxs(
          "div",
          {
            className:
              "flex items-center gap-3 rounded-2xl border border-violet-400/20 bg-slate-900/80 p-2.5",
            children: [
              p.jsx("div", {
                className:
                  "flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl border-2 border-violet-400/70 bg-[#0b1030] text-2xl",
                children: b.icon,
              }),
              p.jsxs("div", {
                className: "min-w-0 flex-1",
                children: [
                  p.jsxs("div", {
                    className: "flex items-baseline justify-between gap-2",
                    children: [
                      p.jsx("div", {
                        className: "text-[15px] font-extrabold leading-tight",
                        children: b.name,
                      }),
                      p.jsxs("div", {
                        className: "shrink-0 text-sm font-bold text-slate-300",
                        children: [v, "/", b.max],
                      }),
                    ],
                  }),
                  p.jsx("div", {
                    className: "text-[13px] leading-snug text-slate-300",
                    children:
                      v === 0
                        ? b.fmt(b.per)
                        : g
                          ? b.fmt(v * b.per)
                          : `${b.fmt(v * b.per)} → ${b.fmt((v + 1) * b.per).replace(/^[+−]/, "")}`,
                  }),
                ],
              }),
              p.jsx("button", {
                disabled: g,
                onClick: () => {
                  if (!_.ok) return o(_.reason ?? "Нельзя");
                  (gt.play("level"),
                    s((U) => ({
                      ...U,
                      cores: U.cores - _.cost,
                      perks: { ...U.perks, [b.id]: ln(U, b.id) + 1 },
                    })));
                },
                className: xe(
                  "w-[70px] shrink-0 rounded-xl px-1 py-2 text-center text-sm font-extrabold transition active:scale-90",
                  g
                    ? "bg-emerald-600/40 text-emerald-200"
                    : _.ok
                      ? "bg-gradient-to-b from-fuchsia-400 to-violet-600 text-white"
                      : "bg-slate-700/80 text-slate-300",
                ),
                children: g
                  ? "МАКС"
                  : p.jsxs(p.Fragment, { children: ["⚛️ ", I0(b, v)] }),
              }),
            ],
          },
          b.id,
        );
      }),
      u &&
        p.jsx(vo, {
          onClose: () => f(!1),
          children: p.jsxs("div", {
            className: "text-center",
            children: [
              p.jsx("div", { className: "text-5xl", children: "♻️" }),
              p.jsx("div", {
                className: "mt-1 text-2xl font-black",
                children: "Переродиться?",
              }),
              p.jsxs("p", {
                className: "mt-2 text-[15px] leading-snug text-slate-300",
                children: [
                  "Ты получишь ",
                  p.jsxs("b", {
                    className: "text-violet-300",
                    children: ["⚛️ ", d],
                  }),
                  ". Древо улучшений сбросится, осколки",
                  ln(c, "c_keep") > 0 ? " (кроме доли «Сейфа»)" : "",
                  " обнулятся (",
                  Ye(c.shards),
                  " 💎). Корабли, ядра и дары предков останутся.",
                ],
              }),
              p.jsxs("div", {
                className: "mt-4 grid grid-cols-2 gap-3",
                children: [
                  p.jsx(Kt, {
                    tone: "gray",
                    onClick: () => f(!1),
                    children: "Отмена",
                  }),
                  p.jsx(Kt, {
                    tone: "violet",
                    onClick: () => {
                      (s((b) => ev(b)),
                        f(!1),
                        gt.play("level"),
                        o(`Перерождение! +${d} ядер`));
                    },
                    children: "Да!",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
function io({ label: c, value: s, accent: o }) {
  return p.jsxs("div", {
    className: "rounded-xl bg-black/40 px-1 py-2",
    children: [
      p.jsx("div", {
        className: xe("text-lg font-black", o && "text-violet-300"),
        children: s,
      }),
      p.jsx("div", {
        className: "text-xs leading-tight text-slate-400",
        children: c,
      }),
    ],
  });
}
function rv({ save: c, update: s, replace: o, toast: u }) {
  const f = zt.useRef(null),
    [d, y] = zt.useState(null),
    [h, b] = zt.useState(0),
    v = (g, _) => s((U) => ({ ...U, settings: { ...U.settings, [g]: _ } }));
  return p.jsxs("div", {
    className: "scroll-y h-full space-y-3 px-3 pb-3",
    children: [
      p.jsxs(ai, {
        children: [
          p.jsx("div", {
            className: "text-lg font-black",
            children: "💾 Сохранение",
          }),
          p.jsx("p", {
            className: "mt-1 text-[13px] leading-snug text-slate-300",
            children:
              "Прогресс автоматически хранится в браузере. Чтобы перенести его или сделать копию — сохрани в файл и загрузи позже.",
          }),
          p.jsxs("div", {
            className: "mt-3 grid grid-cols-2 gap-2.5",
            children: [
              p.jsx(Kt, {
                tone: "green",
                onClick: () => {
                  const g = sy(c);
                  u(`Файл сохранён: ${g}`);
                },
                children: "⬇ В файл",
              }),
              p.jsx(Kt, {
                tone: "cyan",
                onClick: () => f.current?.click(),
                children: "⬆ Из файла",
              }),
            ],
          }),
          p.jsx("input", {
            ref: f,
            type: "file",
            accept: ".json,application/json",
            className: "hidden",
            onChange: async (g) => {
              const _ = g.target.files?.[0];
              if (((g.target.value = ""), !!_))
                try {
                  y(await uy(_));
                } catch (U) {
                  u(
                    U instanceof Error
                      ? U.message
                      : "Не удалось прочитать файл",
                  );
                }
            },
          }),
        ],
      }),
      p.jsxs(ai, {
        children: [
          p.jsx("div", {
            className: "mb-2 text-lg font-black",
            children: "⚙️ Настройки",
          }),
          p.jsx(V0, {
            label: "Звук",
            on: c.settings.sound,
            onChange: (g) => {
              ((gt.enabled = g), g && gt.unlock(), v("sound", g));
            },
          }),
          p.jsx(V0, {
            label: "Вибрация",
            on: c.settings.vibe,
            onChange: (g) => v("vibe", g),
          }),
          p.jsx("div", {
            className: "mt-2 text-[15px] font-bold",
            children: "Графика",
          }),
          p.jsx("div", {
            className: "mt-1.5 grid grid-cols-3 gap-2",
            children: ["Авто", "Высокая", "Экономия"].map((g, _) =>
              p.jsx(
                "button",
                {
                  onClick: () =>
                    s((U) => ({
                      ...U,
                      settings: { ...U.settings, quality: _ },
                    })),
                  className: xe(
                    "rounded-xl border py-2 text-sm font-bold active:scale-95",
                    c.settings.quality === _
                      ? "border-cyan-400 bg-cyan-500/20"
                      : "border-white/10 bg-black/30",
                  ),
                  children: g,
                },
                g,
              ),
            ),
          }),
          p.jsx("div", {
            className: "mt-1 text-xs text-slate-400",
            children: "«Авто» сама снижает эффекты, если игра тормозит.",
          }),
        ],
      }),
      p.jsxs(ai, {
        children: [
          p.jsx("div", {
            className: "mb-1 text-lg font-black",
            children: "📊 Статистика",
          }),
          p.jsx(ra, { k: "Забегов", v: Ye(c.stats.runs) }),
          p.jsx(ra, { k: "Убито врагов", v: Ye(c.stats.kills) }),
          p.jsx(ra, { k: "Боссов повержено", v: Ye(c.stats.bosses) }),
          p.jsx(ra, { k: "Время в игре", v: xh(c.stats.time) }),
          p.jsx(ra, { k: "Осколков добыто", v: Ye(c.stats.shardsTotal) }),
          p.jsx(ra, { k: "Лучшая волна", v: String(c.bestWave) }),
          p.jsx(ra, { k: "Перерождений", v: String(c.rebirths) }),
        ],
      }),
      p.jsx(Kt, {
        tone: "red",
        className: "w-full",
        onClick: () => b(1),
        children: "🗑 Сбросить весь прогресс",
      }),
      p.jsx("div", {
        className: "pb-1 text-center text-xs text-slate-500",
        children: "Звёздный разлом · v1.0",
      }),
      d &&
        p.jsx(vo, {
          onClose: () => y(null),
          children: p.jsxs("div", {
            className: "text-center",
            children: [
              p.jsx("div", { className: "text-4xl", children: "📂" }),
              p.jsx("div", {
                className: "mt-1 text-xl font-black",
                children: "Загрузить сохранение?",
              }),
              p.jsx("p", {
                className: "mt-2 text-sm text-slate-300",
                children: "Текущий прогресс будет заменён.",
              }),
              p.jsxs("div", {
                className:
                  "mt-2 rounded-xl bg-black/40 p-2.5 text-left text-sm leading-relaxed",
                children: [
                  "💎 Осколки: ",
                  p.jsx("b", { children: Ye(d.shards) }),
                  p.jsx("br", {}),
                  "⚛️ Ядра: ",
                  p.jsx("b", { children: d.cores }),
                  " · ♻️ Перерождений: ",
                  p.jsx("b", { children: d.rebirths }),
                  p.jsx("br", {}),
                  "🏆 Лучшая волна: ",
                  p.jsx("b", { children: d.bestWave }),
                ],
              }),
              p.jsxs("div", {
                className: "mt-4 grid grid-cols-2 gap-3",
                children: [
                  p.jsx(Kt, {
                    tone: "gray",
                    onClick: () => y(null),
                    children: "Отмена",
                  }),
                  p.jsx(Kt, {
                    tone: "green",
                    onClick: () => {
                      (o(d), y(null), u("Сохранение загружено!"));
                    },
                    children: "Загрузить",
                  }),
                ],
              }),
            ],
          }),
        }),
      h > 0 &&
        p.jsx(vo, {
          onClose: () => b(0),
          children: p.jsxs("div", {
            className: "text-center",
            children: [
              p.jsx("div", { className: "text-4xl", children: "⚠️" }),
              p.jsx("div", {
                className: "mt-1 text-xl font-black",
                children: h === 1 ? "Сбросить прогресс?" : "Точно удалить всё?",
              }),
              p.jsx("p", {
                className: "mt-2 text-sm text-slate-300",
                children:
                  h === 1
                    ? "Будут удалены все улучшения, корабли и ядра."
                    : "Это действие нельзя отменить. Сначала сохрани файл, если нужна копия.",
              }),
              p.jsxs("div", {
                className: "mt-4 grid grid-cols-2 gap-3",
                children: [
                  p.jsx(Kt, {
                    tone: "gray",
                    onClick: () => b(0),
                    children: "Отмена",
                  }),
                  p.jsx(Kt, {
                    tone: "red",
                    onClick: () => {
                      h === 1
                        ? b(2)
                        : (o({ ...xo(), settings: c.settings }),
                          b(0),
                          u("Прогресс сброшен"));
                    },
                    children: h === 1 ? "Дальше" : "Удалить",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
function V0({ label: c, on: s, onChange: o }) {
  return p.jsxs("button", {
    onClick: () => o(!s),
    className: "flex w-full items-center justify-between py-1.5",
    children: [
      p.jsx("span", { className: "text-[15px] font-bold", children: c }),
      p.jsx("span", {
        className: xe(
          "relative h-7 w-12 rounded-full transition",
          s ? "bg-emerald-500" : "bg-slate-600",
        ),
        children: p.jsx("span", {
          className: xe(
            "absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all",
            s ? "left-[22px]" : "left-0.5",
          ),
        }),
      }),
    ],
  });
}
function ra({ k: c, v: s }) {
  return p.jsxs("div", {
    className:
      "flex justify-between border-b border-white/5 py-1 text-[15px] last:border-0",
    children: [
      p.jsx("span", { className: "text-slate-300", children: c }),
      p.jsx("b", { children: s }),
    ],
  });
}
const P = 540,
  li = 14,
  dv = 3.4,
  hv = 15,
  so = 16;
class Ql {
  items = [];
  cur = 0;
  constructor(s, o) {
    for (let u = 0; u < s; u++) this.items.push(o());
  }
  get() {
    const s = this.items.length;
    for (let o = 0; o < s; o++) {
      const u = (this.cur + o) % s,
        f = this.items[u];
      if (!f.a) return ((this.cur = u + 1), (f.a = !0), f);
    }
    return null;
  }
  clear() {
    for (const s of this.items) s.a = !1;
  }
}
const mv = [1, 1.3, 6, 2.5, 0.8, 3.5],
  yv = [95, 85, 48, 70, 175, 110],
  vv = [20, 20, 34, 24, 18, 28],
  bv = [1, 1.5, 5, 3, 1.5, 3],
  pv = [0.1, 0.1, 0.5, 0.25, 0.1, 0.18],
  uo = ["Матка Улья", "Жнец Бездны", "Левиафан"],
  K0 = [235, 275, 195, 330, 150],
  J0 = (c) => 1 + 0.12 * c + 0.012 * c * c,
  $0 = (c, s) => (8 + c * 1.1) * (1 + 0.1 * (s - 1)),
  co = (c) => Math.round(6 + 4 * c + 0.45 * c * c);
class xv {
  canvas;
  ctx;
  cfg;
  cb;
  base;
  P;
  H = 1170;
  S = 1;
  cssW = 360;
  cssH = 780;
  dpr = 1;
  prCap = 2;
  state = "play";
  spr;
  bd;
  bdCache = new Map();
  dirty = !0;
  raf = 0;
  lastTs = 0;
  destroyed = !1;
  px = P / 2;
  py = 900;
  tx = P / 2;
  ty = 900;
  tilt = 0;
  invuln = 0;
  hurtFlash = 0;
  fireT = 0;
  missileT = 2;
  novaT = 4;
  shieldT = 0;
  orbitA = 0;
  revives = 0;
  shake = 0;
  t = 0;
  wave = 1;
  waveT = 0;
  spawnT = 1;
  bossAlive = !1;
  bossRef = null;
  kills = 0;
  coins = 0;
  bossKills = 0;
  level = 1;
  xp = 0;
  need = co(1);
  pending = 0;
  rerolls = 0;
  lvls = {};
  offers = [];
  vacuum = 0;
  idc = 1;
  bgT = 0;
  bannerT = 0;
  bannerText = "";
  bannerSub = "";
  bannerSub2 = "";
  anomalyT = 0;
  fxq = 1;
  lowFx = !1;
  autoplay = !1;
  autoPick = !1;
  nextId = 1;
  bul;
  ebul;
  en;
  gems;
  parts;
  rings;
  txts;
  arcs;
  dragging = !1;
  dragId = -1;
  sx = 0;
  sy = 0;
  spx = 0;
  spy = 0;
  keys = {};
  frameAcc = 0;
  frameN = 0;
  badWindows = 0;
  tmpHit = [];
  cleanup = [];
  constructor(s, o, u) {
    ((this.canvas = s),
      (this.ctx = s.getContext("2d", { alpha: !1 })),
      (this.cfg = o),
      (this.cb = u),
      (this.base = o.base),
      (this.lowFx = o.quality === 2),
      (this.fxq = this.lowFx ? 0.5 : 1),
      (gt.enabled = o.sound));
    const f = this.base;
    ((this.P = {
      maxHp: f.maxHp,
      hp: f.maxHp,
      regen: f.regen,
      armor: f.armor,
      shieldMax: f.shields,
      shields: f.shields,
      dmgMul: f.dmgMul,
      rateMul: f.rateMul,
      crit: f.crit,
      critMul: f.critMul,
      guns: f.guns,
      pierce: 0,
      magnet: f.magnet,
      xpMul: f.xpMul,
      shardMul: f.shardMul,
      vamp: 0,
      missile: 0,
      chain: 0,
      orbit: 0,
      nova: 0,
      slow: 0,
      explode: 0,
    }),
      (this.bul = new Ql(240, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        dmg: 0,
        crit: !1,
        pierce: 0,
        kind: 0,
        ang: 0,
        tid: 0,
        tidx: 0,
        life: 0,
        hits: new Int32Array(6),
        nh: 0,
      }))),
      (this.ebul = new Ql(320, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        dmg: 0,
      }))),
      (this.en = new Ql(90, () => ({
        a: !1,
        id: 0,
        type: 0,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        hp: 0,
        maxHp: 0,
        r: 0,
        t: 0,
        ph: 0,
        spd: 0,
        cd: 0,
        flash: 0,
        slow: 0,
        slowF: 1,
        orbitCd: 0,
        xp: 0,
        ax: 0,
        boss: 0,
        hov: 0,
        rot: 0,
      }))),
      (this.gems = new Ql(200, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        v: 0,
        tier: 0,
        coin: !1,
      }))),
      (this.parts = new Ql(420, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        max: 1,
        size: 1,
        col: 0,
        drag: 0,
      }))),
      (this.rings = new Ql(24, () => ({
        a: !1,
        x: 0,
        y: 0,
        r: 0,
        rmax: 0,
        life: 0,
        max: 1,
        col: 0,
        w: 4,
      }))),
      (this.txts = new Ql(20, () => ({
        a: !1,
        x: 0,
        y: 0,
        life: 0,
        text: "",
        col: "#fff",
        size: 24,
      }))),
      (this.arcs = new Ql(24, () => ({
        a: !1,
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        life: 0,
      }))),
      (this.revives = f.revives),
      (this.rerolls = f.rerolls),
      (this.wave = o.startWave ?? 1));
    for (const [d, y] of Object.entries(f.startCards)) {
      for (let h = 1; h <= y; h++) ha[d].apply(this.P, 1, h);
      this.lvls[d] = y;
    }
    (this.setSize(360, 780, 2),
      this.bindInput(),
      (this.invuln = 1.5),
      (this.shieldT = 0),
      this.banner(
        `Волна ${this.wave}`,
        `${f.anomaly.icon} ${f.anomaly.name}`,
        3.4,
        f.anomaly.id === "calm" ? "" : f.anomaly.desc,
      ),
      (this.anomalyT = 4),
      this.wave % 10 === 0 && this.spawnBoss(),
      f.startLevel > 0 &&
        ((this.level = 1 + f.startLevel),
        (this.need = co(this.level)),
        (this.pending = f.startLevel),
        this.openLevelUp()),
      (this.raf = requestAnimationFrame(this.loop)));
  }
  setSize(s, o, u) {
    ((this.cssW = s), (this.cssH = o), (this.dpr = u));
    const f = Math.min(u, this.prCap),
      d = Math.max(2, Math.round(s * f)),
      y = Math.max(2, Math.round(o * f)),
      h = d / P,
      b = y / h;
    ((this.H = Math.min(1500, Math.max(760, b))),
      (this.canvas.width !== d || this.canvas.height !== y) &&
        ((this.canvas.width = d), (this.canvas.height = y)),
      (!this.spr || Math.abs(this.spr.S - h) / h > 0.02) &&
        ((this.S = h),
        (this.spr = iv(h, this.base.shipId, this.base.hue)),
        this.bdCache.clear(),
        (this.bd = this.getBackdrop())),
      (this.S = h));
    const v = this.H * 0.3,
      g = this.H - 80;
    ((this.py > g || this.py < v) &&
      ((this.py = Math.min(g, Math.max(v, this.H - 220))), (this.ty = this.py)),
      (this.dirty = !0));
  }
  getBackdrop() {
    const s = K0[Math.floor((this.wave - 1) / 10) % K0.length];
    let o = this.bdCache.get(s);
    return (o || ((o = sv(this.S, s)), this.bdCache.set(s, o)), o);
  }
  bindInput() {
    const s = this.canvas,
      o = (v) => {
        const g = s.getBoundingClientRect();
        return {
          x: ((v.clientX - g.left) * P) / g.width,
          y: ((v.clientY - g.top) * this.H) / g.height,
        };
      },
      u = (v) => {
        gt.unlock();
        const g = o(v);
        if (
          this.state === "play" &&
          Math.hypot(g.x - (P - 42), g.y - 56) < 48
        ) {
          this.pause();
          return;
        }
        if (!this.dragging) {
          ((this.dragging = !0),
            (this.dragId = v.pointerId),
            (this.sx = g.x),
            (this.sy = g.y),
            (this.spx = this.tx),
            (this.spy = this.ty));
          try {
            s.setPointerCapture(v.pointerId);
          } catch {}
        }
      },
      f = (v) => {
        if (!this.dragging || v.pointerId !== this.dragId) return;
        const g = o(v);
        ((this.tx = this.spx + (g.x - this.sx) * 1.25),
          (this.ty = this.spy + (g.y - this.sy) * 1.25));
      },
      d = (v) => {
        v.pointerId === this.dragId && (this.dragging = !1);
      },
      y = (v) => {
        ((this.keys[v.key.toLowerCase()] = !0),
          (v.key === "Escape" || v.key.toLowerCase() === "p") &&
            (this.state === "pause" ? this.resume() : this.pause()));
      },
      h = (v) => {
        this.keys[v.key.toLowerCase()] = !1;
      },
      b = () => {
        document.hidden && this.pause();
      };
    (s.addEventListener("pointerdown", u),
      s.addEventListener("pointermove", f),
      s.addEventListener("pointerup", d),
      s.addEventListener("pointercancel", d),
      window.addEventListener("keydown", y),
      window.addEventListener("keyup", h),
      document.addEventListener("visibilitychange", b),
      this.cleanup.push(() => {
        (s.removeEventListener("pointerdown", u),
          s.removeEventListener("pointermove", f),
          s.removeEventListener("pointerup", d),
          s.removeEventListener("pointercancel", d),
          window.removeEventListener("keydown", y),
          window.removeEventListener("keyup", h),
          document.removeEventListener("visibilitychange", b));
      }));
  }
  destroy() {
    ((this.destroyed = !0),
      cancelAnimationFrame(this.raf),
      this.cleanup.forEach((s) => s()),
      (this.cleanup = []));
  }
  pause() {
    this.state === "play" &&
      ((this.state = "pause"),
      (this.dragging = !1),
      this.cb.onPause(!0),
      (this.dirty = !0));
  }
  resume() {
    this.state === "pause" &&
      ((this.state = "play"), (this.lastTs = 0), this.cb.onPause(!1));
  }
  surrender() {
    this.state !== "over" && this.finish(!1);
  }
  getOwned() {
    return Object.entries(this.lvls)
      .filter(([, s]) => s > 0)
      .map(([s, o]) => ({ id: s, lvl: o }));
  }
  getInfo() {
    return {
      wave: this.wave,
      level: this.level,
      kills: this.kills,
      hp: this.P.hp,
      maxHp: this.P.maxHp,
    };
  }
  rollOffers() {
    const s = this.P,
      o = [];
    for (const y of P0) {
      const h = this.lvls[y.id] || 0;
      if (h >= y.max) continue;
      let b = y.weight;
      (y.id === "heal"
        ? (b = s.hp < s.maxHp * 0.7 ? 9 : 0)
        : h > 0 && (b *= 1.6),
        b > 0 && o.push({ c: y, w: b }));
    }
    const u = [],
      f = this.base.choices,
      d = this.base.luck;
    for (let y = 0; y < f && o.length; y++) {
      let h = 0;
      for (const U of o) h += U.w;
      let b = Math.random() * h,
        v = 0;
      for (; v < o.length - 1 && ((b -= o[v].w), !(b <= 0)); v++);
      const g = o[v].c;
      o.splice(v, 1);
      let _ = 0;
      if (!g.fixed) {
        const U = Math.random(),
          q = 0.04 + d * 0.4 + this.wave * 0.0012,
          V = 0.24 + d + this.wave * 0.004;
        _ = U < q ? 2 : U < q + V ? 1 : 0;
      }
      u.push({ id: g.id, rarity: _ });
    }
    return (u.length || u.push({ id: "heal", rarity: 0 }), u);
  }
  openLevelUp() {
    ((this.state = "levelup"),
      (this.dragging = !1),
      (this.offers = this.rollOffers()),
      gt.play("level"),
      this.cb.onLevelUp(this.offers, this.rerolls, this.level),
      (this.dirty = !0),
      this.autoPick &&
        setTimeout(
          () =>
            this.state === "levelup" &&
            this.pickCard(Math.floor(Math.random() * this.offers.length)),
          0,
        ));
  }
  pickCard(s) {
    if (this.state !== "levelup") return;
    const o = this.offers[s];
    if (!o) return;
    const u = ha[o.id],
      f = (this.lvls[o.id] || 0) + 1;
    ((this.lvls[o.id] = f),
      u.apply(this.P, oo[o.rarity].mult, f),
      gt.play("pick"),
      this.pending--,
      this.addText(this.px, this.py - 70, u.name, oo[o.rarity].color, 26),
      this.pending > 0
        ? this.openLevelUp()
        : ((this.state = "play"),
          (this.lastTs = 0),
          (this.invuln = Math.max(this.invuln, 0.8)),
          this.cb.onLevelUp(null, this.rerolls, this.level)));
  }
  reroll() {
    this.state !== "levelup" ||
      this.rerolls <= 0 ||
      (this.rerolls--,
      (this.offers = this.rollOffers()),
      gt.play("click"),
      this.cb.onLevelUp(this.offers, this.rerolls, this.level));
  }
  loop = (s) => {
    if (!this.destroyed)
      if (
        ((this.raf = requestAnimationFrame(this.loop)), this.state === "play")
      ) {
        this.lastTs === 0 && (this.lastTs = s);
        const o = s - this.lastTs;
        if (o < 12) return;
        this.lastTs = s;
        const u = Math.min(0.033, o / 1e3);
        (this.update(u), this.render(), this.watchFps(o));
      } else this.dirty && (this.render(), (this.dirty = !1));
  };
  watchFps(s) {
    if (
      !(this.cfg.quality !== 0 || this.lowFx) &&
      ((this.frameAcc += Math.min(s, 100)), ++this.frameN >= 90)
    ) {
      const o = this.frameAcc / this.frameN;
      ((this.badWindows = o > 26 ? this.badWindows + 1 : 0),
        (this.frameAcc = 0),
        (this.frameN = 0),
        this.badWindows >= 2 &&
          ((this.lowFx = !0),
          (this.fxq = 0.5),
          (this.prCap = 1.25),
          this.setSize(this.cssW, this.cssH, this.dpr)));
    }
  }
  simulate(s, o = 1 / 30) {
    let u = Math.round(s / o);
    for (; u-- > 0 && this.state !== "over";) {
      if (this.state === "levelup") {
        this.pickCard(Math.floor(Math.random() * this.offers.length));
        continue;
      }
      if (this.state !== "play") break;
      this.update(o);
    }
  }
  update(s) {
    const o = this.P;
    ((this.t += s),
      (this.bgT += s * (this.bossAlive ? 30 : 50)),
      this.invuln > 0 && (this.invuln -= s),
      this.hurtFlash > 0 && (this.hurtFlash -= s),
      this.shake > 0 && (this.shake = Math.max(0, this.shake - s * 40)),
      this.bannerT > 0 && (this.bannerT -= s),
      this.anomalyT > 0 && (this.anomalyT -= s),
      this.vacuum > 0 && (this.vacuum -= s),
      this.autoplay && this.botSteer());
    const u = this.keys;
    ((u.arrowleft || u.a) && (this.tx -= 520 * s),
      (u.arrowright || u.d) && (this.tx += 520 * s),
      (u.arrowup || u.w) && (this.ty -= 520 * s),
      (u.arrowdown || u.s) && (this.ty += 520 * s),
      (this.tx = Math.min(P - 34, Math.max(34, this.tx))),
      (this.ty = Math.min(this.H - 80, Math.max(this.H * 0.3, this.ty))));
    const f = this.px,
      d = Math.min(1, s * 20);
    ((this.px += (this.tx - this.px) * d),
      (this.py += (this.ty - this.py) * d),
      (this.tilt +=
        (Math.max(-0.4, Math.min(0.4, (this.px - f) * 0.05)) - this.tilt) *
        Math.min(1, s * 12)),
      o.regen > 0 &&
        o.hp < o.maxHp &&
        (o.hp = Math.min(o.maxHp, o.hp + o.regen * s)),
      o.shields < o.shieldMax &&
        ((this.shieldT += s),
        this.shieldT >= 11 - o.shieldMax &&
          ((this.shieldT = 0),
          o.shields++,
          this.ring(this.px, this.py, 70, 6, 0.4))));
    let y = dv * o.rateMul,
      h = 1;
    (y > so && ((h = y / so), (y = so)), (this.fireT -= s));
    let b = 0;
    for (; this.fireT <= 0 && b++ < 3;) (this.fire(h), (this.fireT += 1 / y));
    for (
      this.fireT < -0.2 && (this.fireT = 0),
        o.missile > 0 &&
          ((this.missileT -= s),
          this.missileT <= 0 &&
            ((this.missileT = 3.4 - 0.3 * o.missile),
            this.fireMissiles(o.missile + 1))),
        o.nova > 0 &&
          ((this.novaT -= s),
          this.novaT <= 0 &&
            ((this.novaT = 7.5 - 0.8 * o.nova),
            this.nova(
              240 + 25 * o.nova,
              li * o.dmgMul * (2.5 + 0.5 * o.nova),
            ))),
        o.orbit > 0 && this.updateOrbit(s),
        this.updateWave(s),
        this.updateEnemies(s),
        this.updateBullets(s),
        this.updateEBullets(s),
        this.updateGems(s),
        this.updateFx(s);
      this.xp >= this.need;
    )
      ((this.xp -= this.need),
        this.level++,
        (this.need = co(this.level)),
        this.pending++);
    (this.pending > 0 && this.state === "play" && this.openLevelUp(),
      o.hp <= 0 && this.state !== "over" && this.onDeath());
  }
  fire(s) {
    const o = this.P,
      u = o.guns,
      f = u > 4 ? 11 : 15;
    for (let d = 0; d < u; d++) {
      const y = this.bul.get();
      if (!y) return;
      const h = d - (u - 1) / 2,
        b = h * 0.05;
      ((y.x = this.px + h * f),
        (y.y = this.py - 32 + Math.abs(h) * 3),
        (y.vx = Math.sin(b) * 950),
        (y.vy = -Math.cos(b) * 950),
        (y.kind = 0),
        (y.crit = Math.random() < o.crit),
        (y.dmg = li * o.dmgMul * s * (y.crit ? o.critMul : 1)),
        (y.pierce = o.pierce),
        (y.nh = 0),
        (y.life = 1.6));
    }
    this.fxq === 1 && Math.random() < 0.35 && gt.play("shoot");
  }
  fireMissiles(s) {
    const o = this.P;
    for (let u = 0; u < s; u++) {
      const f = this.bul.get();
      if (!f) return;
      ((f.kind = 1),
        (f.x = this.px + (u - (s - 1) / 2) * 14),
        (f.y = this.py - 20),
        (f.ang = -Math.PI / 2 + (u - (s - 1) / 2) * 0.5),
        (f.vx = Math.cos(f.ang) * 380),
        (f.vy = Math.sin(f.ang) * 380),
        (f.crit = !1),
        (f.dmg = li * o.dmgMul * 2.6),
        (f.pierce = 0),
        (f.nh = 0),
        (f.life = 3.2),
        (f.tid = 0),
        (f.tidx = -1));
      const d = this.pickTarget(u);
      d && ((f.tid = d.id), (f.tidx = this.en.items.indexOf(d)));
    }
  }
  pickTarget(s) {
    let o = null,
      u = 1e9,
      f = 0;
    for (const d of this.en.items) {
      if (!d.a || d.y < 20) continue;
      const y =
        Math.hypot(d.x - this.px, d.y - this.py) +
        (f++ % 3 === s % 3 ? 0 : 120);
      y < u && ((u = y), (o = d));
    }
    return o;
  }
  nova(s, o) {
    (gt.play("nova"),
      (this.shake = Math.max(this.shake, 8)),
      this.ring(this.px, this.py, s, 4, 0.5),
      this.ring(this.px, this.py, s * 0.7, 6, 0.35));
    for (const u of this.en.items) {
      if (!u.a) continue;
      Math.hypot(u.x - this.px, u.y - this.py) < s + u.r &&
        this.hitEnemy(u, o, !1);
    }
    for (const u of this.ebul.items)
      u.a &&
        Math.hypot(u.x - this.px, u.y - this.py) < s &&
        ((u.a = !1), this.spark(u.x, u.y, 2, 6, 80));
  }
  updateOrbit(s) {
    const o = this.P;
    this.orbitA += s * 3.4;
    const u = o.orbit,
      f = u > 4 ? 98 : 84,
      d = li * o.dmgMul * 0.9;
    for (let y = 0; y < u; y++) {
      const h = this.orbitA + (y / u) * 6.2832,
        b = this.px + Math.cos(h) * f,
        v = this.py + Math.sin(h) * f;
      for (const g of this.en.items) {
        if (!g.a) continue;
        if (g.orbitCd > 0) {
          g.orbitCd -= s / u;
          continue;
        }
        const _ = g.x - b,
          U = g.y - v,
          q = g.r + 16;
        _ * _ + U * U < q * q && ((g.orbitCd = 0.3), this.hitEnemy(g, d, !1));
      }
      for (const g of this.ebul.items) {
        if (!g.a) continue;
        const _ = g.x - b,
          U = g.y - v;
        _ * _ + U * U < 576 && ((g.a = !1), this.spark(g.x, g.y, 2, 6, 70));
      }
    }
  }
  updateWave(s) {
    if (
      (this.bossAlive ||
        ((this.waveT += s), this.waveT >= hv && this.nextWave()),
      (this.spawnT -= s),
      this.spawnT <= 0)
    ) {
      const o = this.base.anomaly,
        u = this.base.diff;
      let f =
        Math.max(0.28, 1.05 * Math.pow(0.965, this.wave)) /
        o.spawn /
        (1 + 0.05 * (u - 1));
      (this.bossAlive && (f *= 2.6), (this.spawnT = f));
      let d = 0;
      for (const y of this.en.items) y.a && d++;
      d < 64 && this.spawnSomething();
    }
  }
  nextWave() {
    (this.wave++,
      (this.waveT = 0),
      (this.vacuum = 1.3),
      gt.play("wave"),
      (this.bd = this.getBackdrop()),
      this.banner(
        `Волна ${this.wave}`,
        this.wave % 10 === 0 ? "⚠ БОСС ⚠" : "",
        2,
      ),
      this.wave % 10 === 0 && this.spawnBoss());
  }
  spawnSomething() {
    const s = this.wave,
      o = this.base.anomaly;
    if (s >= 2 && Math.random() < 0.1) {
      const h = Math.random();
      if (h < 0.4)
        for (let b = 0; b < 5; b++)
          this.spawnEnemy(0, 70 + b * 100, -40 - (b % 2) * 30);
      else if (h < 0.75)
        for (let b = 0; b < 4; b++)
          this.spawnEnemy(1, 150 + (b % 2) * 240, -40 - b * 55);
      else
        for (let b = 0; b < 5; b++)
          this.spawnEnemy(0, P / 2 + (b - 2) * 90, -40 - Math.abs(b - 2) * 50);
      this.spawnT += 1.6;
      return;
    }
    const u = [
      10,
      s >= 2 ? 6 : 0,
      s >= 6 ? 2 + s * 0.05 : 0,
      s >= 4 ? 4 : 0,
      s >= 5 ? 2 + s * 0.08 : 0,
      o.rocks * 7 + (s >= 3 ? 1.5 : 0),
    ];
    let f = 0;
    for (const h of u) f += h;
    let d = Math.random() * f,
      y = 0;
    for (; y < 5 && ((d -= u[y]), !(d <= 0)); y++);
    this.spawnEnemy(y, 40 + Math.random() * (P - 80), -40);
  }
  spawnEnemy(s, o, u) {
    const f = this.en.get();
    if (!f) return null;
    const d = this.base.anomaly,
      y = this.base.diff;
    return (
      (f.id = this.nextId++),
      (f.type = s),
      (f.x = o),
      (f.y = u),
      (f.ax = o),
      (f.r = vv[s]),
      (f.maxHp = f.hp = 18 * mv[s] * J0(this.wave) * ho(y) * d.enemyHp),
      (f.spd = yv[s] * d.enemySpeed * Y0(y) * (0.9 + Math.random() * 0.2)),
      (f.vx = (Math.random() - 0.5) * 40),
      (f.vy = f.spd),
      (f.t = 0),
      (f.ph = Math.random() * 6.28),
      (f.cd = 1 + Math.random() * 1.5),
      (f.flash = 0),
      (f.slow = 0),
      (f.slowF = 1),
      (f.orbitCd = 0),
      (f.boss = 0),
      (f.hov = 100 + Math.random() * 200),
      (f.xp = bv[s] * (1 + this.wave * 0.1)),
      (f.rot = Math.random() * 6.28),
      s === 4 && ((f.vx = 0), (f.vy = f.spd * 0.6)),
      f
    );
  }
  spawnBoss() {
    const s = Math.floor(this.wave / 10),
      o = (s - 1) % 3,
      u = this.en.get();
    if (!u) return;
    const f = this.base.anomaly;
    ((u.id = this.nextId++),
      (u.type = 6),
      (u.boss = o + 1),
      (u.x = u.ax = P / 2),
      (u.y = -140),
      (u.r = 78),
      (u.maxHp = u.hp =
        1260 *
        J0(this.wave) *
        ho(this.base.diff) *
        f.enemyHp *
        (1 + 0.1 * (s - 1))),
      (u.spd = 0),
      (u.vx = 0),
      (u.vy = 0),
      (u.t = 0),
      (u.ph = 0),
      (u.cd = 2.2),
      (u.flash = 0),
      (u.slow = 0),
      (u.slowF = 1),
      (u.orbitCd = 0),
      (u.xp = 120 * (1 + this.wave * 0.1)),
      (u.rot = 0),
      (this.bossAlive = !0),
      (this.bossRef = u),
      this.banner(
        "⚠ БОСС ⚠",
        `${uo[o]}${s > 3 ? " " + "I".repeat(Math.min(5, Math.floor((s - 1) / 3))) : ""}`,
        3,
      ),
      gt.play("boss"));
  }
  shootAt(s, o, u = 0, f = 1) {
    const d = Math.atan2(this.py - s.y, this.px - s.x) + u;
    this.enemyBullet(s.x, s.y + s.r * 0.5, d, o, f);
  }
  enemyBullet(s, o, u, f, d = 1) {
    const y = this.ebul.get();
    if (!y) return;
    const h = f * Y0(this.base.diff);
    ((y.x = s),
      (y.y = o),
      (y.vx = Math.cos(u) * h),
      (y.vy = Math.sin(u) * h),
      (y.dmg = $0(this.wave, this.base.diff) * d));
  }
  bspeed() {
    return Math.min(340, 205 + this.wave * 2.4);
  }
  updateEnemies(s) {
    const o = this.px,
      u = this.py;
    for (const f of this.en.items) {
      if (!f.a) continue;
      ((f.t += s), f.flash > 0 && (f.flash -= s));
      let d = 1;
      f.slow > 0 && ((f.slow -= s), (d = f.slowF));
      const y = s * d;
      switch (f.type) {
        case 0:
          ((f.x += f.vx * y),
            (f.y += f.vy * y),
            (f.x < 25 || f.x > P - 25) && (f.vx = -f.vx));
          break;
        case 1:
          ((f.y += f.vy * y),
            (f.x = f.ax + Math.sin(f.t * 2.3 + f.ph) * 75),
            (f.x = Math.min(P - 24, Math.max(24, f.x))));
          break;
        case 2:
          ((f.y += f.vy * y),
            (f.x += Math.sin(f.t + f.ph) * 12 * y),
            (f.cd -= y),
            f.cd <= 0 &&
              f.y > 30 &&
              f.y < this.H * 0.65 &&
              ((f.cd = 2.6), this.shootAt(f, this.bspeed() * 0.85, 0, 1.3)));
          break;
        case 3: {
          if (
            (f.y < f.hov && f.t < 9
              ? (f.y += f.vy * 1.3 * y)
              : f.t >= 9
                ? (f.y += f.vy * 1.6 * y)
                : (f.x += Math.sin(f.t * 0.9 + f.ph) * 70 * y),
            (f.x = Math.min(P - 30, Math.max(30, f.x))),
            (f.cd -= y),
            f.cd <= 0 && f.y > 20)
          ) {
            f.cd = 2.1;
            const g = this.bspeed();
            this.wave >= 15
              ? (this.shootAt(f, g, -0.22),
                this.shootAt(f, g, 0),
                this.shootAt(f, g, 0.22))
              : this.wave >= 8
                ? (this.shootAt(f, g, -0.12), this.shootAt(f, g, 0.12))
                : this.shootAt(f, g);
          }
          break;
        }
        case 4: {
          const g = o - f.x,
            _ = u - f.y,
            U = Math.hypot(g, _) || 1,
            q = f.spd * (f.t < 0.6 ? 0.45 : 1),
            V = Math.min(1, y * 2.4);
          ((f.vx += ((g / U) * q - f.vx) * V),
            (f.vy += ((_ / U) * q - f.vy) * V),
            (f.x += f.vx * y),
            (f.y += f.vy * y),
            (f.rot = Math.atan2(f.vy, f.vx) - Math.PI / 2));
          break;
        }
        case 5:
          ((f.x += f.vx * y), (f.y += f.vy * y), (f.rot += y * 1.4));
          break;
        case 6:
          this.updateBoss(f, s);
          break;
      }
      if (f.y > this.H + 80 || f.x < -100 || f.x > P + 100) {
        f.a = !1;
        continue;
      }
      const h = f.x - o,
        b = f.y - u,
        v = f.r * (f.type === 6 ? 0.8 : 1) + 14;
      if (f.y > -20 && h * h + b * b < v * v) {
        const g = $0(this.wave, this.base.diff) * 1.5,
          _ = this.hurt(g);
        f.type !== 2 &&
          f.type !== 6 &&
          (_ || this.invuln > 0) &&
          this.killEnemy(f);
      }
    }
  }
  updateBoss(s, o) {
    const u = Math.floor(this.wave / 10),
      f = s.hp < s.maxHp * 0.4 ? 0.7 : 1,
      d = this.bspeed();
    if (s.y < 270) {
      s.y += 110 * o;
      return;
    }
    const y = P / 2 + Math.sin(s.t * 0.55) * (P / 2 - 130);
    ((s.x += (y - s.x) * Math.min(1, o * 2)),
      (s.y = 270 + Math.sin(s.t * 0.9) * 18),
      (s.cd -= o));
    const h = s.boss - 1;
    if (h === 0) {
      if (s.cd <= 0) {
        const b = s.ph++ % 3;
        if (((s.cd = 1.5 * f), b === 0)) {
          const v = 5 + Math.min(6, u);
          for (let g = 0; g < v; g++)
            this.shootAt(s, d * 1.1, (g - (v - 1) / 2) * 0.17);
        } else if (b === 1) {
          const v = 14 + 2 * Math.min(8, u),
            g = s.t;
          for (let _ = 0; _ < v; _++)
            this.enemyBullet(s.x, s.y + 30, g + (_ / v) * 6.2832, d * 0.85);
        } else {
          for (let v = 0; v < 2 + Math.min(3, u); v++)
            this.spawnEnemy(v % 2 ? 4 : 0, s.x + (v - 1.5) * 60, s.y + 40);
          for (let v = -1; v <= 1; v++) this.shootAt(s, d, v * 0.2);
        }
      }
    } else if (h === 1) {
      if (s.t % 7 < 4.5 && ((s.ph -= o), s.ph <= 0)) {
        s.ph = 0.12 * f;
        const v = u >= 3 ? 3 : 2;
        for (let g = 0; g < v; g++)
          this.enemyBullet(
            s.x,
            s.y + 20,
            s.t * 2.4 + (g / v) * 6.2832,
            d * 0.9,
          );
      }
      if (s.cd <= 0) {
        s.cd = 3.5 * f;
        for (let v = 0; v < 2 + Math.min(3, u); v++)
          this.spawnEnemy(4, s.x + (v - 1) * 70, s.y + 50);
        this.shootAt(s, d * 1.3);
      }
    } else {
      if (((s.ph -= o), s.ph <= 0)) {
        s.ph = 0.42 * f;
        for (let b = 0; b < 3; b++)
          this.enemyBullet(
            30 + Math.random() * (P - 60),
            s.y + 40,
            Math.PI / 2,
            d * 1,
          );
      }
      if (s.cd <= 0) {
        s.cd = 2.6 * f;
        const b = 16 + Math.min(10, u * 2);
        for (let v = 0; v < b; v++)
          this.enemyBullet(s.x, s.y + 20, (v / b) * 6.2832 + s.t, d * 0.8);
        for (let v = -1; v <= 1; v++) this.shootAt(s, d * 1.5, v * 0.12);
      }
    }
  }
  hitEnemy(s, o, u) {
    ((s.hp -= o),
      (s.flash = 0.07),
      u &&
        this.txts.items.length &&
        this.addText(
          s.x + (Math.random() - 0.5) * 20,
          s.y - s.r,
          String(Math.round(o)),
          "#ffd166",
          24,
        ),
      s.hp <= 0 ? this.killEnemy(s) : gt.play("hit"));
  }
  killEnemy(s) {
    if (!s.a) return;
    ((s.a = !1), this.kills++);
    const o = this.P;
    if (s.type === 6) {
      (this.bossKills++,
        (this.bossAlive = !1),
        (this.bossRef = null),
        gt.play("boom"),
        (this.shake = 16),
        this.explosion(s.x, s.y, 3));
      for (let u = 0; u < 14; u++)
        this.spawnGem(
          s.x + (Math.random() - 0.5) * 120,
          s.y + (Math.random() - 0.5) * 80,
          s.xp / 14,
          2,
          !1,
        );
      for (let u = 0; u < 10; u++)
        this.spawnGem(
          s.x + (Math.random() - 0.5) * 140,
          s.y + (Math.random() - 0.5) * 100,
          5 * (1 + this.wave * 0.06) * o.shardMul,
          0,
          !0,
        );
      for (const u of this.ebul.items)
        u.a && ((u.a = !1), this.spark(u.x, u.y, 1, 6, 60));
      for (const u of this.en.items)
        u.a && u.type !== 6 && this.hitEnemy(u, 1e9, !1);
      (this.nextWave(),
        (this.vacuum = 2),
        this.banner("Босс повержен!", `Волна ${this.wave}`, 2.6));
      return;
    }
    (gt.play("boom"),
      this.explosion(s.x, s.y, s.type === 2 ? 1.5 : 1),
      this.spawnGem(s.x, s.y, s.xp, s.xp > 8 ? 2 : s.xp > 3 ? 1 : 0, !1),
      Math.random() < pv[s.type] &&
        this.spawnGem(
          s.x + 10,
          s.y,
          2 * (1 + this.wave * 0.06) * o.shardMul,
          0,
          !0,
        ),
      o.vamp > 0 &&
        o.hp < o.maxHp &&
        (o.hp = Math.min(o.maxHp, o.hp + o.vamp)));
  }
  spawnGem(s, o, u, f, d) {
    const y = this.gems.get();
    if (!y) {
      d ? (this.coins += u) : (this.xp += u * this.P.xpMul);
      return;
    }
    ((y.x = s), (y.y = o));
    const h = Math.random() * 6.2832,
      b = 30 + Math.random() * 80;
    ((y.vx = Math.cos(h) * b),
      (y.vy = Math.sin(h) * b - 30),
      (y.v = u),
      (y.tier = f),
      (y.coin = d));
  }
  updateBullets(s) {
    const o = this.P,
      u = this.en.items;
    for (const f of this.bul.items)
      if (f.a) {
        if (
          ((f.life -= s),
          f.kind === 1 && this.steerMissile(f, s),
          (f.x += f.vx * s),
          (f.y += f.vy * s),
          f.life <= 0 ||
            f.y < -40 ||
            f.y > this.H + 40 ||
            f.x < -40 ||
            f.x > P + 40)
        ) {
          f.a = !1;
          continue;
        }
        f.kind === 1 &&
          Math.random() < 0.6 &&
          this.addPart(
            f.x - f.vx * 0.02,
            f.y - f.vy * 0.02,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30,
            0.35,
            9,
            1,
            3,
          );
        for (let d = 0; d < u.length; d++) {
          const y = u[d];
          if (!y.a || y.y < -10) continue;
          const h = y.x - f.x,
            b = y.y - f.y,
            v = y.r + (f.kind ? 10 : 7);
          if (h * h + b * b > v * v) continue;
          let g = !1;
          for (let _ = 0; _ < f.nh; _++) f.hits[_] === y.id && (g = !0);
          if (!g) {
            (this.hitEnemy(y, f.dmg, f.crit),
              this.spark(f.x, f.y, 0, 2, 120),
              o.slow > 0 &&
                ((y.slow = 1.6), (y.slowF = Math.max(0.4, 1 - 0.2 * o.slow))),
              f.kind === 1
                ? (this.aoe(f.x, f.y, 70, f.dmg * 0.6, y),
                  this.explosion(f.x, f.y, 0.8),
                  (f.a = !1))
                : (o.explode > 0 &&
                    this.aoe(f.x, f.y, 45 + 10 * o.explode, f.dmg * 0.35, y),
                  o.chain > 0 &&
                    Math.random() < 0.15 + 0.07 * o.chain &&
                    this.chain(y, f.dmg * 0.6),
                  f.pierce > 0 && f.nh < 6
                    ? ((f.hits[f.nh++] = y.id), f.pierce--)
                    : (f.a = !1)));
            break;
          }
        }
      }
  }
  steerMissile(s, o) {
    let u = null;
    if (s.tidx >= 0) {
      const d = this.en.items[s.tidx];
      d.a && d.id === s.tid && (u = d);
    }
    u ||
      ((u = this.pickTarget(0)),
      u && ((s.tid = u.id), (s.tidx = this.en.items.indexOf(u))));
    const f = Math.min(640, Math.hypot(s.vx, s.vy) + 500 * o);
    if (u) {
      let y = Math.atan2(u.y - s.y, u.x - s.x) - s.ang;
      for (; y > Math.PI;) y -= 6.2832;
      for (; y < -Math.PI;) y += 6.2832;
      s.ang += Math.max(-6 * o, Math.min(6 * o, y));
    }
    ((s.vx = Math.cos(s.ang) * f), (s.vy = Math.sin(s.ang) * f));
  }
  aoe(s, o, u, f, d) {
    this.ring(s, o, u, 3, 0.25, 1);
    for (const y of this.en.items) {
      if (!y.a || y === d) continue;
      const h = y.x - s,
        b = y.y - o,
        v = u + y.r;
      h * h + b * b < v * v && this.hitEnemy(y, f, !1);
    }
  }
  chain(s, o) {
    const u = this.tmpHit;
    ((u.length = 0), u.push(s));
    let f = s.x,
      d = s.y;
    const y = this.P.chain + 1;
    for (let h = 0; h < y; h++) {
      let b = null,
        v = 48400;
      for (const _ of this.en.items) {
        if (!_.a || _.y < 0 || u.includes(_)) continue;
        const U = (_.x - f) ** 2 + (_.y - d) ** 2;
        U < v && ((v = U), (b = _));
      }
      if (!b) break;
      const g = this.arcs.get();
      (g &&
        ((g.x1 = f), (g.y1 = d), (g.x2 = b.x), (g.y2 = b.y), (g.life = 0.18)),
        (f = b.x),
        (d = b.y),
        u.push(b),
        this.hitEnemy(b, o, !1));
    }
  }
  updateEBullets(s) {
    const o = this.px,
      u = this.py;
    for (const f of this.ebul.items) {
      if (!f.a) continue;
      if (
        ((f.x += f.vx * s),
        (f.y += f.vy * s),
        f.y > this.H + 30 || f.y < -60 || f.x < -30 || f.x > P + 30)
      ) {
        f.a = !1;
        continue;
      }
      const d = f.x - o,
        y = f.y - u;
      d * d + y * y < 484 &&
        ((f.a = !1), this.hurt(f.dmg), this.spark(f.x, f.y, 2, 5, 100));
    }
  }
  hurt(s) {
    if (this.invuln > 0) return !1;
    const o = this.P;
    if (((this.invuln = 0.7), o.shields > 0))
      return (
        o.shields--,
        (this.shieldT = 0),
        this.ring(this.px, this.py, 80, 6, 0.4),
        (this.shake = Math.max(this.shake, 5)),
        gt.play("nova"),
        !1
      );
    if (
      ((o.hp -= s * (1 - o.armor)),
      (this.hurtFlash = 0.35),
      (this.shake = Math.max(this.shake, 10)),
      this.spark(this.px, this.py, 2, 10, 160),
      gt.play("hurt"),
      this.cfg.vibe && navigator.vibrate)
    )
      try {
        navigator.vibrate(40);
      } catch {}
    return !0;
  }
  onDeath() {
    if (this.revives > 0) {
      (this.revives--,
        (this.P.hp = this.P.maxHp * 0.6),
        (this.invuln = 2.5),
        this.nova(420, li * this.P.dmgMul * 6),
        this.banner("Феникс!", "Воскрешение", 1.6));
      return;
    }
    this.finish(!0);
  }
  finish(s) {
    ((this.state = "over"), this.explosion(this.px, this.py, 2));
    const o = this.wave,
      u = (Math.pow(o, 1.6) * 2.2 + this.kills * 0.15) * this.P.shardMul,
      f = Math.floor((this.coins + u) * ph(this.base.diff));
    ((this.dirty = !0),
      this.render(),
      this.cb.onOver({
        wave: o,
        kills: this.kills,
        time: this.t,
        coins: Math.floor(this.coins),
        shards: f,
        bosses: this.bossKills,
        level: this.level,
        died: s,
        anomaly: this.base.anomaly.name,
        cards: this.getOwned(),
      }));
  }
  updateGems(s) {
    const o = this.P,
      u = this.px,
      f = this.py,
      d = o.magnet,
      y = this.vacuum > 0;
    for (const h of this.gems.items) {
      if (!h.a) continue;
      const b = u - h.x,
        v = f - h.y,
        g = b * b + v * v;
      if (y || g < d * d) {
        const _ = Math.sqrt(g) || 1,
          U = y ? 1e3 : 320 + (1 - _ / d) * 700;
        ((h.vx += ((b / _) * U - h.vx) * Math.min(1, s * 8)),
          (h.vy += ((v / _) * U - h.vy) * Math.min(1, s * 8)));
      } else
        ((h.vx *= 1 - Math.min(1, s * 2)),
          (h.vy += (70 - h.vy) * Math.min(1, s * 2)));
      if (
        ((h.x += h.vx * s),
        (h.y += h.vy * s),
        h.y > this.H + 30 || h.x < -30 || h.x > P + 30)
      ) {
        h.a = !1;
        continue;
      }
      g < 900 &&
        ((h.a = !1),
        h.coin
          ? ((this.coins += h.v), gt.play("coin"))
          : ((this.xp += h.v * o.xpMul), gt.play("pick")));
    }
  }
  addPart(s, o, u, f, d, y, h, b) {
    const v = this.parts.get();
    v &&
      ((v.x = s),
      (v.y = o),
      (v.vx = u),
      (v.vy = f),
      (v.life = v.max = d),
      (v.size = y),
      (v.col = h),
      (v.drag = b));
  }
  spark(s, o, u, f, d) {
    f = Math.max(1, Math.round(f * this.fxq));
    for (let y = 0; y < f; y++) {
      const h = Math.random() * 6.2832,
        b = d * (0.3 + Math.random() * 0.7);
      this.addPart(
        s,
        o,
        Math.cos(h) * b,
        Math.sin(h) * b,
        0.25 + Math.random() * 0.3,
        8 + Math.random() * 8,
        u,
        3,
      );
    }
  }
  explosion(s, o, u) {
    const f = Math.round(14 * u * this.fxq);
    for (let d = 0; d < f; d++) {
      const y = Math.random() * 6.2832,
        h = (60 + Math.random() * 220) * Math.sqrt(u);
      this.addPart(
        s,
        o,
        Math.cos(y) * h,
        Math.sin(y) * h,
        0.35 + Math.random() * 0.45,
        (14 + Math.random() * 16) * Math.sqrt(u),
        Math.random() < 0.6 ? 1 : 2,
        3.5,
      );
    }
    (this.addPart(s, o, 0, 0, 0.3, 60 * u, 0, 0),
      this.ring(s, o, 40 + 30 * u, 3, 0.3, 1));
  }
  ring(s, o, u, f, d, y = 6) {
    const h = this.rings.get();
    h &&
      ((h.x = s),
      (h.y = o),
      (h.r = 4),
      (h.rmax = u),
      (h.life = h.max = d),
      (h.col = y),
      (h.w = f));
  }
  addText(s, o, u, f, d) {
    const y = this.txts.get();
    y &&
      ((y.x = Math.min(P - 60, Math.max(60, s))),
      (y.y = o),
      (y.text = u),
      (y.col = f),
      (y.size = d),
      (y.life = 0.9));
  }
  banner(s, o, u, f = "") {
    ((this.bannerText = s),
      (this.bannerSub = o),
      (this.bannerSub2 = f),
      (this.bannerT = u));
  }
  updateFx(s) {
    for (const o of this.parts.items) {
      if (!o.a) continue;
      if (((o.life -= s), o.life <= 0)) {
        o.a = !1;
        continue;
      }
      const u = Math.max(0, 1 - o.drag * s);
      ((o.vx *= u), (o.vy *= u), (o.x += o.vx * s), (o.y += o.vy * s));
    }
    for (const o of this.rings.items)
      o.a &&
        ((o.life -= s),
        o.life <= 0
          ? (o.a = !1)
          : (o.r = o.rmax * (1 - Math.pow(o.life / o.max, 2))));
    for (const o of this.txts.items)
      o.a && ((o.life -= s), (o.y -= 50 * s), o.life <= 0 && (o.a = !1));
    for (const o of this.arcs.items)
      o.a && ((o.life -= s), o.life <= 0 && (o.a = !1));
  }
  botSteer() {
    let s = this.px,
      o = -1e9;
    for (let u = 50; u <= P - 50; u += 25) {
      let f = 0;
      for (const h of this.ebul.items) {
        if (!h.a) continue;
        const b = this.py - h.y;
        if (b < -30 || b > 380) continue;
        const v = h.x + h.vx * (b / Math.max(60, h.vy || 60)),
          g = Math.abs(v - u);
        g < 70 && (f += ((70 - g) / 70) * (1 - Math.max(0, b) / 480));
      }
      for (const h of this.en.items) {
        if (!h.a) continue;
        const b = this.py - h.y;
        if (b < -40 || b > 300) continue;
        Math.abs(h.x - u) < h.r + 50 && (f += 1.3);
      }
      let d = 0;
      for (const h of this.gems.items)
        h.a &&
          Math.abs(h.x - u) < 80 &&
          h.y > this.py - 220 &&
          h.y < this.py + 60 &&
          (d += 0.05);
      for (const h of this.en.items)
        h.a &&
          h.y > 0 &&
          Math.abs(h.x - u) < 36 &&
          (d += 0.35 * (h.y / this.H));
      const y = -f * 4 + d - Math.abs(u - this.px) * 0.002;
      y > o && ((o = y), (s = u));
    }
    ((this.tx = s), (this.ty = this.H - 230));
  }
  drawTile(s, o) {
    const u = this.ctx;
    let f = -(((o % pe) + pe) % pe);
    for (; f < this.H; f += pe) u.drawImage(s, 0, f, en, pe + 1);
  }
  img(s, o, u, f = 1) {
    const d = s.w * f,
      y = s.h * f;
    this.ctx.drawImage(s.c, o - d / 2, u - y / 2, d, y);
  }
  render() {
    const s = this.ctx,
      o = this.S,
      u = this.spr,
      f = this.H;
    (s.setTransform(o, 0, 0, o, 0, 0),
      (s.globalAlpha = 1),
      (s.globalCompositeOperation = "source-over"),
      this.drawTile(this.bd.nebula, this.bgT * 0.35));
    {
      const h = this.bd.near;
      s.fillStyle = "#dfeaff";
      const b = this.bgT * 1.3;
      for (let v = 0; v < h.length; v += 4) {
        let g = (h[v + 1] + b) % pe;
        s.globalAlpha = h[v + 3];
        const _ = h[v + 2];
        for (; g < f; g += pe) s.fillRect(h[v], g, _, _ * 1.6);
      }
      s.globalAlpha = 1;
    }
    this.shake > 0 &&
      s.translate(
        (Math.random() - 0.5) * this.shake,
        (Math.random() - 0.5) * this.shake,
      );
    for (const h of this.gems.items)
      h.a && this.img(h.coin ? u.coin : u.gem[h.tier], h.x, h.y);
    for (const h of this.en.items) {
      if (!h.a) continue;
      if (h.type === 6) {
        const g = u.boss[h.boss - 1];
        (this.img(g, h.x, h.y),
          h.flash > 0 &&
            ((s.globalAlpha = 0.7),
            this.img(u.bossW[h.boss - 1], h.x, h.y),
            (s.globalAlpha = 1)));
        continue;
      }
      const b = u.enemy[h.type];
      (h.type === 4 || h.type === 5
        ? (s.save(),
          s.translate(h.x, h.y),
          s.rotate(h.rot),
          s.drawImage(b.c, -b.w / 2, -b.h / 2, b.w, b.h),
          h.flash > 0 &&
            ((s.globalAlpha = 0.7),
            s.drawImage(u.enemyW[h.type].c, -b.w / 2, -b.h / 2, b.w, b.h)),
          s.restore())
        : (this.img(b, h.x, h.y),
          h.flash > 0 &&
            ((s.globalAlpha = 0.7),
            this.img(u.enemyW[h.type], h.x, h.y),
            (s.globalAlpha = 1))),
        h.slow > 0 &&
          ((s.strokeStyle = "rgba(120,220,255,.7)"),
          (s.lineWidth = 3),
          s.beginPath(),
          s.arc(h.x, h.y, h.r + 4, 0, 6.2832),
          s.stroke()),
        h.type === 2 &&
          h.hp < h.maxHp &&
          ((s.fillStyle = "rgba(0,0,0,.6)"),
          s.fillRect(h.x - 56 / 2, h.y - h.r - 16, 56, 6),
          (s.fillStyle = "#ff9f43"),
          s.fillRect(h.x - 56 / 2, h.y - h.r - 16, (56 * h.hp) / h.maxHp, 6)));
    }
    for (const h of this.ebul.items) h.a && this.img(u.eb, h.x, h.y);
    for (const h of this.bul.items)
      h.a &&
        (h.kind === 1
          ? (s.save(),
            s.translate(h.x, h.y),
            s.rotate(h.ang + Math.PI / 2),
            s.drawImage(u.missile.c, -15, -28, 30, 56),
            s.restore())
          : this.img(u.pb, h.x, h.y, h.crit ? 1.35 : 1));
    if (this.P.orbit > 0) {
      const h = this.P.orbit,
        b = h > 4 ? 98 : 84;
      for (let v = 0; v < h; v++) {
        const g = this.orbitA + (v / h) * 6.2832;
        (s.save(),
          s.translate(this.px + Math.cos(g) * b, this.py + Math.sin(g) * b),
          s.rotate(g + Math.PI),
          s.drawImage(u.blade.c, -22, -22, 44, 44),
          s.restore());
      }
    }
    if (this.state !== "over") {
      const h = this.invuln > 0 && Math.floor(this.t * 14) % 2 === 0,
        b = 0.85 + Math.sin(this.t * 40) * 0.15;
      ((s.globalAlpha = h ? 0.45 : 1),
        s.save(),
        s.translate(this.px, this.py),
        s.rotate(this.tilt),
        (s.globalCompositeOperation = "lighter"),
        s.drawImage(u.flame.c, -15, 24, 30, 56 * b),
        (s.globalCompositeOperation = "source-over"),
        s.drawImage(u.ship.c, -54, -54, 108, 108),
        s.restore(),
        this.P.shields > 0 &&
          ((s.globalAlpha = 0.6 + Math.sin(this.t * 6) * 0.2),
          this.img(u.shield, this.px, this.py, 1.25)),
        (s.globalAlpha = 1));
    }
    s.globalCompositeOperation = "lighter";
    for (const h of this.parts.items) {
      if (!h.a) continue;
      const b = h.life / h.max;
      s.globalAlpha = b;
      const v = h.size * (0.4 + 0.6 * b);
      s.drawImage(u.glow[h.col].c, h.x - v, h.y - v, v * 2, v * 2);
    }
    s.lineWidth = 3;
    for (const h of this.rings.items)
      h.a &&
        ((s.globalAlpha = Math.min(1, (h.life / h.max) * 1.4)),
        (s.strokeStyle = Mh[h.col]),
        (s.lineWidth = h.w),
        s.beginPath(),
        s.arc(h.x, h.y, h.r, 0, 6.2832),
        s.stroke());
    for (const h of this.arcs.items) {
      if (!h.a) continue;
      s.globalAlpha = Math.min(1, h.life * 8);
      const b = (h.x1 + h.x2) / 2 + (Math.random() - 0.5) * 30,
        v = (h.y1 + h.y2) / 2 + (Math.random() - 0.5) * 30;
      ((s.strokeStyle = "rgba(90,200,255,.6)"),
        (s.lineWidth = 7),
        s.beginPath(),
        s.moveTo(h.x1, h.y1),
        s.lineTo(b, v),
        s.lineTo(h.x2, h.y2),
        s.stroke(),
        (s.strokeStyle = "#fff"),
        (s.lineWidth = 2),
        s.stroke());
    }
    ((s.globalAlpha = 1),
      (s.globalCompositeOperation = "source-over"),
      (s.textAlign = "center"),
      (s.textBaseline = "middle"),
      (s.lineJoin = "round"));
    for (const h of this.txts.items)
      h.a &&
        ((s.globalAlpha = Math.min(1, h.life * 2)),
        (s.font = `800 ${h.size}px system-ui, sans-serif`),
        (s.lineWidth = 5),
        (s.strokeStyle = "rgba(0,0,0,.75)"),
        s.strokeText(h.text, h.x, h.y),
        (s.fillStyle = h.col),
        s.fillText(h.text, h.x, h.y));
    ((s.globalAlpha = 1), s.setTransform(o, 0, 0, o, 0, 0));
    const d = this.P.hp < this.P.maxHp * 0.3 && this.state === "play",
      y = Math.max(
        this.hurtFlash * 1.6,
        d ? 0.25 + Math.sin(this.t * 5) * 0.1 : 0,
      );
    if (y > 0) {
      const h = s.createRadialGradient(
        P / 2,
        f / 2,
        f * 0.25,
        P / 2,
        f / 2,
        f * 0.72,
      );
      (h.addColorStop(0, "rgba(255,0,40,0)"),
        h.addColorStop(1, `rgba(255,0,40,${Math.min(0.7, y)})`),
        (s.fillStyle = h),
        s.fillRect(0, 0, P, f));
    }
    this.drawHud();
  }
  drawHud() {
    const s = this.ctx,
      o = this.spr,
      u = this.P;
    ((s.textBaseline = "middle"),
      (s.fillStyle = "rgba(0,0,0,.55)"),
      s.fillRect(0, 0, P, 12));
    const f = s.createLinearGradient(0, 0, P, 0);
    (f.addColorStop(0, "#35e0a1"),
      f.addColorStop(1, "#4cc9f0"),
      (s.fillStyle = f),
      s.fillRect(0, 0, P * Math.min(1, this.xp / this.need), 12));
    const d = 14,
      y = 26,
      h = 236,
      b = 34;
    ((s.fillStyle = "rgba(10,14,30,.75)"),
      s.beginPath(),
      s.roundRect(d, y, h, b, 10),
      s.fill());
    const v = Math.max(0, u.hp / u.maxHp),
      g = s.createLinearGradient(0, y, 0, y + b);
    (g.addColorStop(0, v > 0.3 ? "#ff7b8d" : "#ff3b3b"),
      g.addColorStop(1, v > 0.3 ? "#d6264a" : "#a30f1f"),
      (s.fillStyle = g),
      s.beginPath(),
      s.roundRect(d + 3, y + 3, Math.max(0, (h - 6) * v), b - 6, 8),
      s.fill(),
      (s.strokeStyle = "rgba(255,255,255,.35)"),
      (s.lineWidth = 2),
      s.beginPath(),
      s.roundRect(d, y, h, b, 10),
      s.stroke(),
      (s.textAlign = "center"),
      (s.font = "800 22px system-ui, sans-serif"),
      (s.fillStyle = "#fff"),
      (s.lineWidth = 4),
      (s.strokeStyle = "rgba(0,0,0,.6)"));
    const _ = `${Math.ceil(Math.max(0, u.hp))} / ${Math.round(u.maxHp)}`;
    (s.strokeText(_, d + h / 2, y + b / 2 + 1),
      s.fillText(_, d + h / 2, y + b / 2 + 1));
    for (let kt = 0; kt < u.shieldMax; kt++)
      ((s.fillStyle = kt < u.shields ? "#5fd0ff" : "rgba(95,208,255,.2)"),
        s.beginPath(),
        s.arc(d + 12 + kt * 22, y + b + 16, 8, 0, 6.2832),
        s.fill());
    ((s.font = "800 28px system-ui, sans-serif"), (s.lineWidth = 5));
    const U = `Волна ${this.wave}`;
    (s.strokeText(U, 352, 42),
      (s.fillStyle = "#fff"),
      s.fillText(U, 352, 42),
      (s.fillStyle = "rgba(10,14,30,.75)"),
      s.beginPath(),
      s.arc(P - 42, 56, 28, 0, 6.2832),
      s.fill(),
      (s.strokeStyle = "rgba(255,255,255,.5)"),
      (s.lineWidth = 2),
      s.stroke(),
      (s.fillStyle = "#fff"),
      s.fillRect(P - 52, 44, 8, 24),
      s.fillRect(P - 38, 44, 8, 24),
      (s.textAlign = "left"),
      (s.font = "800 22px system-ui, sans-serif"),
      (s.lineWidth = 4));
    const q = this.P.shieldMax > 0 ? 106 : 90,
      V = `Ур. ${this.level}`;
    (s.strokeText(V, 16, q),
      (s.fillStyle = "#7dffc8"),
      s.fillText(V, 16, q),
      (s.textAlign = "right"));
    const ht = String(Math.floor(this.coins));
    (s.strokeText(ht, P - 54, 100),
      (s.fillStyle = "#ffd166"),
      s.fillText(ht, P - 54, 100),
      s.drawImage(o.coin.c, P - 48, 85, 30, 30),
      (s.textAlign = "center"));
    const At = `☠ ${this.kills}`;
    (s.strokeText(At, 352, 82),
      (s.fillStyle = "#cfd8ee"),
      s.fillText(At, 352, 82));
    const F = this.bossRef;
    if (this.bossAlive && F && F.a) {
      const rt = (P - 420) / 2,
        mt = 128;
      ((s.fillStyle = "rgba(10,14,30,.8)"),
        s.beginPath(),
        s.roundRect(rt, mt, 420, 22, 8),
        s.fill(),
        (s.fillStyle = "#ff5d73"),
        s.beginPath(),
        s.roundRect(rt + 2, mt + 2, Math.max(0, 416 * (F.hp / F.maxHp)), 18, 6),
        s.fill(),
        (s.font = "800 20px system-ui, sans-serif"),
        (s.fillStyle = "#fff"),
        s.strokeText(uo[F.boss - 1], P / 2, mt - 12),
        s.fillText(uo[F.boss - 1], P / 2, mt - 12));
    }
    if (this.bannerT > 0) {
      const kt = Math.min(
        1,
        this.bannerT * 2,
        (3.4 - Math.min(3.4, this.bannerT)) * 3 + 0.2,
      );
      s.globalAlpha = Math.max(0, Math.min(1, kt));
      const rt = this.H * 0.3;
      if (
        ((s.font = "900 50px system-ui, sans-serif"),
        (s.lineWidth = 8),
        (s.strokeStyle = "rgba(0,0,0,.7)"),
        s.strokeText(this.bannerText, P / 2, rt),
        (s.fillStyle = "#fff"),
        s.fillText(this.bannerText, P / 2, rt),
        this.bannerSub)
      ) {
        let mt = 25;
        s.font = `700 ${mt}px system-ui, sans-serif`;
        const dt = s.measureText(this.bannerSub).width;
        (dt > P - 40 &&
          ((mt = Math.floor((25 * (P - 40)) / dt)),
          (s.font = `700 ${mt}px system-ui, sans-serif`)),
          (s.lineWidth = 5),
          s.strokeText(this.bannerSub, P / 2, rt + 50),
          (s.fillStyle = "#ffd166"),
          s.fillText(this.bannerSub, P / 2, rt + 50));
      }
      (this.bannerSub2 &&
        ((s.font = "600 22px system-ui, sans-serif"),
        (s.lineWidth = 4),
        s.strokeText(this.bannerSub2, P / 2, rt + 88),
        (s.fillStyle = "#e6ecff"),
        s.fillText(this.bannerSub2, P / 2, rt + 88)),
        (s.globalAlpha = 1));
    }
  }
}
function gv({ save: c, onResult: s, onExit: o, onRetry: u }) {
  const f = zt.useRef(null),
    d = zt.useRef(null),
    y = zt.useRef(null),
    h = zt.useRef(c),
    b = zt.useRef(s);
  b.current = s;
  const [v, g] = zt.useState(null),
    [_, U] = zt.useState(0),
    [q, V] = zt.useState(1),
    [ht, At] = zt.useState(!1),
    [F, kt] = zt.useState(null),
    [rt, mt] = zt.useState(!1);
  zt.useEffect(() => {
    const lt = h.current,
      ue = Py(lt, Iy());
    gt.enabled = lt.settings.sound;
    const jt = new xv(
      d.current,
      {
        base: ue,
        quality: lt.settings.quality,
        sound: lt.settings.sound,
        vibe: lt.settings.vibe,
      },
      {
        onLevelUp: (Ht, Lt, j) => {
          (g(Ht), U(Lt), V(j));
        },
        onOver: (Ht) => {
          (kt(Ht), b.current(Ht));
        },
        onPause: (Ht) => {
          (At(Ht), Ht || mt(!1));
        },
      },
    );
    ((y.current = jt), (window.__game = jt));
    const St = () => {
      const Ht = f.current.getBoundingClientRect();
      jt.setSize(Ht.width, Ht.height, window.devicePixelRatio || 1);
    };
    St();
    const Ft = new ResizeObserver(St);
    return (
      Ft.observe(f.current),
      () => {
        (Ft.disconnect(), jt.destroy(), (y.current = null));
      }
    );
  }, []);
  const dt = y.current,
    Ot = dt ? dt.getOwned() : [],
    tt = F && F.wave > h.current.bestWave,
    Q =
      F &&
      F.wave >= 10 &&
      h.current.diff === h.current.maxDiff &&
      h.current.maxDiff < 10;
  return p.jsxs("div", {
    ref: f,
    className: "absolute inset-0 select-none overflow-hidden bg-black",
    children: [
      p.jsx("canvas", { ref: d, className: "h-full w-full" }),
      v &&
        !F &&
        p.jsxs("div", {
          className:
            "absolute inset-0 z-20 flex flex-col justify-center bg-[#050818]/95 px-3 py-3",
          children: [
            p.jsxs("div", {
              className: "mb-3 text-center",
              children: [
                p.jsx("div", {
                  className:
                    "text-sm font-bold uppercase tracking-[0.25em] text-emerald-300",
                  children: "Новый уровень",
                }),
                p.jsxs("div", {
                  className: "text-4xl font-black leading-none",
                  children: ["Уровень ", q],
                }),
                p.jsx("div", {
                  className: "mt-1 text-[15px] text-slate-300",
                  children: "Выбери улучшение",
                }),
              ],
            }),
            p.jsx("div", {
              className: "space-y-2.5",
              children: v.map((lt, ue) => {
                const jt = ha[lt.id],
                  St = oo[lt.rarity],
                  Ft = (dt?.lvls[lt.id] ?? 0) + 1;
                return p.jsxs(
                  "button",
                  {
                    onClick: () => dt?.pickCard(ue),
                    className:
                      "pop relative flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition active:scale-[0.97]",
                    style: {
                      borderColor: St.color,
                      background: `linear-gradient(135deg, ${St.color}33, #0c1233 70%)`,
                      boxShadow: lt.rarity ? `0 0 16px ${St.color}55` : void 0,
                      animationDelay: `${ue * 50}ms`,
                    },
                    children: [
                      p.jsx("div", {
                        className:
                          "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/40 text-3xl",
                        children: jt.icon,
                      }),
                      p.jsxs("div", {
                        className: "min-w-0 flex-1",
                        children: [
                          p.jsxs("div", {
                            className:
                              "flex items-center justify-between gap-2",
                            children: [
                              p.jsx("div", {
                                className:
                                  "text-[17px] font-black leading-tight",
                                children: jt.name,
                              }),
                              p.jsx("div", {
                                className:
                                  "shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-extrabold uppercase",
                                style: {
                                  background: St.color,
                                  color: "#071022",
                                },
                                children:
                                  jt.fixed && lt.rarity === 0
                                    ? ny[jt.cat]
                                    : St.name,
                              }),
                            ],
                          }),
                          p.jsx("div", {
                            className: "text-[15px] font-semibold leading-snug",
                            style: { color: ay[jt.cat] },
                            children: jt.desc(St.mult, Ft),
                          }),
                          p.jsxs("div", {
                            className: "text-[12px] text-slate-400",
                            children: [
                              Ft === 1 ? "Новое" : `Ур. ${Ft - 1} → ${Ft}`,
                              jt.max < 99 ? ` (макс. ${jt.max})` : "",
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  lt.id + ue,
                );
              }),
            }),
            p.jsx("div", {
              className: "mt-3 flex justify-center",
              children: p.jsxs(Kt, {
                tone: "gray",
                disabled: _ <= 0,
                onClick: () => dt?.reroll(),
                className: "px-6 py-2.5",
                children: ["🎲 Перебросить (", _, ")"],
              }),
            }),
          ],
        }),
      ht &&
        !F &&
        p.jsxs("div", {
          className:
            "absolute inset-0 z-30 flex flex-col justify-center bg-[#050818]/88 px-5",
          children: [
            p.jsxs("div", {
              className: "pop text-center",
              children: [
                p.jsx("div", {
                  className: "text-4xl font-black",
                  children: "Пауза",
                }),
                dt &&
                  p.jsxs("div", {
                    className: "mt-1 text-[15px] text-slate-300",
                    children: [
                      "Волна ",
                      dt.getInfo().wave,
                      " · Ур. ",
                      dt.getInfo().level,
                      " · ☠ ",
                      dt.getInfo().kills,
                    ],
                  }),
                p.jsxs("div", {
                  className: "mt-1 text-sm text-amber-200",
                  children: [dt?.base.anomaly.icon, " ", dt?.base.anomaly.name],
                }),
              ],
            }),
            p.jsx("div", {
              className: "my-4 min-h-[64px]",
              children:
                Ot.length > 0
                  ? p.jsx("div", {
                      className: "flex flex-wrap justify-center gap-2",
                      children: Ot.map((lt) =>
                        p.jsxs(
                          "div",
                          {
                            className:
                              "flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/40 px-2.5 py-1.5 text-[15px] font-bold",
                            children: [
                              p.jsx("span", {
                                className: "text-xl",
                                children: ha[lt.id].icon,
                              }),
                              p.jsx("span", { children: lt.lvl }),
                            ],
                          },
                          lt.id,
                        ),
                      ),
                    })
                  : p.jsx("div", {
                      className: "text-center text-sm text-slate-400",
                      children: "Улучшений пока нет — собирай кристаллы!",
                    }),
            }),
            rt
              ? p.jsxs("div", {
                  className: "space-y-3",
                  children: [
                    p.jsx("div", {
                      className: "text-center text-[15px] text-slate-200",
                      children:
                        "Завершить забег? Награда за достигнутую волну сохранится.",
                    }),
                    p.jsxs("div", {
                      className: "grid grid-cols-2 gap-3",
                      children: [
                        p.jsx(Kt, {
                          tone: "gray",
                          onClick: () => mt(!1),
                          children: "Назад",
                        }),
                        p.jsx(Kt, {
                          tone: "red",
                          onClick: () => dt?.surrender(),
                          children: "Завершить",
                        }),
                      ],
                    }),
                  ],
                })
              : p.jsxs("div", {
                  className: "space-y-3",
                  children: [
                    p.jsx(Kt, {
                      tone: "green",
                      className: "w-full py-3.5 text-xl",
                      onClick: () => dt?.resume(),
                      children: "▶ Продолжить",
                    }),
                    p.jsx(Kt, {
                      tone: "gray",
                      className: "w-full",
                      onClick: () => mt(!0),
                      children: "Завершить забег",
                    }),
                  ],
                }),
          ],
        }),
      F &&
        p.jsxs("div", {
          className:
            "absolute inset-0 z-40 flex flex-col justify-center bg-[#050818]/90 px-5",
          children: [
            p.jsxs("div", {
              className: "pop text-center",
              children: [
                p.jsx("div", {
                  className:
                    "text-sm font-bold uppercase tracking-[0.25em] text-rose-300",
                  children: F.died ? "Корабль уничтожен" : "Забег завершён",
                }),
                p.jsxs("div", {
                  className: "mt-1 text-5xl font-black",
                  children: ["Волна ", F.wave],
                }),
                tt &&
                  p.jsx("div", {
                    className: "mt-1 text-lg font-extrabold text-amber-300",
                    children: "🏆 Новый рекорд!",
                  }),
                Q &&
                  p.jsxs("div", {
                    className: "mt-1 text-base font-extrabold text-emerald-300",
                    children: ["🔓 Открыта сложность ", h.current.maxDiff + 1],
                  }),
              ],
            }),
            p.jsxs("div", {
              className: "pop mt-4 grid grid-cols-2 gap-2 text-center",
              style: { animationDelay: "80ms" },
              children: [
                p.jsx(zs, {
                  label: "Убито врагов",
                  value: Ye(F.kills),
                  icon: "☠",
                }),
                p.jsx(zs, { label: "Время", value: xh(F.time), icon: "⏱" }),
                p.jsx(zs, {
                  label: "Уровень",
                  value: String(F.level),
                  icon: "⭐",
                }),
                p.jsx(zs, {
                  label: "Боссов",
                  value: String(F.bosses),
                  icon: "👾",
                }),
              ],
            }),
            p.jsxs("div", {
              className:
                "pop mt-3 rounded-2xl border border-amber-300/40 bg-amber-300/10 py-3 text-center",
              style: { animationDelay: "160ms" },
              children: [
                p.jsx("div", {
                  className: "text-sm text-amber-100",
                  children: "Добыто осколков",
                }),
                p.jsxs("div", {
                  className: "text-4xl font-black text-amber-300",
                  children: ["💎 +", Ye(F.shards)],
                }),
              ],
            }),
            F.cards.length > 0 &&
              p.jsx("div", {
                className: "mt-3 flex flex-wrap justify-center gap-1.5",
                children: F.cards.map((lt) =>
                  p.jsxs(
                    "div",
                    {
                      className:
                        "flex items-center gap-1 rounded-lg bg-black/40 px-2 py-1 text-sm font-bold",
                      children: [
                        p.jsx("span", {
                          className: "text-lg",
                          children: ha[lt.id].icon,
                        }),
                        lt.lvl,
                      ],
                    },
                    lt.id,
                  ),
                ),
              }),
            p.jsxs("div", {
              className: "mt-5 grid grid-cols-2 gap-3",
              children: [
                p.jsx(Kt, {
                  tone: "gray",
                  className: "py-3.5",
                  onClick: o,
                  children: "В меню",
                }),
                p.jsx(Kt, {
                  tone: "cyan",
                  className: "py-3.5",
                  onClick: u,
                  children: "↻ Ещё раз",
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function zs({ label: c, value: s, icon: o }) {
  return p.jsxs("div", {
    className: "rounded-2xl border border-white/10 bg-black/40 py-2",
    children: [
      p.jsxs("div", {
        className: "text-2xl font-black",
        children: [o, " ", s],
      }),
      p.jsx("div", { className: "text-[13px] text-slate-400", children: c }),
    ],
  });
}
const Sv = [
  { id: "home", icon: "⚔️", label: "Бой" },
  { id: "tree", icon: "🌳", label: "Древо" },
  { id: "ships", icon: "🚀", label: "Корабли" },
  { id: "rebirth", icon: "♻️", label: "Рождение" },
  { id: "system", icon: "⚙️", label: "Меню" },
];
function Mv() {
  const [c, s] = zt.useState(iy),
    o = zt.useRef(c),
    [u, f] = zt.useState("home"),
    [d, y] = zt.useState(0),
    [h, b] = zt.useState(null),
    v = zt.useCallback((q) => {
      ((o.current = q), s(q), H0(q), (gt.enabled = q.settings.sound));
    }, []),
    g = zt.useCallback(
      (q) => {
        v(q(o.current));
      },
      [v],
    ),
    _ = zt.useCallback((q) => b({ t: q, k: Date.now() }), []);
  (zt.useEffect(() => {
    gt.enabled = c.settings.sound;
    const q = () => H0(o.current);
    return (
      window.addEventListener("pagehide", q),
      () => window.removeEventListener("pagehide", q)
    );
  }, []),
    zt.useEffect(() => {
      if (!h) return;
      const q = setTimeout(() => b(null), 2600);
      return () => clearTimeout(q);
    }, [h]));
  const U = zt.useCallback(
    (q) => {
      g((V) => ({
        ...V,
        shards: V.shards + q.shards,
        bestWave: Math.max(V.bestWave, q.wave),
        cycleBest: Math.max(V.cycleBest, q.wave),
        maxDiff:
          q.wave >= 10 && V.diff === V.maxDiff && V.maxDiff < 10
            ? V.maxDiff + 1
            : V.maxDiff,
        stats: {
          runs: V.stats.runs + 1,
          kills: V.stats.kills + q.kills,
          bosses: V.stats.bosses + q.bosses,
          time: V.stats.time + Math.floor(q.time),
          shardsTotal: V.stats.shardsTotal + q.shards,
        },
      }));
    },
    [g],
  );
  return u === "game"
    ? p.jsx("div", {
        className: "relative mx-auto h-full w-full",
        children: p.jsx(
          gv,
          {
            save: o.current,
            onResult: U,
            onExit: () => f("home"),
            onRetry: () => y((q) => q + 1),
          },
          d,
        ),
      })
    : p.jsxs("div", {
        className: "relative mx-auto h-full w-full max-w-[520px]",
        children: [
          p.jsx("div", { className: "menu-bg" }),
          p.jsxs("div", {
            className:
              "relative z-10 flex h-full flex-col pt-[max(env(safe-area-inset-top),8px)]",
            children: [
              p.jsxs("div", {
                className: "flex items-center justify-between px-3 pb-2",
                children: [
                  p.jsx(X0, {
                    icon: "💎",
                    value: c.shards,
                    color: "#ffd166",
                    label: "Осколки",
                  }),
                  p.jsx(X0, {
                    icon: "⚛️",
                    value: c.cores,
                    color: "#d6a5ff",
                    label: "Ядра",
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "min-h-0 flex-1",
                children: [
                  u === "home" &&
                    p.jsx(uv, {
                      save: c,
                      update: g,
                      onStart: () => {
                        (gt.unlock(), y((q) => q + 1), f("game"));
                      },
                    }),
                  u === "tree" && p.jsx(cv, { save: c, update: g, toast: _ }),
                  u === "ships" && p.jsx(ov, { save: c, update: g, toast: _ }),
                  u === "rebirth" &&
                    p.jsx(fv, { save: c, update: g, toast: _ }),
                  u === "system" &&
                    p.jsx(rv, { save: c, update: g, replace: v, toast: _ }),
                ],
              }),
              p.jsx("nav", {
                className:
                  "grid grid-cols-5 gap-1 border-t border-white/10 bg-[#070b22]/95 px-1.5 pt-1.5 pb-[max(env(safe-area-inset-bottom),6px)]",
                children: Sv.map((q) =>
                  p.jsxs(
                    "button",
                    {
                      onClick: () => {
                        (gt.unlock(), gt.play("click"), f(q.id));
                      },
                      className: xe(
                        "flex flex-col items-center rounded-xl py-1.5 transition active:scale-90",
                        u === q.id
                          ? "bg-cyan-400/15 text-cyan-200"
                          : "text-slate-400",
                      ),
                      children: [
                        p.jsx("span", {
                          className: "text-[22px] leading-none",
                          children: q.icon,
                        }),
                        p.jsx("span", {
                          className:
                            "mt-0.5 text-[12px] font-bold leading-tight",
                          children: q.label,
                        }),
                      ],
                    },
                    q.id,
                  ),
                ),
              }),
            ],
          }),
          h &&
            p.jsx(
              "div",
              {
                className:
                  "pop pointer-events-none absolute inset-x-4 bottom-24 z-[60] flex justify-center",
                children: p.jsx("div", {
                  className:
                    "max-w-full rounded-2xl border border-white/20 bg-slate-800/95 px-4 py-2.5 text-center text-[15px] font-bold shadow-xl",
                  children: h.t,
                }),
              },
              h.k,
            ),
        ],
      });
}
ly.createRoot(document.getElementById("root")).render(
  p.jsx(zt.StrictMode, { children: p.jsx(Mv, {}) }),
);
