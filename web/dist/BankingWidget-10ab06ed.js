import { importShared as M, __tla as __tla_0 } from "./__federation_fn_import-5e408def.js";
import { j as c } from "./jsx-runtime-dc228b70.js";
import { _ as f, a as Mp } from "./hoist-non-react-statics.cjs-5200d79e.js";
import { m as Lp, g as Np, s as Nc, r as jp, u as Op, i as Bp, c as zp, T as bi, a as go, k as en, __tla as __tla_1 } from "./emotion-react.browser.esm-f3bba428.js";
import { a as ne, _ as jc } from "./inheritsLoose-cd9c12f4.js";
import { a as Pt } from "./_commonjsHelpers-de833af9.js";
let LE, ME, Q;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch {
    }
  })()
]).then(async () => {
  const Fp = {
    black: "#000",
    white: "#fff"
  }, vo = Fp, Dp = {
    50: "#ffebee",
    100: "#ffcdd2",
    200: "#ef9a9a",
    300: "#e57373",
    400: "#ef5350",
    500: "#f44336",
    600: "#e53935",
    700: "#d32f2f",
    800: "#c62828",
    900: "#b71c1c",
    A100: "#ff8a80",
    A200: "#ff5252",
    A400: "#ff1744",
    A700: "#d50000"
  }, xn = Dp, Vp = {
    50: "#f3e5f5",
    100: "#e1bee7",
    200: "#ce93d8",
    300: "#ba68c8",
    400: "#ab47bc",
    500: "#9c27b0",
    600: "#8e24aa",
    700: "#7b1fa2",
    800: "#6a1b9a",
    900: "#4a148c",
    A100: "#ea80fc",
    A200: "#e040fb",
    A400: "#d500f9",
    A700: "#aa00ff"
  }, Sn = Vp, Up = {
    50: "#e3f2fd",
    100: "#bbdefb",
    200: "#90caf9",
    300: "#64b5f6",
    400: "#42a5f5",
    500: "#2196f3",
    600: "#1e88e5",
    700: "#1976d2",
    800: "#1565c0",
    900: "#0d47a1",
    A100: "#82b1ff",
    A200: "#448aff",
    A400: "#2979ff",
    A700: "#2962ff"
  }, Rn = Up, Wp = {
    50: "#e1f5fe",
    100: "#b3e5fc",
    200: "#81d4fa",
    300: "#4fc3f7",
    400: "#29b6f6",
    500: "#03a9f4",
    600: "#039be5",
    700: "#0288d1",
    800: "#0277bd",
    900: "#01579b",
    A100: "#80d8ff",
    A200: "#40c4ff",
    A400: "#00b0ff",
    A700: "#0091ea"
  }, _n = Wp, Hp = {
    50: "#e8f5e9",
    100: "#c8e6c9",
    200: "#a5d6a7",
    300: "#81c784",
    400: "#66bb6a",
    500: "#4caf50",
    600: "#43a047",
    700: "#388e3c",
    800: "#2e7d32",
    900: "#1b5e20",
    A100: "#b9f6ca",
    A200: "#69f0ae",
    A400: "#00e676",
    A700: "#00c853"
  }, Cn = Hp, Kp = {
    50: "#fff3e0",
    100: "#ffe0b2",
    200: "#ffcc80",
    300: "#ffb74d",
    400: "#ffa726",
    500: "#ff9800",
    600: "#fb8c00",
    700: "#f57c00",
    800: "#ef6c00",
    900: "#e65100",
    A100: "#ffd180",
    A200: "#ffab40",
    A400: "#ff9100",
    A700: "#ff6d00"
  }, Xn = Kp, qp = {
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#eeeeee",
    300: "#e0e0e0",
    400: "#bdbdbd",
    500: "#9e9e9e",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
    A100: "#f5f5f5",
    A200: "#eeeeee",
    A400: "#bdbdbd",
    A700: "#616161"
  }, Gp = qp;
  function Bt(e) {
    let t = "https://mui.com/production-error/?code=" + e;
    for (let n = 1; n < arguments.length; n += 1)
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified MUI error #" + e + "; visit " + t + " for the full message.";
  }
  const Xp = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Bt
  }, Symbol.toStringTag, {
    value: "Module"
  })), In = "$$material";
  var Yp = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, Zp = Lp(function(e) {
    return Yp.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  });
  const { withEmotionCache: Jp, ThemeContext: Qp } = await M("@emotion/react"), Yn = await M("react");
  let ef, tf, nf, Ps, Is, of, rf, af;
  ef = false;
  tf = Zp;
  nf = function(t) {
    return t !== "theme";
  };
  Ps = function(t) {
    return typeof t == "string" && t.charCodeAt(0) > 96 ? tf : nf;
  };
  Is = function(t, n, o) {
    var r;
    if (n) {
      var a = n.shouldForwardProp;
      r = t.__emotion_forwardProp && a ? function(i) {
        return t.__emotion_forwardProp(i) && a(i);
      } : a;
    }
    return typeof r != "function" && o && (r = t.__emotion_forwardProp), r;
  };
  of = function(t) {
    var n = t.cache, o = t.serialized, r = t.isStringTag;
    return jp(n, o, r), Op(function() {
      return Bp(n, o, r);
    }), null;
  };
  rf = function e(t, n) {
    var o = t.__emotion_real === t, r = o && t.__emotion_base || t, a, i;
    n !== void 0 && (a = n.label, i = n.target);
    var s = Is(t, n, o), l = s || Ps(r), u = !l("as");
    return function() {
      var d = arguments, p = o && t.__emotion_styles !== void 0 ? t.__emotion_styles.slice(0) : [];
      if (a !== void 0 && p.push("label:" + a + ";"), d[0] == null || d[0].raw === void 0)
        p.push.apply(p, d);
      else {
        var h = d[0];
        p.push(h[0]);
        for (var v = d.length, m = 1; m < v; m++)
          p.push(d[m], h[m]);
      }
      var g = Jp(function(_, y, S) {
        var b = u && _.as || r, x = "", k = [], w = _;
        if (_.theme == null) {
          w = {};
          for (var E in _)
            w[E] = _[E];
          w.theme = Yn.useContext(Qp);
        }
        typeof _.className == "string" ? x = Np(y.registered, k, _.className) : _.className != null && (x = _.className + " ");
        var T = Nc(p.concat(k), y.registered, w);
        x += y.key + "-" + T.name, i !== void 0 && (x += " " + i);
        var N = u && s === void 0 ? Ps(b) : l, A = {};
        for (var z in _)
          u && z === "as" || N(z) && (A[z] = _[z]);
        return A.className = x, S && (A.ref = S), Yn.createElement(Yn.Fragment, null, Yn.createElement(of, {
          cache: y,
          serialized: T,
          isStringTag: typeof b == "string"
        }), Yn.createElement(b, A));
      });
      return g.displayName = a !== void 0 ? a : "Styled(" + (typeof r == "string" ? r : r.displayName || r.name || "Component") + ")", g.defaultProps = t.defaultProps, g.__emotion_real = g, g.__emotion_base = r, g.__emotion_styles = p, g.__emotion_forwardProp = s, Object.defineProperty(g, "toString", {
        value: function() {
          return i === void 0 && ef ? "NO_COMPONENT_SELECTOR" : "." + i;
        }
      }), g.withComponent = function(_, y) {
        var S = e(_, f({}, n, y, {
          shouldForwardProp: Is(g, y, true)
        }));
        return S.apply(void 0, p);
      }, g;
    };
  };
  af = [
    "a",
    "abbr",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "base",
    "bdi",
    "bdo",
    "big",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "col",
    "colgroup",
    "data",
    "datalist",
    "dd",
    "del",
    "details",
    "dfn",
    "dialog",
    "div",
    "dl",
    "dt",
    "em",
    "embed",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "keygen",
    "label",
    "legend",
    "li",
    "link",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meta",
    "meter",
    "nav",
    "noscript",
    "object",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "param",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "script",
    "section",
    "select",
    "small",
    "source",
    "span",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "title",
    "tr",
    "track",
    "u",
    "ul",
    "var",
    "video",
    "wbr",
    "circle",
    "clipPath",
    "defs",
    "ellipse",
    "foreignObject",
    "g",
    "image",
    "line",
    "linearGradient",
    "mask",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "stop",
    "svg",
    "text",
    "tspan"
  ];
  Q = rf.bind(null);
  af.forEach(function(e) {
    Q[e] = Q(e);
  });
  const sf = await M("react"), { CacheProvider: lf } = await M("@emotion/react");
  function cf(e, t) {
    const n = zp({
      key: "css",
      prepend: e
    });
    if (t) {
      const o = n.insert;
      n.insert = (...r) => (r[1].styles.match(/^@layer\s+[^{]*$/) || (r[1].styles = `@layer mui {${r[1].styles}}`), o(...r));
    }
    return n;
  }
  const va = /* @__PURE__ */ new Map();
  function Oc(e) {
    const { injectFirst: t, enableCssLayer: n, children: o } = e, r = sf.useMemo(() => {
      const a = `${t}-${n}`;
      if (typeof document == "object" && va.has(a))
        return va.get(a);
      const i = cf(t, n);
      return va.set(a, i), i;
    }, [
      t,
      n
    ]);
    return t || n ? c.jsx(lf, {
      value: r,
      children: o
    }) : o;
  }
  await M("react");
  const { Global: uf } = await M("@emotion/react");
  function df(e) {
    return e == null || Object.keys(e).length === 0;
  }
  function Bc(e) {
    const { styles: t, defaultTheme: n = {} } = e, o = typeof t == "function" ? (r) => t(df(r) ? n : r) : t;
    return c.jsx(uf, {
      styles: o
    });
  }
  function zc(e, t) {
    return Q(e, t);
  }
  const pf = (e, t) => {
    Array.isArray(e.__emotion_styles) && (e.__emotion_styles = t(e.__emotion_styles));
  }, Ms = [];
  function Fc(e) {
    return Ms[0] = e, Nc(Ms);
  }
  const ff = Object.freeze(Object.defineProperty({
    __proto__: null,
    GlobalStyles: Bc,
    StyledEngineProvider: Oc,
    ThemeContext: bi,
    css: go,
    default: zc,
    internal_processStyles: pf,
    internal_serializeStyles: Fc,
    keyframes: en
  }, Symbol.toStringTag, {
    value: "Module"
  })), Dc = await M("react");
  function Xt(e) {
    if (typeof e != "object" || e === null)
      return false;
    const t = Object.getPrototypeOf(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
  }
  function Vc(e) {
    if (Dc.isValidElement(e) || !Xt(e))
      return e;
    const t = {};
    return Object.keys(e).forEach((n) => {
      t[n] = Vc(e[n]);
    }), t;
  }
  function ft(e, t, n = {
    clone: true
  }) {
    const o = n.clone ? f({}, e) : e;
    return Xt(e) && Xt(t) && Object.keys(t).forEach((r) => {
      Dc.isValidElement(t[r]) ? o[r] = t[r] : Xt(t[r]) && Object.prototype.hasOwnProperty.call(e, r) && Xt(e[r]) ? o[r] = ft(e[r], t[r], n) : n.clone ? o[r] = Xt(t[r]) ? Vc(t[r]) : t[r] : o[r] = t[r];
    }), o;
  }
  const hf = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ft,
    isPlainObject: Xt
  }, Symbol.toStringTag, {
    value: "Module"
  })), mf = [
    "values",
    "unit",
    "step"
  ], gf = (e) => {
    const t = Object.keys(e).map((n) => ({
      key: n,
      val: e[n]
    })) || [];
    return t.sort((n, o) => n.val - o.val), t.reduce((n, o) => f({}, n, {
      [o.key]: o.val
    }), {});
  };
  function Uc(e) {
    const { values: t = {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536
    }, unit: n = "px", step: o = 5 } = e, r = ne(e, mf), a = gf(t), i = Object.keys(a);
    function s(h) {
      return `@media (min-width:${typeof t[h] == "number" ? t[h] : h}${n})`;
    }
    function l(h) {
      return `@media (max-width:${(typeof t[h] == "number" ? t[h] : h) - o / 100}${n})`;
    }
    function u(h, v) {
      const m = i.indexOf(v);
      return `@media (min-width:${typeof t[h] == "number" ? t[h] : h}${n}) and (max-width:${(m !== -1 && typeof t[i[m]] == "number" ? t[i[m]] : v) - o / 100}${n})`;
    }
    function d(h) {
      return i.indexOf(h) + 1 < i.length ? u(h, i[i.indexOf(h) + 1]) : s(h);
    }
    function p(h) {
      const v = i.indexOf(h);
      return v === 0 ? s(i[1]) : v === i.length - 1 ? l(i[v]) : u(h, i[i.indexOf(h) + 1]).replace("@media", "@media not all and");
    }
    return f({
      keys: i,
      values: a,
      up: s,
      down: l,
      between: u,
      only: d,
      not: p,
      unit: n
    }, r);
  }
  const vf = {
    borderRadius: 4
  }, bf = vf;
  function co(e, t) {
    return t ? ft(e, t, {
      clone: false
    }) : e;
  }
  const yi = {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536
  }, Ls = {
    keys: [
      "xs",
      "sm",
      "md",
      "lg",
      "xl"
    ],
    up: (e) => `@media (min-width:${yi[e]}px)`
  };
  function zt(e, t, n) {
    const o = e.theme || {};
    if (Array.isArray(t)) {
      const a = o.breakpoints || Ls;
      return t.reduce((i, s, l) => (i[a.up(a.keys[l])] = n(t[l]), i), {});
    }
    if (typeof t == "object") {
      const a = o.breakpoints || Ls;
      return Object.keys(t).reduce((i, s) => {
        if (Object.keys(a.values || yi).indexOf(s) !== -1) {
          const l = a.up(s);
          i[l] = n(t[s], s);
        } else {
          const l = s;
          i[l] = t[l];
        }
        return i;
      }, {});
    }
    return n(t);
  }
  function yf(e = {}) {
    var t;
    return ((t = e.keys) == null ? void 0 : t.reduce((o, r) => {
      const a = e.up(r);
      return o[a] = {}, o;
    }, {})) || {};
  }
  function Ns(e, t) {
    return e.reduce((n, o) => {
      const r = n[o];
      return (!r || Object.keys(r).length === 0) && delete n[o], n;
    }, t);
  }
  function U(e) {
    if (typeof e != "string")
      throw new Error(Bt(7));
    return e.charAt(0).toUpperCase() + e.slice(1);
  }
  const xf = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: U
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function Rr(e, t, n = true) {
    if (!t || typeof t != "string")
      return null;
    if (e && e.vars && n) {
      const o = `vars.${t}`.split(".").reduce((r, a) => r && r[a] ? r[a] : null, e);
      if (o != null)
        return o;
    }
    return t.split(".").reduce((o, r) => o && o[r] != null ? o[r] : null, e);
  }
  function ir(e, t, n, o = n) {
    let r;
    return typeof e == "function" ? r = e(n) : Array.isArray(e) ? r = e[n] || o : r = Rr(e, n) || o, t && (r = t(r, o, e)), r;
  }
  function Ue(e) {
    const { prop: t, cssProperty: n = e.prop, themeKey: o, transform: r } = e, a = (i) => {
      if (i[t] == null)
        return null;
      const s = i[t], l = i.theme, u = Rr(l, o) || {};
      return zt(i, s, (p) => {
        let h = ir(u, r, p);
        return p === h && typeof p == "string" && (h = ir(u, r, `${t}${p === "default" ? "" : U(p)}`, p)), n === false ? h : {
          [n]: h
        };
      });
    };
    return a.propTypes = {}, a.filterProps = [
      t
    ], a;
  }
  function Sf(e) {
    const t = {};
    return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
  }
  const Rf = {
    m: "margin",
    p: "padding"
  }, _f = {
    t: "Top",
    r: "Right",
    b: "Bottom",
    l: "Left",
    x: [
      "Left",
      "Right"
    ],
    y: [
      "Top",
      "Bottom"
    ]
  }, js = {
    marginX: "mx",
    marginY: "my",
    paddingX: "px",
    paddingY: "py"
  }, Cf = Sf((e) => {
    if (e.length > 2)
      if (js[e])
        e = js[e];
      else
        return [
          e
        ];
    const [t, n] = e.split(""), o = Rf[t], r = _f[n] || "";
    return Array.isArray(r) ? r.map((a) => o + a) : [
      o + r
    ];
  }), xi = [
    "m",
    "mt",
    "mr",
    "mb",
    "ml",
    "mx",
    "my",
    "margin",
    "marginTop",
    "marginRight",
    "marginBottom",
    "marginLeft",
    "marginX",
    "marginY",
    "marginInline",
    "marginInlineStart",
    "marginInlineEnd",
    "marginBlock",
    "marginBlockStart",
    "marginBlockEnd"
  ], Si = [
    "p",
    "pt",
    "pr",
    "pb",
    "pl",
    "px",
    "py",
    "padding",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "paddingX",
    "paddingY",
    "paddingInline",
    "paddingInlineStart",
    "paddingInlineEnd",
    "paddingBlock",
    "paddingBlockStart",
    "paddingBlockEnd"
  ];
  [
    ...xi,
    ...Si
  ];
  function yo(e, t, n, o) {
    var r;
    const a = (r = Rr(e, t, false)) != null ? r : n;
    return typeof a == "number" ? (i) => typeof i == "string" ? i : a * i : Array.isArray(a) ? (i) => typeof i == "string" ? i : a[i] : typeof a == "function" ? a : () => {
    };
  }
  function Wc(e) {
    return yo(e, "spacing", 8);
  }
  function xo(e, t) {
    if (typeof t == "string" || t == null)
      return t;
    const n = Math.abs(t), o = e(n);
    return t >= 0 ? o : typeof o == "number" ? -o : `-${o}`;
  }
  function $f(e, t) {
    return (n) => e.reduce((o, r) => (o[r] = xo(t, n), o), {});
  }
  function wf(e, t, n, o) {
    if (t.indexOf(n) === -1)
      return null;
    const r = Cf(n), a = $f(r, o), i = e[n];
    return zt(e, i, a);
  }
  function Hc(e, t) {
    const n = Wc(e.theme);
    return Object.keys(e).map((o) => wf(e, t, o, n)).reduce(co, {});
  }
  function ze(e) {
    return Hc(e, xi);
  }
  ze.propTypes = {};
  ze.filterProps = xi;
  function Fe(e) {
    return Hc(e, Si);
  }
  Fe.propTypes = {};
  Fe.filterProps = Si;
  function kf(e = 8) {
    if (e.mui)
      return e;
    const t = Wc({
      spacing: e
    }), n = (...o) => (o.length === 0 ? [
      1
    ] : o).map((a) => {
      const i = t(a);
      return typeof i == "number" ? `${i}px` : i;
    }).join(" ");
    return n.mui = true, n;
  }
  function _r(...e) {
    const t = e.reduce((o, r) => (r.filterProps.forEach((a) => {
      o[a] = r;
    }), o), {}), n = (o) => Object.keys(o).reduce((r, a) => t[a] ? co(r, t[a](o)) : r, {});
    return n.propTypes = {}, n.filterProps = e.reduce((o, r) => o.concat(r.filterProps), []), n;
  }
  function bt(e) {
    return typeof e != "number" ? e : `${e}px solid`;
  }
  function St(e, t) {
    return Ue({
      prop: e,
      themeKey: "borders",
      transform: t
    });
  }
  const Tf = St("border", bt), Ef = St("borderTop", bt), Af = St("borderRight", bt), Pf = St("borderBottom", bt), If = St("borderLeft", bt), Mf = St("borderColor"), Lf = St("borderTopColor"), Nf = St("borderRightColor"), jf = St("borderBottomColor"), Of = St("borderLeftColor"), Bf = St("outline", bt), zf = St("outlineColor"), Cr = (e) => {
    if (e.borderRadius !== void 0 && e.borderRadius !== null) {
      const t = yo(e.theme, "shape.borderRadius", 4), n = (o) => ({
        borderRadius: xo(t, o)
      });
      return zt(e, e.borderRadius, n);
    }
    return null;
  };
  Cr.propTypes = {};
  Cr.filterProps = [
    "borderRadius"
  ];
  _r(Tf, Ef, Af, Pf, If, Mf, Lf, Nf, jf, Of, Cr, Bf, zf);
  const $r = (e) => {
    if (e.gap !== void 0 && e.gap !== null) {
      const t = yo(e.theme, "spacing", 8), n = (o) => ({
        gap: xo(t, o)
      });
      return zt(e, e.gap, n);
    }
    return null;
  };
  $r.propTypes = {};
  $r.filterProps = [
    "gap"
  ];
  const wr = (e) => {
    if (e.columnGap !== void 0 && e.columnGap !== null) {
      const t = yo(e.theme, "spacing", 8), n = (o) => ({
        columnGap: xo(t, o)
      });
      return zt(e, e.columnGap, n);
    }
    return null;
  };
  wr.propTypes = {};
  wr.filterProps = [
    "columnGap"
  ];
  const kr = (e) => {
    if (e.rowGap !== void 0 && e.rowGap !== null) {
      const t = yo(e.theme, "spacing", 8), n = (o) => ({
        rowGap: xo(t, o)
      });
      return zt(e, e.rowGap, n);
    }
    return null;
  };
  kr.propTypes = {};
  kr.filterProps = [
    "rowGap"
  ];
  const Ff = Ue({
    prop: "gridColumn"
  }), Df = Ue({
    prop: "gridRow"
  }), Vf = Ue({
    prop: "gridAutoFlow"
  }), Uf = Ue({
    prop: "gridAutoColumns"
  }), Wf = Ue({
    prop: "gridAutoRows"
  }), Hf = Ue({
    prop: "gridTemplateColumns"
  }), Kf = Ue({
    prop: "gridTemplateRows"
  }), qf = Ue({
    prop: "gridTemplateAreas"
  }), Gf = Ue({
    prop: "gridArea"
  });
  _r($r, wr, kr, Ff, Df, Vf, Uf, Wf, Hf, Kf, qf, Gf);
  function En(e, t) {
    return t === "grey" ? t : e;
  }
  const Xf = Ue({
    prop: "color",
    themeKey: "palette",
    transform: En
  }), Yf = Ue({
    prop: "bgcolor",
    cssProperty: "backgroundColor",
    themeKey: "palette",
    transform: En
  }), Zf = Ue({
    prop: "backgroundColor",
    themeKey: "palette",
    transform: En
  });
  _r(Xf, Yf, Zf);
  function pt(e) {
    return e <= 1 && e !== 0 ? `${e * 100}%` : e;
  }
  const Jf = Ue({
    prop: "width",
    transform: pt
  }), Ri = (e) => {
    if (e.maxWidth !== void 0 && e.maxWidth !== null) {
      const t = (n) => {
        var o, r;
        const a = ((o = e.theme) == null || (o = o.breakpoints) == null || (o = o.values) == null ? void 0 : o[n]) || yi[n];
        return a ? ((r = e.theme) == null || (r = r.breakpoints) == null ? void 0 : r.unit) !== "px" ? {
          maxWidth: `${a}${e.theme.breakpoints.unit}`
        } : {
          maxWidth: a
        } : {
          maxWidth: pt(n)
        };
      };
      return zt(e, e.maxWidth, t);
    }
    return null;
  };
  Ri.filterProps = [
    "maxWidth"
  ];
  const Qf = Ue({
    prop: "minWidth",
    transform: pt
  }), eh = Ue({
    prop: "height",
    transform: pt
  }), th = Ue({
    prop: "maxHeight",
    transform: pt
  }), nh = Ue({
    prop: "minHeight",
    transform: pt
  });
  Ue({
    prop: "size",
    cssProperty: "width",
    transform: pt
  });
  Ue({
    prop: "size",
    cssProperty: "height",
    transform: pt
  });
  const oh = Ue({
    prop: "boxSizing"
  });
  _r(Jf, Ri, Qf, eh, th, nh, oh);
  const rh = {
    border: {
      themeKey: "borders",
      transform: bt
    },
    borderTop: {
      themeKey: "borders",
      transform: bt
    },
    borderRight: {
      themeKey: "borders",
      transform: bt
    },
    borderBottom: {
      themeKey: "borders",
      transform: bt
    },
    borderLeft: {
      themeKey: "borders",
      transform: bt
    },
    borderColor: {
      themeKey: "palette"
    },
    borderTopColor: {
      themeKey: "palette"
    },
    borderRightColor: {
      themeKey: "palette"
    },
    borderBottomColor: {
      themeKey: "palette"
    },
    borderLeftColor: {
      themeKey: "palette"
    },
    outline: {
      themeKey: "borders",
      transform: bt
    },
    outlineColor: {
      themeKey: "palette"
    },
    borderRadius: {
      themeKey: "shape.borderRadius",
      style: Cr
    },
    color: {
      themeKey: "palette",
      transform: En
    },
    bgcolor: {
      themeKey: "palette",
      cssProperty: "backgroundColor",
      transform: En
    },
    backgroundColor: {
      themeKey: "palette",
      transform: En
    },
    p: {
      style: Fe
    },
    pt: {
      style: Fe
    },
    pr: {
      style: Fe
    },
    pb: {
      style: Fe
    },
    pl: {
      style: Fe
    },
    px: {
      style: Fe
    },
    py: {
      style: Fe
    },
    padding: {
      style: Fe
    },
    paddingTop: {
      style: Fe
    },
    paddingRight: {
      style: Fe
    },
    paddingBottom: {
      style: Fe
    },
    paddingLeft: {
      style: Fe
    },
    paddingX: {
      style: Fe
    },
    paddingY: {
      style: Fe
    },
    paddingInline: {
      style: Fe
    },
    paddingInlineStart: {
      style: Fe
    },
    paddingInlineEnd: {
      style: Fe
    },
    paddingBlock: {
      style: Fe
    },
    paddingBlockStart: {
      style: Fe
    },
    paddingBlockEnd: {
      style: Fe
    },
    m: {
      style: ze
    },
    mt: {
      style: ze
    },
    mr: {
      style: ze
    },
    mb: {
      style: ze
    },
    ml: {
      style: ze
    },
    mx: {
      style: ze
    },
    my: {
      style: ze
    },
    margin: {
      style: ze
    },
    marginTop: {
      style: ze
    },
    marginRight: {
      style: ze
    },
    marginBottom: {
      style: ze
    },
    marginLeft: {
      style: ze
    },
    marginX: {
      style: ze
    },
    marginY: {
      style: ze
    },
    marginInline: {
      style: ze
    },
    marginInlineStart: {
      style: ze
    },
    marginInlineEnd: {
      style: ze
    },
    marginBlock: {
      style: ze
    },
    marginBlockStart: {
      style: ze
    },
    marginBlockEnd: {
      style: ze
    },
    displayPrint: {
      cssProperty: false,
      transform: (e) => ({
        "@media print": {
          display: e
        }
      })
    },
    display: {},
    overflow: {},
    textOverflow: {},
    visibility: {},
    whiteSpace: {},
    flexBasis: {},
    flexDirection: {},
    flexWrap: {},
    justifyContent: {},
    alignItems: {},
    alignContent: {},
    order: {},
    flex: {},
    flexGrow: {},
    flexShrink: {},
    alignSelf: {},
    justifyItems: {},
    justifySelf: {},
    gap: {
      style: $r
    },
    rowGap: {
      style: kr
    },
    columnGap: {
      style: wr
    },
    gridColumn: {},
    gridRow: {},
    gridAutoFlow: {},
    gridAutoColumns: {},
    gridAutoRows: {},
    gridTemplateColumns: {},
    gridTemplateRows: {},
    gridTemplateAreas: {},
    gridArea: {},
    position: {},
    zIndex: {
      themeKey: "zIndex"
    },
    top: {},
    right: {},
    bottom: {},
    left: {},
    boxShadow: {
      themeKey: "shadows"
    },
    width: {
      transform: pt
    },
    maxWidth: {
      style: Ri
    },
    minWidth: {
      transform: pt
    },
    height: {
      transform: pt
    },
    maxHeight: {
      transform: pt
    },
    minHeight: {
      transform: pt
    },
    boxSizing: {},
    fontFamily: {
      themeKey: "typography"
    },
    fontSize: {
      themeKey: "typography"
    },
    fontStyle: {
      themeKey: "typography"
    },
    fontWeight: {
      themeKey: "typography"
    },
    letterSpacing: {},
    textTransform: {},
    lineHeight: {},
    textAlign: {},
    typography: {
      cssProperty: false,
      themeKey: "typography"
    }
  }, So = rh;
  function ah(...e) {
    const t = e.reduce((o, r) => o.concat(Object.keys(r)), []), n = new Set(t);
    return e.every((o) => n.size === Object.keys(o).length);
  }
  function ih(e, t) {
    return typeof e == "function" ? e(t) : e;
  }
  function Kc() {
    function e(n, o, r, a) {
      const i = {
        [n]: o,
        theme: r
      }, s = a[n];
      if (!s)
        return {
          [n]: o
        };
      const { cssProperty: l = n, themeKey: u, transform: d, style: p } = s;
      if (o == null)
        return null;
      if (u === "typography" && o === "inherit")
        return {
          [n]: o
        };
      const h = Rr(r, u) || {};
      return p ? p(i) : zt(i, o, (m) => {
        let g = ir(h, d, m);
        return m === g && typeof m == "string" && (g = ir(h, d, `${n}${m === "default" ? "" : U(m)}`, m)), l === false ? g : {
          [l]: g
        };
      });
    }
    function t(n) {
      var o;
      const { sx: r, theme: a = {}, nested: i } = n || {};
      if (!r)
        return null;
      const s = (o = a.unstable_sxConfig) != null ? o : So;
      function l(u) {
        let d = u;
        if (typeof u == "function")
          d = u(a);
        else if (typeof u != "object")
          return u;
        if (!d)
          return null;
        const p = yf(a.breakpoints), h = Object.keys(p);
        let v = p;
        return Object.keys(d).forEach((m) => {
          const g = ih(d[m], a);
          if (g != null)
            if (typeof g == "object")
              if (s[m])
                v = co(v, e(m, g, a, s));
              else {
                const _ = zt({
                  theme: a
                }, g, (y) => ({
                  [m]: y
                }));
                ah(_, g) ? v[m] = t({
                  sx: g,
                  theme: a,
                  nested: true
                }) : v = co(v, _);
              }
            else
              v = co(v, e(m, g, a, s));
        }), !i && a.modularCssLayers ? {
          "@layer sx": Ns(h, v)
        } : Ns(h, v);
      }
      return Array.isArray(r) ? r.map(l) : l(r);
    }
    return t;
  }
  const qc = Kc();
  qc.filterProps = [
    "sx"
  ];
  const Tr = qc;
  function Gc(e, t) {
    const n = this;
    return n.vars && typeof n.getColorSchemeSelector == "function" ? {
      [n.getColorSchemeSelector(e).replace(/(\[[^\]]+\])/, "*:where($1)")]: t
    } : n.palette.mode === e ? t : {};
  }
  const sh = [
    "breakpoints",
    "palette",
    "spacing",
    "shape"
  ];
  function _i(e = {}, ...t) {
    const { breakpoints: n = {}, palette: o = {}, spacing: r, shape: a = {} } = e, i = ne(e, sh), s = Uc(n), l = kf(r);
    let u = ft({
      breakpoints: s,
      direction: "ltr",
      components: {},
      palette: f({
        mode: "light"
      }, o),
      spacing: l,
      shape: f({}, bf, a)
    }, i);
    return u.applyStyles = Gc, u = t.reduce((d, p) => ft(d, p), u), u.unstable_sxConfig = f({}, So, i == null ? void 0 : i.unstable_sxConfig), u.unstable_sx = function(p) {
      return Tr({
        sx: p,
        theme: this
      });
    }, u;
  }
  const lh = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: _i,
    private_createBreakpoints: Uc,
    unstable_applyStyles: Gc
  }, Symbol.toStringTag, {
    value: "Module"
  })), ch = await M("react");
  function uh(e) {
    return Object.keys(e).length === 0;
  }
  function Ci(e = null) {
    const t = ch.useContext(bi);
    return !t || uh(t) ? e : t;
  }
  const dh = _i();
  function $i(e = dh) {
    return Ci(e);
  }
  await M("react");
  function ba(e) {
    const t = Fc(e);
    return e !== t && t.styles ? (t.styles.match(/^@layer\s+[^{]*$/) || (t.styles = `@layer global{${t.styles}}`), t) : e;
  }
  function Xc({ styles: e, themeId: t, defaultTheme: n = {} }) {
    const o = $i(n), r = t && o[t] || o;
    let a = typeof e == "function" ? e(r) : e;
    return r.modularCssLayers && (Array.isArray(a) ? a = a.map((i) => ba(typeof i == "function" ? i(r) : i)) : a = ba(a)), c.jsx(Bc, {
      styles: a
    });
  }
  const ph = [
    "sx"
  ], fh = (e) => {
    var t, n;
    const o = {
      systemProps: {},
      otherProps: {}
    }, r = (t = e == null || (n = e.theme) == null ? void 0 : n.unstable_sxConfig) != null ? t : So;
    return Object.keys(e).forEach((a) => {
      r[a] ? o.systemProps[a] = e[a] : o.otherProps[a] = e[a];
    }), o;
  };
  function wi(e) {
    const { sx: t } = e, n = ne(e, ph), { systemProps: o, otherProps: r } = fh(n);
    let a;
    return Array.isArray(t) ? a = [
      o,
      ...t
    ] : typeof t == "function" ? a = (...i) => {
      const s = t(...i);
      return Xt(s) ? f({}, o, s) : o;
    } : a = f({}, o, t), f({}, r, {
      sx: a
    });
  }
  const hh = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Tr,
    extendSxProp: wi,
    unstable_createStyleFunctionSx: Kc,
    unstable_defaultSxConfig: So
  }, Symbol.toStringTag, {
    value: "Module"
  })), Os = (e) => e, mh = () => {
    let e = Os;
    return {
      configure(t) {
        e = t;
      },
      generate(t) {
        return e(t);
      },
      reset() {
        e = Os;
      }
    };
  }, gh = mh(), ki = gh;
  function Yc(e) {
    var t, n, o = "";
    if (typeof e == "string" || typeof e == "number")
      o += e;
    else if (typeof e == "object")
      if (Array.isArray(e)) {
        var r = e.length;
        for (t = 0; t < r; t++)
          e[t] && (n = Yc(e[t])) && (o && (o += " "), o += n);
      } else
        for (n in e)
          e[n] && (o && (o += " "), o += n);
    return o;
  }
  function ie() {
    for (var e, t, n = 0, o = "", r = arguments.length; n < r; n++)
      (e = arguments[n]) && (t = Yc(e)) && (o && (o += " "), o += t);
    return o;
  }
  const vh = [
    "className",
    "component"
  ], bh = await M("react");
  function yh(e = {}) {
    const { themeId: t, defaultTheme: n, defaultClassName: o = "MuiBox-root", generateClassName: r } = e, a = zc("div", {
      shouldForwardProp: (s) => s !== "theme" && s !== "sx" && s !== "as"
    })(Tr);
    return bh.forwardRef(function(l, u) {
      const d = $i(n), p = wi(l), { className: h, component: v = "div" } = p, m = ne(p, vh);
      return c.jsx(a, f({
        as: v,
        ref: u,
        className: ie(h, r ? r(o) : o),
        theme: t && d[t] || d
      }, m));
    });
  }
  const xh = {
    active: "active",
    checked: "checked",
    completed: "completed",
    disabled: "disabled",
    error: "error",
    expanded: "expanded",
    focused: "focused",
    focusVisible: "focusVisible",
    open: "open",
    readOnly: "readOnly",
    required: "required",
    selected: "selected"
  };
  function xe(e, t, n = "Mui") {
    const o = xh[t];
    return o ? `${n}-${o}` : `${ki.generate(e)}-${t}`;
  }
  function ye(e, t, n = "Mui") {
    const o = {};
    return t.forEach((r) => {
      o[r] = xe(e, r, n);
    }), o;
  }
  var Zc = {
    exports: {}
  }, Ae = {};
  var Ti = Symbol.for("react.transitional.element"), Ei = Symbol.for("react.portal"), Er = Symbol.for("react.fragment"), Ar = Symbol.for("react.strict_mode"), Pr = Symbol.for("react.profiler"), Ir = Symbol.for("react.consumer"), Mr = Symbol.for("react.context"), Lr = Symbol.for("react.forward_ref"), Nr = Symbol.for("react.suspense"), jr = Symbol.for("react.suspense_list"), Or = Symbol.for("react.memo"), Br = Symbol.for("react.lazy"), Sh = Symbol.for("react.view_transition"), Rh = Symbol.for("react.client.reference");
  function Rt(e) {
    if (typeof e == "object" && e !== null) {
      var t = e.$$typeof;
      switch (t) {
        case Ti:
          switch (e = e.type, e) {
            case Er:
            case Pr:
            case Ar:
            case Nr:
            case jr:
            case Sh:
              return e;
            default:
              switch (e = e && e.$$typeof, e) {
                case Mr:
                case Lr:
                case Br:
                case Or:
                  return e;
                case Ir:
                  return e;
                default:
                  return t;
              }
          }
        case Ei:
          return t;
      }
    }
  }
  Ae.ContextConsumer = Ir;
  Ae.ContextProvider = Mr;
  Ae.Element = Ti;
  Ae.ForwardRef = Lr;
  Ae.Fragment = Er;
  Ae.Lazy = Br;
  Ae.Memo = Or;
  Ae.Portal = Ei;
  Ae.Profiler = Pr;
  Ae.StrictMode = Ar;
  Ae.Suspense = Nr;
  Ae.SuspenseList = jr;
  Ae.isContextConsumer = function(e) {
    return Rt(e) === Ir;
  };
  Ae.isContextProvider = function(e) {
    return Rt(e) === Mr;
  };
  Ae.isElement = function(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Ti;
  };
  Ae.isForwardRef = function(e) {
    return Rt(e) === Lr;
  };
  Ae.isFragment = function(e) {
    return Rt(e) === Er;
  };
  Ae.isLazy = function(e) {
    return Rt(e) === Br;
  };
  Ae.isMemo = function(e) {
    return Rt(e) === Or;
  };
  Ae.isPortal = function(e) {
    return Rt(e) === Ei;
  };
  Ae.isProfiler = function(e) {
    return Rt(e) === Pr;
  };
  Ae.isStrictMode = function(e) {
    return Rt(e) === Ar;
  };
  Ae.isSuspense = function(e) {
    return Rt(e) === Nr;
  };
  Ae.isSuspenseList = function(e) {
    return Rt(e) === jr;
  };
  Ae.isValidElementType = function(e) {
    return typeof e == "string" || typeof e == "function" || e === Er || e === Pr || e === Ar || e === Nr || e === jr || typeof e == "object" && e !== null && (e.$$typeof === Br || e.$$typeof === Or || e.$$typeof === Mr || e.$$typeof === Ir || e.$$typeof === Lr || e.$$typeof === Rh || e.getModuleId !== void 0);
  };
  Ae.typeOf = Rt;
  Zc.exports = Ae;
  var Bs = Zc.exports;
  const _h = /^\s*function(?:\s|\s*\/\*.*\*\/\s*)+([^(\s/]*)\s*/;
  function Jc(e) {
    const t = `${e}`.match(_h);
    return t && t[1] || "";
  }
  function Qc(e, t = "") {
    return e.displayName || e.name || Jc(e) || t;
  }
  function zs(e, t, n) {
    const o = Qc(t);
    return e.displayName || (o !== "" ? `${n}(${o})` : n);
  }
  function Ch(e) {
    if (e != null) {
      if (typeof e == "string")
        return e;
      if (typeof e == "function")
        return Qc(e, "Component");
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Bs.ForwardRef:
            return zs(e, e.render, "ForwardRef");
          case Bs.Memo:
            return zs(e, e.type, "memo");
          default:
            return;
        }
    }
  }
  const $h = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Ch,
    getFunctionName: Jc
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function sr(e, t) {
    const n = f({}, t);
    return Object.keys(e).forEach((o) => {
      if (o.toString().match(/^(components|slots)$/))
        n[o] = f({}, e[o], n[o]);
      else if (o.toString().match(/^(componentsProps|slotProps)$/)) {
        const r = e[o] || {}, a = t[o];
        n[o] = {}, !a || !Object.keys(a) ? n[o] = r : !r || !Object.keys(r) ? n[o] = a : (n[o] = f({}, a), Object.keys(r).forEach((i) => {
          n[o][i] = sr(r[i], a[i]);
        }));
      } else
        n[o] === void 0 && (n[o] = e[o]);
    }), n;
  }
  const Fs = await M("react"), wh = typeof window < "u" ? Fs.useLayoutEffect : Fs.useEffect, Ft = wh;
  function eu(e, t = Number.MIN_SAFE_INTEGER, n = Number.MAX_SAFE_INTEGER) {
    return Math.max(t, Math.min(e, n));
  }
  const kh = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: eu
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function Th(e, t = 0, n = 1) {
    return eu(e, t, n);
  }
  function Eh(e) {
    e = e.slice(1);
    const t = new RegExp(`.{1,${e.length >= 6 ? 2 : 1}}`, "g");
    let n = e.match(t);
    return n && n[0].length === 1 && (n = n.map((o) => o + o)), n ? `rgb${n.length === 4 ? "a" : ""}(${n.map((o, r) => r < 3 ? parseInt(o, 16) : Math.round(parseInt(o, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
  }
  function tu(e) {
    if (e.type)
      return e;
    if (e.charAt(0) === "#")
      return tu(Eh(e));
    const t = e.indexOf("("), n = e.substring(0, t);
    if ([
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "color"
    ].indexOf(n) === -1)
      throw new Error(Bt(9, e));
    let o = e.substring(t + 1, e.length - 1), r;
    if (n === "color") {
      if (o = o.split(" "), r = o.shift(), o.length === 4 && o[3].charAt(0) === "/" && (o[3] = o[3].slice(1)), [
        "srgb",
        "display-p3",
        "a98-rgb",
        "prophoto-rgb",
        "rec-2020"
      ].indexOf(r) === -1)
        throw new Error(Bt(10, r));
    } else
      o = o.split(",");
    return o = o.map((a) => parseFloat(a)), {
      type: n,
      values: o,
      colorSpace: r
    };
  }
  function Ah(e) {
    const { type: t, colorSpace: n } = e;
    let { values: o } = e;
    return t.indexOf("rgb") !== -1 ? o = o.map((r, a) => a < 3 ? parseInt(r, 10) : r) : t.indexOf("hsl") !== -1 && (o[1] = `${o[1]}%`, o[2] = `${o[2]}%`), t.indexOf("color") !== -1 ? o = `${n} ${o.join(" ")}` : o = `${o.join(", ")}`, `${t}(${o})`;
  }
  function Ph(e, t) {
    return e = tu(e), t = Th(t), (e.type === "rgb" || e.type === "hsl") && (e.type += "a"), e.type === "color" ? e.values[3] = `/${t}` : e.values[3] = t, Ah(e);
  }
  function Ga(...e) {
    return e.reduce((t, n) => n == null ? t : function(...r) {
      t.apply(this, r), n.apply(this, r);
    }, () => {
    });
  }
  function Ai(e, t = 166) {
    let n;
    function o(...r) {
      const a = () => {
        e.apply(this, r);
      };
      clearTimeout(n), n = setTimeout(a, t);
    }
    return o.clear = () => {
      clearTimeout(n);
    }, o;
  }
  function Ih(e, t) {
    return () => null;
  }
  const Mh = await M("react");
  function Qo(e, t) {
    var n, o;
    return Mh.isValidElement(e) && t.indexOf((n = e.type.muiName) != null ? n : (o = e.type) == null || (o = o._payload) == null || (o = o.value) == null ? void 0 : o.muiName) !== -1;
  }
  function at(e) {
    return e && e.ownerDocument || document;
  }
  function Qt(e) {
    return at(e).defaultView || window;
  }
  function Lh(e, t) {
    return () => null;
  }
  function lr(e, t) {
    typeof e == "function" ? e(t) : e && (e.current = t);
  }
  const Xa = await M("react");
  let Ds = 0;
  function Nh(e) {
    const [t, n] = Xa.useState(e), o = e || t;
    return Xa.useEffect(() => {
      t == null && (Ds += 1, n(`mui-${Ds}`));
    }, [
      t
    ]), o;
  }
  const Vs = Xa["useId".toString()];
  function zr(e) {
    if (Vs !== void 0) {
      const t = Vs();
      return e ?? t;
    }
    return Nh(e);
  }
  function jh(e, t, n, o, r) {
    return null;
  }
  const ya = await M("react");
  function Ya({ controlled: e, default: t, name: n, state: o = "value" }) {
    const { current: r } = ya.useRef(e !== void 0), [a, i] = ya.useState(t), s = r ? e : a, l = ya.useCallback((u) => {
      r || i(u);
    }, []);
    return [
      s,
      l
    ];
  }
  const Us = await M("react");
  function Yt(e) {
    const t = Us.useRef(e);
    return Ft(() => {
      t.current = e;
    }), Us.useRef((...n) => (0, t.current)(...n)).current;
  }
  const Oh = await M("react");
  function Ye(...e) {
    return Oh.useMemo(() => e.every((t) => t == null) ? null : (t) => {
      e.forEach((n) => {
        lr(n, t);
      });
    }, e);
  }
  const Bh = await M("react"), Ws = {};
  function zh(e, t) {
    const n = Bh.useRef(Ws);
    return n.current === Ws && (n.current = e(t)), n;
  }
  const Fh = await M("react"), Dh = [];
  function Vh(e) {
    Fh.useEffect(e, Dh);
  }
  class Fr {
    constructor() {
      this.currentId = null, this.clear = () => {
        this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
      }, this.disposeEffect = () => this.clear;
    }
    static create() {
      return new Fr();
    }
    start(t, n) {
      this.clear(), this.currentId = setTimeout(() => {
        this.currentId = null, n();
      }, t);
    }
  }
  function Pi() {
    const e = zh(Fr.create).current;
    return Vh(e.disposeEffect), e;
  }
  const Hs = await M("react");
  let Dr = true, Za = false;
  const Uh = new Fr(), Wh = {
    text: true,
    search: true,
    url: true,
    tel: true,
    email: true,
    password: true,
    number: true,
    date: true,
    month: true,
    week: true,
    time: true,
    datetime: true,
    "datetime-local": true
  };
  function Hh(e) {
    const { type: t, tagName: n } = e;
    return !!(n === "INPUT" && Wh[t] && !e.readOnly || n === "TEXTAREA" && !e.readOnly || e.isContentEditable);
  }
  function Kh(e) {
    e.metaKey || e.altKey || e.ctrlKey || (Dr = true);
  }
  function xa() {
    Dr = false;
  }
  function qh() {
    this.visibilityState === "hidden" && Za && (Dr = true);
  }
  function Gh(e) {
    e.addEventListener("keydown", Kh, true), e.addEventListener("mousedown", xa, true), e.addEventListener("pointerdown", xa, true), e.addEventListener("touchstart", xa, true), e.addEventListener("visibilitychange", qh, true);
  }
  function Xh(e) {
    const { target: t } = e;
    try {
      return t.matches(":focus-visible");
    } catch {
    }
    return Dr || Hh(t);
  }
  function nu() {
    const e = Hs.useCallback((r) => {
      r != null && Gh(r.ownerDocument);
    }, []), t = Hs.useRef(false);
    function n() {
      return t.current ? (Za = true, Uh.start(100, () => {
        Za = false;
      }), t.current = false, true) : false;
    }
    function o(r) {
      return Xh(r) ? (t.current = true, true) : false;
    }
    return {
      isFocusVisibleRef: t,
      onFocus: o,
      onBlur: n,
      ref: e
    };
  }
  function ou(e) {
    const t = e.documentElement.clientWidth;
    return Math.abs(window.innerWidth - t);
  }
  function Re(e, t, n = void 0) {
    const o = {};
    return Object.keys(e).forEach((r) => {
      o[r] = e[r].reduce((a, i) => {
        if (i) {
          const s = t(i);
          s !== "" && a.push(s), n && n[i] && a.push(n[i]);
        }
        return a;
      }, []).join(" ");
    }), o;
  }
  function cr(e) {
    return typeof e == "string";
  }
  function ru(e, t, n) {
    return e === void 0 || cr(e) ? t : f({}, t, {
      ownerState: f({}, t.ownerState, n)
    });
  }
  function au(e, t = []) {
    if (e === void 0)
      return {};
    const n = {};
    return Object.keys(e).filter((o) => o.match(/^on[A-Z]/) && typeof e[o] == "function" && !t.includes(o)).forEach((o) => {
      n[o] = e[o];
    }), n;
  }
  function Ks(e) {
    if (e === void 0)
      return {};
    const t = {};
    return Object.keys(e).filter((n) => !(n.match(/^on[A-Z]/) && typeof e[n] == "function")).forEach((n) => {
      t[n] = e[n];
    }), t;
  }
  function iu(e) {
    const { getSlotProps: t, additionalProps: n, externalSlotProps: o, externalForwardedProps: r, className: a } = e;
    if (!t) {
      const v = ie(n == null ? void 0 : n.className, a, r == null ? void 0 : r.className, o == null ? void 0 : o.className), m = f({}, n == null ? void 0 : n.style, r == null ? void 0 : r.style, o == null ? void 0 : o.style), g = f({}, n, r, o);
      return v.length > 0 && (g.className = v), Object.keys(m).length > 0 && (g.style = m), {
        props: g,
        internalRef: void 0
      };
    }
    const i = au(f({}, r, o)), s = Ks(o), l = Ks(r), u = t(i), d = ie(u == null ? void 0 : u.className, n == null ? void 0 : n.className, a, r == null ? void 0 : r.className, o == null ? void 0 : o.className), p = f({}, u == null ? void 0 : u.style, n == null ? void 0 : n.style, r == null ? void 0 : r.style, o == null ? void 0 : o.style), h = f({}, u, n, l, s);
    return d.length > 0 && (h.className = d), Object.keys(p).length > 0 && (h.style = p), {
      props: h,
      internalRef: u.ref
    };
  }
  function su(e, t, n) {
    return typeof e == "function" ? e(t, n) : e;
  }
  const Yh = [
    "elementType",
    "externalSlotProps",
    "ownerState",
    "skipResolvingSlotProps"
  ];
  function Mn(e) {
    var t;
    const { elementType: n, externalSlotProps: o, ownerState: r, skipResolvingSlotProps: a = false } = e, i = ne(e, Yh), s = a ? {} : su(o, r), { props: l, internalRef: u } = iu(f({}, i, {
      externalSlotProps: s
    })), d = Ye(u, s == null ? void 0 : s.ref, (t = e.additionalProps) == null ? void 0 : t.ref);
    return ru(n, f({}, l, {
      ref: d
    }), r);
  }
  const Zh = await M("react");
  function Ro(e) {
    if (parseInt(Zh.version, 10) >= 19) {
      var t;
      return (e == null || (t = e.props) == null ? void 0 : t.ref) || null;
    }
    return (e == null ? void 0 : e.ref) || null;
  }
  const Jh = await M("react"), Qh = Jh.createContext(null), lu = Qh, em = await M("react");
  function cu() {
    return em.useContext(lu);
  }
  const tm = typeof Symbol == "function" && Symbol.for, nm = tm ? Symbol.for("mui.nested") : "__THEME_NESTED__", om = await M("react");
  function rm(e, t) {
    return typeof t == "function" ? t(e) : f({}, e, t);
  }
  function am(e) {
    const { children: t, theme: n } = e, o = cu(), r = om.useMemo(() => {
      const a = o === null ? n : rm(o, n);
      return a != null && (a[nm] = o !== null), a;
    }, [
      n,
      o
    ]);
    return c.jsx(lu.Provider, {
      value: r,
      children: t
    });
  }
  const im = [
    "value"
  ], uu = await M("react"), du = uu.createContext();
  function sm(e) {
    let { value: t } = e, n = ne(e, im);
    return c.jsx(du.Provider, f({
      value: t ?? true
    }, n));
  }
  const lm = () => {
    const e = uu.useContext(du);
    return e ?? false;
  }, pu = await M("react"), fu = pu.createContext(void 0);
  function cm({ value: e, children: t }) {
    return c.jsx(fu.Provider, {
      value: e,
      children: t
    });
  }
  function um(e) {
    const { theme: t, name: n, props: o } = e;
    if (!t || !t.components || !t.components[n])
      return o;
    const r = t.components[n];
    return r.defaultProps ? sr(r.defaultProps, o) : !r.styleOverrides && !r.variants ? sr(r, o) : o;
  }
  function dm({ props: e, name: t }) {
    const n = pu.useContext(fu);
    return um({
      props: e,
      name: t,
      theme: {
        components: n
      }
    });
  }
  await M("react");
  function pm(e) {
    const t = Ci(), n = zr() || "", { modularCssLayers: o } = e;
    let r = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
    return !o || t !== null ? r = "" : typeof o == "string" ? r = o.replace(/mui(?!\.)/g, r) : r = `@layer ${r};`, Ft(() => {
      const a = document.querySelector("head");
      if (!a)
        return;
      const i = a.firstChild;
      if (r) {
        var s;
        if (i && (s = i.hasAttribute) != null && s.call(i, "data-mui-layer-order") && i.getAttribute("data-mui-layer-order") === n)
          return;
        const u = document.createElement("style");
        u.setAttribute("data-mui-layer-order", n), u.textContent = r, a.prepend(u);
      } else {
        var l;
        (l = a.querySelector(`style[data-mui-layer-order="${n}"]`)) == null || l.remove();
      }
    }, [
      r,
      n
    ]), r ? c.jsx(Xc, {
      styles: r
    }) : null;
  }
  const fm = await M("react"), qs = {};
  function Gs(e, t, n, o = false) {
    return fm.useMemo(() => {
      const r = e && t[e] || t;
      if (typeof n == "function") {
        const a = n(r), i = e ? f({}, t, {
          [e]: a
        }) : a;
        return o ? () => i : i;
      }
      return e ? f({}, t, {
        [e]: n
      }) : f({}, t, n);
    }, [
      e,
      t,
      n,
      o
    ]);
  }
  function hm(e) {
    const { children: t, theme: n, themeId: o } = e, r = Ci(qs), a = cu() || qs, i = Gs(o, r, n), s = Gs(o, a, n, true), l = i.direction === "rtl", u = pm(i);
    return c.jsx(am, {
      theme: s,
      children: c.jsx(bi.Provider, {
        value: i,
        children: c.jsx(sm, {
          value: l,
          children: c.jsxs(cm, {
            value: i == null ? void 0 : i.components,
            children: [
              u,
              t
            ]
          })
        })
      })
    });
  }
  function mm(e, t) {
    return f({
      toolbar: {
        minHeight: 56,
        [e.up("xs")]: {
          "@media (orientation: landscape)": {
            minHeight: 48
          }
        },
        [e.up("sm")]: {
          minHeight: 64
        }
      }
    }, t);
  }
  var We = {}, hu = {
    exports: {}
  };
  (function(e) {
    function t(n) {
      return n && n.__esModule ? n : {
        default: n
      };
    }
    e.exports = t, e.exports.__esModule = true, e.exports.default = e.exports;
  })(hu);
  var De = hu.exports;
  const gm = Pt(Xp), vm = Pt(kh);
  var mu = De;
  Object.defineProperty(We, "__esModule", {
    value: true
  });
  var Xe = We.alpha = yu;
  We.blend = Tm;
  We.colorChannel = void 0;
  var Ja = We.darken = Mi;
  We.decomposeColor = xt;
  We.emphasize = xu;
  var bm = We.getContrastRatio = _m;
  We.getLuminance = ur;
  We.hexToRgb = gu;
  We.hslToRgb = bu;
  var Qa = We.lighten = Li;
  We.private_safeAlpha = Cm;
  We.private_safeColorChannel = void 0;
  We.private_safeDarken = $m;
  We.private_safeEmphasize = km;
  We.private_safeLighten = wm;
  We.recomposeColor = Dn;
  We.rgbToHex = Rm;
  var Xs = mu(gm), ym = mu(vm);
  function Ii(e, t = 0, n = 1) {
    return (0, ym.default)(e, t, n);
  }
  function gu(e) {
    e = e.slice(1);
    const t = new RegExp(`.{1,${e.length >= 6 ? 2 : 1}}`, "g");
    let n = e.match(t);
    return n && n[0].length === 1 && (n = n.map((o) => o + o)), n ? `rgb${n.length === 4 ? "a" : ""}(${n.map((o, r) => r < 3 ? parseInt(o, 16) : Math.round(parseInt(o, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
  }
  function xm(e) {
    const t = e.toString(16);
    return t.length === 1 ? `0${t}` : t;
  }
  function xt(e) {
    if (e.type)
      return e;
    if (e.charAt(0) === "#")
      return xt(gu(e));
    const t = e.indexOf("("), n = e.substring(0, t);
    if ([
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "color"
    ].indexOf(n) === -1)
      throw new Error((0, Xs.default)(9, e));
    let o = e.substring(t + 1, e.length - 1), r;
    if (n === "color") {
      if (o = o.split(" "), r = o.shift(), o.length === 4 && o[3].charAt(0) === "/" && (o[3] = o[3].slice(1)), [
        "srgb",
        "display-p3",
        "a98-rgb",
        "prophoto-rgb",
        "rec-2020"
      ].indexOf(r) === -1)
        throw new Error((0, Xs.default)(10, r));
    } else
      o = o.split(",");
    return o = o.map((a) => parseFloat(a)), {
      type: n,
      values: o,
      colorSpace: r
    };
  }
  const vu = (e) => {
    const t = xt(e);
    return t.values.slice(0, 3).map((n, o) => t.type.indexOf("hsl") !== -1 && o !== 0 ? `${n}%` : n).join(" ");
  };
  We.colorChannel = vu;
  const Sm = (e, t) => {
    try {
      return vu(e);
    } catch {
      return e;
    }
  };
  We.private_safeColorChannel = Sm;
  function Dn(e) {
    const { type: t, colorSpace: n } = e;
    let { values: o } = e;
    return t.indexOf("rgb") !== -1 ? o = o.map((r, a) => a < 3 ? parseInt(r, 10) : r) : t.indexOf("hsl") !== -1 && (o[1] = `${o[1]}%`, o[2] = `${o[2]}%`), t.indexOf("color") !== -1 ? o = `${n} ${o.join(" ")}` : o = `${o.join(", ")}`, `${t}(${o})`;
  }
  function Rm(e) {
    if (e.indexOf("#") === 0)
      return e;
    const { values: t } = xt(e);
    return `#${t.map((n, o) => xm(o === 3 ? Math.round(255 * n) : n)).join("")}`;
  }
  function bu(e) {
    e = xt(e);
    const { values: t } = e, n = t[0], o = t[1] / 100, r = t[2] / 100, a = o * Math.min(r, 1 - r), i = (u, d = (u + n / 30) % 12) => r - a * Math.max(Math.min(d - 3, 9 - d, 1), -1);
    let s = "rgb";
    const l = [
      Math.round(i(0) * 255),
      Math.round(i(8) * 255),
      Math.round(i(4) * 255)
    ];
    return e.type === "hsla" && (s += "a", l.push(t[3])), Dn({
      type: s,
      values: l
    });
  }
  function ur(e) {
    e = xt(e);
    let t = e.type === "hsl" || e.type === "hsla" ? xt(bu(e)).values : e.values;
    return t = t.map((n) => (e.type !== "color" && (n /= 255), n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)), Number((0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]).toFixed(3));
  }
  function _m(e, t) {
    const n = ur(e), o = ur(t);
    return (Math.max(n, o) + 0.05) / (Math.min(n, o) + 0.05);
  }
  function yu(e, t) {
    return e = xt(e), t = Ii(t), (e.type === "rgb" || e.type === "hsl") && (e.type += "a"), e.type === "color" ? e.values[3] = `/${t}` : e.values[3] = t, Dn(e);
  }
  function Cm(e, t, n) {
    try {
      return yu(e, t);
    } catch {
      return e;
    }
  }
  function Mi(e, t) {
    if (e = xt(e), t = Ii(t), e.type.indexOf("hsl") !== -1)
      e.values[2] *= 1 - t;
    else if (e.type.indexOf("rgb") !== -1 || e.type.indexOf("color") !== -1)
      for (let n = 0; n < 3; n += 1)
        e.values[n] *= 1 - t;
    return Dn(e);
  }
  function $m(e, t, n) {
    try {
      return Mi(e, t);
    } catch {
      return e;
    }
  }
  function Li(e, t) {
    if (e = xt(e), t = Ii(t), e.type.indexOf("hsl") !== -1)
      e.values[2] += (100 - e.values[2]) * t;
    else if (e.type.indexOf("rgb") !== -1)
      for (let n = 0; n < 3; n += 1)
        e.values[n] += (255 - e.values[n]) * t;
    else if (e.type.indexOf("color") !== -1)
      for (let n = 0; n < 3; n += 1)
        e.values[n] += (1 - e.values[n]) * t;
    return Dn(e);
  }
  function wm(e, t, n) {
    try {
      return Li(e, t);
    } catch {
      return e;
    }
  }
  function xu(e, t = 0.15) {
    return ur(e) > 0.5 ? Mi(e, t) : Li(e, t);
  }
  function km(e, t, n) {
    try {
      return xu(e, t);
    } catch {
      return e;
    }
  }
  function Tm(e, t, n, o = 1) {
    const r = (l, u) => Math.round((l ** (1 / o) * (1 - n) + u ** (1 / o) * n) ** o), a = xt(e), i = xt(t), s = [
      r(a.values[0], i.values[0]),
      r(a.values[1], i.values[1]),
      r(a.values[2], i.values[2])
    ];
    return Dn({
      type: "rgb",
      values: s
    });
  }
  const Em = [
    "mode",
    "contrastThreshold",
    "tonalOffset"
  ], Ys = {
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    divider: "rgba(0, 0, 0, 0.12)",
    background: {
      paper: vo.white,
      default: vo.white
    },
    action: {
      active: "rgba(0, 0, 0, 0.54)",
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      disabled: "rgba(0, 0, 0, 0.26)",
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  }, Sa = {
    text: {
      primary: vo.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: vo.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
  function Zs(e, t, n, o) {
    const r = o.light || o, a = o.dark || o * 1.5;
    e[t] || (e.hasOwnProperty(n) ? e[t] = e[n] : t === "light" ? e.light = Qa(e.main, r) : t === "dark" && (e.dark = Ja(e.main, a)));
  }
  function Am(e = "light") {
    return e === "dark" ? {
      main: Rn[200],
      light: Rn[50],
      dark: Rn[400]
    } : {
      main: Rn[700],
      light: Rn[400],
      dark: Rn[800]
    };
  }
  function Pm(e = "light") {
    return e === "dark" ? {
      main: Sn[200],
      light: Sn[50],
      dark: Sn[400]
    } : {
      main: Sn[500],
      light: Sn[300],
      dark: Sn[700]
    };
  }
  function Im(e = "light") {
    return e === "dark" ? {
      main: xn[500],
      light: xn[300],
      dark: xn[700]
    } : {
      main: xn[700],
      light: xn[400],
      dark: xn[800]
    };
  }
  function Mm(e = "light") {
    return e === "dark" ? {
      main: _n[400],
      light: _n[300],
      dark: _n[700]
    } : {
      main: _n[700],
      light: _n[500],
      dark: _n[900]
    };
  }
  function Lm(e = "light") {
    return e === "dark" ? {
      main: Cn[400],
      light: Cn[300],
      dark: Cn[700]
    } : {
      main: Cn[800],
      light: Cn[500],
      dark: Cn[900]
    };
  }
  function Nm(e = "light") {
    return e === "dark" ? {
      main: Xn[400],
      light: Xn[300],
      dark: Xn[700]
    } : {
      main: "#ed6c02",
      light: Xn[500],
      dark: Xn[900]
    };
  }
  function jm(e) {
    const { mode: t = "light", contrastThreshold: n = 3, tonalOffset: o = 0.2 } = e, r = ne(e, Em), a = e.primary || Am(t), i = e.secondary || Pm(t), s = e.error || Im(t), l = e.info || Mm(t), u = e.success || Lm(t), d = e.warning || Nm(t);
    function p(g) {
      return bm(g, Sa.text.primary) >= n ? Sa.text.primary : Ys.text.primary;
    }
    const h = ({ color: g, name: _, mainShade: y = 500, lightShade: S = 300, darkShade: b = 700 }) => {
      if (g = f({}, g), !g.main && g[y] && (g.main = g[y]), !g.hasOwnProperty("main"))
        throw new Error(Bt(11, _ ? ` (${_})` : "", y));
      if (typeof g.main != "string")
        throw new Error(Bt(12, _ ? ` (${_})` : "", JSON.stringify(g.main)));
      return Zs(g, "light", S, o), Zs(g, "dark", b, o), g.contrastText || (g.contrastText = p(g.main)), g;
    }, v = {
      dark: Sa,
      light: Ys
    };
    return ft(f({
      common: f({}, vo),
      mode: t,
      primary: h({
        color: a,
        name: "primary"
      }),
      secondary: h({
        color: i,
        name: "secondary",
        mainShade: "A400",
        lightShade: "A200",
        darkShade: "A700"
      }),
      error: h({
        color: s,
        name: "error"
      }),
      warning: h({
        color: d,
        name: "warning"
      }),
      info: h({
        color: l,
        name: "info"
      }),
      success: h({
        color: u,
        name: "success"
      }),
      grey: Gp,
      contrastThreshold: n,
      getContrastText: p,
      augmentColor: h,
      tonalOffset: o
    }, v[t]), r);
  }
  const Om = [
    "fontFamily",
    "fontSize",
    "fontWeightLight",
    "fontWeightRegular",
    "fontWeightMedium",
    "fontWeightBold",
    "htmlFontSize",
    "allVariants",
    "pxToRem"
  ];
  function Bm(e) {
    return Math.round(e * 1e5) / 1e5;
  }
  const Js = {
    textTransform: "uppercase"
  }, Qs = '"Roboto", "Helvetica", "Arial", sans-serif';
  function zm(e, t) {
    const n = typeof t == "function" ? t(e) : t, { fontFamily: o = Qs, fontSize: r = 14, fontWeightLight: a = 300, fontWeightRegular: i = 400, fontWeightMedium: s = 500, fontWeightBold: l = 700, htmlFontSize: u = 16, allVariants: d, pxToRem: p } = n, h = ne(n, Om), v = r / 14, m = p || ((y) => `${y / u * v}rem`), g = (y, S, b, x, k) => f({
      fontFamily: o,
      fontWeight: y,
      fontSize: m(S),
      lineHeight: b
    }, o === Qs ? {
      letterSpacing: `${Bm(x / S)}em`
    } : {}, k, d), _ = {
      h1: g(a, 96, 1.167, -1.5),
      h2: g(a, 60, 1.2, -0.5),
      h3: g(i, 48, 1.167, 0),
      h4: g(i, 34, 1.235, 0.25),
      h5: g(i, 24, 1.334, 0),
      h6: g(s, 20, 1.6, 0.15),
      subtitle1: g(i, 16, 1.75, 0.15),
      subtitle2: g(s, 14, 1.57, 0.1),
      body1: g(i, 16, 1.5, 0.15),
      body2: g(i, 14, 1.43, 0.15),
      button: g(s, 14, 1.75, 0.4, Js),
      caption: g(i, 12, 1.66, 0.4),
      overline: g(i, 12, 2.66, 1, Js),
      inherit: {
        fontFamily: "inherit",
        fontWeight: "inherit",
        fontSize: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    };
    return ft(f({
      htmlFontSize: u,
      pxToRem: m,
      fontFamily: o,
      fontSize: r,
      fontWeightLight: a,
      fontWeightRegular: i,
      fontWeightMedium: s,
      fontWeightBold: l
    }, _), h, {
      clone: false
    });
  }
  const Fm = 0.2, Dm = 0.14, Vm = 0.12;
  function je(...e) {
    return [
      `${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px rgba(0,0,0,${Fm})`,
      `${e[4]}px ${e[5]}px ${e[6]}px ${e[7]}px rgba(0,0,0,${Dm})`,
      `${e[8]}px ${e[9]}px ${e[10]}px ${e[11]}px rgba(0,0,0,${Vm})`
    ].join(",");
  }
  const Um = [
    "none",
    je(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0),
    je(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0),
    je(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0),
    je(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0),
    je(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0),
    je(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0),
    je(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1),
    je(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2),
    je(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2),
    je(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3),
    je(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3),
    je(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4),
    je(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4),
    je(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4),
    je(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5),
    je(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5),
    je(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5),
    je(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6),
    je(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6),
    je(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7),
    je(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7),
    je(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7),
    je(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8),
    je(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)
  ], Wm = Um, Hm = [
    "duration",
    "easing",
    "delay"
  ], Km = {
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
  }, Su = {
    shortest: 150,
    shorter: 200,
    short: 250,
    standard: 300,
    complex: 375,
    enteringScreen: 225,
    leavingScreen: 195
  };
  function el(e) {
    return `${Math.round(e)}ms`;
  }
  function qm(e) {
    if (!e)
      return 0;
    const t = e / 36;
    return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
  }
  function Gm(e) {
    const t = f({}, Km, e.easing), n = f({}, Su, e.duration);
    return f({
      getAutoHeightDuration: qm,
      create: (r = [
        "all"
      ], a = {}) => {
        const { duration: i = n.standard, easing: s = t.easeInOut, delay: l = 0 } = a;
        return ne(a, Hm), (Array.isArray(r) ? r : [
          r
        ]).map((u) => `${u} ${typeof i == "string" ? i : el(i)} ${s} ${typeof l == "string" ? l : el(l)}`).join(",");
      }
    }, e, {
      easing: t,
      duration: n
    });
  }
  const Xm = {
    mobileStepper: 1e3,
    fab: 1050,
    speedDial: 1050,
    appBar: 1100,
    drawer: 1200,
    modal: 1300,
    snackbar: 1400,
    tooltip: 1500
  }, Ym = Xm, Zm = [
    "breakpoints",
    "mixins",
    "spacing",
    "palette",
    "transitions",
    "typography",
    "shape"
  ];
  function Ni(e = {}, ...t) {
    const { mixins: n = {}, palette: o = {}, transitions: r = {}, typography: a = {} } = e, i = ne(e, Zm);
    if (e.vars && e.generateCssVars === void 0)
      throw new Error(Bt(18));
    const s = jm(o), l = _i(e);
    let u = ft(l, {
      mixins: mm(l.breakpoints, n),
      palette: s,
      shadows: Wm.slice(),
      typography: zm(s, a),
      transitions: Gm(r),
      zIndex: f({}, Ym)
    });
    return u = ft(u, i), u = t.reduce((d, p) => ft(d, p), u), u.unstable_sxConfig = f({}, So, i == null ? void 0 : i.unstable_sxConfig), u.unstable_sx = function(p) {
      return Tr({
        sx: p,
        theme: this
      });
    }, u;
  }
  function Jm(e) {
    return String(e).match(/[\d.\-+]*\s*(.*)/)[1] || "";
  }
  function Qm(e) {
    return parseFloat(e);
  }
  const eg = Ni(), ji = eg;
  await M("react");
  function Oi() {
    const e = $i(ji);
    return e[In] || e;
  }
  var _o = {};
  const tg = Pt(Mp);
  var Ra = {
    exports: {}
  }, tl;
  function ng() {
    return tl || (tl = 1, function(e) {
      function t(n, o) {
        if (n == null)
          return {};
        var r = {};
        for (var a in n)
          if ({}.hasOwnProperty.call(n, a)) {
            if (o.indexOf(a) !== -1)
              continue;
            r[a] = n[a];
          }
        return r;
      }
      e.exports = t, e.exports.__esModule = true, e.exports.default = e.exports;
    }(Ra)), Ra.exports;
  }
  const og = Pt(ff), rg = Pt(hf), ag = Pt(xf), ig = Pt($h), sg = Pt(lh), lg = Pt(hh);
  var Vn = De;
  Object.defineProperty(_o, "__esModule", {
    value: true
  });
  var cg = _o.default = Rg;
  _o.shouldForwardProp = er;
  _o.systemDefaultTheme = void 0;
  var gt = Vn(tg), ei = Vn(ng()), dr = gg(og), ug = rg;
  Vn(ag);
  Vn(ig);
  var dg = Vn(sg), pg = Vn(lg);
  const fg = [
    "ownerState"
  ], hg = [
    "variants"
  ], mg = [
    "name",
    "slot",
    "skipVariantsResolver",
    "skipSx",
    "overridesResolver"
  ];
  function Ru(e) {
    if (typeof WeakMap != "function")
      return null;
    var t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
    return (Ru = function(o) {
      return o ? n : t;
    })(e);
  }
  function gg(e, t) {
    if (!t && e && e.__esModule)
      return e;
    if (e === null || typeof e != "object" && typeof e != "function")
      return {
        default: e
      };
    var n = Ru(t);
    if (n && n.has(e))
      return n.get(e);
    var o = {
      __proto__: null
    }, r = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var a in e)
      if (a !== "default" && Object.prototype.hasOwnProperty.call(e, a)) {
        var i = r ? Object.getOwnPropertyDescriptor(e, a) : null;
        i && (i.get || i.set) ? Object.defineProperty(o, a, i) : o[a] = e[a];
      }
    return o.default = e, n && n.set(e, o), o;
  }
  function vg(e) {
    return Object.keys(e).length === 0;
  }
  function bg(e) {
    return typeof e == "string" && e.charCodeAt(0) > 96;
  }
  function er(e) {
    return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
  }
  function nl(e, t) {
    return t && e && typeof e == "object" && e.styles && !e.styles.startsWith("@layer") && (e.styles = `@layer ${t}{${String(e.styles)}}`), e;
  }
  const yg = _o.systemDefaultTheme = (0, dg.default)(), xg = (e) => e && e.charAt(0).toLowerCase() + e.slice(1);
  function Lo({ defaultTheme: e, theme: t, themeId: n }) {
    return vg(t) ? e : t[n] || t;
  }
  function Sg(e) {
    return e ? (t, n) => n[e] : null;
  }
  function tr(e, t, n) {
    let { ownerState: o } = t, r = (0, ei.default)(t, fg);
    const a = typeof e == "function" ? e((0, gt.default)({
      ownerState: o
    }, r)) : e;
    if (Array.isArray(a))
      return a.flatMap((i) => tr(i, (0, gt.default)({
        ownerState: o
      }, r), n));
    if (a && typeof a == "object" && Array.isArray(a.variants)) {
      const { variants: i = [] } = a;
      let l = (0, ei.default)(a, hg);
      return i.forEach((u) => {
        let d = true;
        if (typeof u.props == "function" ? d = u.props((0, gt.default)({
          ownerState: o
        }, r, o)) : Object.keys(u.props).forEach((p) => {
          (o == null ? void 0 : o[p]) !== u.props[p] && r[p] !== u.props[p] && (d = false);
        }), d) {
          Array.isArray(l) || (l = [
            l
          ]);
          const p = typeof u.style == "function" ? u.style((0, gt.default)({
            ownerState: o
          }, r, o)) : u.style;
          l.push(n ? nl((0, dr.internal_serializeStyles)(p), n) : p);
        }
      }), l;
    }
    return n ? nl((0, dr.internal_serializeStyles)(a), n) : a;
  }
  function Rg(e = {}) {
    const { themeId: t, defaultTheme: n = yg, rootShouldForwardProp: o = er, slotShouldForwardProp: r = er } = e, a = (i) => (0, pg.default)((0, gt.default)({}, i, {
      theme: Lo((0, gt.default)({}, i, {
        defaultTheme: n,
        themeId: t
      }))
    }));
    return a.__mui_systemSx = true, (i, s = {}) => {
      (0, dr.internal_processStyles)(i, (w) => w.filter((E) => !(E != null && E.__mui_systemSx)));
      const { name: l, slot: u, skipVariantsResolver: d, skipSx: p, overridesResolver: h = Sg(xg(u)) } = s, v = (0, ei.default)(s, mg), m = l && l.startsWith("Mui") || u ? "components" : "custom", g = d !== void 0 ? d : u && u !== "Root" && u !== "root" || false, _ = p || false;
      let y, S = er;
      u === "Root" || u === "root" ? S = o : u ? S = r : bg(i) && (S = void 0);
      const b = (0, dr.default)(i, (0, gt.default)({
        shouldForwardProp: S,
        label: y
      }, v)), x = (w) => typeof w == "function" && w.__emotion_real !== w || (0, ug.isPlainObject)(w) ? (E) => {
        const T = Lo({
          theme: E.theme,
          defaultTheme: n,
          themeId: t
        });
        return tr(w, (0, gt.default)({}, E, {
          theme: T
        }), T.modularCssLayers ? m : void 0);
      } : w, k = (w, ...E) => {
        let T = x(w);
        const N = E ? E.map(x) : [];
        l && h && N.push((D) => {
          const B = Lo((0, gt.default)({}, D, {
            defaultTheme: n,
            themeId: t
          }));
          if (!B.components || !B.components[l] || !B.components[l].styleOverrides)
            return null;
          const j = B.components[l].styleOverrides, F = {};
          return Object.entries(j).forEach(([K, H]) => {
            F[K] = tr(H, (0, gt.default)({}, D, {
              theme: B
            }), B.modularCssLayers ? "theme" : void 0);
          }), h(D, F);
        }), l && !g && N.push((D) => {
          var B;
          const j = Lo((0, gt.default)({}, D, {
            defaultTheme: n,
            themeId: t
          })), F = j == null || (B = j.components) == null || (B = B[l]) == null ? void 0 : B.variants;
          return tr({
            variants: F
          }, (0, gt.default)({}, D, {
            theme: j
          }), j.modularCssLayers ? "theme" : void 0);
        }), _ || N.push(a);
        const A = N.length - E.length;
        if (Array.isArray(w) && A > 0) {
          const D = new Array(A).fill("");
          T = [
            ...w,
            ...D
          ], T.raw = [
            ...w.raw,
            ...D
          ];
        }
        const z = b(T, ...N);
        return i.muiName && (z.muiName = i.muiName), z;
      };
      return b.withConfig && (k.withConfig = b.withConfig), k;
    };
  }
  function _u(e) {
    return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
  }
  const _g = (e) => _u(e) && e !== "classes", Tt = _g, Cg = cg({
    themeId: In,
    defaultTheme: ji,
    rootShouldForwardProp: Tt
  }), Y = Cg, $g = [
    "theme"
  ];
  await M("react");
  function wg(e) {
    let { theme: t } = e, n = ne(e, $g);
    const o = t[In];
    let r = o || t;
    return typeof t != "function" && (o && !o.vars ? r = f({}, o, {
      vars: null
    }) : t && !t.vars && (r = f({}, t, {
      vars: null
    }))), c.jsx(hm, f({}, n, {
      themeId: o ? In : void 0,
      theme: r
    }));
  }
  const kg = (e) => {
    let t;
    return e < 1 ? t = 5.11916 * e ** 2 : t = 4.5 * Math.log(e + 1) + 2, (t / 100).toFixed(2);
  }, ol = kg;
  await M("react");
  function _e(e) {
    return dm(e);
  }
  function Tg(e) {
    return xe("MuiSvgIcon", e);
  }
  ye("MuiSvgIcon", [
    "root",
    "colorPrimary",
    "colorSecondary",
    "colorAction",
    "colorError",
    "colorDisabled",
    "fontSizeInherit",
    "fontSizeSmall",
    "fontSizeMedium",
    "fontSizeLarge"
  ]);
  const Eg = [
    "children",
    "className",
    "color",
    "component",
    "fontSize",
    "htmlColor",
    "inheritViewBox",
    "titleAccess",
    "viewBox"
  ], rl = await M("react"), Ag = (e) => {
    const { color: t, fontSize: n, classes: o } = e, r = {
      root: [
        "root",
        t !== "inherit" && `color${U(t)}`,
        `fontSize${U(n)}`
      ]
    };
    return Re(r, Tg, o);
  }, Pg = Y("svg", {
    name: "MuiSvgIcon",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        n.color !== "inherit" && t[`color${U(n.color)}`],
        t[`fontSize${U(n.fontSize)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var n, o, r, a, i, s, l, u, d, p, h, v, m;
    return {
      userSelect: "none",
      width: "1em",
      height: "1em",
      display: "inline-block",
      fill: t.hasSvgAsChild ? void 0 : "currentColor",
      flexShrink: 0,
      transition: (n = e.transitions) == null || (o = n.create) == null ? void 0 : o.call(n, "fill", {
        duration: (r = e.transitions) == null || (r = r.duration) == null ? void 0 : r.shorter
      }),
      fontSize: {
        inherit: "inherit",
        small: ((a = e.typography) == null || (i = a.pxToRem) == null ? void 0 : i.call(a, 20)) || "1.25rem",
        medium: ((s = e.typography) == null || (l = s.pxToRem) == null ? void 0 : l.call(s, 24)) || "1.5rem",
        large: ((u = e.typography) == null || (d = u.pxToRem) == null ? void 0 : d.call(u, 35)) || "2.1875rem"
      }[t.fontSize],
      color: (p = (h = (e.vars || e).palette) == null || (h = h[t.color]) == null ? void 0 : h.main) != null ? p : {
        action: (v = (e.vars || e).palette) == null || (v = v.action) == null ? void 0 : v.active,
        disabled: (m = (e.vars || e).palette) == null || (m = m.action) == null ? void 0 : m.disabled,
        inherit: void 0
      }[t.color]
    };
  }), Cu = rl.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiSvgIcon"
    }), { children: r, className: a, color: i = "inherit", component: s = "svg", fontSize: l = "medium", htmlColor: u, inheritViewBox: d = false, titleAccess: p, viewBox: h = "0 0 24 24" } = o, v = ne(o, Eg), m = rl.isValidElement(r) && r.type === "svg", g = f({}, o, {
      color: i,
      component: s,
      fontSize: l,
      instanceFontSize: t.fontSize,
      inheritViewBox: d,
      viewBox: h,
      hasSvgAsChild: m
    }), _ = {};
    d || (_.viewBox = h);
    const y = Ag(g);
    return c.jsxs(Pg, f({
      as: s,
      className: ie(y.root, a),
      focusable: "false",
      color: u,
      "aria-hidden": p ? void 0 : true,
      role: p ? "img" : void 0,
      ref: n
    }, _, v, m && r.props, {
      ownerState: g,
      children: [
        m ? r.props.children : r,
        p ? c.jsx("title", {
          children: p
        }) : null
      ]
    }));
  });
  Cu.muiName = "SvgIcon";
  const ti = Cu, al = await M("react");
  function It(e, t) {
    function n(o, r) {
      return c.jsx(ti, f({
        "data-testid": `${t}Icon`,
        ref: r
      }, o, {
        children: e
      }));
    }
    return n.muiName = ti.muiName, al.memo(al.forwardRef(n));
  }
  const Ig = {
    configure: (e) => {
      ki.configure(e);
    }
  }, Mg = Object.freeze(Object.defineProperty({
    __proto__: null,
    capitalize: U,
    createChainedFunction: Ga,
    createSvgIcon: It,
    debounce: Ai,
    deprecatedPropType: Ih,
    isMuiElement: Qo,
    ownerDocument: at,
    ownerWindow: Qt,
    requirePropFactory: Lh,
    setRef: lr,
    unstable_ClassNameGenerator: Ig,
    unstable_useEnhancedEffect: Ft,
    unstable_useId: zr,
    unsupportedProp: jh,
    useControlled: Ya,
    useEventCallback: Yt,
    useForkRef: Ye,
    useIsFocusVisible: nu
  }, Symbol.toStringTag, {
    value: "Module"
  })), il = {
    disabled: false
  }, Lg = await M("react"), pr = Lg.createContext(null);
  var Ng = function(t) {
    return t.scrollTop;
  };
  const No = await M("react"), jo = await M("react-dom");
  var so = "unmounted", cn = "exited", un = "entering", Tn = "entered", ni = "exiting", Dt = function(e) {
    jc(t, e);
    function t(o, r) {
      var a;
      a = e.call(this, o, r) || this;
      var i = r, s = i && !i.isMounting ? o.enter : o.appear, l;
      return a.appearStatus = null, o.in ? s ? (l = cn, a.appearStatus = un) : l = Tn : o.unmountOnExit || o.mountOnEnter ? l = so : l = cn, a.state = {
        status: l
      }, a.nextCallback = null, a;
    }
    t.getDerivedStateFromProps = function(r, a) {
      var i = r.in;
      return i && a.status === so ? {
        status: cn
      } : null;
    };
    var n = t.prototype;
    return n.componentDidMount = function() {
      this.updateStatus(true, this.appearStatus);
    }, n.componentDidUpdate = function(r) {
      var a = null;
      if (r !== this.props) {
        var i = this.state.status;
        this.props.in ? i !== un && i !== Tn && (a = un) : (i === un || i === Tn) && (a = ni);
      }
      this.updateStatus(false, a);
    }, n.componentWillUnmount = function() {
      this.cancelNextCallback();
    }, n.getTimeouts = function() {
      var r = this.props.timeout, a, i, s;
      return a = i = s = r, r != null && typeof r != "number" && (a = r.exit, i = r.enter, s = r.appear !== void 0 ? r.appear : i), {
        exit: a,
        enter: i,
        appear: s
      };
    }, n.updateStatus = function(r, a) {
      if (r === void 0 && (r = false), a !== null)
        if (this.cancelNextCallback(), a === un) {
          if (this.props.unmountOnExit || this.props.mountOnEnter) {
            var i = this.props.nodeRef ? this.props.nodeRef.current : jo.findDOMNode(this);
            i && Ng(i);
          }
          this.performEnter(r);
        } else
          this.performExit();
      else
        this.props.unmountOnExit && this.state.status === cn && this.setState({
          status: so
        });
    }, n.performEnter = function(r) {
      var a = this, i = this.props.enter, s = this.context ? this.context.isMounting : r, l = this.props.nodeRef ? [
        s
      ] : [
        jo.findDOMNode(this),
        s
      ], u = l[0], d = l[1], p = this.getTimeouts(), h = s ? p.appear : p.enter;
      if (!r && !i || il.disabled) {
        this.safeSetState({
          status: Tn
        }, function() {
          a.props.onEntered(u);
        });
        return;
      }
      this.props.onEnter(u, d), this.safeSetState({
        status: un
      }, function() {
        a.props.onEntering(u, d), a.onTransitionEnd(h, function() {
          a.safeSetState({
            status: Tn
          }, function() {
            a.props.onEntered(u, d);
          });
        });
      });
    }, n.performExit = function() {
      var r = this, a = this.props.exit, i = this.getTimeouts(), s = this.props.nodeRef ? void 0 : jo.findDOMNode(this);
      if (!a || il.disabled) {
        this.safeSetState({
          status: cn
        }, function() {
          r.props.onExited(s);
        });
        return;
      }
      this.props.onExit(s), this.safeSetState({
        status: ni
      }, function() {
        r.props.onExiting(s), r.onTransitionEnd(i.exit, function() {
          r.safeSetState({
            status: cn
          }, function() {
            r.props.onExited(s);
          });
        });
      });
    }, n.cancelNextCallback = function() {
      this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
    }, n.safeSetState = function(r, a) {
      a = this.setNextCallback(a), this.setState(r, a);
    }, n.setNextCallback = function(r) {
      var a = this, i = true;
      return this.nextCallback = function(s) {
        i && (i = false, a.nextCallback = null, r(s));
      }, this.nextCallback.cancel = function() {
        i = false;
      }, this.nextCallback;
    }, n.onTransitionEnd = function(r, a) {
      this.setNextCallback(a);
      var i = this.props.nodeRef ? this.props.nodeRef.current : jo.findDOMNode(this), s = r == null && !this.props.addEndListener;
      if (!i || s) {
        setTimeout(this.nextCallback, 0);
        return;
      }
      if (this.props.addEndListener) {
        var l = this.props.nodeRef ? [
          this.nextCallback
        ] : [
          i,
          this.nextCallback
        ], u = l[0], d = l[1];
        this.props.addEndListener(u, d);
      }
      r != null && setTimeout(this.nextCallback, r);
    }, n.render = function() {
      var r = this.state.status;
      if (r === so)
        return null;
      var a = this.props, i = a.children;
      a.in, a.mountOnEnter, a.unmountOnExit, a.appear, a.enter, a.exit, a.timeout, a.addEndListener, a.onEnter, a.onEntering, a.onEntered, a.onExit, a.onExiting, a.onExited, a.nodeRef;
      var s = ne(a, [
        "children",
        "in",
        "mountOnEnter",
        "unmountOnExit",
        "appear",
        "enter",
        "exit",
        "timeout",
        "addEndListener",
        "onEnter",
        "onEntering",
        "onEntered",
        "onExit",
        "onExiting",
        "onExited",
        "nodeRef"
      ]);
      return No.createElement(pr.Provider, {
        value: null
      }, typeof i == "function" ? i(r, s) : No.cloneElement(No.Children.only(i), s));
    }, t;
  }(No.Component);
  Dt.contextType = pr;
  Dt.propTypes = {};
  function $n() {
  }
  Dt.defaultProps = {
    in: false,
    mountOnEnter: false,
    unmountOnExit: false,
    appear: false,
    enter: true,
    exit: true,
    onEnter: $n,
    onEntering: $n,
    onEntered: $n,
    onExit: $n,
    onExiting: $n,
    onExited: $n
  };
  Dt.UNMOUNTED = so;
  Dt.EXITED = cn;
  Dt.ENTERING = un;
  Dt.ENTERED = Tn;
  Dt.EXITING = ni;
  const Bi = Dt;
  function jg(e) {
    if (e === void 0)
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  const { Children: Og, cloneElement: nr, isValidElement: or } = await M("react");
  function zi(e, t) {
    var n = function(a) {
      return t && or(a) ? t(a) : a;
    }, o = /* @__PURE__ */ Object.create(null);
    return e && Og.map(e, function(r) {
      return r;
    }).forEach(function(r) {
      o[r.key] = n(r);
    }), o;
  }
  function Bg(e, t) {
    e = e || {}, t = t || {};
    function n(d) {
      return d in t ? t[d] : e[d];
    }
    var o = /* @__PURE__ */ Object.create(null), r = [];
    for (var a in e)
      a in t ? r.length && (o[a] = r, r = []) : r.push(a);
    var i, s = {};
    for (var l in t) {
      if (o[l])
        for (i = 0; i < o[l].length; i++) {
          var u = o[l][i];
          s[o[l][i]] = n(u);
        }
      s[l] = n(l);
    }
    for (i = 0; i < r.length; i++)
      s[r[i]] = n(r[i]);
    return s;
  }
  function pn(e, t, n) {
    return n[t] != null ? n[t] : e.props[t];
  }
  function zg(e, t) {
    return zi(e.children, function(n) {
      return nr(n, {
        onExited: t.bind(null, n),
        in: true,
        appear: pn(n, "appear", e),
        enter: pn(n, "enter", e),
        exit: pn(n, "exit", e)
      });
    });
  }
  function Fg(e, t, n) {
    var o = zi(e.children), r = Bg(t, o);
    return Object.keys(r).forEach(function(a) {
      var i = r[a];
      if (or(i)) {
        var s = a in t, l = a in o, u = t[a], d = or(u) && !u.props.in;
        l && (!s || d) ? r[a] = nr(i, {
          onExited: n.bind(null, i),
          in: true,
          exit: pn(i, "exit", e),
          enter: pn(i, "enter", e)
        }) : !l && s && !d ? r[a] = nr(i, {
          in: false
        }) : l && s && or(u) && (r[a] = nr(i, {
          onExited: n.bind(null, i),
          in: u.props.in,
          exit: pn(i, "exit", e),
          enter: pn(i, "enter", e)
        }));
      }
    }), r;
  }
  const Oo = await M("react");
  var Dg = Object.values || function(e) {
    return Object.keys(e).map(function(t) {
      return e[t];
    });
  }, Vg = {
    component: "div",
    childFactory: function(t) {
      return t;
    }
  }, Fi = function(e) {
    jc(t, e);
    function t(o, r) {
      var a;
      a = e.call(this, o, r) || this;
      var i = a.handleExited.bind(jg(a));
      return a.state = {
        contextValue: {
          isMounting: true
        },
        handleExited: i,
        firstRender: true
      }, a;
    }
    var n = t.prototype;
    return n.componentDidMount = function() {
      this.mounted = true, this.setState({
        contextValue: {
          isMounting: false
        }
      });
    }, n.componentWillUnmount = function() {
      this.mounted = false;
    }, t.getDerivedStateFromProps = function(r, a) {
      var i = a.children, s = a.handleExited, l = a.firstRender;
      return {
        children: l ? zg(r, s) : Fg(r, i, s),
        firstRender: false
      };
    }, n.handleExited = function(r, a) {
      var i = zi(this.props.children);
      r.key in i || (r.props.onExited && r.props.onExited(a), this.mounted && this.setState(function(s) {
        var l = f({}, s.children);
        return delete l[r.key], {
          children: l
        };
      }));
    }, n.render = function() {
      var r = this.props, a = r.component, i = r.childFactory, s = ne(r, [
        "component",
        "childFactory"
      ]), l = this.state.contextValue, u = Dg(this.state.children).map(i);
      return delete s.appear, delete s.enter, delete s.exit, a === null ? Oo.createElement(pr.Provider, {
        value: l
      }, u) : Oo.createElement(pr.Provider, {
        value: l
      }, Oo.createElement(a, s, u));
    }, t;
  }(Oo.Component);
  Fi.propTypes = {};
  Fi.defaultProps = Vg;
  const Ug = Fi, $u = (e) => e.scrollTop;
  function Ln(e, t) {
    var n, o;
    const { timeout: r, easing: a, style: i = {} } = e;
    return {
      duration: (n = i.transitionDuration) != null ? n : typeof r == "number" ? r : r[t.mode] || 0,
      easing: (o = i.transitionTimingFunction) != null ? o : typeof a == "object" ? a[t.mode] : a,
      delay: i.transitionDelay
    };
  }
  function Wg(e) {
    return xe("MuiCollapse", e);
  }
  ye("MuiCollapse", [
    "root",
    "horizontal",
    "vertical",
    "entered",
    "hidden",
    "wrapper",
    "wrapperInner"
  ]);
  const Hg = [
    "addEndListener",
    "children",
    "className",
    "collapsedSize",
    "component",
    "easing",
    "in",
    "onEnter",
    "onEntered",
    "onEntering",
    "onExit",
    "onExited",
    "onExiting",
    "orientation",
    "style",
    "timeout",
    "TransitionComponent"
  ], Bo = await M("react"), Kg = (e) => {
    const { orientation: t, classes: n } = e, o = {
      root: [
        "root",
        `${t}`
      ],
      entered: [
        "entered"
      ],
      hidden: [
        "hidden"
      ],
      wrapper: [
        "wrapper",
        `${t}`
      ],
      wrapperInner: [
        "wrapperInner",
        `${t}`
      ]
    };
    return Re(o, Wg, n);
  }, qg = Y("div", {
    name: "MuiCollapse",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.orientation],
        n.state === "entered" && t.entered,
        n.state === "exited" && !n.in && n.collapsedSize === "0px" && t.hidden
      ];
    }
  })(({ theme: e, ownerState: t }) => f({
    height: 0,
    overflow: "hidden",
    transition: e.transitions.create("height")
  }, t.orientation === "horizontal" && {
    height: "auto",
    width: 0,
    transition: e.transitions.create("width")
  }, t.state === "entered" && f({
    height: "auto",
    overflow: "visible"
  }, t.orientation === "horizontal" && {
    width: "auto"
  }), t.state === "exited" && !t.in && t.collapsedSize === "0px" && {
    visibility: "hidden"
  })), Gg = Y("div", {
    name: "MuiCollapse",
    slot: "Wrapper",
    overridesResolver: (e, t) => t.wrapper
  })(({ ownerState: e }) => f({
    display: "flex",
    width: "100%"
  }, e.orientation === "horizontal" && {
    width: "auto",
    height: "100%"
  })), Xg = Y("div", {
    name: "MuiCollapse",
    slot: "WrapperInner",
    overridesResolver: (e, t) => t.wrapperInner
  })(({ ownerState: e }) => f({
    width: "100%"
  }, e.orientation === "horizontal" && {
    width: "auto",
    height: "100%"
  })), wu = Bo.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiCollapse"
    }), { addEndListener: r, children: a, className: i, collapsedSize: s = "0px", component: l, easing: u, in: d, onEnter: p, onEntered: h, onEntering: v, onExit: m, onExited: g, onExiting: _, orientation: y = "vertical", style: S, timeout: b = Su.standard, TransitionComponent: x = Bi } = o, k = ne(o, Hg), w = f({}, o, {
      orientation: y,
      collapsedSize: s
    }), E = Kg(w), T = Oi(), N = Pi(), A = Bo.useRef(null), z = Bo.useRef(), D = typeof s == "number" ? `${s}px` : s, B = y === "horizontal", j = B ? "width" : "height", F = Bo.useRef(null), K = Ye(n, F), H = (P) => (Z) => {
      if (P) {
        const ee = F.current;
        Z === void 0 ? P(ee) : P(ee, Z);
      }
    }, W = () => A.current ? A.current[B ? "clientWidth" : "clientHeight"] : 0, re = H((P, Z) => {
      A.current && B && (A.current.style.position = "absolute"), P.style[j] = D, p && p(P, Z);
    }), oe = H((P, Z) => {
      const ee = W();
      A.current && B && (A.current.style.position = "");
      const { duration: V, easing: he } = Ln({
        style: S,
        timeout: b,
        easing: u
      }, {
        mode: "enter"
      });
      if (b === "auto") {
        const ae = T.transitions.getAutoHeightDuration(ee);
        P.style.transitionDuration = `${ae}ms`, z.current = ae;
      } else
        P.style.transitionDuration = typeof V == "string" ? V : `${V}ms`;
      P.style[j] = `${ee}px`, P.style.transitionTimingFunction = he, v && v(P, Z);
    }), pe = H((P, Z) => {
      P.style[j] = "auto", h && h(P, Z);
    }), $ = H((P) => {
      P.style[j] = `${W()}px`, m && m(P);
    }), L = H(g), I = H((P) => {
      const Z = W(), { duration: ee, easing: V } = Ln({
        style: S,
        timeout: b,
        easing: u
      }, {
        mode: "exit"
      });
      if (b === "auto") {
        const he = T.transitions.getAutoHeightDuration(Z);
        P.style.transitionDuration = `${he}ms`, z.current = he;
      } else
        P.style.transitionDuration = typeof ee == "string" ? ee : `${ee}ms`;
      P.style[j] = D, P.style.transitionTimingFunction = V, _ && _(P);
    }), X = (P) => {
      b === "auto" && N.start(z.current || 0, P), r && r(F.current, P);
    };
    return c.jsx(x, f({
      in: d,
      onEnter: re,
      onEntered: pe,
      onEntering: oe,
      onExit: $,
      onExited: L,
      onExiting: I,
      addEndListener: X,
      nodeRef: F,
      timeout: b === "auto" ? null : b
    }, k, {
      children: (P, Z) => c.jsx(qg, f({
        as: l,
        className: ie(E.root, i, {
          entered: E.entered,
          exited: !d && D === "0px" && E.hidden
        }[P]),
        style: f({
          [B ? "minWidth" : "minHeight"]: D
        }, S),
        ref: K
      }, Z, {
        ownerState: f({}, w, {
          state: P
        }),
        children: c.jsx(Gg, {
          ownerState: f({}, w, {
            state: P
          }),
          className: E.wrapper,
          ref: A,
          children: c.jsx(Xg, {
            ownerState: f({}, w, {
              state: P
            }),
            className: E.wrapperInner,
            children: a
          })
        })
      }))
    }));
  });
  wu.muiSupportAuto = true;
  const Yg = wu;
  function Zg(e) {
    return xe("MuiPaper", e);
  }
  ye("MuiPaper", [
    "root",
    "rounded",
    "outlined",
    "elevation",
    "elevation0",
    "elevation1",
    "elevation2",
    "elevation3",
    "elevation4",
    "elevation5",
    "elevation6",
    "elevation7",
    "elevation8",
    "elevation9",
    "elevation10",
    "elevation11",
    "elevation12",
    "elevation13",
    "elevation14",
    "elevation15",
    "elevation16",
    "elevation17",
    "elevation18",
    "elevation19",
    "elevation20",
    "elevation21",
    "elevation22",
    "elevation23",
    "elevation24"
  ]);
  const Jg = [
    "className",
    "component",
    "elevation",
    "square",
    "variant"
  ], Qg = await M("react"), ev = (e) => {
    const { square: t, elevation: n, variant: o, classes: r } = e, a = {
      root: [
        "root",
        o,
        !t && "rounded",
        o === "elevation" && `elevation${n}`
      ]
    };
    return Re(a, Zg, r);
  }, tv = Y("div", {
    name: "MuiPaper",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.variant],
        !n.square && t.rounded,
        n.variant === "elevation" && t[`elevation${n.elevation}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var n;
    return f({
      backgroundColor: (e.vars || e).palette.background.paper,
      color: (e.vars || e).palette.text.primary,
      transition: e.transitions.create("box-shadow")
    }, !t.square && {
      borderRadius: e.shape.borderRadius
    }, t.variant === "outlined" && {
      border: `1px solid ${(e.vars || e).palette.divider}`
    }, t.variant === "elevation" && f({
      boxShadow: (e.vars || e).shadows[t.elevation]
    }, !e.vars && e.palette.mode === "dark" && {
      backgroundImage: `linear-gradient(${Xe("#fff", ol(t.elevation))}, ${Xe("#fff", ol(t.elevation))})`
    }, e.vars && {
      backgroundImage: (n = e.vars.overlays) == null ? void 0 : n[t.elevation]
    }));
  }), nv = Qg.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiPaper"
    }), { className: r, component: a = "div", elevation: i = 1, square: s = false, variant: l = "elevation" } = o, u = ne(o, Jg), d = f({}, o, {
      component: a,
      elevation: i,
      square: s,
      variant: l
    }), p = ev(d);
    return c.jsx(tv, f({
      as: a,
      ownerState: d,
      className: ie(p.root, r),
      ref: n
    }, u));
  }), ku = nv, ov = [
    "className",
    "elementType",
    "ownerState",
    "externalForwardedProps",
    "getSlotOwnerState",
    "internalForwardedProps"
  ], rv = [
    "component",
    "slots",
    "slotProps"
  ], av = [
    "component"
  ];
  function sl(e, t) {
    const { className: n, elementType: o, ownerState: r, externalForwardedProps: a, getSlotOwnerState: i, internalForwardedProps: s } = t, l = ne(t, ov), { component: u, slots: d = {
      [e]: void 0
    }, slotProps: p = {
      [e]: void 0
    } } = a, h = ne(a, rv), v = d[e] || o, m = su(p[e], r), g = iu(f({
      className: n
    }, l, {
      externalForwardedProps: e === "root" ? h : void 0,
      externalSlotProps: m
    })), { props: { component: _ }, internalRef: y } = g, S = ne(g.props, av), b = Ye(y, m == null ? void 0 : m.ref, t.ref), x = i ? i(S) : {}, k = f({}, r, x), w = e === "root" ? _ || u : _, E = ru(v, f({}, e === "root" && !u && !d[e] && s, e !== "root" && !d[e] && s, S, w && {
      as: w
    }, {
      ref: b
    }), k);
    return Object.keys(x).forEach((T) => {
      delete E[T];
    }), [
      v,
      E
    ];
  }
  const ll = await M("react");
  function iv(e) {
    const { className: t, classes: n, pulsate: o = false, rippleX: r, rippleY: a, rippleSize: i, in: s, onExited: l, timeout: u } = e, [d, p] = ll.useState(false), h = ie(t, n.ripple, n.rippleVisible, o && n.ripplePulsate), v = {
      width: i,
      height: i,
      top: -(i / 2) + a,
      left: -(i / 2) + r
    }, m = ie(n.child, d && n.childLeaving, o && n.childPulsate);
    return !s && !d && p(true), ll.useEffect(() => {
      if (!s && l != null) {
        const g = setTimeout(l, u);
        return () => {
          clearTimeout(g);
        };
      }
    }, [
      l,
      s,
      u
    ]), c.jsx("span", {
      className: h,
      style: v,
      children: c.jsx("span", {
        className: m
      })
    });
  }
  const sv = ye("MuiTouchRipple", [
    "root",
    "ripple",
    "rippleVisible",
    "ripplePulsate",
    "child",
    "childLeaving",
    "childPulsate"
  ]), vt = sv, lv = [
    "center",
    "classes",
    "className"
  ];
  let Vr = (e) => e, cl, ul, dl, pl;
  const ut = await M("react"), oi = 550, cv = 80, uv = en(cl || (cl = Vr`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`)), dv = en(ul || (ul = Vr`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`)), pv = en(dl || (dl = Vr`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`)), fv = Y("span", {
    name: "MuiTouchRipple",
    slot: "Root"
  })({
    overflow: "hidden",
    pointerEvents: "none",
    position: "absolute",
    zIndex: 0,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: "inherit"
  }), hv = Y(iv, {
    name: "MuiTouchRipple",
    slot: "Ripple"
  })(pl || (pl = Vr`
  opacity: 0;
  position: absolute;

  &.${0} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  &.${0} {
    animation-duration: ${0}ms;
  }

  & .${0} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${0} {
    opacity: 0;
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  & .${0} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${0};
    animation-duration: 2500ms;
    animation-timing-function: ${0};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`), vt.rippleVisible, uv, oi, ({ theme: e }) => e.transitions.easing.easeInOut, vt.ripplePulsate, ({ theme: e }) => e.transitions.duration.shorter, vt.child, vt.childLeaving, dv, oi, ({ theme: e }) => e.transitions.easing.easeInOut, vt.childPulsate, pv, ({ theme: e }) => e.transitions.easing.easeInOut), mv = ut.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiTouchRipple"
    }), { center: r = false, classes: a = {}, className: i } = o, s = ne(o, lv), [l, u] = ut.useState([]), d = ut.useRef(0), p = ut.useRef(null);
    ut.useEffect(() => {
      p.current && (p.current(), p.current = null);
    }, [
      l
    ]);
    const h = ut.useRef(false), v = Pi(), m = ut.useRef(null), g = ut.useRef(null), _ = ut.useCallback((x) => {
      const { pulsate: k, rippleX: w, rippleY: E, rippleSize: T, cb: N } = x;
      u((A) => [
        ...A,
        c.jsx(hv, {
          classes: {
            ripple: ie(a.ripple, vt.ripple),
            rippleVisible: ie(a.rippleVisible, vt.rippleVisible),
            ripplePulsate: ie(a.ripplePulsate, vt.ripplePulsate),
            child: ie(a.child, vt.child),
            childLeaving: ie(a.childLeaving, vt.childLeaving),
            childPulsate: ie(a.childPulsate, vt.childPulsate)
          },
          timeout: oi,
          pulsate: k,
          rippleX: w,
          rippleY: E,
          rippleSize: T
        }, d.current)
      ]), d.current += 1, p.current = N;
    }, [
      a
    ]), y = ut.useCallback((x = {}, k = {}, w = () => {
    }) => {
      const { pulsate: E = false, center: T = r || k.pulsate, fakeElement: N = false } = k;
      if ((x == null ? void 0 : x.type) === "mousedown" && h.current) {
        h.current = false;
        return;
      }
      (x == null ? void 0 : x.type) === "touchstart" && (h.current = true);
      const A = N ? null : g.current, z = A ? A.getBoundingClientRect() : {
        width: 0,
        height: 0,
        left: 0,
        top: 0
      };
      let D, B, j;
      if (T || x === void 0 || x.clientX === 0 && x.clientY === 0 || !x.clientX && !x.touches)
        D = Math.round(z.width / 2), B = Math.round(z.height / 2);
      else {
        const { clientX: F, clientY: K } = x.touches && x.touches.length > 0 ? x.touches[0] : x;
        D = Math.round(F - z.left), B = Math.round(K - z.top);
      }
      if (T)
        j = Math.sqrt((2 * z.width ** 2 + z.height ** 2) / 3), j % 2 === 0 && (j += 1);
      else {
        const F = Math.max(Math.abs((A ? A.clientWidth : 0) - D), D) * 2 + 2, K = Math.max(Math.abs((A ? A.clientHeight : 0) - B), B) * 2 + 2;
        j = Math.sqrt(F ** 2 + K ** 2);
      }
      x != null && x.touches ? m.current === null && (m.current = () => {
        _({
          pulsate: E,
          rippleX: D,
          rippleY: B,
          rippleSize: j,
          cb: w
        });
      }, v.start(cv, () => {
        m.current && (m.current(), m.current = null);
      })) : _({
        pulsate: E,
        rippleX: D,
        rippleY: B,
        rippleSize: j,
        cb: w
      });
    }, [
      r,
      _,
      v
    ]), S = ut.useCallback(() => {
      y({}, {
        pulsate: true
      });
    }, [
      y
    ]), b = ut.useCallback((x, k) => {
      if (v.clear(), (x == null ? void 0 : x.type) === "touchend" && m.current) {
        m.current(), m.current = null, v.start(0, () => {
          b(x, k);
        });
        return;
      }
      m.current = null, u((w) => w.length > 0 ? w.slice(1) : w), p.current = k;
    }, [
      v
    ]);
    return ut.useImperativeHandle(n, () => ({
      pulsate: S,
      start: y,
      stop: b
    }), [
      S,
      y,
      b
    ]), c.jsx(fv, f({
      className: ie(vt.root, a.root, i),
      ref: g
    }, s, {
      children: c.jsx(Ug, {
        component: null,
        exit: true,
        children: l
      })
    }));
  }), gv = mv;
  function vv(e) {
    return xe("MuiButtonBase", e);
  }
  const bv = ye("MuiButtonBase", [
    "root",
    "disabled",
    "focusVisible"
  ]), yv = bv, xv = [
    "action",
    "centerRipple",
    "children",
    "className",
    "component",
    "disabled",
    "disableRipple",
    "disableTouchRipple",
    "focusRipple",
    "focusVisibleClassName",
    "LinkComponent",
    "onBlur",
    "onClick",
    "onContextMenu",
    "onDragLeave",
    "onFocus",
    "onFocusVisible",
    "onKeyDown",
    "onKeyUp",
    "onMouseDown",
    "onMouseLeave",
    "onMouseUp",
    "onTouchEnd",
    "onTouchMove",
    "onTouchStart",
    "tabIndex",
    "TouchRippleProps",
    "touchRippleRef",
    "type"
  ], Nt = await M("react"), Sv = (e) => {
    const { disabled: t, focusVisible: n, focusVisibleClassName: o, classes: r } = e, i = Re({
      root: [
        "root",
        t && "disabled",
        n && "focusVisible"
      ]
    }, vv, r);
    return n && o && (i.root += ` ${o}`), i;
  }, Rv = Y("button", {
    name: "MuiButtonBase",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    boxSizing: "border-box",
    WebkitTapHighlightColor: "transparent",
    backgroundColor: "transparent",
    outline: 0,
    border: 0,
    margin: 0,
    borderRadius: 0,
    padding: 0,
    cursor: "pointer",
    userSelect: "none",
    verticalAlign: "middle",
    MozAppearance: "none",
    WebkitAppearance: "none",
    textDecoration: "none",
    color: "inherit",
    "&::-moz-focus-inner": {
      borderStyle: "none"
    },
    [`&.${yv.disabled}`]: {
      pointerEvents: "none",
      cursor: "default"
    },
    "@media print": {
      colorAdjust: "exact"
    }
  }), _v = Nt.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiButtonBase"
    }), { action: r, centerRipple: a = false, children: i, className: s, component: l = "button", disabled: u = false, disableRipple: d = false, disableTouchRipple: p = false, focusRipple: h = false, LinkComponent: v = "a", onBlur: m, onClick: g, onContextMenu: _, onDragLeave: y, onFocus: S, onFocusVisible: b, onKeyDown: x, onKeyUp: k, onMouseDown: w, onMouseLeave: E, onMouseUp: T, onTouchEnd: N, onTouchMove: A, onTouchStart: z, tabIndex: D = 0, TouchRippleProps: B, touchRippleRef: j, type: F } = o, K = ne(o, xv), H = Nt.useRef(null), W = Nt.useRef(null), re = Ye(W, j), { isFocusVisibleRef: oe, onFocus: pe, onBlur: $, ref: L } = nu(), [I, X] = Nt.useState(false);
    u && I && X(false), Nt.useImperativeHandle(r, () => ({
      focusVisible: () => {
        X(true), H.current.focus();
      }
    }), []);
    const [P, Z] = Nt.useState(false);
    Nt.useEffect(() => {
      Z(true);
    }, []);
    const ee = P && !d && !u;
    Nt.useEffect(() => {
      I && h && !d && P && W.current.pulsate();
    }, [
      d,
      h,
      I,
      P
    ]);
    function V(ce, Ct, on = p) {
      return Yt((Ut) => (Ct && Ct(Ut), !on && W.current && W.current[ce](Ut), true));
    }
    const he = V("start", w), ae = V("stop", _), se = V("stop", y), te = V("stop", T), ge = V("stop", (ce) => {
      I && ce.preventDefault(), E && E(ce);
    }), Ce = V("start", z), Ve = V("stop", N), Pe = V("stop", A), et = V("stop", (ce) => {
      $(ce), oe.current === false && X(false), m && m(ce);
    }, false), ct = Yt((ce) => {
      H.current || (H.current = ce.currentTarget), pe(ce), oe.current === true && (X(true), b && b(ce)), S && S(ce);
    }), Ze = () => {
      const ce = H.current;
      return l && l !== "button" && !(ce.tagName === "A" && ce.href);
    }, Ie = Nt.useRef(false), ht = Yt((ce) => {
      h && !Ie.current && I && W.current && ce.key === " " && (Ie.current = true, W.current.stop(ce, () => {
        W.current.start(ce);
      })), ce.target === ce.currentTarget && Ze() && ce.key === " " && ce.preventDefault(), x && x(ce), ce.target === ce.currentTarget && Ze() && ce.key === "Enter" && !u && (ce.preventDefault(), g && g(ce));
    }), Je = Yt((ce) => {
      h && ce.key === " " && W.current && I && !ce.defaultPrevented && (Ie.current = false, W.current.stop(ce, () => {
        W.current.pulsate(ce);
      })), k && k(ce), g && ce.target === ce.currentTarget && Ze() && ce.key === " " && !ce.defaultPrevented && g(ce);
    });
    let we = l;
    we === "button" && (K.href || K.to) && (we = v);
    const nt = {};
    we === "button" ? (nt.type = F === void 0 ? "button" : F, nt.disabled = u) : (!K.href && !K.to && (nt.role = "button"), u && (nt["aria-disabled"] = u));
    const Et = Ye(n, L, H), _t = f({}, o, {
      centerRipple: a,
      component: l,
      disabled: u,
      disableRipple: d,
      disableTouchRipple: p,
      focusRipple: h,
      tabIndex: D,
      focusVisible: I
    }), ke = Sv(_t);
    return c.jsxs(Rv, f({
      as: we,
      className: ie(ke.root, s),
      ownerState: _t,
      onBlur: et,
      onClick: g,
      onContextMenu: ae,
      onFocus: ct,
      onKeyDown: ht,
      onKeyUp: Je,
      onMouseDown: he,
      onMouseLeave: ge,
      onMouseUp: te,
      onDragLeave: se,
      onTouchEnd: Ve,
      onTouchMove: Pe,
      onTouchStart: Ce,
      ref: Et,
      tabIndex: u ? -1 : D,
      type: F
    }, nt, K, {
      children: [
        i,
        ee ? c.jsx(gv, f({
          ref: re,
          center: a
        }, B)) : null
      ]
    }));
  }), fr = _v;
  function Cv(e) {
    return xe("MuiAlert", e);
  }
  const $v = ye("MuiAlert", [
    "root",
    "action",
    "icon",
    "message",
    "filled",
    "colorSuccess",
    "colorInfo",
    "colorWarning",
    "colorError",
    "filledSuccess",
    "filledInfo",
    "filledWarning",
    "filledError",
    "outlined",
    "outlinedSuccess",
    "outlinedInfo",
    "outlinedWarning",
    "outlinedError",
    "standard",
    "standardSuccess",
    "standardInfo",
    "standardWarning",
    "standardError"
  ]), fl = $v;
  function wv(e) {
    return xe("MuiIconButton", e);
  }
  const kv = ye("MuiIconButton", [
    "root",
    "disabled",
    "colorInherit",
    "colorPrimary",
    "colorSecondary",
    "colorError",
    "colorInfo",
    "colorSuccess",
    "colorWarning",
    "edgeStart",
    "edgeEnd",
    "sizeSmall",
    "sizeMedium",
    "sizeLarge"
  ]), Tv = kv, Ev = [
    "edge",
    "children",
    "className",
    "color",
    "disabled",
    "disableFocusRipple",
    "size"
  ], Av = await M("react"), Pv = (e) => {
    const { classes: t, disabled: n, color: o, edge: r, size: a } = e, i = {
      root: [
        "root",
        n && "disabled",
        o !== "default" && `color${U(o)}`,
        r && `edge${U(r)}`,
        `size${U(a)}`
      ]
    };
    return Re(i, wv, t);
  }, Iv = Y(fr, {
    name: "MuiIconButton",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        n.color !== "default" && t[`color${U(n.color)}`],
        n.edge && t[`edge${U(n.edge)}`],
        t[`size${U(n.size)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => f({
    textAlign: "center",
    flex: "0 0 auto",
    fontSize: e.typography.pxToRem(24),
    padding: 8,
    borderRadius: "50%",
    overflow: "visible",
    color: (e.vars || e).palette.action.active,
    transition: e.transitions.create("background-color", {
      duration: e.transitions.duration.shortest
    })
  }, !t.disableRipple && {
    "&:hover": {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})` : Xe(e.palette.action.active, e.palette.action.hoverOpacity),
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    }
  }, t.edge === "start" && {
    marginLeft: t.size === "small" ? -3 : -12
  }, t.edge === "end" && {
    marginRight: t.size === "small" ? -3 : -12
  }), ({ theme: e, ownerState: t }) => {
    var n;
    const o = (n = (e.vars || e).palette) == null ? void 0 : n[t.color];
    return f({}, t.color === "inherit" && {
      color: "inherit"
    }, t.color !== "inherit" && t.color !== "default" && f({
      color: o == null ? void 0 : o.main
    }, !t.disableRipple && {
      "&:hover": f({}, o && {
        backgroundColor: e.vars ? `rgba(${o.mainChannel} / ${e.vars.palette.action.hoverOpacity})` : Xe(o.main, e.palette.action.hoverOpacity)
      }, {
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      })
    }), t.size === "small" && {
      padding: 5,
      fontSize: e.typography.pxToRem(18)
    }, t.size === "large" && {
      padding: 12,
      fontSize: e.typography.pxToRem(28)
    }, {
      [`&.${Tv.disabled}`]: {
        backgroundColor: "transparent",
        color: (e.vars || e).palette.action.disabled
      }
    });
  }), Mv = Av.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiIconButton"
    }), { edge: r = false, children: a, className: i, color: s = "default", disabled: l = false, disableFocusRipple: u = false, size: d = "medium" } = o, p = ne(o, Ev), h = f({}, o, {
      edge: r,
      color: s,
      disabled: l,
      disableFocusRipple: u,
      size: d
    }), v = Pv(h);
    return c.jsx(Iv, f({
      className: ie(v.root, i),
      centerRipple: true,
      focusRipple: !u,
      disabled: l,
      ref: n
    }, p, {
      ownerState: h,
      children: a
    }));
  }), Tu = Mv;
  await M("react");
  const Lv = It(c.jsx("path", {
    d: "M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"
  }), "SuccessOutlined");
  await M("react");
  const Nv = It(c.jsx("path", {
    d: "M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"
  }), "ReportProblemOutlined");
  await M("react");
  const jv = It(c.jsx("path", {
    d: "M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"
  }), "ErrorOutline");
  await M("react");
  const Ov = It(c.jsx("path", {
    d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"
  }), "InfoOutlined");
  await M("react");
  const Bv = It(c.jsx("path", {
    d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
  }), "Close"), zv = [
    "action",
    "children",
    "className",
    "closeText",
    "color",
    "components",
    "componentsProps",
    "icon",
    "iconMapping",
    "onClose",
    "role",
    "severity",
    "slotProps",
    "slots",
    "variant"
  ], Fv = await M("react"), Dv = (e) => {
    const { variant: t, color: n, severity: o, classes: r } = e, a = {
      root: [
        "root",
        `color${U(n || o)}`,
        `${t}${U(n || o)}`,
        `${t}`
      ],
      icon: [
        "icon"
      ],
      message: [
        "message"
      ],
      action: [
        "action"
      ]
    };
    return Re(a, Cv, r);
  }, Vv = Y(ku, {
    name: "MuiAlert",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.variant],
        t[`${n.variant}${U(n.color || n.severity)}`]
      ];
    }
  })(({ theme: e }) => {
    const t = e.palette.mode === "light" ? Ja : Qa, n = e.palette.mode === "light" ? Qa : Ja;
    return f({}, e.typography.body2, {
      backgroundColor: "transparent",
      display: "flex",
      padding: "6px 16px",
      variants: [
        ...Object.entries(e.palette).filter(([, o]) => o.main && o.light).map(([o]) => ({
          props: {
            colorSeverity: o,
            variant: "standard"
          },
          style: {
            color: e.vars ? e.vars.palette.Alert[`${o}Color`] : t(e.palette[o].light, 0.6),
            backgroundColor: e.vars ? e.vars.palette.Alert[`${o}StandardBg`] : n(e.palette[o].light, 0.9),
            [`& .${fl.icon}`]: e.vars ? {
              color: e.vars.palette.Alert[`${o}IconColor`]
            } : {
              color: e.palette[o].main
            }
          }
        })),
        ...Object.entries(e.palette).filter(([, o]) => o.main && o.light).map(([o]) => ({
          props: {
            colorSeverity: o,
            variant: "outlined"
          },
          style: {
            color: e.vars ? e.vars.palette.Alert[`${o}Color`] : t(e.palette[o].light, 0.6),
            border: `1px solid ${(e.vars || e).palette[o].light}`,
            [`& .${fl.icon}`]: e.vars ? {
              color: e.vars.palette.Alert[`${o}IconColor`]
            } : {
              color: e.palette[o].main
            }
          }
        })),
        ...Object.entries(e.palette).filter(([, o]) => o.main && o.dark).map(([o]) => ({
          props: {
            colorSeverity: o,
            variant: "filled"
          },
          style: f({
            fontWeight: e.typography.fontWeightMedium
          }, e.vars ? {
            color: e.vars.palette.Alert[`${o}FilledColor`],
            backgroundColor: e.vars.palette.Alert[`${o}FilledBg`]
          } : {
            backgroundColor: e.palette.mode === "dark" ? e.palette[o].dark : e.palette[o].main,
            color: e.palette.getContrastText(e.palette[o].main)
          })
        }))
      ]
    });
  }), Uv = Y("div", {
    name: "MuiAlert",
    slot: "Icon",
    overridesResolver: (e, t) => t.icon
  })({
    marginRight: 12,
    padding: "7px 0",
    display: "flex",
    fontSize: 22,
    opacity: 0.9
  }), Wv = Y("div", {
    name: "MuiAlert",
    slot: "Message",
    overridesResolver: (e, t) => t.message
  })({
    padding: "8px 0",
    minWidth: 0,
    overflow: "auto"
  }), hl = Y("div", {
    name: "MuiAlert",
    slot: "Action",
    overridesResolver: (e, t) => t.action
  })({
    display: "flex",
    alignItems: "flex-start",
    padding: "4px 0 0 16px",
    marginLeft: "auto",
    marginRight: -8
  }), ml = {
    success: c.jsx(Lv, {
      fontSize: "inherit"
    }),
    warning: c.jsx(Nv, {
      fontSize: "inherit"
    }),
    error: c.jsx(jv, {
      fontSize: "inherit"
    }),
    info: c.jsx(Ov, {
      fontSize: "inherit"
    })
  }, Hv = Fv.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiAlert"
    }), { action: r, children: a, className: i, closeText: s = "Close", color: l, components: u = {}, componentsProps: d = {}, icon: p, iconMapping: h = ml, onClose: v, role: m = "alert", severity: g = "success", slotProps: _ = {}, slots: y = {}, variant: S = "standard" } = o, b = ne(o, zv), x = f({}, o, {
      color: l,
      severity: g,
      variant: S,
      colorSeverity: l || g
    }), k = Dv(x), w = {
      slots: f({
        closeButton: u.CloseButton,
        closeIcon: u.CloseIcon
      }, y),
      slotProps: f({}, d, _)
    }, [E, T] = sl("closeButton", {
      elementType: Tu,
      externalForwardedProps: w,
      ownerState: x
    }), [N, A] = sl("closeIcon", {
      elementType: Bv,
      externalForwardedProps: w,
      ownerState: x
    });
    return c.jsxs(Vv, f({
      role: m,
      elevation: 0,
      ownerState: x,
      className: ie(k.root, i),
      ref: n
    }, b, {
      children: [
        p !== false ? c.jsx(Uv, {
          ownerState: x,
          className: k.icon,
          children: p || h[g] || ml[g]
        }) : null,
        c.jsx(Wv, {
          ownerState: x,
          className: k.message,
          children: a
        }),
        r != null ? c.jsx(hl, {
          ownerState: x,
          className: k.action,
          children: r
        }) : null,
        r == null && v ? c.jsx(hl, {
          ownerState: x,
          className: k.action,
          children: c.jsx(E, f({
            size: "small",
            "aria-label": s,
            title: s,
            color: "inherit",
            onClick: v
          }, T, {
            children: c.jsx(N, f({
              fontSize: "small"
            }, A))
          }))
        }) : null
      ]
    }));
  }), rr = Hv;
  function Kv(e) {
    return xe("MuiTypography", e);
  }
  ye("MuiTypography", [
    "root",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "subtitle1",
    "subtitle2",
    "body1",
    "body2",
    "inherit",
    "button",
    "caption",
    "overline",
    "alignLeft",
    "alignRight",
    "alignCenter",
    "alignJustify",
    "noWrap",
    "gutterBottom",
    "paragraph"
  ]);
  const qv = [
    "align",
    "className",
    "component",
    "gutterBottom",
    "noWrap",
    "paragraph",
    "variant",
    "variantMapping"
  ], Gv = await M("react"), Xv = (e) => {
    const { align: t, gutterBottom: n, noWrap: o, paragraph: r, variant: a, classes: i } = e, s = {
      root: [
        "root",
        a,
        e.align !== "inherit" && `align${U(t)}`,
        n && "gutterBottom",
        o && "noWrap",
        r && "paragraph"
      ]
    };
    return Re(s, Kv, i);
  }, Yv = Y("span", {
    name: "MuiTypography",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        n.variant && t[n.variant],
        n.align !== "inherit" && t[`align${U(n.align)}`],
        n.noWrap && t.noWrap,
        n.gutterBottom && t.gutterBottom,
        n.paragraph && t.paragraph
      ];
    }
  })(({ theme: e, ownerState: t }) => f({
    margin: 0
  }, t.variant === "inherit" && {
    font: "inherit"
  }, t.variant !== "inherit" && e.typography[t.variant], t.align !== "inherit" && {
    textAlign: t.align
  }, t.noWrap && {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  }, t.gutterBottom && {
    marginBottom: "0.35em"
  }, t.paragraph && {
    marginBottom: 16
  })), gl = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    h5: "h5",
    h6: "h6",
    subtitle1: "h6",
    subtitle2: "h6",
    body1: "p",
    body2: "p",
    inherit: "p"
  }, Zv = {
    primary: "primary.main",
    textPrimary: "text.primary",
    secondary: "secondary.main",
    textSecondary: "text.secondary",
    error: "error.main"
  }, Jv = (e) => Zv[e] || e, Qv = Gv.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiTypography"
    }), r = Jv(o.color), a = wi(f({}, o, {
      color: r
    })), { align: i = "inherit", className: s, component: l, gutterBottom: u = false, noWrap: d = false, paragraph: p = false, variant: h = "body1", variantMapping: v = gl } = a, m = ne(a, qv), g = f({}, a, {
      align: i,
      color: r,
      className: s,
      component: l,
      gutterBottom: u,
      noWrap: d,
      paragraph: p,
      variant: h,
      variantMapping: v
    }), _ = l || (p ? "p" : v[h] || gl[h]) || "span", y = Xv(g);
    return c.jsx(Yv, f({
      as: _,
      ref: n,
      ownerState: g,
      className: ie(y.root, s)
    }, m));
  }), Me = Qv, rn = await M("react"), eb = await M("react-dom");
  function tb(e) {
    return typeof e == "function" ? e() : e;
  }
  const nb = rn.forwardRef(function(t, n) {
    const { children: o, container: r, disablePortal: a = false } = t, [i, s] = rn.useState(null), l = Ye(rn.isValidElement(o) ? Ro(o) : null, n);
    if (Ft(() => {
      a || s(tb(r) || document.body);
    }, [
      r,
      a
    ]), Ft(() => {
      if (i && !a)
        return lr(n, i), () => {
          lr(n, null);
        };
    }, [
      n,
      i,
      a
    ]), a) {
      if (rn.isValidElement(o)) {
        const u = {
          ref: l
        };
        return rn.cloneElement(o, u);
      }
      return c.jsx(rn.Fragment, {
        children: o
      });
    }
    return c.jsx(rn.Fragment, {
      children: i && eb.createPortal(o, i)
    });
  }), ob = nb;
  await M("react");
  const rb = It(c.jsx("path", {
    d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"
  }), "Cancel");
  function ab(e) {
    return xe("MuiChip", e);
  }
  const ib = ye("MuiChip", [
    "root",
    "sizeSmall",
    "sizeMedium",
    "colorError",
    "colorInfo",
    "colorPrimary",
    "colorSecondary",
    "colorSuccess",
    "colorWarning",
    "disabled",
    "clickable",
    "clickableColorPrimary",
    "clickableColorSecondary",
    "deletable",
    "deletableColorPrimary",
    "deletableColorSecondary",
    "outlined",
    "filled",
    "outlinedPrimary",
    "outlinedSecondary",
    "filledPrimary",
    "filledSecondary",
    "avatar",
    "avatarSmall",
    "avatarMedium",
    "avatarColorPrimary",
    "avatarColorSecondary",
    "icon",
    "iconSmall",
    "iconMedium",
    "iconColorPrimary",
    "iconColorSecondary",
    "label",
    "labelSmall",
    "labelMedium",
    "deleteIcon",
    "deleteIconSmall",
    "deleteIconMedium",
    "deleteIconColorPrimary",
    "deleteIconColorSecondary",
    "deleteIconOutlinedColorPrimary",
    "deleteIconOutlinedColorSecondary",
    "deleteIconFilledColorPrimary",
    "deleteIconFilledColorSecondary",
    "focusVisible"
  ]), $e = ib, sb = [
    "avatar",
    "className",
    "clickable",
    "color",
    "component",
    "deleteIcon",
    "disabled",
    "icon",
    "label",
    "onClick",
    "onDelete",
    "onKeyDown",
    "onKeyUp",
    "size",
    "variant",
    "tabIndex",
    "skipFocusWhenDisabled"
  ], jt = await M("react"), lb = (e) => {
    const { classes: t, disabled: n, size: o, color: r, iconColor: a, onDelete: i, clickable: s, variant: l } = e, u = {
      root: [
        "root",
        l,
        n && "disabled",
        `size${U(o)}`,
        `color${U(r)}`,
        s && "clickable",
        s && `clickableColor${U(r)}`,
        i && "deletable",
        i && `deletableColor${U(r)}`,
        `${l}${U(r)}`
      ],
      label: [
        "label",
        `label${U(o)}`
      ],
      avatar: [
        "avatar",
        `avatar${U(o)}`,
        `avatarColor${U(r)}`
      ],
      icon: [
        "icon",
        `icon${U(o)}`,
        `iconColor${U(a)}`
      ],
      deleteIcon: [
        "deleteIcon",
        `deleteIcon${U(o)}`,
        `deleteIconColor${U(r)}`,
        `deleteIcon${U(l)}Color${U(r)}`
      ]
    };
    return Re(u, ab, t);
  }, cb = Y("div", {
    name: "MuiChip",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e, { color: o, iconColor: r, clickable: a, onDelete: i, size: s, variant: l } = n;
      return [
        {
          [`& .${$e.avatar}`]: t.avatar
        },
        {
          [`& .${$e.avatar}`]: t[`avatar${U(s)}`]
        },
        {
          [`& .${$e.avatar}`]: t[`avatarColor${U(o)}`]
        },
        {
          [`& .${$e.icon}`]: t.icon
        },
        {
          [`& .${$e.icon}`]: t[`icon${U(s)}`]
        },
        {
          [`& .${$e.icon}`]: t[`iconColor${U(r)}`]
        },
        {
          [`& .${$e.deleteIcon}`]: t.deleteIcon
        },
        {
          [`& .${$e.deleteIcon}`]: t[`deleteIcon${U(s)}`]
        },
        {
          [`& .${$e.deleteIcon}`]: t[`deleteIconColor${U(o)}`]
        },
        {
          [`& .${$e.deleteIcon}`]: t[`deleteIcon${U(l)}Color${U(o)}`]
        },
        t.root,
        t[`size${U(s)}`],
        t[`color${U(o)}`],
        a && t.clickable,
        a && o !== "default" && t[`clickableColor${U(o)})`],
        i && t.deletable,
        i && o !== "default" && t[`deletableColor${U(o)}`],
        t[l],
        t[`${l}${U(o)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    const n = e.palette.mode === "light" ? e.palette.grey[700] : e.palette.grey[300];
    return f({
      maxWidth: "100%",
      fontFamily: e.typography.fontFamily,
      fontSize: e.typography.pxToRem(13),
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      height: 32,
      color: (e.vars || e).palette.text.primary,
      backgroundColor: (e.vars || e).palette.action.selected,
      borderRadius: 32 / 2,
      whiteSpace: "nowrap",
      transition: e.transitions.create([
        "background-color",
        "box-shadow"
      ]),
      cursor: "unset",
      outline: 0,
      textDecoration: "none",
      border: 0,
      padding: 0,
      verticalAlign: "middle",
      boxSizing: "border-box",
      [`&.${$e.disabled}`]: {
        opacity: (e.vars || e).palette.action.disabledOpacity,
        pointerEvents: "none"
      },
      [`& .${$e.avatar}`]: {
        marginLeft: 5,
        marginRight: -6,
        width: 24,
        height: 24,
        color: e.vars ? e.vars.palette.Chip.defaultAvatarColor : n,
        fontSize: e.typography.pxToRem(12)
      },
      [`& .${$e.avatarColorPrimary}`]: {
        color: (e.vars || e).palette.primary.contrastText,
        backgroundColor: (e.vars || e).palette.primary.dark
      },
      [`& .${$e.avatarColorSecondary}`]: {
        color: (e.vars || e).palette.secondary.contrastText,
        backgroundColor: (e.vars || e).palette.secondary.dark
      },
      [`& .${$e.avatarSmall}`]: {
        marginLeft: 4,
        marginRight: -4,
        width: 18,
        height: 18,
        fontSize: e.typography.pxToRem(10)
      },
      [`& .${$e.icon}`]: f({
        marginLeft: 5,
        marginRight: -6
      }, t.size === "small" && {
        fontSize: 18,
        marginLeft: 4,
        marginRight: -4
      }, t.iconColor === t.color && f({
        color: e.vars ? e.vars.palette.Chip.defaultIconColor : n
      }, t.color !== "default" && {
        color: "inherit"
      })),
      [`& .${$e.deleteIcon}`]: f({
        WebkitTapHighlightColor: "transparent",
        color: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / 0.26)` : Xe(e.palette.text.primary, 0.26),
        fontSize: 22,
        cursor: "pointer",
        margin: "0 5px 0 -6px",
        "&:hover": {
          color: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / 0.4)` : Xe(e.palette.text.primary, 0.4)
        }
      }, t.size === "small" && {
        fontSize: 16,
        marginRight: 4,
        marginLeft: -4
      }, t.color !== "default" && {
        color: e.vars ? `rgba(${e.vars.palette[t.color].contrastTextChannel} / 0.7)` : Xe(e.palette[t.color].contrastText, 0.7),
        "&:hover, &:active": {
          color: (e.vars || e).palette[t.color].contrastText
        }
      })
    }, t.size === "small" && {
      height: 24
    }, t.color !== "default" && {
      backgroundColor: (e.vars || e).palette[t.color].main,
      color: (e.vars || e).palette[t.color].contrastText
    }, t.onDelete && {
      [`&.${$e.focusVisible}`]: {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : Xe(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
      }
    }, t.onDelete && t.color !== "default" && {
      [`&.${$e.focusVisible}`]: {
        backgroundColor: (e.vars || e).palette[t.color].dark
      }
    });
  }, ({ theme: e, ownerState: t }) => f({}, t.clickable && {
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))` : Xe(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.hoverOpacity)
    },
    [`&.${$e.focusVisible}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : Xe(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
    },
    "&:active": {
      boxShadow: (e.vars || e).shadows[1]
    }
  }, t.clickable && t.color !== "default" && {
    [`&:hover, &.${$e.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette[t.color].dark
    }
  }), ({ theme: e, ownerState: t }) => f({}, t.variant === "outlined" && {
    backgroundColor: "transparent",
    border: e.vars ? `1px solid ${e.vars.palette.Chip.defaultBorder}` : `1px solid ${e.palette.mode === "light" ? e.palette.grey[400] : e.palette.grey[700]}`,
    [`&.${$e.clickable}:hover`]: {
      backgroundColor: (e.vars || e).palette.action.hover
    },
    [`&.${$e.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette.action.focus
    },
    [`& .${$e.avatar}`]: {
      marginLeft: 4
    },
    [`& .${$e.avatarSmall}`]: {
      marginLeft: 2
    },
    [`& .${$e.icon}`]: {
      marginLeft: 4
    },
    [`& .${$e.iconSmall}`]: {
      marginLeft: 2
    },
    [`& .${$e.deleteIcon}`]: {
      marginRight: 5
    },
    [`& .${$e.deleteIconSmall}`]: {
      marginRight: 3
    }
  }, t.variant === "outlined" && t.color !== "default" && {
    color: (e.vars || e).palette[t.color].main,
    border: `1px solid ${e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / 0.7)` : Xe(e.palette[t.color].main, 0.7)}`,
    [`&.${$e.clickable}:hover`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : Xe(e.palette[t.color].main, e.palette.action.hoverOpacity)
    },
    [`&.${$e.focusVisible}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.focusOpacity})` : Xe(e.palette[t.color].main, e.palette.action.focusOpacity)
    },
    [`& .${$e.deleteIcon}`]: {
      color: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / 0.7)` : Xe(e.palette[t.color].main, 0.7),
      "&:hover, &:active": {
        color: (e.vars || e).palette[t.color].main
      }
    }
  })), ub = Y("span", {
    name: "MuiChip",
    slot: "Label",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e, { size: o } = n;
      return [
        t.label,
        t[`label${U(o)}`]
      ];
    }
  })(({ ownerState: e }) => f({
    overflow: "hidden",
    textOverflow: "ellipsis",
    paddingLeft: 12,
    paddingRight: 12,
    whiteSpace: "nowrap"
  }, e.variant === "outlined" && {
    paddingLeft: 11,
    paddingRight: 11
  }, e.size === "small" && {
    paddingLeft: 8,
    paddingRight: 8
  }, e.size === "small" && e.variant === "outlined" && {
    paddingLeft: 7,
    paddingRight: 7
  }));
  function vl(e) {
    return e.key === "Backspace" || e.key === "Delete";
  }
  const db = jt.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiChip"
    }), { avatar: r, className: a, clickable: i, color: s = "default", component: l, deleteIcon: u, disabled: d = false, icon: p, label: h, onClick: v, onDelete: m, onKeyDown: g, onKeyUp: _, size: y = "medium", variant: S = "filled", tabIndex: b, skipFocusWhenDisabled: x = false } = o, k = ne(o, sb), w = jt.useRef(null), E = Ye(w, n), T = (re) => {
      re.stopPropagation(), m && m(re);
    }, N = (re) => {
      re.currentTarget === re.target && vl(re) && re.preventDefault(), g && g(re);
    }, A = (re) => {
      re.currentTarget === re.target && (m && vl(re) ? m(re) : re.key === "Escape" && w.current && w.current.blur()), _ && _(re);
    }, z = i !== false && v ? true : i, D = z || m ? fr : l || "div", B = f({}, o, {
      component: D,
      disabled: d,
      size: y,
      color: s,
      iconColor: jt.isValidElement(p) && p.props.color || s,
      onDelete: !!m,
      clickable: z,
      variant: S
    }), j = lb(B), F = D === fr ? f({
      component: l || "div",
      focusVisibleClassName: j.focusVisible
    }, m && {
      disableRipple: true
    }) : {};
    let K = null;
    m && (K = u && jt.isValidElement(u) ? jt.cloneElement(u, {
      className: ie(u.props.className, j.deleteIcon),
      onClick: T
    }) : c.jsx(rb, {
      className: ie(j.deleteIcon),
      onClick: T
    }));
    let H = null;
    r && jt.isValidElement(r) && (H = jt.cloneElement(r, {
      className: ie(j.avatar, r.props.className)
    }));
    let W = null;
    return p && jt.isValidElement(p) && (W = jt.cloneElement(p, {
      className: ie(j.icon, p.props.className)
    })), c.jsxs(cb, f({
      as: D,
      className: ie(j.root, a),
      disabled: z && d ? true : void 0,
      onClick: v,
      onKeyDown: N,
      onKeyUp: A,
      ref: E,
      tabIndex: x && d ? -1 : b,
      ownerState: B
    }, F, k, {
      children: [
        H || W,
        c.jsx(ub, {
          className: ie(j.label),
          ownerState: B,
          children: h
        }),
        K
      ]
    }));
  }), pb = db, fb = [
    "onChange",
    "maxRows",
    "minRows",
    "style",
    "value"
  ], Ot = await M("react");
  function zo(e) {
    return parseInt(e, 10) || 0;
  }
  const hb = {
    shadow: {
      visibility: "hidden",
      position: "absolute",
      overflow: "hidden",
      height: 0,
      top: 0,
      left: 0,
      transform: "translateZ(0)"
    }
  };
  function mb(e) {
    for (const t in e)
      return false;
    return true;
  }
  function bl(e) {
    return mb(e) || e.outerHeightStyle === 0 && !e.overflowing;
  }
  const gb = Ot.forwardRef(function(t, n) {
    const { onChange: o, maxRows: r, minRows: a = 1, style: i, value: s } = t, l = ne(t, fb), { current: u } = Ot.useRef(s != null), d = Ot.useRef(null), p = Ye(n, d), h = Ot.useRef(null), v = Ot.useRef(null), m = Ot.useCallback(() => {
      const b = d.current, x = v.current;
      if (!b || !x)
        return;
      const w = Qt(b).getComputedStyle(b);
      if (w.width === "0px")
        return {
          outerHeightStyle: 0,
          overflowing: false
        };
      x.style.width = w.width, x.value = b.value || t.placeholder || "x", x.value.slice(-1) === `
` && (x.value += " ");
      const E = w.boxSizing, T = zo(w.paddingBottom) + zo(w.paddingTop), N = zo(w.borderBottomWidth) + zo(w.borderTopWidth), A = x.scrollHeight;
      x.value = "x";
      const z = x.scrollHeight;
      let D = A;
      a && (D = Math.max(Number(a) * z, D)), r && (D = Math.min(Number(r) * z, D)), D = Math.max(D, z);
      const B = D + (E === "border-box" ? T + N : 0), j = Math.abs(D - A) <= 1;
      return {
        outerHeightStyle: B,
        overflowing: j
      };
    }, [
      r,
      a,
      t.placeholder
    ]), g = Yt(() => {
      const b = d.current, x = m();
      if (!b || !x || bl(x))
        return false;
      const k = x.outerHeightStyle;
      return h.current != null && h.current !== k;
    }), _ = Ot.useCallback(() => {
      const b = d.current, x = m();
      if (!b || !x || bl(x))
        return;
      const k = x.outerHeightStyle;
      h.current !== k && (h.current = k, b.style.height = `${k}px`), b.style.overflow = x.overflowing ? "hidden" : "";
    }, [
      m
    ]), y = Ot.useRef(-1);
    Ft(() => {
      const b = Ai(_), x = d == null ? void 0 : d.current;
      if (!x)
        return;
      const k = Qt(x);
      k.addEventListener("resize", b);
      let w;
      return typeof ResizeObserver < "u" && (w = new ResizeObserver(() => {
        g() && (w.unobserve(x), cancelAnimationFrame(y.current), _(), y.current = requestAnimationFrame(() => {
          w.observe(x);
        }));
      }), w.observe(x)), () => {
        b.clear(), cancelAnimationFrame(y.current), k.removeEventListener("resize", b), w && w.disconnect();
      };
    }, [
      m,
      _,
      g
    ]), Ft(() => {
      _();
    });
    const S = (b) => {
      u || _(), o && o(b);
    };
    return c.jsxs(Ot.Fragment, {
      children: [
        c.jsx("textarea", f({
          value: s,
          onChange: S,
          ref: p,
          rows: a,
          style: i
        }, l)),
        c.jsx("textarea", {
          "aria-hidden": true,
          className: t.className,
          readOnly: true,
          ref: v,
          tabIndex: -1,
          style: f({}, hb.shadow, i, {
            paddingTop: 0,
            paddingBottom: 0
          })
        })
      ]
    });
  }), vb = gb;
  function Un({ props: e, states: t, muiFormControl: n }) {
    return t.reduce((o, r) => (o[r] = e[r], n && typeof e[r] > "u" && (o[r] = n[r]), o), {});
  }
  const bb = await M("react"), yb = bb.createContext(void 0), Ur = yb, xb = await M("react");
  function mn() {
    return xb.useContext(Ur);
  }
  await M("react");
  function Sb(e) {
    return c.jsx(Xc, f({}, e, {
      defaultTheme: ji,
      themeId: In
    }));
  }
  function yl(e) {
    return e != null && !(Array.isArray(e) && e.length === 0);
  }
  function hr(e, t = false) {
    return e && (yl(e.value) && e.value !== "" || t && yl(e.defaultValue) && e.defaultValue !== "");
  }
  function Rb(e) {
    return e.startAdornment;
  }
  function _b(e) {
    return xe("MuiInputBase", e);
  }
  const Cb = ye("MuiInputBase", [
    "root",
    "formControl",
    "focused",
    "disabled",
    "adornedStart",
    "adornedEnd",
    "error",
    "sizeSmall",
    "multiline",
    "colorSecondary",
    "fullWidth",
    "hiddenLabel",
    "readOnly",
    "input",
    "inputSizeSmall",
    "inputMultiline",
    "inputTypeSearch",
    "inputAdornedStart",
    "inputAdornedEnd",
    "inputHiddenLabel"
  ]), Nn = Cb, $b = [
    "aria-describedby",
    "autoComplete",
    "autoFocus",
    "className",
    "color",
    "components",
    "componentsProps",
    "defaultValue",
    "disabled",
    "disableInjectingGlobalStyles",
    "endAdornment",
    "error",
    "fullWidth",
    "id",
    "inputComponent",
    "inputProps",
    "inputRef",
    "margin",
    "maxRows",
    "minRows",
    "multiline",
    "name",
    "onBlur",
    "onChange",
    "onClick",
    "onFocus",
    "onKeyDown",
    "onKeyUp",
    "placeholder",
    "readOnly",
    "renderSuffix",
    "rows",
    "size",
    "slotProps",
    "slots",
    "startAdornment",
    "type",
    "value"
  ], At = await M("react"), Wr = (e, t) => {
    const { ownerState: n } = e;
    return [
      t.root,
      n.formControl && t.formControl,
      n.startAdornment && t.adornedStart,
      n.endAdornment && t.adornedEnd,
      n.error && t.error,
      n.size === "small" && t.sizeSmall,
      n.multiline && t.multiline,
      n.color && t[`color${U(n.color)}`],
      n.fullWidth && t.fullWidth,
      n.hiddenLabel && t.hiddenLabel
    ];
  }, Hr = (e, t) => {
    const { ownerState: n } = e;
    return [
      t.input,
      n.size === "small" && t.inputSizeSmall,
      n.multiline && t.inputMultiline,
      n.type === "search" && t.inputTypeSearch,
      n.startAdornment && t.inputAdornedStart,
      n.endAdornment && t.inputAdornedEnd,
      n.hiddenLabel && t.inputHiddenLabel
    ];
  }, wb = (e) => {
    const { classes: t, color: n, disabled: o, error: r, endAdornment: a, focused: i, formControl: s, fullWidth: l, hiddenLabel: u, multiline: d, readOnly: p, size: h, startAdornment: v, type: m } = e, g = {
      root: [
        "root",
        `color${U(n)}`,
        o && "disabled",
        r && "error",
        l && "fullWidth",
        i && "focused",
        s && "formControl",
        h && h !== "medium" && `size${U(h)}`,
        d && "multiline",
        v && "adornedStart",
        a && "adornedEnd",
        u && "hiddenLabel",
        p && "readOnly"
      ],
      input: [
        "input",
        o && "disabled",
        m === "search" && "inputTypeSearch",
        d && "inputMultiline",
        h === "small" && "inputSizeSmall",
        u && "inputHiddenLabel",
        v && "inputAdornedStart",
        a && "inputAdornedEnd",
        p && "readOnly"
      ]
    };
    return Re(g, _b, t);
  }, Kr = Y("div", {
    name: "MuiInputBase",
    slot: "Root",
    overridesResolver: Wr
  })(({ theme: e, ownerState: t }) => f({}, e.typography.body1, {
    color: (e.vars || e).palette.text.primary,
    lineHeight: "1.4375em",
    boxSizing: "border-box",
    position: "relative",
    cursor: "text",
    display: "inline-flex",
    alignItems: "center",
    [`&.${Nn.disabled}`]: {
      color: (e.vars || e).palette.text.disabled,
      cursor: "default"
    }
  }, t.multiline && f({
    padding: "4px 0 5px"
  }, t.size === "small" && {
    paddingTop: 1
  }), t.fullWidth && {
    width: "100%"
  })), qr = Y("input", {
    name: "MuiInputBase",
    slot: "Input",
    overridesResolver: Hr
  })(({ theme: e, ownerState: t }) => {
    const n = e.palette.mode === "light", o = f({
      color: "currentColor"
    }, e.vars ? {
      opacity: e.vars.opacity.inputPlaceholder
    } : {
      opacity: n ? 0.42 : 0.5
    }, {
      transition: e.transitions.create("opacity", {
        duration: e.transitions.duration.shorter
      })
    }), r = {
      opacity: "0 !important"
    }, a = e.vars ? {
      opacity: e.vars.opacity.inputPlaceholder
    } : {
      opacity: n ? 0.42 : 0.5
    };
    return f({
      font: "inherit",
      letterSpacing: "inherit",
      color: "currentColor",
      padding: "4px 0 5px",
      border: 0,
      boxSizing: "content-box",
      background: "none",
      height: "1.4375em",
      margin: 0,
      WebkitTapHighlightColor: "transparent",
      display: "block",
      minWidth: 0,
      width: "100%",
      animationName: "mui-auto-fill-cancel",
      animationDuration: "10ms",
      "&::-webkit-input-placeholder": o,
      "&::-moz-placeholder": o,
      "&:-ms-input-placeholder": o,
      "&::-ms-input-placeholder": o,
      "&:focus": {
        outline: 0
      },
      "&:invalid": {
        boxShadow: "none"
      },
      "&::-webkit-search-decoration": {
        WebkitAppearance: "none"
      },
      [`label[data-shrink=false] + .${Nn.formControl} &`]: {
        "&::-webkit-input-placeholder": r,
        "&::-moz-placeholder": r,
        "&:-ms-input-placeholder": r,
        "&::-ms-input-placeholder": r,
        "&:focus::-webkit-input-placeholder": a,
        "&:focus::-moz-placeholder": a,
        "&:focus:-ms-input-placeholder": a,
        "&:focus::-ms-input-placeholder": a
      },
      [`&.${Nn.disabled}`]: {
        opacity: 1,
        WebkitTextFillColor: (e.vars || e).palette.text.disabled
      },
      "&:-webkit-autofill": {
        animationDuration: "5000s",
        animationName: "mui-auto-fill"
      }
    }, t.size === "small" && {
      paddingTop: 1
    }, t.multiline && {
      height: "auto",
      resize: "none",
      padding: 0,
      paddingTop: 0
    }, t.type === "search" && {
      MozAppearance: "textfield"
    });
  }), kb = c.jsx(Sb, {
    styles: {
      "@keyframes mui-auto-fill": {
        from: {
          display: "block"
        }
      },
      "@keyframes mui-auto-fill-cancel": {
        from: {
          display: "block"
        }
      }
    }
  }), Tb = At.forwardRef(function(t, n) {
    var o;
    const r = _e({
      props: t,
      name: "MuiInputBase"
    }), { "aria-describedby": a, autoComplete: i, autoFocus: s, className: l, components: u = {}, componentsProps: d = {}, defaultValue: p, disabled: h, disableInjectingGlobalStyles: v, endAdornment: m, fullWidth: g = false, id: _, inputComponent: y = "input", inputProps: S = {}, inputRef: b, maxRows: x, minRows: k, multiline: w = false, name: E, onBlur: T, onChange: N, onClick: A, onFocus: z, onKeyDown: D, onKeyUp: B, placeholder: j, readOnly: F, renderSuffix: K, rows: H, slotProps: W = {}, slots: re = {}, startAdornment: oe, type: pe = "text", value: $ } = r, L = ne(r, $b), I = S.value != null ? S.value : $, { current: X } = At.useRef(I != null), P = At.useRef(), Z = At.useCallback((ke) => {
    }, []), ee = Ye(P, b, S.ref, Z), [V, he] = At.useState(false), ae = mn(), se = Un({
      props: r,
      muiFormControl: ae,
      states: [
        "color",
        "disabled",
        "error",
        "hiddenLabel",
        "size",
        "required",
        "filled"
      ]
    });
    se.focused = ae ? ae.focused : V, At.useEffect(() => {
      !ae && h && V && (he(false), T && T());
    }, [
      ae,
      h,
      V,
      T
    ]);
    const te = ae && ae.onFilled, ge = ae && ae.onEmpty, Ce = At.useCallback((ke) => {
      hr(ke) ? te && te() : ge && ge();
    }, [
      te,
      ge
    ]);
    Ft(() => {
      X && Ce({
        value: I
      });
    }, [
      I,
      Ce,
      X
    ]);
    const Ve = (ke) => {
      if (se.disabled) {
        ke.stopPropagation();
        return;
      }
      z && z(ke), S.onFocus && S.onFocus(ke), ae && ae.onFocus ? ae.onFocus(ke) : he(true);
    }, Pe = (ke) => {
      T && T(ke), S.onBlur && S.onBlur(ke), ae && ae.onBlur ? ae.onBlur(ke) : he(false);
    }, et = (ke, ...ce) => {
      if (!X) {
        const Ct = ke.target || P.current;
        if (Ct == null)
          throw new Error(Bt(1));
        Ce({
          value: Ct.value
        });
      }
      S.onChange && S.onChange(ke, ...ce), N && N(ke, ...ce);
    };
    At.useEffect(() => {
      Ce(P.current);
    }, []);
    const ct = (ke) => {
      P.current && ke.currentTarget === ke.target && P.current.focus(), A && A(ke);
    };
    let Ze = y, Ie = S;
    w && Ze === "input" && (H ? Ie = f({
      type: void 0,
      minRows: H,
      maxRows: H
    }, Ie) : Ie = f({
      type: void 0,
      maxRows: x,
      minRows: k
    }, Ie), Ze = vb);
    const ht = (ke) => {
      Ce(ke.animationName === "mui-auto-fill-cancel" ? P.current : {
        value: "x"
      });
    };
    At.useEffect(() => {
      ae && ae.setAdornedStart(!!oe);
    }, [
      ae,
      oe
    ]);
    const Je = f({}, r, {
      color: se.color || "primary",
      disabled: se.disabled,
      endAdornment: m,
      error: se.error,
      focused: se.focused,
      formControl: ae,
      fullWidth: g,
      hiddenLabel: se.hiddenLabel,
      multiline: w,
      size: se.size,
      startAdornment: oe,
      type: pe
    }), we = wb(Je), nt = re.root || u.Root || Kr, Et = W.root || d.root || {}, _t = re.input || u.Input || qr;
    return Ie = f({}, Ie, (o = W.input) != null ? o : d.input), c.jsxs(At.Fragment, {
      children: [
        !v && kb,
        c.jsxs(nt, f({}, Et, !cr(nt) && {
          ownerState: f({}, Je, Et.ownerState)
        }, {
          ref: n,
          onClick: ct
        }, L, {
          className: ie(we.root, Et.className, l, F && "MuiInputBase-readOnly"),
          children: [
            oe,
            c.jsx(Ur.Provider, {
              value: null,
              children: c.jsx(_t, f({
                ownerState: Je,
                "aria-invalid": se.error,
                "aria-describedby": a,
                autoComplete: i,
                autoFocus: s,
                defaultValue: p,
                disabled: se.disabled,
                id: _,
                onAnimationStart: ht,
                name: E,
                placeholder: j,
                readOnly: F,
                required: se.required,
                rows: H,
                value: I,
                onKeyDown: D,
                onKeyUp: B,
                type: pe
              }, Ie, !cr(_t) && {
                as: Ze,
                ownerState: f({}, Je, Ie.ownerState)
              }, {
                ref: ee,
                className: ie(we.input, Ie.className, F && "MuiInputBase-readOnly"),
                onBlur: Pe,
                onChange: et,
                onFocus: Ve
              }))
            }),
            m,
            K ? K(f({}, se, {
              startAdornment: oe
            })) : null
          ]
        }))
      ]
    });
  }), Di = Tb;
  function Eb(e) {
    return xe("MuiInput", e);
  }
  const Ab = f({}, Nn, ye("MuiInput", [
    "root",
    "underline",
    "input"
  ])), Zn = Ab;
  function Pb(e) {
    return xe("MuiOutlinedInput", e);
  }
  const Ib = f({}, Nn, ye("MuiOutlinedInput", [
    "root",
    "notchedOutline",
    "input"
  ])), Wt = Ib;
  function Mb(e) {
    return xe("MuiFilledInput", e);
  }
  const Lb = f({}, Nn, ye("MuiFilledInput", [
    "root",
    "underline",
    "input"
  ])), an = Lb;
  await M("react");
  const Nb = It(c.jsx("path", {
    d: "M7 10l5 5 5-5z"
  }), "ArrowDropDown"), jb = [
    "addEndListener",
    "appear",
    "children",
    "easing",
    "in",
    "onEnter",
    "onEntered",
    "onEntering",
    "onExit",
    "onExited",
    "onExiting",
    "style",
    "timeout",
    "TransitionComponent"
  ], _a = await M("react"), Ob = {
    entering: {
      opacity: 1
    },
    entered: {
      opacity: 1
    }
  }, Bb = _a.forwardRef(function(t, n) {
    const o = Oi(), r = {
      enter: o.transitions.duration.enteringScreen,
      exit: o.transitions.duration.leavingScreen
    }, { addEndListener: a, appear: i = true, children: s, easing: l, in: u, onEnter: d, onEntered: p, onEntering: h, onExit: v, onExited: m, onExiting: g, style: _, timeout: y = r, TransitionComponent: S = Bi } = t, b = ne(t, jb), x = _a.useRef(null), k = Ye(x, Ro(s), n), w = (j) => (F) => {
      if (j) {
        const K = x.current;
        F === void 0 ? j(K) : j(K, F);
      }
    }, E = w(h), T = w((j, F) => {
      $u(j);
      const K = Ln({
        style: _,
        timeout: y,
        easing: l
      }, {
        mode: "enter"
      });
      j.style.webkitTransition = o.transitions.create("opacity", K), j.style.transition = o.transitions.create("opacity", K), d && d(j, F);
    }), N = w(p), A = w(g), z = w((j) => {
      const F = Ln({
        style: _,
        timeout: y,
        easing: l
      }, {
        mode: "exit"
      });
      j.style.webkitTransition = o.transitions.create("opacity", F), j.style.transition = o.transitions.create("opacity", F), v && v(j);
    }), D = w(m), B = (j) => {
      a && a(x.current, j);
    };
    return c.jsx(S, f({
      appear: i,
      in: u,
      nodeRef: x,
      onEnter: T,
      onEntered: N,
      onEntering: E,
      onExit: z,
      onExited: D,
      onExiting: A,
      addEndListener: B,
      timeout: y
    }, b, {
      children: (j, F) => _a.cloneElement(s, f({
        style: f({
          opacity: 0,
          visibility: j === "exited" && !u ? "hidden" : void 0
        }, Ob[j], _, s.props.style),
        ref: k
      }, F))
    }));
  }), zb = Bb;
  function Fb(e) {
    return xe("MuiBackdrop", e);
  }
  ye("MuiBackdrop", [
    "root",
    "invisible"
  ]);
  const Db = [
    "children",
    "className",
    "component",
    "components",
    "componentsProps",
    "invisible",
    "open",
    "slotProps",
    "slots",
    "TransitionComponent",
    "transitionDuration"
  ], Vb = await M("react"), Ub = (e) => {
    const { classes: t, invisible: n } = e;
    return Re({
      root: [
        "root",
        n && "invisible"
      ]
    }, Fb, t);
  }, Wb = Y("div", {
    name: "MuiBackdrop",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        n.invisible && t.invisible
      ];
    }
  })(({ ownerState: e }) => f({
    position: "fixed",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    right: 0,
    bottom: 0,
    top: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    WebkitTapHighlightColor: "transparent"
  }, e.invisible && {
    backgroundColor: "transparent"
  })), Hb = Vb.forwardRef(function(t, n) {
    var o, r, a;
    const i = _e({
      props: t,
      name: "MuiBackdrop"
    }), { children: s, className: l, component: u = "div", components: d = {}, componentsProps: p = {}, invisible: h = false, open: v, slotProps: m = {}, slots: g = {}, TransitionComponent: _ = zb, transitionDuration: y } = i, S = ne(i, Db), b = f({}, i, {
      component: u,
      invisible: h
    }), x = Ub(b), k = (o = m.root) != null ? o : p.root;
    return c.jsx(_, f({
      in: v,
      timeout: y
    }, S, {
      children: c.jsx(Wb, f({
        "aria-hidden": true
      }, k, {
        as: (r = (a = g.root) != null ? a : d.Root) != null ? r : u,
        className: ie(x.root, l, k == null ? void 0 : k.className),
        ownerState: f({}, b, k == null ? void 0 : k.ownerState),
        classes: x,
        ref: n,
        children: s
      }))
    }));
  }), Kb = Hb, qb = ye("MuiBox", [
    "root"
  ]), Gb = qb, Xb = Ni(), Yb = yh({
    themeId: In,
    defaultTheme: Xb,
    defaultClassName: Gb.root,
    generateClassName: ki.generate
  }), Se = Yb;
  function Zb(e) {
    return xe("MuiButton", e);
  }
  const Jb = ye("MuiButton", [
    "root",
    "text",
    "textInherit",
    "textPrimary",
    "textSecondary",
    "textSuccess",
    "textError",
    "textInfo",
    "textWarning",
    "outlined",
    "outlinedInherit",
    "outlinedPrimary",
    "outlinedSecondary",
    "outlinedSuccess",
    "outlinedError",
    "outlinedInfo",
    "outlinedWarning",
    "contained",
    "containedInherit",
    "containedPrimary",
    "containedSecondary",
    "containedSuccess",
    "containedError",
    "containedInfo",
    "containedWarning",
    "disableElevation",
    "focusVisible",
    "disabled",
    "colorInherit",
    "colorPrimary",
    "colorSecondary",
    "colorSuccess",
    "colorError",
    "colorInfo",
    "colorWarning",
    "textSizeSmall",
    "textSizeMedium",
    "textSizeLarge",
    "outlinedSizeSmall",
    "outlinedSizeMedium",
    "outlinedSizeLarge",
    "containedSizeSmall",
    "containedSizeMedium",
    "containedSizeLarge",
    "sizeMedium",
    "sizeSmall",
    "sizeLarge",
    "fullWidth",
    "startIcon",
    "endIcon",
    "icon",
    "iconSizeSmall",
    "iconSizeMedium",
    "iconSizeLarge"
  ]), Fo = Jb, Qb = await M("react"), e0 = Qb.createContext({}), t0 = e0, n0 = await M("react"), o0 = n0.createContext(void 0), r0 = o0, a0 = [
    "children",
    "color",
    "component",
    "className",
    "disabled",
    "disableElevation",
    "disableFocusRipple",
    "endIcon",
    "focusVisibleClassName",
    "fullWidth",
    "size",
    "startIcon",
    "type",
    "variant"
  ], Ca = await M("react"), i0 = (e) => {
    const { color: t, disableElevation: n, fullWidth: o, size: r, variant: a, classes: i } = e, s = {
      root: [
        "root",
        a,
        `${a}${U(t)}`,
        `size${U(r)}`,
        `${a}Size${U(r)}`,
        `color${U(t)}`,
        n && "disableElevation",
        o && "fullWidth"
      ],
      label: [
        "label"
      ],
      startIcon: [
        "icon",
        "startIcon",
        `iconSize${U(r)}`
      ],
      endIcon: [
        "icon",
        "endIcon",
        `iconSize${U(r)}`
      ]
    }, l = Re(s, Zb, i);
    return f({}, i, l);
  }, Eu = (e) => f({}, e.size === "small" && {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }, e.size === "medium" && {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }, e.size === "large" && {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }), s0 = Y(fr, {
    shouldForwardProp: (e) => Tt(e) || e === "classes",
    name: "MuiButton",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.variant],
        t[`${n.variant}${U(n.color)}`],
        t[`size${U(n.size)}`],
        t[`${n.variant}Size${U(n.size)}`],
        n.color === "inherit" && t.colorInherit,
        n.disableElevation && t.disableElevation,
        n.fullWidth && t.fullWidth
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var n, o;
    const r = e.palette.mode === "light" ? e.palette.grey[300] : e.palette.grey[800], a = e.palette.mode === "light" ? e.palette.grey.A100 : e.palette.grey[700];
    return f({}, e.typography.button, {
      minWidth: 64,
      padding: "6px 16px",
      borderRadius: (e.vars || e).shape.borderRadius,
      transition: e.transitions.create([
        "background-color",
        "box-shadow",
        "border-color",
        "color"
      ], {
        duration: e.transitions.duration.short
      }),
      "&:hover": f({
        textDecoration: "none",
        backgroundColor: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / ${e.vars.palette.action.hoverOpacity})` : Xe(e.palette.text.primary, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "text" && t.color !== "inherit" && {
        backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : Xe(e.palette[t.color].main, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "outlined" && t.color !== "inherit" && {
        border: `1px solid ${(e.vars || e).palette[t.color].main}`,
        backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : Xe(e.palette[t.color].main, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "contained" && {
        backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedHoverBg : a,
        boxShadow: (e.vars || e).shadows[4],
        "@media (hover: none)": {
          boxShadow: (e.vars || e).shadows[2],
          backgroundColor: (e.vars || e).palette.grey[300]
        }
      }, t.variant === "contained" && t.color !== "inherit" && {
        backgroundColor: (e.vars || e).palette[t.color].dark,
        "@media (hover: none)": {
          backgroundColor: (e.vars || e).palette[t.color].main
        }
      }),
      "&:active": f({}, t.variant === "contained" && {
        boxShadow: (e.vars || e).shadows[8]
      }),
      [`&.${Fo.focusVisible}`]: f({}, t.variant === "contained" && {
        boxShadow: (e.vars || e).shadows[6]
      }),
      [`&.${Fo.disabled}`]: f({
        color: (e.vars || e).palette.action.disabled
      }, t.variant === "outlined" && {
        border: `1px solid ${(e.vars || e).palette.action.disabledBackground}`
      }, t.variant === "contained" && {
        color: (e.vars || e).palette.action.disabled,
        boxShadow: (e.vars || e).shadows[0],
        backgroundColor: (e.vars || e).palette.action.disabledBackground
      })
    }, t.variant === "text" && {
      padding: "6px 8px"
    }, t.variant === "text" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].main
    }, t.variant === "outlined" && {
      padding: "5px 15px",
      border: "1px solid currentColor"
    }, t.variant === "outlined" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].main,
      border: e.vars ? `1px solid rgba(${e.vars.palette[t.color].mainChannel} / 0.5)` : `1px solid ${Xe(e.palette[t.color].main, 0.5)}`
    }, t.variant === "contained" && {
      color: e.vars ? e.vars.palette.text.primary : (n = (o = e.palette).getContrastText) == null ? void 0 : n.call(o, e.palette.grey[300]),
      backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedBg : r,
      boxShadow: (e.vars || e).shadows[2]
    }, t.variant === "contained" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].contrastText,
      backgroundColor: (e.vars || e).palette[t.color].main
    }, t.color === "inherit" && {
      color: "inherit",
      borderColor: "currentColor"
    }, t.size === "small" && t.variant === "text" && {
      padding: "4px 5px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "text" && {
      padding: "8px 11px",
      fontSize: e.typography.pxToRem(15)
    }, t.size === "small" && t.variant === "outlined" && {
      padding: "3px 9px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "outlined" && {
      padding: "7px 21px",
      fontSize: e.typography.pxToRem(15)
    }, t.size === "small" && t.variant === "contained" && {
      padding: "4px 10px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "contained" && {
      padding: "8px 22px",
      fontSize: e.typography.pxToRem(15)
    }, t.fullWidth && {
      width: "100%"
    });
  }, ({ ownerState: e }) => e.disableElevation && {
    boxShadow: "none",
    "&:hover": {
      boxShadow: "none"
    },
    [`&.${Fo.focusVisible}`]: {
      boxShadow: "none"
    },
    "&:active": {
      boxShadow: "none"
    },
    [`&.${Fo.disabled}`]: {
      boxShadow: "none"
    }
  }), l0 = Y("span", {
    name: "MuiButton",
    slot: "StartIcon",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.startIcon,
        t[`iconSize${U(n.size)}`]
      ];
    }
  })(({ ownerState: e }) => f({
    display: "inherit",
    marginRight: 8,
    marginLeft: -4
  }, e.size === "small" && {
    marginLeft: -2
  }, Eu(e))), c0 = Y("span", {
    name: "MuiButton",
    slot: "EndIcon",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.endIcon,
        t[`iconSize${U(n.size)}`]
      ];
    }
  })(({ ownerState: e }) => f({
    display: "inherit",
    marginRight: -4,
    marginLeft: 8
  }, e.size === "small" && {
    marginRight: -2
  }, Eu(e))), u0 = Ca.forwardRef(function(t, n) {
    const o = Ca.useContext(t0), r = Ca.useContext(r0), a = sr(o, t), i = _e({
      props: a,
      name: "MuiButton"
    }), { children: s, color: l = "primary", component: u = "button", className: d, disabled: p = false, disableElevation: h = false, disableFocusRipple: v = false, endIcon: m, focusVisibleClassName: g, fullWidth: _ = false, size: y = "medium", startIcon: S, type: b, variant: x = "text" } = i, k = ne(i, a0), w = f({}, i, {
      color: l,
      component: u,
      disabled: p,
      disableElevation: h,
      disableFocusRipple: v,
      fullWidth: _,
      size: y,
      type: b,
      variant: x
    }), E = i0(w), T = S && c.jsx(l0, {
      className: E.startIcon,
      ownerState: w,
      children: S
    }), N = m && c.jsx(c0, {
      className: E.endIcon,
      ownerState: w,
      children: m
    }), A = r || "";
    return c.jsxs(s0, f({
      ownerState: w,
      className: ie(o.className, E.root, d, A),
      component: u,
      disabled: p,
      focusRipple: !v,
      focusVisibleClassName: ie(E.focusVisible, g),
      ref: n,
      type: b
    }, k, {
      classes: E,
      children: [
        T,
        s,
        N
      ]
    }));
  }), yt = u0;
  function d0(e) {
    return xe("MuiCircularProgress", e);
  }
  ye("MuiCircularProgress", [
    "root",
    "determinate",
    "indeterminate",
    "colorPrimary",
    "colorSecondary",
    "svg",
    "circle",
    "circleDeterminate",
    "circleIndeterminate",
    "circleDisableShrink"
  ]);
  const p0 = [
    "className",
    "color",
    "disableShrink",
    "size",
    "style",
    "thickness",
    "value",
    "variant"
  ];
  let Gr = (e) => e, xl, Sl, Rl, _l;
  const f0 = await M("react"), Ht = 44, h0 = en(xl || (xl = Gr`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`)), m0 = en(Sl || (Sl = Gr`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`)), g0 = (e) => {
    const { classes: t, variant: n, color: o, disableShrink: r } = e, a = {
      root: [
        "root",
        n,
        `color${U(o)}`
      ],
      svg: [
        "svg"
      ],
      circle: [
        "circle",
        `circle${U(n)}`,
        r && "circleDisableShrink"
      ]
    };
    return Re(a, d0, t);
  }, v0 = Y("span", {
    name: "MuiCircularProgress",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.variant],
        t[`color${U(n.color)}`]
      ];
    }
  })(({ ownerState: e, theme: t }) => f({
    display: "inline-block"
  }, e.variant === "determinate" && {
    transition: t.transitions.create("transform")
  }, e.color !== "inherit" && {
    color: (t.vars || t).palette[e.color].main
  }), ({ ownerState: e }) => e.variant === "indeterminate" && go(Rl || (Rl = Gr`
      animation: ${0} 1.4s linear infinite;
    `), h0)), b0 = Y("svg", {
    name: "MuiCircularProgress",
    slot: "Svg",
    overridesResolver: (e, t) => t.svg
  })({
    display: "block"
  }), y0 = Y("circle", {
    name: "MuiCircularProgress",
    slot: "Circle",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.circle,
        t[`circle${U(n.variant)}`],
        n.disableShrink && t.circleDisableShrink
      ];
    }
  })(({ ownerState: e, theme: t }) => f({
    stroke: "currentColor"
  }, e.variant === "determinate" && {
    transition: t.transitions.create("stroke-dashoffset")
  }, e.variant === "indeterminate" && {
    strokeDasharray: "80px, 200px",
    strokeDashoffset: 0
  }), ({ ownerState: e }) => e.variant === "indeterminate" && !e.disableShrink && go(_l || (_l = Gr`
      animation: ${0} 1.4s ease-in-out infinite;
    `), m0)), x0 = f0.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiCircularProgress"
    }), { className: r, color: a = "primary", disableShrink: i = false, size: s = 40, style: l, thickness: u = 3.6, value: d = 0, variant: p = "indeterminate" } = o, h = ne(o, p0), v = f({}, o, {
      color: a,
      disableShrink: i,
      size: s,
      thickness: u,
      value: d,
      variant: p
    }), m = g0(v), g = {}, _ = {}, y = {};
    if (p === "determinate") {
      const S = 2 * Math.PI * ((Ht - u) / 2);
      g.strokeDasharray = S.toFixed(3), y["aria-valuenow"] = Math.round(d), g.strokeDashoffset = `${((100 - d) / 100 * S).toFixed(3)}px`, _.transform = "rotate(-90deg)";
    }
    return c.jsx(v0, f({
      className: ie(m.root, r),
      style: f({
        width: s,
        height: s
      }, _, l),
      ownerState: v,
      ref: n,
      role: "progressbar"
    }, y, h, {
      children: c.jsx(b0, {
        className: m.svg,
        ownerState: v,
        viewBox: `${Ht / 2} ${Ht / 2} ${Ht} ${Ht}`,
        children: c.jsx(y0, {
          className: m.circle,
          style: g,
          ownerState: v,
          cx: Ht,
          cy: Ht,
          r: (Ht - u) / 2,
          fill: "none",
          strokeWidth: u
        })
      })
    }));
  }), An = x0;
  function S0(e) {
    const t = at(e);
    return t.body === e ? Qt(e).innerWidth > t.documentElement.clientWidth : e.scrollHeight > e.clientHeight;
  }
  function uo(e, t) {
    t ? e.setAttribute("aria-hidden", "true") : e.removeAttribute("aria-hidden");
  }
  function Cl(e) {
    return parseInt(Qt(e).getComputedStyle(e).paddingRight, 10) || 0;
  }
  function R0(e) {
    const n = [
      "TEMPLATE",
      "SCRIPT",
      "STYLE",
      "LINK",
      "MAP",
      "META",
      "NOSCRIPT",
      "PICTURE",
      "COL",
      "COLGROUP",
      "PARAM",
      "SLOT",
      "SOURCE",
      "TRACK"
    ].indexOf(e.tagName) !== -1, o = e.tagName === "INPUT" && e.getAttribute("type") === "hidden";
    return n || o;
  }
  function $l(e, t, n, o, r) {
    const a = [
      t,
      n,
      ...o
    ];
    [].forEach.call(e.children, (i) => {
      const s = a.indexOf(i) === -1, l = !R0(i);
      s && l && uo(i, r);
    });
  }
  function $a(e, t) {
    let n = -1;
    return e.some((o, r) => t(o) ? (n = r, true) : false), n;
  }
  function _0(e, t) {
    const n = [], o = e.container;
    if (!t.disableScrollLock) {
      if (S0(o)) {
        const i = ou(at(o));
        n.push({
          value: o.style.paddingRight,
          property: "padding-right",
          el: o
        }), o.style.paddingRight = `${Cl(o) + i}px`;
        const s = at(o).querySelectorAll(".mui-fixed");
        [].forEach.call(s, (l) => {
          n.push({
            value: l.style.paddingRight,
            property: "padding-right",
            el: l
          }), l.style.paddingRight = `${Cl(l) + i}px`;
        });
      }
      let a;
      if (o.parentNode instanceof DocumentFragment)
        a = at(o).body;
      else {
        const i = o.parentElement, s = Qt(o);
        a = (i == null ? void 0 : i.nodeName) === "HTML" && s.getComputedStyle(i).overflowY === "scroll" ? i : o;
      }
      n.push({
        value: a.style.overflow,
        property: "overflow",
        el: a
      }, {
        value: a.style.overflowX,
        property: "overflow-x",
        el: a
      }, {
        value: a.style.overflowY,
        property: "overflow-y",
        el: a
      }), a.style.overflow = "hidden";
    }
    return () => {
      n.forEach(({ value: a, el: i, property: s }) => {
        a ? i.style.setProperty(s, a) : i.style.removeProperty(s);
      });
    };
  }
  function C0(e) {
    const t = [];
    return [].forEach.call(e.children, (n) => {
      n.getAttribute("aria-hidden") === "true" && t.push(n);
    }), t;
  }
  class $0 {
    constructor() {
      this.containers = void 0, this.modals = void 0, this.modals = [], this.containers = [];
    }
    add(t, n) {
      let o = this.modals.indexOf(t);
      if (o !== -1)
        return o;
      o = this.modals.length, this.modals.push(t), t.modalRef && uo(t.modalRef, false);
      const r = C0(n);
      $l(n, t.mount, t.modalRef, r, true);
      const a = $a(this.containers, (i) => i.container === n);
      return a !== -1 ? (this.containers[a].modals.push(t), o) : (this.containers.push({
        modals: [
          t
        ],
        container: n,
        restore: null,
        hiddenSiblings: r
      }), o);
    }
    mount(t, n) {
      const o = $a(this.containers, (a) => a.modals.indexOf(t) !== -1), r = this.containers[o];
      r.restore || (r.restore = _0(r, n));
    }
    remove(t, n = true) {
      const o = this.modals.indexOf(t);
      if (o === -1)
        return o;
      const r = $a(this.containers, (i) => i.modals.indexOf(t) !== -1), a = this.containers[r];
      if (a.modals.splice(a.modals.indexOf(t), 1), this.modals.splice(o, 1), a.modals.length === 0)
        a.restore && a.restore(), t.modalRef && uo(t.modalRef, n), $l(a.container, t.mount, t.modalRef, a.hiddenSiblings, false), this.containers.splice(r, 1);
      else {
        const i = a.modals[a.modals.length - 1];
        i.modalRef && uo(i.modalRef, false);
      }
      return o;
    }
    isTopModal(t) {
      return this.modals.length > 0 && this.modals[this.modals.length - 1] === t;
    }
  }
  const dt = await M("react"), w0 = [
    "input",
    "select",
    "textarea",
    "a[href]",
    "button",
    "[tabindex]",
    "audio[controls]",
    "video[controls]",
    '[contenteditable]:not([contenteditable="false"])'
  ].join(",");
  function k0(e) {
    const t = parseInt(e.getAttribute("tabindex") || "", 10);
    return Number.isNaN(t) ? e.contentEditable === "true" || (e.nodeName === "AUDIO" || e.nodeName === "VIDEO" || e.nodeName === "DETAILS") && e.getAttribute("tabindex") === null ? 0 : e.tabIndex : t;
  }
  function T0(e) {
    if (e.tagName !== "INPUT" || e.type !== "radio" || !e.name)
      return false;
    const t = (o) => e.ownerDocument.querySelector(`input[type="radio"]${o}`);
    let n = t(`[name="${e.name}"]:checked`);
    return n || (n = t(`[name="${e.name}"]`)), n !== e;
  }
  function E0(e) {
    return !(e.disabled || e.tagName === "INPUT" && e.type === "hidden" || T0(e));
  }
  function A0(e) {
    const t = [], n = [];
    return Array.from(e.querySelectorAll(w0)).forEach((o, r) => {
      const a = k0(o);
      a === -1 || !E0(o) || (a === 0 ? t.push(o) : n.push({
        documentOrder: r,
        tabIndex: a,
        node: o
      }));
    }), n.sort((o, r) => o.tabIndex === r.tabIndex ? o.documentOrder - r.documentOrder : o.tabIndex - r.tabIndex).map((o) => o.node).concat(t);
  }
  function P0() {
    return true;
  }
  function I0(e) {
    const { children: t, disableAutoFocus: n = false, disableEnforceFocus: o = false, disableRestoreFocus: r = false, getTabbable: a = A0, isEnabled: i = P0, open: s } = e, l = dt.useRef(false), u = dt.useRef(null), d = dt.useRef(null), p = dt.useRef(null), h = dt.useRef(null), v = dt.useRef(false), m = dt.useRef(null), g = Ye(Ro(t), m), _ = dt.useRef(null);
    dt.useEffect(() => {
      !s || !m.current || (v.current = !n);
    }, [
      n,
      s
    ]), dt.useEffect(() => {
      if (!s || !m.current)
        return;
      const b = at(m.current);
      return m.current.contains(b.activeElement) || (m.current.hasAttribute("tabIndex") || m.current.setAttribute("tabIndex", "-1"), v.current && m.current.focus()), () => {
        r || (p.current && p.current.focus && (l.current = true, p.current.focus()), p.current = null);
      };
    }, [
      s
    ]), dt.useEffect(() => {
      if (!s || !m.current)
        return;
      const b = at(m.current), x = (E) => {
        _.current = E, !(o || !i() || E.key !== "Tab") && b.activeElement === m.current && E.shiftKey && (l.current = true, d.current && d.current.focus());
      }, k = () => {
        const E = m.current;
        if (E === null)
          return;
        if (!b.hasFocus() || !i() || l.current) {
          l.current = false;
          return;
        }
        if (E.contains(b.activeElement) || o && b.activeElement !== u.current && b.activeElement !== d.current)
          return;
        if (b.activeElement !== h.current)
          h.current = null;
        else if (h.current !== null)
          return;
        if (!v.current)
          return;
        let T = [];
        if ((b.activeElement === u.current || b.activeElement === d.current) && (T = a(m.current)), T.length > 0) {
          var N, A;
          const z = !!((N = _.current) != null && N.shiftKey && ((A = _.current) == null ? void 0 : A.key) === "Tab"), D = T[0], B = T[T.length - 1];
          typeof D != "string" && typeof B != "string" && (z ? B.focus() : D.focus());
        } else
          E.focus();
      };
      b.addEventListener("focusin", k), b.addEventListener("keydown", x, true);
      const w = setInterval(() => {
        b.activeElement && b.activeElement.tagName === "BODY" && k();
      }, 50);
      return () => {
        clearInterval(w), b.removeEventListener("focusin", k), b.removeEventListener("keydown", x, true);
      };
    }, [
      n,
      o,
      r,
      i,
      s,
      a
    ]);
    const y = (b) => {
      p.current === null && (p.current = b.relatedTarget), v.current = true, h.current = b.target;
      const x = t.props.onFocus;
      x && x(b);
    }, S = (b) => {
      p.current === null && (p.current = b.relatedTarget), v.current = true;
    };
    return c.jsxs(dt.Fragment, {
      children: [
        c.jsx("div", {
          tabIndex: s ? 0 : -1,
          onFocus: S,
          ref: u,
          "data-testid": "sentinelStart"
        }),
        dt.cloneElement(t, {
          ref: g,
          onFocus: y
        }),
        c.jsx("div", {
          tabIndex: s ? 0 : -1,
          onFocus: S,
          ref: d,
          "data-testid": "sentinelEnd"
        })
      ]
    });
  }
  const Kt = await M("react");
  function M0(e) {
    return typeof e == "function" ? e() : e;
  }
  function L0(e) {
    return e ? e.props.hasOwnProperty("in") : false;
  }
  const N0 = new $0();
  function j0(e) {
    const { container: t, disableEscapeKeyDown: n = false, disableScrollLock: o = false, manager: r = N0, closeAfterTransition: a = false, onTransitionEnter: i, onTransitionExited: s, children: l, onClose: u, open: d, rootRef: p } = e, h = Kt.useRef({}), v = Kt.useRef(null), m = Kt.useRef(null), g = Ye(m, p), [_, y] = Kt.useState(!d), S = L0(l);
    let b = true;
    (e["aria-hidden"] === "false" || e["aria-hidden"] === false) && (b = false);
    const x = () => at(v.current), k = () => (h.current.modalRef = m.current, h.current.mount = v.current, h.current), w = () => {
      r.mount(k(), {
        disableScrollLock: o
      }), m.current && (m.current.scrollTop = 0);
    }, E = Yt(() => {
      const K = M0(t) || x().body;
      r.add(k(), K), m.current && w();
    }), T = Kt.useCallback(() => r.isTopModal(k()), [
      r
    ]), N = Yt((K) => {
      v.current = K, K && (d && T() ? w() : m.current && uo(m.current, b));
    }), A = Kt.useCallback(() => {
      r.remove(k(), b);
    }, [
      b,
      r
    ]);
    Kt.useEffect(() => () => {
      A();
    }, [
      A
    ]), Kt.useEffect(() => {
      d ? E() : (!S || !a) && A();
    }, [
      d,
      A,
      S,
      a,
      E
    ]);
    const z = (K) => (H) => {
      var W;
      (W = K.onKeyDown) == null || W.call(K, H), !(H.key !== "Escape" || H.which === 229 || !T()) && (n || (H.stopPropagation(), u && u(H, "escapeKeyDown")));
    }, D = (K) => (H) => {
      var W;
      (W = K.onClick) == null || W.call(K, H), H.target === H.currentTarget && u && u(H, "backdropClick");
    };
    return {
      getRootProps: (K = {}) => {
        const H = au(e);
        delete H.onTransitionEnter, delete H.onTransitionExited;
        const W = f({}, H, K);
        return f({
          role: "presentation"
        }, W, {
          onKeyDown: z(W),
          ref: g
        });
      },
      getBackdropProps: (K = {}) => {
        const H = K;
        return f({
          "aria-hidden": true
        }, H, {
          onClick: D(H),
          open: d
        });
      },
      getTransitionProps: () => {
        const K = () => {
          y(false), i && i();
        }, H = () => {
          y(true), s && s(), a && A();
        };
        return {
          onEnter: Ga(K, l == null ? void 0 : l.props.onEnter),
          onExited: Ga(H, l == null ? void 0 : l.props.onExited)
        };
      },
      rootRef: g,
      portalRef: N,
      isTopModal: T,
      exited: _,
      hasTransition: S
    };
  }
  function O0(e) {
    return xe("MuiModal", e);
  }
  ye("MuiModal", [
    "root",
    "hidden",
    "backdrop"
  ]);
  const B0 = [
    "BackdropComponent",
    "BackdropProps",
    "classes",
    "className",
    "closeAfterTransition",
    "children",
    "container",
    "component",
    "components",
    "componentsProps",
    "disableAutoFocus",
    "disableEnforceFocus",
    "disableEscapeKeyDown",
    "disablePortal",
    "disableRestoreFocus",
    "disableScrollLock",
    "hideBackdrop",
    "keepMounted",
    "onBackdropClick",
    "onClose",
    "onTransitionEnter",
    "onTransitionExited",
    "open",
    "slotProps",
    "slots",
    "theme"
  ], wl = await M("react"), z0 = (e) => {
    const { open: t, exited: n, classes: o } = e;
    return Re({
      root: [
        "root",
        !t && n && "hidden"
      ],
      backdrop: [
        "backdrop"
      ]
    }, O0, o);
  }, F0 = Y("div", {
    name: "MuiModal",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        !n.open && n.exited && t.hidden
      ];
    }
  })(({ theme: e, ownerState: t }) => f({
    position: "fixed",
    zIndex: (e.vars || e).zIndex.modal,
    right: 0,
    bottom: 0,
    top: 0,
    left: 0
  }, !t.open && t.exited && {
    visibility: "hidden"
  })), D0 = Y(Kb, {
    name: "MuiModal",
    slot: "Backdrop",
    overridesResolver: (e, t) => t.backdrop
  })({
    zIndex: -1
  }), V0 = wl.forwardRef(function(t, n) {
    var o, r, a, i, s, l;
    const u = _e({
      name: "MuiModal",
      props: t
    }), { BackdropComponent: d = D0, BackdropProps: p, className: h, closeAfterTransition: v = false, children: m, container: g, component: _, components: y = {}, componentsProps: S = {}, disableAutoFocus: b = false, disableEnforceFocus: x = false, disableEscapeKeyDown: k = false, disablePortal: w = false, disableRestoreFocus: E = false, disableScrollLock: T = false, hideBackdrop: N = false, keepMounted: A = false, onBackdropClick: z, open: D, slotProps: B, slots: j } = u, F = ne(u, B0), K = f({}, u, {
      closeAfterTransition: v,
      disableAutoFocus: b,
      disableEnforceFocus: x,
      disableEscapeKeyDown: k,
      disablePortal: w,
      disableRestoreFocus: E,
      disableScrollLock: T,
      hideBackdrop: N,
      keepMounted: A
    }), { getRootProps: H, getBackdropProps: W, getTransitionProps: re, portalRef: oe, isTopModal: pe, exited: $, hasTransition: L } = j0(f({}, K, {
      rootRef: n
    })), I = f({}, K, {
      exited: $
    }), X = z0(I), P = {};
    if (m.props.tabIndex === void 0 && (P.tabIndex = "-1"), L) {
      const { onEnter: te, onExited: ge } = re();
      P.onEnter = te, P.onExited = ge;
    }
    const Z = (o = (r = j == null ? void 0 : j.root) != null ? r : y.Root) != null ? o : F0, ee = (a = (i = j == null ? void 0 : j.backdrop) != null ? i : y.Backdrop) != null ? a : d, V = (s = B == null ? void 0 : B.root) != null ? s : S.root, he = (l = B == null ? void 0 : B.backdrop) != null ? l : S.backdrop, ae = Mn({
      elementType: Z,
      externalSlotProps: V,
      externalForwardedProps: F,
      getSlotProps: H,
      additionalProps: {
        ref: n,
        as: _
      },
      ownerState: I,
      className: ie(h, V == null ? void 0 : V.className, X == null ? void 0 : X.root, !I.open && I.exited && (X == null ? void 0 : X.hidden))
    }), se = Mn({
      elementType: ee,
      externalSlotProps: he,
      additionalProps: p,
      getSlotProps: (te) => W(f({}, te, {
        onClick: (ge) => {
          z && z(ge), te != null && te.onClick && te.onClick(ge);
        }
      })),
      className: ie(he == null ? void 0 : he.className, p == null ? void 0 : p.className, X == null ? void 0 : X.backdrop),
      ownerState: I
    });
    return !A && !D && (!L || $) ? null : c.jsx(ob, {
      ref: oe,
      container: g,
      disablePortal: w,
      children: c.jsxs(Z, f({}, ae, {
        children: [
          !N && d ? c.jsx(ee, f({}, se)) : null,
          c.jsx(I0, {
            disableEnforceFocus: x,
            disableAutoFocus: b,
            disableRestoreFocus: E,
            isEnabled: pe,
            open: D,
            children: wl.cloneElement(m, P)
          })
        ]
      }))
    });
  }), U0 = V0, W0 = [
    "disableUnderline",
    "components",
    "componentsProps",
    "fullWidth",
    "hiddenLabel",
    "inputComponent",
    "multiline",
    "slotProps",
    "slots",
    "type"
  ], H0 = await M("react"), K0 = (e) => {
    const { classes: t, disableUnderline: n } = e, r = Re({
      root: [
        "root",
        !n && "underline"
      ],
      input: [
        "input"
      ]
    }, Mb, t);
    return f({}, t, r);
  }, q0 = Y(Kr, {
    shouldForwardProp: (e) => Tt(e) || e === "classes",
    name: "MuiFilledInput",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        ...Wr(e, t),
        !n.disableUnderline && t.underline
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var n;
    const o = e.palette.mode === "light", r = o ? "rgba(0, 0, 0, 0.42)" : "rgba(255, 255, 255, 0.7)", a = o ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.09)", i = o ? "rgba(0, 0, 0, 0.09)" : "rgba(255, 255, 255, 0.13)", s = o ? "rgba(0, 0, 0, 0.12)" : "rgba(255, 255, 255, 0.12)";
    return f({
      position: "relative",
      backgroundColor: e.vars ? e.vars.palette.FilledInput.bg : a,
      borderTopLeftRadius: (e.vars || e).shape.borderRadius,
      borderTopRightRadius: (e.vars || e).shape.borderRadius,
      transition: e.transitions.create("background-color", {
        duration: e.transitions.duration.shorter,
        easing: e.transitions.easing.easeOut
      }),
      "&:hover": {
        backgroundColor: e.vars ? e.vars.palette.FilledInput.hoverBg : i,
        "@media (hover: none)": {
          backgroundColor: e.vars ? e.vars.palette.FilledInput.bg : a
        }
      },
      [`&.${an.focused}`]: {
        backgroundColor: e.vars ? e.vars.palette.FilledInput.bg : a
      },
      [`&.${an.disabled}`]: {
        backgroundColor: e.vars ? e.vars.palette.FilledInput.disabledBg : s
      }
    }, !t.disableUnderline && {
      "&::after": {
        borderBottom: `2px solid ${(n = (e.vars || e).palette[t.color || "primary"]) == null ? void 0 : n.main}`,
        left: 0,
        bottom: 0,
        content: '""',
        position: "absolute",
        right: 0,
        transform: "scaleX(0)",
        transition: e.transitions.create("transform", {
          duration: e.transitions.duration.shorter,
          easing: e.transitions.easing.easeOut
        }),
        pointerEvents: "none"
      },
      [`&.${an.focused}:after`]: {
        transform: "scaleX(1) translateX(0)"
      },
      [`&.${an.error}`]: {
        "&::before, &::after": {
          borderBottomColor: (e.vars || e).palette.error.main
        }
      },
      "&::before": {
        borderBottom: `1px solid ${e.vars ? `rgba(${e.vars.palette.common.onBackgroundChannel} / ${e.vars.opacity.inputUnderline})` : r}`,
        left: 0,
        bottom: 0,
        content: '"\\00a0"',
        position: "absolute",
        right: 0,
        transition: e.transitions.create("border-bottom-color", {
          duration: e.transitions.duration.shorter
        }),
        pointerEvents: "none"
      },
      [`&:hover:not(.${an.disabled}, .${an.error}):before`]: {
        borderBottom: `1px solid ${(e.vars || e).palette.text.primary}`
      },
      [`&.${an.disabled}:before`]: {
        borderBottomStyle: "dotted"
      }
    }, t.startAdornment && {
      paddingLeft: 12
    }, t.endAdornment && {
      paddingRight: 12
    }, t.multiline && f({
      padding: "25px 12px 8px"
    }, t.size === "small" && {
      paddingTop: 21,
      paddingBottom: 4
    }, t.hiddenLabel && {
      paddingTop: 16,
      paddingBottom: 17
    }, t.hiddenLabel && t.size === "small" && {
      paddingTop: 8,
      paddingBottom: 9
    }));
  }), G0 = Y(qr, {
    name: "MuiFilledInput",
    slot: "Input",
    overridesResolver: Hr
  })(({ theme: e, ownerState: t }) => f({
    paddingTop: 25,
    paddingRight: 12,
    paddingBottom: 8,
    paddingLeft: 12
  }, !e.vars && {
    "&:-webkit-autofill": {
      WebkitBoxShadow: e.palette.mode === "light" ? null : "0 0 0 100px #266798 inset",
      WebkitTextFillColor: e.palette.mode === "light" ? null : "#fff",
      caretColor: e.palette.mode === "light" ? null : "#fff",
      borderTopLeftRadius: "inherit",
      borderTopRightRadius: "inherit"
    }
  }, e.vars && {
    "&:-webkit-autofill": {
      borderTopLeftRadius: "inherit",
      borderTopRightRadius: "inherit"
    },
    [e.getColorSchemeSelector("dark")]: {
      "&:-webkit-autofill": {
        WebkitBoxShadow: "0 0 0 100px #266798 inset",
        WebkitTextFillColor: "#fff",
        caretColor: "#fff"
      }
    }
  }, t.size === "small" && {
    paddingTop: 21,
    paddingBottom: 4
  }, t.hiddenLabel && {
    paddingTop: 16,
    paddingBottom: 17
  }, t.startAdornment && {
    paddingLeft: 0
  }, t.endAdornment && {
    paddingRight: 0
  }, t.hiddenLabel && t.size === "small" && {
    paddingTop: 8,
    paddingBottom: 9
  }, t.multiline && {
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0
  })), Au = H0.forwardRef(function(t, n) {
    var o, r, a, i;
    const s = _e({
      props: t,
      name: "MuiFilledInput"
    }), { components: l = {}, componentsProps: u, fullWidth: d = false, inputComponent: p = "input", multiline: h = false, slotProps: v, slots: m = {}, type: g = "text" } = s, _ = ne(s, W0), y = f({}, s, {
      fullWidth: d,
      inputComponent: p,
      multiline: h,
      type: g
    }), S = K0(s), b = {
      root: {
        ownerState: y
      },
      input: {
        ownerState: y
      }
    }, x = v ?? u ? ft(b, v ?? u) : b, k = (o = (r = m.root) != null ? r : l.Root) != null ? o : q0, w = (a = (i = m.input) != null ? i : l.Input) != null ? a : G0;
    return c.jsx(Di, f({
      slots: {
        root: k,
        input: w
      },
      componentsProps: x,
      fullWidth: d,
      inputComponent: p,
      multiline: h,
      ref: n,
      type: g
    }, _, {
      classes: S
    }));
  });
  Au.muiName = "Input";
  const Pu = Au;
  function X0(e) {
    return xe("MuiFormControl", e);
  }
  ye("MuiFormControl", [
    "root",
    "marginNone",
    "marginNormal",
    "marginDense",
    "fullWidth",
    "disabled"
  ]);
  const Y0 = [
    "children",
    "className",
    "color",
    "component",
    "disabled",
    "error",
    "focused",
    "fullWidth",
    "hiddenLabel",
    "margin",
    "required",
    "size",
    "variant"
  ], sn = await M("react"), Z0 = (e) => {
    const { classes: t, margin: n, fullWidth: o } = e, r = {
      root: [
        "root",
        n !== "none" && `margin${U(n)}`,
        o && "fullWidth"
      ]
    };
    return Re(r, X0, t);
  }, J0 = Y("div", {
    name: "MuiFormControl",
    slot: "Root",
    overridesResolver: ({ ownerState: e }, t) => f({}, t.root, t[`margin${U(e.margin)}`], e.fullWidth && t.fullWidth)
  })(({ ownerState: e }) => f({
    display: "inline-flex",
    flexDirection: "column",
    position: "relative",
    minWidth: 0,
    padding: 0,
    margin: 0,
    border: 0,
    verticalAlign: "top"
  }, e.margin === "normal" && {
    marginTop: 16,
    marginBottom: 8
  }, e.margin === "dense" && {
    marginTop: 8,
    marginBottom: 4
  }, e.fullWidth && {
    width: "100%"
  })), Q0 = sn.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiFormControl"
    }), { children: r, className: a, color: i = "primary", component: s = "div", disabled: l = false, error: u = false, focused: d, fullWidth: p = false, hiddenLabel: h = false, margin: v = "none", required: m = false, size: g = "medium", variant: _ = "outlined" } = o, y = ne(o, Y0), S = f({}, o, {
      color: i,
      component: s,
      disabled: l,
      error: u,
      fullWidth: p,
      hiddenLabel: h,
      margin: v,
      required: m,
      size: g,
      variant: _
    }), b = Z0(S), [x, k] = sn.useState(() => {
      let B = false;
      return r && sn.Children.forEach(r, (j) => {
        if (!Qo(j, [
          "Input",
          "Select"
        ]))
          return;
        const F = Qo(j, [
          "Select"
        ]) ? j.props.input : j;
        F && Rb(F.props) && (B = true);
      }), B;
    }), [w, E] = sn.useState(() => {
      let B = false;
      return r && sn.Children.forEach(r, (j) => {
        Qo(j, [
          "Input",
          "Select"
        ]) && (hr(j.props, true) || hr(j.props.inputProps, true)) && (B = true);
      }), B;
    }), [T, N] = sn.useState(false);
    l && T && N(false);
    const A = d !== void 0 && !l ? d : T;
    let z;
    const D = sn.useMemo(() => ({
      adornedStart: x,
      setAdornedStart: k,
      color: i,
      disabled: l,
      error: u,
      filled: w,
      focused: A,
      fullWidth: p,
      hiddenLabel: h,
      size: g,
      onBlur: () => {
        N(false);
      },
      onEmpty: () => {
        E(false);
      },
      onFilled: () => {
        E(true);
      },
      onFocus: () => {
        N(true);
      },
      registerEffect: z,
      required: m,
      variant: _
    }), [
      x,
      i,
      l,
      u,
      w,
      A,
      p,
      h,
      z,
      m,
      g,
      _
    ]);
    return c.jsx(Ur.Provider, {
      value: D,
      children: c.jsx(J0, f({
        as: s,
        ownerState: S,
        className: ie(b.root, a),
        ref: n
      }, y, {
        children: r
      }))
    });
  }), ey = Q0;
  function ty(e) {
    return xe("MuiFormHelperText", e);
  }
  const ny = ye("MuiFormHelperText", [
    "root",
    "error",
    "disabled",
    "sizeSmall",
    "sizeMedium",
    "contained",
    "focused",
    "filled",
    "required"
  ]), kl = ny;
  var Tl;
  const oy = [
    "children",
    "className",
    "component",
    "disabled",
    "error",
    "filled",
    "focused",
    "margin",
    "required",
    "variant"
  ], ry = await M("react"), ay = (e) => {
    const { classes: t, contained: n, size: o, disabled: r, error: a, filled: i, focused: s, required: l } = e, u = {
      root: [
        "root",
        r && "disabled",
        a && "error",
        o && `size${U(o)}`,
        n && "contained",
        s && "focused",
        i && "filled",
        l && "required"
      ]
    };
    return Re(u, ty, t);
  }, iy = Y("p", {
    name: "MuiFormHelperText",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        n.size && t[`size${U(n.size)}`],
        n.contained && t.contained,
        n.filled && t.filled
      ];
    }
  })(({ theme: e, ownerState: t }) => f({
    color: (e.vars || e).palette.text.secondary
  }, e.typography.caption, {
    textAlign: "left",
    marginTop: 3,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    [`&.${kl.disabled}`]: {
      color: (e.vars || e).palette.text.disabled
    },
    [`&.${kl.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  }, t.size === "small" && {
    marginTop: 4
  }, t.contained && {
    marginLeft: 14,
    marginRight: 14
  })), sy = ry.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiFormHelperText"
    }), { children: r, className: a, component: i = "p" } = o, s = ne(o, oy), l = mn(), u = Un({
      props: o,
      muiFormControl: l,
      states: [
        "variant",
        "size",
        "disabled",
        "error",
        "filled",
        "focused",
        "required"
      ]
    }), d = f({}, o, {
      component: i,
      contained: u.variant === "filled" || u.variant === "outlined",
      variant: u.variant,
      size: u.size,
      disabled: u.disabled,
      error: u.error,
      filled: u.filled,
      focused: u.focused,
      required: u.required
    }), p = ay(d);
    return c.jsx(iy, f({
      as: i,
      ownerState: d,
      className: ie(p.root, a),
      ref: n
    }, s, {
      children: r === " " ? Tl || (Tl = c.jsx("span", {
        className: "notranslate",
        children: "\u200B"
      })) : r
    }));
  }), ly = sy;
  function cy(e) {
    return xe("MuiFormLabel", e);
  }
  const uy = ye("MuiFormLabel", [
    "root",
    "colorSecondary",
    "focused",
    "disabled",
    "error",
    "filled",
    "required",
    "asterisk"
  ]), po = uy, dy = [
    "children",
    "className",
    "color",
    "component",
    "disabled",
    "error",
    "filled",
    "focused",
    "required"
  ], py = await M("react"), fy = (e) => {
    const { classes: t, color: n, focused: o, disabled: r, error: a, filled: i, required: s } = e, l = {
      root: [
        "root",
        `color${U(n)}`,
        r && "disabled",
        a && "error",
        i && "filled",
        o && "focused",
        s && "required"
      ],
      asterisk: [
        "asterisk",
        a && "error"
      ]
    };
    return Re(l, cy, t);
  }, hy = Y("label", {
    name: "MuiFormLabel",
    slot: "Root",
    overridesResolver: ({ ownerState: e }, t) => f({}, t.root, e.color === "secondary" && t.colorSecondary, e.filled && t.filled)
  })(({ theme: e, ownerState: t }) => f({
    color: (e.vars || e).palette.text.secondary
  }, e.typography.body1, {
    lineHeight: "1.4375em",
    padding: 0,
    position: "relative",
    [`&.${po.focused}`]: {
      color: (e.vars || e).palette[t.color].main
    },
    [`&.${po.disabled}`]: {
      color: (e.vars || e).palette.text.disabled
    },
    [`&.${po.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  })), my = Y("span", {
    name: "MuiFormLabel",
    slot: "Asterisk",
    overridesResolver: (e, t) => t.asterisk
  })(({ theme: e }) => ({
    [`&.${po.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  })), gy = py.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiFormLabel"
    }), { children: r, className: a, component: i = "label" } = o, s = ne(o, dy), l = mn(), u = Un({
      props: o,
      muiFormControl: l,
      states: [
        "color",
        "required",
        "focused",
        "disabled",
        "error",
        "filled"
      ]
    }), d = f({}, o, {
      color: u.color || "primary",
      component: i,
      disabled: u.disabled,
      error: u.error,
      filled: u.filled,
      focused: u.focused,
      required: u.required
    }), p = fy(d);
    return c.jsxs(hy, f({
      as: i,
      ownerState: d,
      className: ie(p.root, a),
      ref: n
    }, s, {
      children: [
        r,
        u.required && c.jsxs(my, {
          ownerState: d,
          "aria-hidden": true,
          className: p.asterisk,
          children: [
            "\u2009",
            "*"
          ]
        })
      ]
    }));
  }), vy = gy, by = [
    "addEndListener",
    "appear",
    "children",
    "easing",
    "in",
    "onEnter",
    "onEntered",
    "onEntering",
    "onExit",
    "onExited",
    "onExiting",
    "style",
    "timeout",
    "TransitionComponent"
  ], Do = await M("react");
  function ri(e) {
    return `scale(${e}, ${e ** 2})`;
  }
  const yy = {
    entering: {
      opacity: 1,
      transform: ri(1)
    },
    entered: {
      opacity: 1,
      transform: "none"
    }
  }, wa = typeof navigator < "u" && /^((?!chrome|android).)*(safari|mobile)/i.test(navigator.userAgent) && /(os |version\/)15(.|_)4/i.test(navigator.userAgent), Iu = Do.forwardRef(function(t, n) {
    const { addEndListener: o, appear: r = true, children: a, easing: i, in: s, onEnter: l, onEntered: u, onEntering: d, onExit: p, onExited: h, onExiting: v, style: m, timeout: g = "auto", TransitionComponent: _ = Bi } = t, y = ne(t, by), S = Pi(), b = Do.useRef(), x = Oi(), k = Do.useRef(null), w = Ye(k, Ro(a), n), E = (F) => (K) => {
      if (F) {
        const H = k.current;
        K === void 0 ? F(H) : F(H, K);
      }
    }, T = E(d), N = E((F, K) => {
      $u(F);
      const { duration: H, delay: W, easing: re } = Ln({
        style: m,
        timeout: g,
        easing: i
      }, {
        mode: "enter"
      });
      let oe;
      g === "auto" ? (oe = x.transitions.getAutoHeightDuration(F.clientHeight), b.current = oe) : oe = H, F.style.transition = [
        x.transitions.create("opacity", {
          duration: oe,
          delay: W
        }),
        x.transitions.create("transform", {
          duration: wa ? oe : oe * 0.666,
          delay: W,
          easing: re
        })
      ].join(","), l && l(F, K);
    }), A = E(u), z = E(v), D = E((F) => {
      const { duration: K, delay: H, easing: W } = Ln({
        style: m,
        timeout: g,
        easing: i
      }, {
        mode: "exit"
      });
      let re;
      g === "auto" ? (re = x.transitions.getAutoHeightDuration(F.clientHeight), b.current = re) : re = K, F.style.transition = [
        x.transitions.create("opacity", {
          duration: re,
          delay: H
        }),
        x.transitions.create("transform", {
          duration: wa ? re : re * 0.666,
          delay: wa ? H : H || re * 0.333,
          easing: W
        })
      ].join(","), F.style.opacity = 0, F.style.transform = ri(0.75), p && p(F);
    }), B = E(h), j = (F) => {
      g === "auto" && S.start(b.current || 0, F), o && o(k.current, F);
    };
    return c.jsx(_, f({
      appear: r,
      in: s,
      nodeRef: k,
      onEnter: N,
      onEntered: A,
      onEntering: T,
      onExit: D,
      onExited: B,
      onExiting: z,
      addEndListener: j,
      timeout: g === "auto" ? null : g
    }, y, {
      children: (F, K) => Do.cloneElement(a, f({
        style: f({
          opacity: 0,
          transform: ri(0.75),
          visibility: F === "exited" && !s ? "hidden" : void 0
        }, yy[F], m, a.props.style),
        ref: w
      }, K))
    }));
  });
  Iu.muiSupportAuto = true;
  const xy = Iu, Sy = [
    "disableUnderline",
    "components",
    "componentsProps",
    "fullWidth",
    "inputComponent",
    "multiline",
    "slotProps",
    "slots",
    "type"
  ], Ry = await M("react"), _y = (e) => {
    const { classes: t, disableUnderline: n } = e, r = Re({
      root: [
        "root",
        !n && "underline"
      ],
      input: [
        "input"
      ]
    }, Eb, t);
    return f({}, t, r);
  }, Cy = Y(Kr, {
    shouldForwardProp: (e) => Tt(e) || e === "classes",
    name: "MuiInput",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        ...Wr(e, t),
        !n.disableUnderline && t.underline
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    let o = e.palette.mode === "light" ? "rgba(0, 0, 0, 0.42)" : "rgba(255, 255, 255, 0.7)";
    return e.vars && (o = `rgba(${e.vars.palette.common.onBackgroundChannel} / ${e.vars.opacity.inputUnderline})`), f({
      position: "relative"
    }, t.formControl && {
      "label + &": {
        marginTop: 16
      }
    }, !t.disableUnderline && {
      "&::after": {
        borderBottom: `2px solid ${(e.vars || e).palette[t.color].main}`,
        left: 0,
        bottom: 0,
        content: '""',
        position: "absolute",
        right: 0,
        transform: "scaleX(0)",
        transition: e.transitions.create("transform", {
          duration: e.transitions.duration.shorter,
          easing: e.transitions.easing.easeOut
        }),
        pointerEvents: "none"
      },
      [`&.${Zn.focused}:after`]: {
        transform: "scaleX(1) translateX(0)"
      },
      [`&.${Zn.error}`]: {
        "&::before, &::after": {
          borderBottomColor: (e.vars || e).palette.error.main
        }
      },
      "&::before": {
        borderBottom: `1px solid ${o}`,
        left: 0,
        bottom: 0,
        content: '"\\00a0"',
        position: "absolute",
        right: 0,
        transition: e.transitions.create("border-bottom-color", {
          duration: e.transitions.duration.shorter
        }),
        pointerEvents: "none"
      },
      [`&:hover:not(.${Zn.disabled}, .${Zn.error}):before`]: {
        borderBottom: `2px solid ${(e.vars || e).palette.text.primary}`,
        "@media (hover: none)": {
          borderBottom: `1px solid ${o}`
        }
      },
      [`&.${Zn.disabled}:before`]: {
        borderBottomStyle: "dotted"
      }
    });
  }), $y = Y(qr, {
    name: "MuiInput",
    slot: "Input",
    overridesResolver: Hr
  })({}), Mu = Ry.forwardRef(function(t, n) {
    var o, r, a, i;
    const s = _e({
      props: t,
      name: "MuiInput"
    }), { disableUnderline: l, components: u = {}, componentsProps: d, fullWidth: p = false, inputComponent: h = "input", multiline: v = false, slotProps: m, slots: g = {}, type: _ = "text" } = s, y = ne(s, Sy), S = _y(s), x = {
      root: {
        ownerState: {
          disableUnderline: l
        }
      }
    }, k = m ?? d ? ft(m ?? d, x) : x, w = (o = (r = g.root) != null ? r : u.Root) != null ? o : Cy, E = (a = (i = g.input) != null ? i : u.Input) != null ? a : $y;
    return c.jsx(Di, f({
      slots: {
        root: w,
        input: E
      },
      slotProps: k,
      fullWidth: p,
      inputComponent: h,
      multiline: v,
      ref: n,
      type: _
    }, y, {
      classes: S
    }));
  });
  Mu.muiName = "Input";
  const Lu = Mu;
  function wy(e) {
    return xe("MuiInputAdornment", e);
  }
  const ky = ye("MuiInputAdornment", [
    "root",
    "filled",
    "standard",
    "outlined",
    "positionStart",
    "positionEnd",
    "disablePointerEvents",
    "hiddenLabel",
    "sizeSmall"
  ]), El = ky;
  var Al;
  const Ty = [
    "children",
    "className",
    "component",
    "disablePointerEvents",
    "disableTypography",
    "position",
    "variant"
  ], Pl = await M("react"), Ey = (e, t) => {
    const { ownerState: n } = e;
    return [
      t.root,
      t[`position${U(n.position)}`],
      n.disablePointerEvents === true && t.disablePointerEvents,
      t[n.variant]
    ];
  }, Ay = (e) => {
    const { classes: t, disablePointerEvents: n, hiddenLabel: o, position: r, size: a, variant: i } = e, s = {
      root: [
        "root",
        n && "disablePointerEvents",
        r && `position${U(r)}`,
        i,
        o && "hiddenLabel",
        a && `size${U(a)}`
      ]
    };
    return Re(s, wy, t);
  }, Py = Y("div", {
    name: "MuiInputAdornment",
    slot: "Root",
    overridesResolver: Ey
  })(({ theme: e, ownerState: t }) => f({
    display: "flex",
    height: "0.01em",
    maxHeight: "2em",
    alignItems: "center",
    whiteSpace: "nowrap",
    color: (e.vars || e).palette.action.active
  }, t.variant === "filled" && {
    [`&.${El.positionStart}&:not(.${El.hiddenLabel})`]: {
      marginTop: 16
    }
  }, t.position === "start" && {
    marginRight: 8
  }, t.position === "end" && {
    marginLeft: 8
  }, t.disablePointerEvents === true && {
    pointerEvents: "none"
  })), Iy = Pl.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiInputAdornment"
    }), { children: r, className: a, component: i = "div", disablePointerEvents: s = false, disableTypography: l = false, position: u, variant: d } = o, p = ne(o, Ty), h = mn() || {};
    let v = d;
    d && h.variant, h && !v && (v = h.variant);
    const m = f({}, o, {
      hiddenLabel: h.hiddenLabel,
      size: h.size,
      disablePointerEvents: s,
      position: u,
      variant: v
    }), g = Ay(m);
    return c.jsx(Ur.Provider, {
      value: null,
      children: c.jsx(Py, f({
        as: i,
        ownerState: m,
        className: ie(g.root, a),
        ref: n
      }, p, {
        children: typeof r == "string" && !l ? c.jsx(Me, {
          color: "text.secondary",
          children: r
        }) : c.jsxs(Pl.Fragment, {
          children: [
            u === "start" ? Al || (Al = c.jsx("span", {
              className: "notranslate",
              children: "\u200B"
            })) : null,
            r
          ]
        })
      }))
    });
  }), ai = Iy;
  function My(e) {
    return xe("MuiInputLabel", e);
  }
  ye("MuiInputLabel", [
    "root",
    "focused",
    "disabled",
    "error",
    "required",
    "asterisk",
    "formControl",
    "sizeSmall",
    "shrink",
    "animated",
    "standard",
    "filled",
    "outlined"
  ]);
  const Ly = [
    "disableAnimation",
    "margin",
    "shrink",
    "variant",
    "className"
  ], Ny = await M("react"), jy = (e) => {
    const { classes: t, formControl: n, size: o, shrink: r, disableAnimation: a, variant: i, required: s } = e, l = {
      root: [
        "root",
        n && "formControl",
        !a && "animated",
        r && "shrink",
        o && o !== "normal" && `size${U(o)}`,
        i
      ],
      asterisk: [
        s && "asterisk"
      ]
    }, u = Re(l, My, t);
    return f({}, t, u);
  }, Oy = Y(vy, {
    shouldForwardProp: (e) => Tt(e) || e === "classes",
    name: "MuiInputLabel",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        {
          [`& .${po.asterisk}`]: t.asterisk
        },
        t.root,
        n.formControl && t.formControl,
        n.size === "small" && t.sizeSmall,
        n.shrink && t.shrink,
        !n.disableAnimation && t.animated,
        n.focused && t.focused,
        t[n.variant]
      ];
    }
  })(({ theme: e, ownerState: t }) => f({
    display: "block",
    transformOrigin: "top left",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%"
  }, t.formControl && {
    position: "absolute",
    left: 0,
    top: 0,
    transform: "translate(0, 20px) scale(1)"
  }, t.size === "small" && {
    transform: "translate(0, 17px) scale(1)"
  }, t.shrink && {
    transform: "translate(0, -1.5px) scale(0.75)",
    transformOrigin: "top left",
    maxWidth: "133%"
  }, !t.disableAnimation && {
    transition: e.transitions.create([
      "color",
      "transform",
      "max-width"
    ], {
      duration: e.transitions.duration.shorter,
      easing: e.transitions.easing.easeOut
    })
  }, t.variant === "filled" && f({
    zIndex: 1,
    pointerEvents: "none",
    transform: "translate(12px, 16px) scale(1)",
    maxWidth: "calc(100% - 24px)"
  }, t.size === "small" && {
    transform: "translate(12px, 13px) scale(1)"
  }, t.shrink && f({
    userSelect: "none",
    pointerEvents: "auto",
    transform: "translate(12px, 7px) scale(0.75)",
    maxWidth: "calc(133% - 24px)"
  }, t.size === "small" && {
    transform: "translate(12px, 4px) scale(0.75)"
  })), t.variant === "outlined" && f({
    zIndex: 1,
    pointerEvents: "none",
    transform: "translate(14px, 16px) scale(1)",
    maxWidth: "calc(100% - 24px)"
  }, t.size === "small" && {
    transform: "translate(14px, 9px) scale(1)"
  }, t.shrink && {
    userSelect: "none",
    pointerEvents: "auto",
    maxWidth: "calc(133% - 32px)",
    transform: "translate(14px, -9px) scale(0.75)"
  }))), By = Ny.forwardRef(function(t, n) {
    const o = _e({
      name: "MuiInputLabel",
      props: t
    }), { disableAnimation: r = false, shrink: a, className: i } = o, s = ne(o, Ly), l = mn();
    let u = a;
    typeof u > "u" && l && (u = l.filled || l.focused || l.adornedStart);
    const d = Un({
      props: o,
      muiFormControl: l,
      states: [
        "size",
        "variant",
        "required",
        "focused"
      ]
    }), p = f({}, o, {
      disableAnimation: r,
      formControl: l,
      shrink: u,
      size: d.size,
      variant: d.variant,
      required: d.required,
      focused: d.focused
    }), h = jy(p);
    return c.jsx(Oy, f({
      "data-shrink": u,
      ownerState: p,
      ref: n,
      className: ie(h.root, i)
    }, s, {
      classes: h
    }));
  }), zy = By, Fy = await M("react"), Dy = Fy.createContext({}), Vy = Dy;
  function Uy(e) {
    return xe("MuiList", e);
  }
  ye("MuiList", [
    "root",
    "padding",
    "dense",
    "subheader"
  ]);
  const Wy = [
    "children",
    "className",
    "component",
    "dense",
    "disablePadding",
    "subheader"
  ], Il = await M("react"), Hy = (e) => {
    const { classes: t, disablePadding: n, dense: o, subheader: r } = e;
    return Re({
      root: [
        "root",
        !n && "padding",
        o && "dense",
        r && "subheader"
      ]
    }, Uy, t);
  }, Ky = Y("ul", {
    name: "MuiList",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        !n.disablePadding && t.padding,
        n.dense && t.dense,
        n.subheader && t.subheader
      ];
    }
  })(({ ownerState: e }) => f({
    listStyle: "none",
    margin: 0,
    padding: 0,
    position: "relative"
  }, !e.disablePadding && {
    paddingTop: 8,
    paddingBottom: 8
  }, e.subheader && {
    paddingTop: 0
  })), qy = Il.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiList"
    }), { children: r, className: a, component: i = "ul", dense: s = false, disablePadding: l = false, subheader: u } = o, d = ne(o, Wy), p = Il.useMemo(() => ({
      dense: s
    }), [
      s
    ]), h = f({}, o, {
      component: i,
      dense: s,
      disablePadding: l
    }), v = Hy(h);
    return c.jsx(Vy.Provider, {
      value: p,
      children: c.jsxs(Ky, f({
        as: i,
        className: ie(v.root, a),
        ref: n,
        ownerState: h
      }, d, {
        children: [
          u,
          r
        ]
      }))
    });
  }), Gy = qy, Xy = [
    "actions",
    "autoFocus",
    "autoFocusItem",
    "children",
    "className",
    "disabledItemsFocusable",
    "disableListWrap",
    "onKeyDown",
    "variant"
  ], qt = await M("react");
  function ka(e, t, n) {
    return e === t ? e.firstChild : t && t.nextElementSibling ? t.nextElementSibling : n ? null : e.firstChild;
  }
  function Ml(e, t, n) {
    return e === t ? n ? e.firstChild : e.lastChild : t && t.previousElementSibling ? t.previousElementSibling : n ? null : e.lastChild;
  }
  function Nu(e, t) {
    if (t === void 0)
      return true;
    let n = e.innerText;
    return n === void 0 && (n = e.textContent), n = n.trim().toLowerCase(), n.length === 0 ? false : t.repeating ? n[0] === t.keys[0] : n.indexOf(t.keys.join("")) === 0;
  }
  function Jn(e, t, n, o, r, a) {
    let i = false, s = r(e, t, t ? n : false);
    for (; s; ) {
      if (s === e.firstChild) {
        if (i)
          return false;
        i = true;
      }
      const l = o ? false : s.disabled || s.getAttribute("aria-disabled") === "true";
      if (!s.hasAttribute("tabindex") || !Nu(s, a) || l)
        s = r(e, s, n);
      else
        return s.focus(), true;
    }
    return false;
  }
  const Yy = qt.forwardRef(function(t, n) {
    const { actions: o, autoFocus: r = false, autoFocusItem: a = false, children: i, className: s, disabledItemsFocusable: l = false, disableListWrap: u = false, onKeyDown: d, variant: p = "selectedMenu" } = t, h = ne(t, Xy), v = qt.useRef(null), m = qt.useRef({
      keys: [],
      repeating: true,
      previousKeyMatched: true,
      lastTime: null
    });
    Ft(() => {
      r && v.current.focus();
    }, [
      r
    ]), qt.useImperativeHandle(o, () => ({
      adjustStyleForScrollbar: (b, { direction: x }) => {
        const k = !v.current.style.width;
        if (b.clientHeight < v.current.clientHeight && k) {
          const w = `${ou(at(b))}px`;
          v.current.style[x === "rtl" ? "paddingLeft" : "paddingRight"] = w, v.current.style.width = `calc(100% + ${w})`;
        }
        return v.current;
      }
    }), []);
    const g = (b) => {
      const x = v.current, k = b.key, w = at(x).activeElement;
      if (k === "ArrowDown")
        b.preventDefault(), Jn(x, w, u, l, ka);
      else if (k === "ArrowUp")
        b.preventDefault(), Jn(x, w, u, l, Ml);
      else if (k === "Home")
        b.preventDefault(), Jn(x, null, u, l, ka);
      else if (k === "End")
        b.preventDefault(), Jn(x, null, u, l, Ml);
      else if (k.length === 1) {
        const E = m.current, T = k.toLowerCase(), N = performance.now();
        E.keys.length > 0 && (N - E.lastTime > 500 ? (E.keys = [], E.repeating = true, E.previousKeyMatched = true) : E.repeating && T !== E.keys[0] && (E.repeating = false)), E.lastTime = N, E.keys.push(T);
        const A = w && !E.repeating && Nu(w, E);
        E.previousKeyMatched && (A || Jn(x, w, false, l, ka, E)) ? b.preventDefault() : E.previousKeyMatched = false;
      }
      d && d(b);
    }, _ = Ye(v, n);
    let y = -1;
    qt.Children.forEach(i, (b, x) => {
      if (!qt.isValidElement(b)) {
        y === x && (y += 1, y >= i.length && (y = -1));
        return;
      }
      b.props.disabled || (p === "selectedMenu" && b.props.selected || y === -1) && (y = x), y === x && (b.props.disabled || b.props.muiSkipListHighlight || b.type.muiSkipListHighlight) && (y += 1, y >= i.length && (y = -1));
    });
    const S = qt.Children.map(i, (b, x) => {
      if (x === y) {
        const k = {};
        return a && (k.autoFocus = true), b.props.tabIndex === void 0 && p === "selectedMenu" && (k.tabIndex = 0), qt.cloneElement(b, k);
      }
      return b;
    });
    return c.jsx(Gy, f({
      role: "menu",
      ref: _,
      className: s,
      onKeyDown: g,
      tabIndex: r ? 0 : -1
    }, h, {
      children: S
    }));
  }), Zy = Yy;
  function Jy(e) {
    return xe("MuiPopover", e);
  }
  ye("MuiPopover", [
    "root",
    "paper"
  ]);
  const Qy = [
    "onEntering"
  ], e1 = [
    "action",
    "anchorEl",
    "anchorOrigin",
    "anchorPosition",
    "anchorReference",
    "children",
    "className",
    "container",
    "elevation",
    "marginThreshold",
    "open",
    "PaperProps",
    "slots",
    "slotProps",
    "transformOrigin",
    "TransitionComponent",
    "transitionDuration",
    "TransitionProps",
    "disableScrollLock"
  ], t1 = [
    "slotProps"
  ], wt = await M("react");
  function Ll(e, t) {
    let n = 0;
    return typeof t == "number" ? n = t : t === "center" ? n = e.height / 2 : t === "bottom" && (n = e.height), n;
  }
  function Nl(e, t) {
    let n = 0;
    return typeof t == "number" ? n = t : t === "center" ? n = e.width / 2 : t === "right" && (n = e.width), n;
  }
  function jl(e) {
    return [
      e.horizontal,
      e.vertical
    ].map((t) => typeof t == "number" ? `${t}px` : t).join(" ");
  }
  function Ta(e) {
    return typeof e == "function" ? e() : e;
  }
  const n1 = (e) => {
    const { classes: t } = e;
    return Re({
      root: [
        "root"
      ],
      paper: [
        "paper"
      ]
    }, Jy, t);
  }, o1 = Y(U0, {
    name: "MuiPopover",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({}), ju = Y(ku, {
    name: "MuiPopover",
    slot: "Paper",
    overridesResolver: (e, t) => t.paper
  })({
    position: "absolute",
    overflowY: "auto",
    overflowX: "hidden",
    minWidth: 16,
    minHeight: 16,
    maxWidth: "calc(100% - 32px)",
    maxHeight: "calc(100% - 32px)",
    outline: 0
  }), r1 = wt.forwardRef(function(t, n) {
    var o, r, a;
    const i = _e({
      props: t,
      name: "MuiPopover"
    }), { action: s, anchorEl: l, anchorOrigin: u = {
      vertical: "top",
      horizontal: "left"
    }, anchorPosition: d, anchorReference: p = "anchorEl", children: h, className: v, container: m, elevation: g = 8, marginThreshold: _ = 16, open: y, PaperProps: S = {}, slots: b, slotProps: x, transformOrigin: k = {
      vertical: "top",
      horizontal: "left"
    }, TransitionComponent: w = xy, transitionDuration: E = "auto", TransitionProps: { onEntering: T } = {}, disableScrollLock: N = false } = i, A = ne(i.TransitionProps, Qy), z = ne(i, e1), D = (o = x == null ? void 0 : x.paper) != null ? o : S, B = wt.useRef(), j = Ye(B, D.ref), F = f({}, i, {
      anchorOrigin: u,
      anchorReference: p,
      elevation: g,
      marginThreshold: _,
      externalPaperSlotProps: D,
      transformOrigin: k,
      TransitionComponent: w,
      transitionDuration: E,
      TransitionProps: A
    }), K = n1(F), H = wt.useCallback(() => {
      if (p === "anchorPosition")
        return d;
      const te = Ta(l), Ce = (te && te.nodeType === 1 ? te : at(B.current).body).getBoundingClientRect();
      return {
        top: Ce.top + Ll(Ce, u.vertical),
        left: Ce.left + Nl(Ce, u.horizontal)
      };
    }, [
      l,
      u.horizontal,
      u.vertical,
      d,
      p
    ]), W = wt.useCallback((te) => ({
      vertical: Ll(te, k.vertical),
      horizontal: Nl(te, k.horizontal)
    }), [
      k.horizontal,
      k.vertical
    ]), re = wt.useCallback((te) => {
      const ge = {
        width: te.offsetWidth,
        height: te.offsetHeight
      }, Ce = W(ge);
      if (p === "none")
        return {
          top: null,
          left: null,
          transformOrigin: jl(Ce)
        };
      const Ve = H();
      let Pe = Ve.top - Ce.vertical, et = Ve.left - Ce.horizontal;
      const ct = Pe + ge.height, Ze = et + ge.width, Ie = Qt(Ta(l)), ht = Ie.innerHeight - _, Je = Ie.innerWidth - _;
      if (_ !== null && Pe < _) {
        const we = Pe - _;
        Pe -= we, Ce.vertical += we;
      } else if (_ !== null && ct > ht) {
        const we = ct - ht;
        Pe -= we, Ce.vertical += we;
      }
      if (_ !== null && et < _) {
        const we = et - _;
        et -= we, Ce.horizontal += we;
      } else if (Ze > Je) {
        const we = Ze - Je;
        et -= we, Ce.horizontal += we;
      }
      return {
        top: `${Math.round(Pe)}px`,
        left: `${Math.round(et)}px`,
        transformOrigin: jl(Ce)
      };
    }, [
      l,
      p,
      H,
      W,
      _
    ]), [oe, pe] = wt.useState(y), $ = wt.useCallback(() => {
      const te = B.current;
      if (!te)
        return;
      const ge = re(te);
      ge.top !== null && (te.style.top = ge.top), ge.left !== null && (te.style.left = ge.left), te.style.transformOrigin = ge.transformOrigin, pe(true);
    }, [
      re
    ]);
    wt.useEffect(() => (N && window.addEventListener("scroll", $), () => window.removeEventListener("scroll", $)), [
      l,
      N,
      $
    ]);
    const L = (te, ge) => {
      T && T(te, ge), $();
    }, I = () => {
      pe(false);
    };
    wt.useEffect(() => {
      y && $();
    }), wt.useImperativeHandle(s, () => y ? {
      updatePosition: () => {
        $();
      }
    } : null, [
      y,
      $
    ]), wt.useEffect(() => {
      if (!y)
        return;
      const te = Ai(() => {
        $();
      }), ge = Qt(l);
      return ge.addEventListener("resize", te), () => {
        te.clear(), ge.removeEventListener("resize", te);
      };
    }, [
      l,
      y,
      $
    ]);
    let X = E;
    E === "auto" && !w.muiSupportAuto && (X = void 0);
    const P = m || (l ? at(Ta(l)).body : void 0), Z = (r = b == null ? void 0 : b.root) != null ? r : o1, ee = (a = b == null ? void 0 : b.paper) != null ? a : ju, V = Mn({
      elementType: ee,
      externalSlotProps: f({}, D, {
        style: oe ? D.style : f({}, D.style, {
          opacity: 0
        })
      }),
      additionalProps: {
        elevation: g,
        ref: j
      },
      ownerState: F,
      className: ie(K.paper, D == null ? void 0 : D.className)
    }), he = Mn({
      elementType: Z,
      externalSlotProps: (x == null ? void 0 : x.root) || {},
      externalForwardedProps: z,
      additionalProps: {
        ref: n,
        slotProps: {
          backdrop: {
            invisible: true
          }
        },
        container: P,
        open: y
      },
      ownerState: F,
      className: ie(K.root, v)
    }), { slotProps: ae } = he, se = ne(he, t1);
    return c.jsx(Z, f({}, se, !cr(Z) && {
      slotProps: ae,
      disableScrollLock: N
    }, {
      children: c.jsx(w, f({
        appear: true,
        in: y,
        onEntering: L,
        onExited: I,
        timeout: X
      }, A, {
        children: c.jsx(ee, f({}, V, {
          children: h
        }))
      }))
    }));
  }), a1 = r1;
  function i1(e) {
    return xe("MuiMenu", e);
  }
  ye("MuiMenu", [
    "root",
    "paper",
    "list"
  ]);
  const s1 = [
    "onEntering"
  ], l1 = [
    "autoFocus",
    "children",
    "className",
    "disableAutoFocusItem",
    "MenuListProps",
    "onClose",
    "open",
    "PaperProps",
    "PopoverClasses",
    "transitionDuration",
    "TransitionProps",
    "variant",
    "slots",
    "slotProps"
  ], Vo = await M("react"), c1 = {
    vertical: "top",
    horizontal: "right"
  }, u1 = {
    vertical: "top",
    horizontal: "left"
  }, d1 = (e) => {
    const { classes: t } = e;
    return Re({
      root: [
        "root"
      ],
      paper: [
        "paper"
      ],
      list: [
        "list"
      ]
    }, i1, t);
  }, p1 = Y(a1, {
    shouldForwardProp: (e) => Tt(e) || e === "classes",
    name: "MuiMenu",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({}), f1 = Y(ju, {
    name: "MuiMenu",
    slot: "Paper",
    overridesResolver: (e, t) => t.paper
  })({
    maxHeight: "calc(100% - 96px)",
    WebkitOverflowScrolling: "touch"
  }), h1 = Y(Zy, {
    name: "MuiMenu",
    slot: "List",
    overridesResolver: (e, t) => t.list
  })({
    outline: 0
  }), m1 = Vo.forwardRef(function(t, n) {
    var o, r;
    const a = _e({
      props: t,
      name: "MuiMenu"
    }), { autoFocus: i = true, children: s, className: l, disableAutoFocusItem: u = false, MenuListProps: d = {}, onClose: p, open: h, PaperProps: v = {}, PopoverClasses: m, transitionDuration: g = "auto", TransitionProps: { onEntering: _ } = {}, variant: y = "selectedMenu", slots: S = {}, slotProps: b = {} } = a, x = ne(a.TransitionProps, s1), k = ne(a, l1), w = lm(), E = f({}, a, {
      autoFocus: i,
      disableAutoFocusItem: u,
      MenuListProps: d,
      onEntering: _,
      PaperProps: v,
      transitionDuration: g,
      TransitionProps: x,
      variant: y
    }), T = d1(E), N = i && !u && h, A = Vo.useRef(null), z = (W, re) => {
      A.current && A.current.adjustStyleForScrollbar(W, {
        direction: w ? "rtl" : "ltr"
      }), _ && _(W, re);
    }, D = (W) => {
      W.key === "Tab" && (W.preventDefault(), p && p(W, "tabKeyDown"));
    };
    let B = -1;
    Vo.Children.map(s, (W, re) => {
      Vo.isValidElement(W) && (W.props.disabled || (y === "selectedMenu" && W.props.selected || B === -1) && (B = re));
    });
    const j = (o = S.paper) != null ? o : f1, F = (r = b.paper) != null ? r : v, K = Mn({
      elementType: S.root,
      externalSlotProps: b.root,
      ownerState: E,
      className: [
        T.root,
        l
      ]
    }), H = Mn({
      elementType: j,
      externalSlotProps: F,
      ownerState: E,
      className: T.paper
    });
    return c.jsx(p1, f({
      onClose: p,
      anchorOrigin: {
        vertical: "bottom",
        horizontal: w ? "right" : "left"
      },
      transformOrigin: w ? c1 : u1,
      slots: {
        paper: j,
        root: S.root
      },
      slotProps: {
        root: K,
        paper: H
      },
      open: h,
      ref: n,
      transitionDuration: g,
      TransitionProps: f({
        onEntering: z
      }, x),
      ownerState: E
    }, k, {
      classes: m,
      children: c.jsx(h1, f({
        onKeyDown: D,
        actions: A,
        autoFocus: i && (B === -1 || u),
        autoFocusItem: N,
        variant: y
      }, d, {
        className: ie(T.list, d.className),
        children: s
      }))
    }));
  }), g1 = m1;
  function v1(e) {
    return xe("MuiNativeSelect", e);
  }
  const b1 = ye("MuiNativeSelect", [
    "root",
    "select",
    "multiple",
    "filled",
    "outlined",
    "standard",
    "disabled",
    "icon",
    "iconOpen",
    "iconFilled",
    "iconOutlined",
    "iconStandard",
    "nativeInput",
    "error"
  ]), Vi = b1, y1 = [
    "className",
    "disabled",
    "error",
    "IconComponent",
    "inputRef",
    "variant"
  ], Ol = await M("react"), x1 = (e) => {
    const { classes: t, variant: n, disabled: o, multiple: r, open: a, error: i } = e, s = {
      select: [
        "select",
        n,
        o && "disabled",
        r && "multiple",
        i && "error"
      ],
      icon: [
        "icon",
        `icon${U(n)}`,
        a && "iconOpen",
        o && "disabled"
      ]
    };
    return Re(s, v1, t);
  }, Ou = ({ ownerState: e, theme: t }) => f({
    MozAppearance: "none",
    WebkitAppearance: "none",
    userSelect: "none",
    borderRadius: 0,
    cursor: "pointer",
    "&:focus": f({}, t.vars ? {
      backgroundColor: `rgba(${t.vars.palette.common.onBackgroundChannel} / 0.05)`
    } : {
      backgroundColor: t.palette.mode === "light" ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.05)"
    }, {
      borderRadius: 0
    }),
    "&::-ms-expand": {
      display: "none"
    },
    [`&.${Vi.disabled}`]: {
      cursor: "default"
    },
    "&[multiple]": {
      height: "auto"
    },
    "&:not([multiple]) option, &:not([multiple]) optgroup": {
      backgroundColor: (t.vars || t).palette.background.paper
    },
    "&&&": {
      paddingRight: 24,
      minWidth: 16
    }
  }, e.variant === "filled" && {
    "&&&": {
      paddingRight: 32
    }
  }, e.variant === "outlined" && {
    borderRadius: (t.vars || t).shape.borderRadius,
    "&:focus": {
      borderRadius: (t.vars || t).shape.borderRadius
    },
    "&&&": {
      paddingRight: 32
    }
  }), S1 = Y("select", {
    name: "MuiNativeSelect",
    slot: "Select",
    shouldForwardProp: Tt,
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.select,
        t[n.variant],
        n.error && t.error,
        {
          [`&.${Vi.multiple}`]: t.multiple
        }
      ];
    }
  })(Ou), Bu = ({ ownerState: e, theme: t }) => f({
    position: "absolute",
    right: 0,
    top: "calc(50% - .5em)",
    pointerEvents: "none",
    color: (t.vars || t).palette.action.active,
    [`&.${Vi.disabled}`]: {
      color: (t.vars || t).palette.action.disabled
    }
  }, e.open && {
    transform: "rotate(180deg)"
  }, e.variant === "filled" && {
    right: 7
  }, e.variant === "outlined" && {
    right: 7
  }), R1 = Y("svg", {
    name: "MuiNativeSelect",
    slot: "Icon",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.icon,
        n.variant && t[`icon${U(n.variant)}`],
        n.open && t.iconOpen
      ];
    }
  })(Bu), _1 = Ol.forwardRef(function(t, n) {
    const { className: o, disabled: r, error: a, IconComponent: i, inputRef: s, variant: l = "standard" } = t, u = ne(t, y1), d = f({}, t, {
      disabled: r,
      variant: l,
      error: a
    }), p = x1(d);
    return c.jsxs(Ol.Fragment, {
      children: [
        c.jsx(S1, f({
          ownerState: d,
          className: ie(p.select, o),
          disabled: r,
          ref: s || n
        }, u)),
        t.multiple ? null : c.jsx(R1, {
          as: i,
          ownerState: d,
          className: p.icon
        })
      ]
    });
  }), C1 = _1;
  var Bl;
  const $1 = [
    "children",
    "classes",
    "className",
    "label",
    "notched"
  ];
  await M("react");
  const w1 = Y("fieldset", {
    name: "MuiNotchedOutlined",
    shouldForwardProp: Tt
  })({
    textAlign: "left",
    position: "absolute",
    bottom: 0,
    right: 0,
    top: -5,
    left: 0,
    margin: 0,
    padding: "0 8px",
    pointerEvents: "none",
    borderRadius: "inherit",
    borderStyle: "solid",
    borderWidth: 1,
    overflow: "hidden",
    minWidth: "0%"
  }), k1 = Y("legend", {
    name: "MuiNotchedOutlined",
    shouldForwardProp: Tt
  })(({ ownerState: e, theme: t }) => f({
    float: "unset",
    width: "auto",
    overflow: "hidden"
  }, !e.withLabel && {
    padding: 0,
    lineHeight: "11px",
    transition: t.transitions.create("width", {
      duration: 150,
      easing: t.transitions.easing.easeOut
    })
  }, e.withLabel && f({
    display: "block",
    padding: 0,
    height: 11,
    fontSize: "0.75em",
    visibility: "hidden",
    maxWidth: 0.01,
    transition: t.transitions.create("max-width", {
      duration: 50,
      easing: t.transitions.easing.easeOut
    }),
    whiteSpace: "nowrap",
    "& > span": {
      paddingLeft: 5,
      paddingRight: 5,
      display: "inline-block",
      opacity: 0,
      visibility: "visible"
    }
  }, e.notched && {
    maxWidth: "100%",
    transition: t.transitions.create("max-width", {
      duration: 100,
      easing: t.transitions.easing.easeOut,
      delay: 50
    })
  })));
  function T1(e) {
    const { className: t, label: n, notched: o } = e, r = ne(e, $1), a = n != null && n !== "", i = f({}, e, {
      notched: o,
      withLabel: a
    });
    return c.jsx(w1, f({
      "aria-hidden": true,
      className: t,
      ownerState: i
    }, r, {
      children: c.jsx(k1, {
        ownerState: i,
        children: a ? c.jsx("span", {
          children: n
        }) : Bl || (Bl = c.jsx("span", {
          className: "notranslate",
          children: "\u200B"
        }))
      })
    }));
  }
  const E1 = [
    "components",
    "fullWidth",
    "inputComponent",
    "label",
    "multiline",
    "notched",
    "slots",
    "type"
  ], zl = await M("react"), A1 = (e) => {
    const { classes: t } = e, o = Re({
      root: [
        "root"
      ],
      notchedOutline: [
        "notchedOutline"
      ],
      input: [
        "input"
      ]
    }, Pb, t);
    return f({}, t, o);
  }, P1 = Y(Kr, {
    shouldForwardProp: (e) => Tt(e) || e === "classes",
    name: "MuiOutlinedInput",
    slot: "Root",
    overridesResolver: Wr
  })(({ theme: e, ownerState: t }) => {
    const n = e.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)";
    return f({
      position: "relative",
      borderRadius: (e.vars || e).shape.borderRadius,
      [`&:hover .${Wt.notchedOutline}`]: {
        borderColor: (e.vars || e).palette.text.primary
      },
      "@media (hover: none)": {
        [`&:hover .${Wt.notchedOutline}`]: {
          borderColor: e.vars ? `rgba(${e.vars.palette.common.onBackgroundChannel} / 0.23)` : n
        }
      },
      [`&.${Wt.focused} .${Wt.notchedOutline}`]: {
        borderColor: (e.vars || e).palette[t.color].main,
        borderWidth: 2
      },
      [`&.${Wt.error} .${Wt.notchedOutline}`]: {
        borderColor: (e.vars || e).palette.error.main
      },
      [`&.${Wt.disabled} .${Wt.notchedOutline}`]: {
        borderColor: (e.vars || e).palette.action.disabled
      }
    }, t.startAdornment && {
      paddingLeft: 14
    }, t.endAdornment && {
      paddingRight: 14
    }, t.multiline && f({
      padding: "16.5px 14px"
    }, t.size === "small" && {
      padding: "8.5px 14px"
    }));
  }), I1 = Y(T1, {
    name: "MuiOutlinedInput",
    slot: "NotchedOutline",
    overridesResolver: (e, t) => t.notchedOutline
  })(({ theme: e }) => {
    const t = e.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)";
    return {
      borderColor: e.vars ? `rgba(${e.vars.palette.common.onBackgroundChannel} / 0.23)` : t
    };
  }), M1 = Y(qr, {
    name: "MuiOutlinedInput",
    slot: "Input",
    overridesResolver: Hr
  })(({ theme: e, ownerState: t }) => f({
    padding: "16.5px 14px"
  }, !e.vars && {
    "&:-webkit-autofill": {
      WebkitBoxShadow: e.palette.mode === "light" ? null : "0 0 0 100px #266798 inset",
      WebkitTextFillColor: e.palette.mode === "light" ? null : "#fff",
      caretColor: e.palette.mode === "light" ? null : "#fff",
      borderRadius: "inherit"
    }
  }, e.vars && {
    "&:-webkit-autofill": {
      borderRadius: "inherit"
    },
    [e.getColorSchemeSelector("dark")]: {
      "&:-webkit-autofill": {
        WebkitBoxShadow: "0 0 0 100px #266798 inset",
        WebkitTextFillColor: "#fff",
        caretColor: "#fff"
      }
    }
  }, t.size === "small" && {
    padding: "8.5px 14px"
  }, t.multiline && {
    padding: 0
  }, t.startAdornment && {
    paddingLeft: 0
  }, t.endAdornment && {
    paddingRight: 0
  })), zu = zl.forwardRef(function(t, n) {
    var o, r, a, i, s;
    const l = _e({
      props: t,
      name: "MuiOutlinedInput"
    }), { components: u = {}, fullWidth: d = false, inputComponent: p = "input", label: h, multiline: v = false, notched: m, slots: g = {}, type: _ = "text" } = l, y = ne(l, E1), S = A1(l), b = mn(), x = Un({
      props: l,
      muiFormControl: b,
      states: [
        "color",
        "disabled",
        "error",
        "focused",
        "hiddenLabel",
        "size",
        "required"
      ]
    }), k = f({}, l, {
      color: x.color || "primary",
      disabled: x.disabled,
      error: x.error,
      focused: x.focused,
      formControl: b,
      fullWidth: d,
      hiddenLabel: x.hiddenLabel,
      multiline: v,
      size: x.size,
      type: _
    }), w = (o = (r = g.root) != null ? r : u.Root) != null ? o : P1, E = (a = (i = g.input) != null ? i : u.Input) != null ? a : M1;
    return c.jsx(Di, f({
      slots: {
        root: w,
        input: E
      },
      renderSuffix: (T) => c.jsx(I1, {
        ownerState: k,
        className: S.notchedOutline,
        label: h != null && h !== "" && x.required ? s || (s = c.jsxs(zl.Fragment, {
          children: [
            h,
            "\u2009",
            "*"
          ]
        })) : h,
        notched: typeof m < "u" ? m : !!(T.startAdornment || T.filled || T.focused)
      }),
      fullWidth: d,
      inputComponent: p,
      multiline: v,
      ref: n,
      type: _
    }, y, {
      classes: f({}, S, {
        notchedOutline: null
      })
    }));
  });
  zu.muiName = "Input";
  const Fu = zu;
  function L1(e) {
    return xe("MuiSelect", e);
  }
  const N1 = ye("MuiSelect", [
    "root",
    "select",
    "multiple",
    "filled",
    "outlined",
    "standard",
    "disabled",
    "focused",
    "icon",
    "iconOpen",
    "iconFilled",
    "iconOutlined",
    "iconStandard",
    "nativeInput",
    "error"
  ]), Qn = N1;
  var Fl;
  const j1 = [
    "aria-describedby",
    "aria-label",
    "autoFocus",
    "autoWidth",
    "children",
    "className",
    "defaultOpen",
    "defaultValue",
    "disabled",
    "displayEmpty",
    "error",
    "IconComponent",
    "inputRef",
    "labelId",
    "MenuProps",
    "multiple",
    "name",
    "onBlur",
    "onChange",
    "onClose",
    "onFocus",
    "onOpen",
    "open",
    "readOnly",
    "renderValue",
    "SelectDisplayProps",
    "tabIndex",
    "type",
    "value",
    "variant"
  ], tt = await M("react"), O1 = Y("div", {
    name: "MuiSelect",
    slot: "Select",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        {
          [`&.${Qn.select}`]: t.select
        },
        {
          [`&.${Qn.select}`]: t[n.variant]
        },
        {
          [`&.${Qn.error}`]: t.error
        },
        {
          [`&.${Qn.multiple}`]: t.multiple
        }
      ];
    }
  })(Ou, {
    [`&.${Qn.select}`]: {
      height: "auto",
      minHeight: "1.4375em",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      overflow: "hidden"
    }
  }), B1 = Y("svg", {
    name: "MuiSelect",
    slot: "Icon",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.icon,
        n.variant && t[`icon${U(n.variant)}`],
        n.open && t.iconOpen
      ];
    }
  })(Bu), z1 = Y("input", {
    shouldForwardProp: (e) => _u(e) && e !== "classes",
    name: "MuiSelect",
    slot: "NativeInput",
    overridesResolver: (e, t) => t.nativeInput
  })({
    bottom: 0,
    left: 0,
    position: "absolute",
    opacity: 0,
    pointerEvents: "none",
    width: "100%",
    boxSizing: "border-box"
  });
  function Dl(e, t) {
    return typeof t == "object" && t !== null ? e === t : String(e) === String(t);
  }
  function F1(e) {
    return e == null || typeof e == "string" && !e.trim();
  }
  const D1 = (e) => {
    const { classes: t, variant: n, disabled: o, multiple: r, open: a, error: i } = e, s = {
      select: [
        "select",
        n,
        o && "disabled",
        r && "multiple",
        i && "error"
      ],
      icon: [
        "icon",
        `icon${U(n)}`,
        a && "iconOpen",
        o && "disabled"
      ],
      nativeInput: [
        "nativeInput"
      ]
    };
    return Re(s, L1, t);
  }, V1 = tt.forwardRef(function(t, n) {
    var o;
    const { "aria-describedby": r, "aria-label": a, autoFocus: i, autoWidth: s, children: l, className: u, defaultOpen: d, defaultValue: p, disabled: h, displayEmpty: v, error: m = false, IconComponent: g, inputRef: _, labelId: y, MenuProps: S = {}, multiple: b, name: x, onBlur: k, onChange: w, onClose: E, onFocus: T, onOpen: N, open: A, readOnly: z, renderValue: D, SelectDisplayProps: B = {}, tabIndex: j, value: F, variant: K = "standard" } = t, H = ne(t, j1), [W, re] = Ya({
      controlled: F,
      default: p,
      name: "Select"
    }), [oe, pe] = Ya({
      controlled: A,
      default: d,
      name: "Select"
    }), $ = tt.useRef(null), L = tt.useRef(null), [I, X] = tt.useState(null), { current: P } = tt.useRef(A != null), [Z, ee] = tt.useState(), V = Ye(n, _), he = tt.useCallback((le) => {
      L.current = le, le && X(le);
    }, []), ae = I == null ? void 0 : I.parentNode;
    tt.useImperativeHandle(V, () => ({
      focus: () => {
        L.current.focus();
      },
      node: $.current,
      value: W
    }), [
      W
    ]), tt.useEffect(() => {
      d && oe && I && !P && (ee(s ? null : ae.clientWidth), L.current.focus());
    }, [
      I,
      s
    ]), tt.useEffect(() => {
      i && L.current.focus();
    }, [
      i
    ]), tt.useEffect(() => {
      if (!y)
        return;
      const le = at(L.current).getElementById(y);
      if (le) {
        const Te = () => {
          getSelection().isCollapsed && L.current.focus();
        };
        return le.addEventListener("click", Te), () => {
          le.removeEventListener("click", Te);
        };
      }
    }, [
      y
    ]);
    const se = (le, Te) => {
      le ? N && N(Te) : E && E(Te), P || (ee(s ? null : ae.clientWidth), pe(le));
    }, te = (le) => {
      le.button === 0 && (le.preventDefault(), L.current.focus(), se(true, le));
    }, ge = (le) => {
      se(false, le);
    }, Ce = tt.Children.toArray(l), Ve = (le) => {
      const Te = Ce.find((C) => C.props.value === le.target.value);
      Te !== void 0 && (re(Te.props.value), w && w(le, Te));
    }, Pe = (le) => (Te) => {
      let C;
      if (Te.currentTarget.hasAttribute("tabindex")) {
        if (b) {
          C = Array.isArray(W) ? W.slice() : [];
          const R = W.indexOf(le.props.value);
          R === -1 ? C.push(le.props.value) : C.splice(R, 1);
        } else
          C = le.props.value;
        if (le.props.onClick && le.props.onClick(Te), W !== C && (re(C), w)) {
          const R = Te.nativeEvent || Te, O = new R.constructor(R.type, R);
          Object.defineProperty(O, "target", {
            writable: true,
            value: {
              value: C,
              name: x
            }
          }), w(O, le);
        }
        b || se(false, Te);
      }
    }, et = (le) => {
      z || [
        " ",
        "ArrowUp",
        "ArrowDown",
        "Enter"
      ].indexOf(le.key) !== -1 && (le.preventDefault(), se(true, le));
    }, ct = I !== null && oe, Ze = (le) => {
      !ct && k && (Object.defineProperty(le, "target", {
        writable: true,
        value: {
          value: W,
          name: x
        }
      }), k(le));
    };
    delete H["aria-invalid"];
    let Ie, ht;
    const Je = [];
    let we = false;
    (hr({
      value: W
    }) || v) && (D ? Ie = D(W) : we = true);
    const nt = Ce.map((le) => {
      if (!tt.isValidElement(le))
        return null;
      let Te;
      if (b) {
        if (!Array.isArray(W))
          throw new Error(Bt(2));
        Te = W.some((C) => Dl(C, le.props.value)), Te && we && Je.push(le.props.children);
      } else
        Te = Dl(W, le.props.value), Te && we && (ht = le.props.children);
      return tt.cloneElement(le, {
        "aria-selected": Te ? "true" : "false",
        onClick: Pe(le),
        onKeyUp: (C) => {
          C.key === " " && C.preventDefault(), le.props.onKeyUp && le.props.onKeyUp(C);
        },
        role: "option",
        selected: Te,
        value: void 0,
        "data-value": le.props.value
      });
    });
    we && (b ? Je.length === 0 ? Ie = null : Ie = Je.reduce((le, Te, C) => (le.push(Te), C < Je.length - 1 && le.push(", "), le), []) : Ie = ht);
    let Et = Z;
    !s && P && I && (Et = ae.clientWidth);
    let _t;
    typeof j < "u" ? _t = j : _t = h ? null : 0;
    const ke = B.id || (x ? `mui-component-select-${x}` : void 0), ce = f({}, t, {
      variant: K,
      value: W,
      open: ct,
      error: m
    }), Ct = D1(ce), on = f({}, S.PaperProps, (o = S.slotProps) == null ? void 0 : o.paper), Ut = zr();
    return c.jsxs(tt.Fragment, {
      children: [
        c.jsx(O1, f({
          ref: he,
          tabIndex: _t,
          role: "combobox",
          "aria-controls": Ut,
          "aria-disabled": h ? "true" : void 0,
          "aria-expanded": ct ? "true" : "false",
          "aria-haspopup": "listbox",
          "aria-label": a,
          "aria-labelledby": [
            y,
            ke
          ].filter(Boolean).join(" ") || void 0,
          "aria-describedby": r,
          onKeyDown: et,
          onMouseDown: h || z ? null : te,
          onBlur: Ze,
          onFocus: T
        }, B, {
          ownerState: ce,
          className: ie(B.className, Ct.select, u),
          id: ke,
          children: F1(Ie) ? Fl || (Fl = c.jsx("span", {
            className: "notranslate",
            children: "\u200B"
          })) : Ie
        })),
        c.jsx(z1, f({
          "aria-invalid": m,
          value: Array.isArray(W) ? W.join(",") : W,
          name: x,
          ref: $,
          "aria-hidden": true,
          onChange: Ve,
          tabIndex: -1,
          disabled: h,
          className: Ct.nativeInput,
          autoFocus: i,
          ownerState: ce
        }, H)),
        c.jsx(B1, {
          as: g,
          className: Ct.icon,
          ownerState: ce
        }),
        c.jsx(g1, f({
          id: `menu-${x || ""}`,
          anchorEl: ae,
          open: ct,
          onClose: ge,
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center"
          },
          transformOrigin: {
            vertical: "top",
            horizontal: "center"
          }
        }, S, {
          MenuListProps: f({
            "aria-labelledby": y,
            role: "listbox",
            "aria-multiselectable": b ? "true" : void 0,
            disableListWrap: true,
            id: Ut
          }, S.MenuListProps),
          slotProps: f({}, S.slotProps, {
            paper: f({}, on, {
              style: f({
                minWidth: Et
              }, on != null ? on.style : null)
            })
          }),
          children: nt
        }))
      ]
    });
  }), U1 = V1, W1 = [
    "autoWidth",
    "children",
    "classes",
    "className",
    "defaultOpen",
    "displayEmpty",
    "IconComponent",
    "id",
    "input",
    "inputProps",
    "label",
    "labelId",
    "MenuProps",
    "multiple",
    "native",
    "onClose",
    "onOpen",
    "open",
    "renderValue",
    "SelectDisplayProps",
    "variant"
  ], H1 = [
    "root"
  ], Ea = await M("react"), K1 = (e) => {
    const { classes: t } = e;
    return t;
  }, Ui = {
    name: "MuiSelect",
    overridesResolver: (e, t) => t.root,
    shouldForwardProp: (e) => Tt(e) && e !== "variant",
    slot: "Root"
  }, q1 = Y(Lu, Ui)(""), G1 = Y(Fu, Ui)(""), X1 = Y(Pu, Ui)(""), Du = Ea.forwardRef(function(t, n) {
    const o = _e({
      name: "MuiSelect",
      props: t
    }), { autoWidth: r = false, children: a, classes: i = {}, className: s, defaultOpen: l = false, displayEmpty: u = false, IconComponent: d = Nb, id: p, input: h, inputProps: v, label: m, labelId: g, MenuProps: _, multiple: y = false, native: S = false, onClose: b, onOpen: x, open: k, renderValue: w, SelectDisplayProps: E, variant: T = "outlined" } = o, N = ne(o, W1), A = S ? C1 : U1, z = mn(), D = Un({
      props: o,
      muiFormControl: z,
      states: [
        "variant",
        "error"
      ]
    }), B = D.variant || T, j = f({}, o, {
      variant: B,
      classes: i
    }), F = K1(j), K = ne(F, H1), H = h || {
      standard: c.jsx(q1, {
        ownerState: j
      }),
      outlined: c.jsx(G1, {
        label: m,
        ownerState: j
      }),
      filled: c.jsx(X1, {
        ownerState: j
      })
    }[B], W = Ye(n, Ro(H));
    return c.jsx(Ea.Fragment, {
      children: Ea.cloneElement(H, f({
        inputComponent: A,
        inputProps: f({
          children: a,
          error: D.error,
          IconComponent: d,
          variant: B,
          type: void 0,
          multiple: y
        }, S ? {
          id: p
        } : {
          autoWidth: r,
          defaultOpen: l,
          displayEmpty: u,
          labelId: g,
          MenuProps: _,
          onClose: b,
          onOpen: x,
          open: k,
          renderValue: w,
          SelectDisplayProps: f({
            id: p
          }, E)
        }, v, {
          classes: v ? ft(K, v.classes) : K
        }, h ? h.props.inputProps : {})
      }, (y && S || u) && B === "outlined" ? {
        notched: true
      } : {}, {
        ref: W,
        className: ie(H.props.className, s, F.root)
      }, !h && {
        variant: B
      }, N))
    });
  });
  Du.muiName = "Select";
  const Y1 = Du;
  function Z1(e) {
    return xe("MuiSkeleton", e);
  }
  ye("MuiSkeleton", [
    "root",
    "text",
    "rectangular",
    "rounded",
    "circular",
    "pulse",
    "wave",
    "withChildren",
    "fitContent",
    "heightAuto"
  ]);
  const J1 = [
    "animation",
    "className",
    "component",
    "height",
    "style",
    "variant",
    "width"
  ];
  let mr = (e) => e, Vl, Ul, Wl, Hl;
  const Q1 = await M("react"), ex = (e) => {
    const { classes: t, variant: n, animation: o, hasChildren: r, width: a, height: i } = e;
    return Re({
      root: [
        "root",
        n,
        o,
        r && "withChildren",
        r && !a && "fitContent",
        r && !i && "heightAuto"
      ]
    }, Z1, t);
  }, tx = en(Vl || (Vl = mr`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`)), nx = en(Ul || (Ul = mr`
  0% {
    transform: translateX(-100%);
  }

  50% {
    /* +0.5s of delay between each loop */
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`)), ox = Y("span", {
    name: "MuiSkeleton",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.variant],
        n.animation !== false && t[n.animation],
        n.hasChildren && t.withChildren,
        n.hasChildren && !n.width && t.fitContent,
        n.hasChildren && !n.height && t.heightAuto
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    const n = Jm(e.shape.borderRadius) || "px", o = Qm(e.shape.borderRadius);
    return f({
      display: "block",
      backgroundColor: e.vars ? e.vars.palette.Skeleton.bg : Ph(e.palette.text.primary, e.palette.mode === "light" ? 0.11 : 0.13),
      height: "1.2em"
    }, t.variant === "text" && {
      marginTop: 0,
      marginBottom: 0,
      height: "auto",
      transformOrigin: "0 55%",
      transform: "scale(1, 0.60)",
      borderRadius: `${o}${n}/${Math.round(o / 0.6 * 10) / 10}${n}`,
      "&:empty:before": {
        content: '"\\00a0"'
      }
    }, t.variant === "circular" && {
      borderRadius: "50%"
    }, t.variant === "rounded" && {
      borderRadius: (e.vars || e).shape.borderRadius
    }, t.hasChildren && {
      "& > *": {
        visibility: "hidden"
      }
    }, t.hasChildren && !t.width && {
      maxWidth: "fit-content"
    }, t.hasChildren && !t.height && {
      height: "auto"
    });
  }, ({ ownerState: e }) => e.animation === "pulse" && go(Wl || (Wl = mr`
      animation: ${0} 2s ease-in-out 0.5s infinite;
    `), tx), ({ ownerState: e, theme: t }) => e.animation === "wave" && go(Hl || (Hl = mr`
      position: relative;
      overflow: hidden;

      /* Fix bug in Safari https://bugs.webkit.org/show_bug.cgi?id=68196 */
      -webkit-mask-image: -webkit-radial-gradient(white, black);

      &::after {
        animation: ${0} 2s linear 0.5s infinite;
        background: linear-gradient(
          90deg,
          transparent,
          ${0},
          transparent
        );
        content: '';
        position: absolute;
        transform: translateX(-100%); /* Avoid flash during server-side hydration */
        bottom: 0;
        left: 0;
        right: 0;
        top: 0;
      }
    `), nx, (t.vars || t).palette.action.hover)), rx = Q1.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiSkeleton"
    }), { animation: r = "pulse", className: a, component: i = "span", height: s, style: l, variant: u = "text", width: d } = o, p = ne(o, J1), h = f({}, o, {
      animation: r,
      component: i,
      variant: u,
      hasChildren: !!p.children
    }), v = ex(h);
    return c.jsx(ox, f({
      as: i,
      ref: n,
      className: ie(v.root, a),
      ownerState: h
    }, p, {
      style: f({
        width: d,
        height: s
      }, l)
    }));
  }), Zt = rx, ax = await M("react"), ix = ax.createContext({}), Xr = ix, sx = await M("react"), lx = sx.createContext({}), Wi = lx;
  function cx(e) {
    return xe("MuiStep", e);
  }
  ye("MuiStep", [
    "root",
    "horizontal",
    "vertical",
    "alternativeLabel",
    "completed"
  ]);
  const ux = [
    "active",
    "children",
    "className",
    "component",
    "completed",
    "disabled",
    "expanded",
    "index",
    "last"
  ], Uo = await M("react"), dx = (e) => {
    const { classes: t, orientation: n, alternativeLabel: o, completed: r } = e;
    return Re({
      root: [
        "root",
        n,
        o && "alternativeLabel",
        r && "completed"
      ]
    }, cx, t);
  }, px = Y("div", {
    name: "MuiStep",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.orientation],
        n.alternativeLabel && t.alternativeLabel,
        n.completed && t.completed
      ];
    }
  })(({ ownerState: e }) => f({}, e.orientation === "horizontal" && {
    paddingLeft: 8,
    paddingRight: 8
  }, e.alternativeLabel && {
    flex: 1,
    position: "relative"
  })), fx = Uo.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiStep"
    }), { active: r, children: a, className: i, component: s = "div", completed: l, disabled: u, expanded: d = false, index: p, last: h } = o, v = ne(o, ux), { activeStep: m, connector: g, alternativeLabel: _, orientation: y, nonLinear: S } = Uo.useContext(Xr);
    let [b = false, x = false, k = false] = [
      r,
      l,
      u
    ];
    m === p ? b = r !== void 0 ? r : true : !S && m > p ? x = l !== void 0 ? l : true : !S && m < p && (k = u !== void 0 ? u : true);
    const w = Uo.useMemo(() => ({
      index: p,
      last: h,
      expanded: d,
      icon: p + 1,
      active: b,
      completed: x,
      disabled: k
    }), [
      p,
      h,
      d,
      b,
      x,
      k
    ]), E = f({}, o, {
      active: b,
      orientation: y,
      alternativeLabel: _,
      completed: x,
      disabled: k,
      expanded: d,
      component: s
    }), T = dx(E), N = c.jsxs(px, f({
      as: s,
      className: ie(T.root, i),
      ref: n,
      ownerState: E
    }, v, {
      children: [
        g && _ && p !== 0 ? g : null,
        a
      ]
    }));
    return c.jsx(Wi.Provider, {
      value: w,
      children: g && !_ && p !== 0 ? c.jsxs(Uo.Fragment, {
        children: [
          g,
          N
        ]
      }) : N
    });
  }), hx = fx;
  await M("react");
  const mx = It(c.jsx("path", {
    d: "M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"
  }), "CheckCircle");
  await M("react");
  const gx = It(c.jsx("path", {
    d: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"
  }), "Warning");
  function vx(e) {
    return xe("MuiStepIcon", e);
  }
  const bx = ye("MuiStepIcon", [
    "root",
    "active",
    "completed",
    "error",
    "text"
  ]), Aa = bx;
  var Kl;
  const yx = [
    "active",
    "className",
    "completed",
    "error",
    "icon"
  ], xx = await M("react"), Sx = (e) => {
    const { classes: t, active: n, completed: o, error: r } = e;
    return Re({
      root: [
        "root",
        n && "active",
        o && "completed",
        r && "error"
      ],
      text: [
        "text"
      ]
    }, vx, t);
  }, Pa = Y(ti, {
    name: "MuiStepIcon",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })(({ theme: e }) => ({
    display: "block",
    transition: e.transitions.create("color", {
      duration: e.transitions.duration.shortest
    }),
    color: (e.vars || e).palette.text.disabled,
    [`&.${Aa.completed}`]: {
      color: (e.vars || e).palette.primary.main
    },
    [`&.${Aa.active}`]: {
      color: (e.vars || e).palette.primary.main
    },
    [`&.${Aa.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  })), Rx = Y("text", {
    name: "MuiStepIcon",
    slot: "Text",
    overridesResolver: (e, t) => t.text
  })(({ theme: e }) => ({
    fill: (e.vars || e).palette.primary.contrastText,
    fontSize: e.typography.caption.fontSize,
    fontFamily: e.typography.fontFamily
  })), _x = xx.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiStepIcon"
    }), { active: r = false, className: a, completed: i = false, error: s = false, icon: l } = o, u = ne(o, yx), d = f({}, o, {
      active: r,
      completed: i,
      error: s
    }), p = Sx(d);
    if (typeof l == "number" || typeof l == "string") {
      const h = ie(a, p.root);
      return s ? c.jsx(Pa, f({
        as: gx,
        className: h,
        ref: n,
        ownerState: d
      }, u)) : i ? c.jsx(Pa, f({
        as: mx,
        className: h,
        ref: n,
        ownerState: d
      }, u)) : c.jsxs(Pa, f({
        className: h,
        ref: n,
        ownerState: d
      }, u, {
        children: [
          Kl || (Kl = c.jsx("circle", {
            cx: "12",
            cy: "12",
            r: "12"
          })),
          c.jsx(Rx, {
            className: p.text,
            x: "12",
            y: "12",
            textAnchor: "middle",
            dominantBaseline: "central",
            ownerState: d,
            children: l
          })
        ]
      }));
    }
    return l;
  }), Cx = _x;
  function $x(e) {
    return xe("MuiStepLabel", e);
  }
  const wx = ye("MuiStepLabel", [
    "root",
    "horizontal",
    "vertical",
    "label",
    "active",
    "completed",
    "error",
    "disabled",
    "iconContainer",
    "alternativeLabel",
    "labelContainer"
  ]), Jt = wx, kx = [
    "children",
    "className",
    "componentsProps",
    "error",
    "icon",
    "optional",
    "slotProps",
    "StepIconComponent",
    "StepIconProps"
  ], Ia = await M("react"), Tx = (e) => {
    const { classes: t, orientation: n, active: o, completed: r, error: a, disabled: i, alternativeLabel: s } = e;
    return Re({
      root: [
        "root",
        n,
        a && "error",
        i && "disabled",
        s && "alternativeLabel"
      ],
      label: [
        "label",
        o && "active",
        r && "completed",
        a && "error",
        i && "disabled",
        s && "alternativeLabel"
      ],
      iconContainer: [
        "iconContainer",
        o && "active",
        r && "completed",
        a && "error",
        i && "disabled",
        s && "alternativeLabel"
      ],
      labelContainer: [
        "labelContainer",
        s && "alternativeLabel"
      ]
    }, $x, t);
  }, Ex = Y("span", {
    name: "MuiStepLabel",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.orientation]
      ];
    }
  })(({ ownerState: e }) => f({
    display: "flex",
    alignItems: "center",
    [`&.${Jt.alternativeLabel}`]: {
      flexDirection: "column"
    },
    [`&.${Jt.disabled}`]: {
      cursor: "default"
    }
  }, e.orientation === "vertical" && {
    textAlign: "left",
    padding: "8px 0"
  })), Ax = Y("span", {
    name: "MuiStepLabel",
    slot: "Label",
    overridesResolver: (e, t) => t.label
  })(({ theme: e }) => f({}, e.typography.body2, {
    display: "block",
    transition: e.transitions.create("color", {
      duration: e.transitions.duration.shortest
    }),
    [`&.${Jt.active}`]: {
      color: (e.vars || e).palette.text.primary,
      fontWeight: 500
    },
    [`&.${Jt.completed}`]: {
      color: (e.vars || e).palette.text.primary,
      fontWeight: 500
    },
    [`&.${Jt.alternativeLabel}`]: {
      marginTop: 16
    },
    [`&.${Jt.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  })), Px = Y("span", {
    name: "MuiStepLabel",
    slot: "IconContainer",
    overridesResolver: (e, t) => t.iconContainer
  })(() => ({
    flexShrink: 0,
    display: "flex",
    paddingRight: 8,
    [`&.${Jt.alternativeLabel}`]: {
      paddingRight: 0
    }
  })), Ix = Y("span", {
    name: "MuiStepLabel",
    slot: "LabelContainer",
    overridesResolver: (e, t) => t.labelContainer
  })(({ theme: e }) => ({
    width: "100%",
    color: (e.vars || e).palette.text.secondary,
    [`&.${Jt.alternativeLabel}`]: {
      textAlign: "center"
    }
  })), Vu = Ia.forwardRef(function(t, n) {
    var o;
    const r = _e({
      props: t,
      name: "MuiStepLabel"
    }), { children: a, className: i, componentsProps: s = {}, error: l = false, icon: u, optional: d, slotProps: p = {}, StepIconComponent: h, StepIconProps: v } = r, m = ne(r, kx), { alternativeLabel: g, orientation: _ } = Ia.useContext(Xr), { active: y, disabled: S, completed: b, icon: x } = Ia.useContext(Wi), k = u || x;
    let w = h;
    k && !w && (w = Cx);
    const E = f({}, r, {
      active: y,
      alternativeLabel: g,
      completed: b,
      disabled: S,
      error: l,
      orientation: _
    }), T = Tx(E), N = (o = p.label) != null ? o : s.label;
    return c.jsxs(Ex, f({
      className: ie(T.root, i),
      ref: n,
      ownerState: E
    }, m, {
      children: [
        k || w ? c.jsx(Px, {
          className: T.iconContainer,
          ownerState: E,
          children: c.jsx(w, f({
            completed: b,
            active: y,
            error: l,
            icon: k
          }, v))
        }) : null,
        c.jsxs(Ix, {
          className: T.labelContainer,
          ownerState: E,
          children: [
            a ? c.jsx(Ax, f({
              ownerState: E
            }, N, {
              className: ie(T.label, N == null ? void 0 : N.className),
              children: a
            })) : null,
            d
          ]
        })
      ]
    }));
  });
  Vu.muiName = "StepLabel";
  const Mx = Vu;
  function Lx(e) {
    return xe("MuiStepConnector", e);
  }
  ye("MuiStepConnector", [
    "root",
    "horizontal",
    "vertical",
    "alternativeLabel",
    "active",
    "completed",
    "disabled",
    "line",
    "lineHorizontal",
    "lineVertical"
  ]);
  const Nx = [
    "className"
  ], Ma = await M("react"), jx = (e) => {
    const { classes: t, orientation: n, alternativeLabel: o, active: r, completed: a, disabled: i } = e, s = {
      root: [
        "root",
        n,
        o && "alternativeLabel",
        r && "active",
        a && "completed",
        i && "disabled"
      ],
      line: [
        "line",
        `line${U(n)}`
      ]
    };
    return Re(s, Lx, t);
  }, Ox = Y("div", {
    name: "MuiStepConnector",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.orientation],
        n.alternativeLabel && t.alternativeLabel,
        n.completed && t.completed
      ];
    }
  })(({ ownerState: e }) => f({
    flex: "1 1 auto"
  }, e.orientation === "vertical" && {
    marginLeft: 12
  }, e.alternativeLabel && {
    position: "absolute",
    top: 8 + 4,
    left: "calc(-50% + 20px)",
    right: "calc(50% + 20px)"
  })), Bx = Y("span", {
    name: "MuiStepConnector",
    slot: "Line",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.line,
        t[`line${U(n.orientation)}`]
      ];
    }
  })(({ ownerState: e, theme: t }) => {
    const n = t.palette.mode === "light" ? t.palette.grey[400] : t.palette.grey[600];
    return f({
      display: "block",
      borderColor: t.vars ? t.vars.palette.StepConnector.border : n
    }, e.orientation === "horizontal" && {
      borderTopStyle: "solid",
      borderTopWidth: 1
    }, e.orientation === "vertical" && {
      borderLeftStyle: "solid",
      borderLeftWidth: 1,
      minHeight: 24
    });
  }), zx = Ma.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiStepConnector"
    }), { className: r } = o, a = ne(o, Nx), { alternativeLabel: i, orientation: s = "horizontal" } = Ma.useContext(Xr), { active: l, disabled: u, completed: d } = Ma.useContext(Wi), p = f({}, o, {
      alternativeLabel: i,
      orientation: s,
      active: l,
      completed: d,
      disabled: u
    }), h = jx(p);
    return c.jsx(Ox, f({
      className: ie(h.root, r),
      ref: n,
      ownerState: p
    }, a, {
      children: c.jsx(Bx, {
        className: h.line,
        ownerState: p
      })
    }));
  }), Fx = zx;
  function Dx(e) {
    return xe("MuiStepper", e);
  }
  ye("MuiStepper", [
    "root",
    "horizontal",
    "vertical",
    "nonLinear",
    "alternativeLabel"
  ]);
  const Vx = [
    "activeStep",
    "alternativeLabel",
    "children",
    "className",
    "component",
    "connector",
    "nonLinear",
    "orientation"
  ], Wo = await M("react"), Ux = (e) => {
    const { orientation: t, nonLinear: n, alternativeLabel: o, classes: r } = e;
    return Re({
      root: [
        "root",
        t,
        n && "nonLinear",
        o && "alternativeLabel"
      ]
    }, Dx, r);
  }, Wx = Y("div", {
    name: "MuiStepper",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: n } = e;
      return [
        t.root,
        t[n.orientation],
        n.alternativeLabel && t.alternativeLabel,
        n.nonLinear && t.nonLinear
      ];
    }
  })(({ ownerState: e }) => f({
    display: "flex"
  }, e.orientation === "horizontal" && {
    flexDirection: "row",
    alignItems: "center"
  }, e.orientation === "vertical" && {
    flexDirection: "column"
  }, e.alternativeLabel && {
    alignItems: "flex-start"
  })), Hx = c.jsx(Fx, {}), Kx = Wo.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiStepper"
    }), { activeStep: r = 0, alternativeLabel: a = false, children: i, className: s, component: l = "div", connector: u = Hx, nonLinear: d = false, orientation: p = "horizontal" } = o, h = ne(o, Vx), v = f({}, o, {
      nonLinear: d,
      alternativeLabel: a,
      orientation: p,
      component: l
    }), m = Ux(v), g = Wo.Children.toArray(i).filter(Boolean), _ = g.map((S, b) => Wo.cloneElement(S, f({
      index: b,
      last: b + 1 === g.length
    }, S.props))), y = Wo.useMemo(() => ({
      activeStep: r,
      alternativeLabel: a,
      connector: u,
      nonLinear: d,
      orientation: p
    }), [
      r,
      a,
      u,
      d,
      p
    ]);
    return c.jsx(Xr.Provider, {
      value: y,
      children: c.jsx(Wx, f({
        as: l,
        ownerState: v,
        className: ie(m.root, s),
        ref: n
      }, h, {
        children: _
      }))
    });
  }), qx = Kx;
  function Gx(e) {
    return xe("MuiTextField", e);
  }
  ye("MuiTextField", [
    "root"
  ]);
  const Xx = [
    "autoComplete",
    "autoFocus",
    "children",
    "className",
    "color",
    "defaultValue",
    "disabled",
    "error",
    "FormHelperTextProps",
    "fullWidth",
    "helperText",
    "id",
    "InputLabelProps",
    "inputProps",
    "InputProps",
    "inputRef",
    "label",
    "maxRows",
    "minRows",
    "multiline",
    "name",
    "onBlur",
    "onChange",
    "onFocus",
    "placeholder",
    "required",
    "rows",
    "select",
    "SelectProps",
    "type",
    "value",
    "variant"
  ], Yx = await M("react"), Zx = {
    standard: Lu,
    filled: Pu,
    outlined: Fu
  }, Jx = (e) => {
    const { classes: t } = e;
    return Re({
      root: [
        "root"
      ]
    }, Gx, t);
  }, Qx = Y(ey, {
    name: "MuiTextField",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({}), eS = Yx.forwardRef(function(t, n) {
    const o = _e({
      props: t,
      name: "MuiTextField"
    }), { autoComplete: r, autoFocus: a = false, children: i, className: s, color: l = "primary", defaultValue: u, disabled: d = false, error: p = false, FormHelperTextProps: h, fullWidth: v = false, helperText: m, id: g, InputLabelProps: _, inputProps: y, InputProps: S, inputRef: b, label: x, maxRows: k, minRows: w, multiline: E = false, name: T, onBlur: N, onChange: A, onFocus: z, placeholder: D, required: B = false, rows: j, select: F = false, SelectProps: K, type: H, value: W, variant: re = "outlined" } = o, oe = ne(o, Xx), pe = f({}, o, {
      autoFocus: a,
      color: l,
      disabled: d,
      error: p,
      fullWidth: v,
      multiline: E,
      required: B,
      select: F,
      variant: re
    }), $ = Jx(pe), L = {};
    re === "outlined" && (_ && typeof _.shrink < "u" && (L.notched = _.shrink), L.label = x), F && ((!K || !K.native) && (L.id = void 0), L["aria-describedby"] = void 0);
    const I = zr(g), X = m && I ? `${I}-helper-text` : void 0, P = x && I ? `${I}-label` : void 0, Z = Zx[re], ee = c.jsx(Z, f({
      "aria-describedby": X,
      autoComplete: r,
      autoFocus: a,
      defaultValue: u,
      fullWidth: v,
      multiline: E,
      name: T,
      rows: j,
      maxRows: k,
      minRows: w,
      type: H,
      value: W,
      id: I,
      inputRef: b,
      onBlur: N,
      onChange: A,
      onFocus: z,
      placeholder: D,
      inputProps: y
    }, L, S));
    return c.jsxs(Qx, f({
      className: ie($.root, s),
      disabled: d,
      error: p,
      fullWidth: v,
      ref: n,
      required: B,
      color: l,
      variant: re,
      ownerState: pe
    }, oe, {
      children: [
        x != null && x !== "" && c.jsx(zy, f({
          htmlFor: I,
          id: P
        }, _, {
          children: x
        })),
        F ? c.jsx(Y1, f({
          "aria-describedby": X,
          id: I,
          labelId: P,
          value: W,
          input: ee
        }, K, {
          children: i
        })) : ee,
        m && c.jsx(ly, f({
          id: X
        }, h, {
          children: m
        }))
      ]
    }));
  }), gr = eS, Be = await M("react"), tS = await M("react-dom");
  function nS(e) {
    const t = new Error(e);
    if (t.stack === void 0)
      try {
        throw t;
      } catch {
      }
    return t;
  }
  var oS = nS, ve = oS;
  function rS(e) {
    return !!e && typeof e.then == "function";
  }
  var Le = rS;
  function aS(e, t) {
    if (e != null)
      return e;
    throw ve(t ?? "Got unexpected null or undefined");
  }
  var Oe = aS;
  function me(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    }) : e[t] = n, e;
  }
  class Yr {
    getValue() {
      throw ve("BaseLoadable");
    }
    toPromise() {
      throw ve("BaseLoadable");
    }
    valueMaybe() {
      throw ve("BaseLoadable");
    }
    valueOrThrow() {
      throw ve(`Loadable expected value, but in "${this.state}" state`);
    }
    promiseMaybe() {
      throw ve("BaseLoadable");
    }
    promiseOrThrow() {
      throw ve(`Loadable expected promise, but in "${this.state}" state`);
    }
    errorMaybe() {
      throw ve("BaseLoadable");
    }
    errorOrThrow() {
      throw ve(`Loadable expected error, but in "${this.state}" state`);
    }
    is(t) {
      return t.state === this.state && t.contents === this.contents;
    }
    map(t) {
      throw ve("BaseLoadable");
    }
  }
  class iS extends Yr {
    constructor(t) {
      super(), me(this, "state", "hasValue"), me(this, "contents", void 0), this.contents = t;
    }
    getValue() {
      return this.contents;
    }
    toPromise() {
      return Promise.resolve(this.contents);
    }
    valueMaybe() {
      return this.contents;
    }
    valueOrThrow() {
      return this.contents;
    }
    promiseMaybe() {
    }
    errorMaybe() {
    }
    map(t) {
      try {
        const n = t(this.contents);
        return Le(n) ? fn(n) : jn(n) ? n : Co(n);
      } catch (n) {
        return Le(n) ? fn(n.next(() => this.map(t))) : Zr(n);
      }
    }
  }
  class sS extends Yr {
    constructor(t) {
      super(), me(this, "state", "hasError"), me(this, "contents", void 0), this.contents = t;
    }
    getValue() {
      throw this.contents;
    }
    toPromise() {
      return Promise.reject(this.contents);
    }
    valueMaybe() {
    }
    promiseMaybe() {
    }
    errorMaybe() {
      return this.contents;
    }
    errorOrThrow() {
      return this.contents;
    }
    map(t) {
      return this;
    }
  }
  class Uu extends Yr {
    constructor(t) {
      super(), me(this, "state", "loading"), me(this, "contents", void 0), this.contents = t;
    }
    getValue() {
      throw this.contents;
    }
    toPromise() {
      return this.contents;
    }
    valueMaybe() {
    }
    promiseMaybe() {
      return this.contents;
    }
    promiseOrThrow() {
      return this.contents;
    }
    errorMaybe() {
    }
    map(t) {
      return fn(this.contents.then((n) => {
        const o = t(n);
        if (jn(o)) {
          const r = o;
          switch (r.state) {
            case "hasValue":
              return r.contents;
            case "hasError":
              throw r.contents;
            case "loading":
              return r.contents;
          }
        }
        return o;
      }).catch((n) => {
        if (Le(n))
          return n.then(() => this.map(t).contents);
        throw n;
      }));
    }
  }
  function Co(e) {
    return Object.freeze(new iS(e));
  }
  function Zr(e) {
    return Object.freeze(new sS(e));
  }
  function fn(e) {
    return Object.freeze(new Uu(e));
  }
  function Wu() {
    return Object.freeze(new Uu(new Promise(() => {
    })));
  }
  function lS(e) {
    return e.every((t) => t.state === "hasValue") ? Co(e.map((t) => t.contents)) : e.some((t) => t.state === "hasError") ? Zr(Oe(e.find((t) => t.state === "hasError"), "Invalid loadable passed to loadableAll").contents) : fn(Promise.all(e.map((t) => t.contents)));
  }
  function Hu(e) {
    const n = (Array.isArray(e) ? e : Object.getOwnPropertyNames(e).map((r) => e[r])).map((r) => jn(r) ? r : Le(r) ? fn(r) : Co(r)), o = lS(n);
    return Array.isArray(e) ? o : o.map((r) => Object.getOwnPropertyNames(e).reduce((a, i, s) => ({
      ...a,
      [i]: r[s]
    }), {}));
  }
  function jn(e) {
    return e instanceof Yr;
  }
  const cS = {
    of: (e) => Le(e) ? fn(e) : jn(e) ? e : Co(e),
    error: (e) => Zr(e),
    loading: () => Wu(),
    all: Hu,
    isLoadable: jn
  };
  var gn = {
    loadableWithValue: Co,
    loadableWithError: Zr,
    loadableWithPromise: fn,
    loadableLoading: Wu,
    loadableAll: Hu,
    isLoadable: jn,
    RecoilLoadable: cS
  }, uS = gn.loadableWithValue, dS = gn.loadableWithError, pS = gn.loadableWithPromise, fS = gn.loadableLoading, hS = gn.loadableAll, mS = gn.isLoadable, gS = gn.RecoilLoadable, $o = Object.freeze({
    __proto__: null,
    loadableWithValue: uS,
    loadableWithError: dS,
    loadableWithPromise: pS,
    loadableLoading: fS,
    loadableAll: hS,
    isLoadable: mS,
    RecoilLoadable: gS
  });
  const ii = {
    RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED: true,
    RECOIL_GKS_ENABLED: /* @__PURE__ */ new Set([
      "recoil_hamt_2020",
      "recoil_sync_external_store",
      "recoil_suppress_rerender_in_callback",
      "recoil_memory_managament_2020"
    ])
  };
  function vS(e, t) {
    var n, o;
    const r = (n = {}[e]) === null || n === void 0 || (o = n.toLowerCase()) === null || o === void 0 ? void 0 : o.trim();
    if (r == null || r === "")
      return;
    if (![
      "true",
      "false"
    ].includes(r))
      throw ve(`{"env":{}}.env.${e} value must be 'true', 'false', or empty: ${r}`);
    t(r === "true");
  }
  function bS(e, t) {
    var n;
    const o = (n = {}[e]) === null || n === void 0 ? void 0 : n.trim();
    o == null || o === "" || t(o.split(/\s*,\s*|\s+/));
  }
  function yS() {
    var e;
    typeof {
      env: {}
    } > "u" || ((e = {
      env: {}
    }) === null || e === void 0 ? void 0 : e.env) != null && (vS("RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED", (t) => {
      ii.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED = t;
    }), bS("RECOIL_GKS_ENABLED", (t) => {
      t.forEach((n) => {
        ii.RECOIL_GKS_ENABLED.add(n);
      });
    }));
  }
  yS();
  var Wn = ii;
  function Jr(e) {
    return Wn.RECOIL_GKS_ENABLED.has(e);
  }
  Jr.setPass = (e) => {
    Wn.RECOIL_GKS_ENABLED.add(e);
  };
  Jr.setFail = (e) => {
    Wn.RECOIL_GKS_ENABLED.delete(e);
  };
  Jr.clear = () => {
    Wn.RECOIL_GKS_ENABLED.clear();
  };
  var Ee = Jr;
  function xS(e, t, { error: n } = {}) {
    return null;
  }
  var SS = xS, Hi = SS, La, Na, ja;
  const RS = (La = Be.createMutableSource) !== null && La !== void 0 ? La : Be.unstable_createMutableSource, Ku = (Na = Be.useMutableSource) !== null && Na !== void 0 ? Na : Be.unstable_useMutableSource, qu = (ja = Be.useSyncExternalStore) !== null && ja !== void 0 ? ja : Be.unstable_useSyncExternalStore;
  function _S() {
    var e;
    const { ReactCurrentDispatcher: t, ReactCurrentOwner: n } = Be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    return ((e = t == null ? void 0 : t.current) !== null && e !== void 0 ? e : n.currentDispatcher).useSyncExternalStore != null;
  }
  function CS() {
    return Ee("recoil_transition_support") ? {
      mode: "TRANSITION_SUPPORT",
      early: true,
      concurrent: true
    } : Ee("recoil_sync_external_store") && qu != null ? {
      mode: "SYNC_EXTERNAL_STORE",
      early: true,
      concurrent: false
    } : Ee("recoil_mutable_source") && Ku != null && typeof window < "u" && !window.$disableRecoilValueMutableSource_TEMP_HACK_DO_NOT_USE ? Ee("recoil_suppress_rerender_in_callback") ? {
      mode: "MUTABLE_SOURCE",
      early: true,
      concurrent: true
    } : {
      mode: "MUTABLE_SOURCE",
      early: false,
      concurrent: false
    } : Ee("recoil_suppress_rerender_in_callback") ? {
      mode: "LEGACY",
      early: true,
      concurrent: false
    } : {
      mode: "LEGACY",
      early: false,
      concurrent: false
    };
  }
  function $S() {
    return false;
  }
  var wo = {
    createMutableSource: RS,
    useMutableSource: Ku,
    useSyncExternalStore: qu,
    currentRendererSupportsUseSyncExternalStore: _S,
    reactMode: CS,
    isFastRefreshEnabled: $S
  };
  class Ki {
    constructor(t) {
      me(this, "key", void 0), this.key = t;
    }
    toJSON() {
      return {
        key: this.key
      };
    }
  }
  class Gu extends Ki {
  }
  class Xu extends Ki {
  }
  function wS(e) {
    return e instanceof Gu || e instanceof Xu;
  }
  var Qr = {
    AbstractRecoilValue: Ki,
    RecoilState: Gu,
    RecoilValueReadOnly: Xu,
    isRecoilValue: wS
  }, kS = Qr.AbstractRecoilValue, TS = Qr.RecoilState, ES = Qr.RecoilValueReadOnly, AS = Qr.isRecoilValue, On = Object.freeze({
    __proto__: null,
    AbstractRecoilValue: kS,
    RecoilState: TS,
    RecoilValueReadOnly: ES,
    isRecoilValue: AS
  });
  function PS(e, t) {
    return function* () {
      let n = 0;
      for (const o of e)
        yield t(o, n++);
    }();
  }
  var ea = PS;
  class Yu {
  }
  const IS = new Yu(), hn = /* @__PURE__ */ new Map(), qi = /* @__PURE__ */ new Map();
  function MS(e) {
    return ea(e, (t) => Oe(qi.get(t)));
  }
  function LS(e) {
    if (hn.has(e)) {
      const t = `Duplicate atom key "${e}". This is a FATAL ERROR in
      production. But it is safe to ignore this warning if it occurred because of
      hot module replacement.`;
      console.warn(t);
    }
  }
  function NS(e) {
    Wn.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED && LS(e.key), hn.set(e.key, e);
    const t = e.set == null ? new On.RecoilValueReadOnly(e.key) : new On.RecoilState(e.key);
    return qi.set(e.key, t), t;
  }
  class Zu extends Error {
  }
  function jS(e) {
    const t = hn.get(e);
    if (t == null)
      throw new Zu(`Missing definition for RecoilValue: "${e}""`);
    return t;
  }
  function OS(e) {
    return hn.get(e);
  }
  const vr = /* @__PURE__ */ new Map();
  function BS(e) {
    var t;
    if (!Ee("recoil_memory_managament_2020"))
      return;
    const n = hn.get(e);
    if (n != null && (t = n.shouldDeleteConfigOnRelease) !== null && t !== void 0 && t.call(n)) {
      var o;
      hn.delete(e), (o = Ju(e)) === null || o === void 0 || o(), vr.delete(e);
    }
  }
  function zS(e, t) {
    Ee("recoil_memory_managament_2020") && (t === void 0 ? vr.delete(e) : vr.set(e, t));
  }
  function Ju(e) {
    return vr.get(e);
  }
  var st = {
    nodes: hn,
    recoilValues: qi,
    registerNode: NS,
    getNode: jS,
    getNodeMaybe: OS,
    deleteNodeConfigIfPossible: BS,
    setConfigDeletionHandler: zS,
    getConfigDeletionHandler: Ju,
    recoilValuesForKeys: MS,
    NodeMissingError: Zu,
    DefaultValue: Yu,
    DEFAULT_VALUE: IS
  };
  function FS(e, t) {
    t();
  }
  var DS = {
    enqueueExecution: FS
  };
  function VS(e, t) {
    return t = {
      exports: {}
    }, e(t, t.exports), t.exports;
  }
  var US = VS(function(e) {
    var t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(C) {
      return typeof C;
    } : function(C) {
      return C && typeof Symbol == "function" && C.constructor === Symbol && C !== Symbol.prototype ? "symbol" : typeof C;
    }, n = {}, o = 5, r = Math.pow(2, o), a = r - 1, i = r / 2, s = r / 4, l = {}, u = function(R) {
      return function() {
        return R;
      };
    }, d = n.hash = function(C) {
      var R = typeof C > "u" ? "undefined" : t(C);
      if (R === "number")
        return C;
      R !== "string" && (C += "");
      for (var O = 0, q = 0, G = C.length; q < G; ++q) {
        var J = C.charCodeAt(q);
        O = (O << 5) - O + J | 0;
      }
      return O;
    }, p = function(R) {
      return R -= R >> 1 & 1431655765, R = (R & 858993459) + (R >> 2 & 858993459), R = R + (R >> 4) & 252645135, R += R >> 8, R += R >> 16, R & 127;
    }, h = function(R, O) {
      return O >>> R & a;
    }, v = function(R) {
      return 1 << R;
    }, m = function(R, O) {
      return p(R & O - 1);
    }, g = function(R, O, q, G) {
      var J = G;
      if (!R) {
        var fe = G.length;
        J = new Array(fe);
        for (var ue = 0; ue < fe; ++ue)
          J[ue] = G[ue];
      }
      return J[O] = q, J;
    }, _ = function(R, O, q) {
      var G = q.length - 1, J = 0, fe = 0, ue = q;
      if (R)
        J = fe = O;
      else
        for (ue = new Array(G); J < O; )
          ue[fe++] = q[J++];
      for (++J; J <= G; )
        ue[fe++] = q[J++];
      return R && (ue.length = G), ue;
    }, y = function(R, O, q, G) {
      var J = G.length;
      if (R) {
        for (var fe = J; fe >= O; )
          G[fe--] = G[fe];
        return G[O] = q, G;
      }
      for (var ue = 0, de = 0, be = new Array(J + 1); ue < O; )
        be[de++] = G[ue++];
      for (be[O] = q; ue < J; )
        be[++de] = G[ue++];
      return be;
    }, S = 1, b = 2, x = 3, k = 4, w = {
      __hamt_isEmpty: true
    }, E = function(R) {
      return R === w || R && R.__hamt_isEmpty;
    }, T = function(R, O, q, G) {
      return {
        type: S,
        edit: R,
        hash: O,
        key: q,
        value: G,
        _modify: W
      };
    }, N = function(R, O, q) {
      return {
        type: b,
        edit: R,
        hash: O,
        children: q,
        _modify: re
      };
    }, A = function(R, O, q) {
      return {
        type: x,
        edit: R,
        mask: O,
        children: q,
        _modify: oe
      };
    }, z = function(R, O, q) {
      return {
        type: k,
        edit: R,
        size: O,
        children: q,
        _modify: pe
      };
    }, D = function(R) {
      return R === w || R.type === S || R.type === b;
    }, B = function(R, O, q, G, J) {
      for (var fe = [], ue = G, de = 0, be = 0; ue; ++be)
        ue & 1 && (fe[be] = J[de++]), ue >>>= 1;
      return fe[O] = q, z(R, de + 1, fe);
    }, j = function(R, O, q, G) {
      for (var J = new Array(O - 1), fe = 0, ue = 0, de = 0, be = G.length; de < be; ++de)
        if (de !== q) {
          var Ne = G[de];
          Ne && !E(Ne) && (J[fe++] = Ne, ue |= 1 << de);
        }
      return A(R, ue, J);
    }, F = function C(R, O, q, G, J, fe) {
      if (q === J)
        return N(R, q, [
          fe,
          G
        ]);
      var ue = h(O, q), de = h(O, J);
      return A(R, v(ue) | v(de), ue === de ? [
        C(R, O + o, q, G, J, fe)
      ] : ue < de ? [
        G,
        fe
      ] : [
        fe,
        G
      ]);
    }, K = function(R, O, q, G, J, fe, ue, de) {
      for (var be = J.length, Ne = 0; Ne < be; ++Ne) {
        var ot = J[Ne];
        if (q(ue, ot.key)) {
          var Ge = ot.value, mt = fe(Ge);
          return mt === Ge ? J : mt === l ? (--de.value, _(R, Ne, J)) : g(R, Ne, T(O, G, ue, mt), J);
        }
      }
      var $t = fe();
      return $t === l ? J : (++de.value, g(R, be, T(O, G, ue, $t), J));
    }, H = function(R, O) {
      return R === O.edit;
    }, W = function(R, O, q, G, J, fe, ue) {
      if (O(fe, this.key)) {
        var de = G(this.value);
        return de === this.value ? this : de === l ? (--ue.value, w) : H(R, this) ? (this.value = de, this) : T(R, J, fe, de);
      }
      var be = G();
      return be === l ? this : (++ue.value, F(R, q, this.hash, this, J, T(R, J, fe, be)));
    }, re = function(R, O, q, G, J, fe, ue) {
      if (J === this.hash) {
        var de = H(R, this), be = K(de, R, O, this.hash, this.children, G, fe, ue);
        return be === this.children ? this : be.length > 1 ? N(R, this.hash, be) : be[0];
      }
      var Ne = G();
      return Ne === l ? this : (++ue.value, F(R, q, this.hash, this, J, T(R, J, fe, Ne)));
    }, oe = function(R, O, q, G, J, fe, ue) {
      var de = this.mask, be = this.children, Ne = h(q, J), ot = v(Ne), Ge = m(de, ot), mt = de & ot, $t = mt ? be[Ge] : w, yn = $t._modify(R, O, q + o, G, J, fe, ue);
      if ($t === yn)
        return this;
      var Mo = H(R, this), qn = de, Gn = void 0;
      if (mt && E(yn)) {
        if (qn &= ~ot, !qn)
          return w;
        if (be.length <= 2 && D(be[Ge ^ 1]))
          return be[Ge ^ 1];
        Gn = _(Mo, Ge, be);
      } else if (!mt && !E(yn)) {
        if (be.length >= i)
          return B(R, Ne, yn, de, be);
        qn |= ot, Gn = y(Mo, Ge, yn, be);
      } else
        Gn = g(Mo, Ge, yn, be);
      return Mo ? (this.mask = qn, this.children = Gn, this) : A(R, qn, Gn);
    }, pe = function(R, O, q, G, J, fe, ue) {
      var de = this.size, be = this.children, Ne = h(q, J), ot = be[Ne], Ge = (ot || w)._modify(R, O, q + o, G, J, fe, ue);
      if (ot === Ge)
        return this;
      var mt = H(R, this), $t = void 0;
      if (E(ot) && !E(Ge))
        ++de, $t = g(mt, Ne, Ge, be);
      else if (!E(ot) && E(Ge)) {
        if (--de, de <= s)
          return j(R, de, Ne, be);
        $t = g(mt, Ne, w, be);
      } else
        $t = g(mt, Ne, Ge, be);
      return mt ? (this.size = de, this.children = $t, this) : z(R, de, $t);
    };
    w._modify = function(C, R, O, q, G, J, fe) {
      var ue = q();
      return ue === l ? w : (++fe.value, T(C, G, J, ue));
    };
    function $(C, R, O, q, G) {
      this._editable = C, this._edit = R, this._config = O, this._root = q, this._size = G;
    }
    $.prototype.setTree = function(C, R) {
      return this._editable ? (this._root = C, this._size = R, this) : C === this._root ? this : new $(this._editable, this._edit, this._config, C, R);
    };
    var L = n.tryGetHash = function(C, R, O, q) {
      for (var G = q._root, J = 0, fe = q._config.keyEq; ; )
        switch (G.type) {
          case S:
            return fe(O, G.key) ? G.value : C;
          case b: {
            if (R === G.hash)
              for (var ue = G.children, de = 0, be = ue.length; de < be; ++de) {
                var Ne = ue[de];
                if (fe(O, Ne.key))
                  return Ne.value;
              }
            return C;
          }
          case x: {
            var ot = h(J, R), Ge = v(ot);
            if (G.mask & Ge) {
              G = G.children[m(G.mask, Ge)], J += o;
              break;
            }
            return C;
          }
          case k: {
            if (G = G.children[h(J, R)], G) {
              J += o;
              break;
            }
            return C;
          }
          default:
            return C;
        }
    };
    $.prototype.tryGetHash = function(C, R, O) {
      return L(C, R, O, this);
    };
    var I = n.tryGet = function(C, R, O) {
      return L(C, O._config.hash(R), R, O);
    };
    $.prototype.tryGet = function(C, R) {
      return I(C, R, this);
    };
    var X = n.getHash = function(C, R, O) {
      return L(void 0, C, R, O);
    };
    $.prototype.getHash = function(C, R) {
      return X(C, R, this);
    }, n.get = function(C, R) {
      return L(void 0, R._config.hash(C), C, R);
    }, $.prototype.get = function(C, R) {
      return I(R, C, this);
    };
    var P = n.has = function(C, R, O) {
      return L(l, C, R, O) !== l;
    };
    $.prototype.hasHash = function(C, R) {
      return P(C, R, this);
    };
    var Z = n.has = function(C, R) {
      return P(R._config.hash(C), C, R);
    };
    $.prototype.has = function(C) {
      return Z(C, this);
    };
    var ee = function(R, O) {
      return R === O;
    };
    n.make = function(C) {
      return new $(0, 0, {
        keyEq: C && C.keyEq || ee,
        hash: C && C.hash || d
      }, w, 0);
    }, n.empty = n.make();
    var V = n.isEmpty = function(C) {
      return C && !!E(C._root);
    };
    $.prototype.isEmpty = function() {
      return V(this);
    };
    var he = n.modifyHash = function(C, R, O, q) {
      var G = {
        value: q._size
      }, J = q._root._modify(q._editable ? q._edit : NaN, q._config.keyEq, 0, C, R, O, G);
      return q.setTree(J, G.value);
    };
    $.prototype.modifyHash = function(C, R, O) {
      return he(O, C, R, this);
    };
    var ae = n.modify = function(C, R, O) {
      return he(C, O._config.hash(R), R, O);
    };
    $.prototype.modify = function(C, R) {
      return ae(R, C, this);
    };
    var se = n.setHash = function(C, R, O, q) {
      return he(u(O), C, R, q);
    };
    $.prototype.setHash = function(C, R, O) {
      return se(C, R, O, this);
    };
    var te = n.set = function(C, R, O) {
      return se(O._config.hash(C), C, R, O);
    };
    $.prototype.set = function(C, R) {
      return te(C, R, this);
    };
    var ge = u(l), Ce = n.removeHash = function(C, R, O) {
      return he(ge, C, R, O);
    };
    $.prototype.removeHash = $.prototype.deleteHash = function(C, R) {
      return Ce(C, R, this);
    };
    var Ve = n.remove = function(C, R) {
      return Ce(R._config.hash(C), C, R);
    };
    $.prototype.remove = $.prototype.delete = function(C) {
      return Ve(C, this);
    };
    var Pe = n.beginMutation = function(C) {
      return new $(C._editable + 1, C._edit + 1, C._config, C._root, C._size);
    };
    $.prototype.beginMutation = function() {
      return Pe(this);
    };
    var et = n.endMutation = function(C) {
      return C._editable = C._editable && C._editable - 1, C;
    };
    $.prototype.endMutation = function() {
      return et(this);
    };
    var ct = n.mutate = function(C, R) {
      var O = Pe(R);
      return C(O), et(O);
    };
    $.prototype.mutate = function(C) {
      return ct(C, this);
    };
    var Ze = function(R) {
      return R && Ie(R[0], R[1], R[2], R[3], R[4]);
    }, Ie = function(R, O, q, G, J) {
      for (; q < R; ) {
        var fe = O[q++];
        if (fe && !E(fe))
          return ht(fe, G, [
            R,
            O,
            q,
            G,
            J
          ]);
      }
      return Ze(J);
    }, ht = function(R, O, q) {
      switch (R.type) {
        case S:
          return {
            value: O(R),
            rest: q
          };
        case b:
        case k:
        case x:
          var G = R.children;
          return Ie(G.length, G, 0, O, q);
        default:
          return Ze(q);
      }
    }, Je = {
      done: true
    };
    function we(C) {
      this.v = C;
    }
    we.prototype.next = function() {
      if (!this.v)
        return Je;
      var C = this.v;
      return this.v = Ze(C.rest), C;
    }, we.prototype[Symbol.iterator] = function() {
      return this;
    };
    var nt = function(R, O) {
      return new we(ht(R._root, O));
    }, Et = function(R) {
      return [
        R.key,
        R.value
      ];
    }, _t = n.entries = function(C) {
      return nt(C, Et);
    };
    $.prototype.entries = $.prototype[Symbol.iterator] = function() {
      return _t(this);
    };
    var ke = function(R) {
      return R.key;
    }, ce = n.keys = function(C) {
      return nt(C, ke);
    };
    $.prototype.keys = function() {
      return ce(this);
    };
    var Ct = function(R) {
      return R.value;
    }, on = n.values = $.prototype.values = function(C) {
      return nt(C, Ct);
    };
    $.prototype.values = function() {
      return on(this);
    };
    var Ut = n.fold = function(C, R, O) {
      var q = O._root;
      if (q.type === S)
        return C(R, q.value, q.key);
      for (var G = [
        q.children
      ], J = void 0; J = G.pop(); )
        for (var fe = 0, ue = J.length; fe < ue; ) {
          var de = J[fe++];
          de && de.type && (de.type === S ? R = C(R, de.value, de.key) : G.push(de.children));
        }
      return R;
    };
    $.prototype.fold = function(C, R) {
      return Ut(C, R, this);
    };
    var le = n.forEach = function(C, R) {
      return Ut(function(O, q, G) {
        return C(q, G, R);
      }, null, R);
    };
    $.prototype.forEach = function(C) {
      return le(C, this);
    };
    var Te = n.count = function(C) {
      return C._size;
    };
    $.prototype.count = function() {
      return Te(this);
    }, Object.defineProperty($.prototype, "size", {
      get: $.prototype.count
    }), e.exports ? e.exports = n : (void 0).hamt = n;
  });
  class WS {
    constructor(t) {
      me(this, "_map", void 0), this._map = new Map(t == null ? void 0 : t.entries());
    }
    keys() {
      return this._map.keys();
    }
    entries() {
      return this._map.entries();
    }
    get(t) {
      return this._map.get(t);
    }
    has(t) {
      return this._map.has(t);
    }
    set(t, n) {
      return this._map.set(t, n), this;
    }
    delete(t) {
      return this._map.delete(t), this;
    }
    clone() {
      return Xi(this);
    }
    toMap() {
      return new Map(this._map);
    }
  }
  class Gi {
    constructor(t) {
      if (me(this, "_hamt", US.empty.beginMutation()), t instanceof Gi) {
        const n = t._hamt.endMutation();
        t._hamt = n.beginMutation(), this._hamt = n.beginMutation();
      } else if (t)
        for (const [n, o] of t.entries())
          this._hamt.set(n, o);
    }
    keys() {
      return this._hamt.keys();
    }
    entries() {
      return this._hamt.entries();
    }
    get(t) {
      return this._hamt.get(t);
    }
    has(t) {
      return this._hamt.has(t);
    }
    set(t, n) {
      return this._hamt.set(t, n), this;
    }
    delete(t) {
      return this._hamt.delete(t), this;
    }
    clone() {
      return Xi(this);
    }
    toMap() {
      return new Map(this._hamt);
    }
  }
  function Xi(e) {
    return Ee("recoil_hamt_2020") ? new Gi(e) : new WS(e);
  }
  var HS = {
    persistentMap: Xi
  }, KS = HS.persistentMap, qS = Object.freeze({
    __proto__: null,
    persistentMap: KS
  });
  function GS(e, ...t) {
    const n = /* @__PURE__ */ new Set();
    e:
      for (const o of e) {
        for (const r of t)
          if (r.has(o))
            continue e;
        n.add(o);
      }
    return n;
  }
  var fo = GS;
  function XS(e, t) {
    const n = /* @__PURE__ */ new Map();
    return e.forEach((o, r) => {
      n.set(r, t(o, r));
    }), n;
  }
  var br = XS;
  function YS() {
    return {
      nodeDeps: /* @__PURE__ */ new Map(),
      nodeToNodeSubscriptions: /* @__PURE__ */ new Map()
    };
  }
  function ZS(e) {
    return {
      nodeDeps: br(e.nodeDeps, (t) => new Set(t)),
      nodeToNodeSubscriptions: br(e.nodeToNodeSubscriptions, (t) => new Set(t))
    };
  }
  function Oa(e, t, n, o) {
    const { nodeDeps: r, nodeToNodeSubscriptions: a } = n, i = r.get(e);
    if (i && o && i !== o.nodeDeps.get(e))
      return;
    r.set(e, t);
    const s = i == null ? t : fo(t, i);
    for (const l of s)
      a.has(l) || a.set(l, /* @__PURE__ */ new Set()), Oe(a.get(l)).add(e);
    if (i) {
      const l = fo(i, t);
      for (const u of l) {
        if (!a.has(u))
          return;
        const d = Oe(a.get(u));
        d.delete(e), d.size === 0 && a.delete(u);
      }
    }
  }
  function JS(e, t, n, o) {
    var r, a, i, s;
    const l = n.getState();
    o === l.currentTree.version || o === ((r = l.nextTree) === null || r === void 0 ? void 0 : r.version) || ((a = l.previousTree) === null || a === void 0 || a.version);
    const u = n.getGraph(o);
    if (Oa(e, t, u), o === ((i = l.previousTree) === null || i === void 0 ? void 0 : i.version)) {
      const p = n.getGraph(l.currentTree.version);
      Oa(e, t, p, u);
    }
    if (o === ((s = l.previousTree) === null || s === void 0 ? void 0 : s.version) || o === l.currentTree.version) {
      var d;
      const p = (d = l.nextTree) === null || d === void 0 ? void 0 : d.version;
      if (p !== void 0) {
        const h = n.getGraph(p);
        Oa(e, t, h, u);
      }
    }
  }
  var ko = {
    cloneGraph: ZS,
    graph: YS,
    saveDepsToStore: JS
  };
  let QS = 0;
  const eR = () => QS++;
  let tR = 0;
  const nR = () => tR++;
  let oR = 0;
  const rR = () => oR++;
  var ta = {
    getNextTreeStateVersion: eR,
    getNextStoreID: nR,
    getNextComponentID: rR
  };
  const { persistentMap: ql } = qS, { graph: aR } = ko, { getNextTreeStateVersion: Qu } = ta;
  function ed() {
    const e = Qu();
    return {
      version: e,
      stateID: e,
      transactionMetadata: {},
      dirtyAtoms: /* @__PURE__ */ new Set(),
      atomValues: ql(),
      nonvalidatedAtoms: ql()
    };
  }
  function iR() {
    const e = ed();
    return {
      currentTree: e,
      nextTree: null,
      previousTree: null,
      commitDepth: 0,
      knownAtoms: /* @__PURE__ */ new Set(),
      knownSelectors: /* @__PURE__ */ new Set(),
      transactionSubscriptions: /* @__PURE__ */ new Map(),
      nodeTransactionSubscriptions: /* @__PURE__ */ new Map(),
      nodeToComponentSubscriptions: /* @__PURE__ */ new Map(),
      queuedComponentCallbacks_DEPRECATED: [],
      suspendedComponentResolvers: /* @__PURE__ */ new Set(),
      graphsByVersion: (/* @__PURE__ */ new Map()).set(e.version, aR()),
      retention: {
        referenceCounts: /* @__PURE__ */ new Map(),
        nodesRetainedByZone: /* @__PURE__ */ new Map(),
        retainablesToCheckForRelease: /* @__PURE__ */ new Set()
      },
      nodeCleanupFunctions: /* @__PURE__ */ new Map()
    };
  }
  var td = {
    makeEmptyTreeState: ed,
    makeEmptyStoreState: iR,
    getNextTreeStateVersion: Qu
  };
  class nd {
  }
  function sR() {
    return new nd();
  }
  var na = {
    RetentionZone: nd,
    retentionZone: sR
  };
  function lR(e, t) {
    const n = new Set(e);
    return n.add(t), n;
  }
  function cR(e, t) {
    const n = new Set(e);
    return n.delete(t), n;
  }
  function uR(e, t, n) {
    const o = new Map(e);
    return o.set(t, n), o;
  }
  function dR(e, t, n) {
    const o = new Map(e);
    return o.set(t, n(o.get(t))), o;
  }
  function pR(e, t) {
    const n = new Map(e);
    return n.delete(t), n;
  }
  function fR(e, t) {
    const n = new Map(e);
    return t.forEach((o) => n.delete(o)), n;
  }
  var od = {
    setByAddingToSet: lR,
    setByDeletingFromSet: cR,
    mapBySettingInMap: uR,
    mapByUpdatingInMap: dR,
    mapByDeletingFromMap: pR,
    mapByDeletingMultipleFromMap: fR
  };
  function* hR(e, t) {
    let n = 0;
    for (const o of e)
      t(o, n++) && (yield o);
  }
  var Yi = hR;
  function mR(e, t) {
    return new Proxy(e, {
      get: (o, r) => (!(r in o) && r in t && (o[r] = t[r]()), o[r]),
      ownKeys: (o) => Object.keys(o)
    });
  }
  var rd = mR;
  const { getNode: To, getNodeMaybe: gR, recoilValuesForKeys: Gl } = st, { RetentionZone: Xl } = na, { setByAddingToSet: vR } = od, bR = Object.freeze(/* @__PURE__ */ new Set());
  class yR extends Error {
  }
  function xR(e, t, n) {
    if (!Ee("recoil_memory_managament_2020"))
      return () => {
      };
    const { nodesRetainedByZone: o } = e.getState().retention;
    function r(a) {
      let i = o.get(a);
      i || o.set(a, i = /* @__PURE__ */ new Set()), i.add(t);
    }
    if (n instanceof Xl)
      r(n);
    else if (Array.isArray(n))
      for (const a of n)
        r(a);
    return () => {
      if (!Ee("recoil_memory_managament_2020"))
        return;
      const { retention: a } = e.getState();
      function i(s) {
        const l = a.nodesRetainedByZone.get(s);
        l == null ? void 0 : l.delete(t), l && l.size === 0 && a.nodesRetainedByZone.delete(s);
      }
      if (n instanceof Xl)
        i(n);
      else if (Array.isArray(n))
        for (const s of n)
          i(s);
    };
  }
  function Zi(e, t, n, o) {
    const r = e.getState();
    if (r.nodeCleanupFunctions.has(n))
      return;
    const a = To(n), i = xR(e, n, a.retainedBy), s = a.init(e, t, o);
    r.nodeCleanupFunctions.set(n, () => {
      s(), i();
    });
  }
  function SR(e, t, n) {
    Zi(e, e.getState().currentTree, t, n);
  }
  function RR(e, t) {
    var n;
    const o = e.getState();
    (n = o.nodeCleanupFunctions.get(t)) === null || n === void 0 || n(), o.nodeCleanupFunctions.delete(t);
  }
  function _R(e, t, n) {
    return Zi(e, t, n, "get"), To(n).get(e, t);
  }
  function ad(e, t, n) {
    return To(n).peek(e, t);
  }
  function CR(e, t, n) {
    var o;
    const r = gR(t);
    return r == null || (o = r.invalidate) === null || o === void 0 || o.call(r, e), {
      ...e,
      atomValues: e.atomValues.clone().delete(t),
      nonvalidatedAtoms: e.nonvalidatedAtoms.clone().set(t, n),
      dirtyAtoms: vR(e.dirtyAtoms, t)
    };
  }
  function $R(e, t, n, o) {
    const r = To(n);
    if (r.set == null)
      throw new yR(`Attempt to set read-only RecoilValue: ${n}`);
    const a = r.set;
    return Zi(e, t, n, "set"), a(e, t, o);
  }
  function wR(e, t, n) {
    const o = e.getState(), r = e.getGraph(t.version), a = To(n).nodeType;
    return rd({
      type: a
    }, {
      loadable: () => ad(e, t, n),
      isActive: () => o.knownAtoms.has(n) || o.knownSelectors.has(n),
      isSet: () => a === "selector" ? false : t.atomValues.has(n),
      isModified: () => t.dirtyAtoms.has(n),
      deps: () => {
        var i;
        return Gl((i = r.nodeDeps.get(n)) !== null && i !== void 0 ? i : []);
      },
      subscribers: () => {
        var i, s;
        return {
          nodes: Gl(Yi(id(e, t, /* @__PURE__ */ new Set([
            n
          ])), (l) => l !== n)),
          components: ea((i = (s = o.nodeToComponentSubscriptions.get(n)) === null || s === void 0 ? void 0 : s.values()) !== null && i !== void 0 ? i : [], ([l]) => ({
            name: l
          }))
        };
      }
    });
  }
  function id(e, t, n) {
    const o = /* @__PURE__ */ new Set(), r = Array.from(n), a = e.getGraph(t.version);
    for (let s = r.pop(); s; s = r.pop()) {
      var i;
      o.add(s);
      const l = (i = a.nodeToNodeSubscriptions.get(s)) !== null && i !== void 0 ? i : bR;
      for (const u of l)
        o.has(u) || r.push(u);
    }
    return o;
  }
  var tn = {
    getNodeLoadable: _R,
    peekNodeLoadable: ad,
    setNodeValue: $R,
    initializeNode: SR,
    cleanUpNode: RR,
    setUnvalidatedAtomValue_DEPRECATED: CR,
    peekNodeInfo: wR,
    getDownstreamNodes: id
  };
  let sd = null;
  function kR(e) {
    sd = e;
  }
  function TR() {
    var e;
    (e = sd) === null || e === void 0 || e();
  }
  var ld = {
    setInvalidateMemoizedSnapshot: kR,
    invalidateMemoizedSnapshot: TR
  };
  const { getDownstreamNodes: ER, getNodeLoadable: cd, setNodeValue: AR } = tn, { getNextComponentID: PR } = ta, { getNode: IR, getNodeMaybe: ud } = st, { DefaultValue: Ji } = st, { reactMode: MR } = wo, { AbstractRecoilValue: LR, RecoilState: NR, RecoilValueReadOnly: jR, isRecoilValue: OR } = On, { invalidateMemoizedSnapshot: BR } = ld;
  function zR(e, { key: t }, n = e.getState().currentTree) {
    var o, r;
    const a = e.getState();
    n.version === a.currentTree.version || n.version === ((o = a.nextTree) === null || o === void 0 ? void 0 : o.version) || (n.version, (r = a.previousTree) === null || r === void 0 || r.version);
    const i = cd(e, n, t);
    return i.state === "loading" && i.contents.catch(() => {
    }), i;
  }
  function FR(e, t) {
    const n = e.clone();
    return t.forEach((o, r) => {
      o.state === "hasValue" && o.contents instanceof Ji ? n.delete(r) : n.set(r, o);
    }), n;
  }
  function DR(e, t, { key: n }, o) {
    if (typeof o == "function") {
      const r = cd(e, t, n);
      if (r.state === "loading") {
        const a = `Tried to set atom or selector "${n}" using an updater function while the current state is pending, this is not currently supported.`;
        throw ve(a);
      } else if (r.state === "hasError")
        throw r.contents;
      return o(r.contents);
    } else
      return o;
  }
  function VR(e, t, n) {
    if (n.type === "set") {
      const { recoilValue: r, valueOrUpdater: a } = n, i = DR(e, t, r, a), s = AR(e, t, r.key, i);
      for (const [l, u] of s.entries())
        si(t, l, u);
    } else if (n.type === "setLoadable") {
      const { recoilValue: { key: r }, loadable: a } = n;
      si(t, r, a);
    } else if (n.type === "markModified") {
      const { recoilValue: { key: r } } = n;
      t.dirtyAtoms.add(r);
    } else if (n.type === "setUnvalidated") {
      var o;
      const { recoilValue: { key: r }, unvalidatedValue: a } = n, i = ud(r);
      i == null || (o = i.invalidate) === null || o === void 0 || o.call(i, t), t.atomValues.delete(r), t.nonvalidatedAtoms.set(r, a), t.dirtyAtoms.add(r);
    } else
      Hi(`Unknown action ${n.type}`);
  }
  function si(e, t, n) {
    n.state === "hasValue" && n.contents instanceof Ji ? e.atomValues.delete(t) : e.atomValues.set(t, n), e.dirtyAtoms.add(t), e.nonvalidatedAtoms.delete(t);
  }
  function dd(e, t) {
    e.replaceState((n) => {
      const o = pd(n);
      for (const r of t)
        VR(e, o, r);
      return fd(e, o), BR(), o;
    });
  }
  function oa(e, t) {
    if (ho.length) {
      const n = ho[ho.length - 1];
      let o = n.get(e);
      o || n.set(e, o = []), o.push(t);
    } else
      dd(e, [
        t
      ]);
  }
  const ho = [];
  function UR() {
    const e = /* @__PURE__ */ new Map();
    return ho.push(e), () => {
      for (const [t, n] of e)
        dd(t, n);
      ho.pop();
    };
  }
  function pd(e) {
    return {
      ...e,
      atomValues: e.atomValues.clone(),
      nonvalidatedAtoms: e.nonvalidatedAtoms.clone(),
      dirtyAtoms: new Set(e.dirtyAtoms)
    };
  }
  function fd(e, t) {
    const n = ER(e, t, t.dirtyAtoms);
    for (const a of n) {
      var o, r;
      (o = ud(a)) === null || o === void 0 || (r = o.invalidate) === null || r === void 0 || r.call(o, t);
    }
  }
  function hd(e, t, n) {
    oa(e, {
      type: "set",
      recoilValue: t,
      valueOrUpdater: n
    });
  }
  function WR(e, t, n) {
    if (n instanceof Ji)
      return hd(e, t, n);
    oa(e, {
      type: "setLoadable",
      recoilValue: t,
      loadable: n
    });
  }
  function HR(e, t) {
    oa(e, {
      type: "markModified",
      recoilValue: t
    });
  }
  function KR(e, t, n) {
    oa(e, {
      type: "setUnvalidated",
      recoilValue: t,
      unvalidatedValue: n
    });
  }
  function qR(e, { key: t }, n, o = null) {
    const r = PR(), a = e.getState();
    a.nodeToComponentSubscriptions.has(t) || a.nodeToComponentSubscriptions.set(t, /* @__PURE__ */ new Map()), Oe(a.nodeToComponentSubscriptions.get(t)).set(r, [
      o ?? "<not captured>",
      n
    ]);
    const i = MR();
    if (i.early && (i.mode === "LEGACY" || i.mode === "MUTABLE_SOURCE")) {
      const s = e.getState().nextTree;
      s && s.dirtyAtoms.has(t) && n(s);
    }
    return {
      release: () => {
        const s = e.getState(), l = s.nodeToComponentSubscriptions.get(t);
        l === void 0 || !l.has(r) || (l.delete(r), l.size === 0 && s.nodeToComponentSubscriptions.delete(t));
      }
    };
  }
  function GR(e, t) {
    var n;
    const { currentTree: o } = e.getState(), r = IR(t.key);
    (n = r.clearCache) === null || n === void 0 || n.call(r, e, o);
  }
  var Mt = {
    RecoilValueReadOnly: jR,
    AbstractRecoilValue: LR,
    RecoilState: NR,
    getRecoilValueAsLoadable: zR,
    setRecoilValue: hd,
    setRecoilValueLoadable: WR,
    markRecoilValueModified: HR,
    setUnvalidatedRecoilValue: KR,
    subscribeToRecoilValue: qR,
    isRecoilValue: OR,
    applyAtomValueWrites: FR,
    batchStart: UR,
    writeLoadableToTreeState: si,
    invalidateDownstreams: fd,
    copyTreeState: pd,
    refreshRecoilValue: GR
  };
  function XR(e, t, n) {
    const o = e.entries();
    let r = o.next();
    for (; !r.done; ) {
      const a = r.value;
      if (t.call(n, a[1], a[0], e))
        return true;
      r = o.next();
    }
    return false;
  }
  var YR = XR;
  const { cleanUpNode: ZR } = tn, { deleteNodeConfigIfPossible: JR, getNode: md } = st, { RetentionZone: gd } = na, QR = 12e4, vd = /* @__PURE__ */ new Set();
  function bd(e, t) {
    const n = e.getState(), o = n.currentTree;
    if (n.nextTree)
      return;
    const r = /* @__PURE__ */ new Set();
    for (const i of t)
      if (i instanceof gd)
        for (const s of o2(n, i))
          r.add(s);
      else
        r.add(i);
    const a = e2(e, r);
    for (const i of a)
      n2(e, o, i);
  }
  function e2(e, t) {
    const n = e.getState(), o = n.currentTree, r = e.getGraph(o.version), a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    return s(t), a;
    function s(l) {
      const u = /* @__PURE__ */ new Set(), d = t2(e, o, l, a, i);
      for (const m of d) {
        var p;
        if (md(m).retainedBy === "recoilRoot") {
          i.add(m);
          continue;
        }
        if (((p = n.retention.referenceCounts.get(m)) !== null && p !== void 0 ? p : 0) > 0) {
          i.add(m);
          continue;
        }
        if (yd(m).some((_) => n.retention.referenceCounts.get(_))) {
          i.add(m);
          continue;
        }
        const g = r.nodeToNodeSubscriptions.get(m);
        if (g && YR(g, (_) => i.has(_))) {
          i.add(m);
          continue;
        }
        a.add(m), u.add(m);
      }
      const h = /* @__PURE__ */ new Set();
      for (const m of u)
        for (const g of (v = r.nodeDeps.get(m)) !== null && v !== void 0 ? v : vd) {
          var v;
          a.has(g) || h.add(g);
        }
      h.size && s(h);
    }
  }
  function t2(e, t, n, o, r) {
    const a = e.getGraph(t.version), i = [], s = /* @__PURE__ */ new Set();
    for (; n.size > 0; )
      l(Oe(n.values().next().value));
    return i;
    function l(u) {
      if (o.has(u) || r.has(u)) {
        n.delete(u);
        return;
      }
      if (s.has(u))
        return;
      const d = a.nodeToNodeSubscriptions.get(u);
      if (d)
        for (const p of d)
          l(p);
      s.add(u), n.delete(u), i.push(u);
    }
  }
  function n2(e, t, n) {
    if (!Ee("recoil_memory_managament_2020"))
      return;
    ZR(e, n);
    const o = e.getState();
    o.knownAtoms.delete(n), o.knownSelectors.delete(n), o.nodeTransactionSubscriptions.delete(n), o.retention.referenceCounts.delete(n);
    const r = yd(n);
    for (const l of r) {
      var a;
      (a = o.retention.nodesRetainedByZone.get(l)) === null || a === void 0 || a.delete(n);
    }
    t.atomValues.delete(n), t.dirtyAtoms.delete(n), t.nonvalidatedAtoms.delete(n);
    const i = o.graphsByVersion.get(t.version);
    if (i) {
      const l = i.nodeDeps.get(n);
      if (l !== void 0) {
        i.nodeDeps.delete(n);
        for (const u of l) {
          var s;
          (s = i.nodeToNodeSubscriptions.get(u)) === null || s === void 0 || s.delete(n);
        }
      }
      i.nodeToNodeSubscriptions.delete(n);
    }
    JR(n);
  }
  function o2(e, t) {
    var n;
    return (n = e.retention.nodesRetainedByZone.get(t)) !== null && n !== void 0 ? n : vd;
  }
  function yd(e) {
    const t = md(e).retainedBy;
    return t === void 0 || t === "components" || t === "recoilRoot" ? [] : t instanceof gd ? [
      t
    ] : t;
  }
  function r2(e, t) {
    const n = e.getState();
    n.nextTree ? n.retention.retainablesToCheckForRelease.add(t) : bd(e, /* @__PURE__ */ new Set([
      t
    ]));
  }
  function a2(e, t, n) {
    var o;
    if (!Ee("recoil_memory_managament_2020"))
      return;
    const r = e.getState().retention.referenceCounts, a = ((o = r.get(t)) !== null && o !== void 0 ? o : 0) + n;
    a === 0 ? xd(e, t) : r.set(t, a);
  }
  function xd(e, t) {
    if (!Ee("recoil_memory_managament_2020"))
      return;
    e.getState().retention.referenceCounts.delete(t), r2(e, t);
  }
  function i2(e) {
    if (!Ee("recoil_memory_managament_2020"))
      return;
    const t = e.getState();
    bd(e, t.retention.retainablesToCheckForRelease), t.retention.retainablesToCheckForRelease.clear();
  }
  function s2(e) {
    return e === void 0 ? "recoilRoot" : e;
  }
  var vn = {
    SUSPENSE_TIMEOUT_MS: QR,
    updateRetainCount: a2,
    updateRetainCountToZero: xd,
    releaseScheduledRetainablesNow: i2,
    retainedByOptionWithDefault: s2
  };
  const { unstable_batchedUpdates: l2 } = tS;
  var c2 = {
    unstable_batchedUpdates: l2
  };
  const { unstable_batchedUpdates: u2 } = c2;
  var d2 = {
    unstable_batchedUpdates: u2
  };
  const { batchStart: p2 } = Mt, { unstable_batchedUpdates: f2 } = d2;
  let Qi = f2 || ((e) => e());
  const h2 = (e) => {
    Qi = e;
  }, m2 = () => Qi, g2 = (e) => {
    Qi(() => {
      let t = () => {
      };
      try {
        t = p2(), e();
      } finally {
        t();
      }
    });
  };
  var ra = {
    getBatcher: m2,
    setBatcher: h2,
    batchUpdates: g2
  };
  function* v2(e) {
    for (const t of e)
      for (const n of t)
        yield n;
  }
  var Sd = v2;
  const Rd = typeof Window > "u" || typeof window > "u", b2 = (e) => !Rd && (e === window || e instanceof Window), y2 = typeof navigator < "u" && navigator.product === "ReactNative";
  var aa = {
    isSSR: Rd,
    isReactNative: y2,
    isWindow: b2
  };
  function x2(e, t) {
    let n;
    return (...o) => {
      n || (n = {});
      const r = t(...o);
      return Object.hasOwnProperty.call(n, r) || (n[r] = e(...o)), n[r];
    };
  }
  function S2(e, t) {
    let n, o;
    return (...r) => {
      const a = t(...r);
      return n === a || (n = a, o = e(...r)), o;
    };
  }
  function R2(e, t) {
    let n, o;
    return [
      (...i) => {
        const s = t(...i);
        return n === s || (n = s, o = e(...i)), o;
      },
      () => {
        n = null;
      }
    ];
  }
  var _2 = {
    memoizeWithArgsHash: x2,
    memoizeOneWithArgsHash: S2,
    memoizeOneWithArgsHashAndInvalidation: R2
  };
  const { batchUpdates: li } = ra, { initializeNode: C2, peekNodeInfo: $2 } = tn, { graph: w2 } = ko, { getNextStoreID: k2 } = ta, { DEFAULT_VALUE: T2, recoilValues: Yl, recoilValuesForKeys: Zl } = st, { AbstractRecoilValue: E2, getRecoilValueAsLoadable: A2, setRecoilValue: Jl, setUnvalidatedRecoilValue: P2 } = Mt, { updateRetainCount: ar } = vn, { setInvalidateMemoizedSnapshot: I2 } = ld, { getNextTreeStateVersion: M2, makeEmptyStoreState: L2 } = td, { isSSR: N2 } = aa, { memoizeOneWithArgsHashAndInvalidation: j2 } = _2;
  class ia {
    constructor(t, n) {
      me(this, "_store", void 0), me(this, "_refCount", 1), me(this, "getLoadable", (o) => (this.checkRefCount_INTERNAL(), A2(this._store, o))), me(this, "getPromise", (o) => (this.checkRefCount_INTERNAL(), this.getLoadable(o).toPromise())), me(this, "getNodes_UNSTABLE", (o) => {
        if (this.checkRefCount_INTERNAL(), (o == null ? void 0 : o.isModified) === true) {
          if ((o == null ? void 0 : o.isInitialized) === false)
            return [];
          const i = this._store.getState().currentTree;
          return Zl(i.dirtyAtoms);
        }
        const r = this._store.getState().knownAtoms, a = this._store.getState().knownSelectors;
        return (o == null ? void 0 : o.isInitialized) == null ? Yl.values() : o.isInitialized === true ? Zl(Sd([
          r,
          a
        ])) : Yi(Yl.values(), ({ key: i }) => !r.has(i) && !a.has(i));
      }), me(this, "getInfo_UNSTABLE", ({ key: o }) => (this.checkRefCount_INTERNAL(), $2(this._store, this._store.getState().currentTree, o))), me(this, "map", (o) => {
        this.checkRefCount_INTERNAL();
        const r = new ci(this, li);
        return o(r), r;
      }), me(this, "asyncMap", async (o) => {
        this.checkRefCount_INTERNAL();
        const r = new ci(this, li);
        return r.retain(), await o(r), r.autoRelease_INTERNAL(), r;
      }), this._store = {
        storeID: k2(),
        parentStoreID: n,
        getState: () => t,
        replaceState: (o) => {
          t.currentTree = o(t.currentTree);
        },
        getGraph: (o) => {
          const r = t.graphsByVersion;
          if (r.has(o))
            return Oe(r.get(o));
          const a = w2();
          return r.set(o, a), a;
        },
        subscribeToTransactions: () => ({
          release: () => {
          }
        }),
        addTransactionMetadata: () => {
          throw ve("Cannot subscribe to Snapshots");
        }
      };
      for (const o of this._store.getState().knownAtoms)
        C2(this._store, o, "get"), ar(this._store, o, 1);
      this.autoRelease_INTERNAL();
    }
    retain() {
      this._refCount <= 0, this._refCount++;
      let t = false;
      return () => {
        t || (t = true, this._release());
      };
    }
    autoRelease_INTERNAL() {
      N2 || window.setTimeout(() => this._release(), 10);
    }
    _release() {
      if (this._refCount--, this._refCount === 0) {
        if (this._store.getState().nodeCleanupFunctions.forEach((t) => t()), this._store.getState().nodeCleanupFunctions.clear(), !Ee("recoil_memory_managament_2020"))
          return;
      } else
        this._refCount < 0;
    }
    isRetained() {
      return this._refCount > 0;
    }
    checkRefCount_INTERNAL() {
      Ee("recoil_memory_managament_2020") && this._refCount <= 0;
    }
    getStore_INTERNAL() {
      return this.checkRefCount_INTERNAL(), this._store;
    }
    getID() {
      return this.checkRefCount_INTERNAL(), this._store.getState().currentTree.stateID;
    }
    getStoreID() {
      return this.checkRefCount_INTERNAL(), this._store.storeID;
    }
  }
  function _d(e, t, n = false) {
    const o = e.getState(), r = n ? M2() : t.version;
    return {
      currentTree: {
        version: n ? r : t.version,
        stateID: n ? r : t.stateID,
        transactionMetadata: {
          ...t.transactionMetadata
        },
        dirtyAtoms: new Set(t.dirtyAtoms),
        atomValues: t.atomValues.clone(),
        nonvalidatedAtoms: t.nonvalidatedAtoms.clone()
      },
      commitDepth: 0,
      nextTree: null,
      previousTree: null,
      knownAtoms: new Set(o.knownAtoms),
      knownSelectors: new Set(o.knownSelectors),
      transactionSubscriptions: /* @__PURE__ */ new Map(),
      nodeTransactionSubscriptions: /* @__PURE__ */ new Map(),
      nodeToComponentSubscriptions: /* @__PURE__ */ new Map(),
      queuedComponentCallbacks_DEPRECATED: [],
      suspendedComponentResolvers: /* @__PURE__ */ new Set(),
      graphsByVersion: (/* @__PURE__ */ new Map()).set(r, e.getGraph(t.version)),
      retention: {
        referenceCounts: /* @__PURE__ */ new Map(),
        nodesRetainedByZone: /* @__PURE__ */ new Map(),
        retainablesToCheckForRelease: /* @__PURE__ */ new Set()
      },
      nodeCleanupFunctions: new Map(ea(o.nodeCleanupFunctions.entries(), ([a]) => [
        a,
        () => {
        }
      ]))
    };
  }
  function O2(e) {
    const t = new ia(L2());
    return e != null ? t.map(e) : t;
  }
  const [Ql, Cd] = j2((e, t) => {
    var n;
    const o = e.getState(), r = t === "latest" ? (n = o.nextTree) !== null && n !== void 0 ? n : o.currentTree : Oe(o.previousTree);
    return new ia(_d(e, r), e.storeID);
  }, (e, t) => {
    var n, o;
    return String(t) + String(e.storeID) + String((n = e.getState().nextTree) === null || n === void 0 ? void 0 : n.version) + String(e.getState().currentTree.version) + String((o = e.getState().previousTree) === null || o === void 0 ? void 0 : o.version);
  });
  I2(Cd);
  function B2(e, t = "latest") {
    const n = Ql(e, t);
    return n.isRetained() ? n : (Cd(), Ql(e, t));
  }
  class ci extends ia {
    constructor(t, n) {
      super(_d(t.getStore_INTERNAL(), t.getStore_INTERNAL().getState().currentTree, true), t.getStoreID()), me(this, "_batch", void 0), me(this, "set", (o, r) => {
        this.checkRefCount_INTERNAL();
        const a = this.getStore_INTERNAL();
        this._batch(() => {
          ar(a, o.key, 1), Jl(this.getStore_INTERNAL(), o, r);
        });
      }), me(this, "reset", (o) => {
        this.checkRefCount_INTERNAL();
        const r = this.getStore_INTERNAL();
        this._batch(() => {
          ar(r, o.key, 1), Jl(this.getStore_INTERNAL(), o, T2);
        });
      }), me(this, "setUnvalidatedAtomValues_DEPRECATED", (o) => {
        this.checkRefCount_INTERNAL();
        const r = this.getStore_INTERNAL();
        li(() => {
          for (const [a, i] of o.entries())
            ar(r, a, 1), P2(r, new E2(a), i);
        });
      }), this._batch = n;
    }
  }
  var sa = {
    Snapshot: ia,
    MutableSnapshot: ci,
    freshSnapshot: O2,
    cloneSnapshot: B2
  }, z2 = sa.Snapshot, F2 = sa.MutableSnapshot, D2 = sa.freshSnapshot, V2 = sa.cloneSnapshot, la = Object.freeze({
    __proto__: null,
    Snapshot: z2,
    MutableSnapshot: F2,
    freshSnapshot: D2,
    cloneSnapshot: V2
  });
  function U2(...e) {
    const t = /* @__PURE__ */ new Set();
    for (const n of e)
      for (const o of n)
        t.add(o);
    return t;
  }
  var W2 = U2;
  const { useRef: H2 } = Be;
  function K2(e) {
    const t = H2(e);
    return t.current === e && typeof e == "function" && (t.current = e()), t;
  }
  var ec = K2;
  const { getNextTreeStateVersion: q2, makeEmptyStoreState: $d } = td, { cleanUpNode: G2, getDownstreamNodes: X2, initializeNode: Y2, setNodeValue: Z2, setUnvalidatedAtomValue_DEPRECATED: J2 } = tn, { graph: Q2 } = ko, { cloneGraph: e_ } = ko, { getNextStoreID: wd } = ta, { createMutableSource: Ba, reactMode: kd } = wo, { applyAtomValueWrites: t_ } = Mt, { releaseScheduledRetainablesNow: Td } = vn, { freshSnapshot: n_ } = la, { useCallback: o_, useContext: Ed, useEffect: ui, useMemo: r_, useRef: a_, useState: i_ } = Be;
  function eo() {
    throw ve("This component must be used inside a <RecoilRoot> component.");
  }
  const Ad = Object.freeze({
    storeID: wd(),
    getState: eo,
    replaceState: eo,
    getGraph: eo,
    subscribeToTransactions: eo,
    addTransactionMetadata: eo
  });
  let di = false;
  function tc(e) {
    if (di)
      throw ve("An atom update was triggered within the execution of a state updater function. State updater functions provided to Recoil must be pure functions.");
    const t = e.getState();
    if (t.nextTree === null) {
      Ee("recoil_memory_managament_2020") && Ee("recoil_release_on_cascading_update_killswitch_2021") && t.commitDepth > 0 && Td(e);
      const n = t.currentTree.version, o = q2();
      t.nextTree = {
        ...t.currentTree,
        version: o,
        stateID: o,
        dirtyAtoms: /* @__PURE__ */ new Set(),
        transactionMetadata: {}
      }, t.graphsByVersion.set(o, e_(Oe(t.graphsByVersion.get(n))));
    }
  }
  const Pd = Be.createContext({
    current: Ad
  }), ca = () => Ed(Pd), Id = Be.createContext(null);
  function s_() {
    return Ed(Id);
  }
  function es(e, t, n) {
    const o = X2(e, n, n.dirtyAtoms);
    for (const r of o) {
      const a = t.nodeToComponentSubscriptions.get(r);
      if (a)
        for (const [i, [s, l]] of a)
          l(n);
    }
  }
  function Md(e) {
    const t = e.getState(), n = t.currentTree, o = n.dirtyAtoms;
    if (o.size) {
      for (const [r, a] of t.nodeTransactionSubscriptions)
        if (o.has(r))
          for (const [i, s] of a)
            s(e);
      for (const [r, a] of t.transactionSubscriptions)
        a(e);
      (!kd().early || t.suspendedComponentResolvers.size > 0) && (es(e, t, n), t.suspendedComponentResolvers.forEach((r) => r()), t.suspendedComponentResolvers.clear());
    }
    t.queuedComponentCallbacks_DEPRECATED.forEach((r) => r(n)), t.queuedComponentCallbacks_DEPRECATED.splice(0, t.queuedComponentCallbacks_DEPRECATED.length);
  }
  function l_(e) {
    const t = e.getState();
    t.commitDepth++;
    try {
      const { nextTree: n } = t;
      if (n == null)
        return;
      t.previousTree = t.currentTree, t.currentTree = n, t.nextTree = null, Md(e), t.previousTree != null ? t.graphsByVersion.delete(t.previousTree.version) : Hi("Ended batch with no previous state, which is unexpected", "recoil"), t.previousTree = null, Ee("recoil_memory_managament_2020") && n == null && Td(e);
    } finally {
      t.commitDepth--;
    }
  }
  function c_({ setNotifyBatcherOfChange: e }) {
    const t = ca(), [, n] = i_([]);
    return e(() => n({})), ui(() => (e(() => n({})), () => {
      e(() => {
      });
    }), [
      e
    ]), ui(() => {
      DS.enqueueExecution("Batcher", () => {
        l_(t.current);
      });
    }), null;
  }
  function u_(e, t) {
    const n = $d();
    return t({
      set: (o, r) => {
        const a = n.currentTree, i = Z2(e, a, o.key, r), s = new Set(i.keys()), l = a.nonvalidatedAtoms.clone();
        for (const u of s)
          l.delete(u);
        n.currentTree = {
          ...a,
          dirtyAtoms: W2(a.dirtyAtoms, s),
          atomValues: t_(a.atomValues, i),
          nonvalidatedAtoms: l
        };
      },
      setUnvalidatedAtomValues: (o) => {
        o.forEach((r, a) => {
          n.currentTree = J2(n.currentTree, a, r);
        });
      }
    }), n;
  }
  function d_(e) {
    const t = n_(e), n = t.getStore_INTERNAL().getState();
    return t.retain(), n.nodeCleanupFunctions.forEach((o) => o()), n.nodeCleanupFunctions.clear(), n;
  }
  let nc = 0;
  function p_({ initializeState_DEPRECATED: e, initializeState: t, store_INTERNAL: n, children: o }) {
    let r;
    const a = (v) => {
      const m = r.current.graphsByVersion;
      if (m.has(v))
        return Oe(m.get(v));
      const g = Q2();
      return m.set(v, g), g;
    }, i = (v, m) => {
      if (m == null) {
        const { transactionSubscriptions: g } = p.current.getState(), _ = nc++;
        return g.set(_, v), {
          release: () => {
            g.delete(_);
          }
        };
      } else {
        const { nodeTransactionSubscriptions: g } = p.current.getState();
        g.has(m) || g.set(m, /* @__PURE__ */ new Map());
        const _ = nc++;
        return Oe(g.get(m)).set(_, v), {
          release: () => {
            const y = g.get(m);
            y && (y.delete(_), y.size === 0 && g.delete(m));
          }
        };
      }
    }, s = (v) => {
      tc(p.current);
      for (const m of Object.keys(v))
        Oe(p.current.getState().nextTree).transactionMetadata[m] = v[m];
    }, l = (v) => {
      tc(p.current);
      const m = Oe(r.current.nextTree);
      let g;
      try {
        di = true, g = v(m);
      } finally {
        di = false;
      }
      g !== m && (r.current.nextTree = g, kd().early && es(p.current, r.current, g), Oe(u.current)());
    }, u = a_(null), d = o_((v) => {
      u.current = v;
    }, [
      u
    ]), p = ec(() => n ?? {
      storeID: wd(),
      getState: () => r.current,
      replaceState: l,
      getGraph: a,
      subscribeToTransactions: i,
      addTransactionMetadata: s
    });
    n != null && (p.current = n), r = ec(() => e != null ? u_(p.current, e) : t != null ? d_(t) : $d());
    const h = r_(() => Ba == null ? void 0 : Ba(r, () => r.current.currentTree.version), [
      r
    ]);
    return ui(() => {
      const v = p.current;
      for (const m of new Set(v.getState().knownAtoms))
        Y2(v, m, "get");
      return () => {
        for (const m of v.getState().knownAtoms)
          G2(v, m);
      };
    }, [
      p
    ]), Be.createElement(Pd.Provider, {
      value: p
    }, Be.createElement(Id.Provider, {
      value: h
    }, Be.createElement(c_, {
      setNotifyBatcherOfChange: d
    }), o));
  }
  function f_(e) {
    const { override: t, ...n } = e, o = ca();
    return t === false && o.current !== Ad ? e.children : Be.createElement(p_, n);
  }
  function h_() {
    return ca().current.storeID;
  }
  var Vt = {
    RecoilRoot: f_,
    useStoreRef: ca,
    useRecoilMutableSource: s_,
    useRecoilStoreID: h_,
    notifyComponents_FOR_TESTING: es,
    sendEndOfBatchNotifications_FOR_TESTING: Md
  };
  function m_(e, t) {
    if (e === t)
      return true;
    if (e.length !== t.length)
      return false;
    for (let n = 0, o = e.length; n < o; n++)
      if (e[n] !== t[n])
        return false;
    return true;
  }
  var g_ = m_;
  const { useEffect: v_, useRef: b_ } = Be;
  function y_(e) {
    const t = b_();
    return v_(() => {
      t.current = e;
    }), t.current;
  }
  var Ld = y_;
  const { useStoreRef: x_ } = Vt, { SUSPENSE_TIMEOUT_MS: S_ } = vn, { updateRetainCount: to } = vn, { RetentionZone: R_ } = na, { useEffect: __, useRef: C_ } = Be, { isSSR: oc } = aa;
  function $_(e) {
    if (Ee("recoil_memory_managament_2020"))
      return w_(e);
  }
  function w_(e) {
    const n = (Array.isArray(e) ? e : [
      e
    ]).map((i) => i instanceof R_ ? i : i.key), o = x_();
    __(() => {
      if (!Ee("recoil_memory_managament_2020"))
        return;
      const i = o.current;
      if (r.current && !oc)
        window.clearTimeout(r.current), r.current = null;
      else
        for (const s of n)
          to(i, s, 1);
      return () => {
        for (const s of n)
          to(i, s, -1);
      };
    }, [
      o,
      ...n
    ]);
    const r = C_(), a = Ld(n);
    if (!oc && (a === void 0 || !g_(a, n))) {
      const i = o.current;
      for (const s of n)
        to(i, s, 1);
      if (a)
        for (const s of a)
          to(i, s, -1);
      r.current && window.clearTimeout(r.current), r.current = window.setTimeout(() => {
        r.current = null;
        for (const s of n)
          to(i, s, -1);
      }, S_);
    }
  }
  var ts = $_;
  function k_() {
    return "<component name not available>";
  }
  var Eo = k_;
  const { batchUpdates: T_ } = ra, { DEFAULT_VALUE: Nd } = st, { currentRendererSupportsUseSyncExternalStore: E_, reactMode: Hn, useMutableSource: A_, useSyncExternalStore: P_ } = wo, { useRecoilMutableSource: I_, useStoreRef: Lt } = Vt, { AbstractRecoilValue: pi, getRecoilValueAsLoadable: Ao, setRecoilValue: yr, setUnvalidatedRecoilValue: M_, subscribeToRecoilValue: Bn } = Mt, { useCallback: it, useEffect: zn, useMemo: jd, useRef: mo, useState: ns } = Be, { setByAddingToSet: L_ } = od, { isSSR: N_ } = aa;
  function os(e, t, n) {
    if (e.state === "hasValue")
      return e.contents;
    throw e.state === "loading" ? new Promise((r) => {
      const a = n.current.getState().suspendedComponentResolvers;
      a.add(r), N_ && Le(e.contents) && e.contents.finally(() => {
        a.delete(r);
      });
    }) : e.state === "hasError" ? e.contents : ve(`Invalid value of loadable atom "${t.key}"`);
  }
  function j_() {
    const e = Eo(), t = Lt(), [, n] = ns([]), o = mo(/* @__PURE__ */ new Set());
    o.current = /* @__PURE__ */ new Set();
    const r = mo(/* @__PURE__ */ new Set()), a = mo(/* @__PURE__ */ new Map()), i = it((l) => {
      const u = a.current.get(l);
      u && (u.release(), a.current.delete(l));
    }, [
      a
    ]), s = it((l, u) => {
      a.current.has(u) && n([]);
    }, []);
    return zn(() => {
      const l = t.current;
      fo(o.current, r.current).forEach((u) => {
        if (a.current.has(u))
          return;
        const d = Bn(l, new pi(u), (h) => s(h, u), e);
        a.current.set(u, d), l.getState().nextTree ? l.getState().queuedComponentCallbacks_DEPRECATED.push(() => {
          s(l.getState(), u);
        }) : s(l.getState(), u);
      }), fo(r.current, o.current).forEach((u) => {
        i(u);
      }), r.current = o.current;
    }), zn(() => {
      const l = a.current;
      return fo(o.current, new Set(l.keys())).forEach((u) => {
        const d = Bn(t.current, new pi(u), (p) => s(p, u), e);
        l.set(u, d);
      }), () => l.forEach((u, d) => i(d));
    }, [
      e,
      t,
      i,
      s
    ]), jd(() => {
      function l(m) {
        return (g) => {
          yr(t.current, m, g);
        };
      }
      function u(m) {
        return () => yr(t.current, m, Nd);
      }
      function d(m) {
        var g;
        o.current.has(m.key) || (o.current = L_(o.current, m.key));
        const _ = t.current.getState();
        return Ao(t.current, m, Hn().early && (g = _.nextTree) !== null && g !== void 0 ? g : _.currentTree);
      }
      function p(m) {
        const g = d(m);
        return os(g, m, t);
      }
      function h(m) {
        return [
          p(m),
          l(m)
        ];
      }
      function v(m) {
        return [
          d(m),
          l(m)
        ];
      }
      return {
        getRecoilValue: p,
        getRecoilValueLoadable: d,
        getRecoilState: h,
        getRecoilStateLoadable: v,
        getSetRecoilState: l,
        getResetRecoilState: u
      };
    }, [
      o,
      t
    ]);
  }
  const O_ = {
    current: 0
  };
  function B_(e) {
    const t = Lt(), n = Eo(), o = it(() => {
      var s;
      const l = t.current, u = l.getState(), d = Hn().early && (s = u.nextTree) !== null && s !== void 0 ? s : u.currentTree;
      return {
        loadable: Ao(l, e, d),
        key: e.key
      };
    }, [
      t,
      e
    ]), r = it((s) => {
      let l;
      return () => {
        var u, d;
        const p = s();
        return (u = l) !== null && u !== void 0 && u.loadable.is(p.loadable) && ((d = l) === null || d === void 0 ? void 0 : d.key) === p.key ? l : (l = p, p);
      };
    }, []), a = jd(() => r(o), [
      o,
      r
    ]), i = it((s) => {
      const l = t.current;
      return Bn(l, e, s, n).release;
    }, [
      t,
      e,
      n
    ]);
    return P_(i, a, a).loadable;
  }
  function z_(e) {
    const t = Lt(), n = it(() => {
      var u;
      const d = t.current, p = d.getState(), h = Hn().early && (u = p.nextTree) !== null && u !== void 0 ? u : p.currentTree;
      return Ao(d, e, h);
    }, [
      t,
      e
    ]), o = it(() => n(), [
      n
    ]), r = Eo(), a = it((u, d) => {
      const p = t.current;
      return Bn(p, e, () => {
        if (!Ee("recoil_suppress_rerender_in_callback"))
          return d();
        const v = n();
        l.current.is(v) || d(), l.current = v;
      }, r).release;
    }, [
      t,
      e,
      r,
      n
    ]), i = I_();
    if (i == null)
      throw ve("Recoil hooks must be used in components contained within a <RecoilRoot> component.");
    const s = A_(i, o, a), l = mo(s);
    return zn(() => {
      l.current = s;
    }), s;
  }
  function fi(e) {
    const t = Lt(), n = Eo(), o = it(() => {
      var l;
      const u = t.current, d = u.getState(), p = Hn().early && (l = d.nextTree) !== null && l !== void 0 ? l : d.currentTree;
      return Ao(u, e, p);
    }, [
      t,
      e
    ]), r = it(() => ({
      loadable: o(),
      key: e.key
    }), [
      o,
      e.key
    ]), a = it((l) => {
      const u = r();
      return l.loadable.is(u.loadable) && l.key === u.key ? l : u;
    }, [
      r
    ]);
    zn(() => {
      const l = Bn(t.current, e, (u) => {
        s(a);
      }, n);
      return s(a), l.release;
    }, [
      n,
      e,
      t,
      a
    ]);
    const [i, s] = ns(r);
    return i.key !== e.key ? r().loadable : i.loadable;
  }
  function F_(e) {
    const t = Lt(), [, n] = ns([]), o = Eo(), r = it(() => {
      var s;
      const l = t.current, u = l.getState(), d = Hn().early && (s = u.nextTree) !== null && s !== void 0 ? s : u.currentTree;
      return Ao(l, e, d);
    }, [
      t,
      e
    ]), a = r(), i = mo(a);
    return zn(() => {
      i.current = a;
    }), zn(() => {
      const s = t.current, l = s.getState(), u = Bn(s, e, (p) => {
        var h;
        if (!Ee("recoil_suppress_rerender_in_callback"))
          return n([]);
        const v = r();
        (h = i.current) !== null && h !== void 0 && h.is(v) || n(v), i.current = v;
      }, o);
      if (l.nextTree)
        s.getState().queuedComponentCallbacks_DEPRECATED.push(() => {
          i.current = null, n([]);
        });
      else {
        var d;
        if (!Ee("recoil_suppress_rerender_in_callback"))
          return n([]);
        const p = r();
        (d = i.current) !== null && d !== void 0 && d.is(p) || n(p), i.current = p;
      }
      return u.release;
    }, [
      o,
      r,
      e,
      t
    ]), a;
  }
  function rs(e) {
    return Ee("recoil_memory_managament_2020") && ts(e), {
      TRANSITION_SUPPORT: fi,
      SYNC_EXTERNAL_STORE: E_() ? B_ : fi,
      MUTABLE_SOURCE: z_,
      LEGACY: F_
    }[Hn().mode](e);
  }
  function Od(e) {
    const t = Lt(), n = rs(e);
    return os(n, e, t);
  }
  function ua(e) {
    const t = Lt();
    return it((n) => {
      yr(t.current, e, n);
    }, [
      t,
      e
    ]);
  }
  function D_(e) {
    const t = Lt();
    return it(() => {
      yr(t.current, e, Nd);
    }, [
      t,
      e
    ]);
  }
  function V_(e) {
    return [
      Od(e),
      ua(e)
    ];
  }
  function U_(e) {
    return [
      rs(e),
      ua(e)
    ];
  }
  function W_() {
    const e = Lt();
    return (t, n = {}) => {
      T_(() => {
        e.current.addTransactionMetadata(n), t.forEach((o, r) => M_(e.current, new pi(r), o));
      });
    };
  }
  function Bd(e) {
    return Ee("recoil_memory_managament_2020") && ts(e), fi(e);
  }
  function zd(e) {
    const t = Lt(), n = Bd(e);
    return os(n, e, t);
  }
  function H_(e) {
    return [
      zd(e),
      ua(e)
    ];
  }
  var K_ = {
    recoilComponentGetRecoilValueCount_FOR_TESTING: O_,
    useRecoilInterface: j_,
    useRecoilState: V_,
    useRecoilStateLoadable: U_,
    useRecoilValue: Od,
    useRecoilValueLoadable: rs,
    useResetRecoilState: D_,
    useSetRecoilState: ua,
    useSetUnvalidatedAtomValues: W_,
    useRecoilValueLoadable_TRANSITION_SUPPORT_UNSTABLE: Bd,
    useRecoilValue_TRANSITION_SUPPORT_UNSTABLE: zd,
    useRecoilState_TRANSITION_SUPPORT_UNSTABLE: H_
  };
  function q_(e, t) {
    const n = /* @__PURE__ */ new Map();
    for (const [o, r] of e)
      t(r, o) && n.set(o, r);
    return n;
  }
  var G_ = q_;
  function X_(e, t) {
    const n = /* @__PURE__ */ new Set();
    for (const o of e)
      t(o) && n.add(o);
    return n;
  }
  var Y_ = X_;
  function Z_(...e) {
    const t = /* @__PURE__ */ new Map();
    for (let n = 0; n < e.length; n++) {
      const o = e[n].keys();
      let r;
      for (; !(r = o.next()).done; )
        t.set(r.value, e[n].get(r.value));
    }
    return t;
  }
  var J_ = Z_;
  const { batchUpdates: Q_ } = ra, { DEFAULT_VALUE: eC, getNode: Fd, nodes: tC } = st, { useStoreRef: as } = Vt, { AbstractRecoilValue: nC, setRecoilValueLoadable: oC } = Mt, { SUSPENSE_TIMEOUT_MS: rC } = vn, { cloneSnapshot: xr } = la, { useCallback: da, useEffect: Dd, useRef: rc, useState: aC } = Be, { isSSR: ac } = aa;
  function pa(e) {
    const t = as();
    Dd(() => t.current.subscribeToTransactions(e).release, [
      e,
      t
    ]);
  }
  function ic(e) {
    const t = e.atomValues.toMap(), n = br(G_(t, (o, r) => {
      const i = Fd(r).persistence_UNSTABLE;
      return i != null && i.type !== "none" && o.state === "hasValue";
    }), (o) => o.contents);
    return J_(e.nonvalidatedAtoms.toMap(), n);
  }
  function iC(e) {
    pa(da((t) => {
      let n = t.getState().previousTree;
      const o = t.getState().currentTree;
      n || (n = t.getState().currentTree);
      const r = ic(o), a = ic(n), i = br(tC, (l) => {
        var u, d, p, h;
        return {
          persistence_UNSTABLE: {
            type: (u = (d = l.persistence_UNSTABLE) === null || d === void 0 ? void 0 : d.type) !== null && u !== void 0 ? u : "none",
            backButton: (p = (h = l.persistence_UNSTABLE) === null || h === void 0 ? void 0 : h.backButton) !== null && p !== void 0 ? p : false
          }
        };
      }), s = Y_(o.dirtyAtoms, (l) => r.has(l) || a.has(l));
      e({
        atomValues: r,
        previousAtomValues: a,
        atomInfo: i,
        modifiedAtoms: s,
        transactionMetadata: {
          ...o.transactionMetadata
        }
      });
    }, [
      e
    ]));
  }
  function sC(e) {
    pa(da((t) => {
      const n = xr(t, "latest"), o = xr(t, "previous");
      e({
        snapshot: n,
        previousSnapshot: o
      });
    }, [
      e
    ]));
  }
  function lC() {
    const e = as(), [t, n] = aC(() => xr(e.current)), o = Ld(t), r = rc(), a = rc();
    if (pa(da((s) => n(xr(s)), [])), Dd(() => {
      const s = t.retain();
      if (r.current && !ac) {
        var l;
        window.clearTimeout(r.current), r.current = null, (l = a.current) === null || l === void 0 || l.call(a), a.current = null;
      }
      return () => {
        window.setTimeout(s, 10);
      };
    }, [
      t
    ]), o !== t && !ac) {
      if (r.current) {
        var i;
        window.clearTimeout(r.current), r.current = null, (i = a.current) === null || i === void 0 || i.call(a), a.current = null;
      }
      a.current = t.retain(), r.current = window.setTimeout(() => {
        var s;
        r.current = null, (s = a.current) === null || s === void 0 || s.call(a), a.current = null;
      }, rC);
    }
    return t;
  }
  function Vd(e, t) {
    var n;
    const o = e.getState(), r = (n = o.nextTree) !== null && n !== void 0 ? n : o.currentTree, a = t.getStore_INTERNAL().getState().currentTree;
    Q_(() => {
      const i = /* @__PURE__ */ new Set();
      for (const u of [
        r.atomValues.keys(),
        a.atomValues.keys()
      ])
        for (const d of u) {
          var s, l;
          ((s = r.atomValues.get(d)) === null || s === void 0 ? void 0 : s.contents) !== ((l = a.atomValues.get(d)) === null || l === void 0 ? void 0 : l.contents) && Fd(d).shouldRestoreFromSnapshots && i.add(d);
        }
      i.forEach((u) => {
        oC(e, new nC(u), a.atomValues.has(u) ? Oe(a.atomValues.get(u)) : eC);
      }), e.replaceState((u) => ({
        ...u,
        stateID: t.getID()
      }));
    });
  }
  function cC() {
    const e = as();
    return da((t) => Vd(e.current, t), [
      e
    ]);
  }
  var Ud = {
    useRecoilSnapshot: lC,
    gotoSnapshot: Vd,
    useGotoRecoilSnapshot: cC,
    useRecoilTransactionObserver: sC,
    useTransactionObservation_DEPRECATED: iC,
    useTransactionSubscription_DEPRECATED: pa
  };
  const { peekNodeInfo: uC } = tn, { useStoreRef: dC } = Vt;
  function pC() {
    const e = dC();
    return ({ key: t }) => uC(e.current, e.current.getState().currentTree, t);
  }
  var fC = pC;
  const { reactMode: hC } = wo, { RecoilRoot: mC, useStoreRef: gC } = Vt, { useMemo: vC } = Be;
  function bC() {
    hC().mode === "MUTABLE_SOURCE" && console.warn("Warning: There are known issues using useRecoilBridgeAcrossReactRoots() in recoil_mutable_source rendering mode.  Please consider upgrading to recoil_sync_external_store mode.");
    const e = gC().current;
    return vC(() => {
      function t({ children: n }) {
        return Be.createElement(mC, {
          store_INTERNAL: e
        }, n);
      }
      return t;
    }, [
      e
    ]);
  }
  var yC = bC;
  const { loadableWithValue: xC } = $o, { initializeNode: SC } = tn, { DEFAULT_VALUE: RC, getNode: _C } = st, { copyTreeState: CC, getRecoilValueAsLoadable: $C, invalidateDownstreams: wC, writeLoadableToTreeState: kC } = Mt;
  function sc(e) {
    return _C(e.key).nodeType === "atom";
  }
  class TC {
    constructor(t, n) {
      me(this, "_store", void 0), me(this, "_treeState", void 0), me(this, "_changes", void 0), me(this, "get", (o) => {
        if (this._changes.has(o.key))
          return this._changes.get(o.key);
        if (!sc(o))
          throw ve("Reading selectors within atomicUpdate is not supported");
        const r = $C(this._store, o, this._treeState);
        if (r.state === "hasValue")
          return r.contents;
        throw r.state === "hasError" ? r.contents : ve(`Expected Recoil atom ${o.key} to have a value, but it is in a loading state.`);
      }), me(this, "set", (o, r) => {
        if (!sc(o))
          throw ve("Setting selectors within atomicUpdate is not supported");
        if (typeof r == "function") {
          const a = this.get(o);
          this._changes.set(o.key, r(a));
        } else
          SC(this._store, o.key, "set"), this._changes.set(o.key, r);
      }), me(this, "reset", (o) => {
        this.set(o, RC);
      }), this._store = t, this._treeState = n, this._changes = /* @__PURE__ */ new Map();
    }
    newTreeState_INTERNAL() {
      if (this._changes.size === 0)
        return this._treeState;
      const t = CC(this._treeState);
      for (const [n, o] of this._changes)
        kC(t, n, xC(o));
      return wC(this._store, t), t;
    }
  }
  function EC(e) {
    return (t) => {
      e.replaceState((n) => {
        const o = new TC(e, n);
        return t(o), o.newTreeState_INTERNAL();
      });
    };
  }
  var AC = {
    atomicUpdater: EC
  }, PC = AC.atomicUpdater, Wd = Object.freeze({
    __proto__: null,
    atomicUpdater: PC
  });
  function IC(e, t) {
    if (!e)
      throw new Error(t);
  }
  var MC = IC, lo = MC;
  const { atomicUpdater: LC } = Wd, { batchUpdates: NC } = ra, { DEFAULT_VALUE: jC } = st, { useStoreRef: OC } = Vt, { refreshRecoilValue: BC, setRecoilValue: lc } = Mt, { cloneSnapshot: zC } = la, { gotoSnapshot: FC } = Ud, { useCallback: DC } = Be;
  class Hd {
  }
  const VC = new Hd();
  function Kd(e, t, n, o) {
    let r = VC, a;
    if (NC(() => {
      const s = "useRecoilCallback() expects a function that returns a function: it accepts a function of the type (RecoilInterface) => (Args) => ReturnType and returns a callback function (Args) => ReturnType, where RecoilInterface is an object {snapshot, set, ...} and Args and ReturnType are the argument and return types of the callback you want to create.  Please see the docs at recoiljs.org for details.";
      if (typeof t != "function")
        throw ve(s);
      const l = rd({
        ...o ?? {},
        set: (d, p) => lc(e, d, p),
        reset: (d) => lc(e, d, jC),
        refresh: (d) => BC(e, d),
        gotoSnapshot: (d) => FC(e, d),
        transact_UNSTABLE: (d) => LC(e)(d)
      }, {
        snapshot: () => {
          const d = zC(e);
          return a = d.retain(), d;
        }
      }), u = t(l);
      if (typeof u != "function")
        throw ve(s);
      r = u(...n);
    }), r instanceof Hd && lo(false), Le(r))
      r = r.finally(() => {
        var s;
        (s = a) === null || s === void 0 || s();
      });
    else {
      var i;
      (i = a) === null || i === void 0 || i();
    }
    return r;
  }
  function UC(e, t) {
    const n = OC();
    return DC((...o) => Kd(n.current, e, o), t != null ? [
      ...t,
      n
    ] : void 0);
  }
  var qd = {
    recoilCallback: Kd,
    useRecoilCallback: UC
  };
  const { useStoreRef: WC } = Vt, { refreshRecoilValue: HC } = Mt, { useCallback: KC } = Be;
  function qC(e) {
    const t = WC();
    return KC(() => {
      const n = t.current;
      HC(n, e);
    }, [
      e,
      t
    ]);
  }
  var GC = qC;
  const { atomicUpdater: XC } = Wd, { useStoreRef: YC } = Vt, { useMemo: ZC } = Be;
  function JC(e, t) {
    const n = YC();
    return ZC(() => (...o) => {
      XC(n.current)((a) => {
        e(a)(...o);
      });
    }, t != null ? [
      ...t,
      n
    ] : void 0);
  }
  var QC = JC;
  class e$ {
    constructor(t) {
      me(this, "value", void 0), this.value = t;
    }
  }
  var t$ = {
    WrappedValue: e$
  }, n$ = t$.WrappedValue, Gd = Object.freeze({
    __proto__: null,
    WrappedValue: n$
  });
  const { isFastRefreshEnabled: o$ } = wo;
  class cc extends Error {
  }
  class r$ {
    constructor(t) {
      var n, o, r;
      me(this, "_name", void 0), me(this, "_numLeafs", void 0), me(this, "_root", void 0), me(this, "_onHit", void 0), me(this, "_onSet", void 0), me(this, "_mapNodeValue", void 0), this._name = t == null ? void 0 : t.name, this._numLeafs = 0, this._root = null, this._onHit = (n = t == null ? void 0 : t.onHit) !== null && n !== void 0 ? n : () => {
      }, this._onSet = (o = t == null ? void 0 : t.onSet) !== null && o !== void 0 ? o : () => {
      }, this._mapNodeValue = (r = t == null ? void 0 : t.mapNodeValue) !== null && r !== void 0 ? r : (a) => a;
    }
    size() {
      return this._numLeafs;
    }
    root() {
      return this._root;
    }
    get(t, n) {
      var o;
      return (o = this.getLeafNode(t, n)) === null || o === void 0 ? void 0 : o.value;
    }
    getLeafNode(t, n) {
      if (this._root == null)
        return;
      let o = this._root;
      for (; o; ) {
        if (n == null ? void 0 : n.onNodeVisit(o), o.type === "leaf")
          return this._onHit(o), o;
        const r = this._mapNodeValue(t(o.nodeKey));
        o = o.branches.get(r);
      }
    }
    set(t, n, o) {
      const r = () => {
        var a, i, s, l;
        let u, d;
        for (const [_, y] of t) {
          var p, h, v;
          const S = this._root;
          if ((S == null ? void 0 : S.type) === "leaf")
            throw this.invalidCacheError();
          const b = u;
          if (u = b ? b.branches.get(d) : S, u = (p = u) !== null && p !== void 0 ? p : {
            type: "branch",
            nodeKey: _,
            parent: b,
            branches: /* @__PURE__ */ new Map(),
            branchKey: d
          }, u.type !== "branch" || u.nodeKey !== _)
            throw this.invalidCacheError();
          b == null ? void 0 : b.branches.set(d, u), o == null || (h = o.onNodeVisit) === null || h === void 0 || h.call(o, u), d = this._mapNodeValue(y), this._root = (v = this._root) !== null && v !== void 0 ? v : u;
        }
        const m = u ? (a = u) === null || a === void 0 ? void 0 : a.branches.get(d) : this._root;
        if (m != null && (m.type !== "leaf" || m.branchKey !== d))
          throw this.invalidCacheError();
        const g = {
          type: "leaf",
          value: n,
          parent: u,
          branchKey: d
        };
        (i = u) === null || i === void 0 || i.branches.set(d, g), this._root = (s = this._root) !== null && s !== void 0 ? s : g, this._numLeafs++, this._onSet(g), o == null || (l = o.onNodeVisit) === null || l === void 0 || l.call(o, g);
      };
      try {
        r();
      } catch (a) {
        if (a instanceof cc)
          this.clear(), r();
        else
          throw a;
      }
    }
    delete(t) {
      const n = this.root();
      if (!n)
        return false;
      if (t === n)
        return this._root = null, this._numLeafs = 0, true;
      let o = t.parent, r = t.branchKey;
      for (; o; ) {
        var a;
        if (o.branches.delete(r), o === n)
          return o.branches.size === 0 ? (this._root = null, this._numLeafs = 0) : this._numLeafs--, true;
        if (o.branches.size > 0)
          break;
        r = (a = o) === null || a === void 0 ? void 0 : a.branchKey, o = o.parent;
      }
      for (; o !== n; o = o.parent)
        if (o == null)
          return false;
      return this._numLeafs--, true;
    }
    clear() {
      this._numLeafs = 0, this._root = null;
    }
    invalidCacheError() {
      const t = o$() ? "Possible Fast Refresh module reload detected.  This may also be caused by an selector returning inconsistent values. Resetting cache." : "Invalid cache values.  This happens when selectors do not return consistent values for the same input dependency values.  That may also be caused when using Fast Refresh to change a selector implementation.  Resetting cache.";
      throw Hi(t + (this._name != null ? ` - ${this._name}` : "")), new cc();
    }
  }
  var a$ = {
    TreeCache: r$
  }, i$ = a$.TreeCache, Xd = Object.freeze({
    __proto__: null,
    TreeCache: i$
  });
  class s$ {
    constructor(t) {
      var n;
      me(this, "_maxSize", void 0), me(this, "_size", void 0), me(this, "_head", void 0), me(this, "_tail", void 0), me(this, "_map", void 0), me(this, "_keyMapper", void 0), this._maxSize = t.maxSize, this._size = 0, this._head = null, this._tail = null, this._map = /* @__PURE__ */ new Map(), this._keyMapper = (n = t.mapKey) !== null && n !== void 0 ? n : (o) => o;
    }
    head() {
      return this._head;
    }
    tail() {
      return this._tail;
    }
    size() {
      return this._size;
    }
    maxSize() {
      return this._maxSize;
    }
    has(t) {
      return this._map.has(this._keyMapper(t));
    }
    get(t) {
      const n = this._keyMapper(t), o = this._map.get(n);
      if (o)
        return this.set(t, o.value), o.value;
    }
    set(t, n) {
      const o = this._keyMapper(t);
      this._map.get(o) && this.delete(t);
      const a = this.head(), i = {
        key: t,
        right: a,
        left: null,
        value: n
      };
      a ? a.left = i : this._tail = i, this._map.set(o, i), this._head = i, this._size++, this._maybeDeleteLRU();
    }
    _maybeDeleteLRU() {
      this.size() > this.maxSize() && this.deleteLru();
    }
    deleteLru() {
      const t = this.tail();
      t && this.delete(t.key);
    }
    delete(t) {
      const n = this._keyMapper(t);
      if (!this._size || !this._map.has(n))
        return;
      const o = Oe(this._map.get(n)), r = o.right, a = o.left;
      r && (r.left = o.left), a && (a.right = o.right), o === this.head() && (this._head = r), o === this.tail() && (this._tail = a), this._map.delete(n), this._size--;
    }
    clear() {
      this._size = 0, this._head = null, this._tail = null, this._map = /* @__PURE__ */ new Map();
    }
  }
  var l$ = {
    LRUCache: s$
  }, c$ = l$.LRUCache, Yd = Object.freeze({
    __proto__: null,
    LRUCache: c$
  });
  const { LRUCache: u$ } = Yd, { TreeCache: d$ } = Xd;
  function p$({ name: e, maxSize: t, mapNodeValue: n = (o) => o }) {
    const o = new u$({
      maxSize: t
    }), r = new d$({
      name: e,
      mapNodeValue: n,
      onHit: (a) => {
        o.set(a, true);
      },
      onSet: (a) => {
        const i = o.tail();
        o.set(a, true), i && r.size() > t && r.delete(i.key);
      }
    });
    return r;
  }
  var uc = p$;
  function kt(e, t, n) {
    if (typeof e == "string" && !e.includes('"') && !e.includes("\\"))
      return `"${e}"`;
    switch (typeof e) {
      case "undefined":
        return "";
      case "boolean":
        return e ? "true" : "false";
      case "number":
      case "symbol":
        return String(e);
      case "string":
        return JSON.stringify(e);
      case "function":
        if ((t == null ? void 0 : t.allowFunctions) !== true)
          throw ve("Attempt to serialize function in a Recoil cache key");
        return `__FUNCTION(${e.name})__`;
    }
    if (e === null)
      return "null";
    if (typeof e != "object") {
      var o;
      return (o = JSON.stringify(e)) !== null && o !== void 0 ? o : "";
    }
    if (Le(e))
      return "__PROMISE__";
    if (Array.isArray(e))
      return `[${e.map((r, a) => kt(r, t, a.toString()))}]`;
    if (typeof e.toJSON == "function")
      return kt(e.toJSON(n), t, n);
    if (e instanceof Map) {
      const r = {};
      for (const [a, i] of e)
        r[typeof a == "string" ? a : kt(a, t)] = i;
      return kt(r, t, n);
    }
    return e instanceof Set ? kt(Array.from(e).sort((r, a) => kt(r, t).localeCompare(kt(a, t))), t, n) : Symbol !== void 0 && e[Symbol.iterator] != null && typeof e[Symbol.iterator] == "function" ? kt(Array.from(e), t, n) : `{${Object.keys(e).filter((r) => e[r] !== void 0).sort().map((r) => `${kt(r, t)}:${kt(e[r], t, r)}`).join(",")}}`;
  }
  function f$(e, t = {
    allowFunctions: false
  }) {
    return kt(e, t);
  }
  var fa = f$;
  const { TreeCache: h$ } = Xd, Ho = {
    equality: "reference",
    eviction: "keep-all",
    maxSize: 1 / 0
  };
  function m$({ equality: e = Ho.equality, eviction: t = Ho.eviction, maxSize: n = Ho.maxSize } = Ho, o) {
    const r = g$(e);
    return v$(t, n, r, o);
  }
  function g$(e) {
    switch (e) {
      case "reference":
        return (t) => t;
      case "value":
        return (t) => fa(t);
    }
    throw ve(`Unrecognized equality policy ${e}`);
  }
  function v$(e, t, n, o) {
    switch (e) {
      case "keep-all":
        return new h$({
          name: o,
          mapNodeValue: n
        });
      case "lru":
        return uc({
          name: o,
          maxSize: Oe(t),
          mapNodeValue: n
        });
      case "most-recent":
        return uc({
          name: o,
          maxSize: 1,
          mapNodeValue: n
        });
    }
    throw ve(`Unrecognized eviction policy ${e}`);
  }
  var b$ = m$;
  function y$(e) {
    return () => null;
  }
  var x$ = {
    startPerfBlock: y$
  };
  const { isLoadable: S$, loadableWithError: Ko, loadableWithPromise: R$, loadableWithValue: za } = $o, { WrappedValue: Zd } = Gd, { getNodeLoadable: qo, peekNodeLoadable: _$, setNodeValue: C$ } = tn, { saveDepsToStore: $$ } = ko, { DEFAULT_VALUE: w$, getConfigDeletionHandler: k$, getNode: T$, registerNode: dc } = st, { isRecoilValue: E$ } = On, { markRecoilValueModified: pc } = Mt, { retainedByOptionWithDefault: A$ } = vn, { recoilCallback: P$ } = qd, { startPerfBlock: I$ } = x$;
  class Jd {
  }
  const no = new Jd(), oo = [], Go = /* @__PURE__ */ new Map(), M$ = (() => {
    let e = 0;
    return () => e++;
  })();
  function Qd(e) {
    let t = null;
    const { key: n, get: o, cachePolicy_UNSTABLE: r } = e, a = e.set != null ? e.set : void 0, i = /* @__PURE__ */ new Set(), s = b$(r ?? {
      equality: "reference",
      eviction: "keep-all"
    }, n), l = A$(e.retainedBy_UNSTABLE), u = /* @__PURE__ */ new Map();
    let d = 0;
    function p() {
      return !Ee("recoil_memory_managament_2020") || d > 0;
    }
    function h($) {
      return $.getState().knownSelectors.add(n), d++, () => {
        d--;
      };
    }
    function v() {
      return k$(n) !== void 0 && !p();
    }
    function m($, L, I, X, P) {
      K(L, X, P), g($, I);
    }
    function g($, L) {
      j($, L) && B($), y(L, true);
    }
    function _($, L) {
      j($, L) && (Oe(A($)).stateVersions.clear(), y(L, false));
    }
    function y($, L) {
      const I = Go.get($);
      if (I != null) {
        for (const X of I)
          pc(X, Oe(t));
        L && Go.delete($);
      }
    }
    function S($, L) {
      let I = Go.get(L);
      I == null && Go.set(L, I = /* @__PURE__ */ new Set()), I.add($);
    }
    function b($, L, I, X, P, Z) {
      return L.then((ee) => {
        if (!p())
          throw B($), no;
        const V = za(ee);
        return m($, I, P, V, X), ee;
      }).catch((ee) => {
        if (!p())
          throw B($), no;
        if (Le(ee))
          return x($, ee, I, X, P, Z);
        const V = Ko(ee);
        throw m($, I, P, V, X), ee;
      });
    }
    function x($, L, I, X, P, Z) {
      return L.then((ee) => {
        if (!p())
          throw B($), no;
        Z.loadingDepKey != null && Z.loadingDepPromise === L ? I.atomValues.set(Z.loadingDepKey, za(ee)) : $.getState().knownSelectors.forEach((se) => {
          I.atomValues.delete(se);
        });
        const V = E($, I);
        if (V && V.state !== "loading") {
          if ((j($, P) || A($) == null) && g($, P), V.state === "hasValue")
            return V.contents;
          throw V.contents;
        }
        if (!j($, P)) {
          const se = N($, I);
          if (se != null)
            return se.loadingLoadable.contents;
        }
        const [he, ae] = w($, I, P);
        if (he.state !== "loading" && m($, I, P, he, ae), he.state === "hasError")
          throw he.contents;
        return he.contents;
      }).catch((ee) => {
        if (ee instanceof Jd)
          throw no;
        if (!p())
          throw B($), no;
        const V = Ko(ee);
        throw m($, I, P, V, X), ee;
      });
    }
    function k($, L, I, X) {
      var P, Z, ee, V;
      if (j($, X) || L.version === ((P = $.getState()) === null || P === void 0 || (Z = P.currentTree) === null || Z === void 0 ? void 0 : Z.version) || L.version === ((ee = $.getState()) === null || ee === void 0 || (V = ee.nextTree) === null || V === void 0 ? void 0 : V.version)) {
        var he, ae, se;
        $$(n, I, $, (he = (ae = $.getState()) === null || ae === void 0 || (se = ae.nextTree) === null || se === void 0 ? void 0 : se.version) !== null && he !== void 0 ? he : $.getState().currentTree.version);
      }
      for (const te of I)
        i.add(te);
    }
    function w($, L, I) {
      const X = I$(n);
      let P = true, Z = true;
      const ee = () => {
        X(), Z = false;
      };
      let V, he = false, ae;
      const se = {
        loadingDepKey: null,
        loadingDepPromise: null
      }, te = /* @__PURE__ */ new Map();
      function ge({ key: Ve }) {
        const Pe = qo($, L, Ve);
        switch (te.set(Ve, Pe), P || (k($, L, new Set(te.keys()), I), _($, I)), Pe.state) {
          case "hasValue":
            return Pe.contents;
          case "hasError":
            throw Pe.contents;
          case "loading":
            throw se.loadingDepKey = Ve, se.loadingDepPromise = Pe.contents, Pe.contents;
        }
        throw ve("Invalid Loadable state");
      }
      const Ce = (Ve) => (...Pe) => {
        if (Z)
          throw ve("Callbacks from getCallback() should only be called asynchronously after the selector is evalutated.  It can be used for selectors to return objects with callbacks that can work with Recoil state without a subscription.");
        return t == null && lo(false), P$($, Ve, Pe, {
          node: t
        });
      };
      try {
        V = o({
          get: ge,
          getCallback: Ce
        }), V = E$(V) ? ge(V) : V, S$(V) && (V.state === "hasError" && (he = true), V = V.contents), Le(V) ? V = b($, V, L, te, I, se).finally(ee) : ee(), V = V instanceof Zd ? V.value : V;
      } catch (Ve) {
        V = Ve, Le(V) ? V = x($, V, L, te, I, se).finally(ee) : (he = true, ee());
      }
      return he ? ae = Ko(V) : Le(V) ? ae = R$(V) : ae = za(V), P = false, D($, I, te), k($, L, new Set(te.keys()), I), [
        ae,
        te
      ];
    }
    function E($, L) {
      let I = L.atomValues.get(n);
      if (I != null)
        return I;
      const X = /* @__PURE__ */ new Set();
      try {
        I = s.get((Z) => (typeof Z != "string" && lo(false), qo($, L, Z).contents), {
          onNodeVisit: (Z) => {
            Z.type === "branch" && Z.nodeKey !== n && X.add(Z.nodeKey);
          }
        });
      } catch (Z) {
        throw ve(`Problem with cache lookup for selector "${n}": ${Z.message}`);
      }
      if (I) {
        var P;
        L.atomValues.set(n, I), k($, L, X, (P = A($)) === null || P === void 0 ? void 0 : P.executionID);
      }
      return I;
    }
    function T($, L) {
      const I = E($, L);
      if (I != null)
        return B($), I;
      const X = N($, L);
      if (X != null) {
        var P;
        return ((P = X.loadingLoadable) === null || P === void 0 ? void 0 : P.state) === "loading" && S($, X.executionID), X.loadingLoadable;
      }
      const Z = M$(), [ee, V] = w($, L, Z);
      return ee.state === "loading" ? (z($, Z, ee, V, L), S($, Z)) : (B($), K(L, ee, V)), ee;
    }
    function N($, L) {
      const I = Sd([
        u.has($) ? [
          Oe(u.get($))
        ] : [],
        ea(Yi(u, ([P]) => P !== $), ([, P]) => P)
      ]);
      function X(P) {
        for (const [Z, ee] of P)
          if (!qo($, L, Z).is(ee))
            return true;
        return false;
      }
      for (const P of I) {
        if (P.stateVersions.get(L.version) || !X(P.depValuesDiscoveredSoFarDuringAsyncWork))
          return P.stateVersions.set(L.version, true), P;
        P.stateVersions.set(L.version, false);
      }
    }
    function A($) {
      return u.get($);
    }
    function z($, L, I, X, P) {
      u.set($, {
        depValuesDiscoveredSoFarDuringAsyncWork: X,
        executionID: L,
        loadingLoadable: I,
        stateVersions: /* @__PURE__ */ new Map([
          [
            P.version,
            true
          ]
        ])
      });
    }
    function D($, L, I) {
      if (j($, L)) {
        const X = A($);
        X != null && (X.depValuesDiscoveredSoFarDuringAsyncWork = I);
      }
    }
    function B($) {
      u.delete($);
    }
    function j($, L) {
      var I;
      return L === ((I = A($)) === null || I === void 0 ? void 0 : I.executionID);
    }
    function F($) {
      return Array.from($.entries()).map(([L, I]) => [
        L,
        I.contents
      ]);
    }
    function K($, L, I) {
      $.atomValues.set(n, L);
      try {
        s.set(F(I), L);
      } catch (X) {
        throw ve(`Problem with setting cache for selector "${n}": ${X.message}`);
      }
    }
    function H($) {
      if (oo.includes(n)) {
        const L = `Recoil selector has circular dependencies: ${oo.slice(oo.indexOf(n)).join(" \u2192 ")}`;
        return Ko(ve(L));
      }
      oo.push(n);
      try {
        return $();
      } finally {
        oo.pop();
      }
    }
    function W($, L) {
      const I = L.atomValues.get(n);
      return I ?? s.get((X) => {
        var P;
        return typeof X != "string" && lo(false), (P = _$($, L, X)) === null || P === void 0 ? void 0 : P.contents;
      });
    }
    function re($, L) {
      return H(() => T($, L));
    }
    function oe($) {
      $.atomValues.delete(n);
    }
    function pe($, L) {
      t == null && lo(false);
      for (const X of i) {
        var I;
        const P = T$(X);
        (I = P.clearCache) === null || I === void 0 || I.call(P, $, L);
      }
      i.clear(), oe(L), s.clear(), pc($, t);
    }
    return a != null ? t = dc({
      key: n,
      nodeType: "selector",
      peek: W,
      get: re,
      set: (L, I, X) => {
        let P = false;
        const Z = /* @__PURE__ */ new Map();
        function ee({ key: se }) {
          if (P)
            throw ve("Recoil: Async selector sets are not currently supported.");
          const te = qo(L, I, se);
          if (te.state === "hasValue")
            return te.contents;
          if (te.state === "loading") {
            const ge = `Getting value of asynchronous atom or selector "${se}" in a pending state while setting selector "${n}" is not yet supported.`;
            throw ve(ge);
          } else
            throw te.contents;
        }
        function V(se, te) {
          if (P)
            throw ve("Recoil: Async selector sets are not currently supported.");
          const ge = typeof te == "function" ? te(ee(se)) : te;
          C$(L, I, se.key, ge).forEach((Ve, Pe) => Z.set(Pe, Ve));
        }
        function he(se) {
          V(se, w$);
        }
        const ae = a({
          set: V,
          get: ee,
          reset: he
        }, X);
        if (ae !== void 0)
          throw Le(ae) ? ve("Recoil: Async selector sets are not currently supported.") : ve("Recoil: selector set should be a void function.");
        return P = true, Z;
      },
      init: h,
      invalidate: oe,
      clearCache: pe,
      shouldDeleteConfigOnRelease: v,
      dangerouslyAllowMutability: e.dangerouslyAllowMutability,
      shouldRestoreFromSnapshots: false,
      retainedBy: l
    }) : t = dc({
      key: n,
      nodeType: "selector",
      peek: W,
      get: re,
      init: h,
      invalidate: oe,
      clearCache: pe,
      shouldDeleteConfigOnRelease: v,
      dangerouslyAllowMutability: e.dangerouslyAllowMutability,
      shouldRestoreFromSnapshots: false,
      retainedBy: l
    });
  }
  Qd.value = (e) => new Zd(e);
  var Fn = Qd;
  const { isLoadable: L$, loadableWithError: Fa, loadableWithPromise: Da, loadableWithValue: wn } = $o, { WrappedValue: ep } = Gd, { peekNodeInfo: N$ } = tn, { DEFAULT_VALUE: dn, DefaultValue: Gt, getConfigDeletionHandler: tp, registerNode: j$, setConfigDeletionHandler: O$ } = st, { isRecoilValue: B$ } = On, { getRecoilValueAsLoadable: z$, markRecoilValueModified: F$, setRecoilValue: fc, setRecoilValueLoadable: D$ } = Mt, { retainedByOptionWithDefault: V$ } = vn, ro = (e) => e instanceof ep ? e.value : e;
  function U$(e) {
    const { key: t, persistence_UNSTABLE: n } = e, o = V$(e.retainedBy_UNSTABLE);
    let r = 0;
    function a(S) {
      return Da(S.then((b) => (i = wn(b), b)).catch((b) => {
        throw i = Fa(b), b;
      }));
    }
    let i = Le(e.default) ? a(e.default) : L$(e.default) ? e.default.state === "loading" ? a(e.default.contents) : e.default : wn(ro(e.default));
    i.contents;
    let s;
    const l = /* @__PURE__ */ new Map();
    function u(S) {
      return S;
    }
    function d(S, b) {
      const x = b.then((k) => {
        var w, E;
        return ((E = ((w = S.getState().nextTree) !== null && w !== void 0 ? w : S.getState().currentTree).atomValues.get(t)) === null || E === void 0 ? void 0 : E.contents) === x && fc(S, y, k), k;
      }).catch((k) => {
        var w, E;
        throw ((E = ((w = S.getState().nextTree) !== null && w !== void 0 ? w : S.getState().currentTree).atomValues.get(t)) === null || E === void 0 ? void 0 : E.contents) === x && D$(S, y, Fa(k)), k;
      });
      return x;
    }
    function p(S, b, x) {
      var k;
      r++;
      const w = () => {
        var A;
        r--, (A = l.get(S)) === null || A === void 0 || A.forEach((z) => z()), l.delete(S);
      };
      if (S.getState().knownAtoms.add(t), i.state === "loading") {
        const A = () => {
          var z;
          ((z = S.getState().nextTree) !== null && z !== void 0 ? z : S.getState().currentTree).atomValues.has(t) || F$(S, y);
        };
        i.contents.finally(A);
      }
      const E = (k = e.effects) !== null && k !== void 0 ? k : e.effects_UNSTABLE;
      if (E != null) {
        let j = function(oe) {
          if (z && oe.key === t) {
            const pe = A;
            return pe instanceof Gt ? h(S, b) : Le(pe) ? Da(pe.then(($) => $ instanceof Gt ? i.toPromise() : $)) : wn(pe);
          }
          return z$(S, oe);
        }, F = function(oe) {
          return j(oe).toPromise();
        }, K = function(oe) {
          var pe;
          const $ = N$(S, (pe = S.getState().nextTree) !== null && pe !== void 0 ? pe : S.getState().currentTree, oe.key);
          return z && oe.key === t && !(A instanceof Gt) ? {
            ...$,
            isSet: true,
            loadable: j(oe)
          } : $;
        }, A = dn, z = true, D = false, B = null;
        const H = (oe) => (pe) => {
          if (z) {
            const $ = j(y), L = $.state === "hasValue" ? $.contents : dn;
            A = typeof pe == "function" ? pe(L) : pe, Le(A) && (A = A.then((I) => (B = {
              effect: oe,
              value: I
            }, I)));
          } else {
            if (Le(pe))
              throw ve("Setting atoms to async values is not implemented.");
            typeof pe != "function" && (B = {
              effect: oe,
              value: ro(pe)
            }), fc(S, y, typeof pe == "function" ? ($) => {
              const L = ro(pe($));
              return B = {
                effect: oe,
                value: L
              }, L;
            } : ro(pe));
          }
        }, W = (oe) => () => H(oe)(dn), re = (oe) => (pe) => {
          var $;
          const { release: L } = S.subscribeToTransactions((I) => {
            var X;
            let { currentTree: P, previousTree: Z } = I.getState();
            Z || (Z = P);
            const ee = (X = P.atomValues.get(t)) !== null && X !== void 0 ? X : i;
            if (ee.state === "hasValue") {
              var V, he, ae, se;
              const te = ee.contents, ge = (V = Z.atomValues.get(t)) !== null && V !== void 0 ? V : i, Ce = ge.state === "hasValue" ? ge.contents : dn;
              ((he = B) === null || he === void 0 ? void 0 : he.effect) !== oe || ((ae = B) === null || ae === void 0 ? void 0 : ae.value) !== te ? pe(te, Ce, !P.atomValues.has(t)) : ((se = B) === null || se === void 0 ? void 0 : se.effect) === oe && (B = null);
            }
          }, t);
          l.set(S, [
            ...($ = l.get(S)) !== null && $ !== void 0 ? $ : [],
            L
          ]);
        };
        for (const oe of E)
          try {
            const pe = oe({
              node: y,
              storeID: S.storeID,
              parentStoreID_UNSTABLE: S.parentStoreID,
              trigger: x,
              setSelf: H(oe),
              resetSelf: W(oe),
              onSet: re(oe),
              getPromise: F,
              getLoadable: j,
              getInfo_UNSTABLE: K
            });
            if (pe != null) {
              var T;
              l.set(S, [
                ...(T = l.get(S)) !== null && T !== void 0 ? T : [],
                pe
              ]);
            }
          } catch (pe) {
            A = pe, D = true;
          }
        if (z = false, !(A instanceof Gt)) {
          var N;
          const oe = D ? Fa(A) : Le(A) ? Da(d(S, A)) : wn(ro(A));
          oe.contents, b.atomValues.set(t, oe), (N = S.getState().nextTree) === null || N === void 0 || N.atomValues.set(t, oe);
        }
      }
      return w;
    }
    function h(S, b) {
      var x, k;
      return (x = (k = b.atomValues.get(t)) !== null && k !== void 0 ? k : s) !== null && x !== void 0 ? x : i;
    }
    function v(S, b) {
      if (b.atomValues.has(t))
        return Oe(b.atomValues.get(t));
      if (b.nonvalidatedAtoms.has(t)) {
        if (s != null)
          return s;
        if (n == null)
          return i;
        const x = b.nonvalidatedAtoms.get(t), k = n.validator(x, dn);
        return s = k instanceof Gt ? i : wn(k), s;
      } else
        return i;
    }
    function m() {
      s = void 0;
    }
    function g(S, b, x) {
      if (b.atomValues.has(t)) {
        const k = Oe(b.atomValues.get(t));
        if (k.state === "hasValue" && x === k.contents)
          return /* @__PURE__ */ new Map();
      } else if (!b.nonvalidatedAtoms.has(t) && x instanceof Gt)
        return /* @__PURE__ */ new Map();
      return s = void 0, (/* @__PURE__ */ new Map()).set(t, wn(x));
    }
    function _() {
      return tp(t) !== void 0 && r <= 0;
    }
    const y = j$({
      key: t,
      nodeType: "atom",
      peek: h,
      get: v,
      set: g,
      init: p,
      invalidate: m,
      shouldDeleteConfigOnRelease: _,
      dangerouslyAllowMutability: e.dangerouslyAllowMutability,
      persistence_UNSTABLE: e.persistence_UNSTABLE ? {
        type: e.persistence_UNSTABLE.type,
        backButton: e.persistence_UNSTABLE.backButton
      } : void 0,
      shouldRestoreFromSnapshots: true,
      retainedBy: o
    });
    return y;
  }
  function is(e) {
    const { ...t } = e, n = "default" in e ? e.default : new Promise(() => {
    });
    return B$(n) ? W$({
      ...t,
      default: n
    }) : U$({
      ...t,
      default: n
    });
  }
  function W$(e) {
    const t = is({
      ...e,
      default: dn,
      persistence_UNSTABLE: e.persistence_UNSTABLE === void 0 ? void 0 : {
        ...e.persistence_UNSTABLE,
        validator: (o) => o instanceof Gt ? o : Oe(e.persistence_UNSTABLE).validator(o, dn)
      },
      effects: e.effects,
      effects_UNSTABLE: e.effects_UNSTABLE
    }), n = Fn({
      key: `${e.key}__withFallback`,
      get: ({ get: o }) => {
        const r = o(t);
        return r instanceof Gt ? e.default : r;
      },
      set: ({ set: o }, r) => o(t, r),
      cachePolicy_UNSTABLE: {
        eviction: "most-recent"
      },
      dangerouslyAllowMutability: e.dangerouslyAllowMutability
    });
    return O$(n.key, tp(e.key)), n;
  }
  is.value = (e) => new ep(e);
  var np = is;
  class H$ {
    constructor(t) {
      var n;
      me(this, "_map", void 0), me(this, "_keyMapper", void 0), this._map = /* @__PURE__ */ new Map(), this._keyMapper = (n = t == null ? void 0 : t.mapKey) !== null && n !== void 0 ? n : (o) => o;
    }
    size() {
      return this._map.size;
    }
    has(t) {
      return this._map.has(this._keyMapper(t));
    }
    get(t) {
      return this._map.get(this._keyMapper(t));
    }
    set(t, n) {
      this._map.set(this._keyMapper(t), n);
    }
    delete(t) {
      this._map.delete(this._keyMapper(t));
    }
    clear() {
      this._map.clear();
    }
  }
  var K$ = {
    MapCache: H$
  }, q$ = K$.MapCache, G$ = Object.freeze({
    __proto__: null,
    MapCache: q$
  });
  const { LRUCache: hc } = Yd, { MapCache: X$ } = G$, Xo = {
    equality: "reference",
    eviction: "none",
    maxSize: 1 / 0
  };
  function Y$({ equality: e = Xo.equality, eviction: t = Xo.eviction, maxSize: n = Xo.maxSize } = Xo) {
    const o = Z$(e);
    return J$(t, n, o);
  }
  function Z$(e) {
    switch (e) {
      case "reference":
        return (t) => t;
      case "value":
        return (t) => fa(t);
    }
    throw ve(`Unrecognized equality policy ${e}`);
  }
  function J$(e, t, n) {
    switch (e) {
      case "keep-all":
        return new X$({
          mapKey: n
        });
      case "lru":
        return new hc({
          mapKey: n,
          maxSize: Oe(t)
        });
      case "most-recent":
        return new hc({
          mapKey: n,
          maxSize: 1
        });
    }
    throw ve(`Unrecognized eviction policy ${e}`);
  }
  var op = Y$;
  const { setConfigDeletionHandler: Q$ } = st;
  function ew(e) {
    var t, n;
    const o = op({
      equality: (t = (n = e.cachePolicyForParams_UNSTABLE) === null || n === void 0 ? void 0 : n.equality) !== null && t !== void 0 ? t : "value",
      eviction: "keep-all"
    });
    return (r) => {
      var a, i;
      const s = o.get(r);
      if (s != null)
        return s;
      const { cachePolicyForParams_UNSTABLE: l, ...u } = e, d = "default" in e ? e.default : new Promise(() => {
      }), p = np({
        ...u,
        key: `${e.key}__${(a = fa(r)) !== null && a !== void 0 ? a : "void"}`,
        default: typeof d == "function" ? d(r) : d,
        retainedBy_UNSTABLE: typeof e.retainedBy_UNSTABLE == "function" ? e.retainedBy_UNSTABLE(r) : e.retainedBy_UNSTABLE,
        effects: typeof e.effects == "function" ? e.effects(r) : typeof e.effects_UNSTABLE == "function" ? e.effects_UNSTABLE(r) : (i = e.effects) !== null && i !== void 0 ? i : e.effects_UNSTABLE
      });
      return o.set(r, p), Q$(p.key, () => {
        o.delete(r);
      }), p;
    };
  }
  var tw = ew;
  const { setConfigDeletionHandler: nw } = st;
  let ow = 0;
  function rw(e) {
    var t, n;
    const o = op({
      equality: (t = (n = e.cachePolicyForParams_UNSTABLE) === null || n === void 0 ? void 0 : n.equality) !== null && t !== void 0 ? t : "value",
      eviction: "keep-all"
    });
    return (r) => {
      var a;
      let i;
      try {
        i = o.get(r);
      } catch (h) {
        throw ve(`Problem with cache lookup for selector ${e.key}: ${h.message}`);
      }
      if (i != null)
        return i;
      const s = `${e.key}__selectorFamily/${(a = fa(r, {
        allowFunctions: true
      })) !== null && a !== void 0 ? a : "void"}/${ow++}`, l = (h) => e.get(r)(h), u = e.cachePolicy_UNSTABLE, d = typeof e.retainedBy_UNSTABLE == "function" ? e.retainedBy_UNSTABLE(r) : e.retainedBy_UNSTABLE;
      let p;
      if (e.set != null) {
        const h = e.set;
        p = Fn({
          key: s,
          get: l,
          set: (m, g) => h(r)(m, g),
          cachePolicy_UNSTABLE: u,
          dangerouslyAllowMutability: e.dangerouslyAllowMutability,
          retainedBy_UNSTABLE: d
        });
      } else
        p = Fn({
          key: s,
          get: l,
          cachePolicy_UNSTABLE: u,
          dangerouslyAllowMutability: e.dangerouslyAllowMutability,
          retainedBy_UNSTABLE: d
        });
      return o.set(r, p), nw(p.key, () => {
        o.delete(r);
      }), p;
    };
  }
  var nn = rw;
  const aw = nn({
    key: "__constant",
    get: (e) => () => e,
    cachePolicyForParams_UNSTABLE: {
      equality: "reference"
    }
  });
  function iw(e) {
    return aw(e);
  }
  var sw = iw;
  const lw = nn({
    key: "__error",
    get: (e) => () => {
      throw ve(e);
    },
    cachePolicyForParams_UNSTABLE: {
      equality: "reference"
    }
  });
  function cw(e) {
    return lw(e);
  }
  var uw = cw;
  function dw(e) {
    return e;
  }
  var pw = dw;
  const { loadableWithError: rp, loadableWithPromise: ap, loadableWithValue: ip } = $o;
  function ha(e, t) {
    const n = Array(t.length).fill(void 0), o = Array(t.length).fill(void 0);
    for (const [r, a] of t.entries())
      try {
        n[r] = e(a);
      } catch (i) {
        o[r] = i;
      }
    return [
      n,
      o
    ];
  }
  function fw(e) {
    return e != null && !Le(e);
  }
  function ma(e) {
    return Array.isArray(e) ? e : Object.getOwnPropertyNames(e).map((t) => e[t]);
  }
  function hi(e, t) {
    return Array.isArray(e) ? t : Object.getOwnPropertyNames(e).reduce((n, o, r) => ({
      ...n,
      [o]: t[r]
    }), {});
  }
  function Pn(e, t, n) {
    const o = n.map((r, a) => r == null ? ip(t[a]) : Le(r) ? ap(r) : rp(r));
    return hi(e, o);
  }
  function hw(e, t) {
    return t.map((n, o) => n === void 0 ? e[o] : n);
  }
  const mw = nn({
    key: "__waitForNone",
    get: (e) => ({ get: t }) => {
      const n = ma(e), [o, r] = ha(t, n);
      return Pn(e, o, r);
    },
    dangerouslyAllowMutability: true
  }), gw = nn({
    key: "__waitForAny",
    get: (e) => ({ get: t }) => {
      const n = ma(e), [o, r] = ha(t, n);
      return r.some((a) => !Le(a)) ? Pn(e, o, r) : new Promise((a) => {
        for (const [i, s] of r.entries())
          Le(s) && s.then((l) => {
            o[i] = l, r[i] = void 0, a(Pn(e, o, r));
          }).catch((l) => {
            r[i] = l, a(Pn(e, o, r));
          });
      });
    },
    dangerouslyAllowMutability: true
  }), vw = nn({
    key: "__waitForAll",
    get: (e) => ({ get: t }) => {
      const n = ma(e), [o, r] = ha(t, n);
      if (r.every((i) => i == null))
        return hi(e, o);
      const a = r.find(fw);
      if (a != null)
        throw a;
      return Promise.all(r).then((i) => hi(e, hw(o, i)));
    },
    dangerouslyAllowMutability: true
  }), bw = nn({
    key: "__waitForAllSettled",
    get: (e) => ({ get: t }) => {
      const n = ma(e), [o, r] = ha(t, n);
      return r.every((a) => !Le(a)) ? Pn(e, o, r) : Promise.all(r.map((a, i) => Le(a) ? a.then((s) => {
        o[i] = s, r[i] = void 0;
      }).catch((s) => {
        o[i] = void 0, r[i] = s;
      }) : null)).then(() => Pn(e, o, r));
    },
    dangerouslyAllowMutability: true
  }), yw = nn({
    key: "__noWait",
    get: (e) => ({ get: t }) => {
      try {
        return Fn.value(ip(t(e)));
      } catch (n) {
        return Fn.value(Le(n) ? ap(n) : rp(n));
      }
    },
    dangerouslyAllowMutability: true
  });
  var xw = {
    waitForNone: mw,
    waitForAny: gw,
    waitForAll: vw,
    waitForAllSettled: bw,
    noWait: yw
  };
  const { RecoilLoadable: Sw } = $o, { DefaultValue: Rw } = st, { RecoilRoot: _w, useRecoilStoreID: Cw } = Vt, { isRecoilValue: $w } = On, { retentionZone: ww } = na, { freshSnapshot: kw } = la, { useRecoilState: Tw, useRecoilState_TRANSITION_SUPPORT_UNSTABLE: Ew, useRecoilStateLoadable: Aw, useRecoilValue: Pw, useRecoilValue_TRANSITION_SUPPORT_UNSTABLE: Iw, useRecoilValueLoadable: Mw, useRecoilValueLoadable_TRANSITION_SUPPORT_UNSTABLE: Lw, useResetRecoilState: Nw, useSetRecoilState: jw } = K_, { useGotoRecoilSnapshot: Ow, useRecoilSnapshot: Bw, useRecoilTransactionObserver: zw } = Ud, { useRecoilCallback: Fw } = qd, { noWait: Dw, waitForAll: Vw, waitForAllSettled: Uw, waitForAny: Ww, waitForNone: Hw } = xw;
  var Po = {
    DefaultValue: Rw,
    isRecoilValue: $w,
    RecoilLoadable: Sw,
    RecoilEnv: Wn,
    RecoilRoot: _w,
    useRecoilStoreID: Cw,
    useRecoilBridgeAcrossReactRoots_UNSTABLE: yC,
    atom: np,
    selector: Fn,
    atomFamily: tw,
    selectorFamily: nn,
    constSelector: sw,
    errorSelector: uw,
    readOnlySelector: pw,
    noWait: Dw,
    waitForNone: Hw,
    waitForAny: Ww,
    waitForAll: Vw,
    waitForAllSettled: Uw,
    useRecoilValue: Pw,
    useRecoilValueLoadable: Mw,
    useRecoilState: Tw,
    useRecoilStateLoadable: Aw,
    useSetRecoilState: jw,
    useResetRecoilState: Nw,
    useGetRecoilValueInfo_UNSTABLE: fC,
    useRecoilRefresher_UNSTABLE: GC,
    useRecoilValueLoadable_TRANSITION_SUPPORT_UNSTABLE: Lw,
    useRecoilValue_TRANSITION_SUPPORT_UNSTABLE: Iw,
    useRecoilState_TRANSITION_SUPPORT_UNSTABLE: Ew,
    useRecoilCallback: Fw,
    useRecoilTransaction_UNSTABLE: QC,
    useGotoRecoilSnapshot: Ow,
    useRecoilSnapshot: Bw,
    useRecoilTransactionObserver_UNSTABLE: zw,
    snapshot_UNSTABLE: kw,
    useRetain: ts,
    retentionZone: ww
  }, Kw = Po.RecoilRoot, lt = Po.atom, qe = Po.useRecoilValue, ga = Po.useRecoilState, rt = Po.useSetRecoilState;
  const mc = {
    palette: {
      mode: "dark",
      primary: {
        main: "#10B981",
        light: "#34D399",
        dark: "#059669",
        contrastText: "#0B0F17"
      },
      secondary: {
        main: "#06B6D4",
        light: "#22D3EE",
        dark: "#0891B2",
        contrastText: "#0B0F17"
      },
      error: {
        main: "#F43F5E",
        light: "#FB7185",
        dark: "#E11D48",
        contrastText: "#F8FAFC"
      },
      success: {
        main: "#10B981",
        light: "#34D399",
        dark: "#059669",
        contrastText: "#0B0F17"
      },
      warning: {
        main: "#F59E0B",
        contrastText: "#0B0F17"
      },
      background: {
        default: "#0B0F17",
        paper: "#151D2A"
      },
      text: {
        primary: "#F8FAFC",
        secondary: "#94A3B8",
        disabled: "#334155"
      },
      divider: "#222F43",
      action: {
        active: "#10B981",
        hover: "rgba(16,185,129,0.08)",
        selected: "rgba(16,185,129,0.12)",
        disabled: "#334155",
        disabledBackground: "rgba(16,185,129,0.06)"
      }
    },
    shape: {
      borderRadius: 12
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none"
          }
        }
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundColor: "#151D2A",
            border: "1px solid #222F43",
            boxShadow: "0 0 40px rgba(16,185,129,0.1), 0 8px 32px rgba(0,0,0,0.7)",
            borderRadius: "16px"
          }
        }
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: {
            color: "#F8FAFC",
            borderBottom: "1px solid #222F43",
            fontWeight: 700
          }
        }
      },
      MuiDialogContent: {
        styleOverrides: {
          root: {
            paddingTop: "16px !important"
          }
        }
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#0B0F17",
              borderRadius: "8px",
              "& fieldset": {
                borderColor: "#222F43"
              },
              "&:hover fieldset": {
                borderColor: "#10B981"
              },
              "&.Mui-focused fieldset": {
                borderColor: "#10B981",
                borderWidth: "2px"
              }
            },
            "& .MuiInputLabel-root": {
              color: "#94A3B8"
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: "#10B981"
            },
            "& .MuiInputBase-input": {
              color: "#F8FAFC"
            },
            "& .MuiFormHelperText-root": {
              color: "#94A3B8"
            },
            "& .MuiFormHelperText-root.Mui-error": {
              color: "#F43F5E"
            }
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "8px",
            textTransform: "none",
            fontWeight: 600,
            transition: "all 0.2s"
          },
          containedPrimary: {
            background: "linear-gradient(135deg, #059669, #10B981)",
            color: "#0B0F17",
            "&:hover": {
              background: "linear-gradient(135deg, #10B981, #34D399)",
              transform: "scale(1.02)",
              boxShadow: "0 2px 10px rgba(16,185,129,0.3)"
            },
            "&.Mui-disabled": {
              background: "rgba(16,185,129,0.12)",
              color: "#334155"
            }
          },
          text: {
            color: "#94A3B8",
            "&:hover": {
              color: "#10B981",
              backgroundColor: "rgba(16,185,129,0.08)"
            }
          }
        }
      },
      MuiStepIcon: {
        styleOverrides: {
          root: {
            color: "#222F43",
            "&.Mui-active": {
              color: "#10B981"
            },
            "&.Mui-completed": {
              color: "#34D399"
            }
          }
        }
      },
      MuiStepLabel: {
        styleOverrides: {
          label: {
            color: "#94A3B8",
            "&.Mui-active": {
              color: "#10B981"
            },
            "&.Mui-completed": {
              color: "#34D399"
            }
          }
        }
      },
      MuiStepConnector: {
        styleOverrides: {
          line: {
            borderColor: "#222F43"
          }
        }
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: "8px"
          },
          filledSuccess: {
            backgroundColor: "rgba(16,185,129,0.15)",
            border: "1px solid rgba(16,185,129,0.3)",
            color: "#F8FAFC"
          },
          filledError: {
            backgroundColor: "rgba(244,63,94,0.15)",
            border: "1px solid rgba(244,63,94,0.3)",
            color: "#F8FAFC"
          },
          standardError: {
            backgroundColor: "rgba(244,63,94,0.10)",
            border: "1px solid rgba(244,63,94,0.25)",
            color: "#F8FAFC"
          }
        }
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            color: "#94A3B8",
            transition: "all 0.2s",
            "&:hover": {
              color: "#10B981",
              backgroundColor: "rgba(16,185,129,0.08)"
            }
          }
        }
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: "rgba(16,185,129,0.08)"
          }
        }
      },
      MuiBackdrop: {
        styleOverrides: {
          root: {
            backgroundColor: "rgba(0,0,0,0.8)"
          }
        }
      },
      MuiInputAdornment: {
        styleOverrides: {
          root: {
            color: "#94A3B8"
          }
        }
      }
    }
  }, qw = {
    bhrp: mc,
    default: mc
  }, Gw = "bhrp", Xw = ({ children: e }) => {
    const t = Ni(qw[Gw]);
    return t.applyStyles || (t.applyStyles = (n, o) => o), c.jsx(wg, {
      theme: t,
      children: e
    });
  }, sp = (e, t) => ({ setSelf: n, onSet: o }) => {
    try {
      const r = localStorage.getItem(e);
      r != null && n(JSON.parse(r));
    } catch {
    }
    o((r, a, i) => {
      i ? localStorage.removeItem(e) : localStorage.setItem(e, JSON.stringify(r));
    });
  }, lp = lt({
    key: "bankingapp_theme",
    default: "bhrp",
    effects: [
      sp("bankingapp_theme")
    ]
  }), cp = lt({
    key: "bankingapp_balanceHidden",
    default: false,
    effects: [
      sp("bankingapp_balanceHidden")
    ]
  }), bn = lt({
    key: "bankingapp_balance",
    default: null
  }), up = lt({
    key: "bankingapp_balanceLoading",
    default: false
  }), dp = lt({
    key: "bankingapp_transactions",
    default: []
  }), pp = lt({
    key: "bankingapp_transactionsLoading",
    default: false
  }), fp = lt({
    key: "bankingapp_atmLocations",
    default: []
  }), hp = lt({
    key: "bankingapp_atmLoading",
    default: false
  }), mp = lt({
    key: "bankingapp_nearbyPlayers",
    default: []
  }), gp = lt({
    key: "bankingapp_nearbyLoading",
    default: false
  }), mi = lt({
    key: "bankingapp_toasts",
    default: []
  }), Kn = lt({
    key: "bankingapp_activePage",
    default: "home"
  }), ss = lt({
    key: "bankingapp_pixInvoice",
    default: null
  });
  lt({
    key: "bankingapp_activeModal",
    default: null
  });
  var ls = {}, Va = {};
  const Yw = Pt(Mg);
  var gc;
  function He() {
    return gc || (gc = 1, function(e) {
      "use client";
      Object.defineProperty(e, "__esModule", {
        value: true
      }), Object.defineProperty(e, "default", {
        enumerable: true,
        get: function() {
          return t.createSvgIcon;
        }
      });
      var t = Yw;
    }(Va)), Va;
  }
  var Zw = De;
  Object.defineProperty(ls, "__esModule", {
    value: true
  });
  var vp = ls.default = void 0, Jw = Zw(He()), Qw = c;
  vp = ls.default = (0, Jw.default)((0, Qw.jsx)("path", {
    d: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"
  }), "ContentCopy");
  var cs = {}, ek = De;
  Object.defineProperty(cs, "__esModule", {
    value: true
  });
  var bp = cs.default = void 0, tk = ek(He()), nk = c;
  bp = cs.default = (0, tk.default)((0, nk.jsx)("path", {
    d: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
  }), "Check");
  var us = {}, ok = De;
  Object.defineProperty(us, "__esModule", {
    value: true
  });
  var yp = us.default = void 0, rk = ok(He()), ak = c;
  yp = us.default = (0, rk.default)((0, ak.jsx)("path", {
    d: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"
  }), "Settings");
  var ds = {}, ik = De;
  Object.defineProperty(ds, "__esModule", {
    value: true
  });
  var xp = ds.default = void 0, sk = ik(He()), lk = c;
  xp = ds.default = (0, sk.default)((0, lk.jsx)("path", {
    d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"
  }), "ArrowBack");
  const ck = "" + new URL("bhrplogo-cfa4bc97.png", import.meta.url).href, { useState: uk } = await M("react"), Sp = "3.5rem", dk = Q.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: ${Sp};
  padding: 0 0.875rem 0 1rem;
  background-color: var(--bk-surface);
  border-bottom: 1px solid var(--bk-border);
  flex-shrink: 0;
`, pk = Q.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`, fk = Q.button`
  background: none;
  border: none;
  color: var(--bk-primary);
  display: flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.78rem;
  transition: all 0.15s;

  &:hover {
    background: var(--bk-p-a10);
    color: var(--bk-alt);
  }
`, vc = Q.span`
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--bk-text);
  letter-spacing: 0.01em;
`, hk = Q.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`, mk = Q.span`
  font-size: 0.66rem;
  color: var(--bk-muted);
  font-family: monospace;
  letter-spacing: 0.04em;
`, bc = Q.button`
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  color: var(--bk-muted);
  display: flex;
  align-items: center;
  border-radius: 4px;
  transition: all 0.2s;
  position: relative;

  &:hover {
    color: var(--bk-primary);
    background: var(--bk-p-a10);
  }
`, gk = Q.span`
  position: absolute;
  bottom: calc(100% + 4px);
  right: 0;
  background: var(--bk-primary);
  color: var(--bk-bg);
  font-size: 0.62rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
  opacity: ${({ visible: e }) => e ? 1 : 0};
  transition: opacity 0.15s;
`, vk = {
    home: "Forge Banking",
    pix: "\xC1rea PIX",
    transfer: "Transferir Dinheiro",
    transactions: "Extrato de Transa\xE7\xF5es",
    atm: "Caixas Eletr\xF4nicos",
    settings: "Configura\xE7\xF5es"
  }, bk = () => {
    const e = qe(bn);
    qe(lp);
    const [t, n] = ga(Kn), o = e == null ? void 0 : e.citizenid, [r, a] = uk(false), i = () => {
      o && (navigator.clipboard.writeText(o).catch(() => {
      }), a(true), setTimeout(() => a(false), 1800));
    };
    return c.jsxs(dk, {
      children: [
        c.jsx(pk, {
          children: t !== "home" ? c.jsxs(fk, {
            onClick: () => n("home"),
            children: [
              c.jsx(xp, {
                sx: {
                  fontSize: "1rem"
                }
              }),
              "Voltar"
            ]
          }) : c.jsxs(c.Fragment, {
            children: [
              c.jsx("img", {
                src: ck,
                alt: "Logo",
                style: {
                  height: "28px",
                  width: "28px",
                  objectFit: "contain"
                }
              }),
              c.jsx(vc, {
                children: "Forge Banking"
              })
            ]
          })
        }),
        t !== "home" ? c.jsx(vc, {
          style: {
            fontWeight: 800,
            fontSize: "0.85rem"
          },
          children: vk[t]
        }) : c.jsxs(hk, {
          children: [
            o && c.jsxs(c.Fragment, {
              children: [
                c.jsxs(mk, {
                  children: [
                    "#",
                    o
                  ]
                }),
                c.jsxs(bc, {
                  onClick: i,
                  title: "Copiar ID da conta",
                  children: [
                    r ? c.jsx(bp, {
                      sx: {
                        fontSize: "0.82rem",
                        color: "var(--bk-primary)"
                      }
                    }) : c.jsx(vp, {
                      sx: {
                        fontSize: "0.82rem"
                      }
                    }),
                    c.jsx(gk, {
                      visible: r,
                      children: "Copiado!"
                    })
                  ]
                })
              ]
            }),
            c.jsx(bc, {
              onClick: () => n("settings"),
              title: "Configura\xE7\xF5es",
              children: c.jsx(yp, {
                sx: {
                  fontSize: "0.9rem"
                }
              })
            })
          ]
        })
      ]
    });
  }, Qe = (e) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(e), yk = Q.div`
  position: relative;
  padding: 1.25rem 1.25rem 1.15rem;
  background: var(--bk-surface);
  border-radius: 16px;
  margin-bottom: 0.75rem;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow:
    0 0 0 1px var(--bk-border),
    0 0 28px var(--bk-p-a10),
    0 2px 8px rgba(0,0,0,0.5);
  border-bottom: 2px solid var(--bk-primary);
`, xk = Q.div`
  position: absolute;
  right: -20px;
  bottom: -22px;
  width: 120px;
  height: 120px;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  background: var(--bk-p-a06);
  pointer-events: none;
`, Sk = Q.div`
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--bk-muted);
  margin-bottom: 0.25rem;
`, Rk = Q.div`
  background: var(--bk-grad-text);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 800;
  font-size: 2.1rem;
  line-height: 1.15;
  letter-spacing: -0.01em;
`, _k = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", Ck = () => {
    const e = qe(bn), t = qe(up), n = qe(cp), o = !t && e !== null;
    return c.jsxs(yk, {
      children: [
        c.jsx(xk, {}),
        c.jsx(Sk, {
          children: "Saldo Banc\xE1rio"
        }),
        o ? c.jsx(Rk, {
          children: n ? _k : Qe(e.bank)
        }) : c.jsx(Zt, {
          variant: "text",
          width: 180,
          height: 48
        })
      ]
    });
  };
  var ps = {}, $k = De;
  Object.defineProperty(ps, "__esModule", {
    value: true
  });
  var Rp = ps.default = void 0, wk = $k(He()), yc = c;
  Rp = ps.default = (0, wk.default)([
    (0, yc.jsx)("path", {
      d: "M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11z"
    }, "0"),
    (0, yc.jsx)("path", {
      d: "M9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z"
    }, "1")
  ], "ReceiptLong");
  var fs = {}, kk = De;
  Object.defineProperty(fs, "__esModule", {
    value: true
  });
  var _p = fs.default = void 0, Tk = kk(He()), Ek = c;
  _p = fs.default = (0, Tk.default)((0, Ek.jsx)("path", {
    d: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7m0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5"
  }), "LocationOn");
  var hs = {}, Ak = De;
  Object.defineProperty(hs, "__esModule", {
    value: true
  });
  var ms = hs.default = void 0, Pk = Ak(He()), Ik = c;
  ms = hs.default = (0, Pk.default)((0, Ik.jsx)("path", {
    d: "M9.5 6.5v3h-3v-3zM11 5H5v6h6zm-1.5 9.5v3h-3v-3zM11 13H5v6h6zm6.5-6.5v3h-3v-3zM19 5h-6v6h6zm-6 8h1.5v1.5H13zm1.5 1.5H16V16h-1.5zM16 13h1.5v1.5H16zm-3 3h1.5v1.5H13zm1.5 1.5H16V19h-1.5zM16 16h1.5v1.5H16zm1.5-1.5H19V16h-1.5zm0 3H19V19h-1.5zM22 7h-2V4h-3V2h5zm0 15v-5h-2v3h-3v2zM2 22h5v-2H4v-3H2zM2 2v5h2V4h3V2z"
  }), "QrCodeScanner");
  var gs = {}, Mk = De;
  Object.defineProperty(gs, "__esModule", {
    value: true
  });
  var bo = gs.default = void 0, Lk = Mk(He()), Nk = c;
  bo = gs.default = (0, Lk.default)((0, Nk.jsx)("path", {
    d: "M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"
  }), "Send");
  const jk = Q.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.35rem;
  margin-bottom: 0.75rem;
  flex-shrink: 0;
`, Yo = Q.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.65rem 0.2rem;
  border-radius: 12px;
  border: 1px solid ${({ border: e }) => e};
  background: ${({ bg: e }) => e};
  color: ${({ color: e, isDisabled: t }) => t ? "var(--bk-disabled)" : e};
  cursor: ${({ isDisabled: e }) => e ? "not-allowed" : "pointer"};
  font-weight: 700;
  font-size: 0.65rem;
  letter-spacing: 0.01em;
  transition: all 0.18s ease;

  &:hover {
    ${({ isDisabled: e }) => !e && "transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); opacity: 0.92;"}
  }
`, Ok = ({ disabled: e = false }) => {
    const t = rt(Kn);
    return c.jsxs(jk, {
      children: [
        c.jsxs(Yo, {
          color: "var(--bk-text)",
          bg: "var(--bk-surface)",
          border: "var(--bk-border)",
          isDisabled: e,
          onClick: () => !e && t("transactions"),
          children: [
            c.jsx(Rp, {
              style: {
                fontSize: "1.1rem",
                color: "var(--bk-primary)"
              }
            }),
            "Extrato"
          ]
        }),
        c.jsxs(Yo, {
          color: "var(--bk-text)",
          bg: "var(--bk-surface)",
          border: "var(--bk-border)",
          isDisabled: e,
          onClick: () => !e && t("atm"),
          children: [
            c.jsx(_p, {
              style: {
                fontSize: "1.1rem",
                color: "var(--bk-primary)"
              }
            }),
            "ATMs"
          ]
        }),
        c.jsxs(Yo, {
          color: "var(--bk-alt)",
          bg: "rgba(6, 182, 212, 0.12)",
          border: "rgba(6, 182, 212, 0.3)",
          isDisabled: e,
          onClick: () => !e && t("pix"),
          children: [
            c.jsx(ms, {
              style: {
                fontSize: "1.1rem",
                color: "var(--bk-alt)"
              }
            }),
            "PIX"
          ]
        }),
        c.jsxs(Yo, {
          color: "#0B0F17",
          bg: "var(--bk-grad)",
          border: "transparent",
          isDisabled: e,
          onClick: () => !e && t("transfer"),
          children: [
            c.jsx(bo, {
              style: {
                fontSize: "1.1rem"
              }
            }),
            "Enviar"
          ]
        })
      ]
    });
  };
  var vs = {}, Bk = De;
  Object.defineProperty(vs, "__esModule", {
    value: true
  });
  var Sr = vs.default = void 0, zk = Bk(He()), Fk = c;
  Sr = vs.default = (0, zk.default)((0, Fk.jsx)("path", {
    d: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z"
  }), "Refresh");
  var bs = {}, Dk = De;
  Object.defineProperty(bs, "__esModule", {
    value: true
  });
  var Cp = bs.default = void 0, Vk = Dk(He()), Uk = c;
  Cp = bs.default = (0, Vk.default)((0, Uk.jsx)("path", {
    d: "M4 10h3v7H4zm6.5 0h3v7h-3zM2 19h20v3H2zm15-9h3v7h-3zm-5-9L2 6v2h20V6z"
  }), "AccountBalance");
  var ys = {}, Wk = De;
  Object.defineProperty(ys, "__esModule", {
    value: true
  });
  var $p = ys.default = void 0, Hk = Wk(He()), Kk = c;
  $p = ys.default = (0, Hk.default)((0, Kk.jsx)("path", {
    d: "M11 17h2v-1h1c.55 0 1-.45 1-1v-3c0-.55-.45-1-1-1h-3v-1h4V8h-2V7h-2v1h-1c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h3v1H9v2h2zm9-13H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2m0 14H4V6h16z"
  }), "LocalAtm");
  var xs = {}, qk = De;
  Object.defineProperty(xs, "__esModule", {
    value: true
  });
  var wp = xs.default = void 0, Gk = qk(He()), Xk = c;
  wp = xs.default = (0, Gk.default)((0, Xk.jsx)("path", {
    d: "M12 2 4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"
  }), "Navigation");
  const Yk = {
    deposit: {
      label: "Deposit",
      incoming: true
    },
    withdrawal: {
      label: "Withdrawal",
      incoming: false
    },
    transfer_in: {
      label: "Transfer In",
      incoming: true
    },
    transfer_out: {
      label: "Transfer Out",
      incoming: false
    }
  }, Zk = (e) => new Date(e).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }), Jk = Q.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.575rem 0;
  border-bottom: 1px solid var(--bk-border);

  &:last-of-type {
    border-bottom: none;
  }
`, Qk = Q.div`
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
  min-width: 0;
`, eT = Q.span`
  display: inline-block;
  align-self: flex-start;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 999px;
  background: ${({ incoming: e }) => e ? "var(--bk-crd-a13)" : "var(--bk-dbt-a13)"};
  color:      ${({ incoming: e }) => e ? "var(--bk-credit)" : "var(--bk-debit)"};
  border: 1px solid ${({ incoming: e }) => e ? "var(--bk-crd-a22)" : "var(--bk-dbt-a22)"};
`, tT = Q.span`
  font-size: 0.73rem;
  color: var(--bk-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 175px;
  display: block;
`, nT = Q.span`
  font-size: 0.6rem;
  color: var(--bk-dim);
`, oT = Q.span`
  font-size: 0.86rem;
  font-weight: 700;
  white-space: nowrap;
  margin-left: 0.5rem;
  flex-shrink: 0;
  color: ${({ incoming: e }) => e ? "var(--bk-credit)" : "var(--bk-debit)"};
`, rT = ({ tx: e }) => {
    const { label: t, incoming: n } = Yk[e.type];
    return c.jsxs(Jk, {
      children: [
        c.jsxs(Qk, {
          children: [
            c.jsx(eT, {
              incoming: n,
              children: t
            }),
            c.jsx(tT, {
              children: e.description
            }),
            c.jsx(nT, {
              children: Zk(e.timestamp)
            })
          ]
        }),
        c.jsxs(oT, {
          incoming: n,
          children: [
            n ? "+" : "\u2212",
            Qe(e.amount)
          ]
        })
      ]
    });
  }, aT = () => !window.invokeNative, iT = "forge-npwd-banking";
  async function Ke(e, t, n) {
    const o = {
      method: "post",
      headers: {
        "Content-Type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify(t ?? {})
    };
    return aT() && n ? n : await (await fetch(`https://${iT}/${e}`, o)).json();
  }
  let sT = 0;
  function Io() {
    const [e, t] = ga(bn), n = rt(up), o = rt(dp), r = rt(pp), a = rt(fp), i = rt(hp), s = rt(mp), l = rt(gp), u = rt(mi), d = rt(ss), p = (T, N) => {
      const A = ++sT;
      u((z) => [
        ...z,
        {
          id: A,
          message: T,
          type: N
        }
      ]), setTimeout(() => u((z) => z.filter((D) => D.id !== A)), 3500);
    }, h = (T) => u((N) => N.filter((A) => A.id !== T)), v = async () => {
      n(true);
      try {
        const T = await Ke("getBalance", {});
        T.ok && T.data ? t(T.data) : p(T.error ?? "Failed to load balance", "error");
      } catch {
        p("Failed to load balance", "error");
      } finally {
        n(false);
      }
    }, m = async () => {
      r(true);
      try {
        const T = await Ke("getTransactions", {});
        T.ok && T.data ? o(T.data) : p(T.error ?? "Failed to load transactions", "error");
      } catch {
        p("Failed to load transactions", "error");
      } finally {
        r(false);
      }
    };
    return {
      balance: e,
      fetchBalance: v,
      fetchTransactions: m,
      fetchAtmLocations: async () => {
        i(true);
        try {
          const T = await Ke("getAtmLocations", {});
          T.ok && T.data ? a(T.data) : p(T.error ?? "Failed to fetch ATM locations", "error");
        } catch {
          p("Failed to fetch ATM locations", "error");
        } finally {
          i(false);
        }
      },
      fetchNearbyPlayers: async () => {
        l(true);
        try {
          const T = await Ke("getNearbyPlayers", {});
          T.ok && T.data ? s(T.data) : p(T.error ?? "Falha ao buscar jogadores pr\xF3ximos", "error");
        } catch {
          p("Falha ao buscar jogadores pr\xF3ximos", "error");
        } finally {
          l(false);
        }
      },
      fetchPendingInvoice: async () => {
        try {
          const T = await Ke("getPendingInvoice", {});
          if (T.ok && T.data)
            return d(T.data), T.data;
        } catch {
        }
        return null;
      },
      chargePlayer: async (T) => {
        try {
          const N = await Ke("chargePlayer", T);
          return N.ok ? (p(`Cobran\xE7a de ${Qe(T.amount)} enviada com sucesso!`, "success"), true) : (p(N.error ?? "Falha ao enviar cobran\xE7a", "error"), false);
        } catch {
          return p("Falha ao enviar cobran\xE7a", "error"), false;
        }
      },
      payPixInvoice: async (T) => {
        try {
          const N = await Ke("payPixInvoice", {
            id: T
          });
          return N.ok ? (p(N.message ?? "PIX pago com sucesso!", "success"), await v(), await m(), true) : (p(N.error ?? "Falha ao pagar cobran\xE7a PIX", "error"), false);
        } catch {
          return p("Falha ao processar pagamento do PIX", "error"), false;
        }
      },
      rejectPixInvoice: async (T) => {
        try {
          return await Ke("rejectPixInvoice", {
            id: T
          }), p("Cobran\xE7a PIX cancelada.", "success"), true;
        } catch {
          return false;
        }
      },
      transfer: async (T) => {
        try {
          const N = await Ke("transfer", T);
          return N.ok && N.data ? (t(N.data), p(`Transferred ${Qe(T.amount)}`, "success"), true) : (p(N.error ?? "Transfer failed", "error"), false);
        } catch {
          return p("Transfer failed", "error"), false;
        }
      },
      lookupPhone: async (T) => {
        try {
          const N = await Ke("getPlayerByPhone", {
            phoneNumber: T
          });
          return N.ok && N.data ? {
            ok: true,
            name: N.data.name
          } : {
            ok: false,
            error: N.error ?? "Jogador n\xE3o encontrado"
          };
        } catch {
          return {
            ok: false,
            error: "Falha ao consultar telefone"
          };
        }
      },
      setWaypoint: async (T) => {
        if (T.x == null || T.y == null)
          return false;
        try {
          return (await Ke("setWaypoint", {
            x: T.x,
            y: T.y
          })).ok ? (p(`GPS marcado para ${T.name}!`, "success"), true) : (p("Falha ao definir GPS", "error"), false);
        } catch {
          return p("Falha ao definir GPS", "error"), false;
        }
      },
      showToast: p,
      dismissToast: h
    };
  }
  const { useEffect: lT, useState: cT } = await M("react"), uT = Q.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
`, xc = Q.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.4rem;
  flex-shrink: 0;
`, Sc = Q.span`
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--bk-muted);
`, Rc = Q.button`
  background: none;
  border: none;
  cursor: pointer;
  color: var(--bk-muted);
  display: flex;
  align-items: center;
  padding: 3px;
  border-radius: 6px;
  transition: all 0.2s;

  & svg {
    transition: transform 0.4s;
    ${({ spinning: e }) => e && "transform: rotate(180deg);"}
  }

  &:hover {
    color: var(--bk-alt);
    background: var(--bk-p-a08);
  }
`, dT = Q.div`
  display: flex;
  gap: 0.35rem;
  margin-bottom: 0.5rem;
  flex-shrink: 0;
`, Ua = Q.button`
  flex: 1;
  padding: 0.35rem 0.2rem;
  border-radius: 8px;
  border: 1px solid ${({ active: e }) => e ? "var(--bk-primary)" : "var(--bk-border)"};
  background: ${({ active: e }) => e ? "var(--bk-p-a14)" : "var(--bk-surface)"};
  color: ${({ active: e }) => e ? "var(--bk-primary)" : "var(--bk-muted)"};
  font-size: 0.63rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  &:hover {
    background: var(--bk-p-a08);
    color: var(--bk-text);
  }
`, _c = Q.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;
`, Cc = Q.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  gap: 0.625rem;
`, $c = Q.div`
  width: 36px;
  height: 36px;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  background: var(--bk-p-a10);
`, wc = Q.p`
  color: var(--bk-muted);
  font-size: 0.78rem;
  margin: 0;
  text-align: center;
`, pT = Q.div`
  display: flex;
  gap: 0.5rem;
  padding-top: 0.5rem;
  margin-top: 0.375rem;
  border-top: 1px solid var(--bk-border);
  flex-shrink: 0;
`, kc = Q.div`
  flex: 1;
  background: var(--bk-surface);
  border: 1px solid var(--bk-border);
  border-radius: 10px;
  padding: 0.45rem 0.625rem;
`, Tc = Q.div`
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--bk-muted);
  margin-bottom: 0.1rem;
`, Ec = Q.div`
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ credit: e }) => e ? "var(--bk-credit)" : "var(--bk-debit)"};
`, fT = Q.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0.35rem;
  margin-bottom: 0.35rem;
  background: var(--bk-surface);
  border: 1px solid var(--bk-border);
  border-radius: 10px;
  gap: 0.5rem;

  &:last-of-type {
    margin-bottom: 0;
  }
`, hT = Q.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
  flex: 1;
`, mT = Q.div`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: ${({ isBank: e }) => e ? "rgba(16, 185, 129, 0.15)" : "rgba(6, 182, 212, 0.15)"};
  border: 1px solid ${({ isBank: e }) => e ? "rgba(16, 185, 129, 0.3)" : "rgba(6, 182, 212, 0.3)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ isBank: e }) => e ? "var(--bk-primary)" : "var(--bk-alt)"};
`, gT = Q.div`
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--bk-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`, vT = Q.div`
  font-size: 0.63rem;
  color: var(--bk-muted);
  margin-top: 0.05rem;
`, bT = Q.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
`, yT = Q.span`
  font-size: 0.52rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 1px 4px;
  border-radius: 4px;
  color: ${({ isBank: e }) => e ? "var(--bk-primary)" : "var(--bk-alt)"};
  background: ${({ isBank: e }) => e ? "var(--bk-p-a14)" : "rgba(6, 182, 212, 0.12)"};
  border: 1px solid ${({ isBank: e }) => e ? "var(--bk-p-a22)" : "rgba(6, 182, 212, 0.22)"};
  margin-right: 0.25rem;
  flex-shrink: 0;
`, xT = Q.div`
  font-size: 0.68rem;
  font-weight: 700;
  color: ${({ near: e }) => e ? "var(--bk-credit)" : "var(--bk-muted)"};
  background: ${({ near: e }) => e ? "var(--bk-crd-a10)" : "var(--bk-p-a08)"};
  border: 1px solid ${({ near: e }) => e ? "var(--bk-crd-a22)" : "var(--bk-border)"};
  padding: 2px 6px;
  border-radius: 6px;
  flex-shrink: 0;
`, ST = Q.button`
  background: var(--bk-grad);
  border: none;
  color: #0B0F17;
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 4px 7px;
  border-radius: 6px;
  font-size: 0.62rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.15s ease;
  flex-shrink: 0;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4);
  }
`, RT = () => c.jsxs("div", {
    style: {
      padding: "0.55rem 0",
      borderBottom: "1px solid var(--bk-border)"
    },
    children: [
      c.jsx(Zt, {
        variant: "rounded",
        width: 66,
        height: 15,
        sx: {
          mb: 0.5
        }
      }),
      c.jsx(Zt, {
        variant: "text",
        width: 140,
        height: 14
      }),
      c.jsx(Zt, {
        variant: "text",
        width: 80,
        height: 12
      })
    ]
  }), Wa = ({ onRefresh: e, limit: t, showAtm: n }) => {
    const o = qe(dp), r = qe(pp), a = qe(fp), i = qe(hp), s = qe(Kn), { fetchAtmLocations: l, setWaypoint: u } = Io(), [d, p] = cT("all"), h = n ?? s === "atm";
    lT(() => {
      h && a.length === 0 && l();
    }, [
      h
    ]);
    const v = t ? o.slice(0, t) : o, m = a.filter((y) => d === "all" ? true : y.type === d), g = o.filter((y) => y.type === "deposit" || y.type === "transfer_in").reduce((y, S) => y + S.amount, 0), _ = o.filter((y) => y.type === "withdrawal" || y.type === "transfer_out").reduce((y, S) => y + S.amount, 0);
    return c.jsx(uT, {
      children: h ? c.jsxs(c.Fragment, {
        children: [
          c.jsxs(xc, {
            children: [
              c.jsx(Sc, {
                children: "Rede Banc\xE1ria & ATMs"
              }),
              c.jsx(Rc, {
                onClick: i ? void 0 : l,
                title: "Atualizar dist\xE2ncia",
                children: c.jsx(Sr, {
                  style: {
                    fontSize: "1rem"
                  }
                })
              })
            ]
          }),
          c.jsxs(dT, {
            children: [
              c.jsxs(Ua, {
                active: d === "all",
                onClick: () => p("all"),
                children: [
                  "Todos (",
                  a.length,
                  ")"
                ]
              }),
              c.jsxs(Ua, {
                active: d === "atm",
                onClick: () => p("atm"),
                children: [
                  "\u{1F3E7} Caixas ATMs (",
                  a.filter((y) => y.type === "atm").length,
                  ")"
                ]
              }),
              c.jsxs(Ua, {
                active: d === "bank",
                onClick: () => p("bank"),
                children: [
                  "\u{1F3E6} Ag\xEAncias (",
                  a.filter((y) => y.type === "bank").length,
                  ")"
                ]
              })
            ]
          }),
          c.jsx(_c, {
            children: i ? Array.from({
              length: 5
            }).map((y, S) => c.jsxs("div", {
              style: {
                padding: "0.625rem 0",
                borderBottom: "1px solid var(--bk-border)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              },
              children: [
                c.jsx(Zt, {
                  variant: "rounded",
                  width: 30,
                  height: 30,
                  sx: {
                    borderRadius: "8px",
                    flexShrink: 0
                  }
                }),
                c.jsxs("div", {
                  style: {
                    flex: 1
                  },
                  children: [
                    c.jsx(Zt, {
                      variant: "text",
                      width: 120,
                      height: 16
                    }),
                    c.jsx(Zt, {
                      variant: "text",
                      width: 80,
                      height: 13
                    })
                  ]
                }),
                c.jsx(Zt, {
                  variant: "rounded",
                  width: 55,
                  height: 22,
                  sx: {
                    borderRadius: "6px"
                  }
                })
              ]
            }, S)) : m.length === 0 ? c.jsxs(Cc, {
              children: [
                c.jsx($c, {}),
                c.jsx(wc, {
                  children: "Nenhum local encontrado nesta categoria"
                })
              ]
            }) : m.map((y) => {
              const S = y.type === "bank";
              return c.jsxs(fT, {
                children: [
                  c.jsxs(hT, {
                    children: [
                      c.jsx(mT, {
                        isBank: S,
                        children: S ? c.jsx(Cp, {
                          style: {
                            fontSize: "1rem"
                          }
                        }) : c.jsx($p, {
                          style: {
                            fontSize: "1rem"
                          }
                        })
                      }),
                      c.jsxs("div", {
                        style: {
                          minWidth: 0,
                          flex: 1
                        },
                        children: [
                          c.jsxs("div", {
                            style: {
                              display: "flex",
                              alignItems: "center"
                            },
                            children: [
                              c.jsx(yT, {
                                isBank: S,
                                children: S ? "Ag\xEAncia" : "ATM"
                              }),
                              c.jsx(gT, {
                                children: y.name
                              })
                            ]
                          }),
                          c.jsx(vT, {
                            children: y.area
                          })
                        ]
                      })
                    ]
                  }),
                  c.jsxs(bT, {
                    children: [
                      c.jsxs(xT, {
                        near: y.distance <= 150,
                        children: [
                          y.distance,
                          "m"
                        ]
                      }),
                      c.jsxs(ST, {
                        onClick: () => u(y),
                        title: "Marcar localiza\xE7\xE3o no GPS",
                        children: [
                          c.jsx(wp, {
                            style: {
                              fontSize: "0.75rem"
                            }
                          }),
                          "GPS"
                        ]
                      })
                    ]
                  })
                ]
              }, y.id);
            })
          })
        ]
      }) : c.jsxs(c.Fragment, {
        children: [
          c.jsxs(xc, {
            children: [
              c.jsx(Sc, {
                children: t ? "\xDAltimas Transa\xE7\xF5es" : "Extrato de Transa\xE7\xF5es"
              }),
              c.jsx(Rc, {
                spinning: r,
                onClick: r ? void 0 : e,
                title: "Atualizar",
                children: c.jsx(Sr, {
                  style: {
                    fontSize: "1rem"
                  }
                })
              })
            ]
          }),
          c.jsx(_c, {
            children: r ? Array.from({
              length: 4
            }).map((y, S) => c.jsx(RT, {}, S)) : v.length === 0 ? c.jsxs(Cc, {
              children: [
                c.jsx($c, {}),
                c.jsx(wc, {
                  children: "Nenhuma transa\xE7\xE3o registrada"
                })
              ]
            }) : v.map((y) => c.jsx(rT, {
              tx: y
            }, y.id))
          }),
          !r && o.length > 0 && !t && c.jsxs(pT, {
            children: [
              c.jsxs(kc, {
                children: [
                  c.jsx(Tc, {
                    children: "Entradas"
                  }),
                  c.jsxs(Ec, {
                    credit: true,
                    children: [
                      "+",
                      Qe(g)
                    ]
                  })
                ]
              }),
              c.jsxs(kc, {
                children: [
                  c.jsx(Tc, {
                    children: "Sa\xEDdas"
                  }),
                  c.jsxs(Ec, {
                    children: [
                      "\u2212",
                      Qe(_)
                    ]
                  })
                ]
              })
            ]
          })
        ]
      })
    });
  };
  var Ss = {}, _T = De;
  Object.defineProperty(Ss, "__esModule", {
    value: true
  });
  var kp = Ss.default = void 0, CT = _T(He()), $T = c;
  kp = Ss.default = (0, CT.default)((0, $T.jsx)("path", {
    d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4"
  }), "Person");
  var Rs = {}, wT = De;
  Object.defineProperty(Rs, "__esModule", {
    value: true
  });
  var gi = Rs.default = void 0, kT = wT(He()), TT = c;
  gi = Rs.default = (0, kT.default)((0, TT.jsx)("path", {
    d: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zm1 10h-4v1h3c.55 0 1 .45 1 1v3c0 .55-.45 1-1 1h-1v1h-2v-1H9v-2h4v-1h-3c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1h1V9h2v1h2zm-2-4V3.5L17.5 8z"
  }), "RequestQuote");
  const { useEffect: ET, useState: kn } = await M("react"), Ac = {
    flex: 1,
    minWidth: 0,
    background: "linear-gradient(135deg, #059669, #10B981) !important",
    backgroundColor: "#10B981 !important",
    color: "#0B0F17 !important",
    fontWeight: 800,
    borderRadius: 2.5,
    textTransform: "uppercase",
    boxShadow: "0 2px 10px rgba(16, 185, 129, 0.35) !important",
    py: 1.1,
    "&:hover": {
      background: "linear-gradient(135deg, #10B981, #34D399) !important",
      backgroundColor: "#34D399 !important",
      color: "#0B0F17 !important",
      boxShadow: "0 4px 14px rgba(16, 185, 129, 0.5) !important"
    },
    "&.Mui-disabled": {
      background: "rgba(255, 255, 255, 0.08) !important",
      backgroundColor: "rgba(255, 255, 255, 0.08) !important",
      color: "rgba(255, 255, 255, 0.3) !important",
      border: "1px solid rgba(255, 255, 255, 0.1) !important"
    }
  }, Pc = {
    flex: 1,
    minWidth: 0,
    background: "linear-gradient(135deg, #0891B2, #06B6D4) !important",
    backgroundColor: "#06B6D4 !important",
    color: "#0B0F17 !important",
    fontWeight: 800,
    borderRadius: 2.5,
    textTransform: "uppercase",
    boxShadow: "0 2px 10px rgba(6, 182, 212, 0.35) !important",
    py: 1.1,
    "&:hover": {
      background: "linear-gradient(135deg, #06B6D4, #22D3EE) !important",
      backgroundColor: "#22D3EE !important",
      color: "#0B0F17 !important",
      boxShadow: "0 4px 14px rgba(6, 182, 212, 0.5) !important"
    },
    "&.Mui-disabled": {
      background: "rgba(255, 255, 255, 0.08) !important",
      backgroundColor: "rgba(255, 255, 255, 0.08) !important",
      color: "rgba(255, 255, 255, 0.3) !important",
      border: "1px solid rgba(255, 255, 255, 0.1) !important"
    }
  }, AT = {
    flex: 1,
    minWidth: 0,
    backgroundColor: "rgba(21, 29, 42, 0.8) !important",
    border: "1px solid #222F43 !important",
    color: "#94A3B8 !important",
    borderRadius: 2.5,
    fontWeight: 700,
    textTransform: "uppercase",
    py: 1.1,
    "&:hover": {
      backgroundColor: "rgba(6, 182, 212, 0.12) !important",
      border: "1px solid #06B6D4 !important",
      color: "#F8FAFC !important"
    }
  }, PT = () => {
    const e = rt(Kn), t = qe(bn), n = qe(mp), o = qe(gp), { fetchNearbyPlayers: r, transfer: a, chargePlayer: i, fetchTransactions: s } = Io(), [l, u] = kn("select"), [d, p] = kn(null), [h, v] = kn(""), [m, g] = kn(""), [_, y] = kn(false), [S, b] = kn("");
    ET(() => {
      r();
    }, []);
    const x = (t == null ? void 0 : t.bank) ?? 0, k = parseInt(m, 10), w = !isNaN(k) && k > 0, E = l === "pay" && m !== "" && !isNaN(k) && k > x, T = async () => {
      if (!w)
        return;
      const A = d ? d.phoneNumber : h.trim();
      if (!A) {
        b("N\xFAmero de telefone ou chave PIX \xE9 obrigat\xF3rio");
        return;
      }
      if (y(true), b(""), l === "pay") {
        if (k > x) {
          b("Saldo insuficiente para esta transfer\xEAncia."), y(false);
          return;
        }
        const z = await a({
          phoneNumber: A,
          amount: k
        });
        z && await s(), y(false), z && e("home");
      } else if (l === "charge") {
        const z = await i({
          phoneNumber: A,
          amount: k,
          serverId: d == null ? void 0 : d.serverId
        });
        y(false), z && e("home");
      }
    }, N = !!(d || h.trim());
    return c.jsx(Se, {
      sx: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflowY: "auto"
      },
      children: l === "select" ? c.jsxs(Se, {
        sx: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          minHeight: "100%"
        },
        children: [
          c.jsxs(Se, {
            sx: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: "var(--bk-surface)",
              p: 1.25,
              borderRadius: 3,
              border: "1px solid var(--bk-border)",
              flexShrink: 0
            },
            children: [
              c.jsxs(Se, {
                sx: {
                  display: "flex",
                  alignItems: "center",
                  gap: 1
                },
                children: [
                  c.jsx(ms, {
                    sx: {
                      color: "var(--bk-alt)",
                      fontSize: 24
                    }
                  }),
                  c.jsxs(Se, {
                    children: [
                      c.jsx(Me, {
                        variant: "body2",
                        fontWeight: 800,
                        sx: {
                          color: "var(--bk-text)"
                        },
                        children: "Jogadores Pr\xF3ximos"
                      }),
                      c.jsx(Me, {
                        variant: "caption",
                        sx: {
                          color: "var(--bk-muted)"
                        },
                        children: "Selecione algu\xE9m por perto no mapa"
                      })
                    ]
                  })
                ]
              }),
              c.jsx(Tu, {
                size: "small",
                onClick: r,
                disabled: o,
                children: o ? c.jsx(An, {
                  size: 16,
                  color: "inherit"
                }) : c.jsx(Sr, {
                  fontSize: "small",
                  sx: {
                    color: "var(--bk-primary)"
                  }
                })
              })
            ]
          }),
          c.jsx(Se, {
            sx: {
              flex: 1,
              minHeight: 0,
              overflowY: "auto"
            },
            children: o ? c.jsxs(Se, {
              sx: {
                display: "grid",
                placeItems: "center",
                py: 5
              },
              children: [
                c.jsx(An, {
                  size: 28,
                  sx: {
                    color: "var(--bk-primary)"
                  }
                }),
                c.jsx(Me, {
                  variant: "caption",
                  sx: {
                    mt: 1.5,
                    color: "var(--bk-muted)"
                  },
                  children: "Buscando pessoas ao redor\u2026"
                })
              ]
            }) : n.length > 0 ? c.jsx(Se, {
              sx: {
                display: "flex",
                flexDirection: "column",
                gap: 1
              },
              children: n.map((A) => {
                const z = (d == null ? void 0 : d.serverId) === A.serverId;
                return c.jsxs(Se, {
                  onClick: () => {
                    p(A), v("");
                  },
                  sx: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 1.25,
                    borderRadius: 2.5,
                    cursor: "pointer",
                    border: "1px solid",
                    borderColor: z ? "#06B6D4" : "#222F43",
                    bgcolor: z ? "rgba(6, 182, 212, 0.18)" : "#151D2A",
                    transition: "all 0.15s ease",
                    "&:hover": {
                      bgcolor: "rgba(16, 185, 129, 0.12)"
                    }
                  },
                  children: [
                    c.jsxs(Se, {
                      sx: {
                        display: "flex",
                        alignItems: "center",
                        gap: 1.25,
                        minWidth: 0,
                        flex: 1
                      },
                      children: [
                        c.jsx(Se, {
                          sx: {
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            bgcolor: z ? "rgba(6, 182, 212, 0.3)" : "rgba(16, 185, 129, 0.15)",
                            color: z ? "#06B6D4" : "#10B981",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0
                          },
                          children: c.jsx(kp, {
                            fontSize: "small"
                          })
                        }),
                        c.jsxs(Se, {
                          sx: {
                            minWidth: 0,
                            flex: 1
                          },
                          children: [
                            c.jsx(Me, {
                              variant: "body2",
                              fontWeight: 700,
                              noWrap: true,
                              sx: {
                                color: "#F8FAFC"
                              },
                              children: A.name
                            }),
                            c.jsx(Me, {
                              variant: "caption",
                              noWrap: true,
                              sx: {
                                color: "#94A3B8",
                                display: "block"
                              },
                              children: A.phoneNumber ? `Tel: ${A.phoneNumber}` : `ID: ${A.citizenId}`
                            })
                          ]
                        })
                      ]
                    }),
                    c.jsx(pb, {
                      size: "small",
                      label: `${A.distance}m`,
                      sx: {
                        fontSize: 11,
                        height: 22,
                        bgcolor: "rgba(6, 182, 212, 0.2)",
                        color: "#22D3EE",
                        fontWeight: 800,
                        flexShrink: 0,
                        ml: 1
                      }
                    })
                  ]
                }, A.serverId);
              })
            }) : c.jsxs(Se, {
              sx: {
                p: 2.5,
                textAlign: "center",
                bgcolor: "#151D2A",
                borderRadius: 3,
                border: "1px dashed #222F43"
              },
              children: [
                c.jsx(Me, {
                  variant: "body2",
                  sx: {
                    color: "#94A3B8"
                  },
                  children: "Nenhum jogador encontrado nas proximidades."
                }),
                c.jsx(Me, {
                  variant: "caption",
                  sx: {
                    color: "#94A3B8",
                    display: "block",
                    mt: 0.5
                  },
                  children: "Use a busca por telefone / chave abaixo."
                })
              ]
            })
          }),
          c.jsxs(Se, {
            sx: {
              bgcolor: "#151D2A",
              p: 1.5,
              borderRadius: 3,
              border: "1px solid #222F43",
              flexShrink: 0
            },
            children: [
              c.jsx(Me, {
                variant: "caption",
                sx: {
                  color: "#94A3B8",
                  fontWeight: 700,
                  display: "block",
                  mb: 0.75
                },
                children: "OU DIGITE O TELEFONE / CHAVE PIX"
              }),
              c.jsx(gr, {
                size: "small",
                fullWidth: true,
                placeholder: "Ex: 555-0199",
                value: h,
                onChange: (A) => {
                  v(A.target.value), A.target.value && p(null);
                },
                InputProps: {
                  startAdornment: c.jsx(ai, {
                    position: "start",
                    sx: {
                      fontSize: 13
                    },
                    children: "\u{1F4F1}"
                  })
                }
              })
            ]
          }),
          c.jsxs(Se, {
            sx: {
              display: "flex",
              flexDirection: "row",
              gap: 1,
              mt: "auto",
              pt: 1,
              flexShrink: 0,
              width: "100%"
            },
            children: [
              c.jsx(yt, {
                variant: "contained",
                size: "large",
                startIcon: c.jsx(bo, {}),
                disabled: !N,
                onClick: () => {
                  u("pay"), b("");
                },
                sx: Ac,
                children: "PIX Pagar"
              }),
              c.jsx(yt, {
                variant: "contained",
                size: "large",
                startIcon: c.jsx(gi, {}),
                disabled: !N,
                onClick: () => {
                  u("charge"), b("");
                },
                sx: Pc,
                children: "Cobrar"
              })
            ]
          })
        ]
      }) : c.jsxs(Se, {
        sx: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          pt: 1,
          minHeight: "100%"
        },
        children: [
          c.jsxs(Se, {
            sx: {
              p: 2,
              borderRadius: 3,
              bgcolor: "#151D2A",
              border: "1px solid #222F43",
              flexShrink: 0
            },
            children: [
              c.jsx(Me, {
                variant: "caption",
                sx: {
                  color: "#94A3B8",
                  fontWeight: 700,
                  display: "block"
                },
                children: l === "pay" ? "PAGANDO PARA" : "SOLICITANDO COBRAN\xC7A DE"
              }),
              c.jsx(Me, {
                variant: "h6",
                fontWeight: 800,
                sx: {
                  color: l === "pay" ? "#10B981" : "#06B6D4",
                  mt: 0.25
                },
                children: d ? d.name : h
              }),
              (d == null ? void 0 : d.phoneNumber) && c.jsxs(Me, {
                variant: "caption",
                sx: {
                  color: "#94A3B8"
                },
                children: [
                  "Telefone: ",
                  d.phoneNumber
                ]
              })
            ]
          }),
          c.jsx(gr, {
            autoFocus: true,
            label: "Valor a enviar / cobrar",
            fullWidth: true,
            value: m,
            onChange: (A) => {
              g(A.target.value.replace(/\D/g, "")), b("");
            },
            margin: "dense",
            inputMode: "numeric",
            error: E,
            helperText: E ? `Saldo m\xE1ximo banc\xE1rio: ${Qe(x)}` : l === "pay" ? `Saldo banc\xE1rio dispon\xEDvel: ${Qe(x)}` : "O jogador receber\xE1 a cobran\xE7a em formato QR Code na tela para pagar.",
            InputProps: {
              startAdornment: c.jsx(ai, {
                position: "start",
                children: "$"
              })
            }
          }),
          S && c.jsx(rr, {
            severity: "error",
            sx: {
              mt: 1,
              borderRadius: 2
            },
            children: S
          }),
          c.jsxs(Se, {
            sx: {
              display: "flex",
              flexDirection: "row",
              gap: 1,
              mt: "auto",
              pt: 1,
              flexShrink: 0,
              width: "100%"
            },
            children: [
              c.jsx(yt, {
                variant: "outlined",
                size: "large",
                onClick: () => u("select"),
                disabled: _,
                sx: AT,
                children: "Voltar"
              }),
              c.jsx(yt, {
                variant: "contained",
                size: "large",
                onClick: T,
                disabled: !w || _,
                startIcon: _ ? c.jsx(An, {
                  size: 18,
                  color: "inherit"
                }) : l === "pay" ? c.jsx(bo, {}) : c.jsx(gi, {}),
                sx: l === "pay" ? Ac : Pc,
                children: _ ? "Processando\u2026" : l === "pay" ? "Confirmar PIX" : "Enviar Cobran\xE7a"
              })
            ]
          })
        ]
      })
    });
  }, { useState: ln } = await M("react"), IT = [
    "Destinat\xE1rio",
    "Valor",
    "Confirmar"
  ], MT = {
    phone: 0,
    amount: 1,
    confirm: 2
  }, Ha = {
    flex: 1,
    minWidth: 0,
    background: "linear-gradient(135deg, #059669, #10B981) !important",
    backgroundColor: "#10B981 !important",
    color: "#0B0F17 !important",
    fontWeight: 800,
    borderRadius: 2.5,
    textTransform: "uppercase",
    boxShadow: "0 2px 10px rgba(16, 185, 129, 0.3) !important",
    "&:hover": {
      background: "linear-gradient(135deg, #10B981, #34D399) !important",
      backgroundColor: "#34D399 !important",
      color: "#0B0F17 !important",
      boxShadow: "0 4px 14px rgba(16, 185, 129, 0.45) !important"
    },
    "&.Mui-disabled": {
      background: "rgba(255, 255, 255, 0.08) !important",
      backgroundColor: "rgba(255, 255, 255, 0.08) !important",
      color: "rgba(255, 255, 255, 0.3) !important",
      border: "1px solid rgba(255, 255, 255, 0.1) !important"
    }
  }, Ka = {
    flex: 1,
    minWidth: 0,
    backgroundColor: "rgba(21, 29, 42, 0.8) !important",
    border: "1px solid #222F43 !important",
    color: "#94A3B8 !important",
    borderRadius: 2.5,
    fontWeight: 700,
    textTransform: "uppercase",
    "&:hover": {
      backgroundColor: "rgba(6, 182, 212, 0.12) !important",
      border: "1px solid #06B6D4 !important",
      color: "#F8FAFC !important"
    }
  }, LT = () => {
    const e = rt(Kn), t = qe(bn), { transfer: n, lookupPhone: o, fetchTransactions: r } = Io(), [a, i] = ln("phone"), [s, l] = ln(""), [u, d] = ln(""), [p, h] = ln(""), [v, m] = ln(false), [g, _] = ln(false), [y, S] = ln(""), b = parseInt(u, 10), x = (t == null ? void 0 : t.bank) ?? 0, k = !isNaN(b) && b > 0 && b <= x, w = u !== "" && !isNaN(b) && b > x, E = () => {
      s.trim() && (S(""), i("amount"));
    }, T = async () => {
      if (!k)
        return;
      m(true), S("");
      const A = await o(s.trim());
      m(false), A.ok && A.name ? (h(A.name), i("confirm")) : S(A.error ?? "Jogador n\xE3o encontrado ou offline.");
    }, N = async () => {
      _(true);
      const A = await n({
        phoneNumber: s.trim(),
        amount: b
      });
      A && await r(), _(false), A && e("home");
    };
    return c.jsxs(Se, {
      sx: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflowY: "auto",
        pt: 1
      },
      children: [
        c.jsx(qx, {
          activeStep: MT[a],
          sx: {
            mb: 2,
            flexShrink: 0
          },
          alternativeLabel: true,
          children: IT.map((A) => c.jsx(hx, {
            children: c.jsx(Mx, {
              children: A
            })
          }, A))
        }),
        c.jsxs(Se, {
          sx: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            minHeight: 0
          },
          children: [
            a === "phone" && c.jsxs(Se, {
              sx: {
                bgcolor: "var(--bk-surface)",
                p: 2,
                borderRadius: 3,
                border: "1px solid var(--bk-border)",
                flexShrink: 0
              },
              children: [
                c.jsx(Me, {
                  variant: "body2",
                  fontWeight: 700,
                  sx: {
                    color: "var(--bk-text)",
                    mb: 1.5
                  },
                  children: "Informe o n\xFAmero de telefone de quem ir\xE1 receber a transfer\xEAncia:"
                }),
                c.jsx(gr, {
                  autoFocus: true,
                  label: "Telefone do Destinat\xE1rio",
                  fullWidth: true,
                  value: s,
                  onChange: (A) => {
                    l(A.target.value), S("");
                  },
                  onKeyDown: (A) => {
                    A.key === "Enter" && s.trim() && (A.preventDefault(), E());
                  },
                  inputMode: "tel",
                  placeholder: "Ex: 555-0123"
                }),
                y && c.jsx(rr, {
                  severity: "error",
                  sx: {
                    mt: 1.5,
                    borderRadius: 2
                  },
                  children: y
                })
              ]
            }),
            a === "amount" && c.jsxs(Se, {
              sx: {
                bgcolor: "var(--bk-surface)",
                p: 2,
                borderRadius: 3,
                border: "1px solid var(--bk-border)",
                flexShrink: 0
              },
              children: [
                c.jsx(Me, {
                  variant: "body2",
                  fontWeight: 700,
                  sx: {
                    color: "var(--bk-text)",
                    mb: 1.5
                  },
                  children: "Digite a quantia a ser transferida:"
                }),
                c.jsx(gr, {
                  autoFocus: true,
                  label: "Valor",
                  fullWidth: true,
                  value: u,
                  onChange: (A) => {
                    d(A.target.value.replace(/\D/g, "")), S("");
                  },
                  onKeyDown: (A) => {
                    A.key === "Enter" && k && !v && (A.preventDefault(), T());
                  },
                  inputMode: "numeric",
                  error: w,
                  helperText: w ? `Valor m\xE1ximo dispon\xEDvel: ${Qe(x)}` : `Saldo banc\xE1rio dispon\xEDvel: ${Qe(x)}`,
                  InputProps: {
                    startAdornment: c.jsx(ai, {
                      position: "start",
                      children: "$"
                    })
                  }
                }),
                y && c.jsx(rr, {
                  severity: "error",
                  sx: {
                    mt: 1.5,
                    borderRadius: 2
                  },
                  children: y
                })
              ]
            }),
            a === "confirm" && c.jsxs(Se, {
              sx: {
                bgcolor: "var(--bk-surface)",
                p: 2,
                borderRadius: 3,
                border: "1px solid var(--bk-border)",
                flexShrink: 0
              },
              children: [
                c.jsxs(Me, {
                  variant: "body1",
                  sx: {
                    color: "var(--bk-text)",
                    mb: 1
                  },
                  children: [
                    "Confirmar transfer\xEAncia de",
                    " ",
                    c.jsx(Se, {
                      component: "span",
                      fontWeight: 800,
                      sx: {
                        color: "var(--bk-primary)"
                      },
                      children: Qe(b)
                    }),
                    " ",
                    "para",
                    " ",
                    c.jsx(Se, {
                      component: "span",
                      fontWeight: 800,
                      sx: {
                        color: "var(--bk-text)"
                      },
                      children: p
                    }),
                    "?"
                  ]
                }),
                c.jsxs(Me, {
                  variant: "caption",
                  sx: {
                    color: "var(--bk-muted)",
                    display: "block",
                    mt: 1
                  },
                  children: [
                    "Telefone: ",
                    s.trim()
                  ]
                }),
                c.jsx(Me, {
                  variant: "caption",
                  sx: {
                    color: "var(--bk-muted)",
                    display: "block",
                    mt: 0.5
                  },
                  children: "O valor ser\xE1 debitado imediatamente do seu saldo banc\xE1rio."
                }),
                y && c.jsx(rr, {
                  severity: "error",
                  sx: {
                    mt: 1.5,
                    borderRadius: 2
                  },
                  children: y
                })
              ]
            }),
            c.jsxs(Se, {
              sx: {
                display: "flex",
                flexDirection: "row",
                gap: 1,
                mt: "auto",
                pt: 1.5,
                flexShrink: 0,
                width: "100%"
              },
              children: [
                a === "phone" && c.jsxs(c.Fragment, {
                  children: [
                    c.jsx(yt, {
                      variant: "outlined",
                      size: "large",
                      onClick: () => e("home"),
                      sx: Ka,
                      children: "Cancelar"
                    }),
                    c.jsx(yt, {
                      variant: "contained",
                      size: "large",
                      onClick: E,
                      disabled: !s.trim(),
                      sx: Ha,
                      children: "Pr\xF3ximo"
                    })
                  ]
                }),
                a === "amount" && c.jsxs(c.Fragment, {
                  children: [
                    c.jsx(yt, {
                      variant: "outlined",
                      size: "large",
                      onClick: () => i("phone"),
                      disabled: v,
                      sx: Ka,
                      children: "Voltar"
                    }),
                    c.jsx(yt, {
                      variant: "contained",
                      size: "large",
                      onClick: T,
                      disabled: !k || v,
                      startIcon: v ? c.jsx(An, {
                        size: 18,
                        color: "inherit"
                      }) : void 0,
                      sx: Ha,
                      children: v ? "Verificando\u2026" : "Pr\xF3ximo"
                    })
                  ]
                }),
                a === "confirm" && c.jsxs(c.Fragment, {
                  children: [
                    c.jsx(yt, {
                      variant: "outlined",
                      size: "large",
                      onClick: () => i("amount"),
                      disabled: g,
                      sx: Ka,
                      children: "Voltar"
                    }),
                    c.jsx(yt, {
                      variant: "contained",
                      size: "large",
                      onClick: N,
                      disabled: g,
                      startIcon: g ? c.jsx(An, {
                        size: 18,
                        color: "inherit"
                      }) : c.jsx(bo, {}),
                      sx: Ha,
                      children: g ? "Transferindo\u2026" : "Confirmar"
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
  };
  var _s = {}, NT = De;
  Object.defineProperty(_s, "__esModule", {
    value: true
  });
  var Tp = _s.default = void 0, jT = NT(He()), OT = c;
  Tp = _s.default = (0, jT.default)((0, OT.jsx)("path", {
    d: "M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7M2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2m4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3z"
  }), "VisibilityOff");
  var Cs = {}, BT = De;
  Object.defineProperty(Cs, "__esModule", {
    value: true
  });
  var Ep = Cs.default = void 0, zT = BT(He()), FT = c;
  Ep = Cs.default = (0, zT.default)((0, FT.jsx)("path", {
    d: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5M12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5m0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3"
  }), "Visibility");
  const DT = Q.div`
  background: var(--bk-surface);
  border: 1px solid var(--bk-border);
  border-radius: 14px;
  padding: 1rem;
  margin-bottom: 1rem;
`, VT = Q.div`
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--bk-muted);
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.35rem;
`, UT = Q.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bk-bg);
  border: 1px solid var(--bk-border);
  border-radius: 10px;
  padding: 0.75rem 0.875rem;
  cursor: pointer;
  transition: border-color 0.18s;
  &:hover { border-color: var(--bk-primary); }
`, WT = Q.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--bk-text);
`, HT = Q.div`
  width: 36px;
  height: 20px;
  border-radius: 10px;
  background: ${({ on: e }) => e ? "var(--bk-grad)" : "var(--bk-border)"};
  position: relative;
  transition: background 0.2s;
  flex-shrink: 0;

  &::after {
    content: '';
    position: absolute;
    top: 3px;
    left: ${({ on: e }) => e ? "19px" : "3px"};
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #fff;
    transition: left 0.2s;
  }
`, KT = () => {
    const [e, t] = ga(cp);
    return c.jsxs(Se, {
      sx: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        pt: 1
      },
      children: [
        c.jsxs(DT, {
          children: [
            c.jsxs(VT, {
              children: [
                e ? c.jsx(Tp, {
                  sx: {
                    fontSize: "0.8rem"
                  }
                }) : c.jsx(Ep, {
                  sx: {
                    fontSize: "0.8rem"
                  }
                }),
                "Privacidade & Seguran\xE7a"
              ]
            }),
            c.jsxs(UT, {
              onClick: () => t((n) => !n),
              children: [
                c.jsx(WT, {
                  children: "Ocultar Saldo Banc\xE1rio"
                }),
                c.jsx(HT, {
                  on: e
                })
              ]
            })
          ]
        }),
        c.jsx(Me, {
          variant: "caption",
          sx: {
            color: "var(--bk-muted)",
            textAlign: "center",
            mt: "auto",
            pb: 2
          },
          children: "Forge Banking v1.0 \xB7 Desenvolvido para FiveM"
        })
      ]
    });
  };
  var $s = {}, qT = De;
  Object.defineProperty($s, "__esModule", {
    value: true
  });
  var ws = $s.default = void 0, GT = qT(He()), XT = c;
  ws = $s.default = (0, GT.default)((0, XT.jsx)("path", {
    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8z"
  }), "CheckCircle");
  var ks = {}, YT = De;
  Object.defineProperty(ks, "__esModule", {
    value: true
  });
  var Ap = ks.default = void 0, ZT = YT(He()), JT = c;
  Ap = ks.default = (0, ZT.default)((0, JT.jsx)("path", {
    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1 15h-2v-2h2zm0-4h-2V7h2z"
  }), "Error");
  var Ts = {}, QT = De;
  Object.defineProperty(Ts, "__esModule", {
    value: true
  });
  var Es = Ts.default = void 0, eE = QT(He()), tE = c;
  Es = Ts.default = (0, eE.default)((0, tE.jsx)("path", {
    d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
  }), "Close");
  const nE = Q.div`
  position: absolute;
  top: calc(3.5rem + 0.5rem);
  left: 0.625rem;
  right: 0.625rem;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  pointer-events: none;
`, oE = Q.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.625rem 0.5rem 0.75rem;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--bk-text);
  pointer-events: all;
  background: var(--bk-surface);
  border: 1px solid ${({ toastType: e }) => e === "success" ? "var(--bk-crd-a30)" : "var(--bk-dbt-a22)"};
  box-shadow: 0 4px 16px rgba(0,0,0,0.4);
`, rE = Q.span`
  color: ${({ toastType: e }) => e === "success" ? "var(--bk-credit)" : "var(--bk-debit)"};
  display: flex;
  align-items: center;
  flex-shrink: 0;
`, aE = Q.span`
  flex: 1;
`, iE = Q.button`
  background: none;
  border: none;
  cursor: pointer;
  color: var(--bk-muted);
  display: flex;
  align-items: center;
  padding: 2px;
  border-radius: 4px;
  transition: all 0.15s;
  flex-shrink: 0;

  &:hover {
    color: var(--bk-text);
  }
`, sE = () => {
    const e = qe(mi), t = rt(mi), n = (o) => t((r) => r.filter((a) => a.id !== o));
    return e.length === 0 ? null : c.jsx(nE, {
      children: e.map((o) => c.jsx(Yg, {
        in: true,
        appear: true,
        timeout: 200,
        children: c.jsxs(oE, {
          toastType: o.type,
          children: [
            c.jsx(rE, {
              toastType: o.type,
              children: o.type === "success" ? c.jsx(ws, {
                style: {
                  fontSize: "1rem"
                }
              }) : c.jsx(Ap, {
                style: {
                  fontSize: "1rem"
                }
              })
            }),
            c.jsx(aE, {
              children: o.message
            }),
            c.jsx(iE, {
              onClick: () => n(o.id),
              children: c.jsx(Es, {
                style: {
                  fontSize: "0.85rem"
                }
              })
            })
          ]
        })
      }, o.id))
    });
  };
  var As = {}, lE = De;
  Object.defineProperty(As, "__esModule", {
    value: true
  });
  var vi = As.default = void 0, cE = lE(He()), uE = c;
  vi = As.default = (0, cE.default)((0, uE.jsx)("path", {
    d: "M15 21h-2v-2h2zm-2-7h-2v5h2zm8-2h-2v4h2zm-2-2h-2v2h2zM7 12H5v2h2zm-2-2H3v2h2zm7-5h2V3h-2zm-7.5-.5v3h3v-3zM9 9H3V3h6zm-4.5 7.5v3h3v-3zM9 21H3v-6h6zm7.5-16.5v3h3v-3zM21 9h-6V3h6zm-2 10v-3h-4v2h2v3h4v-2zm-2-7h-4v2h4zm-4-2H7v2h2v2h2v-2h2zm1-1V7h-2V5h-2v4zM6.75 5.25h-1.5v1.5h1.5zm0 12h-1.5v1.5h1.5zm12-12h-1.5v1.5h1.5z"
  }), "QrCode2");
  const { useState: dE } = await M("react"), pE = () => {
    const [e, t] = ga(ss), n = qe(bn), { payPixInvoice: o, rejectPixInvoice: r } = Io(), [a, i] = dE(false);
    if (!e)
      return null;
    const s = (n == null ? void 0 : n.bank) ?? 0, l = s >= e.amount, u = async () => {
      if (!l || a)
        return;
      i(true);
      const p = await o(e.id);
      i(false), p && t(null);
    }, d = async () => {
      a || (await r(e.id), t(null));
    };
    return c.jsx(Se, {
      sx: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgcolor: "rgba(11, 15, 23, 0.92)",
        backdropFilter: "blur(8px)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 2.5,
        animation: "fadeIn 0.2s ease-in-out",
        "@keyframes fadeIn": {
          from: {
            opacity: 0,
            transform: "scale(0.96)"
          },
          to: {
            opacity: 1,
            transform: "scale(1)"
          }
        }
      },
      children: c.jsxs(Se, {
        sx: {
          width: "100%",
          maxWidth: 320,
          bgcolor: "#151D2A",
          border: "1px solid #222F43",
          borderRadius: 4,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.7), 0 0 20px rgba(16, 185, 129, 0.2)",
          p: 2.5,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center"
        },
        children: [
          c.jsxs(Se, {
            sx: {
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              px: 1.5,
              py: 0.5,
              bgcolor: "rgba(16, 185, 129, 0.15)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              borderRadius: 20,
              mb: 1.75
            },
            children: [
              c.jsx(vi, {
                sx: {
                  color: "#10B981",
                  fontSize: 16
                }
              }),
              c.jsx(Me, {
                variant: "caption",
                sx: {
                  color: "#10B981",
                  fontWeight: 800,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase"
                },
                children: "Cobran\xE7a PIX"
              })
            ]
          }),
          c.jsx(Se, {
            sx: {
              position: "relative",
              width: 130,
              height: 130,
              bgcolor: "#0B0F17",
              border: "2px dashed #10B981",
              borderRadius: 3,
              display: "grid",
              placeItems: "center",
              p: 1.5,
              mb: 2,
              boxShadow: "0 0 15px rgba(16, 185, 129, 0.15) inset"
            },
            children: c.jsx(vi, {
              sx: {
                fontSize: 95,
                color: "#F8FAFC"
              }
            })
          }),
          c.jsx(Me, {
            variant: "caption",
            sx: {
              color: "#94A3B8",
              fontWeight: 700,
              textTransform: "uppercase"
            },
            children: "Valor Solicitado"
          }),
          c.jsx(Me, {
            variant: "h4",
            sx: {
              fontWeight: 900,
              color: "#10B981",
              my: 0.5,
              letterSpacing: "-0.02em"
            },
            children: Qe(e.amount)
          }),
          c.jsxs(Se, {
            sx: {
              width: "100%",
              bgcolor: "#0B0F17",
              p: 1.25,
              borderRadius: 2.5,
              border: "1px solid #222F43",
              my: 1.5
            },
            children: [
              c.jsx(Me, {
                variant: "caption",
                sx: {
                  color: "#94A3B8",
                  display: "block",
                  fontSize: 11
                },
                children: "Cobrado por:"
              }),
              c.jsx(Me, {
                variant: "body2",
                sx: {
                  fontWeight: 800,
                  color: "#F8FAFC"
                },
                children: e.requesterName
              }),
              e.requesterPhone && c.jsxs(Me, {
                variant: "caption",
                sx: {
                  color: "#06B6D4",
                  fontWeight: 700,
                  display: "block",
                  mt: 0.25
                },
                children: [
                  "\u{1F4F1} ",
                  e.requesterPhone
                ]
              })
            ]
          }),
          c.jsx(Me, {
            variant: "caption",
            sx: {
              color: l ? "#94A3B8" : "#F43F5E",
              mb: 2,
              display: "block",
              fontWeight: 600
            },
            children: l ? `Seu saldo banc\xE1rio: ${Qe(s)}` : `Saldo insuficiente! Voc\xEA tem ${Qe(s)}`
          }),
          c.jsxs(Se, {
            sx: {
              display: "flex",
              flexDirection: "row",
              gap: 1,
              width: "100%"
            },
            children: [
              c.jsx(yt, {
                variant: "outlined",
                onClick: d,
                disabled: a,
                startIcon: c.jsx(Es, {}),
                sx: {
                  flex: 1,
                  minWidth: 0,
                  backgroundColor: "rgba(21, 29, 42, 0.9) !important",
                  border: "1px solid #222F43 !important",
                  color: "#94A3B8 !important",
                  borderRadius: 2.5,
                  fontWeight: 800,
                  fontSize: "0.8rem",
                  py: 1.1,
                  textTransform: "uppercase",
                  "&:hover": {
                    backgroundColor: "rgba(244, 63, 94, 0.15) !important",
                    border: "1px solid #F43F5E !important",
                    color: "#F43F5E !important"
                  }
                },
                children: "Recusar"
              }),
              c.jsx(yt, {
                variant: "contained",
                onClick: u,
                disabled: !l || a,
                startIcon: a ? c.jsx(An, {
                  size: 16,
                  color: "inherit"
                }) : c.jsx(ws, {}),
                sx: {
                  flex: 1.2,
                  minWidth: 0,
                  background: "linear-gradient(135deg, #059669, #10B981) !important",
                  backgroundColor: "#10B981 !important",
                  color: "#0B0F17 !important",
                  fontWeight: 800,
                  fontSize: "0.8rem",
                  py: 1.1,
                  borderRadius: 2.5,
                  textTransform: "uppercase",
                  boxShadow: "0 2px 10px rgba(16, 185, 129, 0.35)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #10B981, #34D399) !important",
                    backgroundColor: "#34D399 !important",
                    color: "#0B0F17 !important"
                  },
                  "&.Mui-disabled": {
                    background: "rgba(255, 255, 255, 0.08) !important",
                    backgroundColor: "rgba(255, 255, 255, 0.08) !important",
                    color: "rgba(255, 255, 255, 0.3) !important",
                    border: "1px solid rgba(255, 255, 255, 0.08)"
                  }
                },
                children: a ? "Pagando\u2026" : "Pagar PIX"
              })
            ]
          })
        ]
      })
    });
  }, { useEffect: Ic, useRef: fE } = await M("react"), Zo = (e, t, n) => {
    const o = fE();
    Ic(() => {
      o.current = n;
    }, [
      n
    ]), Ic(() => {
      const r = (a) => {
        const { method: i, app: s, data: l } = a.data;
        o.current && o.current.call && i === t && s === e && o.current(l);
      };
      return window.addEventListener("message", r), () => window.removeEventListener("message", r);
    }, [
      t,
      e
    ]);
  }, hE = {
    bhrp: {
      "--bk-bg": "#0B0F17",
      "--bk-surface": "#151D2A",
      "--bk-border": "#222F43",
      "--bk-primary": "#10B981",
      "--bk-alt": "#06B6D4",
      "--bk-text": "#F8FAFC",
      "--bk-muted": "#94A3B8",
      "--bk-credit": "#10B981",
      "--bk-debit": "#F43F5E",
      "--bk-disabled": "#334155",
      "--bk-dim": "#475569",
      "--bk-grad": "linear-gradient(135deg, #059669, #10B981)",
      "--bk-grad-h": "linear-gradient(135deg, #10B981, #34D399)",
      "--bk-grad-text": "linear-gradient(135deg, #10B981 0%, #06B6D4 100%)",
      "--bk-p-a06": "rgba(16,185,129,0.06)",
      "--bk-p-a08": "rgba(16,185,129,0.08)",
      "--bk-p-a10": "rgba(16,185,129,0.10)",
      "--bk-p-a12": "rgba(16,185,129,0.12)",
      "--bk-p-a14": "rgba(16,185,129,0.14)",
      "--bk-p-a30": "rgba(16,185,129,0.30)",
      "--bk-crd-a10": "rgba(16,185,129,0.10)",
      "--bk-crd-a13": "rgba(16,185,129,0.13)",
      "--bk-crd-a15": "rgba(16,185,129,0.15)",
      "--bk-crd-a22": "rgba(16,185,129,0.22)",
      "--bk-crd-a30": "rgba(16,185,129,0.30)",
      "--bk-dbt-a10": "rgba(244,63,94,0.10)",
      "--bk-dbt-a13": "rgba(244,63,94,0.13)",
      "--bk-dbt-a15": "rgba(244,63,94,0.15)",
      "--bk-dbt-a22": "rgba(244,63,94,0.22)",
      "--bk-dbt-a25": "rgba(244,63,94,0.25)"
    },
    default: {
      "--bk-bg": "#0B0F17",
      "--bk-surface": "#151D2A",
      "--bk-border": "#222F43",
      "--bk-primary": "#10B981",
      "--bk-alt": "#06B6D4",
      "--bk-text": "#F8FAFC",
      "--bk-muted": "#94A3B8",
      "--bk-credit": "#10B981",
      "--bk-debit": "#F43F5E",
      "--bk-disabled": "#334155",
      "--bk-dim": "#475569",
      "--bk-grad": "linear-gradient(135deg, #059669, #10B981)",
      "--bk-grad-h": "linear-gradient(135deg, #10B981, #34D399)",
      "--bk-grad-text": "linear-gradient(135deg, #10B981 0%, #06B6D4 100%)",
      "--bk-p-a06": "rgba(16,185,129,0.06)",
      "--bk-p-a08": "rgba(16,185,129,0.08)",
      "--bk-p-a10": "rgba(16,185,129,0.10)",
      "--bk-p-a12": "rgba(16,185,129,0.12)",
      "--bk-p-a14": "rgba(16,185,129,0.14)",
      "--bk-p-a30": "rgba(16,185,129,0.30)",
      "--bk-crd-a10": "rgba(16,185,129,0.10)",
      "--bk-crd-a13": "rgba(16,185,129,0.13)",
      "--bk-crd-a15": "rgba(16,185,129,0.15)",
      "--bk-crd-a22": "rgba(16,185,129,0.22)",
      "--bk-crd-a30": "rgba(16,185,129,0.30)",
      "--bk-dbt-a10": "rgba(244,63,94,0.10)",
      "--bk-dbt-a13": "rgba(244,63,94,0.13)",
      "--bk-dbt-a15": "rgba(244,63,94,0.15)",
      "--bk-dbt-a22": "rgba(244,63,94,0.22)",
      "--bk-dbt-a25": "rgba(244,63,94,0.25)"
    }
  };
  const { useCallback: Mc, useEffect: Pp, useState: ao } = await M("react"), Ip = Q.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  max-height: 100%;
  position: relative;
  overflow: hidden;
  background-color: var(--bk-bg);
`, mE = Q.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 0.875rem;
  max-height: calc(100% - ${Sp});
  overflow-y: auto;
`, gE = Q.div`
  background: linear-gradient(135deg, rgba(244,63,94,0.95), rgba(225,29,72,0.95));
  color: #F8FAFC;
  padding: 0.45rem 1rem;
  text-align: center;
  font-weight: 700;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--bk-debit);
  flex-shrink: 0;
`, vE = Q.div`
  flex: 1;
  width: 100%;
  min-height: 0;
  max-height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.25rem 1.15rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  color: #f8fafc;
  background: radial-gradient(circle at 50% 18%, #174737 0, #091c17 42%, #050b09 100%);
`, bE = Q.div`
  display: flex;
  justify-content: center;
  gap: 0.55rem;
  min-height: 1rem;
  margin: 0.8rem 0;
`, yE = Q.span`
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.7);
  background: ${({ filled: e }) => e ? "#6ee7b7" : "transparent"};
`, xE = Q.div`
  display: grid;
  grid-template-columns: repeat(3, 3.15rem);
  gap: 0.5rem 0.65rem;
  justify-content: center;
`, Jo = Q.button`
  width: 3.15rem;
  height: 3.15rem;
  border: 0;
  border-radius: 999px;
  color: #f8fafc;
  background: rgba(255,255,255,.11);
  font: inherit;
  font-size: 1.15rem;
  font-weight: 700;
  cursor: pointer;
  &:active { transform: scale(.94); background: rgba(110,231,183,.28); }
  &:disabled { cursor: default; opacity: .35; }
`;
  function SE({ children: e }) {
    const [t, n] = ao(null), [o, r] = ao(""), [a, i] = ao(null), [s, l] = ao(""), [u, d] = ao(false), p = Mc(async () => {
      const y = await Ke("getBankSecurityState", {}).catch(() => null);
      (y == null ? void 0 : y.ok) && y.data ? n(y.data) : l((y == null ? void 0 : y.error) || "N\xE3o foi poss\xEDvel consultar a seguran\xE7a do banco.");
    }, []);
    Pp(() => (p(), () => {
      Ke("lockBankApp", {}).catch(() => {
      });
    }), [
      p
    ]);
    const h = Mc(async (y) => {
      if (u)
        return;
      d(true), l("");
      const S = await Ke("verifyBankPin", {
        pin: y
      }).catch(() => null);
      d(false), (S == null ? void 0 : S.ok) ? n((b) => ({
        ...b || {
          configured: true
        },
        configured: true,
        unlocked: true
      })) : (r(""), l((S == null ? void 0 : S.error) || "Senha banc\xE1ria incorreta."), (S == null ? void 0 : S.setupRequired) && n({
        configured: false,
        unlocked: false
      }));
    }, [
      u
    ]), v = (y) => {
      if (u || o.length >= 8)
        return;
      const S = o + y;
      r(S), l(""), (t == null ? void 0 : t.configured) && t.pinLength && S.length === t.pinLength && h(S);
    }, m = async () => {
      if (o.length < 4 || o.length > 8) {
        l("Use uma senha num\xE9rica de 4 a 8 d\xEDgitos.");
        return;
      }
      if (a === null) {
        i(o), r(""), l("");
        return;
      }
      if (o !== a) {
        i(null), r(""), l("As senhas n\xE3o coincidem. Cadastre novamente.");
        return;
      }
      d(true);
      const y = await Ke("setupBankPin", {
        pin: o
      }).catch(() => null);
      d(false), (y == null ? void 0 : y.ok) ? n({
        configured: true,
        unlocked: true,
        pinLength: o.length
      }) : (i(null), r(""), l((y == null ? void 0 : y.error) || "N\xE3o foi poss\xEDvel cadastrar a senha banc\xE1ria."));
    };
    if (t == null ? void 0 : t.unlocked)
      return c.jsx(c.Fragment, {
        children: e
      });
    const g = (t == null ? void 0 : t.configured) === true, _ = g ? Math.max(4, (t == null ? void 0 : t.pinLength) || 4) : Math.max(4, o.length);
    return c.jsx(Ip, {
      id: "bank-security-root",
      children: c.jsxs(vE, {
        children: [
          c.jsx("div", {
            style: {
              width: 50,
              height: 50,
              flexShrink: 0,
              borderRadius: 16,
              display: "grid",
              placeItems: "center",
              background: "rgba(110,231,183,.14)",
              color: "#6ee7b7",
              fontSize: 24
            },
            children: "\u25A3"
          }),
          c.jsx("h2", {
            style: {
              margin: ".7rem 0 .25rem",
              fontSize: "1.15rem"
            },
            children: g ? "Forge Bank bloqueado" : "Proteja seu banco"
          }),
          c.jsx("p", {
            style: {
              margin: 0,
              maxWidth: 260,
              textAlign: "center",
              opacity: 0.7,
              fontSize: ".8rem",
              lineHeight: 1.45
            },
            children: t ? g ? "Digite a senha exclusiva deste aplicativo." : a === null ? "Crie uma senha num\xE9rica diferente da senha do aparelho." : "Digite novamente para confirmar." : "Carregando seguran\xE7a\u2026"
          }),
          c.jsx(bE, {
            children: Array.from({
              length: _
            }).map((y, S) => c.jsx(yE, {
              filled: S < o.length
            }, S))
          }),
          c.jsxs(xE, {
            children: [
              [
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9
              ].map((y) => c.jsx(Jo, {
                disabled: !t || u,
                onClick: () => v(String(y)),
                children: y
              }, y)),
              c.jsx(Jo, {
                disabled: !t || u || o.length === 0,
                onClick: () => r((y) => y.slice(0, -1)),
                children: "\u232B"
              }),
              c.jsx(Jo, {
                disabled: !t || u,
                onClick: () => v("0"),
                children: "0"
              }),
              c.jsx(Jo, {
                disabled: !t || u || o.length === 0 || !g && o.length < 4,
                onClick: () => g ? void h(o) : void m(),
                children: "\u2713"
              })
            ]
          }),
          s && c.jsx("div", {
            style: {
              marginTop: ".8rem",
              color: "#fca5a5",
              textAlign: "center",
              fontSize: ".75rem"
            },
            children: s
          })
        ]
      })
    });
  }
  function RE() {
    const e = qe(Kn), t = qe(bn), n = qe(lp), o = rt(ss), { fetchBalance: r, fetchTransactions: a, fetchPendingInvoice: i, showToast: s } = Io(), l = (t == null ? void 0 : t.isFrozen) ?? false;
    Pp(() => {
      r(), a(), i();
    }, []), Zo("BANKING_APP", "incomingTransfer", (d) => {
      r(), a();
    }), Zo("BANKING_APP", "incomingPixInvoice", (d) => {
      d && d.id && o(d);
    }), Zo("BANKING_APP", "pixInvoicePaid", (d) => {
      r(), a(), (d == null ? void 0 : d.amount) && s(`PIX Recebido! ${d.payer} pagou sua cobran\xE7a de ${Qe(d.amount)}!`, "success");
    }), Zo("BANKING_APP", "pixInvoiceRejected", (d) => {
      s(`Cobran\xE7a de ${Qe((d == null ? void 0 : d.amount) || 0)} recusada por ${(d == null ? void 0 : d.payer) || "destinat\xE1rio"}.`, "error");
    });
    const u = () => {
      r(), a();
    };
    return c.jsxs(Ip, {
      id: "banking-app-root",
      style: hE[n],
      children: [
        c.jsx(bk, {}),
        l && c.jsx(gE, {
          children: "\u26A0 Conta Congelada \u2014 Entre em Contato com o Suporte"
        }),
        c.jsx(sE, {}),
        c.jsx(pE, {}),
        c.jsxs(mE, {
          children: [
            e === "home" && c.jsxs(c.Fragment, {
              children: [
                c.jsx(Ck, {}),
                c.jsx(Ok, {
                  disabled: l
                }),
                c.jsx(Wa, {
                  limit: 5,
                  onRefresh: u
                })
              ]
            }),
            e === "transactions" && c.jsx(Wa, {
              onRefresh: u
            }),
            e === "atm" && c.jsx(Wa, {
              showAtm: true,
              onRefresh: u
            }),
            e === "pix" && c.jsx(PT, {}),
            e === "transfer" && c.jsx(LT, {}),
            e === "settings" && c.jsx(KT, {})
          ]
        })
      ]
    });
  }
  function _E(e) {
    var _a2, _b2;
    return e.theme && !e.theme.applyStyles && (e.theme.applyStyles = (t, n) => n), c.jsx(Oc, {
      injectFirst: true,
      children: c.jsx(Xw, {
        mode: ((_b2 = (_a2 = e.theme) == null ? void 0 : _a2.palette) == null ? void 0 : _b2.mode) ?? "dark",
        children: c.jsx(SE, {
          children: c.jsx(RE, {})
        })
      })
    });
  }
  ME = function(e) {
    return c.jsx(Kw, {
      override: true,
      children: c.jsx(_E, {
        ...e
      })
    }, "bankingapp");
  };
  let CE, $E, wE, io, Lc, qa;
  ({ useCallback: CE, useEffect: $E, useMemo: wE, useState: io } = await M("react"));
  Lc = (e) => e.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  qa = () => {
    try {
      return JSON.parse(localStorage.getItem("bankingapp_balanceHidden") || "false") === true;
    } catch {
      return false;
    }
  };
  LE = ({ width: e, height: t }) => {
    const [n, o] = io(null), [r, a] = io([]), [i, s] = io(null), [l, u] = io(qa), [d, p] = io(true), h = CE(async () => {
      var _a2;
      const _ = await Ke("getBankSecurityState", {}).catch(() => null);
      if (!(_ == null ? void 0 : _.ok) || !((_a2 = _.data) == null ? void 0 : _a2.unlocked)) {
        p(true), o(null), a([]), s(null);
        return;
      }
      p(false);
      const [y, S, b] = await Promise.all([
        Ke("getBalance", {}).catch(() => null),
        Ke("getTransactions", {}).catch(() => null),
        Ke("getPendingInvoice", {}).catch(() => null)
      ]);
      (y == null ? void 0 : y.ok) && y.data && o(y.data), (S == null ? void 0 : S.ok) && a(S.data || []), (b == null ? void 0 : b.ok) && s(b.data || null), u(qa());
    }, []);
    $E(() => {
      h();
      const _ = window.setInterval(h, 3e4), y = (b) => {
        var _a2;
        [
          "incomingTransfer",
          "incomingPixInvoice",
          "pixInvoicePaid"
        ].includes((_a2 = b.data) == null ? void 0 : _a2.method) && h();
      }, S = () => u(qa());
      return window.addEventListener("message", y), window.addEventListener("storage", S), () => {
        window.clearInterval(_), window.removeEventListener("message", y), window.removeEventListener("storage", S);
      };
    }, [
      h
    ]);
    const v = wE(() => r[0], [
      r
    ]), m = (_) => l ? "R$ \u2022\u2022\u2022\u2022\u2022" : Lc(_), g = e === 2 && t === 1;
    return c.jsxs("div", {
      style: {
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
        borderRadius: 16,
        padding: g ? "9px 11px" : "10px 14px",
        color: "#eafff6",
        background: "linear-gradient(145deg,#0d3d2b,#071d16)",
        border: "1px solid rgba(110,231,183,.25)",
        boxShadow: "0 10px 24px rgba(0,0,0,.28)",
        fontFamily: "inherit"
      },
      children: [
        c.jsxs("div", {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          },
          children: [
            c.jsx("span", {
              style: {
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: ".08em",
                color: "#6ee7b7"
              },
              children: "FORGE BANK"
            }),
            (n == null ? void 0 : n.isFrozen) && c.jsx("span", {
              style: {
                borderRadius: 8,
                padding: "2px 6px",
                background: "#ef4444",
                fontSize: 8,
                fontWeight: 800
              },
              children: "BLOQUEADA"
            })
          ]
        }),
        c.jsx("div", {
          style: {
            marginTop: 4,
            fontSize: g ? 20 : 25,
            fontWeight: 750,
            lineHeight: 1.05
          },
          children: d ? "R$ \u2022\u2022\u2022\u2022\u2022" : n ? m(n.bank) : "Carregando\u2026"
        }),
        d && c.jsx("div", {
          style: {
            marginTop: 6,
            fontSize: 10,
            color: "#fbbf24",
            fontWeight: 700
          },
          children: "Abra o Forge Bank para desbloquear"
        }),
        g ? c.jsx("div", {
          style: {
            marginTop: 4,
            fontSize: 9,
            opacity: 0.7
          },
          children: i ? `PIX pendente: ${m(i.amount)}` : "Saldo banc\xE1rio"
        }) : c.jsxs(c.Fragment, {
          children: [
            c.jsxs("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                marginTop: 6,
                fontSize: 10,
                opacity: 0.8
              },
              children: [
                c.jsxs("span", {
                  children: [
                    "Em m\xE3os: ",
                    n ? m(n.cash) : "\u2014"
                  ]
                }),
                i && c.jsx("span", {
                  style: {
                    color: "#fbbf24",
                    fontWeight: 700
                  },
                  children: "PIX pendente"
                })
              ]
            }),
            t >= 2 && c.jsxs("div", {
              style: {
                marginTop: 8,
                paddingTop: 7,
                borderTop: "1px solid rgba(255,255,255,.12)"
              },
              children: [
                c.jsx("div", {
                  style: {
                    marginBottom: 4,
                    fontSize: 9,
                    fontWeight: 700,
                    opacity: 0.55
                  },
                  children: "MOVIMENTA\xC7\xD5ES RECENTES"
                }),
                r.slice(0, 3).map((_) => {
                  const y = _.type === "deposit" || _.type === "transfer_in";
                  return c.jsxs("div", {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 8,
                      marginTop: 3,
                      fontSize: 9
                    },
                    children: [
                      c.jsx("span", {
                        style: {
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          opacity: 0.8
                        },
                        children: _.description || _.other_party || _.type
                      }),
                      c.jsxs("b", {
                        style: {
                          flexShrink: 0,
                          color: y ? "#6ee7b7" : "#fca5a5"
                        },
                        children: [
                          y ? "+" : "-",
                          l ? "\u2022\u2022\u2022" : Lc(_.amount)
                        ]
                      })
                    ]
                  }, _.id);
                }),
                !v && c.jsx("div", {
                  style: {
                    fontSize: 9,
                    opacity: 0.55
                  },
                  children: "Nenhuma movimenta\xE7\xE3o recente."
                })
              ]
            })
          ]
        })
      ]
    });
  };
});
export {
  LE as B,
  ME as W,
  __tla,
  Q as s
};
