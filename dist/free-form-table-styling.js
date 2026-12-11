(function () {
  "use strict";

  const TEMPLATE = document.createElement("template");
  TEMPLATE.innerHTML = `
    <style>
      :host {
        display: block;
        font-family: "IBM Plex Sans", "Segoe UI", "Helvetica Neue", sans-serif;
        color: #0f172a;
      }
      * { box-sizing: border-box; }
      .panel { padding: 12px 10px 16px; background: #f8fafc; }
      h3 { margin: 0 0 8px; font-size: 13px; font-weight: 650; }
      h4 {
        margin: 14px 0 6px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #64748b;
      }
      label {
        display: block;
        font-size: 11px;
        font-weight: 600;
        color: #475569;
        margin: 0 0 4px;
      }
      input[type="text"], textarea {
        width: 100%;
        padding: 8px 10px;
        border: 1px solid #e2e8f0;
        border-radius: 6px;
        font-size: 12px;
        margin-bottom: 10px;
        background: #fff;
        font-family: inherit;
      }
      textarea {
        min-height: 120px;
        font-family: "IBM Plex Mono", Menlo, monospace;
        font-size: 10.5px;
        line-height: 1.4;
        resize: vertical;
      }
      .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 0;
        border-bottom: 1px solid #e2e8f0;
        font-size: 12px;
      }
      button {
        appearance: none;
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #0f172a;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
        padding: 8px 12px;
        cursor: pointer;
        width: 100%;
        margin-top: 6px;
      }
      button.primary {
        background: #1d4ed8;
        border-color: #1d4ed8;
        color: #fff;
      }
      button:hover { filter: brightness(1.03); }
      .hint { margin: 8px 0 0; font-size: 11px; color: #64748b; line-height: 1.45; }
      code {
        font-family: "IBM Plex Mono", Menlo, monospace;
        font-size: 10.5px;
        background: #eef2ff;
        color: #1e3a8a;
        padding: 1px 4px;
        border-radius: 3px;
      }
      .example {
        margin: 0 0 8px;
        padding: 8px 10px;
        background: #fff;
        border: 1px dashed #cbd5e1;
        border-radius: 6px;
        font-family: "IBM Plex Mono", Menlo, monospace;
        font-size: 10px;
        color: #334155;
        white-space: pre-wrap;
      }
    </style>
    <div class="panel">
      <h3>Free-Form Table</h3>

      <h4>Appearance</h4>
      <label for="title">Header title</label>
      <input id="title" type="text" />
      <div class="row">
        <span>Hierarchy drill-down (2+ dimensions)</span>
        <input id="hierarchy" type="checkbox" />
      </div>
      <div class="row">
        <span>Merge repeated dimension cells (flat)</span>
        <input id="merge" type="checkbox" />
      </div>
      <div class="row">
        <span>Show row numbers</span>
        <input id="rownum" type="checkbox" />
      </div>
      <div class="row">
        <span>Compact rows</span>
        <input id="compact" type="checkbox" />
      </div>

      <h4>Column layout (free-form order)</h4>
      <p class="hint" style="margin-top:0;margin-bottom:8px;">
        JSON array of slots. Interleave <code>dimension</code> and <code>measure</code>
        aliases from the binding (<code>dimensions_0</code>, <code>measures_1</code>, …).
        Leave empty for auto order (all dimensions, then all measures).
      </p>
      <div class="example">[
  {"kind":"measure","alias":"measures_0"},
  {"kind":"measure","alias":"measures_1"},
  {"kind":"dimension","alias":"dimensions_0"},
  {"kind":"measure","alias":"measures_2"},
  {"kind":"measure","alias":"measures_3"}
]</div>
      <label for="layout">columnLayout</label>
      <textarea id="layout" spellcheck="false"></textarea>

      <button type="button" class="primary" id="apply">Apply</button>
      <button type="button" id="clearLayout">Clear layout (use auto order)</button>
      <p class="hint">
        Prefer the in-widget <strong>Layout</strong> button after binding — it lists live aliases
        and supports ↑↓ reordering without hand-editing JSON.
      </p>
    </div>
  `;

  class FreeFormTableStyling extends HTMLElement {
    constructor() {
      super();
      this._props = {
        widgetTitle: "Free-Form Table",
        columnLayout: "",
        hierarchyMode: true,
        mergeDimensionCells: true,
        showRowNumbers: false,
        compactRows: false,
      };
      this._root = this.attachShadow({ mode: "open" });
      this._root.appendChild(TEMPLATE.content.cloneNode(true));
      this._title = this._root.getElementById("title");
      this._hierarchy = this._root.getElementById("hierarchy");
      this._merge = this._root.getElementById("merge");
      this._rownum = this._root.getElementById("rownum");
      this._compact = this._root.getElementById("compact");
      this._layout = this._root.getElementById("layout");
      this._root.getElementById("apply").addEventListener("click", () => this._submit(false));
      this._root.getElementById("clearLayout").addEventListener("click", () => this._submit(true));
    }

    onCustomWidgetBeforeUpdate(changed) {
      this._props = Object.assign({}, this._props, changed);
    }

    onCustomWidgetAfterUpdate(_changed) {
      this._title.value = this._props.widgetTitle || "";
      this._hierarchy.checked = this._props.hierarchyMode !== false;
      this._merge.checked = this._props.mergeDimensionCells !== false;
      this._rownum.checked = !!this._props.showRowNumbers;
      this._compact.checked = !!this._props.compactRows;
      this._layout.value = this._props.columnLayout || "";
    }

    _submit(clearLayout) {
      let columnLayout = clearLayout ? "" : String(this._layout.value || "").trim();
      if (!clearLayout && columnLayout) {
        try {
          const parsed = JSON.parse(columnLayout);
          if (!Array.isArray(parsed)) throw new Error("not array");
          columnLayout = JSON.stringify(parsed);
        } catch (_e) {
          this._layout.style.borderColor = "#dc2626";
          return;
        }
      }
      this._layout.style.borderColor = "#e2e8f0";
      const properties = {
        widgetTitle: this._title.value,
        hierarchyMode: this._hierarchy.checked,
        mergeDimensionCells: this._merge.checked,
        showRowNumbers: this._rownum.checked,
        compactRows: this._compact.checked,
        columnLayout,
      };
      this._props = Object.assign({}, this._props, properties);
      this._layout.value = columnLayout;
      this.dispatchEvent(
        new CustomEvent("propertiesChanged", {
          detail: { properties },
        })
      );
    }
  }

  customElements.define("com-abdwarwar-sac-freeform-table-styling", FreeFormTableStyling);
})();
