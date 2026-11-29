#!/usr/bin/env node
// Bump the build id in index.html and version.json together. Phones poll
// version.json and reload themselves when it no longer matches the copy
// they are running, so every deploy must go through this.
import { readFileSync, writeFileSync } from "node:fs";
const d = new Date();
const stamp = d.toISOString().slice(0, 10) + "-" + d.toISOString().slice(11, 16).replace(":", "");
let html = readFileSync("index.html", "utf8");
const m = html.match(/const BUILD = "([^"]+)"/);
if (!m) { console.error("no BUILD constant in index.html"); process.exit(1); }
html = html.replace(/const BUILD = "[^"]+"/, `const BUILD = "${stamp}"`);
writeFileSync("index.html", html);
writeFileSync("version.json", JSON.stringify({ build: stamp }, null, 2) + "\n");
writeFileSync("champion.html", html);
console.log("build:", stamp);
