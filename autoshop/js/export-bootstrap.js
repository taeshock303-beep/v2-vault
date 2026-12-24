(function () {
  document.getElementById('cef-viewer-panel')?.remove();

  // Classic /panelMenu — полный сайдбар (battlePass, minigames×3, reports, settings…).
  const PANEL_MENU_ROUTES = {
    'player-main': '/panelMenu/player/main',
    'player-stats': '/panelMenu/player/stats',
    'player-skills': '/panelMenu/player/skills',
    'player-property': '/panelMenu/player/property',
    'player-vehicles': '/panelMenu/player/vehicles',
    'donate-main': '/panelMenu/donate/main',
    'donate-cases': '/panelMenu',
    'donate-currency': '/panelMenu',
    'donate-replenish': '/panelMenu/donate/replenish',
    'donate-vehicles': '/panelMenu/donate/property/vehicles',
    'donate-clothes': '/panelMenu/donate/property/clothes',
    'donate-tattoos': '/panelMenu/donate/property/tattoos',
    'donate-character': '/panelMenu',
    'donate-premium': '/panelMenu',
    'donate-majestic': '/panelMenu',
    'donate-animations': '/panelMenu',
    'donate-starter': '/panelMenu',
    'donate-skins': '/panelMenu/donate/skins',
    'donate-items': '/panelMenu',
    'donate-detailing': '/panelMenu/donate/detailing',
    'donate-subscription': '/panelMenu/donate/premium-subscription',
    wheel: '/panelMenu',
    crash: '/panelMenu',
    jackpot: '/panelMenu',
    battlepass: '/panelMenu',
    animations: '/panelMenu/animations/action',
    'animations-dances': '/panelMenu/animations/dances',
    'quests-active': '/panelMenu/quests/active',
    forbes: '/panelMenu/gameStatistics/forbes/people',
    settings: '/panelMenu/settings/main/interface',
    halloween: '/panelMenu/halloween/main',
  };

  const AUTOSHOP_ROUTES = {
    list: '/ts/car-showroom/main',
    purchase: '/ts/car-showroom/selection/main',
  };

  const TARGET_ROUTES = {
    atm: '/atm2/main',
    clothes: '/ts/appearance-shop/clothes/categories',
    gas: '/gas-station',
    store24: '/store2',
    store: '/store',
    ammo: '/ammo',
    ucp: '/ucp',
    fastSets: '/fastSets',
    welcome: '/welcome',
  };

  const ROUTE_ONLY_TARGETS = new Set(['atm', 'clothes', 'gas', 'ammo', 'fastSets', 'welcome', 'store']);

  const PRESETS = {
    panelMenu: {
      'player-main': { category: 'player', sub: 'main' },
      'player-stats': { category: 'player', sub: 'stats' },
      'player-skills': { category: 'player', sub: 'skills' },
      'player-property': { category: 'player', sub: 'property' },
      'player-vehicles': { category: 'player', sub: 'vehicles' },
      'donate-main': { category: 'donate', sub: 'main' },
      'donate-cases': { category: 'donate', sub: 'cases' },
      'donate-currency': { category: 'donate', sub: 'currency' },
      'donate-replenish': { category: 'donate', sub: 'replenish' },
      'donate-vehicles': { category: 'donate', sub: 'vehicles' },
      'donate-clothes': { category: 'donate', sub: 'clothes' },
      'donate-tattoos': { category: 'donate', sub: 'tattoos' },
      'donate-character': { category: 'donate', sub: 'person' },
      'donate-premium': { category: 'donate', sub: 'premium' },
      'donate-majestic': { category: 'donate', sub: 'premium' },
      'donate-animations': { category: 'donate', sub: 'animations' },
      'donate-starter': { category: 'donate', sub: 'starter-pack' },
      'donate-skins': { category: 'donate', sub: 'skins' },
      'donate-items': { category: 'donate', sub: 'items' },
      'donate-detailing': { category: 'donate', sub: 'detailing' },
      'donate-subscription': { category: 'donate', sub: 'premium-subscription' },
      wheel: { category: 'minigames', sub: 'wheel', seed: 'wheel' },
      crash: { category: 'minigames', sub: 'crash', seed: 'crash' },
      jackpot: { category: 'minigames', sub: 'jackpot', seed: 'jackpot' },
      battlepass: { category: 'battlePass', sub: 'main' },
      animations: { category: 'animations', sub: 'action' },
      'animations-dances': { category: 'animations', sub: 'dances' },
      'quests-active': { category: 'quests', sub: 'active' },
      forbes: { category: 'gameStatistics', sub: 'forbes' },
      settings: { category: 'settings', sub: null },
      halloween: { category: 'halloween', sub: 'main' },
    },
    autoshop: {
      list: { mode: 'list' },
      purchase: { mode: 'purchase' },
    },
    ucp: {
      spawn: { page: 'select-spawn' },
      auth: { page: 'auth' },
    },
    auth: {
      login: { page: 'auth' },
    },
    apartments: {
      default: { seed: 'apartments' },
    },
    atm: {
      main: { seed: 'atm' },
    },
    clothes: {
      shop: { seed: 'clothes' },
    },
    gas: {
      default: { seed: 'gas' },
    },
    store: {
      shop: { seed: 'store' },
      shop24: { seed: 'store24', route: '/store2' },
    },
    marketPlace: {
      default: { seed: 'marketPlace' },
    },
    iphone: {
      home: { route: '/iphone' },
      messages: { route: '/iphone/messages' },
      phoneBank: { route: '/iphone/phoneBank/main' },
    },
    ipad: {
      lock: { mode: 'lock' },
      home: { mode: 'home' },
      organization: { mode: 'organization' },
      family: { mode: 'family' },
      business: { mode: 'business' },
    },
  };

  function proxyCdnUrl(url) {
    if (typeof url !== 'string') return url;
    return url
      .replace(/https:\/\/cdn\.majestic-files\.net/g, `${location.origin}/cdn/cdn.majestic-files.net`)
      .replace(/https:\/\/cdn\.majestic-files\.com/g, `${location.origin}/cdn/cdn.majestic-files.com`);
  }

  function waitForApp() {
    return new Promise((resolve) => {
      const tick = () => {
        if (globalThis.app && globalThis.app.$router && globalThis.app.$store) {
          resolve(globalThis.app);
          return;
        }
        setTimeout(tick, 100);
      };
      tick();
    });
  }

  function enableInteraction() {
    document.body.style.pointerEvents = 'auto';
    document.body.style.removeProperty('pointer-events');
    if (globalThis.alt?.emit) {
      globalThis.alt.emit('$bridge$receiveEvents', true);
    }
  }

  function installHudChatKeyboard(app) {
    if (globalThis.__cefHudChatKeyboardInstalled) return;
    globalThis.__cefHudChatKeyboardInstalled = true;

    const isTypingTarget = (target) => {
      if (!target) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
    };

    const handleChatKey = (event) => {
      if (event.key !== 't' && event.key !== 'T' && event.keyCode !== 84) return;
      if (isTypingTarget(event.target)) return;
      if (event.defaultPrevented) return;

      const store = app.$store;
      const main = store?.state?.main;
      if (!main?.showHud) return;

      event.preventDefault();
      event.stopPropagation();

      const opened = globalThis.__cefHudControls?.toggleChatInput?.(store);
      if (opened) {
        setTimeout(() => {
          document.querySelector('#chatInput, .chat-input textarea, .chat-input input')?.focus?.();
        }, 50);
      }
    };

    window.addEventListener('keydown', handleChatKey, true);
  }

  function patchCdnProxy(app) {
    const proto = app.config.globalProperties;
    if (proto.$_getImage && !proto.$_getImage.__viewerPatched) {
      const original = proto.$_getImage.bind(proto);
      proto.$_getImage = function patchedGetImage(path) {
        return proxyCdnUrl(original(path));
      };
      proto.$_getImage.__viewerPatched = true;
    }

    if (proto.$_getUploadedImage && !proto.$_getUploadedImage.__viewerPatched) {
      const originalUpload = proto.$_getUploadedImage.bind(proto);
      proto.$_getUploadedImage = function patchedGetUploadedImage(path) {
        return proxyCdnUrl(originalUpload(path));
      };
      proto.$_getUploadedImage.__viewerPatched = true;
    }

    for (const key of ['cdn', 'CDNPath', 'cdnUserUploads', 'uploadCDNPath']) {
      if (proto[key] && typeof proto[key] === 'string') {
        proto[key] = proxyCdnUrl(proto[key]);
      }
    }
  }

  function collectShowTargets(store) {
    const targets = {};
    for (const name of Object.keys(store.state)) {
      const mod = store.state[name];
      if (mod && typeof mod === 'object' && typeof mod.show === 'boolean') {
        targets[name] = mod;
      }
    }
    return targets;
  }

  function getRouteNames(app) {
    return new Set(
      app.$router
        .getRoutes()
        .map((route) => String(route.path || '').replace(/^\//, ''))
        .filter(Boolean),
    );
  }

  function emptyMatrix(rows, cols) {
    return Array.from({ length: rows }, () => Array.from({ length: cols }, () => null));
  }

  function hasToggle(store, name) {
    return Boolean(store._mutations[`${name}/toggle`] || store._actions[`${name}/toggle`]);
  }

  function callToggle(store, name, payload) {
    const json = JSON.stringify(payload);
    if (store._mutations[`${name}/toggle`]) {
      store.commit(`${name}/toggle`, json);
      return true;
    }
    if (store._actions[`${name}/toggle`]) {
      store.dispatch(`${name}/toggle`, json);
      return true;
    }
    return false;
  }

  function ensureMainProfile(store) {
    if (!store.state.main) return;
    store.state.main.login = store.state.main.login || 'John Doe';
    store.state.main.firstName = store.state.main.firstName || 'John';
    store.state.main.lastName = store.state.main.lastName || 'Doe';
    store.state.main.timezone = store.state.main.timezone || 'Europe/Moscow';
    store.state.main.accountId = store.state.main.accountId || 1;
    store.state.main.server = store.state.main.server || 'DEVELOP';
    store.state.main.cash = store.state.main.cash ?? 2500000;
    store.state.main.userLogin = store.state.main.userLogin || 'John_Doe';
    store.state.main.casinoChipsBalance = store.state.main.casinoChipsBalance ?? 5000;
    if (store.state.bank?.cardInfo) {
      store.state.bank.cardInfo.amount = store.state.bank.cardInfo.amount ?? 1500000000;
      store.state.bank.cardInfo.tariff = store.state.bank.cardInfo.tariff || 'Premium';
    }
    if (store.state.panelMenu?.donate) {
      store.state.panelMenu.donate.donate = store.state.panelMenu.donate.donate ?? 3500;
    }
    try {
      localStorage.setItem('characterId', '1');
    } catch (_) {}
  }

  const MOCK_UCP_INFO = {
    userData: {
      login: 'John_Doe',
      email: 'john.doe@example.com',
      maxAccounts: 3,
      donate: 3500,
    },
    accounts: [
      {
        id: 1,
        name: 'John Doe',
        level: 42,
        money: 2500000,
        bank: 15000000,
        fraction: 'LSPD',
        banned: false,
        admin: 0,
      },
      {
        id: 2,
        name: 'Mike Johnson',
        level: 28,
        money: 850000,
        bank: 4200000,
        fraction: null,
        banned: false,
        admin: 0,
      },
    ],
  };

  const MOCK_TOGGLES = {
    ipad: {
      value: true,
      biz: 'Shop',
      member: 1,
      family: 1,
      leader: 0,
      houseId: 2,
      apartmentId: null,
      modes: { patrolMode: null },
      activeApps: ['truckers'],
    },
    ucp: {
      value: true,
      info: MOCK_UCP_INFO,
      values: { page: 'ChoosePerson', showSelectSpawn: false },
    },
    panelMenu: {
      value: true,
      initialCategory: 'player',
      initialSubCategory: 'main',
    },
    iphone: { value: true },
    gps: { value: true },
    tuning: { value: true },
    store: {
      value: true,
      type: 'gasoline',
      warehouse: { 8: 500, 30: 120, 29: 80, 59: 45, 76: 30, 78: 25, 77: 15, 18: 200 },
      prices: { 8: 850, 30: 120, 29: 95, 59: 450, 76: 280, 78: 350, 77: 220, 18: 65 },
    },
    bank: { value: true, hasDepositClose: false },
    bankReg: { value: true },
    atm: { value: true },
    barbershop: { value: true },
    tattoo: { value: true },
    trade: { value: true },
    rentcar: { value: true },
    marketPlace: { value: true },
    autoshop: { value: true },
    apartments: {
      value: true,
      buildingTitle: 'Eclipse Tower',
      apartments: [
        { id: 1043, garage: 10, renters: 7, maxRent: 10, owner: 'Mark Minerov', belongsToPlayer: true },
        { id: 1044, garage: 8, renters: 3, maxRent: 10, owner: 'John Doe', belongsToPlayer: false },
        { id: 1045, garage: 12, renters: 10, maxRent: 10, owner: 'Jane Smith', belongsToPlayer: false },
      ],
    },
    burger: { value: true },
    clothes: { value: true },
    gas: { value: true },
    dmv: { value: true },
    metro: { value: true },
    licenses: { value: true },
    identification: { value: true },
    itemSale: { value: true },
    customization: { value: true },
    cameras: { value: true },
    camSystem: { value: true },
    auth: { value: true },
    property: { value: true },
    radio: { value: true },
    dialog: { value: true },
    exchange: { value: true },
    elections: { value: true },
    cinema: { value: true },
    club: { value: true },
    safe: { value: true },
    market: { value: true },
    elevator: { value: true },
    repairStation: { value: true },
    carWash: { value: true },
    rides: { value: true },
    players: { value: true },
    poker: { value: true },
    auction: { value: true },
    prison: { value: true },
    order: { value: true },
    bets: { value: true },
    wedding: { value: true },
    armylic: { value: true },
    medlic: { value: true },
    createFamily: { value: true },
    createTicket: { value: true },
    testDrive: { value: true },
    fractionCraft: { value: true },
    buildings: { value: true },
    halloween: { value: true },
    newYearGames: { value: true },
    videoPlayer: { value: true },
    vehicleFine: { value: true },
    casinoTrade: { value: true },
    containers: { value: true },
    familyControl: { value: true },
    upgradeProperty: { value: true },
    workMiniGames: { value: true },
    quiz: { value: true },
    fastSets: { value: true },
    welcome: { value: true },
    weeklyQuests: { value: true },
    breakLock: { value: true },
    lockPicking: { value: true },
    programHack: { value: true },
    driftRating: { value: true },
    killLog: { value: true },
  };

  function seedInventoryData(store) {
    if (!store.state.inventory) return;
    store.state.inventory.show = true;
    ensureMainProfile(store);
  }

  function seedMarketPlaceData(store) {
    if (!store.state.marketPlace) return;
    store.state.marketPlace.show = true;
    ensureMainProfile(store);
  }

  function seedUcpData(store, page = 'ChoosePerson') {
    if (globalThis.__cefOverlayMocks?.seedUcp) {
      globalThis.__cefOverlayMocks.seedUcp(store, page);
    } else {
      callToggle(store, 'ucp', {
        value: true,
        info: MOCK_UCP_INFO,
        values: { page, showSelectSpawn: page === 'ChoosePerson' },
      });
    }
    ensureMainProfile(store);
  }

  function seedStoreData(store) {
    callToggle(store, 'store', MOCK_TOGGLES.store);
    ensureMainProfile(store);
  }

  function runRouteSeed(name, delays = [200, 700, 1400]) {
    const map = {
      atm: 'seedAtm',
      clothes: 'seedClothes',
      gas: 'seedGasStation',
      store24: 'seedStore24',
      store: 'seedStore24',
    };
    const fn = globalThis.__cefViewerMock?.[map[name]];
    if (!fn) return;
    for (const delay of delays) {
      setTimeout(fn, delay);
    }
  }

  function openRouteOnlyTarget(app, name, preset) {
    const store = app.$store;
    closeAllTargets(store);
    ensureMainProfile(store);
    const presetId = findPresetId(name, preset);
    const route = preset?.route || resolveTargetRoute(name, preset, presetId) || TARGET_ROUTES[name];
    if (route && app.$router.currentRoute.value.path !== route) {
      app.$router.push(route).catch(() => {});
    }
    runRouteSeed(name === 'store' && preset?.seed === 'store24' ? 'store24' : name);
    enableInteraction();
    return true;
  }

  function seedBankData(store) {
    store.commit('bank/updateInfo', JSON.stringify({
      id: 42424242,
      amount: 45000000,
      tariff: 'Premium',
      monthTransfers: 0,
      monthOuts: 0,
      monthCashback: 0,
      cashback: 2500,
      blocked: false,
    }));

    const cardInfo = store.state.bank?.cardInfo;
    if (cardInfo) {
      cardInfo.estimatedDate = new Date();
      if (cardInfo.cashback == null) cardInfo.cashback = 0;
      if (cardInfo.monthTransfers == null) cardInfo.monthTransfers = 0;
      if (cardInfo.monthOuts == null) cardInfo.monthOuts = 0;
      if (cardInfo.monthCashback == null) cardInfo.monthCashback = 0;
    }

    callToggle(store, 'bank', MOCK_TOGGLES.bank);
    ensureMainProfile(store);

    for (const period of ['day', 'month', 'all']) {
      store.commit('bank/getHistoryResult', JSON.stringify({
        period,
        transactions: [
          { id: 1, title: 'Перевод', amount: -5000, date: Date.now() - 86400000 },
          { id: 2, title: 'Зарплата', amount: 15000, date: Date.now() - 172800000 },
        ],
        isPageEnded: true,
      }));
      store.commit('bank/getExpensesResult', JSON.stringify({
        period,
        expenses: [
          { category: 'Транспорт', amount: 1200 },
          { category: 'Еда', amount: 800 },
          { category: 'Развлечения', amount: 500 },
        ],
      }));
    }
  }

  function openClassicPanelMenu(store, preset) {
    callToggle(store, 'panelMenu', {
      value: true,
      initialCategory: preset?.category || 'player',
      initialSubCategory: preset?.sub ?? 'main',
      activeQuestsCount: 3,
    });
    ensureMainProfile(store);
    const main = store.state.main;
    if (main) {
      main.playerLevel = main.playerLevel || 42;
      main.userLogin = main.userLogin || 'John_Doe';
      main.coins = main.coins ?? 3500;
      main.admin = main.admin || 4;
    }
    const pm = store.state.panelMenu;
    if (pm) {
      pm.seasonPassActive = true;
      pm.isF4 = false;
      if (pm.battlePass) pm.battlePass.introduced = true;
      pm.event = { isActive: true, type: 'summer', categories: ['main'] };
      if (globalThis.__cefViewerMock?.seedDonateWallet) {
        globalThis.__cefViewerMock.seedDonateWallet(store);
      }
      if (preset?.category === 'donate' && preset?.sub === 'items') {
        [100, 400, 900].forEach((delay) => {
          setTimeout(() => globalThis.__cefViewerMock?.seedDonateInventory?.(store), delay);
        });
      }
    }
  }

  function fixDonateItemsChunkSize(vm) {
    if (!vm || vm.CHUNK_SIZE > 0) return;
    if (vm.$options?.name !== 'items' && !vm.setFirstItems) return;
    vm.CHUNK_SIZE = window.innerWidth >= 1441 ? 5 : 4;
  }

  function walkVueTree(instance, visit) {
    if (!instance) return;
    if (instance.proxy) visit(instance.proxy);
    const sub = instance.subTree;
    if (!sub) return;
    if (sub.component) walkVueTree(sub.component, visit);
    const children = sub.children;
    if (!Array.isArray(children)) return;
    for (const child of children) {
      if (child?.component) walkVueTree(child.component, visit);
    }
  }

  function patchPanelMenuSetCategory(app) {
    const attach = (proxy) => {
      if (!proxy?.setCategory || proxy.setCategory.__cefItemsHook) return;
      if (proxy.$options?.name !== 'panelMenu') return;
      const original = proxy.setCategory.bind(proxy);
      proxy.setCategory = function patchedSetCategory(category, sub) {
        const result = original(category, sub);
        if (category === 'donate' && sub === 'items') {
          const store = app.$store;
          [0, 120, 400, 900].forEach((delay) => {
            setTimeout(() => globalThis.__cefViewerMock?.seedDonateInventory?.(store), delay);
          });
        }
        return result;
      };
      proxy.setCategory.__cefItemsHook = true;
    };

    const scan = () => {
      walkVueTree(app._instance, (proxy) => {
        attach(proxy);
        fixDonateItemsChunkSize(proxy);
      });
    };

    scan();
    return scan;
  }

  function installPanelMenuDonateHooks(app) {
    const gp = app.config.globalProperties;
    if (gp.$_callClient && !gp.$_callClient.__cefDonatePatch) {
      const original = gp.$_callClient;
      gp.$_callClient = function cefPatchedCallClient(event, ...args) {
        if (globalThis.__cefViewerMock?.handleViewerCallClient?.(event, ...args)) return;
        return original.call(this, event, ...args);
      };
      gp.$_callClient.__cefDonatePatch = true;
    }

    const scanComponents = patchPanelMenuSetCategory(app);

    const trySeedDonateItems = () => {
      scanComponents();
      const store = app.$store;
      const donate = store?.state?.panelMenu?.donate;
      if (!donate) return;
      const inventory = donate.inventory;
      const onItemsTab = document.querySelector('.items-viewer, .items.full-width');
      if (!onItemsTab) return;
      if (Array.isArray(inventory) && inventory.length > 0) return;
      globalThis.__cefViewerMock?.seedDonateInventory?.(store);
    };

    const itemsObserver = new MutationObserver(() => trySeedDonateItems());
    itemsObserver.observe(document.body, { childList: true, subtree: true });
    [200, 600, 1200, 2500, 5000].forEach((delay) => setTimeout(trySeedDonateItems, delay));

    let polls = 0;
    const poll = setInterval(() => {
      trySeedDonateItems();
      if (++polls >= 60) clearInterval(poll);
    }, 500);
  }

  function installRouteMocks(app) {
    app.$router.afterEach((to) => {
      const path = to.path;
      if (path.startsWith('/panelMenu')) {
        const store = app.$store;
        if (globalThis.__cefPanelMenuVuexSeed?.seedPanelMenuRoute) {
          setTimeout(() => globalThis.__cefPanelMenuVuexSeed.seedPanelMenuRoute(store, path), 80);
        }
        const reemit = globalThis.__cefViewerMock?.reemitPanelMenuRoute;
        if (reemit) {
          setTimeout(() => reemit(path), 120);
          setTimeout(() => reemit(path), 500);
        }
      }
      if (path.includes('/car-showroom')) {
        const reemit = globalThis.__cefViewerMock?.reemitCarShowroomRoute;
        if (reemit) {
          setTimeout(() => reemit(path), 150);
          setTimeout(() => reemit(path), 600);
        }
      }
      const reemitShop = globalThis.__cefViewerMock?.reemitShopRoute;
      if (reemitShop) {
        setTimeout(() => reemitShop(path), 150);
        setTimeout(() => reemitShop(path), 600);
      }
    });
  }

  function resolveTargetRoute(name, preset, presetId) {
    if (name === 'panelMenu') {
      if (presetId && PANEL_MENU_ROUTES[presetId]) return PANEL_MENU_ROUTES[presetId];
      return PANEL_MENU_ROUTES['player-main'];
    }
    if (name === 'autoshop') {
      const mode = preset?.mode || presetId || 'list';
      return AUTOSHOP_ROUTES[mode] || AUTOSHOP_ROUTES.list;
    }
    if (preset?.route) return preset.route;
    if (TARGET_ROUTES[name]) return TARGET_ROUTES[name];
    return null;
  }

  function applyPreset(store, app, name, preset, presetId) {
    if (!preset) return;

    if (name === 'panelMenu') {
      openClassicPanelMenu(store, preset);
      if (preset?.seed && globalThis.__cefPresetSeeds?.[preset.seed]) {
        setTimeout(() => globalThis.__cefPresetSeeds[preset.seed](store), 300);
      }
      if (globalThis.__cefViewerMock?.seedPanelMenu) {
        setTimeout(() => globalThis.__cefViewerMock.seedPanelMenu(store), 250);
      }
      if (globalThis.__cefPanelMenuVuexSeed?.seedPanelMenuVuex) {
        setTimeout(() => globalThis.__cefPanelMenuVuexSeed.seedPanelMenuVuex(store), 280);
      }
      const route = resolveTargetRoute(name, preset, presetId);
      if (route && app?.$router) {
        app.$router.push(route).catch(() => {});
      }
      return;
    }

    if (name === 'ucp') {
      seedUcpData(store, preset?.page || 'ChoosePerson');
      return;
    }

    if (preset.route && app?.$router) {
      app.$router.push(preset.route).catch(() => {});
    }
  }

  function seedTargetData(store, name, preset) {
    if (name === 'exchange') {
      globalThis.__cefOverlayMocks?.seedTarget?.(store, name, preset);
      ensureMainProfile(store);
      return;
    }
    if (name === 'bank') {
      seedBankData(store);
      return;
    }
    if (name === 'panelMenu') {
      applyPreset(store, null, name, preset || PRESETS.panelMenu['player-main'], null);
      return;
    }
    if (name === 'autoshop') {
      callToggle(store, 'autoshop', { value: true });
      ensureMainProfile(store);
      return;
    }
    if (name === 'ucp') {
      seedUcpData(store, preset?.page || 'ChoosePerson');
      return;
    }

    if (name === 'auth') {
      seedUcpData(store, preset?.page || 'Auth');
      return;
    }

    if (name === 'inventory') {
      seedInventoryData(store);
      return;
    }

    if (name === 'marketPlace') {
      seedMarketPlaceData(store);
      return;
    }

    if (name === 'store') {
      if (preset?.seed === 'store24') return;
      seedStoreData(store);
      return;
    }

    if (name === 'apartments' && MOCK_TOGGLES.apartments) {
      callToggle(store, 'apartments', MOCK_TOGGLES.apartments);
      ensureMainProfile(store);
      return;
    }
    if (MOCK_TOGGLES[name]) {
      const build = globalThis.__cefOverlayMocks?.buildTogglePayload;
      const payload = build
        ? build(name, MOCK_TOGGLES[name], preset)
        : { ...MOCK_TOGGLES[name], ...(preset || {}) };
      if (name === 'panelMenu' && preset) {
        payload.initialCategory = preset.category || payload.initialCategory;
        payload.initialSubCategory = preset.sub ?? payload.initialSubCategory;
      }
      if (globalThis.__cefOverlayMocks?.seedTarget) {
        globalThis.__cefOverlayMocks.seedTarget(store, name, preset);
      } else {
        callToggle(store, name, payload);
      }
      ensureMainProfile(store);
      return;
    }
    if (hasToggle(store, name)) {
      callToggle(store, name, { value: true });
    }
    ensureMainProfile(store);
  }

  function runTargetInit(store, name, app, preset) {
    switch (name) {
      case 'auth':
        seedUcpData(store, preset?.page || 'auth');
        break;
      case 'store':
        if (preset?.seed === 'store24' && preset?.route) {
          openRouteOnlyTarget(app, 'store24', preset);
          break;
        }
        if (globalThis.__cefViewerMock?.seedStore24) {
          setTimeout(() => globalThis.__cefViewerMock.seedStore24(), 200);
          setTimeout(() => globalThis.__cefViewerMock.seedStore24(), 700);
          setTimeout(() => globalThis.__cefViewerMock.seedStore24(), 1400);
        }
        break;
      case 'ipad':
        if (globalThis.__cefIpadMock?.seedIpad) {
          globalThis.__cefIpadMock.seedIpad(store, app, preset, getFractionFromUrl());
        }
        break;
      case 'iphone':
        store.commit('iphone/unblockPhone');
        if (preset?.route) app.$router.push(preset.route).catch(() => {});
        break;
      case 'panelMenu':
        applyPreset(store, app, name, preset, findPresetId(name, preset));
        if (preset?.seed && globalThis.__cefPresetSeeds?.[preset.seed]) {
          setTimeout(() => globalThis.__cefPresetSeeds[preset.seed](store), 350);
        }
        break;
      case 'autoshop': {
        const seed = preset?.mode === 'purchase'
          ? globalThis.__cefViewerMock?.seedAutoshopPurchase
          : globalThis.__cefViewerMock?.seedAutoshopList;
        if (seed) {
          setTimeout(seed, 400);
          setTimeout(seed, 1200);
        }
        break;
      }
      default:
        break;
    }
  }

  function findPresetId(name, preset) {
    if (!preset || !PRESETS[name]) return null;
    for (const [id, value] of Object.entries(PRESETS[name])) {
      if (value === preset) return id;
      if (JSON.stringify(value) === JSON.stringify(preset)) return id;
    }
    return preset.mode || preset.id || null;
  }

  function hideHud(store) {
    if (store.state.main) store.state.main.showHud = false;
  }

  function seedHudBaseProfile(store) {
    const main = store.state.main;
    if (!main) return;

    main.isDead = false;
    main.cash = main.cash ?? 2_500_000;
    main.streetName = 'Vinewood Blvd';
    main.zoneName = 'Vinewood';
    main.phoneNumber = main.phoneNumber || '555-0100';
    main.playerId = main.playerId ?? 42;
    main.onlineCount = main.onlineCount || 1247;
    main.maxOnlineCount = main.maxOnlineCount || 3000;
    main.casinoChipsBalance = main.casinoChipsBalance ?? 5000;
    main.weather = {
      temperature: 24,
      weatherType: 'EXTRASUNNY',
      dayType: 'day',
    };
    main.statuses = [
      { name: 'health', value: '85' },
      { name: 'armor', value: '60' },
      { name: 'hunger', value: '72' },
      { name: 'water', value: '68' },
    ];
    main.showTranslates = true;
    main.date = main.date || '13.06.2026';
    main.time = main.time || '14:30';
    main.weekday = main.weekday ?? 5;
  }

  function seedHudData(store, options) {
    seedHudBaseProfile(store);
    ensureMainProfile(store);

    if (globalThis.__cefHudControls?.applyHudOptions) {
      globalThis.__cefHudControls.applyHudOptions(store, options || globalThis.__cefHudControls.DEFAULT_OPTIONS);
      return;
    }

    const main = store.state.main;
    main.showHud = true;
    main.showSpeedo = true;
    main.showLogo = true;
    main.showOnline = true;
    main.showPlayerid = true;
    main.inVehicle = false;
    main.speed = 0;
  }

  function openHudTarget(app) {
    const store = app.$store;
    closeAllTargets(store);
    ensureMainProfile(store);
    seedHudData(store);

    if (app.$router.currentRoute.value.path !== '/') {
      app.$router.push('/').catch(() => {});
    }

    enableInteraction();
    return true;
  }

  function closeAllTargets(store) {
    hideHud(store);
    for (const name of Object.keys(store.state)) {
      const mod = store.state[name];
      if (mod && typeof mod.show === 'boolean' && mod.show) {
        mod.show = false;
      }
    }
  }

  function openAliasTarget(app, name, preset) {
    const store = app.$store;
    const alias = globalThis.__cefOverlayMocks?.getTargetAlias?.(name);
    if (!alias || alias.skipRoute) return false;

    closeAllTargets(store);
    ensureMainProfile(store);
    globalThis.__cefOverlayMocks?.ensureMissingModules?.(store);
    globalThis.__cefOverlayMocks?.seedTarget?.(store, name, preset);

    if (alias.route) {
      app.$router.push(alias.route).catch(() => {});
    }

    const schedule = globalThis.__cefViewerMock?.scheduleEmit?.bind(globalThis.__cefViewerMock);
    globalThis.__cefOverlayMocks?.scheduleReadyMocks?.(name, schedule);
    enableInteraction();
    return true;
  }

  function openRouteOverlayTarget(app, name, preset) {
    const store = app.$store;
    closeAllTargets(store);
    ensureMainProfile(store);
    globalThis.__cefOverlayMocks?.ensureMissingModules?.(store);
    globalThis.__cefOverlayMocks?.seedTarget?.(store, name, preset);

    const route = preset?.route
      || globalThis.__cefOverlayMocks?.getTargetRoute?.(name)
      || resolveTargetRoute(name, preset, findPresetId(name, preset))
      || `/${name}`;
    if (route && app.$router.currentRoute.value.path !== route) {
      app.$router.push(route).catch(() => {});
    }

    runRouteSeed(name);
    const schedule = globalThis.__cefViewerMock?.scheduleEmit?.bind(globalThis.__cefViewerMock);
    globalThis.__cefOverlayMocks?.scheduleReadyMocks?.(name, schedule);
    enableInteraction();
    return true;
  }

  function canOpenTarget(store, app, name) {
    const mod = store.state[name];
    if (mod && typeof mod.show === 'boolean') return true;
    if (mod && typeof mod.value === 'boolean') return true;
    if (globalThis.__cefOverlayMocks?.getTargetAlias?.(name)) return true;
    if (globalThis.__cefOverlayMocks?.canOpenAsRoute?.(app, name)) return true;
    if (hasToggle(store, name)) return true;
    if (MOCK_TOGGLES[name]) return true;
    return false;
  }

  function openTarget(app, name, routeNames, preset) {
    if (name === 'auth') {
      return openTarget(app, 'ucp', routeNames, preset || { page: 'Auth' });
    }

    if (name === 'customization') {
      return openTarget(app, 'ucp', routeNames, { page: 'Customization' });
    }

    const alias = globalThis.__cefOverlayMocks?.getTargetAlias?.(name);
    if (alias?.redirect) {
      if (alias.redirect === 'panelMenu') {
        return openTarget(app, 'panelMenu', routeNames, alias.preset || PRESETS.panelMenu.halloween);
      }
      return openTarget(app, alias.redirect, routeNames, preset);
    }

    if (name === 'hud') {
      return openHudTarget(app);
    }

    if (name === 'store' && preset?.seed === 'store24') {
      return openRouteOnlyTarget(app, 'store24', preset);
    }

    if (name === 'store') {
      return openRouteOverlayTarget(app, name, preset);
    }

    if (globalThis.__cefOverlayMocks?.getTargetAlias?.(name)) {
      return openAliasTarget(app, name, preset);
    }

    if (ROUTE_ONLY_TARGETS.has(name)) {
      return openRouteOverlayTarget(app, name, preset);
    }

    const store = app.$store;
    if (!canOpenTarget(store, app, name)) {
      if (globalThis.__cefOverlayMocks?.canOpenAsRoute?.(app, name)) {
        return openRouteOverlayTarget(app, name, preset);
      }
      return false;
    }

    const mod = store.state[name];
    const presetId = findPresetId(name, preset);
    const dedicatedRoute = resolveTargetRoute(name, preset, presetId);

    if (name === 'autoshop') {
      closeAllTargets(store);
      seedTargetData(store, name, preset);
      runTargetInit(store, name, app, preset);
      if (mod && typeof mod.show === 'boolean') mod.show = true;
      if (dedicatedRoute && app.$router.currentRoute.value.path !== dedicatedRoute) {
        app.$router.push(dedicatedRoute).catch(() => {});
      }
      const seedAutoshop = preset?.mode === 'purchase'
        ? globalThis.__cefViewerMock?.seedAutoshopPurchase
        : globalThis.__cefViewerMock?.seedAutoshopList;
      if (seedAutoshop) {
        setTimeout(() => seedAutoshop(), 400);
        setTimeout(() => seedAutoshop(), 1200);
      }
      enableInteraction();
      return true;
    }

    if (name === 'panelMenu') {
      closeAllTargets(store);
      const p = preset || PRESETS.panelMenu['player-main'];
      openClassicPanelMenu(store, p);
      runTargetInit(store, name, app, preset);
      if (mod && typeof mod.show === 'boolean') mod.show = true;
      if (globalThis.__cefViewerMock?.seedPanelMenu) {
        setTimeout(() => globalThis.__cefViewerMock.seedPanelMenu(store), 300);
      }
      if (dedicatedRoute && app.$router.currentRoute.value.path !== dedicatedRoute) {
        app.$router.push(dedicatedRoute).catch(() => {});
      }
      enableInteraction();
      return true;
    }

    if (!mod || (typeof mod.show !== 'boolean' && typeof mod.value !== 'boolean')) {
      return openRouteOverlayTarget(app, name, preset);
    }

    closeAllTargets(store);
    seedTargetData(store, name, preset);
    runTargetInit(store, name, app, preset);

    if (typeof mod.show === 'boolean' && !mod.show) mod.show = true;
    if (typeof mod.value === 'boolean' && !mod.value) mod.value = true;

    if (preset?.route) {
      app.$router.push(preset.route).catch(() => {});
    } else if (dedicatedRoute) {
      if (app.$router.currentRoute.value.path !== dedicatedRoute) {
        app.$router.push(dedicatedRoute).catch(() => {});
      }
    } else if (routeNames.has(name)) {
      const targetPath = `/${name}`;
      if (app.$router.currentRoute.value.path !== targetPath) {
        app.$router.push(targetPath).catch(() => {});
      }
    }

    const schedule = globalThis.__cefViewerMock?.scheduleEmit?.bind(globalThis.__cefViewerMock);
    globalThis.__cefOverlayMocks?.scheduleReadyMocks?.(name, schedule);
    enableInteraction();
    return true;
  }

  function resetVisibleOnBoot(store) {
    for (const name of Object.keys(store.state)) {
      const mod = store.state[name];
      if (mod && typeof mod.show === 'boolean' && mod.show) {
        mod.show = false;
      }
    }

    hideHud(store);

    if (store.state.main) {
      store.state.main.isIntroActive = false;
      const death = store.state.main.deathScreenData;
      if (death && typeof death === 'object') {
        death.active = false;
      } else {
        store.state.main.deathScreenData = { active: false };
      }
    }
  }

  function installShowWatchers(app, routeNames) {
    const store = app.$store;
    for (const name of Object.keys(collectShowTargets(store))) {
      store.watch(
        (state) => state[name].show,
        (show) => {
          const dedicatedRoute = resolveTargetRoute(name, null, null);
          if (show) {
            if (dedicatedRoute && !app.$router.currentRoute.value.path.startsWith(dedicatedRoute.split('/').slice(0, 3).join('/'))) {
              app.$router.push(dedicatedRoute).catch(() => {});
            } else if (routeNames.has(name) && app.$router.currentRoute.value.path !== `/${name}`) {
              app.$router.push(`/${name}`).catch(() => {});
            }
            return;
          }
          if (name === 'autoshop' && app.$router.currentRoute.value.path.includes('/car-showroom')) {
            app.$router.push('/').catch(() => {});
          } else if (name === 'panelMenu' && app.$router.currentRoute.value.path.startsWith('/panelMenu')) {
            app.$router.push('/').catch(() => {});
          } else if (routeNames.has(name) && app.$router.currentRoute.value.path === `/${name}`) {
            app.$router.push('/').catch(() => {});
          }
        },
      );
    }
  }

  function getParams() {
    return new URLSearchParams(location.search);
  }

  function getViewFromUrl() {
    const params = getParams();
    return params.get('view')
      || params.get('interface')
      || globalThis.__CEF_EXPORT_INTERFACE__
      || '';
  }

  function getPresetFromUrl(view) {
    const presetId = getParams().get('preset');
    if (!presetId || !PRESETS[view]) return null;
    return PRESETS[view][presetId] || null;
  }

  function getFractionFromUrl() {
    return getParams().get('fraction') || 'lspd';
  }

  function exposeTargets(app, routeNames) {
    const api = {
      get all() {
        return collectShowTargets(app.$store);
      },
      names() {
        return Object.keys(collectShowTargets(app.$store)).sort();
      },
      list() {
        const rows = this.names().map((name) => ({
          target: name,
          show: app.$store.state[name].show,
          route: routeNames.has(name) ? `/#/${name}` : '(overlay)',
        }));
        console.table(rows);
        return rows;
      },
      open(name, presetId) {
        const preset = presetId && PRESETS[name] ? PRESETS[name][presetId] : null;
        return openTarget(app, name, routeNames, preset);
      },
      openPreset(name, presetId) {
        return this.open(name, presetId);
      },
      close(name) {
        const mod = app.$store.state[name];
        if (!mod || typeof mod.show !== 'boolean') return false;
        mod.show = false;
        return true;
      },
      panelMenuWheel() {
        return this.open('panelMenu', 'wheel');
      },
    };

    globalThis.cefTargets = api;
    globalThis.app = app;
    app.$cefTargets = api;
  }

  async function boot() {
    const app = await waitForApp();
    await app.$router.isReady();

    const routeNames = getRouteNames(app);
    const view = getViewFromUrl();
    const preset = view ? getPresetFromUrl(view) : null;

    globalThis.__cefViewerFraction = getFractionFromUrl();

    patchCdnProxy(app);
    enableInteraction();
    resetVisibleOnBoot(app.$store);
    globalThis.__cefOverlayMocks?.ensureMissingModules?.(app.$store);
    installShowWatchers(app, routeNames);
    installRouteMocks(app);
    installPanelMenuDonateHooks(app);
    exposeTargets(app, routeNames);

    if (view) {
      setTimeout(() => openTarget(app, view, routeNames, preset), 150);
    }

    globalThis.addEventListener('message', (event) => {
      if (event.data?.type === 'cef-viewer-open') {
        const target = event.data.target;
        const p = event.data.preset && PRESETS[target]
          ? PRESETS[target][event.data.preset]
          : null;
        if (target) openTarget(app, target, routeNames, p);
        return;
      }

      if (event.data?.type === 'cef-hud-apply') {
        const store = app.$store;
        seedHudBaseProfile(store);
        ensureMainProfile(store);
        if (store.state.main) store.state.main.showHud = true;
        const applied = globalThis.__cefHudControls?.applyHudOptions?.(store, event.data.options);
        event.source?.postMessage?.({ type: 'cef-hud-state', options: applied || event.data.options }, '*');
        return;
      }

      if (event.data?.type === 'cef-hud-get') {
        const current = globalThis.__cefHudControls?.getHudOptions?.(app.$store)
          || globalThis.__cefHudControls?.DEFAULT_OPTIONS;
        event.source?.postMessage?.({ type: 'cef-hud-state', options: current }, '*');
        return;
      }

      if (event.data?.type === 'cef-viewer-bg') {
        document.documentElement.classList.toggle('cef-viewer-custom-bg', !!event.data.custom);
        return;
      }

      if (event.data?.type === 'cef-chat-key') {
        const store = app.$store;
        if (!store?.state?.main?.showHud) return;
        const opened = globalThis.__cefHudControls?.toggleChatInput?.(store);
        if (opened) {
          setTimeout(() => {
            document.querySelector('#chatInput, .chat-input textarea, .chat-input input')?.focus?.();
          }, 50);
        }
      }
    });

    installHudChatKeyboard(app);
    globalThis.__cefViewerSettings?.installStandaloneEditor?.(app);

    globalThis.cefHudControls = {
      apply(options) {
        return globalThis.__cefHudControls?.applyHudOptions?.(app.$store, options);
      },
      get() {
        return globalThis.__cefHudControls?.getHudOptions?.(app.$store);
      },
      applyAll() {
        return globalThis.__cefHudControls?.applyAllOn?.(app.$store);
      },
      toggleChat(open) {
        return globalThis.__cefHudControls?.toggleChatInput?.(app.$store, open);
      },
      defs: globalThis.__cefHudControls?.TOGGLE_DEFS,
      speedoTypes: globalThis.__cefHudControls?.SPEEDO_TYPES,
    };

    console.info('[cef-viewer] app доступен: app.$store / cefTargets.open("panelMenu","wheel")');
  }

  boot().catch((error) => console.error('[cef-viewer]', error));
})();
