// batch full-scroll DOM dump: node _batch-dump.js <urllist> <outdir>
const { execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const [list, dir] = [process.argv[2], process.argv[3]];
fs.mkdirSync(dir, { recursive: true });
const urls = fs.readFileSync(list, "utf8").split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
for (const u of urls) {
  const name = u.replace(/^https?:\/\//,"").replace(/[^a-z0-9]+/gi,"_").replace(/^www_/,"").replace(/_+$/,"") || "index";
  const out = path.join(dir, name + ".dom.html");
  try {
    const o = execFileSync("node", ["_dump-live.js", u, out], { encoding: "utf8", timeout: 120000 });
    console.log(name, "->", o.trim());
  } catch (e) { console.log(name, "FAIL", String(e.message).slice(0,120)); }
}
