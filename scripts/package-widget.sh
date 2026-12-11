#!/usr/bin/env bash
# Package Free-Form Table resources for SAC ZIP upload.
# Output: dist/free-form-table.zip containing:
#   free-form-table.js
#   free-form-table-styling.js
#   free-form-table.json  (relative /file.js URLs for SAC hosting)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

# Keep CDN contribution JSON on the current PR/branch unless overridden.
if [[ -z "${SAC_WIDGET_REF:-}" ]]; then
  SAC_WIDGET_REF="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo main)"
fi
export SAC_WIDGET_REF
export SAC_WIDGET_REPO="${SAC_WIDGET_REPO:-Abdwarwar/New-SAC-Table}"

echo "==> build (CDN JSON for JSON-only upload, ref=$SAC_WIDGET_REF)"
node scripts/build.js

DIST="$ROOT/dist"
ZIP_DIR="$DIST/.zip-stage"
ZIP_NAME="free-form-table.zip"
ZIP_PATH="$DIST/$ZIP_NAME"

rm -rf "$ZIP_DIR"
mkdir -p "$ZIP_DIR"

# ZIP upload requires relative resource URLs (leading slash), not CDN URLs.
# The zip-stage JSON is separate from dist/free-form-table.json (CDN).
node -e '
const fs = require("fs");
const path = require("path");
const root = process.argv[1];
const template = JSON.parse(
  fs.readFileSync(path.join(root, "contribution/free-form-table.template.json"), "utf8")
);
for (const wc of template.webcomponents) {
  const name = path.basename(String(wc.url).replace(/^\//, ""));
  wc.url = "/" + name;
  wc.integrity = "";
  wc.ignoreIntegrity = true;
}
const out = path.join(root, "dist/.zip-stage/free-form-table.json");
fs.writeFileSync(out, JSON.stringify(template, null, 2) + "\n");
console.log("wrote zip-stage JSON with relative URLs");
' "$ROOT"

cp "$DIST/free-form-table.js" "$ZIP_DIR/free-form-table.js"
cp "$DIST/free-form-table-styling.js" "$ZIP_DIR/free-form-table-styling.js"

rm -f "$ZIP_PATH"
(
  cd "$ZIP_DIR"
  zip -9 -q "$ZIP_PATH" free-form-table.js free-form-table-styling.js free-form-table.json
)

rm -rf "$ZIP_DIR"

echo "==> packaged $ZIP_PATH"
unzip -l "$ZIP_PATH"
ls -lh "$ZIP_PATH"
echo "==> dist/free-form-table.json remains CDN (JSON-only upload):"
node -e 'const j=require("./dist/free-form-table.json"); j.webcomponents.forEach(w=>console.log(w.url));'
