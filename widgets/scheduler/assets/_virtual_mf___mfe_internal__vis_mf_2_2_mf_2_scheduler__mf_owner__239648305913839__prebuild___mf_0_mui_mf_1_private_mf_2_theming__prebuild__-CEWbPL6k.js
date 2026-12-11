import { n as e } from "./rolldown-runtime-BLXQ4ufn.js";
import { E as t, b as n, f as r, o as i } from "./_virtual_mf___mfe_internal__vis_mf_2_2_mf_2_scheduler__mf_owner__239648305913839__loadShare__shared-YheFLEF6.js";
var a = r(null);
function o() {
  return n(a);
}
function s(e2, t2) {
  return typeof t2 == `function` ? t2(e2) : { ...e2, ...t2 };
}
function c(e2) {
  let { children: n2, theme: r2 } = e2, c2 = o(), l2 = t(() => c2 === null ? { ...r2 } : s(c2, r2), [r2, c2]);
  return i(a.Provider, { value: l2, children: n2 });
}
var l = e({ ThemeProvider: () => c, useTheme: () => o }), u = l, d = u.ThemeProvider, f = u.useTheme, p = Reflect.get(l, `default`) ?? l;
export {
  d as ThemeProvider,
  p as default,
  f as useTheme
};
