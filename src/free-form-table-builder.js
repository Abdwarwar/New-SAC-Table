(function () {
  "use strict";

  /**
   * NOTE: This file is kept for reference / optional advanced use.
   * The contribution JSON does NOT register a custom builder by default,
   * because a custom builder replaces SAC's generated Data Binding Builder
   * (model + feeds). Layout editing lives in the Styling panel and the
   * in-widget Layout editor instead.
   */
  const TEMPLATE = document.createElement("template");
  TEMPLATE.innerHTML = `
    <style>
      :host { display: block; font-family: "IBM Plex Sans", "Segoe UI", sans-serif; color: #0f172a; }
      .panel { padding: 12px; background: #f8fafc; font-size: 12px; line-height: 1.45; color: #475569; }
      code { font-family: "IBM Plex Mono", Menlo, monospace; font-size: 11px; }
    </style>
    <div class="panel">
      This optional builder is not wired in the contribution JSON.
      Use the default SAC Builder for model/feeds, the Styling panel for
      <code>columnLayout</code>, or the in-widget <strong>Layout</strong> button.
    </div>
  `;

  class FreeFormTableBuilderStub extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).appendChild(TEMPLATE.content.cloneNode(true));
    }
    onCustomWidgetBeforeUpdate() {}
    onCustomWidgetAfterUpdate() {}
  }

  customElements.define("com-abdwarwar-sac-freeform-table-builder", FreeFormTableBuilderStub);
})();
