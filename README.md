# Free-Form Table (SAC Custom Widget)

Brand-new SAP Analytics Cloud custom widget table with **free-form interleaved dimension and measure columns**. Built from scratch for [Abdwarwar/New-SAC-Table](https://github.com/Abdwarwar/New-SAC-Table) — not based on the abandoned SacTable project.

## What it does

- Uses honest SAC Optimized Story `dataBindings` (`tableData` + dimension / measure feeds).
- **Hierarchy drill-down:** bind dimensions in order (e.g. Sector → Department → Commitment). Click ▶ on a sector to expand departments underneath; click a department to expand commitments. Parent rows show rolled-up measure totals.
- Stores measure/column display order as an ordered **slot list** in the `columnLayout` property.
- **Export** in the header: **Excel (.xlsx)** and **PDF** (no JSON/CSV).
- Ships a polished business-dashboard table chrome (header, sticky headers, grid, footer).

## Upload to SAC (JSON only — no ZIP)

1. Download **`dist/free-form-table.json`** (standalone contribution file).
2. In SAC: **Stories → Custom Widgets → Create** → select that `.json` file only.
3. Do **not** upload a ZIP. Web component JS is loaded from HTTPS (jsDelivr → this repo’s `dist/` files).

Exact uploadable path in this repo:

```text
dist/free-form-table.json
```

## Quick test in a story

1. Optimized Story → insert **Free-Form Table**.
2. Builder → bind a model → add several dimensions and measures.
3. Click **Layout** on the widget → reorder slots (interleave a dimension between measures) → **Apply**.
4. Confirm column order matches the slot list and dimension cells merge when values repeat.

Full checklist: [docs/sac-test-checklist.md](docs/sac-test-checklist.md)  
Ordering model: [docs/ordering-model.md](docs/ordering-model.md)

## Develop

```bash
npm run build     # dist JS + CDN contribution JSON (JSON-only SAC upload)
npm run package   # also builds dist/free-form-table.zip for SAC ZIP upload
```

Optional env vars:

- `SAC_WIDGET_REPO` (default `Abdwarwar/New-SAC-Table`)
- `SAC_WIDGET_REF` (default `main`) — git ref used in jsDelivr URLs inside the contribution JSON

## Layout

```text
contribution/free-form-table.template.json  # source metadata (relative URLs)
contribution/free-form-table.json           # built contribution (HTTPS URLs)
dist/free-form-table.json                   # ← JSON-only SAC upload
dist/free-form-table.zip                    # ← optional SAC ZIP (JS + styling + JSON)
dist/free-form-table.js                     # main web component
dist/free-form-table-styling.js             # styling panel
src/                                        # editable sources
docs/                                       # ordering model + test steps
scripts/build.js                            # copies src → dist, writes CDN JSON
scripts/package-widget.sh                   # builds dist/free-form-table.zip
```

Filenames stay `free-form-table.*` (widget id `com.abdwarwar.sac.freeformtable`). There is no `sac-table-widget.zip` alias — that name belonged to the abandoned SacTable project.

## Widget id

`com.abdwarwar.sac.freeformtable` · v1.0.0
