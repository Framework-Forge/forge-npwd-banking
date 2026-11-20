let y, C, j;
let __tla = (async () => {
  const b = (n) => n();
  const g = {}, w = /* @__PURE__ */ new Set([
    "Module",
    "__esModule",
    "default",
    "_export_sfc"
  ]);
  let p = {
    "./config": () => (y([
      "BankingWidget-8d2e33ae.css"
    ], false, "./config"), T("./__federation_expose_Config-60b5e650.js").then((e) => Object.keys(e).every((r) => w.has(r)) ? () => e.default : () => e))
  };
  let m;
  m = {};
  y = (e, r, l) => {
    const s = document.currentScript && document.currentScript.src || "";
    if (typeof s > "u") {
      console.warn('The remote style takes effect only when the build.target option in the vite.config.ts file is higher than that of "es2020".');
      return;
    }
    const i = s.substring(0, s.lastIndexOf("remoteEntry.js")), _ = "./";
    "", e.forEach((a) => {
      let n = "";
      const c = _ || i;
      if (c) {
        const o = {
          trailing: (t) => t.endsWith("/") ? t.slice(0, -1) : t,
          leading: (t) => t.startsWith("/") ? t.slice(1) : t
        }, E = (t) => t.startsWith("http") || t.startsWith("//"), d = o.trailing(c), h = o.leading(a), u = o.trailing(i);
        E(c) ? n = [
          d,
          h
        ].filter(Boolean).join("/") : u.includes(d) ? n = [
          u,
          h
        ].filter(Boolean).join("/") : n = [
          u + d,
          h
        ].filter(Boolean).join("/");
      } else
        n = a;
      if (r) {
        const o = "css__mockapp__" + l;
        window[o] = window[o] || [], window[o].push(n);
        return;
      }
      if (n in m)
        return;
      m[n] = true;
      const f = document.createElement("link");
      f.rel = "stylesheet", f.href = n, document.head.appendChild(f);
    });
  };
  async function T(e) {
    return g[e] ?? (g[e] = b(() => import(e).then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], document.currentScript && document.currentScript.src || "")), g[e];
  }
  C = (e) => {
    if (!p[e])
      throw new Error("Can not find remote module " + e);
    return p[e]();
  };
  j = (e) => {
    globalThis.__federation_shared__ = globalThis.__federation_shared__ || {}, Object.entries(e).forEach(([r, l]) => {
      for (const [s, i] of Object.entries(l)) {
        const _ = i.scope || "default";
        globalThis.__federation_shared__[_] = globalThis.__federation_shared__[_] || {};
        const a = globalThis.__federation_shared__[_];
        (a[r] = a[r] || {})[s] = i;
      }
    });
  };
})();
export {
  __tla,
  y as dynamicLoadingCss,
  C as get,
  j as init
};
