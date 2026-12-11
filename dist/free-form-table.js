(function () {
  "use strict";

  const TEMPLATE = document.createElement("template");
  TEMPLATE.innerHTML = `
    <style>
      :host {
        display: block;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        font-family: "IBM Plex Sans", "Segoe UI", "Helvetica Neue", sans-serif;
        color: var(--fft-text, #0f172a);
        --fft-bg: #f8fafc;
        --fft-surface: #ffffff;
        --fft-border: #e2e8f0;
        --fft-border-strong: #cbd5e1;
        --fft-row-alt: #f1f5f9;
        --fft-row-hover: #e8eef7;
        --fft-dim-bg: #f8fafc;
        --fft-dim-text: #334155;
        --fft-measure-text: #0f172a;
        --fft-accent: #1d4ed8;
        --fft-accent-soft: #dbeafe;
        --fft-muted: #64748b;
        --fft-footer-bg: #f1f5f9;
        --fft-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), 0 8px 24px rgba(15, 23, 42, 0.04);
        --fft-radius: 10px;
        --fft-cell-pad-y: 10px;
        --fft-cell-pad-x: 14px;
      }

      :host([data-compact="true"]) {
        --fft-cell-pad-y: 6px;
        --fft-cell-pad-x: 10px;
      }

      * { box-sizing: border-box; }

      .shell {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 160px;
        background: linear-gradient(180deg, #eef2f7 0%, var(--fft-bg) 48px);
        border: 1px solid var(--fft-border-strong);
        border-radius: var(--fft-radius);
        box-shadow: var(--fft-shadow);
        overflow: hidden;
        position: relative;
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 16px;
        background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #1e3a5f 100%);
        color: #f8fafc;
        border-bottom: 1px solid rgba(148, 163, 184, 0.35);
      }

      .header-left {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }

      .title {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0.02em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .subtitle {
        margin: 0;
        font-size: 11px;
        color: #94a3b8;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      .header-right {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        justify-content: flex-end;
      }

      .badges {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        justify-content: flex-end;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.03em;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(148, 163, 184, 0.35);
        color: #e2e8f0;
        white-space: nowrap;
      }

      .badge strong {
        color: #93c5fd;
        font-weight: 700;
      }

      .hdr-btn {
        appearance: none;
        border: 1px solid rgba(148, 163, 184, 0.45);
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        border-radius: 6px;
        font-size: 11px;
        font-weight: 650;
        padding: 6px 10px;
        cursor: pointer;
        letter-spacing: 0.02em;
      }

      .hdr-btn:hover { background: rgba(255, 255, 255, 0.14); }

      .body {
        flex: 1;
        overflow: auto;
        background: var(--fft-surface);
        position: relative;
      }

      .body::-webkit-scrollbar { width: 10px; height: 10px; }
      .body::-webkit-scrollbar-thumb {
        background: #cbd5e1;
        border-radius: 8px;
        border: 2px solid var(--fft-surface);
      }
      .body::-webkit-scrollbar-track { background: transparent; }

      table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        table-layout: auto;
        font-size: 12.5px;
        line-height: 1.35;
      }

      thead th {
        position: sticky;
        top: 0;
        z-index: 2;
        background: #f8fafc;
        color: #334155;
        font-weight: 650;
        font-size: 11px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        text-align: left;
        padding: 11px var(--fft-cell-pad-x);
        border-bottom: 1px solid var(--fft-border-strong);
        border-right: 1px solid var(--fft-border);
        white-space: nowrap;
        box-shadow: 0 1px 0 rgba(15, 23, 42, 0.04);
      }

      thead th.measure {
        text-align: right;
        background: linear-gradient(180deg, #eff6ff 0%, #f8fafc 100%);
        color: #1e40af;
      }

      thead th.dimension {
        background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
      }

      thead th.rownum {
        width: 44px;
        text-align: center;
        color: var(--fft-muted);
      }

      thead th:last-child { border-right: none; }

      tbody td {
        padding: var(--fft-cell-pad-y) var(--fft-cell-pad-x);
        border-bottom: 1px solid var(--fft-border);
        border-right: 1px solid var(--fft-border);
        vertical-align: middle;
        background: var(--fft-surface);
      }

      tbody td:last-child { border-right: none; }
      tbody tr:last-child td { border-bottom: none; }

      tbody tr:nth-child(even) td:not(.dim-merged) {
        background: var(--fft-row-alt);
      }

      tbody tr:hover td:not(.dim-merged) {
        background: var(--fft-row-hover);
      }

      td.dimension {
        color: var(--fft-dim-text);
        background: var(--fft-dim-bg);
        font-weight: 500;
        border-right: 1px solid var(--fft-border-strong);
      }

      td.dim-merged {
        background: var(--fft-dim-bg);
        border-bottom-color: var(--fft-border);
        box-shadow: inset -1px 0 0 var(--fft-border-strong);
      }

      td.measure {
        text-align: right;
        font-variant-numeric: tabular-nums;
        font-feature-settings: "tnum" 1;
        color: var(--fft-measure-text);
      }

      td.rownum {
        text-align: center;
        color: var(--fft-muted);
        font-size: 11px;
        width: 44px;
        background: #f8fafc;
      }

      .empty, .error {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 180px;
        padding: 32px 24px;
        text-align: center;
        color: var(--fft-muted);
      }

      .empty-title {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        color: #334155;
      }

      .empty-text {
        margin: 0;
        max-width: 420px;
        font-size: 12.5px;
        line-height: 1.5;
      }

      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 8px 16px;
        background: var(--fft-footer-bg);
        border-top: 1px solid var(--fft-border);
        color: var(--fft-muted);
        font-size: 11px;
      }

      .footer-left, .footer-right {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--fft-accent);
        box-shadow: 0 0 0 3px var(--fft-accent-soft);
      }

      .layout-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-family: "IBM Plex Mono", "SFMono-Regular", Menlo, monospace;
        font-size: 10px;
        color: #475569;
      }

      .drawer-backdrop {
        position: absolute;
        inset: 0;
        background: rgba(15, 23, 42, 0.28);
        z-index: 20;
        display: none;
      }

      .drawer-backdrop.open { display: block; }

      .drawer {
        position: absolute;
        top: 0;
        right: 0;
        width: min(360px, 92%);
        height: 100%;
        background: #fff;
        border-left: 1px solid var(--fft-border-strong);
        box-shadow: -12px 0 32px rgba(15, 23, 42, 0.12);
        z-index: 21;
        display: none;
        flex-direction: column;
      }

      .drawer.open { display: flex; }

      .drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 16px;
        border-bottom: 1px solid var(--fft-border);
        background: #f8fafc;
      }

      .drawer-header h2 {
        margin: 0;
        font-size: 13px;
        font-weight: 650;
      }

      .drawer-body {
        flex: 1;
        overflow: auto;
        padding: 12px 14px 16px;
      }

      .drawer-help {
        margin: 0 0 12px;
        font-size: 11.5px;
        line-height: 1.45;
        color: var(--fft-muted);
      }

      .slot-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .slot-row {
        display: grid;
        grid-template-columns: 54px 1fr auto;
        gap: 8px;
        align-items: center;
        padding: 8px 10px;
        border: 1px solid var(--fft-border);
        border-radius: 6px;
        background: #fff;
      }

      .slot-row.dimension { border-left: 3px solid #64748b; }
      .slot-row.measure { border-left: 3px solid #1d4ed8; }

      .slot-kind {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--fft-muted);
      }

      .slot-label {
        font-size: 12px;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .slot-alias {
        display: block;
        font-size: 10px;
        color: var(--fft-muted);
        font-family: "IBM Plex Mono", Menlo, monospace;
      }

      .slot-actions { display: flex; gap: 4px; }

      .slot-actions button, .drawer-footer button, .icon-btn {
        appearance: none;
        border: 1px solid var(--fft-border);
        background: #fff;
        color: #0f172a;
        border-radius: 5px;
        font-size: 11px;
        font-weight: 600;
        padding: 5px 8px;
        cursor: pointer;
      }

      .slot-actions button:disabled { opacity: 0.35; cursor: default; }

      .drawer-footer {
        display: flex;
        gap: 8px;
        padding: 12px 14px;
        border-top: 1px solid var(--fft-border);
        background: #f8fafc;
      }

      .drawer-footer button {
        flex: 1;
        padding: 8px 10px;
      }

      .drawer-footer .primary {
        background: var(--fft-accent);
        border-color: var(--fft-accent);
        color: #fff;
      }

      .icon-btn { padding: 4px 8px; }
    </style>
    <div class="shell" part="shell">
      <header class="header" part="header">
        <div class="header-left">
          <h1 class="title" id="title">Free-Form Table</h1>
          <p class="subtitle">Ordered dimension &amp; measure slots</p>
        </div>
        <div class="header-right">
          <div class="badges" id="badges"></div>
          <button type="button" class="hdr-btn" id="layoutBtn">Layout</button>
        </div>
      </header>
      <div class="body" id="body" part="body"></div>
      <footer class="footer" part="footer">
        <div class="footer-left">
          <span class="dot" aria-hidden="true"></span>
          <span id="status">Waiting for data binding…</span>
        </div>
        <div class="footer-right">
          <span class="layout-chip" id="layoutChip"></span>
        </div>
      </footer>
      <div class="drawer-backdrop" id="backdrop"></div>
      <aside class="drawer" id="drawer" aria-label="Column layout editor">
        <div class="drawer-header">
          <h2>Column layout</h2>
          <button type="button" class="icon-btn" id="closeDrawer">Close</button>
        </div>
        <div class="drawer-body">
          <p class="drawer-help">
            Reorder with ↑ ↓. Interleave measures and dimensions freely
            (for example two measures, a dimension in the middle, then more measures).
            Dimension columns merge matching members across rows when merge is enabled.
          </p>
          <div class="slot-list" id="slotList"></div>
        </div>
        <div class="drawer-footer">
          <button type="button" id="resetLayout">Auto order</button>
          <button type="button" class="primary" id="applyLayout">Apply</button>
        </div>
      </aside>
    </div>
  `;

  function safeParseLayout(raw) {
    if (!raw || typeof raw !== "string" || !raw.trim()) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return null;
      return parsed
        .filter((s) => s && (s.kind === "dimension" || s.kind === "measure") && typeof s.alias === "string")
        .map((s) => ({ kind: s.kind, alias: s.alias, label: s.label || "" }));
    } catch (_e) {
      return null;
    }
  }

  function bindingPayload(widget) {
    // SAC injects the dataBindings key ("tableData") onto the host element.
    const payload = widget.tableData;
    return payload && typeof payload === "object" ? payload : null;
  }

  function describeFeeds(metadata) {
    const feeds = (metadata && metadata.feeds) || {};
    const dims = (feeds.dimensions && feeds.dimensions.values) || [];
    const measures = (feeds.measures && feeds.measures.values) || [];
    return { dims, measures };
  }

  function labelForAlias(metadata, alias, kind) {
    if (!metadata) return alias;
    if (kind === "dimension") {
      const d = metadata.dimensions && metadata.dimensions[alias];
      return (d && (d.description || d.id)) || alias;
    }
    const m = metadata.mainStructureMembers && metadata.mainStructureMembers[alias];
    return (m && (m.label || m.id)) || alias;
  }

  function autoLayout(metadata) {
    const { dims, measures } = describeFeeds(metadata);
    const slots = [];
    dims.forEach((alias) => {
      slots.push({ kind: "dimension", alias, label: labelForAlias(metadata, alias, "dimension") });
    });
    measures.forEach((alias) => {
      slots.push({ kind: "measure", alias, label: labelForAlias(metadata, alias, "measure") });
    });
    return slots;
  }

  function resolveLayout(widget, metadata) {
    const custom = safeParseLayout(widget._props.columnLayout);
    if (custom && custom.length) {
      const { dims, measures } = describeFeeds(metadata);
      const available = new Set([...dims, ...measures]);
      const filtered = custom
        .filter((s) => available.has(s.alias))
        .map((s) => ({
          ...s,
          label: s.label || labelForAlias(metadata, s.alias, s.kind),
        }));
      // Append any newly bound aliases not yet in the custom layout
      const used = new Set(filtered.map((s) => s.alias));
      dims.forEach((alias) => {
        if (!used.has(alias)) {
          filtered.push({ kind: "dimension", alias, label: labelForAlias(metadata, alias, "dimension") });
        }
      });
      measures.forEach((alias) => {
        if (!used.has(alias)) {
          filtered.push({ kind: "measure", alias, label: labelForAlias(metadata, alias, "measure") });
        }
      });
      return filtered;
    }
    return autoLayout(metadata);
  }

  function computeRowSpans(rows, alias) {
    const spans = new Array(rows.length).fill(0);
    let i = 0;
    while (i < rows.length) {
      const key = cellKey(rows[i], alias);
      let j = i + 1;
      while (j < rows.length && cellKey(rows[j], alias) === key) j += 1;
      spans[i] = j - i;
      for (let k = i + 1; k < j; k += 1) spans[k] = -1;
      i = j;
    }
    return spans;
  }

  function cellKey(row, alias) {
    const cell = row && row[alias];
    if (!cell) return "";
    return String(cell.id != null ? cell.id : cell.label != null ? cell.label : "");
  }

  function cellLabel(row, alias, kind) {
    const cell = row && row[alias];
    if (!cell) return "—";
    if (kind === "measure") {
      if (cell.formatted != null && cell.formatted !== "") return String(cell.formatted);
      if (cell.raw == null) return "—";
      return String(cell.raw);
    }
    if (cell.label != null && cell.label !== "") return String(cell.label);
    if (cell.id != null) return String(cell.id);
    return "—";
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  class FreeFormTable extends HTMLElement {
    constructor() {
      super();
      this._props = {
        widgetTitle: "Free-Form Table",
        columnLayout: "",
        mergeDimensionCells: true,
        showRowNumbers: false,
        compactRows: false,
      };
      this._draftSlots = [];
      this._root = this.attachShadow({ mode: "open" });
      this._root.appendChild(TEMPLATE.content.cloneNode(true));
      this._titleEl = this._root.getElementById("title");
      this._badgesEl = this._root.getElementById("badges");
      this._bodyEl = this._root.getElementById("body");
      this._statusEl = this._root.getElementById("status");
      this._layoutChipEl = this._root.getElementById("layoutChip");
      this._backdrop = this._root.getElementById("backdrop");
      this._drawer = this._root.getElementById("drawer");
      this._slotList = this._root.getElementById("slotList");
      this._renderScheduled = false;

      this._root.getElementById("layoutBtn").addEventListener("click", () => this._openDrawer());
      this._root.getElementById("closeDrawer").addEventListener("click", () => this._closeDrawer());
      this._backdrop.addEventListener("click", () => this._closeDrawer());
      this._root.getElementById("applyLayout").addEventListener("click", () => this._applyDraft());
      this._root.getElementById("resetLayout").addEventListener("click", () => {
        this.resetColumnLayout();
        this._closeDrawer();
      });
    }

    connectedCallback() {
      this._scheduleRender();
      if (!this._dataWatch) {
        this._dataWatch = setInterval(() => {
          const payload = bindingPayload(this);
          const serialized = payload
            ? JSON.stringify(payload.metadata || null) + ":" + (payload.data ? payload.data.length : 0)
            : "";
          if (serialized !== this._lastDataSig) {
            this._lastDataSig = serialized;
            this._scheduleRender();
          }
        }, 400);
      }
    }

    disconnectedCallback() {
      if (this._dataWatch) {
        clearInterval(this._dataWatch);
        this._dataWatch = null;
      }
    }

    onCustomWidgetBeforeUpdate(changed) {
      this._props = Object.assign({}, this._props, changed);
    }

    onCustomWidgetAfterUpdate(_changed) {
      this.setAttribute("data-compact", this._props.compactRows ? "true" : "false");
      this._scheduleRender();
    }

    onCustomWidgetResize(_width, _height) {}

    getColumnLayout() {
      const payload = bindingPayload(this);
      const metadata = payload && payload.metadata;
      return JSON.stringify(resolveLayout(this, metadata || {}));
    }

    setColumnLayout(layoutJson) {
      const parsed = safeParseLayout(String(layoutJson || ""));
      if (!parsed) return false;
      this._persistLayout(JSON.stringify(parsed));
      return true;
    }

    resetColumnLayout() {
      this._persistLayout("");
      return true;
    }

    getBoundAliases() {
      const payload = bindingPayload(this);
      const metadata = (payload && payload.metadata) || {};
      const { dims, measures } = describeFeeds(metadata);
      return JSON.stringify({
        dimensions: dims.map((alias) => ({
          alias,
          label: labelForAlias(metadata, alias, "dimension"),
        })),
        measures: measures.map((alias) => ({
          alias,
          label: labelForAlias(metadata, alias, "measure"),
        })),
      });
    }

    _persistLayout(json) {
      this._props.columnLayout = json;
      this.dispatchEvent(
        new CustomEvent("propertiesChanged", {
          detail: { properties: { columnLayout: json } },
        })
      );
      this.dispatchEvent(new Event("onLayoutChanged"));
      this._scheduleRender();
    }

    _openDrawer() {
      const payload = bindingPayload(this);
      const metadata = (payload && payload.metadata) || {};
      this._draftSlots = resolveLayout(this, metadata).map((s) => ({ ...s }));
      this._paintDrawer();
      this._backdrop.classList.add("open");
      this._drawer.classList.add("open");
    }

    _closeDrawer() {
      this._backdrop.classList.remove("open");
      this._drawer.classList.remove("open");
    }

    _paintDrawer() {
      this._slotList.innerHTML = "";
      if (!this._draftSlots.length) {
        const empty = document.createElement("div");
        empty.style.cssText = "font-size:12px;color:#64748b;padding:8px 2px;";
        empty.textContent = "Bind dimensions and measures in the Builder panel first.";
        this._slotList.appendChild(empty);
        return;
      }
      this._draftSlots.forEach((slot, index) => {
        const row = document.createElement("div");
        row.className = `slot-row ${slot.kind}`;
        row.innerHTML = `
          <div class="slot-kind">${slot.kind === "dimension" ? "Dim" : "Meas"}</div>
          <div>
            <div class="slot-label">${escapeHtml(slot.label || slot.alias)}</div>
            <span class="slot-alias">${escapeHtml(slot.alias)}</span>
          </div>
          <div class="slot-actions"></div>
        `;
        const actions = row.querySelector(".slot-actions");
        const up = document.createElement("button");
        up.type = "button";
        up.textContent = "↑";
        up.disabled = index === 0;
        up.addEventListener("click", () => {
          if (index === 0) return;
          const tmp = this._draftSlots[index - 1];
          this._draftSlots[index - 1] = this._draftSlots[index];
          this._draftSlots[index] = tmp;
          this._paintDrawer();
        });
        const down = document.createElement("button");
        down.type = "button";
        down.textContent = "↓";
        down.disabled = index === this._draftSlots.length - 1;
        down.addEventListener("click", () => {
          if (index >= this._draftSlots.length - 1) return;
          const tmp = this._draftSlots[index + 1];
          this._draftSlots[index + 1] = this._draftSlots[index];
          this._draftSlots[index] = tmp;
          this._paintDrawer();
        });
        actions.appendChild(up);
        actions.appendChild(down);
        this._slotList.appendChild(row);
      });
    }

    _applyDraft() {
      const json = JSON.stringify(
        this._draftSlots.map((s) => ({ kind: s.kind, alias: s.alias, label: s.label || "" }))
      );
      this._persistLayout(json);
      this._closeDrawer();
    }

    _scheduleRender() {
      if (this._renderScheduled) return;
      this._renderScheduled = true;
      queueMicrotask(() => {
        this._renderScheduled = false;
        this._render();
      });
    }

    _render() {
      const title = this._props.widgetTitle || "Free-Form Table";
      this._titleEl.textContent = title;

      const payload = bindingPayload(this);
      if (!payload || !Array.isArray(payload.data)) {
        this._badgesEl.innerHTML = "";
        this._layoutChipEl.textContent = "";
        this._statusEl.textContent = "Waiting for data binding…";
        this._bodyEl.innerHTML = `
          <div class="empty">
            <p class="empty-title">Bind a model to get started</p>
            <p class="empty-text">
              Open the Builder panel, choose a model, add dimensions and measures,
              then click <strong>Layout</strong> to interleave column order freely.
            </p>
          </div>`;
        return;
      }

      const metadata = payload.metadata || {};
      const rows = payload.data;
      const layout = resolveLayout(this, metadata);

      if (!layout.length) {
        this._badgesEl.innerHTML = "";
        this._layoutChipEl.textContent = "";
        this._statusEl.textContent = "No columns bound";
        this._bodyEl.innerHTML = `
          <div class="empty">
            <p class="empty-title">No dimensions or measures yet</p>
            <p class="empty-text">Add at least one dimension or measure in the Builder feeds.</p>
          </div>`;
        return;
      }

      const dimCount = layout.filter((s) => s.kind === "dimension").length;
      const measureCount = layout.filter((s) => s.kind === "measure").length;
      const custom = !!safeParseLayout(this._props.columnLayout);

      this._badgesEl.innerHTML = `
        <span class="badge"><strong>${rows.length}</strong> rows</span>
        <span class="badge"><strong>${dimCount}</strong> dims</span>
        <span class="badge"><strong>${measureCount}</strong> measures</span>
        <span class="badge">${custom ? "Custom order" : "Auto order"}</span>
      `;

      this._layoutChipEl.textContent = layout
        .map((s) => `${s.kind === "dimension" ? "D" : "M"}:${s.label || s.alias}`)
        .join(" → ");

      this._statusEl.textContent = custom
        ? "Rendering with custom columnLayout slots"
        : "Rendering with auto layout (dimensions then measures)";

      const merge = this._props.mergeDimensionCells !== false;
      const showRownum = !!this._props.showRowNumbers;
      const spanMap = {};
      layout.forEach((slot) => {
        if (slot.kind === "dimension" && merge) {
          spanMap[slot.alias] = computeRowSpans(rows, slot.alias);
        }
      });

      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");
      if (showRownum) {
        const th = document.createElement("th");
        th.className = "rownum";
        th.textContent = "#";
        headRow.appendChild(th);
      }
      layout.forEach((slot) => {
        const th = document.createElement("th");
        th.className = slot.kind;
        th.textContent = slot.label || slot.alias;
        th.title = `${slot.kind}: ${slot.alias}`;
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);

      const tbody = document.createElement("tbody");
      rows.forEach((row, rowIndex) => {
        const tr = document.createElement("tr");
        if (showRownum) {
          const td = document.createElement("td");
          td.className = "rownum";
          td.textContent = String(rowIndex + 1);
          tr.appendChild(td);
        }
        layout.forEach((slot) => {
          if (slot.kind === "dimension" && merge) {
            const span = spanMap[slot.alias][rowIndex];
            if (span < 0) return;
            const td = document.createElement("td");
            td.className = "dimension" + (span > 1 ? " dim-merged" : "");
            td.textContent = cellLabel(row, slot.alias, "dimension");
            if (span > 1) td.rowSpan = span;
            tr.appendChild(td);
            return;
          }
          const td = document.createElement("td");
          td.className = slot.kind;
          td.textContent = cellLabel(row, slot.alias, slot.kind);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });

      const table = document.createElement("table");
      table.appendChild(thead);
      table.appendChild(tbody);
      this._bodyEl.innerHTML = "";
      this._bodyEl.appendChild(table);
    }
  }

  customElements.define("com-abdwarwar-sac-freeform-table", FreeFormTable);
})();
