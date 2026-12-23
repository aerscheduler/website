// One self-contained document. No analytics library or network access in the frame.
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const { outputFiles } = await build({
  entryPoints: ["src/pilot-tools/frame.tsx"],
  write: false,
  minify: true,
  bundle: true,
  format: "iife",
  jsx: "automatic",
  target: "es2020",
  define: { "process.env.NODE_ENV": '"production"' },
});
const css = readFileSync("src/pilot-tools/frame.css", "utf8");
writeFileSync(
  "public/pilot-tools.html",
  `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Private pilot worksheet</title><style>${css}</style></head>
<body><div id="root"></div><script>${outputFiles[0].text.replace(/<\/script/gi, "<\\/script")}</script></body></html>`,
);
