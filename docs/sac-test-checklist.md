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

## D. Verify free-form order

1. Click **Layout** on the widget header.
2. Reorder to: measure, measure, dimension, measure, measure (or similar).
3. **Apply**.
4. Confirm column headers follow that order (dimension column sits between measure blocks).
5. Confirm repeated dimension members merge vertically when “Merge repeated dimension cells” is on (Styling panel).
6. Footer chip should show `D:` / `M:` sequence matching the layout.
7. Badge should read **Custom order**.

## E. Reset / styling

1. Layout drawer → **Auto order** (or Styling → Clear layout).
2. Confirm return to dimensions-then-measures.
3. Styling: change title, toggle row numbers / compact rows; confirm chrome updates.

## F. Script smoke (optional)

```javascript
// Analytics Designer / story script — names may vary
FreeFormTable_1.getBoundAliases();
FreeFormTable_1.setColumnLayout('[{"kind":"measure","alias":"measures_0"},{"kind":"dimension","alias":"dimensions_0"},{"kind":"measure","alias":"measures_1"}]');
FreeFormTable_1.getColumnLayout();
```
