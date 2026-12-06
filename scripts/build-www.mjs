// Copies the web app (served as-is by GitHub Pages) into www/ for the iOS app.
import { cpSync, rmSync, mkdirSync } from "node:fs";

const files = ["index.html", "manifest.webmanifest", "css", "js", "icons"];
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of files) cpSync(f, `www/${f}`, { recursive: true });
console.log("Copied web app to www/");
