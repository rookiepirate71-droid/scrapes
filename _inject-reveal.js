// Inject <script src="/_reveal.js"></script> before </body> in every html under a rebuild dir.
const fs = require("fs"), path = require("path");
const dirs = process.argv.slice(2);
for (const dir of dirs) {
  let n = 0;
  (function walk(d) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) { if (!f.startsWith("_") && f !== "assets" && f !== "node_modules") walk(p); }
      else if (f.endsWith(".html")) {
        let h = fs.readFileSync(p, "utf8");
        if (h.includes("/_reveal.js")) continue;
        h = h.replace(/<\/body>/i, '<script src="/_reveal.js"></script>\n</body>');
        fs.writeFileSync(p, h); n++;
      }
    }
  })(dir);
  console.log(dir, n, "pages patched");
}
