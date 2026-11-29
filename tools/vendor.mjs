// Copies the self-hosted libraries and fonts from node_modules into www/vendor,
// so the site and the apps load nothing from third-party servers (DSGVO).
import { mkdirSync, copyFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const nm = join(root, "node_modules");
const out = join(root, "www", "vendor");
const cp = (from, to) => { mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); };

// Tesseract (OCR on the device)
cp(join(nm, "tesseract.js/dist/tesseract.min.js"), join(out, "tesseract/tesseract.min.js"));
cp(join(nm, "tesseract.js/dist/worker.min.js"), join(out, "tesseract/worker.min.js"));
for (const f of readdirSync(join(nm, "tesseract.js-core")))
  if (/lstm\.wasm\.js$/.test(f)) cp(join(nm, "tesseract.js-core", f), join(out, "tesseract/core", f));
cp(join(nm, "@tesseract.js-data/deu/4.0.0/deu.traineddata.gz"), join(out, "tesseract/lang/deu.traineddata.gz"));

// Fonts
const fonts = [
  ["barlow-condensed", "Barlow Condensed", [500, 600, 700]],
  ["source-sans-3", "Source Sans 3", [400, 600, 700]],
  ["ibm-plex-mono", "IBM Plex Mono", [400, 500]],
];
let css = "";
for (const [pkg, family, weights] of fonts) for (const w of weights) {
  const file = `${pkg}-latin-${w}-normal.woff2`;
  cp(join(nm, "@fontsource", pkg, "files", file), join(out, "fonts", file));
  css += `@font-face{font-family:"${family}";font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${file}) format("woff2")}\n`;
}
writeFileSync(join(out, "fonts.css"), css);
console.log("vendor ok");
