import { W as n, B as i, __tla as __tla_0 } from "./BankingWidget-10ab06ed.js";
import { j as e } from "./jsx-runtime-dc228b70.js";
let p, o;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  let s;
  s = () => e.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 2,
    children: [
      e.jsx("line", {
        x1: "6",
        y1: "10",
        x2: "6",
        y2: "17",
        strokeLinecap: "round"
      }),
      e.jsx("line", {
        x1: "10",
        y1: "10",
        x2: "10",
        y2: "17",
        strokeLinecap: "round"
      }),
      e.jsx("line", {
        x1: "14",
        y1: "10",
        x2: "14",
        y2: "17",
        strokeLinecap: "round"
      }),
      e.jsx("line", {
        x1: "18",
        y1: "10",
        x2: "18",
        y2: "17",
        strokeLinecap: "round"
      }),
      e.jsx("line", {
        x1: "4",
        y1: "17",
        x2: "20",
        y2: "17",
        strokeLinecap: "round"
      }),
      e.jsx("line", {
        x1: "3",
        y1: "20",
        x2: "21",
        y2: "20",
        strokeLinecap: "round",
        strokeWidth: 2.5
      }),
      e.jsx("polyline", {
        points: "2,10 12,3 22,10",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }),
      e.jsx("line", {
        x1: "4",
        y1: "10",
        x2: "20",
        y2: "10",
        strokeLinecap: "round"
      })
    ]
  });
  o = "/bankingapp";
  p = (t) => ({
    id: "BANKING_APP",
    path: o,
    nameLocale: "Banking App",
    color: "#E2F4ED",
    backgroundColor: "#0D3D2B",
    icon: s,
    app: n,
    homeWidgets: [
      {
        id: "summary",
        name: "Resumo banc\xE1rio",
        description: "Saldo, dinheiro, PIX e movimenta\xE7\xF5es recentes.",
        sizes: [
          {
            width: 2,
            height: 1,
            label: "Compacto 2\xD71"
          },
          {
            width: 4,
            height: 1,
            label: "Resumo 4\xD71"
          },
          {
            width: 4,
            height: 2,
            label: "Completo 4\xD72"
          }
        ],
        Component: i,
        path: o
      }
    ]
  });
});
export {
  __tla,
  p as default,
  o as path
};
