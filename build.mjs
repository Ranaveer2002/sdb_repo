import * as esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";

const common = { bundle: true, jsx: "automatic", loader: { ".js": "jsx" }, alias: { "@": path.resolve("src") }, define: { "process.env.NODE_ENV": '"production"' }, logLevel: "warning" };
fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("public", "dist", { recursive: true });
fs.mkdirSync("dist/assets/fonts", { recursive: true });

const hashed = (name, ext, data) => {
    const file = `${name}.${crypto.createHash("sha256").update(data).digest("hex").slice(0, 8)}.${ext}`;
    fs.writeFileSync(`dist/assets/${file}`, data);
    return `/assets/${file}`;
};

// self-hosted fonts
const FONTS = {
    "playfair-display": { subsets: ["latin", "latin-ext"], files: ["400", "700", "400-italic"] },
    "dm-sans": { subsets: ["latin", "latin-ext"], files: ["400", "500", "700"] },
    "jetbrains-mono": { subsets: ["latin", "latin-ext"], files: ["400", "500"] },
    "noto-sans-kannada": { subsets: ["kannada"], files: ["400", "500", "700"] },
    "noto-serif-kannada": { subsets: ["kannada"], files: ["400", "700"] },
    "noto-serif-devanagari": { subsets: ["devanagari"], files: ["400", "700"] },
};
let fontCss = "";
for (const [slug, { subsets, files }] of Object.entries(FONTS)) {
    const dir = `node_modules/@fontsource/${slug}`;
    for (const f of files) {
        for (const block of fs.readFileSync(`${dir}/${f}.css`, "utf8").match(/@font-face\s*{[^}]*}/g)) {
            const file = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/)[1];
            const subset = file.slice(slug.length + 1).split("-").slice(0, -2).join("-");
            if (!subsets.includes(subset)) continue;
            fs.copyFileSync(`${dir}/files/${file}`, `dist/assets/fonts/${file}`);
            fontCss += block.replace(/src:[^;]+;/, `src: url(/assets/fonts/${file}) format('woff2');`) + "\n";
        }
    }
}

const js = await esbuild.build({ ...common, entryPoints: ["src/index.js"], minify: true, write: false, legalComments: "eof" });
const app = hashed("app", "js", js.outputFiles[0].text);
const site = hashed("site", "css", ["styles/site.css", "styles/overrides.css", "styles/accessibility.css"].map(file => fs.readFileSync(file, "utf8")).join("\n"));
const fonts = hashed("fonts", "css", fontCss);

// prerender so search engines and slow phones get content before the script runs
await esbuild.build({ ...common, stdin: { contents: 'import { renderToString } from "react-dom/server"; import App from "@/App"; export default () => renderToString(<App />);', resolveDir: path.resolve("src"), loader: "jsx" }, platform: "node", format: "cjs", outfile: ".cache/ssr.cjs" });
const { default: mod } = await import(pathToFileURL(path.resolve(".cache/ssr.cjs")));
const render = mod.default ?? mod;
const html = render().replace(/opacity:0;?(transform:[^;"]*)?/g, "");
fs.writeFileSync("dist/index.html", fs.readFileSync("template.html", "utf8").replace("__SITE__", site).replace("__FONTS__", fonts).replace("__JS__", app).replace("__APP__", () => html));
console.log("built", app, site, fonts);
