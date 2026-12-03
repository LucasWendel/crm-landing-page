import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import App from "../client/src/App";

const htmlPath = resolve(process.cwd(), "dist/public/index.html");
const shell = await readFile(htmlPath, "utf8");
const rootMarker = '<div id="root"></div>';

if (!shell.includes(rootMarker)) {
  throw new Error("Expected the Vite root mount to exist in dist/public/index.html");
}

const pageMarkup = renderToString(
  createElement(Router, { ssrPath: "/", children: createElement(App) }),
);

if (!pageMarkup.includes("CRM para WhatsApp com") || !pageMarkup.includes("Premium")) {
  throw new Error("Pre-rendered HTML is missing expected public landing-page content");
}

const prerenderedHtml = shell.replace(
  rootMarker,
  `<div id="root">${pageMarkup}</div>`,
);

await writeFile(htmlPath, prerenderedHtml, "utf8");
console.log("Pre-rendered the public home page into dist/public/index.html");
