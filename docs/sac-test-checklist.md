# SAC test checklist — Free-Form Table v1.0.0

## A. Import (JSON only)

1. Take `dist/free-form-table.json` (or the chat/artifact copy with the same contents).
2. SAC → **Stories** → **Custom Widgets** → **Create**.
3. Select the `.json` file → create.
4. Confirm **no ZIP** is requested / needed (resources are HTTPS URLs to this repo via jsDelivr).
5. If the widget fails to load scripts, confirm the repo `dist/*.js` files are public on the git ref embedded in the JSON URLs.

## B. Add to an Optimized Story

1. Create or open an **Optimized** story.
2. **Add** → **Custom Widgets** → **Free-Form Table**.
3. Resize so header / table / footer are visible.

## C. Bind data

1. Select the widget → **Builder**.
2. Choose a model with several dimensions and measures.
3. Add **at least two dimensions** and **at least four measures** (enough to interleave).
4. Confirm rows render (auto order = dimensions, then measures).

## D. Verify hierarchy drill-down

1. Bind dimensions in order: Sector, Department, Commitment (plus measures).
2. Confirm only Sector rows show initially (badge **Hierarchy**).
3. Click ▶ on a sector (e.g. “Let's See”) → departments appear underneath.
4. Click ▶ on a department → commitments appear underneath with leaf measure values.
5. Parent rows show rolled-up totals; click ▼ to collapse.

## E. Verify export

1. Click **Export** in the widget header (next to Layout).
2. Choose **Excel (.xlsx)** → file downloads and opens in Excel.
3. Choose **PDF** → PDF downloads with the table.

## F. Verify free-form measure order (optional / flat)

1. Styling: turn **Hierarchy drill-down** off for flat mode, or use Layout for measure order with hierarchy on (measures stay as columns).
2. Click **Layout** → reorder measure slots → **Apply**.

## G. Reset / styling

1. Layout drawer → **Auto order** (or Styling → Clear layout).
2. Styling: hierarchy on/off, title, row numbers / compact rows.

## H. Script smoke (optional)

```javascript
FreeFormTable_1.expandAll();
FreeFormTable_1.collapseAll();
FreeFormTable_1.exportExcel();
FreeFormTable_1.exportPdf();
```

