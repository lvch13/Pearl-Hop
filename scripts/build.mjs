// Builds www/ (what goes inside the app) from src/game.html.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
const root = new URL("..", import.meta.url).pathname;
const p = (s) => root + s;
let g = readFileSync(p("src/game.html"), "utf8");
// Drop the web-only head bits; fonts are bundled locally instead of Google Fonts.
g = g
  .replace(/<title>.*?<\/title>\s*/, "")
  .replace(/<meta name="claude:[^>]*>\s*/, "")
  .replace(/<link[^>]*fonts\.googleapis[^>]*>\s*/, "");

const fonts = `@font-face{font-family:"Fredoka";font-weight:500;font-display:swap;src:url(fonts/fredoka-500.woff2) format("woff2")}
@font-face{font-family:"Fredoka";font-weight:700;font-display:swap;src:url(fonts/fredoka-700.woff2) format("woff2")}
@font-face{font-family:"Pacifico";font-weight:400;font-display:swap;src:url(fonts/pacifico-400.woff2) format("woff2")}
@font-face{font-family:"Nunito";font-weight:700;font-display:swap;src:url(fonts/nunito-700.woff2) format("woff2")}
@font-face{font-family:"Nunito";font-weight:800;font-display:swap;src:url(fonts/nunito-800.woff2) format("woff2")}
html{box-sizing:border-box;height:100%;background:#06283d;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);-webkit-text-size-adjust:100%}
body{margin:0;font-size:14px;-webkit-touch-callout:none;overscroll-behavior:none}
img{max-width:100%}`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">
<title>Pearl Hop</title>
<style>
${fonts}
</style>
</head>
<body>
${g.trim()}
<script src="capacitor.js"></script>
<script src="native.js"></script>
</body>
</html>
`;
rmSync(p("www"), { recursive: true, force: true });
mkdirSync(p("www/fonts"), { recursive: true });
writeFileSync(p("www/index.html"), html);
copyFileSync(p("src/native.js"), p("www/native.js"));
copyFileSync(p("src/botg-games-logo.png"), p("www/botg-games-logo.png"));
copyFileSync(p("node_modules/@capacitor/core/dist/capacitor.js"), p("www/capacitor.js"));
for (const [f, w] of [
  ["fredoka", 500],
  ["fredoka", 700],
  ["nunito", 700],
  ["nunito", 800],
  ["pacifico", 400],
])
  copyFileSync(
    p(`node_modules/@fontsource/${f}/files/${f}-latin-${w}-normal.woff2`),
    p(`www/fonts/${f}-${w}.woff2`),
  );
console.log("Built www/ for Pearl Hop");
