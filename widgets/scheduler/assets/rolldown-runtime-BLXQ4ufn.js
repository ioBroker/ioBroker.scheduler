var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e2, t2) => () => (t2 || (e2((t2 = { exports: {} }).exports, t2, t2.exports), e2 = null), t2.exports), s = (e2, n2) => {
  let r2 = Object.setPrototypeOf({}, null);
  for (var i2 in e2) t(r2, i2, { get: e2[i2], enumerable: true });
  return n2 & 1 || t(r2, Symbol.toStringTag, { value: `Module` }), n2 & 2 ? r2 : Object.preventExtensions(r2);
}, c = (e2, i2, o2, s2) => {
  if (i2 && typeof i2 == `object` || typeof i2 == `function`) for (let c2 of r(i2)) !a.call(e2, c2) && c2 !== o2 && (s2 = n(i2, c2), t(e2, c2, { get: s2 && s2.get && !s2.configurable ? s2.get : () => i2[c2], enumerable: !s2 || s2.enumerable }));
  return e2;
}, l = (n2, r2, o2) => (o2 = n2 == null ? {} : e(i(n2)), c(r2 || !n2 || !n2.__esModule || !a.call(n2, `default`) ? t(o2, `default`, { value: n2, enumerable: true }) : o2, n2));
export {
  s as n,
  l as r,
  o as t
};
