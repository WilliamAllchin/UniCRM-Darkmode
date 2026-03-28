(() => {
  const CSS_ID = 'unicrm-darkmode-styles';
  const SHADOW_STYLE_ID = 'unicrm-dm-shadow';
  let darkModeEnabled = false;

  // ── Styles injected into every shadow root ──────────────────────────────
  // CSS variables set via :host propagate to child components.
  // Direct property overrides handle elements that don't use variables.
  const SHADOW_STYLE = `
    :host {
      --lwc-brandHeader: #0d1b2a;
      --lwc-brandLightActive: #1e3a5f;
      --lwc-brandPrimaryTransparent10: rgba(30, 58, 95, 0.3);
      --lwc-colorBackground: #1a1a2e;
      --lwc-colorBackgroundAlt: #16213e;
      --lwc-colorBackgroundRowHover: #1e3a5f;
      --lwc-colorBorder: #1e3a5f;
      --lwc-colorText: #e0e0e0;
      --lwc-colorTextDefault: #e0e0e0;
      --lwc-colorTextLabel: #a0a8b8;
      --lwc-colorTextPlaceholder: #556677;
      --lwc-colorTextLink: #5a9fd4;
      --lwc-colorBorderInput: #2a4a6b;
      --lwc-inputColorBackground: #0f2036;
      --lwc-inputBorderColor: #2a4a6b;
      --lwc-inputTextColor: #e0e0e0;
      --lwc-formElementColor: #e0e0e0;
      --lwc-formLabelColor: #a0a8b8;
      --lwc-cardColorBackground: #16213e;
      --lwc-cardHeaderColor: #e0e0e0;
      --slds-g-color-surface-1: #16213e;
      --slds-g-color-surface-2: #1a1a2e;
      --slds-g-color-neutral-base-100: #16213e;
      --slds-g-color-neutral-base-95: #1a1a2e;
      --slds-g-color-neutral-base-10: #e0e0e0;
      --slds-g-color-on-surface-1: #e0e0e0;
      --slds-g-color-border-1: #1e3a5f;
      --slds-g-color-brand-base-90: #1e3a5f;
      --slds-g-color-brand-base-95: #162032;
      --sds-c-input-color-background: #0f2036;
      --slds-c-input-color-background: #0f2036;
      --sds-c-input-color-border: #2a4a6b;
      --slds-c-input-color-border: #2a4a6b;
      --sds-c-input-text-color: #e0e0e0;
      --sds-c-card-color-background: #16213e;
      --slds-c-card-color-background: #16213e;
      background-color: transparent;
    }
    /* ── Reset white host backgrounds on known LWC containers ── */
    records-base-record-form, records-lwc-record-layout,
    records-lwc-highlights-panel, support-lwc-related-record,
    runtime_platform_actions-lwc-quick-action-layout,
    lst-related-list-single-container, lst-related-list-single-aura-wrapper,
    force-highlights-panel, force-record-layout-section,
    flexipage-record-home-template-desktop, flexipage-component2,
    force-placeholder2 { background-color: transparent !important; }
    /* ── Inputs ── */
    input, textarea, select,
    .slds-input, .slds-textarea, .slds-select,
    .slds-combobox__input {
      background-color: #0f2036 !important;
      border-color: #2a4a6b !important;
      color: #e0e0e0 !important;
    }
    input:focus, textarea:focus, select:focus,
    .slds-input:focus, .slds-textarea:focus {
      border-color: #5a9fd4 !important;
      box-shadow: 0 0 0 1px #5a9fd4 !important;
      outline: none;
    }
    input::placeholder, textarea::placeholder {
      color: #556677 !important;
    }
    /* ── Form elements & borders ── */
    label, .slds-form-element__label { color: #a0a8b8 !important; }
    .slds-form-element__static, .slds-form-element__control { color: #e0e0e0 !important; }
    .slds-form-element, .slds-form-element__control,
    .slds-form__item, .slds-form__row { border-color: #1e3a5f !important; }
    .slds-form-element { border-bottom-color: #2a4a6b !important; }
    /* ── Page header (enquiry highlights panel) ── */
    .highlights, .slds-page-header, .slds-page-header_record-home,
    .slds-page-header__row { background-color: #16213e !important; border-color: #1e3a5f !important; }
    .slds-page-header__detail-row { background-color: #16213e !important; border-color: #1e3a5f !important; }
    /* ── Field label & value text ── */
    .slds-text-title, .slds-text-title_caps,
    .slds-text-heading--label { color: #a0a8b8 !important; }
    .entityNameTitle, .entityNameTitleText { color: #e0e0e0 !important; }
    .fieldComponent, .slds-text-body--regular { color: #c0ccd8 !important; }
    /* ── Cards ── */
    .slds-card, .slds-card__header, .slds-card__body, .slds-card__footer,
    .slds-box {
      background-color: #16213e !important;
      border-color: #1e3a5f !important;
      color: #e0e0e0 !important;
    }
    /* ── Buttons ── */
    .slds-button:not(.slds-button_brand):not(.slds-button--brand):not(.slds-button_icon),
    .uiButton {
      background-color: #162032 !important;
      border-color: #2a4a6b !important;
      color: #c0ccd8 !important;
    }
    .slds-button_brand, .slds-button--brand {
      background-color: #1e3a5f !important;
      border-color: #2a6abf !important;
      color: #e0e0e0 !important;
    }
    /* ── Theme overrides ── */
    [class*="slds-theme_default"],
    [class*="slds-theme_shade"] { background-color: #16213e !important; color: #e0e0e0 !important; }
    /* ── Tabs ── */
    .slds-tabs_default__nav, .slds-tabs--default__nav {
      background-color: #16213e !important; border-bottom-color: #1e3a5f !important;
    }
    .slds-tabs_default__item, .slds-tabs--default__item { color: #a0a8b8 !important; }
    .slds-tabs_default__item.slds-is-active, .slds-tabs--default__item.slds-is-active {
      border-bottom-color: #5a9fd4 !important; color: #e0e0e0 !important;
    }
    .slds-tabs_default__content, .slds-tabs--default__content { background-color: #16213e !important; }
    /* ── Dropdowns ── */
    .slds-dropdown, .slds-dropdown__list { background-color: #16213e !important; border-color: #1e3a5f !important; }
    .slds-dropdown__item a, .slds-listbox__item { color: #c0ccd8 !important; }
    .slds-dropdown__item:hover, .slds-listbox__option:hover { background-color: #1e3a5f !important; }
    /* ── Aura feed components (Chatter, History) ── */
    .cuf-entityLinkId, .entityLinkHover, .forceChatterEntityLink { color: #5a9fd4 !important; }
    .cuf-rsFieldValue, .uiOutputText, .cuf-additionalActorLink { color: #c0ccd8 !important; }
    .cuf-feedback { background-color: #1a2a3a !important; }
    /* ── Pills ── */
    .slds-pill, .slds-pill_link {
      background-color: #1e3a5f !important;
      border-color: #2a4a6b !important;
      color: #c0ccd8 !important;
    }
    /* ── File upload ── */
    .slds-file-selector__body, .slds-file-selector__body--integrated {
      background-color: #162032 !important;
      border-color: #2a4a6b !important;
      color: #a0a8b8 !important;
    }
    /* ── Omni-Channel status widget ── */
    .widget2StatusContainer, .widget2StatusGrid { background-color: #0d1b2a !important; color: #a0a8b8 !important; }
    /* ── Tables ── */
    .slds-table, .slds-table tbody td, .slds-table tbody tr {
      background-color: #16213e !important; border-color: #1e3a5f !important; color: #e0e0e0 !important;
    }
    .slds-table thead th, .slds-cell-fixed { background-color: #0d1b2a !important; color: #a0a8b8 !important; }
    /* ── Icons ── */
    .slds-icon { fill: #8899aa !important; }
    a { color: #5a9fd4 !important; }
    /* ── Scrollbars ── */
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: #0d1b2a; }
    ::-webkit-scrollbar-thumb {
      background-color: #1e3a5f;
      border-radius: 4px;
      border: 2px solid #0d1b2a;
    }
    /* ── Search assistant dialog — right help panel shadow interior ── */
    /* DevTools: DIV.assistant-dialog-help-panel inside SEARCH_DIALOG-ASSISTANT-DIALOG-HELP-PANEL */
    .assistant-dialog-help-panel, .assistant-dialog-help-panel__child {
      background-color: #16213e !important;
      color: #e0e0e0 !important;
    }
    /* ── Global search typeahead panel ── */
    .forceSearchBar, .forceSearch, .forceGlobalSearch, .globalSearchTypeahead,
    .forceSearchDesktop, .searchResults, .search-results, .slds-search-box__list,
    .autocompleteList, [class*="globalSearch"], [class*="GlobalSearch"],
    [class*="searchResult"] {
      background-color: #16213e !important;
      border-color: #1e3a5f !important;
      color: #e0e0e0 !important;
    }
    .forceGlobalSearchHelp, .forceSearchHelp, [class*="searchHelp"],
    [class*="SearchHelp"], [class*="SearchSuggestion"], [class*="searchSuggestion"],
    .searchAssistance, .forceSearchAssistanceDesktop {
      background-color: #16213e !important;
      color: #e0e0e0 !important;
      border-left-color: #1e3a5f !important;
    }
    /* ── Home page dashboard grid layout ── */
    .dashboard, .grid-layout,
    .grid-layout-header, .grid-layout-header > div, .grid-layout-header > div > div,
    .grid-layout-body, .grid-layout-body > div, .grid-layout-body > div > div {
      background-color: #16213e !important;
      color: #e0e0e0 !important;
      border-color: #1e3a5f !important;
      --slds-g-color-neutral-base-100: #16213e;
      --slds-g-color-neutral-base-95: #1a1a2e;
    }
    /* ── App navigation / context bar flyout dropdown ── */
    .oneNavMenu, .forceAppNavMenu,
    .slds-context-bar__dropdown, .contextBarDropdown,
    .slds-dropdown_length-with-icon-7 {
      background-color: #16213e !important;
      border-color: #1e3a5f !important;
      box-shadow: 0 4px 16px rgba(0,0,0,0.5) !important;
    }
    .navItem, .navLink, .forceAppNavItem,
    .slds-nav-vertical__item, .slds-nav-vertical__action,
    .forceAppNavMenu a, .oneNavMenu a, .oneNavMenu li {
      background-color: #16213e !important;
      color: #c0ccd8 !important;
    }
    .navItem:hover, .navLink:hover, .forceAppNavItem:hover,
    .slds-nav-vertical__action:hover, .forceAppNavMenu a:hover,
    .navItem.slds-is-active, .navItem[aria-selected="true"],
    li.slds-has-focus, li:hover, .slds-has-focus > a,
    li:hover > a, .slds-is-selected, li.slds-is-active {
      background-color: #1e3a5f !important;
      color: #e0e0e0 !important;
    }
    /* ── App branding / Monash logo rectangle ── */
    .slds-icon-waffle_container, .appLauncherTrigger,
    .slds-global-header__item--branding, .branding,
    .slds-global-header__item:first-child {
      background-color: #0a0a1a !important;
    }
  `;

  // ── Shadow DOM injection ─────────────────────────────────────────────────
  // adoptedStyleSheets: the CSS string is parsed exactly once into a shared
  // CSSStyleSheet object, then referenced (not copied) by every shadow root.
  // This is faster than creating a <style> element per shadow root and avoids
  // DOM manipulation entirely. Removal is a single array filter.

  let _adoptedSheet = null;
  let _shadowStylesActive = false;
  let injectedRoots = new WeakSet();

  function getAdoptedSheet() {
    if (!_adoptedSheet) {
      _adoptedSheet = new CSSStyleSheet();
      _adoptedSheet.replaceSync(SHADOW_STYLE);
    }
    return _adoptedSheet;
  }

  function injectIntoShadowRoot(shadowRoot) {
    if (injectedRoots.has(shadowRoot)) return;
    injectedRoots.add(shadowRoot);
    try {
      const sheet = getAdoptedSheet();
      shadowRoot.adoptedStyleSheets = [...shadowRoot.adoptedStyleSheets, sheet];
    } catch (_) {}
  }

  function walkShadowRoots(root, action) {
    try {
      root.querySelectorAll('*').forEach(el => {
        if (el.shadowRoot) {
          action(el.shadowRoot);
          walkShadowRoots(el.shadowRoot, action);
        }
      });
    } catch (_) {}
  }

  function applyShadowStyles() {
    // Restore sheet content if cleared by removeShadowStyles, then walk for any new roots
    if (!_shadowStylesActive) {
      getAdoptedSheet().replaceSync(SHADOW_STYLE);
      _shadowStylesActive = true;
    }
    walkShadowRoots(document, injectIntoShadowRoot);
  }

  function removeShadowStyles() {
    // Clear the shared sheet — all shadow roots that hold a reference see it empty instantly.
    // No DOM walk needed. injectedRoots is preserved so re-enable skips already-injected roots.
    if (_adoptedSheet) {
      _adoptedSheet.replaceSync('');
      _shadowStylesActive = false;
    }
  }

  // ── Stylesheet injection (light DOM rules) ───────────────────────────────
  // TWO mechanisms run in parallel:
  //
  // 1. <link> element — loads immediately, covers the initial render.
  //
  // 2. document.adoptedStyleSheets — per the CSS spec these are appended
  //    AFTER all linked/inline author stylesheets in the cascade, so they
  //    beat Salesforce's dynamically-added component styles even when both
  //    sides use !important at equal specificity. This is what makes the
  //    home-page dashboard (and other lazily-loaded pages) work.

  function injectStylesheet() {
    if (document.getElementById(CSS_ID)) return;
    const link = document.createElement('link');
    link.id = CSS_ID;
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = chrome.runtime.getURL('styles/darkmode.css');
    document.head.appendChild(link);
  }

  let _docSheet = null;

  function injectDocumentAdoptedStylesheet() {
    if (_docSheet) return;
    _docSheet = new CSSStyleSheet();
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, _docSheet];
    fetch(chrome.runtime.getURL('styles/darkmode.css'))
      .then(r => r.text())
      .then(css => _docSheet.replaceSync(css))
      .catch(() => {}); // <link> fallback still active if fetch fails
  }

  // ── Root CSS variable overrides ──────────────────────────────────────────
  // Salesforce sets --lwc-brandHeader and other tokens at :root via stylesheets.
  // Inline styles on document.documentElement always beat stylesheet rules,
  // so this is the only reliable way to override them for shadow DOM components.

  const ROOT_VARS = {
    '--lwc-brandHeader': '#0d1b2a',
    '--lwc-brandLightActive': '#1e3a5f',
    '--lwc-brandPrimaryTransparent10': 'rgba(30, 58, 95, 0.3)',
    '--lwc-colorBackgroundRowHover': '#1e3a5f',
    '--lwc-colorBackground': '#1a1a2e',
    '--lwc-colorBackgroundAlt': '#16213e',
    '--lwc-colorBorder': '#1e3a5f',
    '--lwc-colorText': '#e0e0e0',
    '--lwc-colorTextDefault': '#e0e0e0',
    '--lwc-colorTextLabel': '#a0a8b8',
    '--lwc-colorTextPlaceholder': '#556677',
    '--lwc-colorTextLink': '#5a9fd4',
    '--lwc-colorBorderInput': '#2a4a6b',
    '--lwc-colorBackgroundInput': '#0f2036',
    '--lwc-inputColorBackground': '#0f2036',
    '--lwc-inputBorderColor': '#2a4a6b',
    '--lwc-inputTextColor': '#e0e0e0',
    '--lwc-formElementColor': '#e0e0e0',
    '--lwc-formLabelColor': '#a0a8b8',
    '--lwc-cardColorBackground': '#16213e',
    '--lwc-cardHeaderColor': '#e0e0e0',
    '--slds-g-color-surface-1': '#16213e',
    '--slds-g-color-surface-2': '#1a1a2e',
    '--slds-g-color-surface-inverse': '#0d1b2a',
    '--slds-g-color-neutral-base-100': '#16213e',
    '--slds-g-color-neutral-base-95': '#1a1a2e',
    '--slds-g-color-neutral-base-10': '#e0e0e0',
    '--slds-g-color-on-surface-1': '#e0e0e0',
    '--slds-g-color-border-1': '#1e3a5f',
    '--slds-g-color-brand-base-90': '#1e3a5f',
    '--slds-g-color-brand-base-95': '#162032',
    '--sds-c-input-color-background': '#0f2036',
    '--slds-c-input-color-background': '#0f2036',
    '--sds-c-card-color-background': '#16213e',
    '--slds-c-card-color-background': '#16213e',
  };

  function applyRootVariables(enabled) {
    const root = document.documentElement;
    if (enabled) {
      Object.entries(ROOT_VARS).forEach(([k, v]) => root.style.setProperty(k, v));
    } else {
      Object.keys(ROOT_VARS).forEach(k => root.style.removeProperty(k));
    }
  }

  // ── Toggle ───────────────────────────────────────────────────────────────

  function applyDarkMode(enabled) {
    darkModeEnabled = enabled;
    applyRootVariables(enabled);
    if (enabled) {
      document.body.classList.add('dark-mode');
      applyShadowStyles();
    } else {
      document.body.classList.remove('dark-mode');
      removeShadowStyles();
    }
  }

  // ── Init ─────────────────────────────────────────────────────────────────

  injectStylesheet();
  injectDocumentAdoptedStylesheet();

  chrome.storage.sync.get({ darkMode: false }, (result) => {
    applyDarkMode(result.darkMode);
  });

  // ── Message listener (popup toggle) ─────────────────────────────────────

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === 'TOGGLE_DARK_MODE') {
      applyDarkMode(message.enabled);
      chrome.storage.sync.set({ darkMode: message.enabled });
      sendResponse({ success: true });
    }
  });

  // ── MutationObserver: catch Salesforce re-renders stripping body class ───

  new MutationObserver(() => {
    if (darkModeEnabled && !document.body.classList.contains('dark-mode')) {
      document.body.classList.add('dark-mode');
    }
    if (!document.getElementById(CSS_ID)) injectStylesheet();
    // Keep the document adopted sheet present after any full-DOM replacement
    if (_docSheet && !document.adoptedStyleSheets.includes(_docSheet)) {
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, _docSheet];
    }
  }).observe(document.documentElement, { childList: true, subtree: false });

  new MutationObserver(() => {
    if (darkModeEnabled && !document.body.classList.contains('dark-mode')) {
      document.body.classList.add('dark-mode');
    }
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // ── MutationObserver: inject into newly added shadow roots ───────────────
  // Salesforce SPA navigation triggers hundreds of DOM mutations per navigation.
  // Processing each one synchronously blocks the main thread. Instead, collect
  // added nodes and process them all in a single requestAnimationFrame — one
  // batch per frame at most, regardless of how many mutations fire.

  let _pendingNodes = [];
  let _rafScheduled = false;

  function processPendingNodes() {
    _rafScheduled = false;
    if (!darkModeEnabled) { _pendingNodes = []; return; }
    const nodes = _pendingNodes;
    _pendingNodes = [];
    nodes.forEach(node => {
      // Check the node's own shadow root, walking its nested shadow roots recursively
      if (node.shadowRoot) {
        injectIntoShadowRoot(node.shadowRoot);
        walkShadowRoots(node.shadowRoot, injectIntoShadowRoot);
      }
      // Check light-DOM descendants — WeakSet dedup makes already-injected roots instant no-ops
      if (node.querySelectorAll) {
        node.querySelectorAll('*').forEach(el => {
          if (el.shadowRoot) injectIntoShadowRoot(el.shadowRoot);
          // walkShadowRoots not needed here: MutationObserver catches children inside shadow roots
        });
      }
    });
  }

  new MutationObserver((mutations) => {
    if (!darkModeEnabled) return;
    let hasNew = false;
    mutations.forEach(m => {
      m.addedNodes.forEach(node => {
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        _pendingNodes.push(node);
        hasNew = true;
      });
    });
    if (hasNew && !_rafScheduled) {
      _rafScheduled = true;
      requestAnimationFrame(processPendingNodes);
    }
  }).observe(document.body, { childList: true, subtree: true });

  // ── Periodic re-injection for late-attaching shadow roots ────────────────
  // Catches any shadow roots that attached after the rAF-batched observer fired.
  // Reduced from 10×1500ms to 4×2500ms — the batched observer covers most cases.
  let _reinjCount = 0;
  const _reinjTimer = setInterval(() => {
    if (darkModeEnabled) applyShadowStyles();
    if (++_reinjCount >= 4) clearInterval(_reinjTimer);
  }, 2500);
})();
