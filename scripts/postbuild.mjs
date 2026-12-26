// Turns Next's export (out/ar/..., out/en/...) into the site as it is served:
// Arabic at the root, English under /en.
import { cpSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";

cpSync(join(OUT, "ar"), OUT, { recursive: true });
rmSync(join(OUT, "ar"), { recursive: true });

// Links are full page loads, so the client-navigation payloads are never read.
function dropPayloads(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) dropPayloads(path);
    else if (name === "index.txt") rmSync(path);
  }
}
dropPayloads(OUT);

rmSync(join(OUT, "404"), { recursive: true });
writeFileSync(
  join(OUT, "404.html"),
  `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEXUS</title>
<link rel="icon" href="/icon.svg">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;font-family:system-ui,sans-serif;background:#f8f9fc;color:#252b5c}a{color:#4f46e5}</style>
</head>
<body>
<h1>الصفحة غير موجودة</h1>
<p lang="en" dir="ltr">Page not found</p>
<p><a href="/">الرئيسية</a> · <a href="/support">الدعم</a> · <a href="/en" lang="en">English</a></p>
</body>
</html>
`,
);
