// Inject Coinbase CDS font vars + type-scale classes into lifted pages.
const fs = require("fs"), path = require("path");
const DIR = "C:/Users/pvish/scrapes/coinbase-rebuild";
const css = `
<style id="cds-type-fix">
:root{
 --cds-font-display:"CoinbaseDisplay","Coinbase Sans",system-ui,sans-serif;
 --cds-font-sans:"CoinbaseSans","Coinbase Sans",system-ui,sans-serif;
 --cds-font-text:"CoinbaseText","Coinbase Sans",system-ui,sans-serif;
 --cds-font-mono:"CoinbaseMono",ui-monospace,monospace;
}
.d1-ff,.d2-ff,.d3-ff,.d4-ff{font-family:var(--cds-font-display)}
.d1-fw,.d2-fw,.d3-fw,.d4-fw{font-weight:400}
.d1-fs{font-size:64px}.d2-fs{font-size:52px}.d3-fs{font-size:44px}.d4-fs{font-size:40px}
.d1-lh{line-height:64px}.d2-lh{line-height:52px}.d3-lh{line-height:44px}.d4-lh{line-height:40px}
.t1-ff,.t2-ff{font-family:var(--cds-font-display)}.t3-ff,.t4-ff,.t5-ff,.h-ff,.l1-ff,.l2-ff,.l3-ff{font-family:var(--cds-font-sans)}
.t1-fw,.t2-fw,.t3-fw,.t4-fw,.t5-fw{font-weight:400}.h-fw,.l1-fw,.l2-fw,.l3-fw{font-weight:600}
.b-ff,.c-ff,.l-ff{font-family:var(--cds-font-text)}
.t1-fs{font-size:36px}.t2-fs{font-size:32px}.t3-fs{font-size:28px}.t4-fs{font-size:24px}.t5-fs{font-size:20px}
.t1-lh{line-height:40px}.t2-lh{line-height:36px}.t3-lh{line-height:32px}.t4-lh{line-height:28px}.t5-lh{line-height:24px}
.h-fs{font-size:20px}.h-lh{line-height:28px}.b-fs{font-size:18px}.b-lh{line-height:28px}
.l1-fs{font-size:18px}.l1-lh{line-height:24px}.l2-fs{font-size:16px}.l2-lh{line-height:20px}
.l3-fs{font-size:13px}.l3-lh{line-height:16px}.c-fs{font-size:16px}.c-lh{line-height:24px}
.l-fs{font-size:13px}.l-lh{line-height:20px}.c-fw,.b-fw,.l-fw,.t1-fw,.t2-fw,.t3-fw,.t4-fw,.t5-fw{font-weight:400}
.c-fw{font-weight:400}
@media (min-width:1024px){.d1-fs-d{font-size:96px}.d2-fs-d{font-size:80px}.d3-fs-d{font-size:64px}.d4-fs-d{font-size:52px}.t1-fs-d{font-size:44px}.t2-fs-d{font-size:40px}.t3-fs-d{font-size:36px}.t4-fs-d{font-size:32px}.t5-fs-d{font-size:28px}.d1-lh-d{line-height:96px}.d2-lh-d{line-height:80px}.d3-lh-d{line-height:64px}.d4-lh-d{line-height:52px}.t1-lh-d{line-height:48px}.t2-lh-d{line-height:44px}.t3-lh-d{line-height:40px}.t4-lh-d{line-height:36px}.t5-lh-d{line-height:32px}}
@media (min-width:768px) and (max-width:1023px){.d1-fs-t{font-size:80px}.d2-fs-t{font-size:64px}.d3-fs-t{font-size:52px}.d4-fs-t{font-size:44px}.t1-fs-t{font-size:40px}.t2-fs-t{font-size:36px}.t3-fs-t{font-size:32px}.t4-fs-t{font-size:28px}.t5-fs-t{font-size:24px}.d1-lh-t{line-height:80px}.d2-lh-t{line-height:64px}.d3-lh-t{line-height:52px}.d4-lh-t{line-height:44px}.t1-lh-t{line-height:44px}.t2-lh-t{line-height:40px}.t3-lh-t{line-height:36px}.t4-lh-t{line-height:32px}.t5-lh-t{line-height:28px}}
@media (max-width:767px){.d1-fs-m{font-size:64px}.d2-fs-m{font-size:52px}.d3-fs-m{font-size:44px}.d4-fs-m{font-size:40px}.t1-fs-m{font-size:36px}.t2-fs-m{font-size:32px}.t3-fs-m{font-size:28px}.t4-fs-m{font-size:24px}.t5-fs-m{font-size:20px}.d1-lh-m{line-height:64px}.d2-lh-m{line-height:52px}.d3-lh-m{line-height:44px}.d4-lh-m{line-height:40px}.t1-lh-m{line-height:40px}.t2-lh-m{line-height:36px}.t3-lh-m{line-height:32px}.t4-lh-m{line-height:28px}.t5-lh-m{line-height:24px}}
</style>`;
for (const f of fs.readdirSync(DIR)) {
  if (!f.endsWith(".html")) continue;
  const p = path.join(DIR, f);
  let h = fs.readFileSync(p, "utf8");
  if (h.includes("cds-type-fix")) continue;
  h = h.replace(/<\/body>/i, css + "\n</body>");
  fs.writeFileSync(p, h);
  console.log("patched", f);
}
