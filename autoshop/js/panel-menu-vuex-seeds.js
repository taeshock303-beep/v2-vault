// Vuex seeds for classic /panelMenu sections (animations, battlePass, forbes, donate config).
(function (global) {
  const ANIM_COLORS = ['unique', 'gold', 'red', 'purple', 'pink', 'blue', 'gray'];
  const ANIM_PATHS = ['action', 'pose', 'positive', 'negative', 'dances', 'etc'];

  function mockAnimItems(path) {
    const titles = {
      action: ['wave', 'salute', 'clap', 'point', 'thumbsup'],
      pose: ['lean', 'sit', 'crossarms', 'think', 'stretch'],
      positive: ['cheer', 'clap_slow', 'thumbsup2', 'peace', 'bow'],
      negative: ['facepalm', 'no', 'damn', 'angry', 'shrug'],
      dances: ['dance_1', 'dance_2', 'dance_3', 'dance_4', 'dance_5'],
      etc: ['smoke', 'phone', 'camera', 'notepad', 'binoculars'],
    };
    return (titles[path] || titles.action).map((title, i) => ({
      title,
      color: ANIM_COLORS[i % ANIM_COLORS.length],
      animData: ['amb@world_human_cheering@male_a', `${title}_${i}`],
      price: i % 2 === 0 ? 0 : 150 + i * 50,
      discount: i % 3 === 0 ? 10 : 0,
    }));
  }

  function mockBattlePassLineItems(count = 24) {
    const items = [];
    for (let level = 1; level <= count; level += 1) {
      items.push({
        free: [{
          rewardType: level % 5 === 0 ? 'coins' : 'money',
          rewardData: level % 5 === 0 ? 50 : 5000 + level * 500,
          color: 'green',
        }],
        premium: [{
          rewardType: level % 3 === 0 ? 'vehicle' : 'seasonPassExp',
          rewardData: level % 3 === 0 ? 'elegy2' : 300 + level * 20,
          color: 'blue',
        }],
      });
    }
    return items;
  }

  function mockForbesPlayers() {
    return [
      {
        id: 1,
        rank: 1,
        login: 'John_Doe',
        business: 'Luxury Autos',
        wealth: 250000000,
        avatar: 'john_doe',
        changeCapital: { day: 5, week: 12, month: 28, year: 45 },
      },
      {
        id: 2,
        rank: 2,
        login: 'Mike_Johnson',
        business: 'Diamond Casino',
        wealth: 180000000,
        avatar: 'mike_johnson',
        changeCapital: { day: 3, week: 8, month: 19, year: 32 },
      },
      {
        id: 3,
        rank: 3,
        login: 'Sarah_Williams',
        business: 'Vinewood Realty',
        wealth: 120000000,
        avatar: 'sarah_williams',
        changeCapital: { day: 2, week: 6, month: 14, year: 21 },
      },
    ];
  }

  function mockForbesFamilies() {
    return [
      { id: 1, rank: 1, name: 'Test Family', wealth: 95000000, members: 42 },
      { id: 2, rank: 2, name: 'Los Santos Kings', wealth: 72000000, members: 38 },
      { id: 3, rank: 3, name: 'Night Wolves', wealth: 54000000, members: 25 },
    ];
  }

  function mockDonateAnimationItems() {
    const names = ['dance_1', 'dance_2', 'salute', 'wave', 'clap', 'point', 'lean', 'cheer', 'facepalm'];
    return names.map((title, i) => ({
      id: title,
      title,
      animData: ['amb@world_human_cheering@male_a', `${title}_${i}`],
      price: 150 + i * 75,
      discount: i % 3 === 0 ? 10 : 0,
      color: ANIM_COLORS[i % ANIM_COLORS.length],
    }));
  }

  function mockCaseContent(caseType) {
    const shared = {
      default: [
        { type: 'vehicle', color: 'blue', chance: 2.5, value: 'elegy2', price: 650 },
        { type: 'coins', color: 'purple', chance: 8, value: 500, price: 500 },
        { type: 'armourSkin', color: 'gold', chance: 3, value: { entityName: 'light', skinId: 48 }, price: 450 },
        { type: 'money', color: 'gray', chance: 15, value: 20000, price: 20000 },
        { type: 'coins', color: 'gray', chance: 12, value: 200, price: 200 },
        { type: 'money', color: 'blue', chance: 10, value: 45000, price: 45000 },
        { type: 'vehicle', color: 'purple', chance: 1.2, value: 'comet6', price: 2500 },
        { type: 'animation', color: 'blue', chance: 6, value: 'dance_1', price: 350 },
      ],
      premium: [
        { type: 'vehicle', color: 'gold', chance: 1.5, value: 'comet6', price: 2500 },
        { type: 'vehicle', color: 'purple', chance: 3, value: 'schafter3', price: 1800 },
        { type: 'coins', color: 'purple', chance: 10, value: 750, price: 750 },
        { type: 'coins', color: 'blue', chance: 14, value: 450, price: 450 },
        { type: 'armourSkin', color: 'red', chance: 4, value: { entityName: 'light', skinId: 56 }, price: 600 },
        { type: 'money', color: 'purple', chance: 12, value: 75000, price: 75000 },
      ],
      vehicle: [
        { type: 'vehicle', color: 'gold', chance: 0.8, value: 'banshee2', price: 4200 },
        { type: 'vehicle', color: 'red', chance: 2, value: 'drafter', price: 3100 },
        { type: 'vehicle', color: 'blue', chance: 5, value: 'elegy2', price: 650 },
        { type: 'vehicleMod', color: 'purple', chance: 3, value: { model: 'revolter', setId: 0, group: 1 }, price: 2800 },
        { type: 'vehicleDiscount', color: 'gray', chance: 20, value: 10, price: 0 },
        { type: 'vehicleDiscount', color: 'blue', chance: 12, value: 15, price: 0 },
      ],
      exclusive: [
        { type: 'vehicle', color: 'unique', chance: 0.5, value: 'comet6', price: 2500 },
        { type: 'armourSkin', color: 'unique', chance: 2, value: { entityName: 'light', skinId: 52 }, price: 900 },
        { type: 'coins', color: 'gold', chance: 5, value: 1500, price: 1500 },
        { type: 'clothes', color: 'red', chance: 4, value: [{ gender: 0, component: 11, drawable: 15, textures: 1, isProp: 0 }], price: 800 },
      ],
      spring: [
        { type: 'coins', color: 'blue', chance: 10, value: 450, price: 450 },
        { type: 'money', color: 'blue', chance: 12, value: 45000, price: 45000 },
        { type: 'armourSkin', color: 'purple', chance: 5, value: { entityName: 'light', skinId: 49 }, price: 400 },
        { type: 'animation', color: 'pink', chance: 8, value: 'dance_2', price: 300 },
        { type: 'vehicle', color: 'blue', chance: 2, value: 'sultanrs', price: 1250 },
      ],
    };
    return shared[caseType] || shared.default;
  }

  function mockCasesConfig() {
    const cases = {
      default: { id: 1, main: true, price: 200, discount: 0 },
      premium: { id: 2, main: true, price: 500, discount: 10 },
      vehicle: {
        id: 3,
        main: false,
        price: 750,
        discount: 15,
        limit: { current: 120, max: 500 },
      },
      exclusive: {
        id: 4,
        main: false,
        price: 1200,
        discount: 0,
        end: ['2026-12-31', 'YYYY-MM-DD'],
      },
      spring: { id: 5, main: false, price: 450, discount: 20 },
    };

    for (const [key, config] of Object.entries(cases)) {
      config.caseContent = mockCaseContent(key);
    }

    return cases;
  }

  function mockSkinsPayload() {
    return {
      skinEntities: {
        weapon_carbinerifle: {
          type: 'weapon',
          skins: [
            { skinId: 0, type: 'gray' },
            { skinId: 1, type: 'blue' },
            { skinId: 2, type: 'purple' },
            { skinId: 3, type: 'gold' },
          ],
        },
        light: {
          type: 'armour',
          armourData: {
            genders: {
              male: {
                defaultImageUrl: 'img/armour/light_male_default.webp',
                defaultTitle: 'cef.skins.armour.light',
                imageDrawableId: 48,
              },
              female: {
                defaultImageUrl: 'img/armour/light_female_default.webp',
                defaultTitle: 'cef.skins.armour.light',
                imageDrawableId: 48,
              },
            },
          },
          skins: [
            { skinId: 48, type: 'blue' },
            { skinId: 49, type: 'purple' },
            { skinId: 50, type: 'gold' },
            { skinId: 51, type: 'red' },
          ],
        },
      },
      equipedSkins: {
        light: { skinId: 48 },
      },
      availableSkins: [
        { entityName: 'light', skinId: 48 },
        { entityName: 'light', skinId: 49 },
        { entityName: 'weapon_carbinerifle', skinId: 1 },
        { entityName: 'weapon_carbinerifle', skinId: 2 },
      ],
    };
  }

  function mockDonateInventoryItems(offset = 0) {
    if (offset > 0) return [];
    return [
      { id: 1001, type: 'vehicle', value: 'elegy2', price: 650, color: 'blue' },
      { id: 1002, type: 'vehicle', value: 'comet6', price: 2500, color: 'gold' },
      { id: 1003, type: 'case', value: 'premium', caseId: 'premium', price: 0, color: 'purple' },
      { id: 1004, type: 'case', value: 'default', caseId: 'default', price: 0, color: 'gray' },
      { id: 1005, type: 'coins', value: 500, price: 0, color: 'blue' },
      { id: 1006, type: 'coins', value: 1500, price: 0, color: 'gold' },
      { id: 1007, type: 'money', value: 50000, price: 0, color: 'gray' },
      { id: 1008, type: 'money', value: 150000, price: 0, color: 'purple' },
      { id: 1009, type: 'skin', value: { entityName: 'light', skinId: 49 }, price: 300, color: 'purple' },
      { id: 1010, type: 'skin', value: { entityName: 'weapon_carbinerifle', skinId: 2 }, price: 450, color: 'red' },
      { id: 1011, type: 'animation', value: 213, price: 350, color: 'purple' },
      { id: 1012, type: 'wheels', value: 'wheel_sport_1', price: 200, color: 'blue' },
      { id: 1013, type: 'tattoo', value: 'MP_Buis_M_Neck_000', collection: 'mpbusiness_overlays', price: 150, color: 'gray' },
      { id: 1014, type: 'clothes', value: { component: 11, drawable: 15, gender: 0, textures: 0, isProp: 0 }, price: 400, color: 'purple' },
      { id: 1015, type: 'vehicleSet', value: 'elegy2_s0', caseId: 'vehicle', price: 0, color: 'red' },
      { id: 1016, type: 'statTrack', value: { entityName: 'weapon_carbinerifle', skinId: 1 }, price: 500, color: 'gold' },
      { id: 1017, type: 'vehicleDetail', value: { id: 48, model: 'elegy2' }, price: 180, color: 'blue' },
      { id: 1018, type: 'subscription', value: 30, price: 0, color: 'gold' },
    ];
  }

  function seedDonateInventory(store) {
    if (!store?.state?.panelMenu?.donate) return;
    const items = mockDonateInventoryItems(0);
    const donate = store.state.panelMenu.donate;

    if (store._mutations['panelMenu/donate/setItems']) {
      store.commit('panelMenu/donate/setItems', JSON.stringify(items));
    } else if (store._mutations['panelMenu/donate/addInventoryItems']) {
      if (store._mutations['panelMenu/donate/resetInventoryItems']) {
        store.commit('panelMenu/donate/resetInventoryItems');
      }
      store.commit('panelMenu/donate/addInventoryItems', JSON.stringify(items));
    } else {
      donate.inventory = items;
    }

    donate.loadingInventory = false;
    donate.infiniteLoadingStatusInventory = true;

    if (store._mutations['panelMenu/donate/setLoadingInventory']) {
      store.commit('panelMenu/donate/setLoadingInventory', false);
    }
    if (store._mutations['panelMenu/donate/setInfiniteLoadingStatusInventory']) {
      store.commit('panelMenu/donate/setInfiniteLoadingStatusInventory', true);
    }
  }

  function mockDonateDetailsPage(table, page = 1) {
    if (page > 1) {
      return { table, lines: [], total: 1 };
    }
    if (table === 'payments') {
      return {
        table: 'payments',
        total: 1,
        lines: [
          {
            date: '2025-06-10T14:30:00',
            sum: 999,
            payAmount: 999,
            currency: 'RUB',
            comment: 'logs.payment_log.card',
            multiplier: 1,
            additional: 0,
          },
          {
            date: '2025-06-05T09:15:00',
            sum: 449,
            payAmount: 449,
            currency: 'RUB',
            comment: 'logs.payment_log.card',
            multiplier: 2,
            additional: 50,
          },
        ],
      };
    }
    return {
      table: 'purchases',
      total: 1,
      lines: [
        {
          date: '10.06.2025 12:00:00',
          amount: 500,
          comment: 'donate.logs.purchase.case',
          args: { title: 'donate.config.cases.premium.title' },
        },
        {
          date: '08.06.2025 18:45:00',
          amount: 2500,
          comment: 'donate.logs.purchase.vehicle',
          args: { model: 'comet6' },
        },
        {
          date: '05.06.2025 11:20:00',
          amount: 1500,
          comment: 'donate.logs.purchase.premium',
          args: { item: 'gold' },
        },
      ],
    };
  }

  function seedAnimations(store) {
    if (!store._mutations['panelMenu/animations/updateListByCategory']) return;
    for (const path of ANIM_PATHS) {
      store.commit(
        'panelMenu/animations/updateListByCategory',
        JSON.stringify({ path, items: mockAnimItems(path) }),
      );
    }
    if (store._mutations['panelMenu/animations/updateExclusives']) {
      store.commit(
        'panelMenu/animations/updateExclusives',
        JSON.stringify([
          { id: 101, title: 'exclusive_dance', animData: ['anim@exclusive', 'dance'], color: 'unique', price: 500 },
          { id: 102, title: 'exclusive_salute', animData: ['anim@exclusive', 'salute'], color: 'gold', price: 350 },
        ]),
      );
    }
    if (store._mutations['panelMenu/animations/updateMediaSounds']) {
      store.commit(
        'panelMenu/animations/updateMediaSounds',
        JSON.stringify([
          { id: 201, title: 'sound_horn', soundPath: 'horn_1', color: 'blue', price: 100 },
          { id: 202, title: 'sound_laugh', soundPath: 'laugh_1', color: 'pink', price: 150 },
        ]),
      );
    }
  }

  function seedBattlePass(store) {
    if (!store._mutations['panelMenu/battlePass/toggle']) return;
    const lineItems = mockBattlePassLineItems(24);
    store.commit(
      'panelMenu/battlePass/toggle',
      JSON.stringify({
        value: true,
        introduced: true,
        playerStats: {
          premium: 5,
          level: 12,
          experience: { current: 650, target: 1000 },
        },
        quests: {
          list: [
            {
              taskId: 1,
              title: 'Собрать 2000 апельсинов',
              description: 'Задание сезонного пропуска для CEF Viewer',
              prize: 50,
              level: { current: 500, max: 1000 },
              isTracking: true,
            },
            {
              taskId: 2,
              title: 'Проехать 50 км',
              description: 'Езда по городу',
              prize: 75,
              level: { current: 320, max: 1000 },
              isTracking: false,
            },
          ],
        },
        questsUpdateTime: Date.now() + 86400000,
        payday: 35,
        reloadAvailable: true,
        discount: 0,
        lineItems,
        inventoryList: [
          { awardIndex: 0, levelType: 'free', awardSubIndex: 0 },
          { awardIndex: 2, levelType: 'premium', awardSubIndex: 0 },
        ],
        topPlayers: [
          { login: 'John_Doe', uid: '1001', quests: 12, level: 15 },
          { login: 'Mike_Johnson', uid: '1002', quests: 10, level: 14 },
        ],
      }),
    );
    if (store._mutations['panelMenu/battlePass/preinit']) {
      store.commit(
        'panelMenu/battlePass/preinit',
        JSON.stringify({
          lineItems,
          overrideLineItems: [],
          updateLineItems: [],
          seasonPassConfig: store.state.panelMenu?.battlePass?.seasonPassConfig,
          shopArray: [],
          mult: 1,
        }),
      );
    }
  }

  function seedForbes(store) {
    if (!store._mutations['panelMenu/gameStatistics/setForbesTableData']) return;
    store.commit(
      'panelMenu/gameStatistics/setForbesTableData',
      JSON.stringify({
        players: mockForbesPlayers(),
        families: mockForbesFamilies(),
        changeForYearPlayer: { day: 4, week: 11, month: 22, year: 38 },
        changeForYearFamily: { day: 3, week: 9, month: 18, year: 29 },
      }),
    );
  }

  function seedDonateConfig(store) {
    if (!store._mutations['panelMenu/donate/init']) return;
    const animationItems = mockDonateAnimationItems();
    store.commit(
      'panelMenu/donate/init',
      JSON.stringify({
        donate: 12500,
        freeChangeName: false,
        carSlots: 3,
        cases: { default: 1, premium: 2, vehicle: 1, exclusive: 0, spring: 1 },
        config: {
          money: {
            items: [
              { item: '1000', type: 'standart', value: 10000, price: 99, discount: 0, bonus: 0, oldImage: '1000' },
              { item: '2500', type: 'standart', value: 25000, price: 249, discount: 5, bonus: 5, oldImage: '2500' },
              { item: '5000', type: 'premium', value: 55000, price: 449, discount: 10, bonus: 10, oldImage: '5000' },
              { item: '10000', type: 'premium', value: 120000, price: 899, discount: 15, bonus: 15, oldImage: '10000' },
              { item: '25000', type: 'vip', value: 350000, price: 1999, discount: 20, bonus: 25, oldImage: '25000' },
            ],
          },
          premium: {
            items: [
              { item: 'bronze', price: 500, discount: 0 },
              { item: 'silver', price: 1200, discount: 10 },
              { item: 'gold', price: 2500, discount: 15 },
            ],
          },
          account: {
            items: [
              { item: 'nickname', price: 500, discount: 0 },
              { item: 'warn', price: 1000, discount: 0 },
              { item: 'garage', price: 2500, discount: 10 },
              { item: 'slot', price: 1500, discount: 0 },
            ],
          },
          starter: {
            items: [
              { item: 'bronze', price: 299, discount: 0 },
              { item: 'silver', price: 599, discount: 10 },
              { item: 'gold', price: 999, discount: 15 },
              { item: 'platinum', price: 1499, discount: 20 },
            ],
          },
          animations: {
            items: animationItems,
          },
          other: [],
        },
      }),
    );
  }

  function seedCasesConfig(store) {
    if (!store._mutations['main/initCasesConfig']) return;
    store.commit('main/initCasesConfig', JSON.stringify({ config: mockCasesConfig() }));
  }

  function seedAnimationConfig(store) {
    if (!store._mutations['main/initAnimationConfig']) return;
    const config = {};
    for (const item of mockDonateAnimationItems()) {
      config[item.id] = item;
    }
    store.commit('main/initAnimationConfig', JSON.stringify({ config }));
  }

  function seedSkinsData(store) {
    if (!store._mutations['panelMenu/donate/setSkinsData']) return;
    store.commit('panelMenu/donate/setSkinsData', JSON.stringify(mockSkinsPayload()));
  }

  function seedLiveDrop(store) {
    if (!store._mutations['panelMenu/donate/setLiveDrop']) return;
    store.commit(
      'panelMenu/donate/setLiveDrop',
      JSON.stringify({
        enabled: true,
        items: [
          {
            id: 1,
            type: 'vehicle',
            value: 'elegy2',
            color: 'blue',
            caseType: 'premium',
            name: 'John_Doe',
            staticId: 1001,
          },
          {
            id: 2,
            type: 'coins',
            value: 500,
            color: 'purple',
            caseType: 'default',
            name: 'Mike_Johnson',
            staticId: 1002,
          },
          {
            id: 3,
            type: 'armourSkin',
            value: { entityName: 'light', skinId: 49 },
            color: 'gold',
            caseType: 'spring',
            name: 'Sarah_Williams',
            staticId: 1003,
          },
        ],
      }),
    );
  }

  function seedDonateDetailing(store) {
    if (!store._mutations['panelMenu/donate/resetInit']) return;
    store.commit('panelMenu/donate/resetInit');
    if (store._mutations['panelMenu/donate/showDetails']) {
      store.commit('panelMenu/donate/showDetails', JSON.stringify(mockDonateDetailsPage('payments', 1)));
    }
  }

  function seedDonateAll(store) {
    seedDonateConfig(store);
    seedCasesConfig(store);
    seedAnimationConfig(store);
    seedSkinsData(store);
    seedLiveDrop(store);
  }

  function seedDonateRoute(store, sub) {
    seedDonateAll(store);
    if (sub === 'cases') {
      seedLiveDrop(store);
    }
    if (sub === 'detailing') {
      seedDonateDetailing(store);
    }
    if (sub === 'skins') {
      seedSkinsData(store);
    }
    if (sub === 'items') {
      seedDonateInventory(store);
    }
  }

  function seedPanelMenuVuex(store) {
    if (!store?.state?.panelMenu) return;
    seedAnimations(store);
    seedBattlePass(store);
    seedForbes(store);
    seedDonateAll(store);
  }

  function seedPanelMenuRoute(store, path) {
    if (!path.startsWith('/panelMenu')) return;
    if (path.includes('/animations')) seedAnimations(store);
    if (path.includes('/battlePass') || path === '/panelMenu') seedBattlePass(store);
    if (path.includes('/gameStatistics/forbes')) seedForbes(store);
    if (path.includes('/donate')) {
      seedDonateAll(store);
      if (path.includes('/detailing')) seedDonateDetailing(store);
      if (path.includes('/skins')) seedSkinsData(store);
    }
    if (path === '/panelMenu') {
      seedDonateInventory(store);
    }
  }

  global.__cefPanelMenuVuexSeed = {
    seedPanelMenuVuex,
    seedPanelMenuRoute,
    seedAnimations,
    seedBattlePass,
    seedForbes,
    seedDonateConfig,
    seedDonateAll,
    seedDonateRoute,
    seedCasesConfig,
    seedAnimationConfig,
    seedSkinsData,
    seedLiveDrop,
    seedDonateDetailing,
    seedDonateInventory,
    mockDonateInventoryItems,
    mockDonateDetailsPage,
    mockCasesConfig,
    mockSkinsPayload,
  };
})(globalThis);
