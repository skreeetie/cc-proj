import { build } from "esbuild";
import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
const config = {
  bundle: true,
  jsx: "automatic",
  write: false,
  define: { "process.env.NODE_ENV": '"production"' },
};
const server = await build({
  ...config,
  entryPoints: ["src/App.jsx"],
  platform: "node",
  format: "esm",
  external: ["react", "react/*"],
});
await writeFile(".ssr.mjs", server.outputFiles[0].contents);
const App = (await import("./.ssr.mjs")).default;
const client = await build({
  ...config,
  entryPoints: ["src/client.jsx"],
  minify: true,
});
const css = await readFile("src/style.css", "utf8");
await writeFile(
  "index.html",
  `<!doctype html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Полдень — кофейня на Покровке в Москве</title>
<meta name="description" content="Спешелти-кофе, свежая выпечка и завтраки весь день. Москва, Покровка, 17. Ежедневно с 08:00 до 22:00.">
<link rel="icon" href="assets/sun.svg">
<link rel="preload" href="assets/cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
</head>
<body><div id="root">${renderToString(createElement(App))}</div>
<script>${client.outputFiles[0].text}</script>
</body></html>`,
);

await mkdir("dist", { recursive: true });
await copyFile("index.html", "dist/index.html");
await cp("assets", "dist/assets", { recursive: true });
