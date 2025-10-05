import{b as c,j as e,d}from"./index-Csfrr20Y.js";/**
 * @license lucide-react v0.464.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=c("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.464.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=c("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.464.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=c("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.464.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=c("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);function m({columns:s,data:l,actions:t}){return e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-left bg-gray-50 dark:bg-zinc-800",children:[s.map((a,r)=>e.jsx("th",{className:"p-3",style:{width:a.width},children:a.title},r)),t&&e.jsx("th",{className:"p-3 w-40",children:"操作"})]})}),e.jsxs("tbody",{children:[l.map(a=>e.jsxs("tr",{className:"border-t dark:border-zinc-800",children:[s.map((r,h)=>e.jsx("td",{className:"p-3",children:r.render?r.render(a):String(a[r.key])},h)),t&&e.jsx("td",{className:"p-3",children:t(a)})]},a.id)),l.length===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:s.length+(t?1:0),className:"p-6 text-center text-gray-500",children:"暂无数据"})})]})]})})}function u({roles:s,children:l}){return d(a=>a.hasRole)(s)?e.jsx(e.Fragment,{children:l}):null}export{m as D,x as P,u as R,y as S,p as T,i as a};
