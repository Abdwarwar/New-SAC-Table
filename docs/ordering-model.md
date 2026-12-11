# Ordering model — free-form dimension / measure slots

## Problem

SAC custom-widget `dataBindings` expose **two feeds**:

| Feed id | Type | Runtime aliases |
| --- | --- | --- |
| `dimensions` | `dimension` | `dimensions_0`, `dimensions_1`, … |
| `measures` | `mainStructureMember` | `measures_0`, `measures_1`, … |

The Builder can order members **within** each feed, but the binding itself does not define a single interleaved axis. A fixed “all dimensions, then all measures” table cannot express:

`measure, measure, dimension, measure, measure`

## Solution: `columnLayout` slot sequence

Property **`columnLayout`** (string) stores a JSON array of **slots**. Each slot points at one bound alias:

```json
[
  { "kind": "measure", "alias": "measures_0", "label": "Sales" },
  { "kind": "measure", "alias": "measures_1", "label": "Cost" },
  { "kind": "dimension", "alias": "dimensions_0", "label": "Region" },
  { "kind": "measure", "alias": "measures_2", "label": "Quantity" },
  { "kind": "measure", "alias": "measures_3", "label": "Margin" }
]
```

### How it is applied

1. Read `this.tableData.data` + `this.tableData.metadata` (SAC ResultSet-shaped payload).
2. Resolve the effective slot list:
   - If `columnLayout` is non-empty → use that order (drop missing aliases; append newly bound aliases at the end).
   - If empty → **auto**: all `dimensions_*` in feed order, then all `measures_*`.
3. Render one table column per slot, in array order.
4. When `mergeDimensionCells` is true, adjacent rows with the same dimension member get `rowSpan` merge on that dimension column (including a dimension sitting between measure blocks).

### How the user sets order

| Surface | Role |
| --- | --- |
| Default SAC Builder | Bind model + choose members for the two feeds (kept — no custom builder replaces it) |
| In-widget **Layout** button | Live ↑↓ reorder of bound slots → writes `columnLayout` |
| Styling panel | Paste / edit `columnLayout` JSON; clear for auto |
| Script | `setColumnLayout(json)`, `getColumnLayout()`, `resetColumnLayout()`, `getBoundAliases()` |

### Contribution binding (honest SAC API)

```json
"dataBindings": {
  "tableData": {
    "feeds": [
      { "id": "dimensions", "type": "dimension" },
      { "id": "measures", "type": "mainStructureMember" }
    ]
  }
}
```

Feeds supply members; **`columnLayout` supplies display order**. That separation is intentional and matches what the Custom Widget SDK can express today.
