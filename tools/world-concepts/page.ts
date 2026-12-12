/**
 * HTML shell: Sistema's tokens as CSS custom properties (light, dark by system setting,
 * and a toggle), the page layout, and the drawing styles shared by every grammar.
 */
export const CSS = `
:root{color-scheme:light;
--bg:#FBFBFC;--card:#FFFFFF;--fg:#171B20;--muted:#484C54;--faint:#555A61;--line:#DADCE1;--hover:#F2F3F5;--sel:#E6E8EB;--primary:#1163D8;
--p-t:#FFFFFF;--p-l:#E6E8EB;--p-r:#CACED5;--p-e:#979CA4;
--g-t:#F2F3F5;--g-l:#DADCE1;--g-r:#B9BFC7;--g-e:#A8AEB6;
--i-t:#31363D;--a-t:#DADCE1;--i-l:#202329;--i-r:#171B20;--i-e:#0E1014;
--walk:#B9BFC7;--ghost:#979CA4;--chg:#f6c948;--focus:#1163D8;--link:#858A93;--grid:#E6E8EB;--settled:#DADCE1;
--ok:#1e8a41;--warn:#c97526;--fail:#de3b35}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){color-scheme:dark;
--bg:#0E1014;--card:#171B20;--fg:#FBFBFC;--muted:#B9BFC7;--faint:#A8AEB6;--line:#31363D;--hover:#202329;--sel:#282C33;--primary:#4087F8;
--p-t:#555A61;--p-l:#3C4148;--p-r:#31363D;--p-e:#171B20;
--g-t:#282C33;--g-l:#202329;--g-r:#171B20;--g-e:#0E1014;
--i-t:#E6E8EB;--a-t:#3C4148;--i-l:#CACED5;--i-r:#B9BFC7;--i-e:#979CA4;
--walk:#747981;--ghost:#646971;--chg:#e5b93b;--focus:#4087F8;--link:#747981;--grid:#31363D;--settled:#3C4148;
--ok:#3eb05e;--warn:#e08535;--fail:#fa7064}}
:root[data-theme="dark"]{color-scheme:dark;
--bg:#0E1014;--card:#171B20;--fg:#FBFBFC;--muted:#B9BFC7;--faint:#A8AEB6;--line:#31363D;--hover:#202329;--sel:#282C33;--primary:#4087F8;
--p-t:#555A61;--p-l:#3C4148;--p-r:#31363D;--p-e:#171B20;
--g-t:#282C33;--g-l:#202329;--g-r:#171B20;--g-e:#0E1014;
--i-t:#E6E8EB;--a-t:#3C4148;--i-l:#CACED5;--i-r:#B9BFC7;--i-e:#979CA4;
--walk:#747981;--ghost:#646971;--chg:#e5b93b;--focus:#4087F8;--link:#747981;--grid:#31363D;--settled:#3C4148;
--ok:#3eb05e;--warn:#e08535;--fail:#fa7064}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:1180px;margin:0 auto;padding:40px 20px 96px}
h1,h2,h3{font-family:"Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em}
h1{font-size:39px;line-height:1.15;margin:8px 0 12px;font-weight:700}
h2{font-size:31px;line-height:1.2;margin:0 0 8px;font-weight:600}
h3{font-size:20px;line-height:1.35;margin:0 0 6px;font-weight:600}
p{margin:0 0 12px}.lede{font-size:20px;color:var(--muted);max-width:62ch}
.eyebrow{font-size:13px;font-weight:500;color:var(--faint)}
.top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.seg{display:inline-flex;padding:4px;border-radius:12px;background:var(--hover)}
.seg button{font:500 13px Inter,sans-serif;border:0;background:none;color:var(--muted);height:32px;padding:0 14px;border-radius:8px;cursor:pointer}
.seg button[aria-pressed=true]{background:var(--card);color:var(--fg);box-shadow:0 1px 2px rgb(0 0 0/.12)}
section.g{margin-top:72px;padding-top:32px;border-top:1px solid var(--line)}
.card{background:var(--card);border-radius:16px;padding:20px;margin:16px 0}
figure{margin:0}.hint{display:none;font-size:12px;color:var(--faint);margin:6px 0 0}figcaption{font-size:13px;color:var(--muted);margin-top:10px;max-width:80ch}
figcaption b{color:var(--fg);font-weight:600}
.scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}
.world{display:block;width:100%;height:auto}
.world.tall{max-width:640px;margin:0 auto}.thumbs .world.tall{max-width:300px}
.thumbs{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px}
.cols div{background:var(--card);border-radius:12px;padding:16px}
.cols ul{margin:0;padding-left:18px;font-size:14px;color:var(--muted)}
table{border-collapse:collapse;width:100%;font-size:14px}
th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-weight:500;color:var(--faint);font-size:13px}td:first-child{font-weight:500;white-space:nowrap}
.slice{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0;padding:0;list-style:none}
.slice li{font-size:13px;padding:4px 10px;border-radius:999px;background:var(--card);color:var(--muted)}
.slice li.gate{background:var(--fg);color:var(--bg)}
.slice li .dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;background:var(--ok);vertical-align:1px}
.slice li .dot.later{background:var(--ghost)}
.rec{background:var(--card);border-radius:16px;padding:24px;margin-top:16px}
code{font:13px "JetBrains Mono",ui-monospace,monospace;background:var(--hover);padding:1px 5px;border-radius:6px}
/* Drawings */
.world .b polygon{stroke-width:.7;stroke-linejoin:round}
.prod .t{fill:var(--p-t)}.prod .l{fill:var(--p-l)}.prod .r{fill:var(--p-r)}.prod polygon{stroke:var(--p-e)}
.base .t{fill:var(--g-t)}.base .l{fill:var(--g-l)}.base .r{fill:var(--g-r)}.base polygon{stroke:var(--g-e)}
/* Approved ground keeps a quiet top and turns its sides to the inverse surface: settled. Gates go fully inverse. */
.appr .t{fill:var(--a-t)}.appr .l{fill:var(--i-l)}.appr .r{fill:var(--i-r)}.appr polygon{stroke:var(--i-e)}
.arch.appr .t{fill:var(--i-t)}
.walk .t{fill:var(--walk)}.walk polygon{stroke:var(--g-e);stroke-width:.4}
.settled .t{fill:var(--settled)}.settled .l,.settled .r{fill:var(--settled)}.settled polygon{stroke:none}
.ghost polygon{fill:none;stroke:var(--ghost);stroke-dasharray:3 2.5;stroke-width:.9}
.ghost .t{fill:var(--bg);fill-opacity:.35}
.chg .t{fill:var(--chg)}
.world .foc polygon{stroke:var(--focus);stroke-width:1.4}
.halo{fill:none;stroke:var(--focus);stroke-width:2;stroke-linejoin:round}
.link{fill:none;stroke:var(--link);stroke-width:1.3;stroke-linejoin:round}
.link.rise{stroke-dasharray:2 3;stroke-width:1.1;opacity:.85}.link.foc{stroke:var(--focus);stroke-width:2.2}.link.ghost{stroke-dasharray:3 3;opacity:.7}
.grid{stroke:var(--grid);stroke-width:.6}
.mk line{stroke:var(--muted);stroke-width:1}.mk circle{stroke:var(--card);stroke-width:2}
.mk.pass circle{fill:var(--ok)}.mk.warn circle{fill:var(--warn)}.mk.fail circle{fill:var(--fail)}
.mk.wait circle{fill:var(--card);stroke:var(--muted);stroke-width:2;stroke-dasharray:3 2}
.world text{font-family:Inter,sans-serif;paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round}
.lb{font-size:12px;font-weight:500;fill:var(--muted)}.lb.sm{font-size:11px}
.lb.foc{fill:var(--focus);font-weight:600}.lb.strong{fill:var(--fg);font-weight:600}
.cap{font-size:10.5px;font-weight:600;letter-spacing:.08em;fill:var(--faint)}
.legend .world text{stroke-width:0}
@media (max-width:760px){main{padding:28px 16px 72px}h1{font-size:31px}h2{font-size:25px}.lede{font-size:17px}
.thumbs,.cols{grid-template-columns:1fr}.hint{display:block}.card{padding:12px}}
`

export const SCRIPT = `
(function(){var r=document.documentElement;var b=document.querySelectorAll('[data-set]');
function set(v){if(v==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',v);
b.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.set===v)})}
b.forEach(function(x){x.addEventListener('click',function(){set(x.dataset.set)})});set('auto')})();`

export function shell(title: string, body: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body><main>${body}</main><script>${SCRIPT}</script></body></html>
`
}
