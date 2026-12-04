// keep <script> blocks verbatim (prod URLs -> live hydration/animation);
// stash them out before URL rewriting so their contents/attrs are untouched.
const stashScripts = (t, stash) => t.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<script\b[^>]*\/>/g, (m) => {
  stash.push(m);
  return "<!--__SCRIPT" + (stash.length - 1) + "__-->";
});
const restoreScripts = (t, stash) => t.replace(/<!--__SCRIPT(\d+)__-->/g, (m, i) => stash[+i]);
const fixScriptSrcs = (t) => t.replace(/(<script\b[^>]*?\ssrc=")([^"]+)(")/g, (m,a,u,c) => a + rw(u) + c);
