const i18n = {
  en: {
    title: 'AI Lab Pro',
    heroKicker: 'Self-hosted AI stack',
    subtitle: 'Launch chat, agents, gateways, and ops tools from one control deck.',
    checking: 'Checking...',
    never: 'Never',
    searchPlaceholder: 'Jump to a service…',
    searchAria: 'Search services',
    searchClear: 'Clear search',
    statStatus: 'Fleet',
    statUptime: 'Session',
    statDate: 'Today',
    statSynced: 'Synced',
    noResults: 'No results found!',
    categoriesAria: 'Service categories',
    categoriesTitle: 'Categories',
    closeCategories: 'Close categories',
    catalogFilters: 'Service filters',
    allCategories: 'All services',
    profilesAria: 'Profiles',
    allProfiles: 'All profiles',
    dailyServices: 'Daily services',
    optionalServices: 'Optional services',
    externalServices: 'External services',
    clearProfile: 'Clear profile filter',
    closeProfiles: 'Close profiles',
    findProfile: 'Find a profile',
    noProfiles: 'No matching profiles',
    serviceCount: '{count} results',
    oneService: '1 result',
    dailyCard: 'Daily',
    externalCard: 'External',
    modelsTitle: 'Active Models',
    modelsSubtitle: 'Live inventory from LiteLLM for this environment.',
    loading: 'Loading...',
    healthCheck: 'Health',
    footerTagline: 'Self-hosted control deck',
    version: 'Version',
    helpTitle: 'Keyboard Shortcuts',
    helpSearch: 'Focus search',
    helpClear: 'Clear search',
    helpHelp: 'Show this help',
    helpRefresh: 'Refresh status',
    helpTheme: 'Toggle theme',
    helpSettings: 'Open settings',
    helpEnv: 'Switch environment',
    toastCopied: '✅ URL copied!',
    toastCopyFail: '❌ Copy failed',
    toastRefreshed: '🔄 Status refreshed!',
    toastSettingsSaved: '⚙️ Settings saved',
    toastInvalidDomain: '❌ Invalid domain',
    toastDomainRequired: '❌ Base domain required for server mode',
    toastLocalHostRequired: '❌ Local host / IP required for local mode',
    toastSwitchedLocal: '🖥️ Switched to Local',
    toastSwitchedServer: '🌐 Switched to Server',
    allOnline: (n) => `All services active (${n}/${n})`,
    allOnlineShort: (n) => `All up · ${n}`,
    partialOnline: (a, b) => `${a} of ${b} active`,
    partialOnlineShort: (a, b) => `${a}/${b} up`,
    allOffline: 'Services unavailable',
    allOfflineShort: 'Offline',
    statusOnline: '● Online',
    statusOffline: '○ Offline',
    statusChecking: '...',
    statusError: '○ Error',
    allUp: 'All up',
    envLocal: 'Local',
    envServer: 'Server',
    envLocalDesc: 'host:port (LAN IP ok)',
    envServerDesc: 'subdomains',
    envBadgeLocal: 'Local',
    envBadgeServer: 'Server',
    settingsTitle: 'Settings',
    environment: 'Environment',
    localHost: 'Local host / IP',
    localHostHelp: 'Replaces localhost in local mode (e.g. 192.168.1.23 or http://192.168.1.23/)',
    localHostPlaceholder: '192.168.1.23',
    baseDomain: 'Base Domain',
    baseDomainHelp: 'Used for subdomain access in server mode (e.g. chat.lab.example.com)',
    litellmApiKey: 'LiteLLM API Key',
    litellmApiKeyHelp: 'Virtual key for this environment (local and server keys are stored separately)',
    litellmApiKeyPlaceholder: 'sk-…',
    showApiKey: 'Show API key',
    hideApiKey: 'Hide API key',
    modelsNeedKey: 'Add a LiteLLM API key in Settings to show models',
    featuredTitle: 'Featured',
    featuredPrev: 'Previous featured',
    featuredNext: 'Next featured',
    cancel: 'Cancel',
    save: 'Save',
  },
  fa: {
    title: 'مرکز کنترل AI Lab Pro',
    heroKicker: 'پشته هوش مصنوعی خودمیزبان',
    subtitle: 'چت، عامل‌ها، درگاه‌ها و ابزارهای عملیات را از یک داشبورد کنترل باز کنید.',
    checking: 'در حال بررسی...',
    never: 'هرگز',
    searchPlaceholder: 'پرش به سرویس…',
    searchAria: 'جستجوی سرویس‌ها',
    searchClear: 'پاک کردن جستجو',
    statStatus: 'ناوگان',
    statUptime: 'نشست',
    statDate: 'امروز',
    statSynced: 'همگام',
    noResults: 'نتیجه‌ای یافت نشد!',
    categoriesAria: 'دسته‌بندی سرویس‌ها',
    categoriesTitle: 'دسته‌بندی‌ها',
    closeCategories: 'بستن دسته‌بندی‌ها',
    catalogFilters: 'فیلترهای سرویس‌ها',
    allCategories: 'همهٔ سرویس‌ها',
    profilesAria: 'پروفایل‌ها',
    allProfiles: 'همهٔ پروفایل‌ها',
    dailyServices: 'سرویس‌های روزمره',
    optionalServices: 'سرویس‌های اختیاری',
    externalServices: 'سرویس‌های خارج از Compose',
    clearProfile: 'پاک کردن فیلتر پروفایل',
    closeProfiles: 'بستن پروفایل‌ها',
    findProfile: 'جست‌وجوی پروفایل',
    noProfiles: 'پروفایلی پیدا نشد',
    serviceCount: '{count} نتیجه',
    oneService: '۱ نتیجه',
    dailyCard: 'روزمره',
    externalCard: 'خارج از Compose',
    modelsTitle: 'مدل‌های فعال',
    modelsSubtitle: 'فهرست زنده از LiteLLM برای همین محیط.',
    loading: 'در حال بارگذاری...',
    healthCheck: 'سلامت',
    footerTagline: 'داشبورد کنترل خودمیزبان',
    version: 'نسخه',
    helpTitle: 'میانبرهای کیبورد',
    helpSearch: 'فوکوس روی جستجو',
    helpClear: 'پاک کردن جستجو',
    helpHelp: 'نمایش این راهنما',
    helpRefresh: 'بروزرسانی وضعیت',
    helpTheme: 'تغییر تم',
    helpSettings: 'تنظیمات',
    helpEnv: 'تغییر محیط',
    toastCopied: '✅ آدرس کپی شد!',
    toastCopyFail: '❌ خطا در کپی',
    toastRefreshed: '🔄 وضعیت بروزرسانی شد!',
    toastSettingsSaved: '⚙️ تنظیمات ذخیره شد',
    toastInvalidDomain: '❌ دامنه نامعتبر',
    toastDomainRequired: '❌ برای حالت سرور، دامنه پایه الزامی است',
    toastLocalHostRequired: '❌ برای حالت محلی، میزبان / IP الزامی است',
    toastSwitchedLocal: '🖥️ تغییر به حالت محلی',
    toastSwitchedServer: '🌐 تغییر به حالت سرور',
    allOnline: (n) => `همه سرویس‌ها فعال (${n}/${n})`,
    allOnlineShort: (n) => `همه فعال · ${n}`,
    partialOnline: (a, b) => `${a} از ${b} فعال`,
    partialOnlineShort: (a, b) => `${a}/${b} فعال`,
    allOffline: 'سرویس‌ها در دسترس نیستند',
    allOfflineShort: 'آفلاین',
    statusOnline: '● آنلاین',
    statusOffline: '○ آفلاین',
    statusChecking: '...',
    statusError: '○ خطا',
    allUp: 'همه فعال',
    envLocal: 'محلی',
    envServer: 'سرور',
    envLocalDesc: 'میزبان:پورت (IP شبکه خانگی)',
    envServerDesc: 'ساب‌دامین',
    envBadgeLocal: 'محلی',
    envBadgeServer: 'سرور',
    settingsTitle: 'تنظیمات',
    environment: 'محیط',
    localHost: 'میزبان / IP محلی',
    localHostHelp: 'جایگزین localhost در حالت محلی (مثلاً 192.168.1.23 یا http://192.168.1.23/)',
    localHostPlaceholder: '192.168.1.23',
    baseDomain: 'دامنه پایه',
    baseDomainHelp: 'برای ساب‌دامین در حالت سرور (مثلاً chat.lab.example.com)',
    litellmApiKey: 'کلید API لایت‌ال‌ال‌ام',
    litellmApiKeyHelp: 'کلید مجازی برای همین محیط (کلیدهای محلی و سرور جداگانه ذخیره می‌شوند)',
    litellmApiKeyPlaceholder: 'sk-…',
    showApiKey: 'نمایش کلید',
    hideApiKey: 'مخفی کردن کلید',
    modelsNeedKey: 'برای نمایش مدل‌ها، کلید LiteLLM را در تنظیمات وارد کنید',
    featuredTitle: 'ویژه',
    featuredPrev: 'قبلی',
    featuredNext: 'بعدی',
    cancel: 'انصراف',
    save: 'ذخیره',
  },
};

/* Stable card IDs in carousel order. */
const FEATURED_SERVICE_IDS = ['open-webui', 'litellm', 'grafana', 'mattermost', 'portainer'];

const FEATURED_VISIBLE = 3;
const FEATURED_ROTATE_MS = 5000;

const {services, categories: categoryConfig} = window.AI_LAB_CATALOG;

/* ============================================
State
============================================ */
/** Loopback, RFC1918 LAN IPs, and *.local → default to Local lab mode. */
function isLocalLabHost(hostname) {
  const h = String(hostname || '')
    .trim()
    .toLowerCase()
    .replace(/^\[|\]$/g, '');
  if (!h || h === 'localhost' || h === '0.0.0.0' || h === '::1' || h === '127.0.0.1') {
    return true;
  }
  if (h.endsWith('.local')) return true;
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (!m) return false;
  const a = Number(m[1]);
  const b = Number(m[2]);
  if (a === 10 || a === 127) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  return false;
}

const _isLocalLabHost = isLocalLabHost(window.location.hostname);
const _isLocalhost = _isLocalLabHost;

function defaultEnv() {
  return localStorage.getItem('env') || (_isLocalLabHost ? 'local' : 'server');
}

function apiKeyStorageKey(env) {
  return env === 'server' ? 'litellmApiKeyServer' : 'litellmApiKeyLocal';
}

function getLitellmApiKey(env) {
  const resolved =
    env || (typeof state !== 'undefined' && state.env) || defaultEnv();
  return localStorage.getItem(apiKeyStorageKey(resolved)) || '';
}

function setLitellmApiKey(key, env) {
  const resolved = env || state.env;
  const storageKey = apiKeyStorageKey(resolved);
  if (key) localStorage.setItem(storageKey, key);
  else localStorage.removeItem(storageKey);
}

function migrateLegacyApiKey() {
  const legacy = localStorage.getItem('litellmApiKey');
  if (!legacy) return;
  const env = defaultEnv();
  if (!getLitellmApiKey(env)) setLitellmApiKey(legacy, env);
  localStorage.removeItem('litellmApiKey');
}

migrateLegacyApiKey();

/** Normalize pasted LAN URLs: "http://192.168.1.23/" → "192.168.1.23" */
function normalizeLocalHost(raw) {
  let host = String(raw || '').trim();
  if (!host) return '';
  host = host.replace(/^https?:\/\//i, '');
  host = host.split('/')[0];
  host = host.split('@').pop();
  return host.trim();
}

function defaultLocalHost() {
  const stored = localStorage.getItem('localHost');
  if (stored) return normalizeLocalHost(stored) || 'localhost';
  const pageHost = window.location.hostname;
  if (pageHost && !['localhost', '127.0.0.1', '0.0.0.0', '::1', ''].includes(pageHost)) {
    return pageHost;
  }
  return 'localhost';
}

const state = {
  lang: localStorage.getItem('lang') || 'en',
  theme: localStorage.getItem('theme') || 'dark',
  env: defaultEnv(),
  baseDomain: localStorage.getItem('baseDomain') || 'lab.example.com',
  localHost: defaultLocalHost(),
  startTime: Date.now(),
};

const settingsDraftKeys = {
  local: getLitellmApiKey('local'),
  server: getLitellmApiKey('server'),
};

const featuredCarousel = {
  index: 0,
  timer: null,
  paused: false,
  dragging: false,
  dragMoved: false,
  suppressClick: false,
  startX: 0,
  lastX: 0,
  baseTranslate: 0,
  pointerId: null,
};

const t = () => i18n[state.lang];

/* ============================================
URL Builders (the core of the routing logic)
============================================ */
function getServiceUrl(svc) {
  if (state.env === 'local') {
    return `http://${state.localHost}:${svc.localPort}${svc.urlPath || ''}`;
  }
  return `https://${svc.subdomain}.${state.baseDomain}${svc.urlPath || ''}`;
}

function getServiceHealth(svc) {
  const path = svc.healthPath || '/';
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (state.env === 'local') {
    // Prefer same-origin /dash/probe/<port>/… (nginx → host port). Opaque no-cors
    // responses are NOT trustworthy — browsers can resolve them even when refused.
    const pageHost = window.location.hostname;
    const sameHost = state.localHost === pageHost ||
      (state.localHost === 'localhost' && ['127.0.0.1', '[::1]'].includes(pageHost));
    if (svc.sameOriginProbe && sameHost && window.location.pathname.startsWith('/dash/')) {
      return `${window.location.origin}/dash/probe/${svc.localPort}${normalized}`;
    }
    return `http://${state.localHost}:${svc.directHealthPort || svc.localPort}${normalized}`;
  }
  return `https://${svc.subdomain}.${state.baseDomain}${normalized}`;
}

function getServiceDisplay(svc) {
  if (state.env === 'local') {
    return `${state.localHost}:${svc.localPort}${svc.urlPath || ''}`;
  }
  return `${svc.subdomain}.${state.baseDomain}${svc.urlPath || ''}`;
}

// LiteLLM's API base (used for fetching models)
function getApiBaseUrl() {
  const litellm = services.find((service) => service.id === 'litellm');
  if (!litellm) return window.location.origin;
  if (state.env === 'local') {
    return `http://${state.localHost}:${litellm.localPort}`;
  }
  return `https://${litellm.subdomain}.${state.baseDomain}`;
}

/* ============================================
Theme Management
============================================ */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute('content', state.theme === 'light' ? '#f1f5f9' : '#05050f');
  localStorage.setItem('theme', state.theme);
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  showToast(state.theme === 'light' ? '☀️ Light mode' : '🌙 Dark mode');
}

/* ============================================
Environment Indicator
============================================ */
function updateEnvBadge() {
  const dot = document.getElementById('env-dot');
  const label = document.getElementById('env-label');
  const tr = t();
  if (state.env === 'local') {
    label.textContent = tr.envBadgeLocal;
    dot.classList.remove('server');
    dot.classList.add('local');
  } else {
    label.textContent = tr.envBadgeServer;
    dot.classList.remove('local');
    dot.classList.add('server');
  }
}

function switchEnvironment() {
  const newEnv = state.env === 'local' ? 'server' : 'local';
  state.env = newEnv;
  localStorage.setItem('env', state.env);
  updateEnvBadge();
  renderServices();
  refreshStatus();
  showToast(newEnv === 'local' ? t().toastSwitchedLocal : t().toastSwitchedServer);
}

/* ============================================
Language Management
============================================ */
function applyLanguage() {
  const tr = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-fa', state.lang === 'fa');

  // Update text
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (tr[key]) el.innerHTML = tr[key];
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (tr[key]) el.placeholder = tr[key];
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (tr[key]) {
      el.setAttribute('aria-label', tr[key]);
      el.title = tr[key];
    }
  });

  // Update flag
  document.getElementById('lang-flag').textContent = state.lang === 'fa' ? '🇬🇧' : '🇮🇷';

  // Update page title
  document.title = tr.title;

  const featuredPrev = document.getElementById('featured-prev');
  const featuredNext = document.getElementById('featured-next');
  if (featuredPrev) {
    featuredPrev.setAttribute('aria-label', tr.featuredPrev);
    featuredPrev.title = tr.featuredPrev;
  }
  if (featuredNext) {
    featuredNext.setAttribute('aria-label', tr.featuredNext);
    featuredNext.title = tr.featuredNext;
  }

  localStorage.setItem('lang', state.lang);

  updateEnvBadge();
  renderServices();
  updateGlobalStatus();
  updateMeta();
}

function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'fa' : 'en';
  applyLanguage();
}

/* ============================================
Settings Management
============================================ */
function syncApiKeyField(env) {
  const apiKeyInput = document.getElementById('litellm-api-key');
  if (!apiKeyInput) return;
  apiKeyInput.dataset.envBound = env;
  apiKeyInput.value = settingsDraftKeys[env] || '';
  apiKeyInput.type = 'password';
  const toggle = document.getElementById('toggle-api-key');
  if (toggle) {
    toggle.setAttribute('aria-pressed', 'false');
    toggle.setAttribute('aria-label', t().showApiKey);
    toggle.title = t().showApiKey;
    toggle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
  }
}

function stashApiKeyDraftFromInput() {
  const apiKeyInput = document.getElementById('litellm-api-key');
  if (!apiKeyInput) return;
  const bound = apiKeyInput.dataset.envBound || state.env;
  settingsDraftKeys[bound] = apiKeyInput.value;
}

function syncSettingsEnvFields(env) {
  const localGroup = document.getElementById('setting-local-host');
  const domainGroup = document.getElementById('setting-base-domain');
  const isLocal = env === 'local';
  if (localGroup) localGroup.hidden = !isLocal;
  if (domainGroup) domainGroup.hidden = isLocal;
}

function openSettings() {
  const modal = document.getElementById('settings-modal');
  const baseDomainInput = document.getElementById('base-domain');
  const localHostInput = document.getElementById('local-host');
  settingsDraftKeys.local = getLitellmApiKey('local');
  settingsDraftKeys.server = getLitellmApiKey('server');
  document.getElementById('env-local').checked = state.env === 'local';
  document.getElementById('env-server').checked = state.env === 'server';
  baseDomainInput.value = state.baseDomain;
  baseDomainInput.disabled = false;
  if (localHostInput) localHostInput.value = state.localHost;
  syncSettingsEnvFields(state.env);
  syncApiKeyField(state.env);
  modal.classList.add('show');
}

function closeSettings(e) {
  if (e.target === e.currentTarget) {
    document.getElementById('settings-modal').classList.remove('show');
  }
}

function closeSettingsDirect() {
  document.getElementById('settings-modal').classList.remove('show');
}

function saveSettings() {
  const newEnv = document.querySelector('input[name="env"]:checked').value;
  const newDomain = document.getElementById('base-domain').value.trim();
  const localHostInput = document.getElementById('local-host');
  const newLocalHost = normalizeLocalHost(
    localHostInput ? localHostInput.value : state.localHost,
  );
  const tr = t();

  if (newEnv === 'server' && !newDomain) {
    showToast(tr.toastDomainRequired);
    return;
  }
  if (newEnv === 'local' && !newLocalHost) {
    showToast(tr.toastLocalHostRequired);
    return;
  }

  stashApiKeyDraftFromInput();

  const prevLocal = getLitellmApiKey('local');
  const prevServer = getLitellmApiKey('server');
  const nextLocal = (settingsDraftKeys.local || '').trim();
  const nextServer = (settingsDraftKeys.server || '').trim();

  const envChanged = newEnv !== state.env;
  const domainChanged = newDomain && newDomain !== state.baseDomain;
  const hostChanged = newLocalHost !== state.localHost;
  const keyChanged = nextLocal !== prevLocal || nextServer !== prevServer;

  state.env = newEnv;
  if (newDomain) state.baseDomain = newDomain;
  if (newLocalHost) state.localHost = newLocalHost;

  localStorage.setItem('env', state.env);
  localStorage.setItem('baseDomain', state.baseDomain);
  localStorage.setItem('localHost', state.localHost);
  setLitellmApiKey(nextLocal, 'local');
  setLitellmApiKey(nextServer, 'server');
  settingsDraftKeys.local = nextLocal;
  settingsDraftKeys.server = nextServer;

  updateEnvBadge();
  closeSettingsDirect();
  showToast(tr.toastSettingsSaved);

  if (envChanged || domainChanged || hostChanged) {
    renderServices();
    refreshStatus();
  } else if (keyChanged) {
    loadModels();
  }
}

function setupSettingsListeners() {
  document.querySelectorAll('input[name="env"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      stashApiKeyDraftFromInput();
      syncSettingsEnvFields(e.target.value);
      syncApiKeyField(e.target.value);
    });
  });

  const toggle = document.getElementById('toggle-api-key');
  const apiKeyInput = document.getElementById('litellm-api-key');
  if (toggle && apiKeyInput) {
    toggle.addEventListener('click', () => {
      const showing = apiKeyInput.type === 'text';
      apiKeyInput.type = showing ? 'password' : 'text';
      toggle.setAttribute('aria-pressed', showing ? 'false' : 'true');
      const label = showing ? t().showApiKey : t().hideApiKey;
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.innerHTML = showing
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M9.9 4.24A10.94 10.94 0 0 1 12 5c7 0 11 7 11 7a21.9 21.9 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 0 1-4.24-4.24"/><path d="M1 1l22 22"/></svg>`;
    });
  }
}

/* ============================================
Service Filters
============================================ */
const catalogFilters = {category: '', profile: 'all'};

function servicesInEnvironment() {
  return services.filter((service) => state.env === 'local' || !service.localOnly);
}

function profileLabel(profile) {
  return {
    all: t().allProfiles,
    daily: t().dailyServices,
    optional: t().optionalServices,
    external: t().externalServices,
  }[profile] || profile.slice('profile:'.length);
}

function profileMatches(card, profile) {
  switch (profile) {
    case 'all': return true;
    case 'daily': return card.dataset.startup === 'daily';
    case 'optional': return card.dataset.startup === 'optional';
    case 'external': return card.dataset.startup === 'external';
    default: return `profile:${card.dataset.profile}` === profile;
  }
}

function renderCategoryTabs(visibleServices) {
  const categories = ['', ...Object.keys(categoryConfig).filter((key) =>
    visibleServices.some((service) => service.category === key),
  )];
  if (!categories.includes(catalogFilters.category)) catalogFilters.category = '';
  const buttons = categories.map((key) => {
    const category = categoryConfig[key];
    return `
      <button type="button" class="category-tab" data-tab="${key}" aria-controls="main-content">
        ${category ? `<span class="category-tab-icon" aria-hidden="true">${category.icon}</span>` : ''}
        <span class="category-tab-label">${category ? category[state.lang] : t().allCategories}</span>
        <span class="category-tab-count"></span>
      </button>`;
  }).join('');
  document.getElementById('category-tabs').innerHTML = buttons;
  document.getElementById('category-options').innerHTML = buttons;
}

function applyCatalogFilters() {
  const input = document.getElementById('search');
  const query = normalizeCatalogSearch(input.value);
  const counts = new Map();
  let totalMatches = 0;
  let visibleCount = 0;

  document.querySelectorAll('#main-content .category').forEach((section) => {
    let count = 0;
    section.querySelectorAll('.service-card').forEach((card) => {
      const match = profileMatches(card, catalogFilters.profile) && (
        !query || normalizeCatalogSearch(card.dataset.search).includes(query)
      );
      const visible = match && (!catalogFilters.category || card.dataset.category === catalogFilters.category);
      card.hidden = !visible;
      if (match) count++;
      if (visible) visibleCount++;
    });
    const categoryVisible = !catalogFilters.category || section.dataset.category === catalogFilters.category;
    section.hidden = !categoryVisible || count === 0;
    section.querySelector('.category-count').textContent = count.toLocaleString(state.lang);
    counts.set(section.dataset.category, count);
    totalMatches += count;
  });

  document.querySelectorAll('[data-tab]').forEach((tab) => {
    const selected = tab.dataset.tab === catalogFilters.category;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-pressed', String(selected));
    const count = tab.dataset.tab ? counts.get(tab.dataset.tab) || 0 : totalMatches;
    tab.querySelector('.category-tab-count').textContent = count.toLocaleString(state.lang);
  });

  const profileActive = catalogFilters.profile !== 'all';
  const activeProfile = document.getElementById('profile-clear');
  activeProfile.hidden = !profileActive;
  activeProfile.querySelector('bdi').textContent = profileActive ? profileLabel(catalogFilters.profile) : '';
  document.querySelectorAll('[data-open-catalog]').forEach((button) => {
    const isProfile = button.dataset.openCatalog === 'profile';
    const active = isProfile ? profileActive : Boolean(catalogFilters.category);
    const label = isProfile ? t().profilesAria : t().categoriesTitle;
    const selection = isProfile ? profileLabel(catalogFilters.profile) : categoryConfig[catalogFilters.category]?.[state.lang];
    button.classList.toggle('active', active);
    button.setAttribute('aria-label', active ? `${label} · ${selection}` : label);
  });
  document.getElementById('service-count').textContent = visibleCount === 1
    ? t().oneService
    : t().serviceCount.replace('{count}', visibleCount.toLocaleString(state.lang));
  document.getElementById('no-results').classList.toggle('show', visibleCount === 0);
  const featured = document.getElementById('featured-section');
  const hideFeatured = Boolean(query || profileActive || catalogFilters.category);
  featured.hidden = hideFeatured || !document.querySelector('.featured-slide');
  document.getElementById('search-clear').hidden = input.value.length === 0;
  input.closest('.search-container').classList.toggle('has-query', input.value.length > 0);
}

function normalizeCatalogSearch(text) {
  return text.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').trim();
}

function availableProfiles() {
  return [...new Set(servicesInEnvironment().flatMap((service) =>
    service.profile ? [`profile:${service.profile}`] : [],
  ))].sort();
}

function setupCatalogFilters() {
  const tabs = document.getElementById('category-tabs');
  const controls = document.getElementById('catalog-controls');
  const floating = document.getElementById('catalog-floating');
  const profileDialog = document.getElementById('profile-dialog');
  const categoryDialog = document.getElementById('category-dialog');
  const input = document.getElementById('profile-search');
  const list = document.getElementById('profile-options');
  let dialogTrigger;

  const mobile = window.matchMedia('(width < 770px)');
  const syncFloating = () => {
    const hidden = !mobile.matches || controls.getBoundingClientRect().bottom > 0;
    if (floating.hidden !== hidden) floating.hidden = hidden;
  };
  window.addEventListener('scroll', syncFloating, {passive: true});
  window.addEventListener('resize', syncFloating);
  syncFloating();

  const renderProfiles = () => {
    const query = normalizeCatalogSearch(input.value);
    const cards = [...document.querySelectorAll('#main-content [data-service-id]')];
    const quick = ['all', 'daily', 'optional', 'external'];
    const profiles = [...quick, ...availableProfiles()].filter((profile) =>
      normalizeCatalogSearch(profileLabel(profile)).includes(query),
    );
    list.innerHTML = profiles.map((profile) => {
      const selected = catalogFilters.profile === profile;
      const count = cards.filter((card) => profileMatches(card, profile)).length;
      return `<button type="button" data-profile="${profile}" aria-pressed="${selected}">
        <bdi>${profileLabel(profile)}</bdi>
        <span class="catalog-option-meta">
          <span class="category-tab-count">${count.toLocaleString(state.lang)}</span>
          <span class="catalog-option-check" aria-hidden="true">${selected ? '✓' : ''}</span>
        </span>
      </button>`;
    }).join('');
    document.getElementById('profile-empty').hidden = profiles.length > 0;
    list.scrollTop = 0;
  };

  const updateSelection = (filter, value) => {
    const belowFilters = controls.getBoundingClientRect().bottom <= tabs.offsetHeight;
    catalogFilters[filter] = value;
    applyCatalogFilters();
    if (belowFilters) {
      const top = controls.getBoundingClientRect().top + window.scrollY - tabs.offsetHeight - 8;
      window.scrollTo({top, behavior: 'instant'});
    }
    syncFloating();
  };

  document.querySelectorAll('[data-open-catalog]').forEach((button) => {
    button.addEventListener('click', () => {
      dialogTrigger = button;
      if (button.dataset.openCatalog === 'profile') {
        input.value = '';
        renderProfiles();
        profileDialog.showModal();
      } else {
        const options = document.getElementById('category-options');
        categoryDialog.showModal();
        options.querySelector('[aria-pressed="true"]')?.scrollIntoView({block: 'nearest', behavior: 'instant'});
      }
    });
  });
  [profileDialog, categoryDialog].forEach((dialog) => {
    dialog.querySelector('[data-close-catalog]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      dialog.close();
    });
    dialog.addEventListener('close', () => {
      syncFloating();
      const fallback = dialog === profileDialog
        ? document.getElementById('profile-open')
        : controls.querySelector('[data-open-catalog="category"]');
      const target = [dialogTrigger, fallback, tabs.querySelector('[aria-pressed="true"]')]
        .find((element) => element?.getClientRects().length);
      target?.focus({preventScroll: true});
    });
  });

  tabs.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-tab]');
    if (tab) updateSelection('category', tab.dataset.tab);
  });
  categoryDialog.addEventListener('click', (event) => {
    const option = event.target.closest('[data-tab]');
    if (!option) return;
    updateSelection('category', option.dataset.tab);
    categoryDialog.close();
  });
  input.addEventListener('input', renderProfiles);
  list.addEventListener('click', (event) => {
    const option = event.target.closest('[data-profile]');
    if (!option) return;
    updateSelection('profile', option.dataset.profile);
    profileDialog.close();
  });
  document.getElementById('profile-clear').addEventListener('click', () => {
    updateSelection('profile', 'all');
    document.getElementById('profile-open').focus({preventScroll: true});
  });
}

/* ============================================
Render Services
============================================ */
function getFeaturedServices() {
  const available = servicesInEnvironment();
  return FEATURED_SERVICE_IDS.map((id) => available.find((service) => service.id === id)).filter(Boolean);
}

function getFeaturedVisibleCount(total) {
  if (window.matchMedia('(max-width: 640px)').matches) return 1;
  if (window.matchMedia('(max-width: 900px)').matches) return Math.min(2, total);
  return Math.min(FEATURED_VISIBLE, total);
}

function getFeaturedMaxIndex(total, visible) {
  return Math.max(0, total - visible);
}

function getFeaturedDir() {
  return document.documentElement.dir === 'rtl' ? 1 : -1;
}

function getFeaturedStep(track, slides) {
  if (!track || !slides?.length) return 0;
  const gap = parseFloat(getComputedStyle(track).gap) || 0;
  return slides[0].getBoundingClientRect().width + gap;
}

function getFeaturedTranslate(index, step) {
  return getFeaturedDir() * index * step;
}

function stopFeaturedCarousel() {
  if (featuredCarousel.timer) {
    clearInterval(featuredCarousel.timer);
    featuredCarousel.timer = null;
  }
}

function startFeaturedCarousel() {
  stopFeaturedCarousel();
  const slides = document.querySelectorAll('.featured-slide');
  const visible = getFeaturedVisibleCount(slides.length);
  if (getFeaturedMaxIndex(slides.length, visible) <= 0) return;
  featuredCarousel.timer = setInterval(() => {
    if (featuredCarousel.paused || featuredCarousel.dragging) return;
    showFeaturedSlide(featuredCarousel.index + 1);
  }, FEATURED_ROTATE_MS);
}

function showFeaturedSlide(nextIndex) {
  const track = document.getElementById('featured-track');
  const carousel = document.querySelector('.featured-carousel');
  const controls = document.querySelector('.featured-controls');
  const slides = Array.from(document.querySelectorAll('.featured-slide'));
  const dots = Array.from(document.querySelectorAll('.featured-dot'));
  if (!track || !slides.length) return;

  const total = slides.length;
  const visible = getFeaturedVisibleCount(total);
  const maxIndex = getFeaturedMaxIndex(total, visible);

  track.style.setProperty('--featured-visible', String(visible));
  track.style.transition = '';

  let idx = nextIndex;
  if (idx > maxIndex) idx = 0;
  if (idx < 0) idx = maxIndex;
  featuredCarousel.index = idx;

  // Move by one card (+ gap) in px so 3-up layout stays aligned
  const step = getFeaturedStep(track, slides);
  track.style.transform = `translateX(${getFeaturedTranslate(featuredCarousel.index, step)}px)`;

  slides.forEach((slide, i) => {
    const inView = i >= featuredCarousel.index && i < featuredCarousel.index + visible;
    slide.classList.toggle('active', inView);
    slide.setAttribute('aria-hidden', inView ? 'false' : 'true');
  });
  dots.forEach((dot, i) => {
    const active = i === featuredCarousel.index;
    dot.classList.toggle('active', active);
    dot.setAttribute('aria-current', active ? 'true' : 'false');
  });

  const showControls = maxIndex > 0;
  if (controls) controls.hidden = !showControls;
  const dotsWrap = document.getElementById('featured-dots');
  if (dotsWrap) dotsWrap.hidden = !showControls;
  if (carousel) carousel.classList.toggle('is-static', !showControls);
}

function renderFeatured() {
  const section = document.getElementById('featured-section');
  const track = document.getElementById('featured-track');
  const dots = document.getElementById('featured-dots');
  if (!section || !track || !dots) return;

  const featured = getFeaturedServices();
  const tr = t();

  if (!featured.length) {
    section.hidden = true;
    track.innerHTML = '';
    dots.innerHTML = '';
    stopFeaturedCarousel();
    return;
  }

  section.hidden = false;
  const visible = getFeaturedVisibleCount(featured.length);
  track.style.setProperty('--featured-visible', String(visible));
  track.style.transform = 'translateX(0)';
  track.innerHTML = featured
    .map((svc, i) => {
      const fullUrl = getServiceUrl(svc);
      const healthUrl = getServiceHealth(svc);
      const displayUrl = getServiceDisplay(svc);
      const inView = i < visible;
      return `
        <a href="${fullUrl}" target="_blank" rel="noopener noreferrer" draggable="false"
           class="featured-slide service-card ${inView ? 'active' : ''}"
           data-name="${svc.name.toLowerCase()}"
           data-desc="${(svc.desc.en + ' ' + svc.desc.fa).toLowerCase()}"
           data-tech="${svc.localPort}"
           data-subdomain="${(svc.subdomain || '').toLowerCase()}"
           data-category="${svc.category}"
           data-service-name="${svc.name}"
           aria-hidden="${inView ? 'false' : 'true'}">
          <div class="card-top">
            <span class="service-icon">${svc.icon}</span>
            <span class="status-badge checking" data-health="${healthUrl}">${tr.statusChecking}</span>
          </div>
          <h3 class="service-name">${svc.name}</h3>
          <p class="service-desc">${svc.desc[state.lang]}</p>
          <div class="service-url" dir="ltr">${displayUrl}</div>
          <div class="card-footer">
            <span class="port-badge" dir="ltr">${svc.kind === 'api' ? 'API ' : ''}:${svc.localPort}</span>
            <span class="arrow">${state.lang === 'fa' ? '←' : '→'}</span>
          </div>
        </a>`;
    })
    .join('');

  const pageCount = getFeaturedMaxIndex(featured.length, visible) + 1;
  dots.innerHTML = Array.from({length: pageCount}, (_, i) => {
    return `<button type="button" class="featured-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="${i + 1}" aria-current="${i === 0 ? 'true' : 'false'}"></button>`;
  }).join('');

  featuredCarousel.index = 0;
  showFeaturedSlide(0);
  track.querySelectorAll('.status-badge[data-health]').forEach(checkStatus);
  startFeaturedCarousel();
}

function wrapFeaturedIndex(index, maxIndex) {
  if (maxIndex <= 0) return 0;
  const span = maxIndex + 1;
  return ((index % span) + span) % span;
}

function isFeaturedSectionHovered() {
  const section = document.getElementById('featured-section');
  return Boolean(section?.matches(':hover'));
}

function setupFeaturedCarousel() {
  const section = document.getElementById('featured-section');
  const carousel = document.querySelector('.featured-carousel');
  if (!section || section.dataset.bound) return;
  section.dataset.bound = '1';

  section.addEventListener('mouseenter', () => {
    featuredCarousel.paused = true;
  });
  section.addEventListener('mouseleave', () => {
    if (!featuredCarousel.dragging) featuredCarousel.paused = false;
  });
  section.addEventListener('focusin', () => {
    featuredCarousel.paused = true;
  });
  section.addEventListener('focusout', () => {
    if (!featuredCarousel.dragging) featuredCarousel.paused = false;
  });

  document.getElementById('featured-prev')?.addEventListener('click', () => {
    showFeaturedSlide(featuredCarousel.index - 1);
    startFeaturedCarousel();
  });
  document.getElementById('featured-next')?.addEventListener('click', () => {
    showFeaturedSlide(featuredCarousel.index + 1);
    startFeaturedCarousel();
  });
  document.getElementById('featured-dots')?.addEventListener('click', (e) => {
    const dot = e.target.closest('.featured-dot');
    if (!dot) return;
    showFeaturedSlide(Number(dot.dataset.index));
    startFeaturedCarousel();
  });

  if (carousel) {
    const DRAG_THRESHOLD_PX = 10;

    const onPointerMove = (e) => {
      if (featuredCarousel.pointerId == null) return;
      if (e.pointerId !== featuredCarousel.pointerId) return;
      const track = document.getElementById('featured-track');
      if (!track) return;

      const dx = e.clientX - featuredCarousel.startX;
      featuredCarousel.lastX = e.clientX;

      // Defer drag until real movement so taps still activate <a href>
      if (!featuredCarousel.dragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
        featuredCarousel.dragging = true;
        featuredCarousel.dragMoved = true;
        featuredCarousel.paused = true;
        carousel.classList.add('is-dragging');
        try {
          carousel.setPointerCapture(e.pointerId);
        } catch (_) {
          /* capture optional */
        }
      }

      e.preventDefault();
      track.style.transition = 'none';
      track.style.transform = `translateX(${featuredCarousel.baseTranslate + dx}px)`;
    };

    const endDrag = (e) => {
      if (featuredCarousel.pointerId == null) return;
      if (
        e.pointerId != null &&
        featuredCarousel.pointerId != null &&
        e.pointerId !== featuredCarousel.pointerId
      ) {
        return;
      }

      const track = document.getElementById('featured-track');
      const slides = Array.from(document.querySelectorAll('.featured-slide'));
      const step = getFeaturedStep(track, slides);
      const maxIndex = getFeaturedMaxIndex(
        slides.length,
        getFeaturedVisibleCount(slides.length),
      );
      const clientX = e.clientX ?? featuredCarousel.lastX;
      const dx = clientX - featuredCarousel.startX;
      const moved = featuredCarousel.dragMoved;

      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);

      try {
        carousel.releasePointerCapture?.(featuredCarousel.pointerId);
      } catch (_) {
        /* already released */
      }

      carousel.classList.remove('is-dragging');
      featuredCarousel.dragging = false;
      featuredCarousel.pointerId = null;
      featuredCarousel.paused = isFeaturedSectionHovered();

      // Tap / no real drag — do not touch transform or swallow the click
      if (!moved || !step || maxIndex <= 0) {
        featuredCarousel.dragMoved = false;
        featuredCarousel.suppressClick = false;
        startFeaturedCarousel();
        return;
      }

      // Snap to nearest card; wrap so the sequence never dead-ends
      const dir = getFeaturedDir();
      const raw = (featuredCarousel.baseTranslate + dx) / (dir * step);
      let next = Math.round(raw);
      if (Math.abs(dx) >= Math.max(36, step * 0.18)) {
        const dirStep = Math.sign(dx / (dir * step)) || (dx * dir < 0 ? 1 : -1);
        if (next === featuredCarousel.index) next = featuredCarousel.index + dirStep;
      }
      next = wrapFeaturedIndex(next, maxIndex);
      showFeaturedSlide(next);
      featuredCarousel.suppressClick = true;
      featuredCarousel.dragMoved = false;
      window.setTimeout(() => {
        featuredCarousel.suppressClick = false;
      }, 120);
      startFeaturedCarousel();
    };

    carousel.addEventListener('dragstart', (e) => {
      e.preventDefault();
    });

    carousel.addEventListener('pointerdown', (e) => {
      if (e.button != null && e.button !== 0) return;
      if (e.target.closest('.featured-controls, .featured-dot, .icon-btn')) return;
      const track = document.getElementById('featured-track');
      const slides = Array.from(document.querySelectorAll('.featured-slide'));
      const maxIndex = getFeaturedMaxIndex(
        slides.length,
        getFeaturedVisibleCount(slides.length),
      );
      // Static carousel (all cards visible): never hijack pointers — let links work
      if (!track || maxIndex <= 0) return;

      const step = getFeaturedStep(track, slides);
      featuredCarousel.dragging = false;
      featuredCarousel.dragMoved = false;
      featuredCarousel.suppressClick = false;
      featuredCarousel.startX = e.clientX;
      featuredCarousel.lastX = e.clientX;
      featuredCarousel.baseTranslate = getFeaturedTranslate(featuredCarousel.index, step);
      featuredCarousel.pointerId = e.pointerId;
      featuredCarousel.paused = true;

      window.addEventListener('pointermove', onPointerMove, {passive: false});
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
    });

    carousel.addEventListener('lostpointercapture', () => {
      if (!featuredCarousel.dragging && featuredCarousel.pointerId == null) return;
      endDrag({
        pointerId: featuredCarousel.pointerId,
        clientX: featuredCarousel.lastX,
      });
    });

    // Swallow only the click that follows a real swipe
    carousel.addEventListener(
      'click',
      (e) => {
        if (!featuredCarousel.suppressClick) return;
        e.preventDefault();
        e.stopPropagation();
        featuredCarousel.suppressClick = false;
        featuredCarousel.dragMoved = false;
      },
      true,
    );
  }

  window.addEventListener('resize', () => {
    updateGlobalStatus();
    if (!document.querySelector('.featured-slide')) return;
    showFeaturedSlide(featuredCarousel.index);
    startFeaturedCarousel();
  });
}

function renderServices() {
  const main = document.getElementById('main-content');
  main.querySelectorAll('.category').forEach((el) => el.remove());
  const tr = t();
  let html = '';
  let cardIndex = 0;

  renderFeatured();
  const available = servicesInEnvironment();
  if (catalogFilters.profile.startsWith('profile:') && !availableProfiles().includes(catalogFilters.profile)) {
    catalogFilters.profile = 'all';
  }
  renderCategoryTabs(available);

  Object.keys(categoryConfig).forEach((catKey) => {
    const catServices = available.filter((service) => service.category === catKey);
    if (catServices.length === 0) return;
    const cat = categoryConfig[catKey];

    html += `
            <section class="category" id="category-${catKey}" data-category="${catKey}">
              <div class="category-header">
                <span class="category-icon">${cat.icon}</span>
                <h2 class="category-title">${cat[state.lang]}</h2>
                <span class="category-count">${catServices.length}</span>
              </div>
              <div class="services-grid">`;

    catServices.forEach((svc) => {
      const fullUrl = getServiceUrl(svc);
      const healthUrl = getServiceHealth(svc);
      const displayUrl = getServiceDisplay(svc);
      const delay = Math.min(cardIndex * 30, 240);
      html += `
              <a href="${fullUrl}" target="_blank" rel="noopener noreferrer"
                 class="service-card"
                 data-service-id="${svc.id}"
                 data-startup="${svc.service === null ? 'external' : svc.profile ? 'optional' : 'daily'}"
                 data-profile="${svc.profile || ''}"
                 data-category="${catKey}"
                 data-search="${[svc.name, svc.desc.en, svc.desc.fa, svc.localPort, svc.subdomain,
                    svc.profile, cat.en, cat.fa].join(' ')}"
                 style="animation-delay: ${delay}ms">
                <div class="card-top">
                  <span class="service-icon">${svc.icon}</span>
                  <span class="status-badge checking" data-health="${healthUrl}">${tr.statusChecking}</span>
                </div>
                <h3 class="service-name">${svc.name}</h3>
                <p class="service-desc">${svc.desc[state.lang]}</p>
                <div class="service-url" dir="ltr">${displayUrl}</div>
                <div class="card-footer">
                  <span class="port-badge" dir="ltr">${svc.kind === 'api' ? 'API ' : ''}:${svc.localPort}</span>
                  <bdi class="catalog-card-profile">${svc.profile || (svc.service === null ? tr.externalCard : tr.dailyCard)}</bdi>
                  <span class="arrow">${state.lang === 'fa' ? '←' : '→'}</span>
                </div>
              </a>`;
      cardIndex++;
    });

    html += `</div></section>`;
  });

  main.insertAdjacentHTML('beforeend', html);

  applyCatalogFilters();

  // Check statuses for newly rendered cards
  document.querySelectorAll('.status-badge[data-health]').forEach(checkStatus);

}

/* ============================================
Status Checking
============================================ */
/**
 * Same-origin /dash/probe responses:
 * - 2xx/3xx = healthy endpoint answered
 * - 401/403 = process up (auth wall)
 * - 404/502/etc = wrong path or unreachable — NOT online
 */
function isProbeHealthyStatus(status) {
  if (!Number.isFinite(status) || status <= 0) return false;
  if (status >= 200 && status < 400) return true;
  if (status === 401 || status === 403) return true;
  return false;
}

function isDashProbeUrl(url) {
  try {
    return new URL(url, window.location.href).pathname.includes('/dash/probe/');
  } catch {
    return String(url).includes('/dash/probe/');
  }
}

function withCacheBust(url) {
  try {
    const u = new URL(url, window.location.href);
    u.searchParams.set('_', String(Date.now()));
    return u.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}_=${Date.now()}`;
  }
}

function markStatus(el, kind) {
  const tr = t();
  if (kind === 'online') {
    el.className = 'status-badge online';
    el.textContent = tr.statusOnline;
    return;
  }
  el.className = 'status-badge offline';
  el.textContent = kind === 'offline' ? tr.statusOffline : tr.statusError;
}

async function checkStatus(el) {
  const endpoint = el.dataset.health;
  if (!endpoint) return;
  const busted = withCacheBust(endpoint);
  const viaProbe = isDashProbeUrl(endpoint);

  // Prefer CORS so /dash/probe status codes are readable. Most LAN apps omit ACAO,
  // so a failed CORS fetch falls back to no-cors reachability (opaque = answered).
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(busted, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (viaProbe) {
      markStatus(el, isProbeHealthyStatus(res.status) ? 'online' : 'offline');
      return;
    }
    // Direct cross-origin: any real HTTP status means the process answered.
    if (Number.isFinite(res.status) && res.status > 0) {
      markStatus(el, 'online');
      return;
    }
    markStatus(el, 'offline');
  } catch {
    if (viaProbe) {
      markStatus(el, 'error');
      return;
    }
    // Standalone UI (pages.dev / webpack): CORS blocks Grafana etc. even when live.
    try {
      const c2 = new AbortController();
      const t2 = setTimeout(() => c2.abort(), 4000);
      await fetch(busted, {
        method: 'GET',
        mode: 'no-cors',
        cache: 'no-store',
        signal: c2.signal,
      });
      clearTimeout(t2);
      markStatus(el, 'online');
    } catch {
      markStatus(el, 'offline');
    }
  } finally {
    clearTimeout(timeoutId);
  }
}

async function refreshStatus() {
  document.querySelectorAll('.status-badge[data-health]').forEach((el) => {
    el.className = 'status-badge checking';
    el.textContent = t().statusChecking;
  });
  const promises = Array.from(document.querySelectorAll('.status-badge[data-health]')).map(
    (el) => checkStatus(el),
  );
  await Promise.all(promises);
  await loadModels();
  updateGlobalStatus();
  updateLastRefresh();
  showToast(t().toastRefreshed);
}

/* ============================================
Models Loader
============================================ */
function getModelsEndpoints() {
  const base = getApiBaseUrl();
  return [...new Set([`${base}/v1/models`, `${base}/api/models`, '/api/models'])];
}

async function fetchModelsFrom(url, apiKey) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
    });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data)) return data;
    return [];
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

function modelProvider(id) {
  const name = String(id || '').toLowerCase();
  if (name.includes('claude') || name.includes('anthropic')) return 'anthropic';
  if (name.includes('gpt') || name.includes('openai') || /(^|[^a-z])o[1-9]([^a-z]|$)/.test(name))
    return 'openai';
  if (name.includes('gemini') || name.includes('google')) return 'google';
  if (name.includes('qwen') || name.includes('dashscope')) return 'qwen';
  if (name.includes('deepseek')) return 'deepseek';
  if (name.includes('mistral') || name.includes('mixtral')) return 'mistral';
  if (name.includes('llama') || name.includes('meta')) return 'meta';
  if (name.includes('grok') || name.includes('xai')) return 'xai';
  return 'other';
}

async function loadModels() {
  const box = document.getElementById('models-box');
  const countEl = document.getElementById('models-count');
  const tr = t();
  const apiKey = getLitellmApiKey(state.env).trim();

  if (!apiKey) {
    countEl.textContent = '0';
    box.innerHTML = `<span class="models-empty">${tr.modelsNeedKey}</span>`;
    return;
  }

  box.innerHTML = `<span class="models-empty">${tr.loading}</span>`;

  for (const url of getModelsEndpoints()) {
    try {
      const models = await fetchModelsFrom(url, apiKey);
      countEl.textContent = models.length;

      if (models.length === 0) {
        box.innerHTML = `<span class="models-empty">${tr.noResults.replace('found!', 'available')}</span>`;
        return;
      }
      const tags = models
        .map((m) => {
          const id = typeof m === 'string' ? m : m.id || m.model || '';
          if (!id) return null;
          const provider = modelProvider(id);
          return {id, provider};
        })
        .filter(Boolean)
        .sort((a, b) => a.id.localeCompare(b.id));

      box.innerHTML = tags
        .map(
          ({id, provider}) =>
            `<span class="model-tag" data-provider="${provider}" title="${id}"><span class="model-tag-dot" aria-hidden="true"></span>${id}</span>`,
        )
        .join('');
      return;
    } catch (_) {
      /* try next endpoint */
    }
  }

  countEl.textContent = '!';
  box.innerHTML = `<span class="models-empty" style="color: var(--accent-red)">${tr.statusError}</span>`;
}

/* ============================================
Meta Info (Clock, Uptime, Date)
============================================ */
/* Latin digits always; FA dates use Solar Hijri (Shamsi) month names */
function formatStatDate(now) {
  if (state.lang !== 'fa') {
    return now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }

  const parts = new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value || '';
  // e.g. "جمعه، 15 آبان 1405" (Shamsi labels, Latin digits)
  return `${get('weekday')}، ${get('day')} ${get('month')} ${get('year')}`;
}

function formatStatTime(now) {
  return now.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function updateMeta() {
  const now = new Date();
  document.getElementById('date').textContent = formatStatDate(now);

  const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
  const h = Math.floor(elapsed / 3600);
  const m = Math.floor((elapsed % 3600) / 60);
  const s = elapsed % 60;
  document.getElementById('uptime').textContent =
    `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateLastRefresh() {
  document.getElementById('last-refresh').textContent = formatStatTime(new Date());
}

/* ============================================
Global Status
============================================ */
function isCompactStatus() {
  return window.matchMedia('(max-width: 768px)').matches;
}

function updateGlobalStatus() {
  // Featured cards are another view of catalog entries, so count only catalog statuses.
  const statuses = [...document.querySelectorAll('#main-content .status-badge[data-health]')];
  const online = statuses.filter((status) => status.classList.contains('online')).length;
  const total = statuses.length;
  const dot = document.getElementById('global-dot');
  const txt = document.getElementById('global-status');
  const tr = t();
  const compact = isCompactStatus();

  dot.classList.remove('live', 'warn', 'error');

  if (total === 0) {
    txt.textContent = tr.checking;
    return;
  }

  if (online === total) {
    txt.textContent = compact ? tr.allOnlineShort(total) : tr.allOnline(total);
    dot.classList.add('live');
  } else if (online === 0) {
    txt.textContent = compact ? tr.allOfflineShort : tr.allOffline;
    dot.classList.add('error');
  } else {
    txt.textContent = compact
      ? tr.partialOnlineShort(online, total)
      : tr.partialOnline(online, total);
    dot.classList.add('warn');
  }
}

/* ============================================
Search
============================================ */
function setupSearch() {
  const input = document.getElementById('search');
  input.addEventListener('input', applyCatalogFilters);
  document.getElementById('search-clear').addEventListener('click', () => {
    input.value = '';
    applyCatalogFilters();
    input.focus();
  });
}

/* ============================================
Quick Actions
============================================ */
function copyBaseUrl() {
  const url = getApiBaseUrl();
  navigator.clipboard
    .writeText(url)
    .then(() => showToast(t().toastCopied))
    .catch(() => showToast(t().toastCopyFail));
}

/* ============================================
Toast
============================================ */
function showToast(msg) {
  document.querySelectorAll('.toast').forEach((tt) => tt.remove());
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

/* ============================================
Help Modal
============================================ */
function openHelp() {
  document.getElementById('help-modal').classList.add('show');
}

function closeHelp(e) {
  if (e.target === e.currentTarget) {
    document.getElementById('help-modal').classList.remove('show');
  }
}

/* ============================================
Ripple Effect
============================================ */
function setupRipple() {
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.service-card');
    if (!card) return;
    const ripple = document.createElement('span');
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.cssText = `
            position: absolute; width: ${size}px; height: ${size}px;
            left: ${x}px; top: ${y}px;
            background: radial-gradient(circle, rgba(0, 229, 255, 0.4), transparent 70%);
            border-radius: 50%; pointer-events: none;
            transform: scale(0); animation: rippleEffect 0.6s ease-out; z-index: 0;`;
    card.style.position = 'relative';
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });

  const style = document.createElement('style');
  style.textContent = `@keyframes rippleEffect { to { transform: scale(2.5); opacity: 0; } }`;
  document.head.appendChild(style);
}

/* ============================================
Keyboard Shortcuts
============================================ */
function setupKeyboard() {
  const searchInput = document.getElementById('search');
  const isApple = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
  document.querySelector('.search-hotkey').textContent = isApple ? '⌘K' : 'Ctrl+K';

  document.addEventListener('keydown', (e) => {
    if (document.querySelector('.catalog-dialog[open]')) return;
    const inInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);

    // Ctrl+K or Command+K: focus search
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    // Esc : clear search or close modal
    if (e.key === 'Escape') {
      const helpModal = document.getElementById('help-modal');
      const settingsModal = document.getElementById('settings-modal');
      if (helpModal.classList.contains('show')) {
        helpModal.classList.remove('show');
        return;
      }
      if (settingsModal.classList.contains('show')) {
        settingsModal.classList.remove('show');
        return;
      }
      if (document.activeElement === searchInput) {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        searchInput.blur();
      }
    }
    // ? : help
    if (e.key === '?' && !inInput) {
      e.preventDefault();
      openHelp();
    }
    // R : refresh (avoid when typing)
    if (e.key.toLowerCase() === 'r' && !inInput && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      refreshStatus();
    }
    // T : theme toggle
    if (e.key.toLowerCase() === 't' && !inInput && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      toggleTheme();
    }
    if (e.key.toLowerCase() === 's' && !inInput && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      openSettings();
    }
    if (e.key.toLowerCase() === 'e' && !inInput && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      switchEnvironment();
    }
  });
}

/* ============================================
Init
============================================ */
function init() {
  applyTheme();
  applyLanguage();
  updateEnvBadge();
  setupSearch();
  setupRipple();
  setupKeyboard();
  setupSettingsListeners();
  setupCatalogFilters();
  setupFeaturedCarousel();
  updateMeta();
  setInterval(updateMeta, 1000);

  // Bind buttons
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);
  document.getElementById('settings-toggle').addEventListener('click', openSettings);

  // First render
  refreshStatus().then(updateGlobalStatus);

  setInterval(refreshStatus, 30000);

  registerServiceWorker();

  // Console greeting
  console.log(
    '%c🚀 Service Hub Loaded',
    'color: #00e5ff; font-size: 16px; font-weight: bold;',
  );
  console.log(
    '%cEnvironment: ' +
      state.env +
      ' (localHost=' +
      state.localHost +
      ', baseDomain=' +
      state.baseDomain +
      ')',
    'color: #b026ff; font-size: 12px;',
  );
}

/* ============================================
PWA
============================================ */
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const swUrl = new URL('sw.js', window.location.href);
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(swUrl.href).catch(() => {
      /* ignore path / offline failures */
    });
  });
}

Object.assign(window, {
  closeHelp,
  closeSettings,
  closeSettingsDirect,
  copyBaseUrl,
  openSettings,
  refreshStatus,
  saveSettings,
});

document.addEventListener('DOMContentLoaded', init);
