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
      .hdr-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .export-wrap {
        position: relative;
      }

      .export-menu {
        display: none;
        position: absolute;
        top: calc(100% + 6px);
        right: 0;
        min-width: 168px;
        padding: 6px;
        background: #fff;
        border: 1px solid var(--fft-border-strong);
        border-radius: 8px;
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.18);
        z-index: 30;
      }

      .export-menu.open { display: block; }

      .export-menu button {
        appearance: none;
        display: block;
        width: 100%;
        text-align: left;
        border: none;
        background: transparent;
        color: #0f172a;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
        padding: 8px 10px;
        cursor: pointer;
      }

      .export-menu button:hover { background: #eff6ff; color: #1d4ed8; }
      .export-menu .hint {
        display: block;
        margin-top: 2px;
        font-size: 10px;
        font-weight: 500;
        color: #64748b;
      }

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

      td.tree {
        text-align: left;
        font-weight: 500;
        color: var(--fft-dim-text);
        background: var(--fft-dim-bg);
        white-space: nowrap;
        min-width: 220px;
      }

      tr.tree-level-0 td.tree { font-weight: 650; color: #0f172a; }
      tr.tree-level-1 td.tree { color: #1e293b; }
      tr.tree-level-2 td.tree { font-weight: 500; color: #334155; }
      tr.tree-parent td { background: #f8fafc; }
      tr.tree-parent:hover td { background: var(--fft-row-hover); }

      .tree-cell {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 20px;
      }

      .tree-toggle {
        appearance: none;
        width: 20px;
        height: 20px;
        border: 1px solid var(--fft-border-strong);
        border-radius: 4px;
        background: #fff;
        color: #1e293b;
        font-size: 11px;
        font-weight: 700;
        line-height: 1;
        cursor: pointer;
        padding: 0;
        flex: 0 0 20px;
      }

      .tree-toggle:hover { background: #eff6ff; border-color: #93c5fd; color: #1d4ed8; }
      .tree-toggle.leaf {
        border-color: transparent;
        background: transparent;
        cursor: default;
        color: transparent;
      }

      .tree-label { overflow: hidden; text-overflow: ellipsis; }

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
          <div class="export-wrap">
            <button type="button" class="hdr-btn" id="exportBtn" disabled>Export</button>
            <div class="export-menu" id="exportMenu" role="menu">
              <button type="button" id="exportExcel" role="menuitem">
                Excel (.xlsx)
                <span class="hint">Opens in Microsoft Excel</span>
              </button>
              <button type="button" id="exportPdf" role="menuitem">
                PDF
                <span class="hint">Printable table document</span>
              </button>
            </div>
          </div>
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

  function exportCellValue(row, alias, kind) {
    const cell = row && row[alias];
    if (!cell) return "";
    if (kind === "measure") {
      if (cell.raw != null && cell.raw !== "") return cell.raw;
      if (cell.formatted != null) return cell.formatted;
      return "";
    }
    if (cell.label != null && cell.label !== "") return cell.label;
    if (cell.id != null) return cell.id;
    return "";
  }

  function slugify(value) {
    return (
      String(value || "free-form-table")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 48) || "free-form-table"
    );
  }

  function downloadBlob(filename, data, mime) {
    const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  /* --- minimal CRC32 + ZIP (store) for .xlsx --- */
  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i += 1) {
      let c = i;
      for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function utf8Encode(str) {
    return new TextEncoder().encode(str);
  }

  function u16(n) {
    return new Uint8Array([n & 0xff, (n >>> 8) & 0xff]);
  }

  function u32(n) {
    return new Uint8Array([n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, (n >>> 24) & 0xff]);
  }

  function concatBytes(parts) {
    let len = 0;
    parts.forEach((p) => {
      len += p.length;
    });
    const out = new Uint8Array(len);
    let offset = 0;
    parts.forEach((p) => {
      out.set(p, offset);
      offset += p.length;
    });
    return out;
  }

  function zipStore(files) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    files.forEach((file) => {
      const nameBytes = utf8Encode(file.name);
      const data = typeof file.data === "string" ? utf8Encode(file.data) : file.data;
      const crc = crc32(data);
      const local = concatBytes([
        u32(0x04034b50),
        u16(20),
        u16(0),
        u16(0),
        u16(0),
        u16(0),
        u32(crc),
        u32(data.length),
        u32(data.length),
        u16(nameBytes.length),
        u16(0),
        nameBytes,
        data,
      ]);
      const central = concatBytes([
        u32(0x02014b50),
        u16(20),
        u16(20),
        u16(0),
        u16(0),
        u16(0),
        u16(0),
        u32(crc),
        u32(data.length),
        u32(data.length),
        u16(nameBytes.length),
        u16(0),
        u16(0),
        u16(0),
        u16(0),
        u32(0),
        u32(offset),
        nameBytes,
      ]);
      localParts.push(local);
      centralParts.push(central);
      offset += local.length;
    });
    const centralDir = concatBytes(centralParts);
    const end = concatBytes([
      u32(0x06054b50),
      u16(0),
      u16(0),
      u16(files.length),
      u16(files.length),
      u32(centralDir.length),
      u32(offset),
      u16(0),
    ]);
    return concatBytes(localParts.concat([centralDir, end]));
  }

  function xmlEscape(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function colLetters(index) {
    let n = index + 1;
    let s = "";
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function buildXlsxBytes(headers, matrix) {
    const sheetRows = [];
    const allRows = [headers].concat(matrix);
    allRows.forEach((row, rIdx) => {
      const cells = row
        .map((value, cIdx) => {
          const ref = `${colLetters(cIdx)}${rIdx + 1}`;
          if (typeof value === "number" && Number.isFinite(value)) {
            return `<c r="${ref}"><v>${value}</v></c>`;
          }
          return `<c r="${ref}" t="inlineStr"><is><t>${xmlEscape(value == null ? "" : value)}</t></is></c>`;
        })
        .join("");
      sheetRows.push(`<row r="${rIdx + 1}">${cells}</row>`);
    });
    const sheetXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
      `<sheetData>${sheetRows.join("")}</sheetData></worksheet>`;
    const workbookXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ` +
      `xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
      `<sheets><sheet name="Table" sheetId="1" r:id="rId1"/></sheets></workbook>`;
    const relsXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
      `</Relationships>`;
    const wbRelsXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
      `</Relationships>`;
    const contentTypes =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
      `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
      `<Default Extension="xml" ContentType="application/xml"/>` +
      `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
      `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
      `</Types>`;
    return zipStore([
      { name: "[Content_Types].xml", data: contentTypes },
      { name: "_rels/.rels", data: relsXml },
      { name: "xl/workbook.xml", data: workbookXml },
      { name: "xl/_rels/workbook.xml.rels", data: wbRelsXml },
      { name: "xl/worksheets/sheet1.xml", data: sheetXml },
    ]);
  }

  function pdfEscape(text) {
    return String(text == null ? "" : text)
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)")
      .replace(/[^\x20-\x7E]/g, "?");
  }

  function buildPdfBytes(title, headers, matrix) {
    const pageWidth = 842; // landscape A4
    const pageHeight = 595;
    const margin = 36;
    const fontSize = 9;
    const lineHeight = 14;
    const usableWidth = pageWidth - margin * 2;
    const colCount = Math.max(headers.length, 1);
    const colWidth = usableWidth / colCount;
    const rowsPerPage = Math.max(1, Math.floor((pageHeight - margin * 2 - 40) / lineHeight) - 1);

    const pages = [];
    const body = matrix.slice();
    if (!body.length) body.push(headers.map(() => ""));
    for (let start = 0; start < body.length; start += rowsPerPage) {
      pages.push(body.slice(start, start + rowsPerPage));
    }

    const objects = [];
    function addObj(content) {
      objects.push(content);
      return objects.length;
    }

    const fontId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
    const pageIds = [];
    const contentIds = [];

    pages.forEach((pageRows, pageIndex) => {
      const lines = [];
      lines.push("BT");
      lines.push(`/F1 11 Tf`);
      lines.push(`1 0 0 1 ${margin} ${pageHeight - margin - 12} Tm`);
      lines.push(`(${pdfEscape(title)} — page ${pageIndex + 1}/${pages.length}) Tj`);
      lines.push("ET");

      const drawRow = (row, y, bold) => {
        lines.push("BT");
        lines.push(`/F1 ${fontSize} Tf`);
        row.forEach((cell, cIdx) => {
          const x = margin + cIdx * colWidth + 2;
          const text = String(cell == null ? "" : cell);
          const clipped = text.length > 42 ? text.slice(0, 41) + "…" : text;
          lines.push(`1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm`);
          lines.push(`(${pdfEscape(clipped)}) Tj`);
        });
        lines.push("ET");
        if (bold) {
          lines.push(`${margin} ${y - 3} m ${pageWidth - margin} ${y - 3} l S`);
        }
      };

      let y = pageHeight - margin - 36;
      lines.push("0.7 0.7 0.7 RG");
      lines.push("0.4 w");
      drawRow(headers, y, true);
      y -= lineHeight;
      lines.push("0 0 0 rg");
      pageRows.forEach((row) => {
        drawRow(row, y, false);
        y -= lineHeight;
      });

      const stream = lines.join("\n");
      const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      contentIds.push(contentId);
      const pageId = addObj(
        `<< /Type /Page /Parent 0 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] ` +
          `/Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    });

    const kids = pageIds.map((id) => `${id} 0 R`).join(" ");
    const pagesId = addObj(`<< /Type /Pages /Count ${pageIds.length} /Kids [${kids}] >>`);
    // Patch parent refs in page objects
    pageIds.forEach((id) => {
      objects[id - 1] = objects[id - 1].replace("/Parent 0 0 R", `/Parent ${pagesId} 0 R`);
    });
    const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((body, idx) => {
      offsets.push(pdf.length);
      pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
    });
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i <= objects.length; i += 1) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\n`;
    pdf += `startxref\n${xrefPos}\n%%EOF`;
    return utf8Encode(pdf);
  }

  function collectExportGrid(widget) {
    const payload = bindingPayload(widget);
    if (!payload || !Array.isArray(payload.data)) return null;
    const metadata = payload.metadata || {};
    const layout = resolveLayout(widget, metadata);
    if (!layout.length) return null;
    const headers = layout.map((s) => s.label || s.alias);
    const matrix = payload.data.map((row) =>
      layout.map((slot) => {
        const value = exportCellValue(row, slot.alias, slot.kind);
        if (slot.kind === "measure" && typeof value === "number") return value;
        if (slot.kind === "measure" && value !== "" && value != null && !Number.isNaN(Number(value))) {
          const num = Number(value);
          return Number.isFinite(num) ? num : String(value);
        }
        return value == null ? "" : String(value);
      })
    );
    return {
      title: widget._props.widgetTitle || "Free-Form Table",
      headers,
      matrix,
      rowCount: matrix.length,
      colCount: headers.length,
    };
  }

  function memberMeta(row, alias) {
    const cell = row && row[alias];
    if (!cell) return { id: "", label: "—" };
    return {
      id: String(cell.id != null ? cell.id : cell.label != null ? cell.label : ""),
      label: String(cell.label != null && cell.label !== "" ? cell.label : cell.id != null ? cell.id : "—"),
    };
  }

  function measureRaw(row, alias) {
    const cell = row && row[alias];
    if (!cell || cell.raw == null || cell.raw === "") return null;
    const num = Number(cell.raw);
    return Number.isFinite(num) ? num : null;
  }

  /**
   * Build Sector → Department → Commitment style tree from ordered dimension slots.
   * Dimension feed/layout order defines levels (first dim = top).
   */
  function buildDimTree(rows, dimSlots, measureSlots) {
    const root = { children: new Map(), level: -1, path: "" };
    rows.forEach((row) => {
      let node = root;
      const pathParts = [];
      dimSlots.forEach((slot, level) => {
        const meta = memberMeta(row, slot.alias);
        pathParts.push(meta.id || meta.label);
        const path = pathParts.join("||");
        if (!node.children.has(path)) {
          node.children.set(path, {
            path,
            level,
            alias: slot.alias,
            dimLabel: slot.label || slot.alias,
            id: meta.id,
            label: meta.label,
            children: new Map(),
            leafRows: [],
            totals: {},
          });
        }
        node = node.children.get(path);
        if (level === dimSlots.length - 1) node.leafRows.push(row);
      });
    });

    function rollup(node) {
      const kids = Array.from(node.children.values());
      kids.forEach(rollup);
      measureSlots.forEach((m) => {
        let sum = 0;
        let seen = false;
        if (kids.length) {
          kids.forEach((child) => {
            if (typeof child.totals[m.alias] === "number") {
              sum += child.totals[m.alias];
              seen = true;
            }
          });
        } else {
          node.leafRows.forEach((row) => {
            const raw = measureRaw(row, m.alias);
            if (raw != null) {
              sum += raw;
              seen = true;
            }
          });
        }
        node.totals[m.alias] = seen ? sum : null;
      });
      node.childList = kids;
    }

    Array.from(root.children.values()).forEach(rollup);
    return Array.from(root.children.values());
  }

  function flattenTree(nodes, expanded) {
    const out = [];
    function walk(list) {
      list.forEach((node) => {
        const hasChildren = !!(node.childList && node.childList.length);
        const isOpen = expanded.has(node.path);
        out.push({ node, hasChildren, isOpen });
        if (hasChildren && isOpen) walk(node.childList);
      });
    }
    walk(nodes);
    return out;
  }

  function formatTotal(value) {
    if (value == null || !Number.isFinite(value)) return "—";
    return value.toLocaleString(undefined, { maximumFractionDigits: 2 });
  }

  function namePdf(title) {
    return `${slugify(title)}.pdf`;
  }

  function sampleLeaf(node) {
    if (node.leafRows && node.leafRows.length) return node.leafRows[0];
    if (node.childList && node.childList.length) return sampleLeaf(node.childList[0]);
    return null;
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
        hierarchyMode: true,
      };
      this._draftSlots = [];
      this._expanded = new Set();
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
      this._exportBtn = this._root.getElementById("exportBtn");
      this._exportMenu = this._root.getElementById("exportMenu");
      this._renderScheduled = false;

      this._root.getElementById("layoutBtn").addEventListener("click", () => {
        this._closeExportMenu();
        this._openDrawer();
      });
      this._root.getElementById("closeDrawer").addEventListener("click", () => this._closeDrawer());
      this._backdrop.addEventListener("click", () => this._closeDrawer());
      this._root.getElementById("applyLayout").addEventListener("click", () => this._applyDraft());
      this._root.getElementById("resetLayout").addEventListener("click", () => {
        this.resetColumnLayout();
        this._closeDrawer();
      });
      this._exportBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._closeDrawer();
        this._exportMenu.classList.toggle("open");
      });
      this._root.getElementById("exportExcel").addEventListener("click", () => {
        this._closeExportMenu();
        this.exportExcel();
      });
      this._root.getElementById("exportPdf").addEventListener("click", () => {
        this._closeExportMenu();
        this.exportPdf();
      });
      this._root.addEventListener("click", (e) => {
        if (!e.target.closest(".export-wrap")) this._closeExportMenu();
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

    exportExcel() {
      const grid = collectExportGrid(this);
      if (!grid) {
        this._statusEl.textContent = "Nothing to export — bind data first";
        return false;
      }
      const bytes = buildXlsxBytes(grid.headers, grid.matrix);
      const name = `${slugify(grid.title)}.xlsx`;
      downloadBlob(
        name,
        bytes,
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      this._statusEl.textContent = `Exported Excel (${grid.rowCount} rows)`;
      this.dispatchEvent(new CustomEvent("onExported", { detail: { format: "xlsx", rows: grid.rowCount } }));
      return true;
    }

    exportPdf() {
      const grid = collectExportGrid(this);
      if (!grid) {
        this._statusEl.textContent = "Nothing to export — bind data first";
        return false;
      }
      const bytes = buildPdfBytes(grid.title, grid.headers, grid.matrix);
      downloadBlob(namePdf(grid.title), bytes, "application/pdf");
      this._statusEl.textContent = `Exported PDF (${grid.rowCount} rows)`;
      this.dispatchEvent(new CustomEvent("onExported", { detail: { format: "pdf", rows: grid.rowCount } }));
      return true;
    }

    expandAll() {
      const payload = bindingPayload(this);
      if (!payload) return false;
      const metadata = payload.metadata || {};
      const layout = resolveLayout(this, metadata);
      const dimSlots = layout.filter((s) => s.kind === "dimension");
      const measureSlots = layout.filter((s) => s.kind === "measure");
      if (dimSlots.length < 2) return false;
      const tree = buildDimTree(payload.data, dimSlots, measureSlots);
      const add = (nodes) => {
        nodes.forEach((n) => {
          if (n.childList && n.childList.length) {
            this._expanded.add(n.path);
            add(n.childList);
          }
        });
      };
      add(tree);
      this._scheduleRender();
      return true;
    }

    collapseAll() {
      this._expanded.clear();
      this._scheduleRender();
      return true;
    }

    _closeExportMenu() {
      this._exportMenu.classList.remove("open");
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
        this._exportBtn.disabled = true;
        this._closeExportMenu();
        this._badgesEl.innerHTML = "";
        this._layoutChipEl.textContent = "";
        this._statusEl.textContent = "Waiting for data binding…";
        this._bodyEl.innerHTML = `
          <div class="empty">
            <p class="empty-title">Bind a model to get started</p>
            <p class="empty-text">
              Open the Builder panel, add Sector → Department → Commitment style dimensions
              (in that order), plus measures. Click a sector row to expand departments, then commitments.
              Use <strong>Export</strong> for Excel or PDF.
            </p>
          </div>`;
        return;
      }

      const metadata = payload.metadata || {};
      const rows = payload.data;
      const layout = resolveLayout(this, metadata);

      if (!layout.length) {
        this._exportBtn.disabled = true;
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

      this._exportBtn.disabled = false;
      const dimSlots = layout.filter((s) => s.kind === "dimension");
      const measureSlots = layout.filter((s) => s.kind === "measure");
      const custom = !!safeParseLayout(this._props.columnLayout);
      const hierarchyOn = this._props.hierarchyMode !== false && dimSlots.length >= 2;

      this._badgesEl.innerHTML = `
        <span class="badge"><strong>${rows.length}</strong> rows</span>
        <span class="badge"><strong>${dimSlots.length}</strong> dims</span>
        <span class="badge"><strong>${measureSlots.length}</strong> measures</span>
        <span class="badge">${hierarchyOn ? "Hierarchy" : custom ? "Custom order" : "Flat"}</span>
      `;

      this._layoutChipEl.textContent = hierarchyOn
        ? dimSlots.map((s) => s.label || s.alias).join(" → ") +
          (measureSlots.length
            ? " · " + measureSlots.map((s) => s.label || s.alias).join(", ")
            : "")
        : layout.map((s) => `${s.kind === "dimension" ? "D" : "M"}:${s.label || s.alias}`).join(" → ");

      this._statusEl.textContent = hierarchyOn
        ? "Drill-down hierarchy: click ▶ to expand Sector → Department → Commitment"
        : custom
          ? "Rendering with custom columnLayout slots"
          : "Rendering flat table (enable hierarchy when 2+ dimensions are bound)";

      if (hierarchyOn) {
        this._renderHierarchy(rows, dimSlots, measureSlots);
        return;
      }
      this._renderFlat(rows, layout);
    }

    _renderHierarchy(rows, dimSlots, measureSlots) {
      const showRownum = !!this._props.showRowNumbers;
      const tree = buildDimTree(rows, dimSlots, measureSlots);
      const visible = flattenTree(tree, this._expanded);

      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");
      if (showRownum) {
        const th = document.createElement("th");
        th.className = "rownum";
        th.textContent = "#";
        headRow.appendChild(th);
      }
      const treeTh = document.createElement("th");
      treeTh.className = "dimension";
      treeTh.textContent = dimSlots.map((s) => s.label || s.alias).join(" / ");
      headRow.appendChild(treeTh);
      measureSlots.forEach((slot) => {
        const th = document.createElement("th");
        th.className = "measure";
        th.textContent = slot.label || slot.alias;
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);

      const tbody = document.createElement("tbody");
      visible.forEach((item, index) => {
        const { node, hasChildren, isOpen } = item;
        const tr = document.createElement("tr");
        tr.className = `tree-level-${node.level}` + (hasChildren ? " tree-parent" : "");
        if (showRownum) {
          const td = document.createElement("td");
          td.className = "rownum";
          td.textContent = String(index + 1);
          tr.appendChild(td);
        }

        const treeTd = document.createElement("td");
        treeTd.className = "tree";
        const wrap = document.createElement("div");
        wrap.className = "tree-cell";
        wrap.style.paddingLeft = `${node.level * 18}px`;
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "tree-toggle" + (hasChildren ? "" : " leaf");
        toggle.textContent = hasChildren ? (isOpen ? "▼" : "▶") : "•";
        toggle.setAttribute("aria-label", hasChildren ? (isOpen ? "Collapse" : "Expand") : "Leaf");
        if (hasChildren) {
          toggle.addEventListener("click", () => {
            if (this._expanded.has(node.path)) this._expanded.delete(node.path);
            else this._expanded.add(node.path);
            this._scheduleRender();
          });
        }
        const label = document.createElement("span");
        label.className = "tree-label";
        label.textContent = node.label;
        label.title = `${node.dimLabel}: ${node.label}`;
        wrap.appendChild(toggle);
        wrap.appendChild(label);
        treeTd.appendChild(wrap);
        tr.appendChild(treeTd);

        const leaf = sampleLeaf(node);
        measureSlots.forEach((slot) => {
          const td = document.createElement("td");
          td.className = "measure";
          if (hasChildren || !leaf) {
            td.textContent = formatTotal(node.totals[slot.alias]);
          } else {
            td.textContent = cellLabel(leaf, slot.alias, "measure");
          }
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

    _renderFlat(rows, layout) {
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
