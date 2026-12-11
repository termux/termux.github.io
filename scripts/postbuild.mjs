// Next exports /en/posts/x as x.html. Also write x/index.html so that the three
// URL shapes used by the old Jekyll site all keep working on GitHub Pages:
//   /en/posts/x.html   /en/posts/x   /en/posts/x/
import fs from "node:fs";
import path from "node:path";

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "_next" && e.name !== "assets") walk(p);
    } else if (e.name.endsWith(".html") && !["index.html", "404.html"].includes(e.name)) {
      const idx = path.join(p.slice(0, -5), "index.html");
      if (!fs.existsSync(idx)) {
        fs.mkdirSync(path.dirname(idx), { recursive: true });
        fs.copyFileSync(p, idx);
      }
    }
  }
}
walk("out");

// Old redirect_from URLs (jekyll-redirect-from): write small meta-refresh pages.
const redirects = JSON.parse(fs.readFileSync("content/redirects.json", "utf8"));
for (const [from, to] of redirects) {
  const html = `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Redirecting...</title>` +
    `<link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">Redirecting to ${to}</a></html>`;
  const base = path.join("out", from.replace(/\.html$/, ""));
  fs.mkdirSync(path.dirname(base), { recursive: true });
  fs.writeFileSync(`${base}.html`, html);
  if (!from.endsWith(".html")) { fs.mkdirSync(base, { recursive: true }); fs.writeFileSync(path.join(base, "index.html"), html); }
}
