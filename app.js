(() => {
  'use strict';

  const ALLOWED_DOMAINS = ['dojo.tech', 'paymentsense.com'];
  const DEFAULT_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1wRVjDAn3ZZSZzAEQX6TMC3m_Z07OIW0fVVUsz8xFWjo/edit';

  const PRODUCTS = [
    {
      id: 'dojo-go',
      name: 'Dojo Go',
      hardware: 'Dojo Go / A920',
      sku: 'DOJO-A920-L920BM',
      tagline: 'Flagship portable 4G & Wi-Fi terminal with built-in thermal receipt printer.',
      svg: `<svg width="92" height="92" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="10" width="46" height="76" rx="11" fill="#132522" stroke="#00E5A3" stroke-width="2"/>
        <path d="M31 10H65V18C65 19.6569 63.6569 21 62 21H34C32.3431 21 31 19.6569 31 18V10Z" fill="#243B37"/>
        <rect x="34" y="6" width="28" height="7" rx="2" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
        <rect x="30" y="25" width="36" height="47" rx="6" fill="#071513"/>
        <circle cx="48" cy="44" r="10" stroke="#00E5A3" stroke-width="2.2"/>
        <path d="M44.5 44L47 46.5L52 41.5" stroke="#00E5A3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="37" y="60" width="22" height="4" rx="2" fill="#00E5A3" fill-opacity="0.55"/>
        <rect x="41" y="77" width="14" height="3" rx="1.5" fill="#3B544F"/>
      </svg>`
    },
    {
      id: 'dojo-max-black',
      name: 'Dojo Max (Black)',
      hardware: 'Dojo Go MAX / A920MAX',
      sku: 'DOJO-A920MAX-BLACK',
      tagline: 'Next-gen large edge-to-edge display terminal in matte obsidian black.',
      svg: `<svg width="92" height="92" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="8" width="52" height="80" rx="12" fill="#0B1312" stroke="#00E5A3" stroke-width="2.2"/>
        <rect x="26" y="14" width="44" height="64" rx="8" fill="#152421"/>
        <text x="48" y="42" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="12">dojo.</text>
        <rect x="34" y="50" width="28" height="5" rx="2.5" fill="#00E5A3"/>
        <rect x="38" y="59" width="20" height="3.5" rx="1.75" fill="#52736C"/>
        <rect x="40" y="82" width="16" height="2.5" rx="1.25" fill="#00E5A3"/>
      </svg>`
    },
    {
      id: 'dojo-max-white',
      name: 'Dojo Max (White)',
      hardware: 'Dojo Go MAX / A920MAX',
      sku: 'DOJO-A920MAX-WHITE',
      tagline: 'Next-gen large edge-to-edge display terminal in crisp ceramic white.',
      svg: `<svg width="92" height="92" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="8" width="52" height="80" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
        <rect x="26" y="14" width="44" height="64" rx="8" fill="#0F2420"/>
        <text x="48" y="42" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="12">dojo.</text>
        <rect x="34" y="50" width="28" height="5" rx="2.5" fill="#00E5A3"/>
        <rect x="38" y="59" width="20" height="3.5" rx="1.75" fill="#648780"/>
        <rect x="40" y="82" width="16" height="2.5" rx="1.25" fill="#002E27"/>
      </svg>`
    },
    {
      id: 'dojo-duo',
      name: 'Dojo Duo',
      hardware: 'Dojo Duo',
      sku: 'DOJO-DUO-MP5',
      tagline: 'A wireless reader, capable of running EPOS software and providing a physical receipt.',
      regionNote: '🇪🇸 Note: Spanish orders only (ES · € EUR)',
      svg: `<svg width="92" height="92" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="22" width="36" height="54" rx="8" fill="#182E2A" stroke="#648780" stroke-width="1.8"/>
        <rect x="18" y="27" width="28" height="38" rx="4" fill="#0A1916"/>
        <rect x="23" y="42" width="18" height="4" rx="2" fill="#00E5A3" fill-opacity="0.7"/>
        <rect x="44" y="16" width="38" height="60" rx="9" fill="#0E221E" stroke="#00E5A3" stroke-width="2"/>
        <rect x="49" y="22" width="28" height="44" rx="5" fill="#061210"/>
        <circle cx="63" cy="41" r="8" stroke="#00E5A3" stroke-width="2"/>
        <path d="M60 41L62.2 43.2L66.5 38.8" stroke="#00E5A3" stroke-width="2" stroke-linecap="round"/>
        <path d="M36 78H62" stroke="#00E5A3" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'dojo-pocket',
      name: 'Dojo Pocket',
      hardware: 'Dojo Pocket / Mobi Go V2 Pocket',
      sku: 'DOJO-POCKET-V2',
      tagline: 'Ultra-slim pocketable order & pay device built for tableside hospitality.',
      svg: `<svg width="92" height="92" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="29" y="13" width="38" height="70" rx="10" fill="#102824" stroke="#00E5A3" stroke-width="2"/>
        <rect x="33" y="19" width="30" height="54" rx="6" fill="#071513"/>
        <rect x="38" y="27" width="20" height="6" rx="3" fill="#00E5A3" fill-opacity="0.25"/>
        <rect x="38" y="37" width="20" height="14" rx="3" stroke="#00E5A3" stroke-width="1.6"/>
        <rect x="38" y="56" width="20" height="5" rx="2.5" fill="#00E5A3"/>
        <circle cx="48" cy="78" r="2" fill="#00E5A3"/>
      </svg>`
    },
    {
      id: 'dojo-wired',
      name: 'Dojo Wired',
      hardware: 'Dojo Wired / Wired',
      sku: 'A35-DOJO',
      tagline: 'Always-on countertop EPOS-integrated PIN pad with tethered power & data.',
      svg: `<svg width="92" height="92" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 16V6C48 6 58 6 62 12" stroke="#00E5A3" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="25" y="16" width="46" height="68" rx="9" fill="#132623" stroke="#00E5A3" stroke-width="2"/>
        <rect x="30" y="22" width="36" height="28" rx="4" fill="#071412"/>
        <text x="48" y="39" text-anchor="middle" fill="#00E5A3" font-family="sans-serif" font-weight="800" font-size="10">TAP / PIN</text>
        <g fill="#2C4742">
          <rect x="31" y="55" width="9" height="6" rx="1.5"/><rect x="43.5" y="55" width="9" height="6" rx="1.5"/><rect x="56" y="55" width="9" height="6" rx="1.5"/>
          <rect x="31" y="64" width="9" height="6" rx="1.5"/><rect x="43.5" y="64" width="9" height="6" rx="1.5"/><rect x="56" y="64" width="9" height="6" rx="1.5"/>
          <rect x="31" y="73" width="9" height="5" rx="1.5" fill="#EF4444"/><rect x="43.5" y="73" width="9" height="5" rx="1.5" fill="#F59E0B"/><rect x="56" y="73" width="9" height="5" rx="1.5" fill="#00E5A3"/>
        </g>
      </svg>`
    }
  ];

  // Official Dojo Office Structured B2C Address Presets across UK, ROI, Italy & Spain
  const OFFICE_PRESETS = {
    'London Office - UK': {
      countryCode: 'GB',
      street: 'Canalside Walk',
      houseNumber: '2',
      street2: 'The Brunel Building',
      postalCode: 'W2 1DG',
      city: 'London',
      company: 'DOJO - Paymentsense Limited'
    },
    'Bristol Office - UK': {
      countryCode: 'GB',
      street: 'Victoria Street',
      houseNumber: '111',
      street2: 'EQ, Floor 6',
      postalCode: 'BS1 6AX',
      city: 'Bristol',
      company: 'Dojo'
    },
    'Hull Office - UK': {
      countryCode: 'GB',
      street: 'Queen Street',
      houseNumber: 'Building 4',
      street2: 'The Dock',
      postalCode: 'HU1 1UU',
      city: 'Hull',
      company: 'Dojo'
    },
    'Belfast Office - UK': {
      countryCode: 'GB',
      street: 'Linfield Road',
      houseNumber: 'Unit 14',
      street2: 'Weavers Court, Linfield Industrial Estate',
      postalCode: 'BT12 5GH',
      city: 'Belfast',
      company: 'DOJO - Paymentsense LTD'
    },
    'Dublin Office - ROI': {
      countryCode: 'IE',
      street: 'Pearse St',
      houseNumber: 'Magennis Place',
      street2: 'Making It Work',
      postalCode: 'D02 FK76',
      city: 'Dublin 2',
      company: 'Dojo'
    },
    'Milan Office - Italy': {
      countryCode: 'IT',
      street: 'Bastioni di Porta Nuova',
      houseNumber: '21',
      street2: 'Spaces',
      postalCode: '20121',
      city: 'Milano',
      company: 'Dojo'
    },
    'Madrid Office - Spain': {
      countryCode: 'ES',
      street: 'Calle de María de Molina',
      houseNumber: '39',
      street2: '4ª Planta',
      postalCode: '28006',
      city: 'Madrid',
      company: 'Dojo'
    },
    'Barcelona Office - Spain': {
      countryCode: 'ES',
      street: 'Carrer de Pere IV',
      houseNumber: '64',
      street2: '4th floor Cloudworks Pere IV',
      postalCode: '08005',
      city: 'Barcelona',
      company: 'Dojo'
    }
  };

  const COUNTRY_META = {
    GB: {
      badge: 'DELIVERY ADDRESS · UNITED KINGDOM (GB)',
      subHtml: 'Estimated despatch: <strong>within 2 working days</strong>. Enter street name and house/unit number separately.',
      streetPh: 'e.g. Victoria Street / Canalside Walk',
      housePh: 'e.g. 111, Unit 14, 2A',
      street2Ph: 'e.g. Brunel Building / Floor 6 / Flat 2',
      postalPh: 'e.g. W2 1DG',
      postalHint: 'UK Postcode (e.g. W2 1DG, BS1 6AX, BT12 5GH).',
      cityPh: 'e.g. London / Bristol / Manchester',
      modeLabel: 'Within 2 working days'
    },
    IE: {
      badge: 'DELIVERY ADDRESS · IRELAND / ROI (IE)',
      subHtml: 'Estimated despatch: <strong>within 2 working days</strong>. Enter street name and house/building number separately.',
      streetPh: 'e.g. Pearse St / Clare Street',
      housePh: 'e.g. 9, Magennis Place',
      street2Ph: 'e.g. Making It Work / Floor 2',
      postalPh: 'e.g. D02 FK76',
      postalHint: 'Irish Eircode (e.g. D02 FK76, A65 F4E2).',
      cityPh: 'e.g. Dublin 2 / Cork / Galway',
      modeLabel: 'Within 2 working days'
    },
    IT: {
      badge: 'DELIVERY ADDRESS · ITALY (IT)',
      subHtml: 'Estimated despatch: <strong>up to 3 working days</strong>. Enter street name and house number separately.',
      streetPh: 'e.g. Bastioni di Porta Nuova / Via Monte Sacro',
      housePh: 'e.g. 21, 6/C, snc',
      street2Ph: 'e.g. Spaces / Scala B, Int. 4',
      postalPh: 'e.g. 20121 or 00184',
      postalHint: '5-digit Italian CAP — leading zeros preserved.',
      cityPh: 'e.g. Milano / Roma / Napoli',
      modeLabel: 'Up to 3 working days'
    },
    ES: {
      badge: 'DELIVERY ADDRESS · SPAIN (ES)',
      subHtml: 'Estimated despatch: <strong>up to 3 working days</strong>. Enter street name and house number separately.',
      streetPh: 'e.g. Calle de María de Molina / Carrer de Pere IV',
      housePh: 'e.g. 39, 64, s/n',
      street2Ph: 'e.g. 4ª Planta / Piso 2 Puerta B',
      postalPh: 'e.g. 28006 or 08005',
      postalHint: '5-digit Spanish Código Postal — leading zeros preserved.',
      cityPh: 'e.g. Madrid / Barcelona / Valencia',
      modeLabel: 'Up to 3 working days'
    }
  };

  const state = {
    config: {
      spreadsheetId: '1wRVjDAn3ZZSZzAEQX6TMC3m_Z07OIW0fVVUsz8xFWjo',
      spreadsheetUrl: DEFAULT_SHEET_URL,
      appsScriptWebAppUrl: '',
      googleOAuthClientId: '',
      hivePortalUrl: 'https://portal.hive.app/orders/file-import?salesChannel=Manual%20Channel&channel=Manual%20Channel',
      prologTo: 'dojoam@prolog.co.uk',
      prologCc: 'michelle.saxton@prolog.co.uk, integrations@dojo.tech, logistics@dojo.tech',
      allowedDomains: ALLOWED_DOMAINS,
      allowLocalhostTestSignIn: true
    },
    auth: null,
    selectedProduct: PRODUCTS[0],
    currency: '£ (UK - Sterling)',
    orders: [],
    sheetStats: null,
    trackerMetric: 'units',
    trackerOrdersLimit: '10',
    serverAvailable: false
  };

  const el = (id) => document.getElementById(id);

  function isLocalEnvironment() {
    const h = window.location.hostname;
    return window.location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1';
  }

  function isAdminMode() {
    try {
      return new URLSearchParams(window.location.search).get('admin') === '1';
    } catch (_) {
      return false;
    }
  }

  function syncAdminControlsVisibility() {
    const showAdmin = isAdminMode();
    ['tabHistoryBtn', 'openSheetLink', 'openSetupModalBtn', 'syncModeIndicator'].forEach((id) => {
      const node = el(id);
      if (node) node.classList.toggle('hidden', !showAdmin);
    });
  }

  function isEmailDomainAllowed(email) {
    if (!email || typeof email !== 'string' || !email.includes('@')) return false;
    const domain = email.trim().toLowerCase().split('@').pop();
    return ALLOWED_DOMAINS.includes(domain);
  }

  function isHiveIntlCountry(countryCode) {
    return countryCode === 'IT' || countryCode === 'ES';
  }

  function isPrologCountry(countryCode) {
    return !countryCode || countryCode === 'GB' || countryCode === 'IE';
  }

  function getInitials(name, email) {
    const src = (name || email || 'DJ').trim();
    const parts = src.split(/[\s._@-]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return src.slice(0, 2).toUpperCase();
  }

  function splitFullName(fullName, fallbackEmail) {
    const base = (fullName || '').trim() || formatNameFromEmail(fallbackEmail);
    const parts = base.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return { firstName: '', lastName: '' };
    if (parts.length === 1) return { firstName: parts[0], lastName: '' };
    return {
      firstName: parts[0],
      lastName: parts.slice(1).join(' ')
    };
  }

  function showToast(message, isError = false) {
    const container = el('toastContainer');
    const item = document.createElement('div');
    item.className = 'toast' + (isError ? ' error' : '');
    item.textContent = message;
    container.appendChild(item);
    setTimeout(() => item.remove(), 4200);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  async function loadInitialState() {
    const savedLocalCfg = localStorage.getItem('dojo_demo_portal_config');
    if (savedLocalCfg) {
      try {
        Object.assign(state.config, JSON.parse(savedLocalCfg));
      } catch (_) {}
    }

    // 1. Always load static ./data/config.json (works on GitHub Pages & any static host!)
    try {
      const staticCfgRes = await fetch('./data/config.json', { cache: 'no-store' });
      if (staticCfgRes.ok) {
        const staticCfg = await staticCfgRes.json();
        Object.assign(state.config, staticCfg);
      }
    } catch (_) {}

    // 2. Check local PowerShell server API only when running on localhost / 127.0.0.1
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      try {
        const res = await fetch('/api/status', { cache: 'no-store' });
        if (res.ok) {
          state.serverAvailable = true;
          const cfgRes = await fetch('/api/config', { cache: 'no-store' });
          if (cfgRes.ok) {
            const diskCfg = await cfgRes.json();
            Object.assign(state.config, diskCfg);
          }
          const ordRes = await fetch('/api/orders', { cache: 'no-store' });
          if (ordRes.ok) {
            state.orders = await ordRes.json();
          }
        }
      } catch (_) {
        state.serverAvailable = false;
      }
    }

    // 3. Apply any browser-saved overrides
    if (savedLocalCfg) {
      try {
        const parsed = JSON.parse(savedLocalCfg);
        if (parsed.appsScriptWebAppUrl) state.config.appsScriptWebAppUrl = parsed.appsScriptWebAppUrl;
        if (parsed.googleOAuthClientId) state.config.googleOAuthClientId = parsed.googleOAuthClientId;
        if (typeof parsed.allowLocalhostTestSignIn === 'boolean') {
          state.config.allowLocalhostTestSignIn = parsed.allowLocalhostTestSignIn;
        }
      } catch (_) {}
    }

    if (!state.orders.length) {
      try {
        state.orders = JSON.parse(localStorage.getItem('dojo_demo_portal_orders') || '[]');
      } catch (_) {
        state.orders = [];
      }
    }

    try {
      const savedAuth = JSON.parse(sessionStorage.getItem('dojo_demo_portal_auth') || 'null');
      if (savedAuth && isEmailDomainAllowed(savedAuth.email)) {
        if (!savedAuth.expiresAt || Date.now() < savedAuth.expiresAt) {
          state.auth = savedAuth;
        }
      }
    } catch (_) {}

    try {
      const cachedStats = JSON.parse(localStorage.getItem('dojo_demo_portal_sheet_stats') || 'null');
      if (cachedStats && cachedStats.ok) {
        state.sheetStats = cachedStats;
      }
    } catch (_) {}

    syncAdminControlsVisibility();
    updateSyncIndicator();
    renderModelsGrid();
    renderSkuReferenceStrip();
    renderAuthUI();
    syncAddressCountryTheme();
    updateLiveSummary();
    renderOrdersTable();
    renderTrackerDashboard();
    processUrlHashCallbacks();
    initGoogleIdentityServices();
    fetchLiveSheetStats();
  }

  function decodeWebSafeBase64Json(b64Str) {
    let std = String(b64Str || '').trim().replace(/-/g, '+').replace(/_/g, '/');
    while (std.length % 4 !== 0) std += '=';
    const bin = atob(std);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    const jsonText = new TextDecoder('utf-8').decode(bytes);
    return JSON.parse(jsonText);
  }

  function processUrlHashCallbacks() {
    const hash = window.location.hash || '';
    if (!hash) return;

    if (hash.startsWith('#dojo_auth=')) {
      const encoded = decodeURIComponent(hash.slice('#dojo_auth='.length));
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      try {
        const data = decodeWebSafeBase64Json(encoded);
        if (!data.ok || !isEmailDomainAllowed(data.email)) {
          setStepCollapsed(1, false);
          rejectSignIn(data.email, data.error);
          return;
        }
        if (data.stats && data.stats.ok) {
          state.sheetStats = data.stats;
          localStorage.setItem('dojo_demo_portal_sheet_stats', JSON.stringify(data.stats));
        }
        completeSignIn({
          email: data.email.trim().toLowerCase(),
          name: formatNameFromEmail(data.email),
          picture: '',
          method: 'Google Workspace Verified',
          workspaceToken: data.token,
          expiresAt: data.expiresAt || (Date.now() + 12 * 3600 * 1000)
        });
        setStepCollapsed(1, true);
        setStepCollapsed(2, false);
        renderTrackerDashboard();
      } catch (err) {
        setStepCollapsed(1, false);
        showAuthError('Could not read sign-in callback: ' + err.message);
      }
      return;
    }

    if (hash.startsWith('#dojo_order_done=')) {
      const encoded = decodeURIComponent(hash.slice('#dojo_order_done='.length));
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      try {
        const resData = decodeWebSafeBase64Json(encoded);
        const pendingRaw = sessionStorage.getItem('dojo_pending_order_submit');
        sessionStorage.removeItem('dojo_pending_order_submit');

        if (!resData.ok) {
          setStepCollapsed(4, false);
          showFormValidationError(resData.error || 'Could not submit order to Google Sheet.');
          return;
        }

        if (resData.stats && resData.stats.ok) {
          state.sheetStats = resData.stats;
          localStorage.setItem('dojo_demo_portal_sheet_stats', JSON.stringify(resData.stats));
          if (Number(resData.stats.totalOrders) > 100) {
            fetchLiveSheetStats();
          }
        }

        let confirmedOrder = pendingRaw ? JSON.parse(pendingRaw) : {
          orderRef: resData.orderRef,
          timestamp: resData.timestamp,
          verifiedEmail: resData.verifiedEmail,
          preferredEmail: resData.verifiedEmail || '',
          model: resData.model,
          hardware: resData.model || '',
          sku: resData.sku,
          countryCode: resData.countryCode,
          quantity: 1,
          currency: '£ (UK - Sterling)',
          houseNumber: '',
          street: '',
          city: '',
          postalCode: '',
          firstName: '',
          lastName: '',
          mobileNumber: ''
        };

        confirmedOrder.orderRef = resData.orderRef || confirmedOrder.orderRef;
        confirmedOrder.syncedToSheet = true;
        confirmedOrder.automation = resData.automation || null;
        if (resData.automation && (resData.automation.hiveUploaded || (resData.automation.emailSent && !isHiveIntlCountry(confirmedOrder.countryCode)))) {
          confirmedOrder.status = 'Ordered';
        }

        state.orders.unshift(confirmedOrder);
        persistOrdersLocally();
        renderOrdersTable();
        renderTrackerDashboard();
        showConfirmationReceipt(confirmedOrder);
      } catch (err) {
        showToast('Order callback notice: ' + err.message, true);
      }
    }
  }

  async function fetchLiveSheetStats() {
    const webAppUrl = (state.config.appsScriptWebAppUrl || '').trim();
    if (!webAppUrl) return;
    const sep = webAppUrl.includes('?') ? '&' : '?';
    try {
      const res = await fetch(webAppUrl + sep + 'mode=stats', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ok) {
          state.sheetStats = data;
          localStorage.setItem('dojo_demo_portal_sheet_stats', JSON.stringify(data));
          renderTrackerDashboard();
          return;
        }
      }
    } catch (_) {}

    // Fallback JSONP loader for domain-restricted Google Workspace Web App URLs (/a/macros/...)
    window.__dojoStatsCb = (data) => {
      if (data && data.ok) {
        state.sheetStats = data;
        localStorage.setItem('dojo_demo_portal_sheet_stats', JSON.stringify(data));
        renderTrackerDashboard();
      }
    };
    const s = document.createElement('script');
    s.src = webAppUrl + sep + 'mode=stats&callback=__dojoStatsCb&_t=' + Date.now();
    s.async = true;
    s.onerror = () => s.remove();
    s.onload = () => s.remove();
    document.head.appendChild(s);
  }

  function updateSyncIndicator() {
    const indicator = el('syncModeIndicator');
    const sheetLink = el('openSheetLink');
    if (state.config.spreadsheetUrl) {
      sheetLink.href = state.config.spreadsheetUrl;
    }
    if (state.config.appsScriptWebAppUrl) {
      indicator.innerHTML = '🟢 Connected to <strong>Dojo Demo Terminal Orders</strong> Sheet';
    } else if (state.serverAvailable) {
      indicator.innerHTML = '🟡 Local server active — click <strong>Connect &amp; Auth</strong> for live Google Sheet push';
    } else {
      indicator.innerHTML = '⚪ Standalone mode — click <strong>Connect &amp; Auth</strong> to link Google Sheet';
    }
  }

  function renderModelsGrid() {
    const grid = el('modelsGrid');
    grid.innerHTML = PRODUCTS.map((prod) => {
      const isSelected = prod.id === state.selectedProduct.id;
      return `
        <button
          type="button"
          class="model-card ${isSelected ? 'selected' : ''}"
          data-product-id="${prod.id}"
          role="radio"
          aria-checked="${isSelected}"
        >
          <span class="model-check">✓</span>
          <div>
            <div class="model-illustration">${prod.svg}</div>
            <h3 class="model-name">${escapeHtml(prod.name)}</h3>
            <div class="model-hw-sub">${escapeHtml(prod.hardware)}</div>
            <p class="model-tagline">${escapeHtml(prod.tagline)}</p>
            ${prod.regionNote ? `<div class="model-region-note">${escapeHtml(prod.regionNote)}</div>` : ''}
          </div>
          <span class="sku-badge">${escapeHtml(prod.sku)}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.model-card').forEach((card) => {
      card.addEventListener('click', () => {
        const chosen = PRODUCTS.find((p) => p.id === card.dataset.productId);
        if (!chosen) return;
        state.selectedProduct = chosen;
        if (chosen.id === 'dojo-duo') {
          setCurrencyProgrammatically('€ (EU - Euro)');
          if (el('countryCodeSelect').value !== 'ES') {
            el('countryCodeSelect').value = 'ES';
            handleCountryChange();
          }
        }
        renderModelsGrid();
        updateLiveSummary();
      });
    });
  }

  function renderSkuReferenceStrip() {
    const strip = el('skuReferenceStrip');
    strip.innerHTML = PRODUCTS.map((p) =>
      `<span class="sku-ref-pill"><strong>${escapeHtml(p.name)}:</strong> <code>${escapeHtml(p.sku)}</code></span>`
    ).join('');
  }

  // Google Sign-In & Workspace Verification
  function initGoogleIdentityServices() {
    const wrapper = el('gisButtonWrapper');
    const mount = el('googleSignInBtnMount');
    const clientId = (state.config.googleOAuthClientId || '').trim();

    if (!clientId) {
      wrapper.classList.add('hidden');
      return;
    }

    const tryRender = () => {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        wrapper.classList.remove('hidden');
        mount.innerHTML = '';
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: handleGoogleCredentialResponse,
          auto_select: false
        });
        window.google.accounts.id.renderButton(mount, {
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          text: 'signin_with',
          width: 250
        });
      } else {
        setTimeout(tryRender, 400);
      }
    };
    tryRender();
  }

  function decodeJwtPayload(jwt) {
    const parts = jwt.split('.');
    if (parts.length !== 3) throw new Error('Invalid Google ID token');
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(json);
  }

  async function handleGoogleCredentialResponse(response) {
    try {
      const idToken = response.credential;
      let verifiedPayload = null;

      if (state.serverAvailable) {
        const res = await fetch('/api/verify-google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken })
        });
        const data = await res.json();
        if (!data.ok) {
          rejectSignIn(data.email || '', data.error || 'Google token verification failed.');
          return;
        }
        verifiedPayload = data;
      } else {
        const res = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken));
        if (res.ok) {
          verifiedPayload = await res.json();
        } else {
          verifiedPayload = decodeJwtPayload(idToken);
        }
      }

      const email = String(verifiedPayload.email || '').trim().toLowerCase();
      const emailVerified = verifiedPayload.email_verified === true || verifiedPayload.email_verified === 'true';

      if (!emailVerified) {
        rejectSignIn(email, 'Your Google email address is not verified.');
        return;
      }

      if (!isEmailDomainAllowed(email)) {
        rejectSignIn(email);
        return;
      }

      completeSignIn({
        email,
        name: verifiedPayload.name || '',
        picture: verifiedPayload.picture || '',
        method: 'Google Sign-In Verified',
        googleIdToken: idToken,
        expiresAt: Date.now() + 3600 * 1000
      });
    } catch (err) {
      showAuthError('Could not verify Google Sign-In response: ' + err.message);
    }
  }

  function startWorkspacePopupAuth() {
    const webAppUrl = (state.config.appsScriptWebAppUrl || '').trim();
    if (!webAppUrl) {
      openSetupModal();
      showToast('Paste your Google Sheet Apps Script Web App URL (60-sec setup) to enable live Google Workspace Sign-In.');
      return;
    }

    // Use top-level redirect with returnUrl instead of window.opener popup,
    // because Google Apps Script HtmlService runs inside a sandboxed cross-origin iframe where window.opener is null!
    const returnUrl = window.location.href.split('#')[0];
    const sep = webAppUrl.includes('?') ? '&' : '?';
    window.location.href = webAppUrl + sep + 'mode=auth&returnUrl=' + encodeURIComponent(returnUrl);
  }

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.type !== 'DOJO_WORKSPACE_AUTH') return;
    if (!data.ok) {
      rejectSignIn(data.email, data.error);
      return;
    }
    if (!isEmailDomainAllowed(data.email)) {
      rejectSignIn(data.email);
      return;
    }
    if (data.stats && data.stats.ok) {
      state.sheetStats = data.stats;
      localStorage.setItem('dojo_demo_portal_sheet_stats', JSON.stringify(data.stats));
      renderTrackerDashboard();
    }
    completeSignIn({
      email: data.email.trim().toLowerCase(),
      name: formatNameFromEmail(data.email),
      picture: '',
      method: 'Google Workspace Verified',
      workspaceToken: data.token,
      expiresAt: data.expiresAt || (Date.now() + 12 * 3600 * 1000)
    });
  });

  function formatNameFromEmail(email) {
    const local = String(email || '').split('@')[0];
    return local
      .replace(/[0-9]+$/g, '')
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(' ');
  }

  function setStepCollapsed(stepNumber, collapsed) {
    const card = document.querySelector(`[data-step-card="${stepNumber}"]`);
    if (!card) return;
    card.classList.toggle('collapsed', collapsed);
    const header = card.querySelector('.collapsible-header');
    if (header) {
      header.setAttribute('aria-expanded', String(!collapsed));
    }
  }

  function toggleStepCard(stepNumber) {
    const card = document.querySelector(`[data-step-card="${stepNumber}"]`);
    if (!card) return;
    const willCollapse = !card.classList.contains('collapsed');
    setStepCollapsed(stepNumber, willCollapse);
  }

  function completeSignIn(authSession) {
    state.auth = authSession;
    sessionStorage.setItem('dojo_demo_portal_auth', JSON.stringify(authSession));
    el('authErrorBanner').classList.add('hidden');

    const { firstName, lastName } = splitFullName(authSession.name, authSession.email);
    if (!el('firstNameInput').value.trim() && firstName) {
      el('firstNameInput').value = firstName;
    }
    if (!el('lastNameInput').value.trim() && lastName) {
      el('lastNameInput').value = lastName;
    }
    if (!el('preferredEmailInput').value.trim()) {
      el('preferredEmailInput').value = authSession.email;
    }

    renderAuthUI();
    updateLiveSummary();
    showToast('Verified as ' + authSession.email);
  }

  function rejectSignIn(email, customMessage) {
    state.auth = null;
    sessionStorage.removeItem('dojo_demo_portal_auth');
    const msg = customMessage || (
      `Access denied for "${email || 'unknown account'}". Only verified @dojo.tech and @paymentsense.com Google accounts can order demo terminals.`
    );
    showAuthError(msg);
    renderAuthUI();
    updateLiveSummary();
  }

  function showAuthError(msg) {
    const banner = el('authErrorBanner');
    banner.textContent = '⛔ ' + msg;
    banner.classList.remove('hidden');
  }

  function signOut() {
    state.auth = null;
    sessionStorage.removeItem('dojo_demo_portal_auth');
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.disableAutoSelect();
    }
    el('authErrorBanner').classList.add('hidden');
    renderAuthUI();
    updateLiveSummary();
    showToast('Signed out.');
  }

  function renderAuthUI() {
    const isVerified = Boolean(state.auth && isEmailDomainAllowed(state.auth.email));
    const headerPill = el('headerAuthPill');
    const headerText = el('headerAuthText');
    const signedOutBox = el('authSignedOutBox');
    const verifiedBox = el('authVerifiedBox');
    const fieldset = el('orderFormFieldset');
    const lockedBanner = el('lockedFormBanner');
    const sidebarBtn = el('sidebarSubmitBtn');
    const setupHint = el('authSetupHint');
    const testBar = el('localhostTestBar');

    const hasLiveProvider = Boolean(
      (state.config.appsScriptWebAppUrl || '').trim() ||
      (state.config.googleOAuthClientId || '').trim()
    );

    setupHint.classList.toggle('hidden', hasLiveProvider || !isAdminMode());
    testBar.classList.toggle('hidden', !(isLocalEnvironment() && isAdminMode() && state.config.allowLocalhostTestSignIn !== false));

    if (isVerified) {
      headerPill.className = 'auth-status-pill verified';
      headerText.textContent = state.auth.email;
      signedOutBox.classList.add('hidden');
      verifiedBox.classList.remove('hidden');
      fieldset.classList.remove('is-locked');
      document.querySelectorAll('.step-lockable-fieldset').forEach((fs) => { fs.disabled = false; });
      lockedBanner.classList.add('hidden');
      sidebarBtn.disabled = false;

      const avatar = el('verifiedAvatar');
      if (state.auth.picture) {
        avatar.innerHTML = `<img src="${escapeHtml(state.auth.picture)}" alt="" />`;
      } else {
        avatar.textContent = getInitials(state.auth.name, state.auth.email);
      }
      el('verifiedNameDisplay').textContent = state.auth.name || formatNameFromEmail(state.auth.email);
      el('verifiedEmailDisplay').textContent = state.auth.email;
      el('verifiedMethodBadge').textContent = '✓ ' + (state.auth.method || 'Google Verified');
    } else {
      headerPill.className = 'auth-status-pill locked';
      headerText.textContent = 'Sign in required';
      signedOutBox.classList.remove('hidden');
      verifiedBox.classList.add('hidden');
      fieldset.classList.add('is-locked');
      document.querySelectorAll('.step-lockable-fieldset').forEach((fs) => { fs.disabled = true; });
      lockedBanner.classList.remove('hidden');
      sidebarBtn.disabled = true;
    }
  }

  // Country & Office Smart Sync (Prolog UK/ROI & Hive IT/ES Unified B2C Template)
  function setCurrencyProgrammatically(currencyValue) {
    state.currency = currencyValue;
    document.querySelectorAll('.currency-option').forEach((opt) => {
      const isMatch = opt.dataset.currency === currencyValue;
      opt.classList.toggle('active', isMatch);
      const radio = opt.querySelector('input[type="radio"]');
      if (radio) radio.checked = isMatch;
    });
  }

  function clearB2cFields() {
    el('b2cStreetInput').value = '';
    el('b2cHouseNumberInput').value = '';
    el('b2cStreet2Input').value = '';
    el('b2cPostalCodeInput').value = '';
    el('b2cCityInput').value = '';
    el('b2cCompanyInput').value = '';
  }

  function handleCountryChange() {
    const country = el('countryCodeSelect').value;
    const officeSelect = el('preferredDeliverySelect');
    const currentOffice = officeSelect.value;
    const preset = OFFICE_PRESETS[currentOffice];

    if (preset && preset.countryCode !== country) {
      officeSelect.value = 'Other enter below';
      clearB2cFields();
    }

    if (country === 'GB') {
      setCurrencyProgrammatically('£ (UK - Sterling)');
    } else {
      setCurrencyProgrammatically('€ (EU - Euro)');
    }

    syncAddressCountryTheme();
    updateLiveSummary();
  }

  function handleOfficeChange() {
    const office = el('preferredDeliverySelect').value;
    const preset = OFFICE_PRESETS[office];

    if (preset) {
      el('countryCodeSelect').value = preset.countryCode;
      if (preset.countryCode === 'GB') {
        setCurrencyProgrammatically('£ (UK - Sterling)');
      } else {
        setCurrencyProgrammatically('€ (EU - Euro)');
      }

      el('b2cStreetInput').value = preset.street || '';
      el('b2cHouseNumberInput').value = preset.houseNumber || '';
      el('b2cStreet2Input').value = preset.street2 || '';
      el('b2cPostalCodeInput').value = preset.postalCode || '';
      el('b2cCityInput').value = preset.city || '';
      el('b2cCompanyInput').value = preset.company || 'Dojo';
    } else {
      clearB2cFields();
    }

    syncAddressCountryTheme();
    updateLiveSummary();
  }

  function syncAddressCountryTheme() {
    const country = el('countryCodeSelect').value;
    const meta = COUNTRY_META[country] || COUNTRY_META.GB;

    el('b2cCountryCodeReadonly').value = country;
    el('templateBadgeLabel').textContent = meta.badge;
    el('templateSubText').innerHTML = meta.subHtml;
    el('b2cStreetInput').placeholder = meta.streetPh;
    el('b2cHouseNumberInput').placeholder = meta.housePh;
    el('b2cStreet2Input').placeholder = meta.street2Ph;
    el('b2cPostalCodeInput').placeholder = meta.postalPh;
    el('postalCodeHintText').textContent = meta.postalHint;
    el('b2cCityInput').placeholder = meta.cityPh;
  }

  function validatePostalCodeForCountry(postalCode, country) {
    const clean = postalCode.trim();
    if (!clean) return 'Please enter the Postal code / Postcode.';
    if (country === 'IT' || country === 'ES') {
      if (!/^\d{5}$/.test(clean)) {
        return `Please enter a valid 5-digit ${country === 'IT' ? 'Italian CAP' : 'Spanish Código Postal'} (e.g. ${country === 'IT' ? '20121' : '08005'}).`;
      }
      return null;
    }
    if (country === 'GB') {
      if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(clean)) {
        return 'Please enter a valid UK Postcode (e.g. W2 1DG, BS1 6AX, BT12 5GH).';
      }
      return null;
    }
    if (country === 'IE') {
      if (clean.length < 3) {
        return 'Please enter a valid Irish Eircode or postal code (e.g. D02 FK76).';
      }
    }
    return null;
  }

  function normalizeUkPostcode(postalCode, country) {
    const clean = postalCode.trim();
    if (country === 'GB') {
      const compact = clean.toUpperCase().replace(/\s+/g, '');
      if (compact.length >= 5) {
        return compact.slice(0, -3) + ' ' + compact.slice(-3);
      }
      return compact;
    }
    if (country === 'IE') {
      return clean.toUpperCase();
    }
    return clean;
  }

  function checkPreferredEmailTypo() {
    const val = el('preferredEmailInput').value.trim().toLowerCase();
    const warn = el('emailTypoWarning');
    if (!val || !val.includes('@')) {
      warn.classList.add('hidden');
      return;
    }
    const domain = val.split('@').pop();
    const typoHints = {
      'dojo.com': 'Heads up: Dojo colleague emails end in @dojo.tech (not @dojo.com).',
      'dojo.co.uk': 'Heads up: Did you mean @dojo.tech?',
      'paymentse.com': 'Heads up: Did you mean @paymentsense.com?',
      'paymentsence.com': 'Heads up: Did you mean @paymentsense.com?'
    };
    if (typoHints[domain]) {
      warn.textContent = '⚠ ' + typoHints[domain];
      warn.classList.remove('hidden');
    } else {
      warn.classList.add('hidden');
    }
  }

  function updateLiveSummary() {
    const prod = state.selectedProduct;
    const qty = Math.max(1, parseInt(el('quantityInput').value, 10) || 1);
    const country = el('countryCodeSelect').value;
    const deliv = el('preferredDeliverySelect').value;
    const meta = COUNTRY_META[country] || COUNTRY_META.GB;

    el('summarySkuBadge').textContent = prod.sku;
    el('summaryDeviceIllustration').innerHTML = prod.svg;
    el('summaryModelName').textContent = prod.name;
    el('summaryHardwareSub').textContent = prod.hardware;
    el('summarySkuSpec').textContent = prod.sku;
    el('summaryQtySpec').textContent = qty === 1 ? '1 terminal' : `${qty} terminals`;
    el('summaryCurrencySpec').textContent = state.currency;
    el('summaryDeliverySpec').textContent = deliv.toLowerCase().includes('other')
      ? `${country} · Custom Address`
      : `${country} · ${deliv}`;

    const modeSpec = el('summaryTemplateModeSpec');
    modeSpec.textContent = meta.modeLabel;
    modeSpec.className = 'verified-spec-text';

    const accSpec = el('summaryAccountSpec');
    const step1Pill = el('step1SummaryPill');
    if (state.auth && isEmailDomainAllowed(state.auth.email)) {
      accSpec.textContent = state.auth.email;
      accSpec.className = 'verified-spec-text mono';
      if (step1Pill) {
        step1Pill.textContent = '✓ ' + state.auth.email;
        step1Pill.className = 'step-summary-pill ok';
      }
    } else {
      accSpec.textContent = 'Sign in required';
      accSpec.className = 'unverified-text';
      if (step1Pill) {
        step1Pill.textContent = 'Sign in required';
        step1Pill.className = 'step-summary-pill warn';
      }
    }

    if (el('step2SummaryPill')) {
      el('step2SummaryPill').textContent = `${prod.name} · ${prod.sku}`;
    }
    if (el('step3SummaryPill')) {
      const shortCur = state.currency.startsWith('£') ? '£ GBP' : '€ EUR';
      el('step3SummaryPill').textContent = `${qty} × ${shortCur}`;
    }
    if (el('step4SummaryPill')) {
      el('step4SummaryPill').textContent = deliv.toLowerCase().includes('other')
        ? `${country} · Custom`
        : `${country} · ${deliv.split(' - ')[0]}`;
    }

    const rcmHint = el('rcmHintText');
    if (prod.id.includes('max') || qty >= 3) {
      rcmHint.innerHTML = '<strong>Recommended:</strong> Dojo Max &amp; multi-unit demo orders typically require RCM approval.';
    } else {
      rcmHint.textContent = "Include your Regional Commercial Manager's name if ordering as a PC, for an associate, or requesting Dojo Max.";
    }
  }

  function generateOrderRef(lastName) {
    const cleanLast = String(lastName || 'DEMO')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase() || 'ORDER';
    const baseRef = `DOJO-DEMO/${cleanLast}`;
    const existingRefs = new Set(state.orders.map((o) => o.orderRef));
    if (!existingRefs.has(baseRef)) return baseRef;
    let suffix = 2;
    while (existingRefs.has(`${baseRef}-${suffix}`)) suffix++;
    return `${baseRef}-${suffix}`;
  }

  function formatTimestampGb(date = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  }

  // Submit Order
  async function handleOrderSubmit(ev) {
    if (ev) ev.preventDefault();
    const alertBox = el('formValidationAlert');
    alertBox.classList.add('hidden');

    if (!state.auth || !isEmailDomainAllowed(state.auth.email)) {
      setStepCollapsed(1, false);
      showAuthError('You must sign in with a verified @dojo.tech or @paymentsense.com Google account before ordering.');
      el('authGateCard').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const qty = parseInt(el('quantityInput').value, 10);
    const reason = el('reasonInput').value.trim();
    const rcmName = el('rcmInput').value.trim();
    const countryCode = el('countryCodeSelect').value;
    const preferredDelivery = el('preferredDeliverySelect').value;

    const street = el('b2cStreetInput').value.trim();
    const houseNumber = el('b2cHouseNumberInput').value.trim();
    const street2 = el('b2cStreet2Input').value.trim();
    const rawPostalCode = el('b2cPostalCodeInput').value.trim();
    const city = el('b2cCityInput').value.trim();
    const company = el('b2cCompanyInput').value.trim();

    const firstName = el('firstNameInput').value.trim();
    const lastName = el('lastNameInput').value.trim();
    const preferredEmail = el('preferredEmailInput').value.trim();
    const mobileNumber = el('mobileNumberInput').value.trim();

    if (state.selectedProduct.id === 'dojo-duo') {
      if (!state.currency.includes('€')) {
        setStepCollapsed(3, false);
        setStepCollapsed(4, false);
        return showFormValidationError('Dojo Duo is only available on EU (€ Euro) orders for Spain (ES).');
      }
      if (countryCode !== 'ES') {
        setStepCollapsed(4, false);
        el('countryCodeSelect').focus();
        return showFormValidationError('Dojo Duo is available for Spanish (ES) orders only.');
      }
    }

    if (!qty || qty < 1 || qty > 100) {
      setStepCollapsed(3, false);
      setStepCollapsed(4, false);
      return showFormValidationError('Please enter a valid quantity between 1 and 100.');
    }
    if (!reason) {
      setStepCollapsed(3, false);
      setStepCollapsed(4, false);
      el('reasonInput').focus();
      return showFormValidationError('Please enter a reason for requesting the demo terminal.');
    }
    if (!street) {
      setStepCollapsed(4, false);
      el('b2cStreetInput').focus();
      return showFormValidationError('Please enter the Street name (without house number).');
    }
    if (!houseNumber) {
      setStepCollapsed(4, false);
      el('b2cHouseNumberInput').focus();
      return showFormValidationError('Please enter the House number or Building/Unit identifier.');
    }

    const postalErr = validatePostalCodeForCountry(rawPostalCode, countryCode);
    if (postalErr) {
      setStepCollapsed(4, false);
      el('b2cPostalCodeInput').focus();
      return showFormValidationError(postalErr);
    }
    const postalCode = normalizeUkPostcode(rawPostalCode, countryCode);

    if (!city) {
      setStepCollapsed(4, false);
      el('b2cCityInput').focus();
      return showFormValidationError('Please enter the Town / City.');
    }
    if (!firstName) {
      setStepCollapsed(4, false);
      el('firstNameInput').focus();
      return showFormValidationError('Please enter the recipient First name.');
    }
    if (!lastName) {
      setStepCollapsed(4, false);
      el('lastNameInput').focus();
      return showFormValidationError('Please enter the recipient Last name.');
    }
    if (!preferredEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(preferredEmail)) {
      setStepCollapsed(4, false);
      el('preferredEmailInput').focus();
      return showFormValidationError('Please enter a valid preferred contact email address.');
    }
    if (!mobileNumber || mobileNumber.replace(/\D/g, '').length < 7) {
      setStepCollapsed(4, false);
      el('mobileNumberInput').focus();
      return showFormValidationError('Please enter a valid phone / mobile number.');
    }

    const alternateAddress = [
      `${houseNumber} ${street}`.trim(),
      street2,
      city,
      postalCode,
      countryCode
    ].filter(Boolean).join(', ');

    const mainBtn = el('mainSubmitBtn');
    const sideBtn = el('sidebarSubmitBtn');
    mainBtn.disabled = true;
    sideBtn.disabled = true;
    mainBtn.querySelector('span').textContent = 'Submitting Demo Order…';

    const recipientName = `${firstName} ${lastName}`.trim();
    const orderRecord = {
      orderRef: generateOrderRef(lastName),
      timestamp: formatTimestampGb(),
      verifiedEmail: state.auth.email,
      authMethod: state.auth.method || 'Google Verified',
      model: state.selectedProduct.name,
      hardware: state.selectedProduct.hardware,
      sku: state.selectedProduct.sku,
      quantity: qty,
      currency: state.currency,
      reason,
      rcmName,
      countryCode,
      preferredDelivery,
      firstName,
      lastName,
      street,
      street2,
      houseNumber,
      postalCode,
      city,
      company,
      alternateAddress,
      recipientName,
      preferredEmail,
      mobileNumber,
      status: 'Pending',
      syncedToSheet: false
    };

    const webAppUrl = (state.config.appsScriptWebAppUrl || '').trim();
    if (webAppUrl) {
      try {
        const syncRes = await pushOrderToAppsScript(orderRecord);
        if (syncRes && syncRes.redirecting) {
          return; // Browser is navigating via top-level Google Workspace POST redirect
        }
        if (syncRes && syncRes.ok) {
          orderRecord.syncedToSheet = true;
          orderRecord.automation = syncRes.automation || null;
          if (syncRes.stats && syncRes.stats.ok) {
            state.sheetStats = syncRes.stats;
            localStorage.setItem('dojo_demo_portal_sheet_stats', JSON.stringify(syncRes.stats));
          }
          if (syncRes.automation && (syncRes.automation.hiveUploaded || (syncRes.automation.emailSent && !isHiveIntlCountry(countryCode)))) {
            orderRecord.status = 'Ordered';
          }
        }
      } catch (err) {
        console.warn('Apps Script sync warning:', err);
      }
    }

    state.orders.unshift(orderRecord);
    persistOrdersLocally();
    if (state.serverAvailable) {
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderRecord)
        });
      } catch (_) {}
    }

    mainBtn.disabled = false;
    sideBtn.disabled = false;
    mainBtn.querySelector('span').textContent = 'Submit Demo Terminal Order';

    renderOrdersTable();
    renderTrackerDashboard();
    showConfirmationReceipt(orderRecord);
  }

  async function pushOrderToAppsScript(orderRecord) {
    const webAppUrl = (state.config.appsScriptWebAppUrl || '').trim();
    if (!webAppUrl) return null;

    const payload = {
      workspaceToken: state.auth && state.auth.workspaceToken ? state.auth.workspaceToken : '',
      googleIdToken: state.auth && state.auth.googleIdToken ? state.auth.googleIdToken : '',
      order: orderRecord
    };

    // Domain-restricted Google Workspace Web App URLs (/a/macros/...) require top-level navigation for first-party cookies
    if (webAppUrl.includes('/a/macros/')) {
      submitOrderViaTopRedirect(webAppUrl, payload, orderRecord);
      return { redirecting: true };
    }

    try {
      const resp = await fetch(webAppUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      if (resp.ok) {
        const result = await resp.json();
        if (!result.ok) {
          showToast('Google Sheet notice: ' + result.error, true);
          return null;
        }
        return result;
      }
    } catch (_) {
      submitOrderViaTopRedirect(webAppUrl, payload, orderRecord);
      return { redirecting: true };
    }
    return null;
  }

  function submitOrderViaTopRedirect(webAppUrl, payload, orderRecord) {
    sessionStorage.setItem('dojo_pending_order_submit', JSON.stringify(orderRecord));
    const returnUrl = window.location.href.split('#')[0];
    const sep = webAppUrl.includes('?') ? '&' : '?';

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = webAppUrl + sep + 'transport=redirect&returnUrl=' + encodeURIComponent(returnUrl);
    form.target = '_top';
    form.style.display = 'none';

    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'payload';
    input.value = JSON.stringify(payload);
    form.appendChild(input);
    document.body.appendChild(form);
    form.submit();
  }

  function showFormValidationError(message) {
    const alertBox = el('formValidationAlert');
    alertBox.textContent = '⚠ ' + message;
    alertBox.classList.remove('hidden');
  }

  function updateOrderCountBadges() {
    el('orderCountBadge').textContent = String(state.orders.length);
    const prologCount = state.orders.filter((o) => isPrologCountry(o.countryCode)).length;
    const intlCount = state.orders.filter((o) => isHiveIntlCountry(o.countryCode)).length;
    el('prologOrderCountBadge').textContent = String(prologCount);
    el('intlOrderCountBadge').textContent = String(intlCount);
  }

  function persistOrdersLocally() {
    localStorage.setItem('dojo_demo_portal_orders', JSON.stringify(state.orders));
    updateOrderCountBadges();
  }

  /**
   * Downloads orders in either:
   * - mode === 'prolog' (UK & ROI — matches Prolog Demo Ordering 1aO6oUHQDe0TbV768mRVPuWn7HD2Uz-De7WBqWsLxBsE: "SKU ID - 1")
   * - mode === 'hive'   (IT & ES  — matches International Ordering 1PbuMNr0Ku_qLidOF6YawQc6j7vHNnfW_QL_ClGBYrp4: "Hive SKU ID - 1")
   */
  function downloadB2cTemplateCsv(subsetOrders, mode, customFileName) {
    const isHive = mode === 'hive';
    if (!subsetOrders || !subsetOrders.length) {
      showToast(
        isHive
          ? 'No Italian (IT) or Spanish (ES) orders to export yet.'
          : 'No UK (GB) or Ireland (IE) orders to export yet.',
        true
      );
      return;
    }

    const escapeCsv = (val) => {
      const s = String(val ?? '');
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };

    const row1 = ['B2C Template one order per row', '', '', '', '', '', '', '', '', '', '', '', '', ''];
    const row2 = [
      'Order ID (optional)',
      'First name',
      'Last name',
      'Street',
      'Street 2 (optional)',
      'House number',
      'Postal code',
      'City',
      'Country code',
      'Company (optional)',
      'Customer email',
      'Phone number (optional)',
      isHive ? 'Hive SKU ID - 1' : 'SKU ID - 1',
      'Quantity - 1'
    ];

    const dataRows = subsetOrders.map((o) => {
      const names = (o.firstName || o.lastName)
        ? { firstName: o.firstName || '', lastName: o.lastName || '' }
        : splitFullName(o.recipientName, o.preferredEmail);

      return [
        o.orderRef || '',
        names.firstName,
        names.lastName,
        o.street || '',
        o.street2 || '',
        o.houseNumber || '',
        o.postalCode || '',
        o.city || '',
        o.countryCode || 'GB',
        o.company || '',
        o.preferredEmail || o.verifiedEmail || '',
        o.mobileNumber || '',
        o.sku || '',
        o.quantity || 1
      ].map(escapeCsv).join(',');
    });

    const lines = [
      row1.map(escapeCsv).join(','),
      row2.map(escapeCsv).join(','),
      ...dataRows
    ];

    const defaultName = isHive
      ? `International_Ordering_Hive_B2C_${new Date().toISOString().slice(0, 10)}.csv`
      : `Prolog_Demo_Ordering_UK_ROI_${new Date().toISOString().slice(0, 10)}.csv`;

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = customFileName || defaultName;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${subsetOrders.length} order(s) in ${isHive ? 'Hive International' : 'Prolog Demo Ordering'} B2C format!`);
  }

  function showConfirmationReceipt(order) {
    const conf = el('confirmationSection');
    const layout = el('orderFormLayout');
    const deliveryText = `${order.houseNumber} ${order.street}${order.street2 ? ', ' + order.street2 : ''}, ${order.city}, ${order.postalCode} (${order.countryCode})`;
    const trackingEmail = order.preferredEmail || order.verifiedEmail || '';

    conf.innerHTML = `
      <div class="receipt-banner">
        <div class="receipt-check">✓</div>
        <div>
          <span class="eyebrow-pill dark">ORDER CONFIRMED</span>
          <h2 style="margin:4px 0 2px">Your Order Has Been Placed</h2>
          <p class="step-desc">Order reference: <strong class="mono">${escapeHtml(order.orderRef)}</strong></p>
        </div>
      </div>

      <div class="despatch-notice-box">
        <p>
          Your order has been placed. A tracking link will be sent to <strong>${escapeHtml(trackingEmail)}</strong> when the order is despatched.
        </p>
        <p class="despatch-sla-line">
          For <strong>UK/IE</strong> orders this will be within <strong>2 working days</strong>; for <strong>IT/ES</strong> orders this can be up to <strong>3 working days</strong>.
        </p>
      </div>

      <div class="receipt-summary-heading">Order Summary</div>
      <div class="receipt-grid">
        <div class="receipt-item">
          <span>Order Reference</span>
          <strong class="mono">${escapeHtml(order.orderRef)}</strong>
        </div>
        <div class="receipt-item">
          <span>Terminal Model</span>
          <strong>${escapeHtml(order.model)} (${escapeHtml(order.hardware)})</strong>
        </div>
        <div class="receipt-item">
          <span>Product SKU</span>
          <strong class="mono">${escapeHtml(order.sku)}</strong>
        </div>
        <div class="receipt-item">
          <span>Quantity &amp; Currency</span>
          <strong>${escapeHtml(order.quantity)} × ${escapeHtml(order.currency)}</strong>
        </div>
        <div class="receipt-item">
          <span>Delivery Address</span>
          <strong>${escapeHtml(deliveryText)}</strong>
        </div>
        <div class="receipt-item">
          <span>Recipient &amp; Contact</span>
          <strong>${escapeHtml(order.firstName)} ${escapeHtml(order.lastName)} · ${escapeHtml(trackingEmail)} · ${escapeHtml(order.mobileNumber)}</strong>
        </div>
      </div>

      <div class="receipt-actions">
        <button type="button" class="btn-primary-action" id="newOrderAfterConfirmBtn">+ Place Another Demo Order</button>
        <button type="button" class="btn-secondary-sm" id="viewTrackerAfterConfirmBtn">View Order Tracker</button>
        <button type="button" class="btn-secondary-sm" id="copyReceiptSummaryBtn">📋 Copy Order Summary</button>
      </div>
    `;

    layout.classList.add('hidden');
    conf.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    el('newOrderAfterConfirmBtn').addEventListener('click', () => {
      conf.classList.add('hidden');
      layout.classList.remove('hidden');
      el('quantityInput').value = '1';
      el('reasonInput').value = '';
      if (el('preferredDeliverySelect').value.toLowerCase().includes('other')) {
        clearB2cFields();
      }
      document.querySelectorAll('.quick-chip').forEach((c) => c.classList.remove('active'));
      updateLiveSummary();
    });

    el('viewTrackerAfterConfirmBtn').addEventListener('click', () => {
      switchView('tracker');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    el('copyReceiptSummaryBtn').addEventListener('click', async () => {
      const summary = [
        `Order Reference: ${order.orderRef}`,
        `Model: ${order.model} (${order.hardware})`,
        `Product SKU: ${order.sku}`,
        `Quantity: ${order.quantity}`,
        `Currency: ${order.currency}`,
        `Delivery Address: ${deliveryText}`,
        `Recipient: ${order.firstName} ${order.lastName} | ${trackingEmail} | ${order.mobileNumber}`
      ].join('\n');
      await navigator.clipboard.writeText(summary);
      showToast('Order summary copied to clipboard!');
    });
  }

  // Order History Table & Exports
  function renderOrdersTable() {
    updateOrderCountBadges();
    const tbody = el('ordersTableBody');
    const q = (el('historySearchInput').value || '').trim().toLowerCase();

    const filtered = state.orders.filter((o) => {
      if (!q) return true;
      return [
        o.orderRef,
        o.verifiedEmail,
        o.model,
        o.sku,
        o.firstName,
        o.lastName,
        o.recipientName,
        o.street,
        o.city,
        o.postalCode,
        o.countryCode,
        o.preferredDelivery,
        o.alternateAddress
      ].some((v) => String(v || '').toLowerCase().includes(q));
    });

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:28px;color:#526863">No demo orders recorded yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((o, idx) => {
      const isIntl = isHiveIntlCountry(o.countryCode);
      const dest = (o.street || o.city)
        ? `${o.houseNumber || ''} ${o.street || ''}${o.street2 ? ', ' + o.street2 : ''}, ${o.city || ''} ${o.postalCode || ''}`.trim()
        : (o.alternateAddress || o.preferredDelivery);
      const fullRecipient = o.recipientName || `${o.firstName || ''} ${o.lastName || ''}`.trim();

      return `
        <tr>
          <td class="mono"><strong>${escapeHtml(o.orderRef)}</strong></td>
          <td>${escapeHtml(o.timestamp)}</td>
          <td class="mono">${escapeHtml(o.verifiedEmail)}</td>
          <td><strong>${escapeHtml(o.model)}</strong><br/><span class="sku-badge" style="margin-top:4px">${escapeHtml(o.sku)}</span></td>
          <td><strong>${escapeHtml(o.quantity)}</strong></td>
          <td><span class="country-tag ${isIntl ? 'intl' : ''}">${escapeHtml(o.countryCode || 'GB')}</span></td>
          <td>${escapeHtml(dest)}</td>
          <td>${escapeHtml(fullRecipient)}<br/><small style="color:#526863">${escapeHtml(o.mobileNumber)}</small></td>
          <td>
            <span class="sync-pill ${o.syncedToSheet ? 'synced' : 'local'}">
              ${o.syncedToSheet ? '✓ Synced' : 'Local'}
            </span>
          </td>
          <td>
            <button type="button" class="btn-row-mini" data-b2c-idx="${idx}">
              ⬇ ${isIntl ? 'Hive CSV' : 'Prolog CSV'}
            </button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-b2c-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = filtered[Number(btn.dataset.b2cIdx)];
        if (order) {
          const isIntl = isHiveIntlCountry(order.countryCode);
          const safeRef = order.orderRef.replace(/[^a-zA-Z0-9_-]/g, '_');
          downloadB2cTemplateCsv(
            [order],
            isIntl ? 'hive' : 'prolog',
            `${safeRef}_${isIntl ? 'Hive_IT_ES' : 'Prolog_UK_ROI'}.csv`
          );
        }
      });
    });
  }

  function exportFullOrdersCsv() {
    if (!state.orders.length) {
      showToast('No orders to export yet.', true);
      return;
    }
    const headers = [
      'Order Ref',
      'Timestamp',
      'Verified Google Email',
      'Which Model is needed',
      'Product SKU',
      'How Many Demo CMs are needed',
      'Currency Required',
      'Reason for Demo Terminal',
      'RCM Name for approval (If applicable)',
      'Destination Country',
      'What is the preferred address for delivery?',
      'First name',
      'Last name',
      'Street',
      'Street 2 (optional)',
      'House number',
      'Postal code',
      'City',
      'Company (optional)',
      'Full Delivery Address (Summary)',
      'Your preferred Email address',
      'Your preferred mobile number',
      'Status'
    ];

    const escapeCsv = (val) => {
      const s = String(val ?? '');
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };

    const lines = [
      headers.map(escapeCsv).join(','),
      ...state.orders.map((o) => [
        o.orderRef,
        o.timestamp,
        o.verifiedEmail,
        o.model,
        o.sku,
        o.quantity,
        o.currency,
        o.reason,
        o.rcmName,
        o.countryCode || 'GB',
        o.preferredDelivery,
        o.firstName || '',
        o.lastName || '',
        o.street || '',
        o.street2 || '',
        o.houseNumber || '',
        o.postalCode || '',
        o.city || '',
        o.company || '',
        o.alternateAddress,
        o.preferredEmail,
        o.mobileNumber,
        o.status || 'Pending'
      ].map(escapeCsv).join(','))
    ];

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Dojo_Demo_Orders_Master_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function syncPendingOrders() {
    const webAppUrl = (state.config.appsScriptWebAppUrl || '').trim();
    if (!webAppUrl) {
      openSetupModal();
      showToast('Connect your Google Sheet Apps Script Web App URL first.', true);
      return;
    }
    if (!state.auth || (!state.auth.workspaceToken && !state.auth.googleIdToken)) {
      showToast('Sign in with live Google Sign-In or Google Workspace first to authenticate sheet sync.', true);
      return;
    }

    const unsynced = state.orders.filter((o) => !o.syncedToSheet);
    if (!unsynced.length) {
      showToast('All orders are already synced to Google Sheets!');
      return;
    }

    let okCount = 0;
    for (const order of unsynced) {
      const ok = await pushOrderToAppsScript(order);
      if (ok) {
        order.syncedToSheet = true;
        okCount++;
      }
    }
    persistOrdersLocally();
    if (state.serverAvailable) {
      await fetch('/api/orders/replace', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.orders)
      }).catch(() => {});
    }
    renderOrdersTable();
    showToast(`Synced ${okCount} of ${unsynced.length} pending order(s) to Google Sheets.`);
  }

  function openSetupModal() {
    el('configWebAppUrlInput').value = state.config.appsScriptWebAppUrl || '';
    el('configClientIdInput').value = state.config.googleOAuthClientId || '';
    el('configAllowTestToggle').checked = state.config.allowLocalhostTestSignIn !== false;
    el('setupModalBackdrop').classList.remove('hidden');
  }

  function closeSetupModal() {
    el('setupModalBackdrop').classList.add('hidden');
  }

  async function saveSetupConfig() {
    state.config.appsScriptWebAppUrl = el('configWebAppUrlInput').value.trim();
    state.config.googleOAuthClientId = el('configClientIdInput').value.trim();
    state.config.allowLocalhostTestSignIn = el('configAllowTestToggle').checked;

    localStorage.setItem('dojo_demo_portal_config', JSON.stringify(state.config));
    if (state.serverAvailable) {
      try {
        await fetch('/api/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(state.config)
        });
      } catch (_) {}
    }

    closeSetupModal();
    updateSyncIndicator();
    renderAuthUI();
    initGoogleIdentityServices();
    fetchLiveSheetStats();
    showToast('Portal configuration saved!');
  }

  async function copyAppsScriptCode() {
    try {
      const res = await fetch('GoogleSheetBackend.gs', { cache: 'no-store' });
      if (res.ok) {
        const code = await res.text();
        await navigator.clipboard.writeText(code);
        showToast('Copied GoogleSheetBackend.gs to clipboard!');
        return;
      }
    } catch (_) {}
    showToast('Open GoogleSheetBackend.gs in your Demo-Ordering folder to copy the script.', true);
  }

  // Live Main-Page Partner & Model Volume Tracker
  function computeCombinedTrackerStats() {
    const modelsMap = {};
    PRODUCTS.forEach((p) => {
      modelsMap[p.name] = {
        name: p.name,
        sku: p.sku,
        orders: 0,
        units: 0,
        prologOrders: 0,
        prologUnits: 0,
        hiveOrders: 0,
        hiveUnits: 0
      };
    });

    const combined = {
      sourceLabel: 'Live Portal Data',
      totalOrders: 0,
      totalUnits: 0,
      prologOrders: 0,
      prologUnits: 0,
      hiveOrders: 0,
      hiveUnits: 0,
      models: modelsMap
    };

    // Start from Google Sheet stats if available, then add any unsynced local orders
    if (state.sheetStats && state.sheetStats.ok) {
      combined.sourceLabel = isAdminMode() ? 'Live Google Sheet' : 'Live Portal Data';
      combined.totalOrders = Number(state.sheetStats.totalOrders) || 0;
      combined.totalUnits = Number(state.sheetStats.totalUnits) || 0;
      combined.prologOrders = Number(state.sheetStats.prologOrders) || 0;
      combined.prologUnits = Number(state.sheetStats.prologUnits) || 0;
      combined.hiveOrders = Number(state.sheetStats.hiveOrders) || 0;
      combined.hiveUnits = Number(state.sheetStats.hiveUnits) || 0;

      const sheetModels = state.sheetStats.models || {};
      Object.keys(sheetModels).forEach((mName) => {
        const sm = sheetModels[mName];
        if (!modelsMap[mName]) {
          modelsMap[mName] = {
            name: mName,
            sku: sm.sku || '',
            orders: 0,
            units: 0,
            prologOrders: 0,
            prologUnits: 0,
            hiveOrders: 0,
            hiveUnits: 0
          };
        }
        modelsMap[mName].orders += Number(sm.orders) || 0;
        modelsMap[mName].units += Number(sm.units) || 0;
        modelsMap[mName].prologOrders += Number(sm.prologOrders) || 0;
        modelsMap[mName].prologUnits += Number(sm.prologUnits) || 0;
        modelsMap[mName].hiveOrders += Number(sm.hiveOrders) || 0;
        modelsMap[mName].hiveUnits += Number(sm.hiveUnits) || 0;
      });
    }

    const ordersToMerge = (state.sheetStats && state.sheetStats.ok)
      ? state.orders.filter((o) => !o.syncedToSheet)
      : state.orders;

    ordersToMerge.forEach((o) => {
      const qty = Math.max(1, parseInt(o.quantity, 10) || 1);
      const isHive = isHiveIntlCountry(o.countryCode);
      combined.totalOrders += 1;
      combined.totalUnits += qty;
      if (isHive) {
        combined.hiveOrders += 1;
        combined.hiveUnits += qty;
      } else {
        combined.prologOrders += 1;
        combined.prologUnits += qty;
      }

      const mName = o.model || 'Dojo Go';
      if (!modelsMap[mName]) {
        modelsMap[mName] = {
          name: mName,
          sku: o.sku || '',
          orders: 0,
          units: 0,
          prologOrders: 0,
          prologUnits: 0,
          hiveOrders: 0,
          hiveUnits: 0
        };
      }
      modelsMap[mName].orders += 1;
      modelsMap[mName].units += qty;
      if (isHive) {
        modelsMap[mName].hiveOrders += 1;
        modelsMap[mName].hiveUnits += qty;
      } else {
        modelsMap[mName].prologOrders += 1;
        modelsMap[mName].prologUnits += qty;
      }
    });

    return combined;
  }

  function parseGbTimestampMs(tsStr) {
    const s = String(tsStr || '').trim();
    // Matches dd/MM/yyyy HH:mm:ss or dd/MM/yyyy HH:mm
    const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
    if (m) {
      return new Date(
        Number(m[3]),
        Number(m[2]) - 1,
        Number(m[1]),
        Number(m[4] || 0),
        Number(m[5] || 0),
        Number(m[6] || 0)
      ).getTime();
    }
    const parsed = Date.parse(s);
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  function getCombinedTrackerOrdersList() {
    const merged = [];
    const hasSheetOrdersArray = Boolean(state.sheetStats && Array.isArray(state.sheetStats.orders));
    const sheetItems = [];

    const normalizeItem = (raw, idxWeight) => {
      const orderRef = String(raw.orderRef || '').trim();
      const timestamp = String(raw.timestamp || '').trim();
      const verifiedEmail = String(raw.verifiedEmail || '').trim().toLowerCase();
      const model = String(raw.model || 'Dojo Go').trim();
      const prodMatch = PRODUCTS.find((p) => p.name === model);
      const sku = String(raw.sku || (prodMatch ? prodMatch.sku : '')).trim();
      const quantity = Math.max(1, parseInt(raw.quantity, 10) || 1);
      const countryCode = String(raw.countryCode || 'GB').trim().toUpperCase();
      const partner = isHiveIntlCountry(countryCode) ? 'HIVE' : 'Prolog';

      return {
        orderRef,
        timestamp: timestamp || '—',
        sortMs: parseGbTimestampMs(timestamp),
        idxWeight,
        model,
        sku,
        quantity,
        countryCode,
        partner,
        verifiedEmail: verifiedEmail || '—'
      };
    };

    if (hasSheetOrdersArray) {
      state.sheetStats.orders.forEach((raw, i) => {
        if (!raw) return;
        const item = normalizeItem(raw, 50000 - i);
        sheetItems.push(item);
        merged.push(item);
      });
    }

    // Add local browser orders that aren't already represented in sheetItems
    state.orders.forEach((raw, i) => {
      if (!raw) return;
      const localItem = normalizeItem(raw, 100000 - i);
      if (hasSheetOrdersArray && raw.syncedToSheet) {
        const alreadyInSheet = sheetItems.some((s) =>
          s.orderRef === localItem.orderRef &&
          s.verifiedEmail === localItem.verifiedEmail &&
          s.model === localItem.model &&
          (s.sortMs === 0 || localItem.sortMs === 0 || Math.abs(s.sortMs - localItem.sortMs) < 10 * 60 * 1000)
        );
        if (alreadyInSheet) return;
      }
      merged.push(localItem);
    });

    merged.sort((a, b) => {
      if (b.sortMs !== a.sortMs) return b.sortMs - a.sortMs;
      return b.idxWeight - a.idxWeight;
    });

    return merged;
  }

  function renderTrackerOrdersTable() {
    const tbody = el('trackerOrdersTableBody');
    const showingLabel = el('trackerOrdersShowingLabel');
    if (!tbody) return;

    const allOrders = getCombinedTrackerOrdersList();
    const searchVal = (el('trackerOrdersSearchInput') ? el('trackerOrdersSearchInput').value : '').trim().toLowerCase();

    const filtered = allOrders.filter((o) => {
      if (!searchVal) return true;
      return [o.timestamp, o.model, o.sku, o.partner, o.countryCode, o.verifiedEmail, o.orderRef]
        .some((v) => String(v || '').toLowerCase().includes(searchVal));
    });

    const limitRaw = el('trackerOrdersLimitSelect') ? el('trackerOrdersLimitSelect').value : state.trackerOrdersLimit;
    state.trackerOrdersLimit = limitRaw;
    const limitNum = limitRaw === 'all' ? filtered.length : (parseInt(limitRaw, 10) || 10);
    const visible = filtered.slice(0, limitNum);

    if (showingLabel) {
      if (!filtered.length) {
        showingLabel.textContent = searchVal
          ? 'No matching orders found'
          : 'No orders recorded yet';
      } else if (limitRaw === 'all' || filtered.length <= visible.length) {
        showingLabel.textContent = `Showing all ${filtered.length} order${filtered.length === 1 ? '' : 's'}`;
      } else {
        showingLabel.textContent = `Showing latest ${visible.length} of ${filtered.length} orders`;
      }
    }

    if (!visible.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:28px;color:#526863">${
        searchVal ? 'No orders match your search filter.' : 'No demo orders placed yet.'
      }</td></tr>`;
      return;
    }

    tbody.innerHTML = visible.map((o) => {
      const isHive = o.partner === 'HIVE';
      return `
        <tr>
          <td class="mono" style="white-space:nowrap">${escapeHtml(o.timestamp)}</td>
          <td>
            <div class="tracker-product-cell">
              <strong>${escapeHtml(o.model)}</strong>
              ${o.sku ? `<span class="sku-badge">${escapeHtml(o.sku)}</span>` : ''}
            </div>
          </td>
          <td><strong>${escapeHtml(o.quantity)}</strong></td>
          <td>
            <span class="partner-badge ${isHive ? 'hive' : 'prolog'}">
              <i class="legend-dot ${isHive ? 'hive' : 'prolog'}"></i>
              ${escapeHtml(o.partner)}
            </span>
          </td>
          <td class="mono">${escapeHtml(o.verifiedEmail)}</td>
        </tr>
      `;
    }).join('');
  }

  function renderTrackerDashboard() {
    if (!el('mainTrackerSection')) return;
    const stats = computeCombinedTrackerStats();
    const combinedOrdersList = getCombinedTrackerOrdersList();
    const navBadgeCount = Math.max(stats.totalOrders, combinedOrdersList.length);
    if (el('trackerNavCountBadge')) {
      el('trackerNavCountBadge').textContent = String(navBadgeCount);
    }

    renderTrackerOrdersTable();

    const byUnits = state.trackerMetric === 'units';

    el('trackerSourceBadge').textContent = stats.sourceLabel;
    el('kpiTotalOrders').textContent = String(stats.totalOrders);
    el('kpiTotalUnitsSub').textContent = `${stats.totalUnits} total terminal${stats.totalUnits === 1 ? '' : 's'} ordered`;

    const totalMetric = byUnits ? stats.totalUnits : stats.totalOrders;
    const prologMetric = byUnits ? stats.prologUnits : stats.prologOrders;
    const hiveMetric = byUnits ? stats.hiveUnits : stats.hiveOrders;
    const prologPct = totalMetric > 0 ? Math.round((prologMetric / totalMetric) * 100) : 0;
    const hivePct = totalMetric > 0 ? (100 - prologPct) : 0;

    el('kpiPrologMain').textContent = byUnits ? `${stats.prologUnits} units` : `${stats.prologOrders} orders`;
    el('kpiPrologSub').textContent = `${stats.prologOrders} order${stats.prologOrders === 1 ? '' : 's'} · ${stats.prologUnits} units (${prologPct}%)`;

    el('kpiHiveMain').textContent = byUnits ? `${stats.hiveUnits} units` : `${stats.hiveOrders} orders`;
    el('kpiHiveSub').textContent = `${stats.hiveOrders} order${stats.hiveOrders === 1 ? '' : 's'} · ${stats.hiveUnits} units (${hivePct}%)`;

    const modelsArr = Object.values(stats.models).sort((a, b) => {
      const diff = byUnits ? (b.units - a.units) : (b.orders - a.orders);
      return diff !== 0 ? diff : (b.units - a.units);
    });

    const topModel = modelsArr[0];
    if (topModel && topModel.orders > 0) {
      el('kpiTopModel').textContent = topModel.name;
      el('kpiTopModelSub').textContent = `${topModel.units} unit${topModel.units === 1 ? '' : 's'} across ${topModel.orders} order${topModel.orders === 1 ? '' : 's'}`;
    } else {
      el('kpiTopModel').textContent = '—';
      el('kpiTopModelSub').textContent = 'No orders placed yet';
    }

    // 1. Render Partner Donut + Comparison Bars
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const prologDash = totalMetric > 0 ? (prologMetric / totalMetric) * circumference : 0;
    const hiveDash = totalMetric > 0 ? circumference - prologDash : 0;

    el('partnerChartContainer').innerHTML = `
      <div class="partner-split-wrap">
        <div class="donut-stage">
          <svg width="158" height="158" viewBox="0 0 158 158" aria-hidden="true">
            <circle cx="79" cy="79" r="${radius}" fill="none" stroke="#E6EEEC" stroke-width="18" />
            ${totalMetric > 0 ? `
              <circle
                cx="79" cy="79" r="${radius}" fill="none"
                stroke="#00C48C" stroke-width="18"
                stroke-dasharray="${prologDash} ${circumference}"
                transform="rotate(-90 79 79)"
              />
              <circle
                cx="79" cy="79" r="${radius}" fill="none"
                stroke="#0EA5E9" stroke-width="18"
                stroke-dasharray="${hiveDash} ${circumference}"
                stroke-dashoffset="${-prologDash}"
                transform="rotate(-90 79 79)"
              />
            ` : ''}
          </svg>
          <div class="donut-center">
            <strong>${totalMetric}</strong>
            <span>${byUnits ? 'Total Units' : 'Total Orders'}</span>
          </div>
        </div>

        <div class="partner-bars-list">
          <div class="partner-bar-row">
            <div class="partner-bar-top">
              <strong>🇬🇧🇮🇪 Prolog (UK &amp; ROI)</strong>
              <span><strong>${stats.prologUnits} units</strong> · ${stats.prologOrders} orders (${prologPct}%)</span>
            </div>
            <div class="partner-bar-track">
              <div class="partner-bar-fill prolog" style="width:${prologPct}%"></div>
            </div>
          </div>

          <div class="partner-bar-row">
            <div class="partner-bar-top">
              <strong>🇮🇹🇪🇸 Hive (Italy &amp; Spain)</strong>
              <span><strong>${stats.hiveUnits} units</strong> · ${stats.hiveOrders} orders (${hivePct}%)</span>
            </div>
            <div class="partner-bar-track">
              <div class="partner-bar-fill hive" style="width:${hivePct}%"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    // 2. Render 6-Model Stacked Horizontal Volume & Order Chart
    el('modelChartCaption').textContent = byUnits ? 'Sorted by terminal unit volume' : 'Sorted by number of orders';
    const maxVal = Math.max(1, ...modelsArr.map((m) => (byUnits ? m.units : m.orders)));

    el('modelsChartContainer').innerHTML = `
      <div class="model-bars-list">
        ${modelsArr.map((m) => {
          const pVal = byUnits ? m.prologUnits : m.prologOrders;
          const hVal = byUnits ? m.hiveUnits : m.hiveOrders;
          const pPct = Math.round((pVal / maxVal) * 1000) / 10;
          const hPct = Math.round((hVal / maxVal) * 1000) / 10;
          return `
            <div class="model-bar-item">
              <div class="model-bar-label">
                <strong>${escapeHtml(m.name)}</strong>
                <code>${escapeHtml(m.sku)}</code>
              </div>
              <div class="model-bar-track" title="Prolog: ${m.prologUnits} units (${m.prologOrders} orders) | Hive: ${m.hiveUnits} units (${m.hiveOrders} orders)">
                <div class="model-seg-prolog" style="width:${pPct}%"></div>
                <div class="model-seg-hive" style="width:${hPct}%"></div>
              </div>
              <div class="model-bar-stats">
                ${m.units} unit${m.units === 1 ? '' : 's'} <small>(${m.orders} ord)</small>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function switchView(viewName) {
    const isOrder = viewName === 'order';
    const isTracker = viewName === 'tracker';
    const isHistory = viewName === 'history';

    el('orderView').classList.toggle('hidden', !isOrder);
    if (el('trackerView')) el('trackerView').classList.toggle('hidden', !isTracker);
    el('historyView').classList.toggle('hidden', !isHistory);

    el('tabOrderBtn').classList.toggle('active', isOrder);
    if (el('tabTrackerBtn')) el('tabTrackerBtn').classList.toggle('active', isTracker);
    el('tabHistoryBtn').classList.toggle('active', isHistory);

    if (isTracker) renderTrackerDashboard();
    if (isHistory) renderOrdersTable();
  }

  function wireEvents() {
    el('tabOrderBtn').addEventListener('click', () => switchView('order'));
    if (el('tabTrackerBtn')) {
      el('tabTrackerBtn').addEventListener('click', () => switchView('tracker'));
    }
    el('tabHistoryBtn').addEventListener('click', () => switchView('history'));
    el('brandHomeLink').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('order');
    });

    // Collapsible sections 1–4
    document.querySelectorAll('.collapsible-header').forEach((header) => {
      const stepNum = header.dataset.toggleStep;
      header.addEventListener('click', () => toggleStepCard(stepNum));
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleStepCard(stepNum);
        }
      });
    });

    if (el('expandAllStepsBtn')) {
      el('expandAllStepsBtn').addEventListener('click', () => {
        [1, 2, 3, 4].forEach((n) => setStepCollapsed(n, false));
      });
    }
    if (el('collapseAllStepsBtn')) {
      el('collapseAllStepsBtn').addEventListener('click', () => {
        [1, 2, 3, 4].forEach((n) => setStepCollapsed(n, true));
      });
    }

    el('workspaceSignInBtn').addEventListener('click', startWorkspacePopupAuth);
    el('signOutBtn').addEventListener('click', signOut);

    document.querySelectorAll('.test-chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const email = btn.dataset.testEmail;
        const name = btn.dataset.testName;
        if (!isEmailDomainAllowed(email)) {
          rejectSignIn(email);
          return;
        }
        completeSignIn({
          email,
          name,
          picture: '',
          method: 'Local Preview Sign-In',
          expiresAt: Date.now() + 3600 * 1000
        });
      });
    });

    el('qtyMinusBtn').addEventListener('click', () => {
      const inp = el('quantityInput');
      const v = Math.max(1, (parseInt(inp.value, 10) || 1) - 1);
      inp.value = String(v);
      updateLiveSummary();
    });
    el('qtyPlusBtn').addEventListener('click', () => {
      const inp = el('quantityInput');
      const v = Math.min(100, (parseInt(inp.value, 10) || 1) + 1);
      inp.value = String(v);
      updateLiveSummary();
    });
    el('quantityInput').addEventListener('input', updateLiveSummary);

    document.querySelectorAll('.currency-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        setCurrencyProgrammatically(opt.dataset.currency);
        updateLiveSummary();
      });
    });

    document.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.quick-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        el('reasonInput').value = chip.dataset.reason;
      });
    });

    el('countryCodeSelect').addEventListener('change', handleCountryChange);
    el('preferredDeliverySelect').addEventListener('change', handleOfficeChange);
    el('preferredEmailInput').addEventListener('input', checkPreferredEmailTypo);

    el('demoOrderForm').addEventListener('submit', handleOrderSubmit);
    el('sidebarSubmitBtn').addEventListener('click', () => {
      el('demoOrderForm').requestSubmit();
    });

    el('historySearchInput').addEventListener('input', renderOrdersTable);
    el('exportCsvBtn').addEventListener('click', exportFullOrdersCsv);
    el('exportPrologTemplateBtn').addEventListener('click', () => {
      const prologOrders = state.orders.filter((o) => isPrologCountry(o.countryCode));
      downloadB2cTemplateCsv(prologOrders, 'prolog');
    });
    el('exportIntlTemplateBtn').addEventListener('click', () => {
      const intlOrders = state.orders.filter((o) => isHiveIntlCountry(o.countryCode));
      downloadB2cTemplateCsv(intlOrders, 'hive');
    });
    el('syncPendingBtn').addEventListener('click', syncPendingOrders);

    if (el('metricUnitsBtn') && el('metricOrdersBtn')) {
      el('metricUnitsBtn').addEventListener('click', () => {
        state.trackerMetric = 'units';
        el('metricUnitsBtn').classList.add('active');
        el('metricOrdersBtn').classList.remove('active');
        renderTrackerDashboard();
      });
      el('metricOrdersBtn').addEventListener('click', () => {
        state.trackerMetric = 'orders';
        el('metricOrdersBtn').classList.add('active');
        el('metricUnitsBtn').classList.remove('active');
        renderTrackerDashboard();
      });
    }

    if (el('trackerOrdersLimitSelect')) {
      el('trackerOrdersLimitSelect').addEventListener('change', () => {
        state.trackerOrdersLimit = el('trackerOrdersLimitSelect').value;
        renderTrackerOrdersTable();
      });
    }
    if (el('trackerOrdersSearchInput')) {
      el('trackerOrdersSearchInput').addEventListener('input', renderTrackerOrdersTable);
    }

    el('openSetupModalBtn').addEventListener('click', openSetupModal);
    el('inlineOpenSetupBtn').addEventListener('click', openSetupModal);
    el('closeSetupModalBtn').addEventListener('click', closeSetupModal);
    el('cancelSetupModalBtn').addEventListener('click', closeSetupModal);
    el('saveSetupConfigBtn').addEventListener('click', saveSetupConfig);
    el('copyAppsScriptBtn').addEventListener('click', copyAppsScriptCode);
    el('setupModalBackdrop').addEventListener('click', (e) => {
      if (e.target === el('setupModalBackdrop')) closeSetupModal();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireEvents();
    loadInitialState();
  });
})();
