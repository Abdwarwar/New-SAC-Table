#!/usr/bin/env node
/**
 * Build: copy web components to dist/ and emit a standalone contribution JSON
 * with HTTPS URLs (jsDelivr). No ZIP — SAC import is JSON-only.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const DIST = path.join(ROOT, "dist");
const CONTRIB = path.join(ROOT, "contribution");

const REPO = process.env.SAC_WIDGET_REPO || "Abdwarwar/New-SAC-Table";
const REF = process.env.SAC_WIDGET_REF || "main";
const CDN_BASE = `https://cdn.jsdelivr.net/gh/${REPO}@${REF}/dist`;

const FILES = [
  "free-form-table.js",
  "free-form-table-styling.js",
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

ensureDir(DIST);
ensureDir(CONTRIB);

for (const file of FILES) {
  const from = path.join(SRC, file);
  const to = path.join(DIST, file);
  if (!fs.existsSync(from)) {
    console.error(`Missing source file: ${from}`);
    process.exit(1);
  }
  fs.copyFileSync(from, to);
  console.log(`copied ${file}`);
}

const template = readJson(path.join(CONTRIB, "free-form-table.template.json"));

const contribution = structuredClone(template);
for (const wc of contribution.webcomponents) {
  const name = path.basename(wc.url.replace(/^\//, ""));
  wc.url = `${CDN_BASE}/${name}`;
  wc.integrity = "";
  wc.ignoreIntegrity = true;
}

const outName = "free-form-table.json";
writeJson(path.join(DIST, outName), contribution);
writeJson(path.join(CONTRIB, outName), contribution);

console.log(`wrote ${path.join(DIST, outName)}`);
console.log(`CDN base: ${CDN_BASE}`);
console.log("Upload ONLY the JSON file to SAC (no ZIP).");
