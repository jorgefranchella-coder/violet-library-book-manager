/**
 * Generates a framework-free snapshot for GitHub Pages.
 *
 * The production app renders the accessible HTML, then this script removes
 * framework hydration assets and pairs that markup with the prototype's
 * existing CSS and vanilla JavaScript. The result works from any repo path.
 */
import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const outputDir = path.join(projectRoot, "docs");
const cssDir = path.join(projectRoot, "dist/client/_next/static/css");
const sourceUrl = process.env.STATIC_SOURCE_URL || "http://127.0.0.1:3000";

const response = await fetch(sourceUrl);
if (!response.ok) {
  throw new Error(`Could not render the app (${response.status}).`);
}

let html = await response.text();
const cssFile = (await readdir(cssDir)).find((file) => file.endsWith(".css"));
if (!cssFile) throw new Error("The production stylesheet was not found.");

// GitHub Pages does not need the framework runtime: the app logic is vanilla JS.
html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*(?:modulepreload|preload|stylesheet)[^>]*>/gi, "")
  .replace(/href="\/favicon\.svg"/g, 'href="./favicon.svg"')
  .replace(
    "</head>",
    '<link rel="stylesheet" href="./styles.css"><meta name="theme-color" content="#6d35c5"></head>',
  )
  .replace("</body>", '<script src="./book-manager.js" defer></script></body>');

await mkdir(outputDir, { recursive: true });
await Promise.all([
  writeFile(path.join(outputDir, "index.html"), html),
  writeFile(path.join(outputDir, ".nojekyll"), ""),
  copyFile(path.join(cssDir, cssFile), path.join(outputDir, "styles.css")),
  copyFile(path.join(projectRoot, "public/book-manager.js"), path.join(outputDir, "book-manager.js")),
  copyFile(path.join(projectRoot, "public/favicon.svg"), path.join(outputDir, "favicon.svg")),
]);

console.log(`GitHub Pages files generated in ${outputDir}`);
