// Browser mocks for W2C:* client events (autoshop / F4 menu).
(function (global) {
  function parseArg(value) {
    if (typeof value !== 'string') return value;
    if (!value.startsWith('{') && !value.startsWith('[')) return value;
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }

  function parseArgs(args) {
    return args.map(parseArg);
  }

  function getEnv() {
    return global.app?.config?.globalProperties?.$_Environment || global.Environment || null;
  }

  function emitC2W(event, payload) {
    let delivered = false;
    const env = getEnv();
    if (env?._call) {
      env._call(event, payload);
      delivered = true;
    }
    // Car showroom, часть transport и F4-компонентов слушают через alt.on, не Environment.
    if (global.alt?.emit) {
      global.alt.emit(event, payload);
      delivered = true;
    }
    return delivered;
  }

  const EMIT_DELAYS = [40, 150, 400, 900, 1800];

  function scheduleEmit(event, payload, delays = EMIT_DELAYS) {
    const list = Array.isArray(delays) ? delays : [delays, delays + 350];
    for (const delay of list) {
      setTimeout(() => emitC2W(event, payload), delay);
    }
  }

  function mockVehicle(id, data) {
    return {
      id,
      brand: data.brand,
      brandRL: data.brand,
      title: data.title,
      titleRL: data.title,
      model: data.model,
      class: data.class || 'basic',
      price: data.price,
      discount: data.discount || 0,
      inPass: false,
      isPremium: data.class === 'premium' || data.class === 'exclusive',
      params: {
        maxSpeed: data.maxSpeed || 185,
        fuelCap: data.fuelCap || 65,
        fuelType: data.fuelType || 'gas',
        trunkCapacity: data.trunk || 320,
        maxAcceleration: data.acceleration || 0.28,
        cargoWeight: data.cargoWeight,
      },
      hasKits: Boolean(data.hasKits),
      kitData: {
        id: 0,
        title: '',
        img: '',
        price: 0,
        inPass: false,
        isBasic: true,
        inInventory: false,
        isDonate: false,
        discount: 0,
        cases: [],
      },
      colorId: 0,
      cases: data.cases || [],
    };
  }

  const MOCK_VEHICLES = [
    mockVehicle(1, { brand: 'Benefactor', title: 'Schafter V12', model: 'schafter3', class: 'premium', price: 4500000, discount: 10, maxSpeed: 210, trunk: 380 }),
    mockVehicle(2, { brand: 'Annis', title: 'Elegy RH8', model: 'elegy2', class: 'basic', price: 890000, discount: 0, maxSpeed: 195, trunk: 280 }),
    mockVehicle(3, { brand: 'Karin', title: 'Sultan RS', model: 'sultanrs', class: 'basic', price: 1250000, discount: 5, maxSpeed: 200, trunk: 300 }),
    mockVehicle(4, { brand: 'Gallivanter', title: 'Baller LE', model: 'baller7', class: 'premium', price: 3200000, discount: 15, maxSpeed: 175, trunk: 520 }),
    mockVehicle(5, { brand: 'Pfister', title: 'Comet S2', model: 'comet6', class: 'exclusive', price: 8900000, discount: 0, maxSpeed: 225, trunk: 180, hasKits: true }),
    mockVehicle(6, { brand: 'Vapid', title: 'Dominator GTX', model: 'dominator3', class: 'basic', price: 1750000, discount: 8, maxSpeed: 205, trunk: 250 }),
    mockVehicle(7, { brand: 'Obey', title: '8F Drafter', model: 'drafter', class: 'premium', price: 5100000, discount: 12, maxSpeed: 215, trunk: 290 }),
    mockVehicle(8, { brand: 'Bravado', title: 'Banshee 900R', model: 'banshee2', class: 'exclusive', price: 12000000, discount: 0, maxSpeed: 230, trunk: 160 }),
    mockVehicle(9, { brand: 'Declasse', title: 'Impaler SZ', model: 'impaler5', class: 'basic', price: 650000, discount: 0, maxSpeed: 170, trunk: 420 }),
    mockVehicle(10, { brand: 'Übermacht', title: 'Revolter', model: 'revolter', class: 'premium', price: 2800000, discount: 20, maxSpeed: 190, trunk: 340 }),
  ];

  function getCarShowroomStore() {
    return {
      id: 1,
      wallets: { cash: 5200000, bank: 18500000, coins: 3500 },
      vehicles: MOCK_VEHICLES,
      coupons: [],
      cases: [],
    };
  }

  function findVehicle(model) {
    if (!model) return MOCK_VEHICLES[0];
    return MOCK_VEHICLES.find((v) => v.model === model) || MOCK_VEHICLES[0];
  }

  function previewPayload() {
    return {
      isExterior: true,
      parts: { light: false, doors: false, hood: false, trunk: false },
    };
  }

  // panelMenu /panelMenu/player/* uses legacy priority/mainText payloads (not { isShown, items }).
  const MOCK_CHARACTER_GENERAL = {
    money: { priority: 1, mainText: 17500000, leftText: 2500000, rightText: 15000000 },
    age: { priority: 2, mainText: 28 },
    property: { priority: 3, mainText: 'hasHouse', leftText: 42, rightText: 15 },
    job: { priority: 4, mainText: 'lspd' },
    married: { priority: 5, mainText: 'single' },
    fraction: { priority: 6, mainText: 'LSPD' },
    family: { priority: 7, mainText: 'Test Family', leftText: 1200000 },
    premSubscription: { priority: 8, mainText: 86400, leftText: '2025-12-31 23:59:59' },
    payday: { priority: 9, mainText: 45, leftText: 85000 },
  };

  const MOCK_CHARACTER_STATS = {
    registration: {
      priority: 1,
      type: 'simple',
      mainText: '01.01.2024 12:00:00',
      info: { leftText: '01.01.2024 12:00:00' },
    },
    level: {
      priority: 2,
      type: 'simple_edited',
      mainText: 42,
      info: { leftSide: { text: 42 }, rightSide: { text: 100 } },
    },
    in_game_time: {
      priority: 3,
      type: 'simple',
      mainText: 648000,
    },
    arrests: {
      priority: 4,
      type: 'selector',
      mainText: 3600,
      info: [
        { key: 'day', mainText: 3600 },
        { key: 'week', mainText: 14400 },
        { key: 'month', mainText: 86400 },
      ],
    },
    criminal_records: {
      priority: 5,
      type: 'simple',
      mainText: 2,
    },
    kills: {
      priority: 6,
      type: 'simple_edited',
      mainText: 15,
      info: { leftSide: { text: 15 }, rightSide: { text: 3 } },
    },
    bans: {
      priority: 7,
      type: 'button',
      mainText: 0,
    },
    money_gained: {
      priority: 8,
      type: 'selector',
      mainText: 50000,
      info: [
        { key: 'day', mainText: 50000 },
        { key: 'week', mainText: 320000 },
        { key: 'month', mainText: 1500000 },
      ],
    },
    money_spent: {
      priority: 9,
      type: 'selector',
      mainText: 12000,
      info: [
        { key: 'day', mainText: 12000 },
        { key: 'week', mainText: 85000 },
        { key: 'month', mainText: 420000 },
      ],
    },
    money_casino_win: {
      priority: 10,
      type: 'simple',
      mainText: 250000,
    },
    family_contracts: {
      priority: 11,
      type: 'simple',
      mainText: 8,
    },
    world_quests: {
      priority: 12,
      type: 'simple_edited',
      mainText: 24,
      info: { leftSide: { text: 24 } },
    },
    achievements: {
      priority: 13,
      type: 'simple',
      mainText: 18,
    },
    promo: {
      priority: 14,
      type: 'simple',
      mainText: 'AXIOM2025',
      info: { leftText: 'AXIOM2025' },
    },
  };

  function mockVehicleCard(id, data) {
    const price = data.price ?? data.cost ?? 0;
    return {
      model: data.model,
      price,
      utilizePrice: data.utilizePrice ?? Math.round(price * 0.05),
      mileage: data.mileage,
      numberPlate: data.numberPlate,
      fuelType: data.fuelType || 'premium',
      enhancements: data.enhancements || [
        { id: 'gpsTracker', status: true },
        { id: 'signaling', status: false },
        { id: 'autopilot', status: true },
        { id: 'bikeSafetyBelt', status: false },
        { id: 'doorTazer', status: false },
        { id: 'hingedNumberplate', status: false },
      ],
      tuningInfo: data.tuningInfo || [
        { id: 'engine', status: 3, installable: true },
        { id: 'brakes', status: 2, installable: true },
        { id: 'transmission', status: 2, installable: true },
        { id: 'turbo', status: 0, installable: false },
      ],
    };
  }

  const MOCK_CHARACTER_VEHICLES = {
    1: mockVehicleCard(1, {
      model: 'schafter3',
      price: 4500000,
      mileage: 15420,
      numberPlate: 'AXM001',
      fuelType: 'premium',
    }),
    2: mockVehicleCard(2, {
      model: 'elegy2',
      price: 890000,
      mileage: 42100,
      numberPlate: 'SPD777',
      fuelType: 'regular',
    }),
    3: mockVehicleCard(3, {
      model: 'baller7',
      price: 3200000,
      mileage: 8900,
      numberPlate: 'VIP042',
      fuelType: 'diesel',
    }),
    4: mockVehicleCard(4, {
      model: 'comet6',
      price: 8900000,
      mileage: 2100,
      numberPlate: 'RCH999',
      fuelType: 'premium',
    }),
  };

  const MOCK_CHARACTER_PROPERTY = [
    {
      id: 42,
      tableName: 'houses',
      propertyType: 'house',
      price: 2500000,
      coords: { x: -785.2, y: 315.8, z: 85.7 },
      specs: { garage_place: 5 },
      upgrades: { workshop: true, garage: 2 },
    },
    {
      id: 7,
      buildingId: 3,
      tableName: 'apartments',
      propertyType: 'apartment',
      price: 850000,
      coords: { x: -269.4, y: -955.3, z: 31.2 },
      specs: { garage_place: 2 },
      upgrades: {},
    },
    {
      id: 12,
      tableName: 'item_shops',
      propertyType: 'business',
      price: 5200000,
      coords: { x: 112.5, y: -1961.2, z: 20.8 },
      upgrades: {},
    },
  ];

  const MOCK_CHARACTER_SKILLS = [
    {
      id: 'physical',
      items: [
        { id: 'strength', counter: 720, maxCounter: 1000, rank: 3 },
        { id: 'stamina', counter: 850, maxCounter: 1000 },
        { id: 'lung_capacity', counter: 600, maxCounter: 1000 },
      ],
    },
    {
      id: 'shooting',
      items: [
        { id: 'shooting', counter: 450, maxCounter: 1000, rank: 2 },
        { id: 'driving', counter: 910, maxCounter: 1000, rank: 4 },
        { id: 'flying', counter: 330, maxCounter: 1000 },
      ],
    },
  ];

  const MOCK_CHARACTER_PROFESSIONS = [
    {
      level: 1,
      hours: [18, 40],
      items: [
        {
          id: 'taxi',
          labels: ['legal'],
          salary: [500, 1200],
          advantages: [
            { title: 'Стабильный доход', additional: 'Ежедневные заказы', isPremium: false },
          ],
        },
        {
          id: 'trucker',
          labels: ['legal'],
          salary: [800, 1500],
          advantages: [
            { title: 'Дальние рейсы', additional: null, isPremium: false },
          ],
        },
      ],
    },
    {
      level: 2,
      hours: [32, 80],
      items: [
        {
          id: 'fisher',
          labels: ['legal'],
          salary: [350, 900],
          advantages: [],
        },
        {
          id: 'collector',
          labels: ['legal'],
          salary: [600, 1100],
          advantages: [],
        },
      ],
    },
  ];

  const MOCK_F2_DONATE_MAIN = {
    bestOffers: {
      order: 1,
      endTime: Date.now() + 86400000 * 3,
      items: [
        { type: 'vehicle', value: 'comet6', id: 501, price: 2500, discount: 15, color: 'gold' },
        { type: 'case', value: 'premium', price: 500, color: 'purple' },
        { type: 'currency', value: 1000, price: 100, color: 'blue' },
        { type: 'animation', value: 'dance_1', id: 601, price: 350, color: 'pink' },
        { type: 'clothes', value: 'tops_15', id: 602, price: 800, discount: 10, color: 'purple' },
      ],
    },
    banner: {
      order: 2,
      type: 'summer',
      discount: 80,
      endTime: Date.now() + 86400000 * 14,
    },
    recommended: {
      order: 3,
      item: {
        type: 'bundle',
        name: 'starter',
        price: 999,
        oldPrice: 1499,
        sale: 33,
      },
    },
    blackMarket: {
      order: 4,
      endTime: Date.now() + 86400000 * 2,
      items: [
        { id: 701, type: 'vehicle', value: 'elegy2', price: 650, color: 'blue', status: 'hidden' },
        { id: 702, type: 'case', value: 'exclusive', price: 1200, color: 'unique', status: 'open' },
        { id: 703, type: 'account', item: 'nickname', price: 500, color: 'gold', status: 'open' },
      ],
    },
    cases: {
      order: 5,
      items: [
        { type: 'default' },
        { type: 'premium' },
        { type: 'vehicle' },
        { type: 'spring' },
      ],
    },
    animations: {
      order: 6,
      endTime: Date.now() + 86400000 * 5,
      items: [
        { type: 'animation', value: 'dance_1', id: 801, price: 350, color: 'purple' },
        { type: 'animation', value: 'salute', id: 802, price: 150, color: 'blue' },
        { type: 'animation', value: 'wave', id: 803, price: 100, color: 'gray' },
      ],
    },
    newProducts: {
      order: 7,
      endTime: Date.now() + 86400000 * 7,
      items: [
        { type: 'vehicle', value: 'sultanrs', id: 901, price: 1250, discount: 8, color: 'pink' },
        { type: 'clothes', value: 'legs_22', id: 902, price: 380, color: 'blue' },
        { type: 'skin', value: { entityName: 'light', skinId: 49 }, price: 450, color: 'gold' },
      ],
    },
    skins: {
      order: 8,
      items: [
        { type: 'skin', value: { entityName: 'weapon_carbinerifle', skinId: 2 }, color: 'purple' },
        { type: 'skin', value: { entityName: 'light', skinId: 49 }, color: 'blue' },
      ],
    },
    clothes: {
      order: 9,
      items: [
        { type: 'clothes', value: 'tops_15', id: 1001, price: 400, color: 'purple' },
        { type: 'clothes', value: 'shoes_8', id: 1002, price: 320, color: 'blue' },
      ],
    },
    vehicles: {
      order: 10,
      items: [
        { type: 'vehicle', value: 'comet6', id: 1101, price: 2500, discount: 10, color: 'gold' },
        { type: 'vehicle', value: 'elegy2', id: 1102, price: 650, color: 'blue' },
      ],
    },
  };

  const MOCK_DONATE_MAIN = {
    isShown: true,
    banner: {
      type: 'summer',
      discount: 80,
      endTime: Date.now() + 86400000 * 14,
      leftTime: new Date(Date.now() + 86400000 * 14).toISOString(),
    },
    offers: {
      featured: {
        leftTime: new Date(Date.now() + 86400000 * 7).toISOString(),
        cards: [
          {
            size: 'large',
            type: 'vehicle',
            value: 'comet6',
            id: 501,
            title: 'Comet S2',
            price: 2500,
            discount: 15,
            color: 'gold',
          },
          {
            size: 'small',
            type: 'case',
            value: 'premium',
            price: 500,
            color: 'purple',
          },
          {
            size: 'small',
            type: 'currency',
            value: 1000,
            price: 100,
            color: 'blue',
          },
        ],
      },
      weekly: {
        cards: [
          {
            size: 'small',
            type: 'clothes',
            value: 'tops_15',
            id: 601,
            price: 800,
            discount: 10,
            color: 'pink',
          },
          {
            size: 'small',
            type: 'animation',
            value: 'dance_1',
            price: 350,
            color: 'purple',
          },
          {
            size: 'small',
            type: 'vehicle',
            value: 'elegy2',
            id: 602,
            price: 650,
            discount: 5,
            color: 'blue',
          },
        ],
      },
    },
  };

  const MOCK_DONATE_CASES = {
    isShown: true,
    cases: {
      default: {
        id: 1,
        main: true,
        title: 'donate.config.cases.default.title',
        price: 200,
        discount: 0,
      },
      premium: {
        id: 2,
        main: true,
        title: 'donate.config.cases.premium.title',
        price: 500,
        discount: 10,
      },
      vehicle: {
        id: 3,
        main: false,
        title: 'donate.config.cases.vehicle.title',
        price: 750,
        discount: 15,
        limit: { current: 120, max: 500 },
      },
      exclusive: {
        id: 4,
        main: false,
        title: 'donate.config.cases.exclusive.title',
        price: 1200,
        discount: 0,
        end: ['2026-12-31', 'YYYY-MM-DD'],
      },
      spring: {
        id: 5,
        main: false,
        title: 'donate.config.cases.spring.title',
        price: 450,
        discount: 20,
      },
    },
    playerCases: { default: 1, premium: 2, vehicle: 0, exclusive: 0, spring: 1 },
  };

  const MOCK_DONATE_CURRENCY = {
    isShown: true,
    items: [
      { item: '1000', type: 'standart', value: 10000, price: 99, discount: 0 },
      { item: '2500', type: 'standart', value: 25000, price: 249, discount: 5 },
      { item: '5000', type: 'premium', value: 55000, price: 449, discount: 10 },
      { item: '10000', type: 'premium', value: 120000, price: 899, discount: 15 },
      { item: '25000', type: 'vip', value: 350000, price: 1999, discount: 20 },
    ],
  };

  function mockDonateVehicleItem(id, data) {
    return {
      id,
      type: 'vehicle',
      value: data.model,
      class: data.class || 'vehicle',
      price: data.price,
      discount: data.discount || 0,
      color: data.color || 'blue',
      maxSpeed: data.maxSpeed || 195,
      acceleration: data.acceleration || 0.28,
      breaking: data.breaking || 0.75,
      traction: data.traction || 0.8,
      trunk: data.trunk || 280,
      fuelCap: data.fuelCap || 65,
      fuelType: data.fuelType || 'premium',
      similar: data.similar || [],
    };
  }

  function mockDonateClothesItem(id, data) {
    return {
      id,
      type: 'clothes',
      value: data.drawable,
      component: data.component,
      drawable: data.drawable,
      gender: data.gender ?? 0,
      isProp: data.isProp ?? 0,
      class: 'clothes',
      price: data.price,
      discount: data.discount || 0,
      color: data.color || 'purple',
      category: data.category || 'tops',
    };
  }

  function mockDonateTattooItem(id, data) {
    return {
      id,
      type: 'tattoo',
      value: data.value,
      collection: data.collection,
      class: 'tattoo',
      price: data.price,
      discount: data.discount || 0,
      color: data.color || 'red',
      category: data.category || 'torso',
    };
  }

  function mockDonateProperty(type) {
    const key = String(type || 'vehicles').toLowerCase();
    if (key === 'clothes') {
      return {
        isShown: true,
        items: {
          tops: [
            mockDonateClothesItem(101, { component: 11, drawable: 15, price: 400, discount: 10, color: 'purple', category: 'tops' }),
            mockDonateClothesItem(102, { component: 11, drawable: 28, price: 550, color: 'blue', category: 'tops' }),
            mockDonateClothesItem(103, { component: 11, drawable: 42, price: 720, discount: 15, color: 'gold', category: 'tops' }),
          ],
          legs: [
            mockDonateClothesItem(201, { component: 4, drawable: 22, price: 250, color: 'gray', category: 'legs' }),
            mockDonateClothesItem(202, { component: 4, drawable: 31, price: 380, discount: 5, color: 'pink', category: 'legs' }),
          ],
          shoes: [
            mockDonateClothesItem(301, { component: 6, drawable: 8, price: 320, color: 'blue', category: 'shoes' }),
            mockDonateClothesItem(302, { component: 6, drawable: 12, price: 410, discount: 8, color: 'red', category: 'shoes' }),
          ],
          glasses: [
            mockDonateClothesItem(401, { component: 1, drawable: 5, isProp: 1, price: 190, color: 'gray', category: 'glasses' }),
          ],
        },
      };
    }
    if (key === 'tattoos') {
      return {
        isShown: true,
        items: {
          torso: [
            mockDonateTattooItem(501, {
              value: 'MP_Buis_M_Neck_000',
              collection: 'mpbusiness_overlays',
              price: 300,
              color: 'red',
              category: 'torso',
            }),
            mockDonateTattooItem(502, {
              value: 'MP_Buis_M_LeftArm_000',
              collection: 'mpbusiness_overlays',
              price: 450,
              discount: 10,
              color: 'purple',
              category: 'torso',
            }),
          ],
          heads: [
            mockDonateTattooItem(601, {
              value: 'MP_MP_Biker_Tat_000_M',
              collection: 'mpbiker_overlays',
              price: 350,
              color: 'gold',
              category: 'heads',
            }),
          ],
          leftHand: [
            mockDonateTattooItem(701, {
              value: 'MP_Airraces_Tattoo_001_M',
              collection: 'mpairraces_overlays',
              price: 280,
              color: 'blue',
              category: 'leftHand',
            }),
          ],
        },
      };
    }
    return {
      isShown: true,
      items: {
        donate: [
          mockDonateVehicleItem(1, { model: 'comet6', price: 2500, discount: 10, color: 'gold', maxSpeed: 225, trunk: 180 }),
          mockDonateVehicleItem(2, { model: 'schafter3', price: 1800, discount: 0, color: 'purple', maxSpeed: 210, trunk: 380 }),
          mockDonateVehicleItem(3, { model: 'elegy2', price: 650, discount: 5, color: 'blue', maxSpeed: 195, trunk: 280 }),
          mockDonateVehicleItem(4, { model: 'sultanrs', price: 1250, discount: 8, color: 'pink', maxSpeed: 200, trunk: 300 }),
          mockDonateVehicleItem(5, { model: 'baller7', price: 2100, discount: 12, color: 'red', maxSpeed: 175, trunk: 520 }),
        ],
        helidonate: [
          mockDonateVehicleItem(6, { model: 'banshee2', price: 4200, discount: 0, color: 'unique', maxSpeed: 230, trunk: 160 }),
          mockDonateVehicleItem(7, { model: 'drafter', price: 3100, discount: 15, color: 'gold', maxSpeed: 215, trunk: 290 }),
          mockDonateVehicleItem(8, { model: 'revolter', price: 2800, discount: 20, color: 'purple', maxSpeed: 190, trunk: 340 }),
        ],
      },
    };
  }

  const DONATE_PROPERTY_CHANNELS = {
    vehicles: 'Vehicles',
    clothes: 'Clothes',
    tattoos: 'Tattoos',
  };

  function buildMockSettingsValues() {
    const key = (code) => [code];
    return {
      language: 'ru',
      chat: true,
      hud: true,
      radar: true,
      ids: true,
      compass: true,
      captureHud: true,
      driftCounter: true,
      showHotkeys: true,
      speedoType: 0,
      ultraWideMode: false,
      speedoUpdate: 0,
      viewTheme: 0,
      hitmarker: true,
      streamerMode: false,
      displayChatMsg: true,
      chatPunish: true,
      walkStyle: 0,
      vehicleEntering: 0,
      facialAnim: true,
      integratedFont: true,
      cruiseType: 0,
      deathAnim: 0,
      hotkeys: 0,
      gameInputType: 0,
      ambientMusic: true,
      ambientMusicVol: 60,
      radarSound: true,
      generalSoundVol: 80,
      clothesSounds: true,
      callNotify: true,
      callNotifyVol: 80,
      walkieSoundVol: 80,
      seatbeltWarn: true,
      radioSoundVol: 70,
      animMusic: true,
      animMusicVol: 70,
      voiceSoundVol: 100,
      gpsVoice: true,
      radioDelay: 0,
      voiceType: 0,
      voiceInputSensitivity: 50,
      volumeCinema: 80,
      noiseSuppression: true,
      hitmarkerSound: true,
      voiceMute: false,
      no_audio: false,
      reportNotifyVol: 80,
      groupMarkerSound: true,
      chatSettings: 0,
      chatTheme: 0,
      chatFont: 0,
      chatFontStyle: 0,
      chatBorderType: 0,
      chatColor: '#FFFFFF',
      chatTimestamp: true,
      chatFontSize: 14,
      chatFontShadow: true,
      chatFontShadowAlpha: 80,
      chatLinesMargin: 4,
      chatLineHeight: 18,
      chatFilters: 0,
      chatWidth: 500,
      chatHeight: 300,
      chatCmdsSettings: 0,
      chatCmdsFont: 0,
      chatCmdsFontStyle: 0,
      chatCmdsFontSize: 14,
      chatCmdsFontColor: '#FFFFFF',
      chatCmdsOrder: [],
      phone: key(77),
      table: key(9),
      pressI: key(73),
      voice: key(78),
      radio: key(79),
      groupCreateMarker: key(90),
      groupChangeIndicator: key(88),
      fingerpointing: key(66),
      chatChangeTab: key(9),
      mainMenu: key(115),
      tasksMenu: key(116),
      reportMenu: key(117),
      openGarageInfo: key(118),
      circleAnimMenu: key(119),
      langWheel: key(120),
      acceptRequest: key(89),
      denyRequest: key(78),
      pickupItem: key(69),
      takeItemFromHands: key(72),
      interaction: key(71),
      pressE: key(69),
      pressFastSlot: key(49),
      acceptCallFromNotify: key(49),
      hideCallFromNotify: key(50),
      seeCallFromNotify: key(51),
      driverEnter: key(70),
      passengerEnter: key(71),
      toggleEngine: key(66),
      carlock: key(76),
      belt: key(74),
      gps: key(79),
      cruise: key(67),
      autopilot: key(80),
      cruiseValue: 80,
      cuff: key(88),
      followPlayer: key(90),
      hookCuffedPlayer: key(72),
      recording: key(82),
      changeVisorState: key(86),
      megaphone: key(77),
      crouch: key(17),
      crawl: key(18),
      oocmode: key(219),
      pressF: key(70),
      clothesAction: key(85),
      cancelMacro: key(27),
      muteMicrophone: key(77),
      useFastKey1: key(49),
      useFastKey2: key(50),
      useFastKey3: key(51),
      useItemInInventory: key(69),
      rotateItemInInventory: key(82),
      dropItemFromInventory: key(68),
      takeItemToInventory: key(81),
      splitItemInInventory: key(83),
      camShoulderOrientation: 0,
      changeCamShoulder: key(86),
      objectsHumanEditorDistanceMode: key(16),
      objectsHumanEditorSpeedUp: key(16),
      objectsHumanEditorSpeedDown: key(17),
      activation: true,
      hints: true,
      crosshairSettings: 0,
      crosshairColor: '#00FF00',
      crosshairCenter: true,
      crosshairCentralDistance: 4,
      crosshairLineLength: 8,
      crosshairLineThickness: 2,
      crosshairIncline: 0,
      crosshairStroke: 0,
      crosshairOpacity: 80,
      telegramIsActivated: false,
      telegramActivity: true,
      telegramRules: true,
      telegramAttack: true,
      territoryAttack: true,
      telegramPersonalHouse: true,
      telegramFamilyHouse: true,
      telegramFamilyOffice: true,
      telegramFamilyStorage: true,
      telegramApartment: true,
      telegramBusiness: true,
      telegramVictory: true,
      telegramSale: true,
      telegramBid: true,
      telegramStock: true,
      rentalTransport: true,
      rentalReturn: true,
      adminDeleteWeazelNews: true,
      adminDeleteMarketplace: true,
      adminBigChipsExchange: true,
      adminLargeMoneyTransfer: true,
      adminFamilyBonus: true,
      adminMassBonus: true,
      adminCaptZoneColorChange: true,
      adminFractionBonus: true,
      adminFractionFunding: true,
      adminCharacterAppearanceChange: true,
      adminCharacterNameChange: true,
      adminAntiCheatBan: true,
      adminSystemShutdown: true,
      adminAdminLeakBan: true,
      adminForbiddenAnimation: true,
      adminSuspiciousDonateActivity: true,
      adminForbiddenSoftware: true,
      adminStungunUsage: true,
      adminAimUsage: true,
    };
  }

  const MOCK_SETTINGS_VALUES = buildMockSettingsValues();

  function emitSettingsSeed() {
    scheduleEmit('C2W:Menu_F4_Settings:SetData', { disabledCategories: {} });
    scheduleEmit('C2W:Menu_F4_Settings:ChangeValue', MOCK_SETTINGS_VALUES);
  }

  function mockForbesPeopleRows() {
    return [
      {
        id: 1,
        name: 'John_Doe',
        static: '1001',
        business: 'Luxury Autos',
        family: 'Test Family',
        capital: 250000000,
        prevId: 2,
        changeCapital: { day: 5, week: 12, month: 28, year: 45 },
      },
      {
        id: 2,
        name: 'Mike_Johnson',
        static: '1002',
        business: 'Diamond Casino',
        family: 'Los Santos Kings',
        capital: 180000000,
        prevId: 3,
        changeCapital: { day: 3, week: 8, month: 19, year: 32 },
      },
      {
        id: 3,
        name: 'Sarah_Williams',
        static: '1003',
        business: 'Vinewood Realty',
        family: 'Night Wolves',
        capital: 120000000,
        prevId: 1,
        changeCapital: { day: 2, week: 6, month: 14, year: 21 },
      },
    ];
  }

  function mockForbesOrganizationRows() {
    return [
      { id: 1, name: 'Test Family', capital: 95000000, members: 42, prevId: 2 },
      { id: 2, name: 'Los Santos Kings', capital: 72000000, members: 38, prevId: 3 },
      { id: 3, name: 'Night Wolves', capital: 54000000, members: 25, prevId: 1 },
    ];
  }

  function mockQuestFeed(selectMonth = 5) {
    return {
      feedItems: [
        {
          id: 1,
          status: 'completed',
          type: 'money',
          amount: 15000,
        },
        {
          id: 2,
          status: 'active',
          type: 'coins',
          amount: 50,
          requirements: [{ completed: true }, { completed: false }],
        },
        {
          id: 3,
          status: 'active',
          type: 'item',
          itemId: 1,
          requirements: [{ completed: false }, { completed: false }],
        },
      ],
      currentMonth: 5,
      selectMonth,
    };
  }

  function mockQuestAchievements() {
    return {
      isShown: true,
      questsList: [
        { id: 'allTypes', title: 'Все типы' },
        { id: 'character', title: 'Персонаж', difficulty: 2 },
        { id: 'vehicle', title: 'Транспорт', difficulty: 3 },
      ],
      goalsList: [
        {
          id: 1,
          byQuest: 'character',
          title: 'Проехать 1000 км',
          type: 'progress',
          completedvalue: 650,
          targetValue: 1000,
          award: { type: 'money', color: 'green', amount: 25000 },
        },
        {
          id: 2,
          byQuest: 'vehicle',
          title: 'Купить первый автомобиль',
          type: 'received',
          completedvalue: 1,
          targetValue: 1,
          award: { type: 'exp', color: 'blue', amount: 500 },
        },
        {
          id: 3,
          byQuest: 'character',
          title: 'Достигнуть 50 уровня',
          type: 'completed',
          completedvalue: 50,
          targetValue: 50,
          award: { type: 'coins', color: 'gold', amount: 100 },
        },
      ],
    };
  }

  function mockAnimations(type) {
    const colors = ['unique', 'gold', 'red', 'purple', 'pink', 'blue', 'gray'];
    const titles = {
      Action: ['wave', 'salute', 'clap', 'point', 'thumbsup', 'facepalm'],
      Dances: ['dance_1', 'dance_2', 'dance_3', 'dance_4', 'dance_5'],
      Positive: ['cheer', 'clap_slow', 'thumbsup2', 'peace', 'bow'],
      Negative: ['facepalm', 'no', 'damn', 'angry', 'shrug'],
      Poses: ['lean', 'sit', 'crossarms', 'think', 'stretch'],
      Etc: ['smoke', 'phone', 'camera', 'notepad', 'binoculars'],
      Favourite: ['wave', 'dance_1', 'salute'],
      Exclusive: ['exclusive_dance', 'exclusive_salute'],
    };
    const normalized = String(type || 'Action');
    const listKey = normalized.charAt(0).toUpperCase() + normalized.slice(1).toLowerCase();
    const source = titles[normalized] || titles[listKey] || titles.Action;
    const items = source.map((title, i) => ({
      title,
      color: colors[i % colors.length],
      animData: ['amb@world_human_cheering@male_a', `${title}_${i}`],
      price: i % 2 === 0 ? 0 : 150 + i * 50,
      discount: i % 3 === 0 ? 10 : 0,
      music: null,
    }));
    return { isShown: true, items };
  }

  function mockDonateAnimations() {
    const colors = ['unique', 'gold', 'red', 'purple', 'pink', 'blue', 'gray'];
    const build = (category, names) => names.map((title, i) => ({
      id: `${category}_${i + 1}`,
      title,
      category,
      color: colors[i % colors.length],
      price: i % 2 === 0 ? 200 + i * 75 : 0,
      discount: i % 4 === 0 ? 15 : 0,
    }));
    return {
      isShown: true,
      items: {
        dance: build('dance', ['dance_1', 'dance_2', 'dance_3', 'dance_4', 'dance_5', 'dance_6']),
        move: build('move', ['wave', 'salute', 'clap', 'point', 'thumbsup']),
        poses: build('poses', ['lean', 'sit', 'crossarms', 'think', 'stretch']),
      },
    };
  }

  function mockQuest(overrides) {
    return {
      id: overrides.id,
      title: overrides.title,
      bot: { id: overrides.botId || 1, name: overrides.botName || 'npc.viewer.bot' },
      questType: overrides.questType || 'daily',
      level: overrides.level ?? overrides.difficulty ?? 3,
      progressPercent: overrides.progressPercent ?? 65,
      endTime: overrides.endTime || '2025-12-31T23:59:59',
      difficulty: overrides.difficulty ?? 3,
      description: overrides.description || 'viewer.quest.description',
      goals: overrides.goals || [
        { title: 'viewer.quest.goal.1', completed: false, progress: 6, max: 10 },
        { title: 'viewer.quest.goal.2', completed: true, progress: 1, max: 1 },
      ],
      awards: overrides.awards || [
        { rewardType: 'money', rewardData: 15000, color: 'green' },
        { rewardType: 'exp', rewardData: 500, color: 'blue' },
      ],
    };
  }

  const MENU_F4_MOCKS = {
    Menu_F4_Character_General: () => MOCK_CHARACTER_GENERAL,
    Menu_F4_Character_Stats: () => MOCK_CHARACTER_STATS,
    Menu_F4_Character_Stats_Table: () => ({
      warns: 1,
      items: [
        { id: 1, login: 'John_Doe', reason: 'RDM', date: '10.06.2025', duration: '120 мин' },
        { id: 2, login: 'Tyler_Brooks', reason: 'VDM', date: '08.06.2025', duration: '60 мин' },
      ],
    }),
    Menu_F4_Character_Vehicles: () => MOCK_CHARACTER_VEHICLES,
    Menu_F4_Character_Property: () => MOCK_CHARACTER_PROPERTY,
    Menu_F4_Character_Skills: () => MOCK_CHARACTER_SKILLS,
    Menu_F4_Character_Professions: () => MOCK_CHARACTER_PROFESSIONS,
    Menu_F4_Donate_Main: () => MOCK_DONATE_MAIN,
    Menu_F4_Donate_Cases: () => MOCK_DONATE_CASES,
    Menu_F4_Donate_Cases_Page: () => ({
      isShown: true,
      items: [
        { type: 'vehicle', value: 'comet6', color: 'gold', chance: 0.5 },
        { type: 'vehicle', value: 'elegy2', color: 'blue', chance: 2.5 },
        { type: 'vehicle', value: 'schafter3', color: 'purple', chance: 3.2 },
        { type: 'money', value: 50000, color: 'gray', chance: 15 },
        { type: 'coins', value: 500, color: 'blue', chance: 25 },
        { type: 'clothes', value: { component: 11, drawable: 15, gender: 0 }, color: 'pink', chance: 12 },
        { type: 'animation', value: 'dance_1', color: 'purple', chance: 8 },
      ],
    }),
    Menu_F4_Donate_Currency: () => MOCK_DONATE_CURRENCY,
    Menu_F4_Donate_Character: () => ({
      isShown: true,
      freeChangeName: false,
      carSlots: 3,
      items: [
        { item: 'nickname', price: 500, discount: 0 },
        { item: 'warn', price: 1000, discount: 0 },
        { item: 'garage', price: 2500, discount: 10 },
        { item: 'slot', price: 1500, discount: 0 },
      ],
    }),
    Menu_F4_Donate_Replenish: () => ({
      isShown: true,
      methods: ['card', 'qiwi', 'crypto'],
      minAmount: 100,
      maxAmount: 50000,
      bonusPercent: 10,
    }),
    Menu_F4_Donate_Animations: () => mockDonateAnimations(),
    Menu_F4_Donate_Vehicles: () => mockDonateProperty('vehicles'),
    Menu_F4_Donate_Clothes: () => mockDonateProperty('clothes'),
    Menu_F4_Donate_Tattoos: () => mockDonateProperty('tattoos'),
    Menu_F4_Donate_Skins: () => ({
      isShown: true,
      items: [
        { id: 1, entityName: 'skin_m_01', price: 1200, discount: 0, color: 'gold' },
        { id: 2, entityName: 'skin_f_02', price: 1500, discount: 10, color: 'purple' },
        { id: 3, entityName: 'skin_m_03', price: 900, discount: 0, color: 'blue' },
      ],
    }),
    Menu_F4_Donate_Starter: () => ({
      isShown: true,
      items: [
        { item: 'bronze', price: 299, discount: 0 },
        { item: 'silver', price: 599, discount: 10 },
        { item: 'gold', price: 999, discount: 15 },
      ],
    }),
    Menu_F4_Donate_PremiumSubscription: () => ({
      isShown: true,
      hasBuy: true,
      hasSubscribed: false,
      hasUnsubscribed: false,
      hasAutoRenewal: false,
      paymentMethod: 'card',
      daysOnline: 12,
      daysUntil: 18,
      subscriptionEnd: '2026-12-31T23:59:59',
      subscriptionDiscount: { endTime: Date.now() + 86400000 * 7, discount: 20 },
      subscriptionConfig: [
        { id: 'premium_30', days: 30, cost: { ru: 15000, eu: 15, br: 45 } },
        { id: 'premium_90', days: 90, cost: { ru: 40000, eu: 40, br: 120 } },
      ],
      items: [
        { level: 'Bronze', type: 'coins', amount: 500, status: 'available', hasBuy: true },
        { level: 'Silver', type: 'vehicle', model: 'elegy2', status: 'received', hasBuy: false },
        { level: 'Gold', type: 'case', case: 'premium', status: 'available', hasBuy: true },
      ],
      friendPrizes: null,
      isFamiliar: true,
    }),
    Menu_F4_Event_Main: () => ({
      isShown: true,
      afkEvent: {
        items: [
          { id: 1, title: 'AFK Reward', progress: 45, max: 100 },
          { id: 2, title: 'Daily Bonus', progress: 100, max: 100 },
        ],
      },
    }),
    Menu_F4_GameStatistics_Forbes: () => ({
      isShown: true,
      items: {
        people: mockForbesPeopleRows(),
        organizations: mockForbesOrganizationRows(),
      },
    }),
    Menu_F4_GameStatistics_Forbes_People: () => mockForbesPeopleRows(),
    Menu_F4_GameStatistics_Forbes_Organizations: () => mockForbesOrganizationRows(),
    Menu_F4_GameStatistics_RatingOfOrganizations: () => ({
      isShown: true,
      items: [
        { rank: 1, name: 'LSPD', score: 9850 },
        { rank: 2, name: 'FIB', score: 8720 },
      ],
    }),
    Menu_F4_Quests_Active: () => ({
      quests: [
        mockQuest({ id: 1, title: 'viewer.quest.daily.drive', progressPercent: 60, botId: 1 }),
        mockQuest({ id: 2, title: 'viewer.quest.weekly.earn', progressPercent: 80, botId: 2, questType: 'weekly' }),
        mockQuest({ id: 3, title: 'viewer.quest.daily.fish', progressPercent: 35, botId: 3 }),
        mockQuest({ id: 4, title: 'viewer.quest.story.meet', progressPercent: 10, botId: 4, questType: 'story' }),
      ],
    }),
    Menu_F4_Quests_Achievements: () => mockQuestAchievements(),
    Menu_F4_Quests_Available: () => ({
      quests: [
        mockQuest({ id: 10, title: 'viewer.quest.available.faction', botId: 1, botName: 'npc.faction.bot', questType: 'daily', difficulty: 1, level: 1 }),
        mockQuest({ id: 11, title: 'viewer.quest.available.house', botId: 2, botName: 'npc.house.bot', questType: 'weekly', difficulty: 2, level: 2 }),
        mockQuest({ id: 12, title: 'viewer.quest.available.business', botId: 3, botName: 'npc.business.bot', questType: 'story', difficulty: 3, level: 3 }),
      ],
    }),
    Menu_F4_Quests_Feed: () => mockQuestFeed(),
    Menu_F4_Halloween_Main: () => ({
      isShown: true,
      crystals: 150,
      tasks: [
        { id: 1, title: 'Collect pumpkins', progress: 8, max: 10 },
      ],
    }),
    Menu_F4_Halloween_QR: () => ({ isShown: true, code: 'VIEWER-MOCK-QR' }),
    Menu_F4_Halloween_BloodMoon: () => ({ isShown: true, active: true, timer: 3600 }),
    Menu_F4_Halloween_Buy: () => ({
      isShown: true,
      items: [{ id: 1, title: 'Pumpkin Case', price: 200 }],
    }),
    Menu_F4_Settings_Secure_Secure: () => ({
      isShown: true,
      email: 'j***@example.com',
      phone: '+7 *** *** 42 42',
      googleEnabled: false,
      telegramEnabled: false,
    }),
    Menu_F4_Settings_Secure_Auth_History: () => ({
      isShown: true,
      items: [
        { id: 1, ip: '192.168.1.1', date: '12.06.2025 21:30', device: 'Windows' },
        { id: 2, ip: '10.0.0.5', date: '11.06.2025 18:15', device: 'Android' },
      ],
    }),
    Menu_F4_Settings_Macros: () => ({
      profiles: [
        { id: 1, name: 'Default', macros: [{ id: 1, name: 'Heal', type: 'key', keys: ['F1'] }] },
      ],
      activeProfileId: 1,
    }),
    Menu_F4_Halloween: () => ({ isShown: true, active: true }),
    Menu_F4_Donate_Detailing: () => ({
      isShown: true,
      items: [
        { id: 1, title: 'Coin purchase', amount: 500, date: '12.06.2025' },
        { id: 2, title: 'Case opening', amount: -250, date: '11.06.2025' },
      ],
    }),
    Menu_F4_Donate_SummerEvent: () => ({
      isShown: true,
      coins: 340,
      tasks: [{ id: 1, title: 'summer.task.1', progress: 5, max: 10 }],
    }),
    Menu_F4_Character_Stats_BanTable: () => ({
      info: { total: 1 },
      rows: [
        { date: '10.06.2025', admin: 'Admin_One', reason: 'RDM', type: 'ban', duration: '120 min', endDate: '10.06.2025' },
      ],
    }),
    Menu_F4_Character_Stats_CrimeTable: () => ({
      info: { total: 1 },
      rows: [
        { date: '09.06.2025', article: 'Art. 12.1', duration: '60 min', fine: 5000 },
      ],
    }),
  };

  const PANEL_MENU_ROUTE_CHANNELS = {
    '/panelMenu/player/main': 'Menu_F4_Character_General',
    '/panelMenu/player/stats': 'Menu_F4_Character_Stats',
    '/panelMenu/player/skills': 'Menu_F4_Character_Skills',
    '/panelMenu/player/property': 'Menu_F4_Character_Property',
    '/panelMenu/player/vehicles': 'Menu_F4_Character_Vehicles',
    '/panelMenu/player/professions': 'Menu_F4_Character_Professions',
    '/panelMenu/donate/main': 'Menu_F4_Donate_Main',
    '/panelMenu/donate/cases': 'Menu_F4_Donate_Cases',
    '/panelMenu/donate/currency': 'Menu_F4_Donate_Currency',
    '/panelMenu/donate/replenish': 'Menu_F4_Donate_Replenish',
    '/panelMenu/donate/character': 'Menu_F4_Donate_Character',
    '/panelMenu/donate/animations': 'Menu_F4_Donate_Animations',
    '/panelMenu/donate/premium-subscription': 'Menu_F4_Donate_PremiumSubscription',
    '/panelMenu/donate/starter': 'Menu_F4_Donate_Starter',
    '/panelMenu/donate/skins': 'Menu_F4_Donate_Skins',
    '/panelMenu/donate/property/vehicles': 'Menu_F4_Donate_Vehicles',
    '/panelMenu/donate/property/clothes': 'Menu_F4_Donate_Clothes',
    '/panelMenu/donate/property/tattoos': 'Menu_F4_Donate_Tattoos',
    '/panelMenu/quests/active': 'Menu_F4_Quests_Active',
    '/panelMenu/quests/achievements': 'Menu_F4_Quests_Achievements',
    '/panelMenu/quests/available': 'Menu_F4_Quests_Available',
    '/panelMenu/quests/feed': 'Menu_F4_Quests_Feed',
    '/panelMenu/halloween/main': 'Menu_F4_Halloween_Main',
    '/panelMenu/gameStatistics/forbes/people': 'Menu_F4_GameStatistics_Forbes_People',
    '/panelMenu/settings/main/interface': 'Menu_F4_Settings',
    '/panelMenu/settings/main/sounds': 'Menu_F4_Settings',
    '/panelMenu/settings/main/chat': 'Menu_F4_Settings',
    '/panelMenu/settings/main/bindings': 'Menu_F4_Settings',
    '/panelMenu/settings/main/crosshair': 'Menu_F4_Settings',
  };

  function resolvePanelMenuRouteChannel(path) {
    if (!path) return null;
    if (PANEL_MENU_ROUTE_CHANNELS[path]) return PANEL_MENU_ROUTE_CHANNELS[path];
    const propertyMatch = path.match(/^\/panelMenu\/donate\/property\/(vehicles|clothes|tattoos)/);
    if (propertyMatch) {
      const channel = DONATE_PROPERTY_CHANNELS[propertyMatch[1]];
      return channel ? `Menu_F4_Donate_${channel}` : null;
    }
    const animationMatch = path.match(/^\/panelMenu\/animations\/([^/]+)/);
    if (animationMatch) {
      const subtype = animationMatch[1].charAt(0).toUpperCase() + animationMatch[1].slice(1);
      return `Menu_F4_Animations_${subtype}`;
    }
    const casePageMatch = path.match(/^\/panelMenu\/donate\/cases\/([^/]+)/);
    if (casePageMatch) return 'Menu_F4_Donate_Cases_Page';
    return null;
  }

  function getViewerStore() {
    return globalThis.app?.$store || global.app?.$store;
  }

  function seedDonateInventory(store) {
    const target = store || getViewerStore();
    globalThis.__cefPanelMenuVuexSeed?.seedDonateInventory?.(target);
  }

  const DONATE_VUEX_TABS = new Set([
    'cases', 'currency', 'premium', 'person', 'animations', 'starter-pack', 'items',
  ]);

  function emitDonateSubMock(sub) {
    const store = getViewerStore();
    const seeds = globalThis.__cefPanelMenuVuexSeed;
    const tab = sub === 'character' ? 'person' : sub === 'starter' ? 'starter-pack' : sub;
    if (seeds && store) {
      seeds.seedDonateRoute(store, tab);
    }

    if (DONATE_VUEX_TABS.has(tab)) {
      if (tab === 'items') {
        seedDonateInventory(store);
        [120, 400, 800, 1500, 3000].forEach((delay) => setTimeout(() => seedDonateInventory(store), delay));
      }
      return;
    }

    const emitters = {
      main: () => scheduleEmit('C2W:Menu_F2_Donate_Main:SetData', MOCK_F2_DONATE_MAIN),
      replenish: () => scheduleEmit('C2W:Menu_F4_Donate_Replenish:SetData', MENU_F4_MOCKS.Menu_F4_Donate_Replenish()),
      vehicles: () => scheduleEmit('C2W:Menu_F4_Donate_Vehicles:SetData', mockDonateProperty('vehicles')),
      clothes: () => scheduleEmit('C2W:Menu_F4_Donate_Clothes:SetData', mockDonateProperty('clothes')),
      tattoos: () => scheduleEmit('C2W:Menu_F4_Donate_Tattoos:SetData', mockDonateProperty('tattoos')),
      character: () => scheduleEmit('C2W:Menu_F4_Donate_Character:SetData', MENU_F4_MOCKS.Menu_F4_Donate_Character()),
      'premium-subscription': () => scheduleEmit(
        'C2W:Menu_F4_Donate_PremiumSubscription:SetData',
        MENU_F4_MOCKS.Menu_F4_Donate_PremiumSubscription(),
      ),
      starter: () => scheduleEmit('C2W:Menu_F4_Donate_Starter:SetData', MENU_F4_MOCKS.Menu_F4_Donate_Starter()),
      skins: () => scheduleEmit('C2W:Menu_F4_Donate_Skins:SetData', MENU_F4_MOCKS.Menu_F4_Donate_Skins()),
      detailing: () => {
        if (seeds && store) seeds.seedDonateDetailing(store);
      },
    };
    const fn = emitters[sub];
    if (fn) fn();
  }

  function emitPlayerSubMock(sub) {
    const map = {
      main: 'Menu_F4_Character_General',
      stats: 'Menu_F4_Character_Stats',
      skills: 'Menu_F4_Character_Skills',
      property: 'Menu_F4_Character_Property',
      vehicles: 'Menu_F4_Character_Vehicles',
      professions: 'Menu_F4_Character_Professions',
    };
    const channel = map[sub];
    if (!channel || !MENU_F4_MOCKS[channel]) return;
    scheduleEmit(`C2W:${channel}:SetData`, MENU_F4_MOCKS[channel]());
  }

  function seedDonateWallet(store) {
    if (!store?.state?.panelMenu?.donate) return;
    if (store._mutations['panelMenu/donate/updateCoins']) {
      store.commit('panelMenu/donate/updateCoins', 12500);
    } else {
      store.state.panelMenu.donate.donate = 12500;
    }
    if (store._mutations['panelMenu/donate/updateSpringCoins']) {
      store.commit('panelMenu/donate/updateSpringCoins', JSON.stringify({ springCoins: 1200 }));
    } else {
      store.state.panelMenu.donate.springCoins = 1200;
      store.state.panelMenu.donate.showSpringCoins = true;
    }
  }

  function seedPanelMenuVuex(store, routePath) {
    const seeds = globalThis.__cefPanelMenuVuexSeed;
    if (!seeds || !store) return;
    if (routePath) seeds.seedPanelMenuRoute(store, routePath);
    else seeds.seedPanelMenuVuex(store);
  }

  function emitPanelMenuCategoryMocks(store) {
    if (!store?.state?.panelMenu?.show) return;
    const category = store.state.panelMenu.initialCategory;
    const sub = store.state.panelMenu.initialSubCategory;

    if (category === 'player') {
      emitPlayerSubMock(sub || 'main');
    }

    if (category === 'donate') {
      seedPanelMenuVuex(store, '/panelMenu/donate');
      emitDonateSubMock(sub || 'main');
    }

    if (category === 'battlePass') {
      seedPanelMenuVuex(store, '/panelMenu/battlePass');
    }

    if (category === 'animations' && sub) {
      seedPanelMenuVuex(store, `/panelMenu/animations/${sub}`);
      const subtype = sub.charAt(0).toUpperCase() + sub.slice(1);
      scheduleEmit(`C2W:Menu_F4_Animations_${subtype}:SetData`, mockAnimations(subtype));
    }

    if (category === 'gameStatistics' && sub === 'forbes') {
      seedPanelMenuVuex(store, '/panelMenu/gameStatistics/forbes/people');
      scheduleEmit('C2W:Menu_F4_GameStatistics_Forbes:SetData', MENU_F4_MOCKS.Menu_F4_GameStatistics_Forbes());
      scheduleEmit('C2W:Menu_F4_GameStatistics_Forbes_People:SetData', mockForbesPeopleRows());
    }

    if (category === 'quests' && sub) {
      const questChannel = {
        active: 'Menu_F4_Quests_Active',
        achievements: 'Menu_F4_Quests_Achievements',
        available: 'Menu_F4_Quests_Available',
        feed: 'Menu_F4_Quests_Feed',
      }[sub];
      const builder = questChannel && MENU_F4_MOCKS[questChannel];
      if (builder) scheduleEmit(`C2W:${questChannel}:SetData`, builder());
    }

    if (category === 'settings') {
      emitSettingsSeed();
    }
  }

  function reemitPanelMenuRoute(path) {
    const store = global.app?.$store;
    seedPanelMenuVuex(store, path);

    if (path === '/panelMenu/donate/main') {
      scheduleEmit('C2W:Menu_F2_Donate_Main:SetData', MOCK_F2_DONATE_MAIN);
      return true;
    }

    if (path === '/panelMenu/donate/detailing') {
      globalThis.__cefPanelMenuVuexSeed?.seedDonateDetailing?.(store);
      return true;
    }

    if (path.includes('/panelMenu/donate/skins')) {
      globalThis.__cefPanelMenuVuexSeed?.seedSkinsData?.(store);
      return true;
    }

    if (path === '/panelMenu') {
      emitPanelMenuCategoryMocks(store);
    }

    if (path.includes('/settings')) {
      emitSettingsSeed();
      return true;
    }

    if (path.includes('/animations/')) {
      const animationMatch = path.match(/\/animations\/([^/]+)/);
      if (animationMatch) {
        const subtype = animationMatch[1].charAt(0).toUpperCase() + animationMatch[1].slice(1);
        scheduleEmit(`C2W:Menu_F4_Animations_${subtype}:SetData`, mockAnimations(subtype));
      }
      return true;
    }

    if (path.includes('/battlePass')) {
      seedPanelMenuVuex(store, '/panelMenu/battlePass');
      return true;
    }

    const channel = resolvePanelMenuRouteChannel(path);
    if (!channel) return false;

    if (channel === 'Menu_F4_Settings') {
      emitSettingsSeed();
      return true;
    }

    if (channel.startsWith('Menu_F4_Animations_')) {
      const subtype = channel.replace('Menu_F4_Animations_', '');
      scheduleEmit(`C2W:${channel}:SetData`, mockAnimations(subtype));
      return true;
    }

    if (channel === 'Menu_F4_Donate_Cases_Page') {
      scheduleEmit('C2W:Menu_F4_Donate_Cases_Page:SetData', MENU_F4_MOCKS.Menu_F4_Donate_Cases_Page());
      return true;
    }

    const builder = MENU_F4_MOCKS[channel];
    if (!builder) return false;
    scheduleEmit(`C2W:${channel}:SetData`, builder());
    return true;
  }

  function handleAnimationsReady(event, args) {
    const subtypeMatch = event.match(/^W2C:Menu_F4_Animations_(.+):Ready$/);
    if (subtypeMatch) {
      scheduleEmit(`C2W:Menu_F4_Animations_${subtypeMatch[1]}:SetData`, mockAnimations(subtypeMatch[1]));
      return true;
    }
    if (event === 'W2C:Menu_F4_Animations:Ready') {
      const sub = args[0] || 'Action';
      scheduleEmit(`C2W:Menu_F4_Animations_${sub}:SetData`, mockAnimations(sub));
      return true;
    }
    return false;
  }

  function handleCarShowroom(event, args) {
    if (event === 'W2C:CarShowroom:Ready') {
      scheduleEmit('C2W:CarShowroom:SetStoreData', getCarShowroomStore());
      return true;
    }
    if (event === 'W2C:CarShowroom:SelectCar') {
      const payload = typeof args[0] === 'object' ? args[0] : { model: args[0] };
      const vehicle = findVehicle(payload.model);
      scheduleEmit('C2W:CarShowroom:VehicleSetData', vehicle);
      scheduleEmit('C2W:CarShowroom:PreviewSetData', previewPayload());
      if (!payload.isArrow) {
        setTimeout(() => {
          global.app?.$router?.push('/ts/car-showroom/selection/main').catch(() => {});
        }, 50);
      }
      return true;
    }
    if (event === 'W2C:CarShowroom:SidebarMainReady') {
      scheduleEmit('C2W:CarShowroom:VehicleSetData', findVehicle(args[0]?.model));
      return true;
    }
    if (event === 'W2C:CarShowroom:PreviewReady') {
      scheduleEmit('C2W:CarShowroom:PreviewSetData', previewPayload());
      return true;
    }
    if (event === 'W2C:CarShowroom:KitsReady') {
      scheduleEmit('C2W:VehicleShowroom:KitsSetData', { kits: [], selectedId: 0 });
      return true;
    }
    return false;
  }

  function handleMenuF4(event, args) {
    if (handleAnimationsReady(event, args)) return true;

    if (event === 'W2C:Menu_F4_Settings:Ready' || event === 'W2C:Menu_F4_Settings:ReadyPage') {
      emitSettingsSeed();
      return true;
    }

    if (event === 'W2C:Menu_F4_Quests_Feed:GetData') {
      const month = typeof args[0] === 'number' ? args[0] : args[0]?.month ?? 5;
      scheduleEmit('C2W:Menu_F4_Quests_Feed:SetData', mockQuestFeed(month));
      return true;
    }

    if (event === 'W2C:Menu_F4_Donate_Cases_Page:getCaseContent') {
      const caseType = args[0] || 'premium';
      scheduleEmit('C2W:Menu_F4_Donate_Cases_Page:SetData', {
        isShown: true,
        caseType,
        items: MENU_F4_MOCKS.Menu_F4_Donate_Cases_Page().items,
      });
      return true;
    }

    const donateProp = event.match(/^W2C:Menu_F4_Donate_(Vehicles|Clothes|Tattoos):Ready$/);
    if (donateProp) {
      const typeKey = donateProp[1].toLowerCase();
      scheduleEmit(`C2W:Menu_F4_Donate_${donateProp[1]}:SetData`, mockDonateProperty(typeKey));
      return true;
    }

    const readyMatch = event.match(/^W2C:(Menu_F4_[^:]+):Ready$/);
    if (readyMatch) {
      const channel = readyMatch[1];
      const builder = MENU_F4_MOCKS[channel];
      scheduleEmit(`C2W:${channel}:SetData`, builder ? builder(...args) : { isShown: true });
      return true;
    }

    if (event === 'W2C:Menu_F4_Character_Stats_BanTable:RequestItems') {
      scheduleEmit('C2W:Menu_F4_Character_Stats_BanTable:AddTableItems', []);
      return true;
    }

    if (event === 'W2C:Menu_F4_Character_Stats_CrimeTable:RequestItems') {
      scheduleEmit('C2W:Menu_F4_Character_Stats_CrimeTable:AddTableItems', []);
      return true;
    }

    if (event === 'W2C:Menu_F4_Character_Stats_Table:requestItems') {
      scheduleEmit('C2W:Menu_F4_Character_Stats_Table:addTableItems', {
        items: [
          { id: 1, login: 'John_Doe', reason: 'RDM', date: '10.06.2025', duration: '120 мин' },
          { id: 2, login: 'Tyler_Brooks', reason: 'VDM', date: '08.06.2025', duration: '60 мин' },
        ],
      });
      return true;
    }

    if (event === 'W2C:Menu_F2_Donate_Main:Ready') {
      scheduleEmit('C2W:Menu_F2_Donate_Main:SetData', MOCK_F2_DONATE_MAIN);
      return true;
    }

    if (handleDonateClientEvents(event, args)) {
      return true;
    }

    if (event === 'panelMenu.donate.init') {
      const store = global.app?.$store;
      seedDonateWallet(store);
      globalThis.__cefPanelMenuVuexSeed?.seedDonateAll?.(store);
      return true;
    }

    if (event === 'panelMenu.settings.init') {
      emitSettingsSeed();
      return true;
    }

    return false;
  }

  function handleShopFinance(event, args) {
    if (event === 'W2C:ATM:Ready') {
      scheduleEmit('C2W:ATM:SetData', MOCK_ATM);
      return true;
    }
    if (event === 'W2C:ATM_Main:Ready') {
      scheduleEmit('C2W:ATM_Main:SetData', MOCK_ATM_MAIN);
      return true;
    }
    if (event === 'W2C:ATM_Manage:Ready') {
      scheduleEmit('C2W:ATM_Manage:SetData', MOCK_ATM_MANAGE);
      return true;
    }
    if (event === 'W2C:ATM_Statistics:Ready') {
      scheduleEmit('C2W:ATM_Statistics:SetData', MOCK_ATM_STATISTICS);
      return true;
    }
    if (event === 'W2C:ATM_Transaction:Ready') {
      scheduleEmit('C2W:ATM_Transaction:SetData', MOCK_ATM_TRANSACTION);
      return true;
    }
    if (event === 'W2C:GasStation:Ready') {
      scheduleEmitArgs('C2W:GasStation:SetData', [MOCK_GAS_STATION, true]);
      return true;
    }
    if (event === 'W2C:Clothes:Ready') {
      scheduleEmit('C2W:Clothes:SetData', MOCK_CLOTHES);
      return true;
    }
    if (event === 'W2C:Store:Ready') {
      scheduleEmit('C2W:Store:SetData', MOCK_STORE24);
      return true;
    }
    return false;
  }

  const MOCK_ATM = { type: 'fleeca' };

  const MOCK_ATM_MAIN = {
    isOwner: true,
    card: { type: 'standart', balance: 45000000 },
    main: {
      number: 4242,
      owner: 'John Doe',
      commissions: { replenishment: 1, withdrawal: 2 },
      price: 2500000,
      cash: 125000,
    },
  };

  const MOCK_ATM_MANAGE = {
    atmId: 4242,
    owner: 'John Doe',
    balance: 125000,
    taxDeposit: 2,
    taxWithdraw: 3,
    taxPhone: 1,
    paidUntil: '2026-12-31',
    checks: 500,
  };

  const MOCK_ATM_STATISTICS = {
    period: 'day',
    income: 85000,
    withdraws: 42000,
    replenishment: 120000,
    transfers: 35000,
    operations: 156,
    netProfit: 43000,
  };

  const MOCK_ATM_TRANSACTION = {
    balance: 45000000,
    commission: 1,
    minAmount: 100,
    maxAmount: 500000,
  };

  const MOCK_GAS_STATION = {
    station: { company: 'limited-ltd', number: 42, street: 'Vinewood Blvd' },
    car: {
      model: 'schafter3',
      maxFuel: 65,
      currentFuel: 28,
      fuelSystem: 92,
      recommendedFuel: 'premium',
    },
    fuelTypes: [
      { name: 'regular', price: 45, active: true },
      { name: 'premium', price: 62, active: true },
      { name: 'diesel', price: 38, active: true },
      { name: 'electro', price: 15, active: true },
    ],
    products: [
      { id: 18, price: 85, stock: true, type: 'item' },
      { id: 30, price: 120, stock: true, type: 'item' },
      { id: 59, price: 450, stock: true, type: 'item' },
      { id: 76, price: 280, stock: false, type: 'item' },
    ],
  };

  const MOCK_CLOTHES = {
    shopType: 'suburban',
    shopId: 1,
    price: 125000,
    tax: 0,
    items: [
      {
        gender: 0,
        component: 11,
        drawable: 15,
        isProp: 0,
        price: 4500,
        textures: [{ id: 0 }, { id: 1 }],
        category: 'tops',
      },
      {
        gender: 0,
        component: 4,
        drawable: 22,
        isProp: 0,
        price: 2800,
        textures: [{ id: 0 }],
        category: 'legs',
      },
      {
        gender: 0,
        component: 6,
        drawable: 8,
        isProp: 0,
        price: 3200,
        textures: [{ id: 0 }, { id: 2 }],
        category: 'shoes',
      },
      {
        gender: 0,
        component: 1,
        drawable: 5,
        isProp: 1,
        price: 1900,
        textures: [{ id: 0 }],
        category: 'glasses',
      },
    ],
    favorites: [],
    cart: [],
    clothesWearings: [],
    filters: {},
    sorters: {},
    available: true,
  };

  const MOCK_STORE24 = {
    type: 'magnat',
    items: [
      { id: 18, type: 'products', price: 65, weight: 100, limit: 10 },
      { id: 30, type: 'products', price: 120, weight: 250 },
      { id: 59, type: 'electronics', price: 450, weight: 500 },
      { id: 76, type: 'tools', price: 280, weight: 800 },
      { id: 29, type: 'various', price: 95, weight: 150 },
      { id: 8, type: 'products', price: 850, weight: 70000 },
    ],
  };

  function scheduleEmitArgs(event, args, delays = EMIT_DELAYS) {
    const list = Array.isArray(delays) ? delays : [delays, delays + 350];
    for (const delay of list) {
      setTimeout(() => {
        const env = getEnv();
        if (env?._call) env._call(event, ...args);
        if (global.alt?.emit) global.alt.emit(event, ...args);
      }, delay);
    }
  }

  function seedAtm() {
    scheduleEmit('C2W:ATM:SetData', MOCK_ATM);
    scheduleEmit('C2W:ATM_Main:SetData', MOCK_ATM_MAIN);
  }

  function seedClothes() {
    scheduleEmit('C2W:Clothes:SetData', MOCK_CLOTHES);
  }

  function seedGasStation() {
    scheduleEmitArgs('C2W:GasStation:SetData', [MOCK_GAS_STATION, true]);
  }

  function seedStore24() {
    scheduleEmit('C2W:Store:SetData', MOCK_STORE24);
  }

  function reemitShopRoute(path) {
    if (path.startsWith('/atm2')) {
      seedAtm();
      return true;
    }
    if (path.includes('/appearance-shop/clothes')) {
      seedClothes();
      return true;
    }
    if (path === '/gas-station') {
      seedGasStation();
      return true;
    }
    if (path === '/store2') {
      seedStore24();
      return true;
    }
    return false;
  }

  function handleDonateClientEvents(event, args) {
    const store = getViewerStore();
    const seeds = globalThis.__cefPanelMenuVuexSeed;
    if (!store || !seeds) return false;

    if (event === 'donate.getItems') {
      const offset = Number(args[0]) || 0;
      if (offset === 0) {
        seeds.seedDonateInventory(store);
      } else if (store._mutations['panelMenu/donate/addInventoryItems']) {
        store.commit('panelMenu/donate/addInventoryItems', JSON.stringify([]));
      }
      return true;
    }

    if (event === 'donate.getDetails') {
      const table = args[0] || 'payments';
      const page = Number(args[1]) || 1;
      const payload = seeds.mockDonateDetailsPage(table, page);
      if (store._mutations['panelMenu/donate/showDetails']) {
        store.commit('panelMenu/donate/showDetails', JSON.stringify(payload));
      }
      return true;
    }

    if (event === 'roulette.getCasesCount') {
      seeds.seedCasesConfig(store);
      seeds.seedLiveDrop(store);
      return true;
    }

    return false;
  }

  function handleChatClient(event, args) {
    const store = getViewerStore();

    if (event === 'chat.open') {
      globalThis.__cefHudControls?.toggleChatInput?.(store, true);
      return true;
    }

    if (event === 'chat.close' || event === 'changeChatState') {
      if (event === 'chat.close' || args[0] === 'false') {
        globalThis.__cefHudControls?.toggleChatInput?.(store, false);
      }
      return true;
    }

    if (event === 'W2C:Main:GetSettingsValue') {
      emitChatSettings(args[0]);
      return true;
    }

    return false;
  }

  function emitChatSettings(request) {
    const values = buildMockSettingsValues();
    const keys = request?.settingsKeys;
    if (Array.isArray(keys) && keys.length) {
      const payload = {};
      for (const key of keys) {
        if (values[key] !== undefined) payload[key] = values[key];
      }
      if (Object.keys(payload).length) {
        scheduleEmitArgs('C2W:Main:SetSettingsValue', [payload]);
        return;
      }
    }
    scheduleEmit('C2W:Main:SetSettingsValue', values);
  }

  function handleViewerCallClient(event, ...rawArgs) {
    const args = parseArgs(rawArgs);
    if (event === 'dailyGoals.openModal') {
      console.info('[cef-viewer] dailyGoals.openModal — в игре открывает окно ежедневных заданий');
      return true;
    }
    if (handleChatClient(event, args)) return true;
    if (globalThis.__cefOverlayMocks?.handleReadyEvent?.(event, (ev, payload) => scheduleEmit(ev, payload))) {
      return true;
    }

    if (handleCarShowroom(event, args)) return true;
    if (handleShopFinance(event, args)) return true;
    if (handleDonateClientEvents(event, args)) return true;
    if (handleMenuF4(event, args)) return true;
    return false;
  }

  function seedCarShowroom(extra = {}) {
    const store = { ...getCarShowroomStore(), ...extra };
    scheduleEmit('C2W:CarShowroom:SetStoreData', store);
    return store;
  }

  function seedAutoshopList() {
    seedCarShowroom();
  }

  function seedAutoshopPurchase() {
    seedCarShowroom();
    scheduleEmit('C2W:CarShowroom:VehicleSetData', MOCK_VEHICLES[0], [200, 500, 1000]);
    scheduleEmit('C2W:CarShowroom:PreviewSetData', previewPayload(), [300, 700, 1200]);
  }

  function reemitCarShowroomRoute(path) {
    if (!path.includes('/car-showroom')) return false;
    if (path.includes('/selection')) {
      seedAutoshopPurchase();
      return true;
    }
    seedAutoshopList();
    return true;
  }

  function seedPanelMenu(store) {
    if (!store?.state?.panelMenu) return;
    const pm = store.state.panelMenu;
    pm.seasonPassActive = true;
    pm.isF4 = false;
    pm.activeQuestsCount = 3;
    pm.event = { isActive: true, type: 'summer', categories: ['main'] };
    if (pm.battlePass) pm.battlePass.introduced = true;
    seedDonateWallet(store);
    seedPanelMenuVuex(store);
    emitSettingsSeed();
    const main = store.state.main;
    if (main) {
      main.admin = main.admin || 4;
      main.playerLevel = main.playerLevel || 42;
      main.userLogin = main.userLogin || 'John_Doe';
    }
    if (globalThis.__cefPresetSeeds) {
      globalThis.__cefPresetSeeds.crash?.(store);
      globalThis.__cefPresetSeeds.wheel?.(store);
      globalThis.__cefPresetSeeds.jackpot?.(store);
    }
    if (store._mutations['panelMenu/player/setData']) {
      const pages = {
        main: MOCK_CHARACTER_GENERAL,
        stats: MOCK_CHARACTER_STATS,
        skills: MOCK_CHARACTER_SKILLS,
        vehicles: MOCK_CHARACTER_VEHICLES,
        property: MOCK_CHARACTER_PROPERTY,
      };
      for (const [page, data] of Object.entries(pages)) {
        store.commit('panelMenu/player/setData', JSON.stringify({ page, data }));
      }
    }

    emitPanelMenuCategoryMocks(store);
    emitSettingsSeed();
  }

  global.__cefViewerMock = {
    handleViewerCallClient,
    emitChatSettings,
    getCarShowroomStore,
    findVehicle,
    MOCK_VEHICLES,
    seedCarShowroom,
    seedAutoshopList,
    seedAutoshopPurchase,
    seedPanelMenu,
    seedPanelMenuVuex,
    seedDonateWallet,
    seedDonateInventory,
    emitSettingsSeed,
    reemitPanelMenuRoute,
    reemitCarShowroomRoute,
    reemitShopRoute,
    seedAtm,
    seedClothes,
    seedGasStation,
    seedStore24,
    scheduleEmit,
    scheduleEmitArgs,
  };
})(globalThis);
