// Preset seed helpers used by dev-bootstrap (plain JS, no imports in browser).
(function (global) {
  global.mp = global.mp || {};
  global.mp.isFake = true;

  const FRACTION_LOGO = '/img/ipad/apps/organizations/family.svg';

  const BASE = ['members', 'access'];

  const POLICE_CATS = [
    ...BASE,
    'database', 'calls', 'fines', 'blacklist',
    'balance', 'bonuses', 'store', 'vehicles', 'cameras', 'deliveries', 'control',
  ];

  const MEDIC_CATS = [
    ...BASE,
    'database', 'calls',
    'balance', 'bonuses', 'store', 'vehicles', 'control',
  ];

  const FIB_CATS = [
    ...BASE,
    'database', 'vehicles', 'cameras', 'laws', 'blacklist',
    'balance', 'bonuses', 'deliveries', 'control',
  ];

  const GOV_CATS = [
    ...BASE,
    'database', 'laws', 'news', 'taxation',
    'balance', 'financing', 'deliveries', 'dispatcher', 'control',
  ];

  const ARMY_CATS = [
    ...BASE,
    'database', 'deliveries',
    'balance', 'bonuses', 'store', 'vehicles', 'control',
  ];

  const MEDIA_CATS = [
    ...BASE,
    'database', 'news', 'advertisement',
    'balance', 'bonuses', 'control',
  ];

  const GANG_CATS = [
    ...BASE,
    'captureMap', 'perkTree', 'store', 'balance', 'bonuses',
    'blacklist', 'contracts', 'deliveries', 'control',
  ];

  // Семья — только семейные разделы, порядок как в игре.
  const FAMILY_CATEGORIES = [
    ...BASE,
    'balance', 'perkTree', 'blacklist', 'store',
    'contracts', 'familyInfo', 'captureMap', 'control',
  ];

  const IPAD_FRACTIONS = {
    lspd: { key: 'lspd', label: 'LSPD', member: 1, title: 'LSPD', mainColor: '#1A6FC4', theme: 'white', backgroundColor: '#f5f5f5', categories: POLICE_CATS },
    ems: { key: 'ems', label: 'EMS', member: 2, title: 'EMS', mainColor: '#C0392B', theme: 'white', backgroundColor: '#f8f8f8', categories: MEDIC_CATS },
    shpd: { key: 'shpd', label: 'SHPD', member: 3, title: 'SHPD', mainColor: '#8B6914', theme: 'white', backgroundColor: '#f5f5f5', categories: POLICE_CATS },
    sang: { key: 'sang', label: 'SANG', member: 4, title: 'SANG', mainColor: '#4A6741', theme: 'white', backgroundColor: '#eef2ea', categories: ARMY_CATS },
    gov: { key: 'gov', label: 'GOV', member: 5, title: 'GOV', mainColor: '#2C3E50', theme: 'white', backgroundColor: '#f0f0f0', categories: GOV_CATS },
    weazel: { key: 'weazel', label: 'Weazel News', member: 6, title: 'Weazel News', mainColor: '#E67E22', theme: 'white', backgroundColor: '#fafafa', categories: MEDIA_CATS },
    fib: { key: 'fib', label: 'FIB', member: 7, title: 'FIB', mainColor: '#2E4053', theme: 'black', backgroundColor: '#1a1a1a', categories: FIB_CATS },
    ballas: { key: 'ballas', label: 'Ballas', member: 8, title: 'Ballas', mainColor: '#7B2D8E', theme: 'black', backgroundColor: '#120818', categories: GANG_CATS },
    vagos: { key: 'vagos', label: 'Vagos', member: 9, title: 'Vagos', mainColor: '#F1C40F', theme: 'black', backgroundColor: '#1a1500', categories: GANG_CATS },
    families: { key: 'families', label: 'Families', member: 10, title: 'Families', mainColor: '#27AE60', theme: 'black', backgroundColor: '#081208', categories: GANG_CATS },
    bloods: { key: 'bloods', label: 'Bloods', member: 11, title: 'Bloods', mainColor: '#C0392B', theme: 'black', backgroundColor: '#180808', categories: GANG_CATS },
    marabunta: { key: 'marabunta', label: 'Marabunta', member: 12, title: 'Marabunta', mainColor: '#3498DB', theme: 'black', backgroundColor: '#081018', categories: GANG_CATS },
  };

  function getViewerFraction() {
    return global.__cefViewerFraction || 'lspd';
  }

  function getFraction(key) {
    return IPAD_FRACTIONS[key] || IPAD_FRACTIONS.lspd;
  }

  const MOCK_DEPARTMENTS = [
    { id: 1, name: 'Патруль' },
    { id: 2, name: 'Детективы' },
    { id: 3, name: 'SWAT' },
  ];

  const ONLINE_TIME = (hours, minutes) => ({ title: 'periodOnline', args: { hours, minutes } });

  function mockMember(i, data) {
    return {
      id: 1000 + i,
      login: data.login,
      rank: data.rank,
      rankName: data.rankName,
      department: data.department || 'Патруль',
      dayOnline: ONLINE_TIME(data.dayH ?? 2, data.dayM ?? 15),
      monthOnline: ONLINE_TIME(data.monthH ?? 48, data.monthM ?? 20),
      status: data.status || 'online',
      lastVisit: data.lastVisit || '11.06.2025 21:40',
      organization: data.organization,
      accountId: 1000 + i,
      famwarns: data.famwarns ?? 0,
      fwarns: data.fwarns ?? 0,
    };
  }

  const MOCK_MEMBERS_LIST = [
    mockMember(1, { login: 'John_Doe', rank: 100, rankName: 'Chief', department: 'Руководство', status: 'online' }),
    mockMember(2, { login: 'Mike_Johnson', rank: 9, rankName: 'Captain', department: 'Патруль', status: 'online' }),
    mockMember(3, { login: 'Sarah_Williams', rank: 7, rankName: 'Sergeant', department: 'Детективы', status: 'online' }),
    mockMember(4, { login: 'Alex_Miller', rank: 6, rankName: 'Senior Officer', department: 'Патруль', status: 'afk' }),
    mockMember(5, { login: 'Emily_Davis', rank: 5, rankName: 'Officer', department: 'Патруль', status: 'online' }),
    mockMember(6, { login: 'Chris_Wilson', rank: 5, rankName: 'Officer', department: 'SWAT', status: 'offline', lastVisit: '10.06.2025 18:22' }),
    mockMember(7, { login: 'Jessica_Moore', rank: 4, rankName: 'Officer II', department: 'Детективы', status: 'online' }),
    mockMember(8, { login: 'Daniel_Taylor', rank: 3, rankName: 'Cadet', department: 'Патруль', status: 'online' }),
    mockMember(9, { login: 'Olivia_Anderson', rank: 3, rankName: 'Cadet', department: 'Патруль', status: 'offline', lastVisit: '09.06.2025 14:05' }),
    mockMember(10, { login: 'James_Thomas', rank: 2, rankName: 'Trainee', department: 'Патруль', status: 'online' }),
    mockMember(11, { login: 'Sophia_Jackson', rank: 2, rankName: 'Trainee', department: 'SWAT', status: 'banned', lastVisit: '05.06.2025 09:11' }),
    mockMember(12, { login: 'William_White', rank: 1, rankName: 'Recruit', department: 'Патруль', status: 'online' }),
  ];

  const MOCK_MEMBERS = {
    page: 1,
    list: MOCK_MEMBERS_LIST,
    leaderDate: '01.01.2025',
    leaderDays: 42,
  };

  const MOCK_BALANCE_LOGS = [
    { id: 1, login: 'John_Doe', uid: 1001, rank: 100, comment: 'Пополнение казны', args: { reason: 'Ежемесячный взнос' }, amount: 25000000, date: '12.06.2025 09:15' },
    { id: 2, login: 'Mike_Johnson', uid: 1002, rank: 9, comment: 'Снятие средств', args: { reason: 'Закупка снаряжения' }, amount: -5000000, date: '11.06.2025 16:42' },
    { id: 3, login: 'Sarah_Williams', uid: 1003, rank: 7, comment: 'Выплата премии', args: { reason: 'За операцию' }, amount: 12000000, date: '11.06.2025 12:30' },
    { id: 4, login: 'Emily_Davis', uid: 1005, rank: 5, comment: 'Пополнение казны', args: { reason: 'Пожертвование' }, amount: 8000000, date: '10.06.2025 20:18' },
    { id: 5, login: 'Chris_Wilson', uid: 1006, rank: 5, comment: 'Снятие средств', args: { reason: 'Ремонт транспорта' }, amount: -1500000, date: '10.06.2025 11:05' },
    { id: 6, login: 'Alex_Miller', uid: 1004, rank: 6, comment: 'Выплата зарплаты', args: { reason: 'Май 2025' }, amount: 9500000, date: '09.06.2025 18:55' },
    { id: 7, login: 'Jessica_Moore', uid: 1007, rank: 4, comment: 'Пополнение казны', args: { reason: 'Возврат средств' }, amount: 6000000, date: '09.06.2025 08:40' },
    { id: 8, login: 'Daniel_Taylor', uid: 1008, rank: 3, comment: 'Выплата зарплаты', args: { reason: 'Май 2025' }, amount: 3500000, date: '08.06.2025 22:12' },
  ];

  const MOCK_DATABASE_PLAYERS = [
    { id: 2001, login: 'Marcus_Reed', organization: 'LSPD', phoneNumber: '555-0142', wantedLevel: 3, arrests: 2, online: true },
    { id: 2002, login: 'Tyler_Brooks', organization: null, phoneNumber: '555-0198', wantedLevel: 5, arrests: 7, online: false, lastVisit: '11.06.2025 23:10' },
    { id: 2003, login: 'Nina_Petrov', organization: 'EMS', phoneNumber: '555-0221', wantedLevel: 0, arrests: 0, online: true },
    { id: 2004, login: 'Carlos_Mendez', organization: null, phoneNumber: null, wantedLevel: 2, arrests: 1, online: false, lastVisit: '10.06.2025 15:33' },
    { id: 2005, login: 'Anna_Kuznetsova', organization: 'Weazel News', phoneNumber: '555-0305', wantedLevel: 1, arrests: 0, online: true },
    { id: 2006, login: 'Ryan_Cooper', organization: null, phoneNumber: '555-0417', wantedLevel: 4, arrests: 5, online: false, lastVisit: '08.06.2025 07:50' },
    { id: 2007, login: 'Elena_Volkova', organization: 'GOV', phoneNumber: '555-0502', wantedLevel: 0, arrests: 0, online: true },
    { id: 2008, login: 'Brandon_Lee', organization: null, phoneNumber: '555-0611', wantedLevel: 5, arrests: 9, online: false, lastVisit: '07.06.2025 19:25' },
  ];

  const MOCK_BLACKLIST = [
    { id: 1, enteredUid: 3301, madeLogin: 'John_Doe', madeUid: 1001, reason: 'Нарушение устава', date: '05.06.2025' },
    { id: 2, enteredUid: 3302, madeLogin: 'Mike_Johnson', madeUid: 1002, reason: 'Предательство фракции', date: '28.05.2025' },
    { id: 3, enteredUid: 3303, madeLogin: 'Sarah_Williams', madeUid: 1003, reason: 'Слив информации', date: '20.05.2025' },
    { id: 4, enteredUid: 3304, madeLogin: 'Emily_Davis', madeUid: 1005, reason: 'Неявка на сбор', date: '15.05.2025' },
  ];

  const MOCK_RANKS = [
    { id: 1, name: 'Recruit', salary: 5000 },
    { id: 2, name: 'Trainee', salary: 7500 },
    { id: 3, name: 'Cadet', salary: 10000 },
    { id: 4, name: 'Officer II', salary: 12500 },
    { id: 5, name: 'Officer', salary: 15000 },
    { id: 6, name: 'Senior Officer', salary: 18000 },
    { id: 7, name: 'Sergeant', salary: 22000 },
    { id: 9, name: 'Captain', salary: 35000 },
    { id: 100, name: 'Chief', salary: 50000 },
  ];

  const ORG_PAGE_MOCKS = {
    members: () => MOCK_MEMBERS,
    balance: () => ({ page: 1, list: MOCK_BALANCE_LOGS, balance: 250000000 }),
    bonuses: () => ({
      page: 1,
      list: MOCK_MEMBERS_LIST.slice(0, 6).map((m, i) => ({
        id: i + 1,
        login: m.login,
        uid: m.id,
        rank: m.rank,
        amount: (i + 1) * 500000,
        date: `0${8 + i}.06.2025`,
      })),
    }),
    financing: () => ({
      page: 1,
      list: [
        { id: 1, login: 'John_Doe', uid: 1001, rank: 100, amount: 5000000, comment: 'Финансирование LSPD', date: '12.06.2025' },
        { id: 2, login: 'Mike_Johnson', uid: 1002, rank: 9, amount: 2500000, comment: 'Бонус EMS', date: '11.06.2025' },
      ],
      fractions: [
        { id: 1, name: 'LSPD', balance: 250000000, budget: 50000000 },
        { id: 2, name: 'EMS', balance: 120000000, budget: 30000000 },
        { id: 5, name: 'GOV', balance: 500000000, budget: 100000000 },
      ],
    }),
    access: () => mockAccessData('fractions'),
    control: () => ({
      control: [
        { title: 'Аммунации', incomePerHour: 120000, controllingBy: [13, 14] },
        { title: 'Заправки', incomePerHour: 85000, controllingBy: [15] },
      ],
    }),
    fines: () => ({
      page: 1,
      list: [
        { id: 1, login: 'Tyler_Brooks', amount: 5000, reason: 'Превышение скорости', date: '12.06.2025 14:30' },
        { id: 2, login: 'Ryan_Cooper', amount: 15000, reason: 'Угон', date: '11.06.2025 09:15' },
      ],
    }),
    deliveries: () => ({
      page: 1,
      list: [
        { id: 1, status: 'active', materialColor: 'green', amount: 500, createdAt: '12.06.2025 10:00' },
        { id: 2, status: 'completed', materialColor: 'red', amount: 300, createdAt: '11.06.2025 18:40' },
      ],
      materialsConfig: [
        { color: 'green', title: 'green', price: 1000 },
        { color: 'red', title: 'red', price: 1500 },
        { color: 'blue', title: 'blue', price: 2000 },
      ],
      materials: { green: 500, red: 300, blue: 200 },
      money: 250000000,
    }),
    contracts: () => ({
      reputation: 100,
      exp: 50,
      money: 89000000,
      bots: [{ id: 1, name: 'npc.contract.bot' }],
      contracts: [
        {
          id: 1,
          botId: 1,
          type: 'neutral',
          title: 'family.contracts.list.1.title',
          description: 'family.contracts.list.1.description',
          price: 20000,
          cooldown: 24,
          task: { title: 'family.contracts.list.1.task', itemId: 222, count: 100, position: { x: 0, y: 0, z: 0 } },
          award: [{ type: 'money', amount: 140000 }, { type: 'reputation', amount: 100 }],
        },
      ],
      contractsData: { 1: { progress: 40 } },
    }),
    familyInfo: () => ({
      family: {
        id: 1,
        title: 'Test Family',
        tag: 'TF',
        mainColor: '#FFC130',
        theme: 'black',
        backgroundColor: '#090909',
        blipColor: 5,
        logo: FRACTION_LOGO,
        leaderId: 1001,
        money: 89000000,
        createdAt: '2025-01-01T12:00:00.000Z',
        createdBy: 1001,
        reputation: 120,
        exp: 50,
        contractsData: { 1: { progress: 40 } },
        logoUploaded: 1,
        logoStatus: 1,
        logoReportId: null,
        logoType: 'png',
        logoToken: 'viewer-mock',
        titleStatus: 1,
        titleReportId: null,
        lastUpdated: null,
        removedBy: null,
        removedDate: null,
        leader: 'John_Doe',
        ranks: mockAccessRanks(),
        settings: { vehicles: {} },
        logoDataHash: 'viewer',
      },
      garage: { current: 5, max: 10 },
      messages: [
        {
          type: 'tax',
          title: 'property.bizTitlesId.houses',
          args: { id: 1001 },
          royaltyType: 'coins',
          dayRoyalty: 47.5,
          paidUntil: '2025-12-31 00:00:00',
        },
      ],
    }),
    captureMap: () => mockCaptureMapMain(true),
    vehicles: () => mockVehiclesData('fractions'),
    taxation: () => ({
      categories: [
        { category: 'ammo_shops', monthProfit: 2000000, monthTaxes: 20000, tax: 5.2 },
        { category: 'business', monthProfit: 1500000, monthTaxes: 15000, tax: 4.5 },
      ],
    }),
    news: () => ({
      page: 1,
      list: [
        { id: 1, login: 'John_Doe', player: 'John_Doe', playerID: 1001, staticID: 1001, message: 'Объявление для CEF Viewer', tel: '555-0100', advertisementID: 1001, date: '12.06.2025 14:00' },
        { id: 2, login: 'Sarah_Williams', player: 'Sarah_Williams', playerID: 1003, staticID: 1003, message: 'Второе тестовое объявление', tel: '555-0103', advertisementID: 1002, date: '11.06.2025 18:30' },
      ],
    }),
    laws: () => ({ page: 1, updated: true }),
    dispatcher: () => ({
      page: 1,
      dispatcher: {
        active: [{
          title: 'Ограбление',
          totalTime: 120000,
          author: 'John_Doe #1001',
          type: 'Гражданский',
          designation: '2,4 км',
          address: 'Vinewood Blvd',
          members: 4,
          maxMembers: 10,
          arrived: 2,
          arrivedMax: 10,
          color: '#fc032c',
          comment: 'CEF Viewer mock call',
          special: { title: 'LSPD', background: '#FFC130', color: '#060606' },
        }],
        history: [{
          id: 1,
          type: 'Гражданский',
          author: 'Mike_Johnson',
          callName: 'ДТП',
          acceptedBy: 'Emily_Davis',
          acceptedByOrg: 'LSPD',
          acceptedByRank: 5,
          status: 'Выполнен',
          date: '11.06.2025 20:34',
        }],
        codes: [{ title: 'Code 3', color: '#EF263B', time: '01:30', members: 5, mark: '/mark 101' }],
      },
    }),
    advertisement: () => ({
      page: 1,
      list: [
        { id: 1, player: 'John_Doe', playerID: 1001, staticID: 1001, message: 'Продам транспорт', tel: '555-0100', advertisementID: 501, date: '12.06.2025 12:00' },
        { id: 2, player: 'Alex_Miller', playerID: 1004, staticID: 1004, message: 'Ищу работу', tel: '555-0104', advertisementID: 502, date: '11.06.2025 16:20' },
      ],
    }),
  };

  function genericOrgPageMock(page) {
    return {
      page: 1,
      list: [{ id: 1, title: `viewer.${page}.item`, date: '12.06.2025', login: 'John_Doe' }],
      balance: 250000000,
      money: 250000000,
    };
  }

  function mockAccessRanks() {
    const ranks = {};
    for (const r of MOCK_RANKS) {
      ranks[r.id] = {
        id: r.id,
        name: r.name,
        rank: r.id,
        salary: r.salary,
        settings: {
          invite: true,
          uninvite: true,
          manageRank: r.id >= 9,
          award: r.id >= 5,
          warehouse: true,
          moneyTake: r.id >= 7,
          moneyPut: true,
        },
      };
    }
    return ranks;
  }

  function mockAccessData(type = 'fractions') {
    return {
      fractionKits: [],
      ranks: mockAccessRanks(),
      access: ['invite', 'uninvite', 'manageRank', 'award', 'warehouse'],
      type,
      isLeader: true,
      rank: 100,
      craftData: {},
    };
  }

  function mockVehiclesData(type = 'fractions') {
    return {
      ranks: mockAccessRanks(),
      access: ['spawn', 'back'],
      type,
      isLeader: true,
      rank: 100,
      vehicles: [
        { id: 1, model: 'police3', rank: 1, type: 'SEDAN', availableAmount: 3 },
        { id: 2, model: 'policeb', rank: 3, type: 'MOTO', availableAmount: 2 },
      ],
    };
  }

  function mockCaptureMapMain(isFamily = false) {
    return {
      calibers: ['9mm', '7.62'],
      isAdmin: false,
      isFamily,
      canConfigureZone: true,
      fightAttack: 2,
      fightAttackEndTime: Date.now() + 3600000,
      fightDefence: 1,
      fightDefenceEndTime: -1,
      selfAction: null,
      notificationIds: [1],
      readedNotificationIds: [],
      maxDelayCaptureMinutes: 60,
      zones: [],
      freezeActive: false,
      canEdit: true,
      zonesAmount: 120,
      maxAttacks: 3,
      maxDefences: 3,
      defencesLog: [],
      attacksLog: [],
      cefAcceleration: false,
      rebuildMap: true,
    };
  }

  function mockPerkTreeData() {
    return {
      reputation: 100,
      balance: 89000000,
      treeData: {
        nodes: [
          { id: 1, title: 'perk_start', status: 'active', x: 120, y: 140, width: 72, height: 72 },
          {
            id: 2,
            title: 'perk_bonus',
            status: 'unlocked',
            x: 280,
            y: 140,
            width: 72,
            height: 72,
            dependencies: 1,
          },
        ],
        lines: [],
      },
    };
  }

  function mockStoreLogs() {
    return {
      page: 1,
      logs: [
        { id: 1, login: 'John_Doe', action: 'take', item: 'armor', amount: 1, date: '12.06.2025 10:15' },
        { id: 2, login: 'Mike_Johnson', action: 'put', item: 'medkit', amount: 5, date: '11.06.2025 16:42' },
      ],
    };
  }

  function mockCallsList() {
    return [
      { id: 1, login: 'Citizen_One', type: 'police', status: 'available', coords: { x: 100, y: 200, z: 30 }, description: 'viewer.call.1' },
      { id: 2, login: 'Citizen_Two', type: 'police', status: 'accepted', coords: { x: 150, y: 250, z: 30 }, description: 'viewer.call.2' },
    ];
  }

  function mockCamerasData() {
    return {
      markers: [
        { latLng: [-307, 6037], id: 1, status: 'free' },
        { latLng: [-349, 3061], id: 2, status: 'available' },
        { latLng: [-1007, 600], id: 3, status: 'busy' },
      ],
    };
  }

  const MOCK_HOME_DATA = {
    houseRenters: [
      { id: 2001, login: 'Mike_Johnson', invited: '01.06.2025' },
      { id: 2002, login: 'Sarah_Williams', invited: '10.06.2025' },
    ],
    houseInfo: {
      owner: 'John_Doe',
      paidUntil: '22.07.2025 14:43',
      zoneName: 'Vinewood Hills',
      streetName: 'Lake Vinewood Drive',
      price: 2500000,
      garage: 5,
      maxRent: 10,
      id: 250,
      locked: false,
      garageLocked: false,
      payLimit: { min: 1, max: 14 },
    },
    apartmentRenters: [
      { id: 3001, login: 'Alex_Miller', invited: '05.06.2025' },
      { id: 3002, login: 'Emily_Davis', invited: '08.06.2025' },
      { id: 3003, login: 'Daniel_Taylor', invited: '11.06.2025' },
    ],
    apartmentInfo: {
      owner: 'John_Doe',
      paidUntil: '15.08.2025 18:20',
      zoneName: 'Del Perro',
      streetName: 'Bay City Avenue',
      price: 850000,
      garage: 2,
      maxRent: 8,
      id: 14,
      buildingId: 1,
      locked: true,
      payLimit: { min: 1, max: 14 },
    },
    isFamilyLeader: true,
    taxBenefit: 5,
  };

  const MOCK_BUSINESS_OPEN = {
    id: 42,
    title: 'Binco',
    bizType: 'materials',
    payLimit: { min: 1, max: 14 },
    price: 5000000,
    tableName: 'clothes_shops',
    materials: 250,
    historyData: [
      {
        comment: 'Продажа — футболка',
        date: '12.06.2025 14:30',
        amount: 15050,
        login: 'John_Doe',
        taxPercent: 4,
        tax: 343,
        mafiaPercent: 3,
        mafia: 399,
        cost: 200,
      },
    ],
    prices: [
      { id: 1, title: 'Футболка', category: 'tops', price: 2500, maxPrice: 5000, minPrice: 1000 },
      { id: 2, title: 'Джинсы', category: 'legs', price: 4500, maxPrice: 8000, minPrice: 2000 },
    ],
  };

  const MOCK_BUSINESS_WIDGETS = {
    widgetsData: [
      { title: 'Общий баланс', value: '148574', type: 'money', button: 'Оплатить', buttonType: 'tax' },
      { title: 'Баланс счёта', value: '125000', type: 'money', button: 'Вывести', buttonType: 'withdraw' },
      { title: 'Баланс кассы', value: '23574', type: 'money' },
      { title: 'Выручка', value: '129484', type: 'money' },
      { title: 'Продажи', value: '48' },
      { title: 'Средний чек', value: '1950', type: 'money' },
      { title: 'paidUntil', value: '22.07.2025 14:43' },
    ],
  };

  const MOCK_BUSINESS_TOP_ITEMS = [
    { category: 'Футболка', productName: 'Classic Tee', count: 563, amount: 2131230 },
    { category: 'Джинсы', productName: 'Slim Fit', count: 210, amount: 945000 },
  ];

  const MOCK_BUSINESS_TOP_CUSTOMERS = [
    { login: 'Michael_Henderson', count: 5, amount: 123945 },
    { login: 'Emily_Davis', count: 3, amount: 87400 },
  ];

  function proxyCdnUrl(url) {
    if (typeof url !== 'string') return url;
    return url
      .replace(/https:\/\/cdn\.majestic-files\.net/g, `${location.origin}/cdn/cdn.majestic-files.net`)
      .replace(/https:\/\/cdn\.majestic-files\.com/g, `${location.origin}/cdn/cdn.majestic-files.com`);
  }

  function whenExecuteProvider(fn) {
    if (typeof global.__executeProvider__ === 'function') {
      fn(global.__executeProvider__);
      return;
    }
    setTimeout(() => whenExecuteProvider(fn), 50);
  }

  function execEvent(name, payload) {
    const data = typeof payload === 'string' ? payload : JSON.stringify(payload);
    whenExecuteProvider((exec) => exec(name, data));
    setTimeout(() => {
      const store = global.app?.$store;
      if (store?.state?.ipad?.organization?.isLoading) stopOrgLoading(store);
    }, 80);
  }

  function replyOrgPage(page, orgType = 'fractions') {
    if (page === 'captureMap') {
      execEvent('ipad_organization_captureMap_getMainResult', mockCaptureMapMain(orgType === 'families'));
      return true;
    }
    if (page === 'calls') {
      execEvent('ipad_organization_calls_updateList', mockCallsList());
      return true;
    }
    if (page === 'cameras') {
      execEvent('ipad_organization_cameras_setData', mockCamerasData());
      return true;
    }
    if (page === 'perkTree') {
      execEvent('ipad_organization_perkTree_getDataResult', mockPerkTreeData());
      return true;
    }
    if (page === 'store') {
      execEvent('ipad_organization_store_getLogsDataResult', mockStoreLogs());
      return true;
    }
    if (page === 'blacklist') {
      execEvent('ipad_organization_blacklist_getListDataResult', { page: 1, list: MOCK_BLACKLIST });
      return true;
    }
    if (page === 'database') {
      execEvent('ipad_organization_database_getPlayersDataResult', { page: 1, list: MOCK_DATABASE_PLAYERS });
      return true;
    }
    // laws, news, dispatcher — используют дефолтный state, достаточно снять loader.
    if (page === 'laws' || page === 'news' || page === 'dispatcher') {
      stopOrgLoading(global.app?.$store);
      return true;
    }
    const factory = ORG_PAGE_MOCKS[page];
    const payload = factory ? factory() : genericOrgPageMock(page);
    if (page === 'access' || page === 'vehicles') payload.type = orgType;
    execEvent(`ipad_organization_${page}_getDataResult`, payload);
    return true;
  }

  function getOrgTypeFromStore() {
    const opened = global.app?.$store?.state?.ipad?.openedApp;
    return opened === 'family' ? 'families' : 'fractions';
  }

  function buildFractionOpenPayload(fractionKey) {
    const f = getFraction(fractionKey || getViewerFraction());
    return {
      categories: f.categories,
      totalCount: 80 + f.member * 5,
      onlineCount: 12 + f.member,
      currentCount: 25 + f.member * 2,
      rankName: f.member <= 7 ? 'Officer' : 'Member',
      money: 150000000 + f.member * 10000000,
      member: f.member,
      title: f.title,
      mainColor: f.mainColor,
      theme: f.theme,
      backgroundColor: f.backgroundColor,
      logo: FRACTION_LOGO,
      hasLeaveOrganization: true,
    };
  }

  function buildFamilyOpenPayload() {
    return {
      categories: FAMILY_CATEGORIES,
      totalCount: 24,
      onlineCount: 8,
      currentCount: 12,
      rankName: 'Leader',
      money: 89000000,
      family: 1,
      title: 'Test Family',
      tag: 'TF',
      mainColor: '#FFC130',
      theme: 'black',
      backgroundColor: '#090909',
      logo: FRACTION_LOGO,
      blipColor: 5,
      frozen: false,
      hasLeaveOrganization: true,
    };
  }

  function seedMainClock(store) {
    const main = store.state.main;
    if (!main) return;
    const now = new Date();
    const weekdays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    main.time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    main.weekday = weekdays[now.getDay()];
    const day = now.getDate();
    const month = months[now.getMonth()];
    main.date = {
      format: (fmt) => (fmt === 'DD MMMM' ? `${day} ${month}` : `${day}.${now.getMonth() + 1}.${now.getFullYear()}`),
    };
    main.monthDay = day;
    main.year = now.getFullYear();
    if (main.member == null || main.member === 0) main.member = 1;
    main.family = 1;
    main.login = main.login || 'John Doe';
    main.accountId = main.accountId || 1;
  }

  function applyFractionSchema(store, fractionKey) {
    const f = getFraction(fractionKey || getViewerFraction());
    const ipad = store.state.ipad;
    if (!ipad) return;
    const logo = proxyCdnUrl(`/cdn/cdn.majestic-files.net/public/master/static${FRACTION_LOGO}`);
    ipad.organizationTitle = f.title;
    ipad.colorSchema.organization = {
      main: f.mainColor,
      theme: f.theme,
      backgroundColor: f.backgroundColor,
      logo,
    };
    const orgApp = ipad.apps?.find((a) => a.path === 'organization');
    if (orgApp) {
      orgApp.iconPath = logo;
      orgApp.title = f.title;
      orgApp.color = f.theme;
    }
  }

  function fixIpadLogos(store) {
    const ipad = store.state.ipad;
    if (!ipad) return;
    const logo = proxyCdnUrl(`/cdn/cdn.majestic-files.net/public/master/static${FRACTION_LOGO}`);
    if (ipad.colorSchema?.organization) {
      ipad.colorSchema.organization.logo = logo;
    }
    if (ipad.colorSchema?.family) {
      ipad.colorSchema.family.logo = logo;
      ipad.colorSchema.family.main = ipad.colorSchema.family.main || '#FFC130';
    }
    for (const app of ipad.apps || []) {
      if (app.path === 'organization' || app.path === 'family') {
        app.iconPath = logo;
      }
    }
  }

  function stopOrgLoading(store) {
    const org = store.state.ipad?.organization;
    if (!org) return;
    org.isLoading = false;
    store.commit('ipad/organization/stopLoader');
  }

  function seedOrgDepartments() {
    execEvent('ipad_organization_setDepartments', MOCK_DEPARTMENTS);
  }

  function seedBusinessData() {
    execEvent('ipad_business_openApp', MOCK_BUSINESS_OPEN);
    execEvent('ipad_business_getStartStats', MOCK_BUSINESS_WIDGETS);
    execEvent('ipad_business_getTopItemsResult', MOCK_BUSINESS_TOP_ITEMS);
    execEvent('ipad_business_getTopCustomersResult', MOCK_BUSINESS_TOP_CUSTOMERS);
  }

  function handleIpadCallClient(event, ...args) {
    const orgType = getOrgTypeFromStore();

    if (event === 'ipad.openApp') {
      const path = args[0];
      setTimeout(() => {
        if (path === 'organization') {
          execEvent('ipad_openFractionApp', buildFractionOpenPayload(getViewerFraction()));
          seedOrgDepartments();
        } else if (path === 'family') {
          execEvent('ipad_openFractionApp', buildFamilyOpenPayload());
          seedOrgDepartments();
        } else if (path === 'home') {
          execEvent('ipad_openHouseApp', MOCK_HOME_DATA);
        } else if (path === 'business') {
          seedBusinessData();
        }
        const store = global.app?.$store;
        if (store) {
          fixIpadLogos(store);
          if (path === 'organization' || path === 'family') stopOrgLoading(store);
        }
      }, 40);
      return true;
    }

    if (event === 'ipad.home.payTax' || event === 'ipad.home.evict' || event === 'ipad.home.setDoorState') {
      return true;
    }

    if (event === 'ipad.business.getTransactions') {
      execEvent('ipad_business_getTransactionsResult', { transactions: MOCK_BUSINESS_OPEN.historyData });
      return true;
    }

    if (event === 'ipad.business.getPricesData') {
      execEvent('ipad_business_getPricesDataResult', {
        prices: MOCK_BUSINESS_OPEN.prices,
        bizType: MOCK_BUSINESS_OPEN.bizType,
      });
      return true;
    }

    if (event === 'ipad.business.getOrders') {
      execEvent('ipad_business_getOrdersResult', {
        orders: [{ login: 'John_Doe', date: '12.06.2025 11:22', amount: 2650, type: 'primo2' }],
      });
      return true;
    }

    if (event === 'ipad.business.getStartStats') {
      execEvent('ipad_business_getStartStats', MOCK_BUSINESS_WIDGETS);
      return true;
    }

    if (event.startsWith('ipad.business.')) {
      return true;
    }

    if (event.startsWith('ipad.home.')) {
      return true;
    }

    if (event === 'ipad.organization.members.getData') {
      execEvent('ipad_organization_members_getDataResult', MOCK_MEMBERS);
      return true;
    }

    if (event === 'ipad.organization.balance.getData') {
      execEvent('ipad_organization_balance_getDataResult', ORG_PAGE_MOCKS.balance());
      return true;
    }

    if (event === 'ipad.organization.access.getData') {
      execEvent('ipad_organization_access_getDataResult', mockAccessData(orgType));
      return true;
    }

    if (event === 'ipad.organization.store.getLogsData') {
      execEvent('ipad_organization_store_getLogsDataResult', mockStoreLogs());
      return true;
    }

    if (event === 'ipad.organization.store.getEquipment') {
      execEvent('ipad_organization_store_getEquipmentResult', {
        equipment: [
          { id: 1, title: 'armor', amount: 25, rank: 1 },
          { id: 2, title: 'medkit', amount: 40, rank: 1 },
        ],
      });
      return true;
    }

    if (event === 'ipad.organization.deliveries.getData') {
      execEvent('ipad_organization_deliveries_getDataResult', ORG_PAGE_MOCKS.deliveries());
      return true;
    }

    if (event === 'ipad.organization.deliveries.getMapData') {
      execEvent('ipad_organization_deliveries_getMapDataResult', {
        orders: [
          { position: 1, typeIcon: 'green', amount: 500, rest: 200, type: 'active', deliveryDate: '12.06.2025' },
        ],
        materials: { green: 500, red: 300, blue: 200 },
      });
      return true;
    }

    if (event === 'ipad.organization.perkTree.getData') {
      execEvent('ipad_organization_perkTree_getDataResult', mockPerkTreeData());
      return true;
    }

    if (event === 'ipad.organization.captureMap.getData') {
      execEvent('ipad_organization_captureMap_getMainResult', mockCaptureMapMain(orgType === 'families'));
      return true;
    }

    if (event === 'ipad.organization.captureMap.getCaptureData') {
      execEvent('ipad_organization_captureMap_getCaptureDataResult', { members: MOCK_MEMBERS_LIST.slice(0, 6) });
      return true;
    }

    if (event === 'ipad.organization.captureMap.getLogs') {
      execEvent('ipad_organization_captureMap_getLogsResult', {
        logs: [{ id: 1, text: 'viewer.capture.log.1', date: '12.06.2025 12:00' }],
      });
      return true;
    }

    if (event === 'ipad.organization.captureMap.getNotifications') {
      execEvent('ipad_organization_captureMap_getNotificationsResult', {
        notifications: [{ id: 1, title: 'viewer.capture.notify.1', read: false }],
      });
      return true;
    }

    if (event === 'ipad.organization.calls.getData') {
      execEvent('ipad_organization_calls_updateList', mockCallsList());
      stopOrgLoading(global.app?.$store);
      return true;
    }

    if (event === 'ipad.organization.cameras.getData') {
      execEvent('ipad_organization_cameras_setData', mockCamerasData());
      return true;
    }

    if (event === 'ipad.organization.vehicles.getData') {
      execEvent('ipad_organization_vehicles_getDataResult', mockVehiclesData(orgType));
      return true;
    }

    if (event === 'ipad.organization.database.getPlayersData') {
      execEvent('ipad_organization_database_getPlayersDataResult', { page: 1, list: MOCK_DATABASE_PLAYERS });
      return true;
    }

    if (event === 'ipad.organization.database.getVehiclesData') {
      execEvent('ipad_organization_database_getVehiclesDataResult', {
        page: 1,
        list: [
          { id: 1, login: 'John_Doe', model: 'Police Cruiser', number: 'LSPD001', color: 'Чёрный' },
          { id: 2, login: 'Mike_Johnson', model: 'Police SUV', number: 'LSPD042', color: 'Белый' },
          { id: 3, login: 'Sarah_Williams', model: 'Unmarked', number: 'LSPD099', color: 'Серый' },
        ],
      });
      return true;
    }

    if (event === 'ipad.organization.database.getArrestsData') {
      execEvent('ipad_organization_database_getArrestsDataResult', {
        page: 1,
        list: [
          { id: 1, employeeOrg: 'LSPD', employeeName: 'John_Doe', intruderName: 'Tyler_Brooks', intruderTime: '45 мин', bail: '$15 000', reason: 'Ограбление', date: '12.06.2025' },
          { id: 2, employeeOrg: 'LSPD', employeeName: 'Emily_Davis', intruderName: 'Ryan_Cooper', intruderTime: '120 мин', bail: '$50 000', reason: 'Угон', date: '10.06.2025' },
        ],
      });
      return true;
    }

    if (event === 'ipad.organization.blacklist.getListData') {
      execEvent('ipad_organization_blacklist_getListDataResult', { page: 1, list: MOCK_BLACKLIST });
      return true;
    }

    if (event === 'ipad.organization.blacklist.getLogsData') {
      execEvent('ipad_organization_blacklist_getLogsDataResult', {
        page: 1,
        logs: [
          { id: 1, enteredUid: 3301, madeLogin: 'John_Doe', reason: 'Нарушение устава', date: '05.06.2025' },
          { id: 2, enteredUid: 3302, madeLogin: 'Mike_Johnson', reason: 'Предательство', date: '28.05.2025' },
        ],
      });
      return true;
    }

    if (event === 'ipad.organization.access.getPropertyData') {
      execEvent('ipad_organization_access_getPropertyDataResult', {
        propertyData: [
          { id: 1, type: 'warehouse', title: 'Склад семьи', rank: 1, level: 2 },
          { id: 2, type: 'garage', title: 'Гараж', rank: 3, level: 1 },
        ],
      });
      return true;
    }

    if (event === 'ipad.organization.database.getFinesData') {
      execEvent('ipad_organization_database_getFinesDataResult', {
        page: 1,
        list: [
          { id: 1, login: 'Tyler_Brooks', amount: 5000, reason: 'Превышение', date: '12.06.2025' },
          { id: 2, login: 'Ryan_Cooper', amount: 15000, reason: 'Угон', date: '11.06.2025' },
        ],
      });
      return true;
    }

    if (event === 'ipad.organization.financing.getTransactionsData') {
      execEvent('ipad_organization_financing_getTransactionsDataResult', {
        page: 1,
        list: [
          { id: 1, login: 'John_Doe', amount: 5000000, comment: 'Финансирование LSPD', date: '12.06.2025' },
          { id: 2, login: 'GOV', amount: -2000000, comment: 'Расход бюджета', date: '11.06.2025' },
        ],
      });
      return true;
    }

    if (event === 'ipad.organization.financing.getBonusesData') {
      execEvent('ipad_organization_financing_getBonusesDataResult', {
        page: 1,
        list: MOCK_MEMBERS_LIST.slice(0, 4).map((m, i) => ({
          id: i + 1,
          login: m.login,
          uid: m.id,
          amount: (i + 1) * 250000,
          date: '12.06.2025',
        })),
      });
      return true;
    }

    if (event === 'ipad.organization.bonuses.getMassPaymentData') {
      execEvent('ipad_organization_bonuses_getMassPaymentDataResult', {
        list: MOCK_MEMBERS_LIST.slice(0, 8).map((m) => ({ id: m.id, login: m.login, rank: m.rank, amount: 100000 })),
      });
      return true;
    }

    if (event === 'ipad.organization.getRanks') {
      const type = args[0] === 'families' ? 'families' : 'fractions';
      const org = type === 'families' ? 1 : getFraction(getViewerFraction()).member;
      execEvent('ipad_organization_getRanksResult', { type, org, ranks: MOCK_RANKS });
      return true;
    }

    if (event === 'ipad.organization.player.getHistoryData') {
      execEvent('ipad_organization_player_getHistoryDataResult', {
        page: 1,
        memberId: args[2] || 1001,
        invitedBy: 'Mike_Johnson',
        list: [
          { id: 1, action: 'rankUp', comment: 'Повышение до Officer', date: '01.05.2025', actionBy: 'John_Doe' },
          { id: 2, action: 'award', comment: 'Премия за службу', date: '15.05.2025', actionBy: 'Mike_Johnson' },
          { id: 3, action: 'warn', comment: 'Выговор', date: '28.05.2025', actionBy: 'Sarah_Williams' },
        ],
      });
      return true;
    }

    const getDataMatch = event.match(/^ipad\.organization\.([a-zA-Z]+)\.getData$/);
    if (getDataMatch) {
      replyOrgPage(getDataMatch[1], orgType);
      return true;
    }

    const resultMatch = event.match(/^ipad\.organization\.([a-zA-Z]+)\.(get[A-Za-z]+)$/);
    if (resultMatch) {
      const page = resultMatch[1];
      const action = resultMatch[2];
      if (ORG_PAGE_MOCKS[page] || ['getLogsData', 'getMapData', 'getCaptureData', 'getNotifications', 'getEquipment'].includes(action)) {
        replyOrgPage(page, orgType);
        stopOrgLoading(global.app?.$store);
        return true;
      }
    }

    if (event.startsWith('ipad.organization.')) {
      setTimeout(() => stopOrgLoading(global.app?.$store), 30);
      return true;
    }

    return false;
  }

  function resolveIpadMode(preset) {
    if (!preset) return 'lock';
    if (typeof preset === 'string') return preset;
    return preset.mode || preset.id || preset.seed || 'lock';
  }

  function seedIpad(store, app, preset, fractionKey) {
    const mode = resolveIpadMode(preset);
    const fraction = getFraction(fractionKey || getViewerFraction());
    seedMainClock(store);
    if (store.state.main) store.state.main.member = fraction.member;

    store.commit('ipad/toggle', JSON.stringify({
      value: true,
      biz: 'Shop',
      member: fraction.member,
      family: 1,
      leader: 1,
      houseId: 2,
      apartmentId: null,
      modes: { patrolMode: null },
      activeApps: ['truckers'],
    }));

    store.dispatch('ipad/initApps');

    store.commit('ipad/getInitFractionDataResult', JSON.stringify({
      access: { allAccess: true, manageCalls: true, manageAccess: true },
      logo: FRACTION_LOGO,
      title: fraction.title,
    }));

    store.commit('ipad/getInitFamilyDataResult', JSON.stringify({
      title: 'Test Family',
      tag: 'TF',
      mainColor: '#FFC130',
      theme: 'black',
      backgroundColor: '#090909',
      logo: FRACTION_LOGO,
      blipColor: 5,
    }));

    applyFractionSchema(store, fraction.key);
    fixIpadLogos(store);

    const ipad = store.state.ipad;
    ipad.disabled = false;
    ipad.navbar.showed = true;
    ipad.possibleToUnlock = true;
    ipad.organization.isLoading = false;
    ipad.organization.page = 'hub-page';

    if (mode === 'lock') {
      ipad.lockWindow.removed = false;
      ipad.lockWindow.unlocked = false;
      ipad.openedApp = null;
      ipad.openedPath = null;
      return;
    }

    store.commit('ipad/unlockClick');

    if (mode === 'organization' || mode === 'family') {
      setTimeout(() => global.__cefIpadMock.openOrgApp(store, app, mode, fraction.key), 250);
      return;
    }

    if (mode === 'business') {
      setTimeout(() => global.__cefIpadMock.openBusinessApp(store, app), 250);
      return;
    }

    ipad.openedApp = null;
    ipad.openedPath = null;
  }

  function openBusinessApp(store, app) {
    const appEntry = store.state.ipad?.apps?.find((entry) => entry.path === 'business')
      || store.state.ipad?.fastApps?.find((entry) => entry.path === 'business');
    if (!appEntry) return;
    store.dispatch('ipad/openApp', { app: appEntry });
    setTimeout(() => seedBusinessData(), 120);
  }

  function openOrgApp(store, app, mode, fractionKey) {
    const path = mode === 'family' ? 'family' : 'organization';
    const appEntry = store.state.ipad?.apps?.find((entry) => entry.path === path);
    if (!appEntry) return;

    if (path === 'organization') {
      applyFractionSchema(store, fractionKey || getViewerFraction());
    }

    store.dispatch('ipad/openApp', { app: appEntry });
    setTimeout(() => {
      execEvent('ipad_openFractionApp', mode === 'family'
        ? buildFamilyOpenPayload()
        : buildFractionOpenPayload(fractionKey || getViewerFraction()));
      seedOrgDepartments();
      fixIpadLogos(store);
      stopOrgLoading(store);
      store.state.ipad.organization.page = 'hub-page';
    }, 120);
  }

  function mockWheelGame(store) {
    store.commit('panelMenu/minigames/updateDataWheel', {
      currentGame: {
        id: 1,
        currentGamePlayers: [
          {
            accountId: 1001,
            login: 'Player_One',
            gender: 0,
            serverName: 'TEST',
            serverId: '1',
            args: JSON.stringify([{ color: 'red', betAmount: 500 }]),
          },
          {
            accountId: 1002,
            login: 'Player_Two',
            gender: 1,
            serverName: 'TEST',
            serverId: '1',
            args: JSON.stringify([{ color: 'green', betAmount: 1200 }]),
          },
        ],
      },
      history: [{ id: 1, winnerColor: 'red', winnerLogin: 'Player_One' }],
      state: {
        isActive: true,
        isTimerActive: false,
        isGameActive: false,
        timerTimeStart: null,
        gameTimeStart: null,
        args: JSON.stringify({ winner: null, winnerRotation: 45 }),
      },
    });
    if (store.state.panelMenu?.minigames?.games?.wheel) {
      store.state.panelMenu.minigames.games.wheel.isLoading = false;
    }
  }

  function mockCrashGame(store) {
    store.commit('panelMenu/minigames/crashSetLoading', false);
    const crash = store.state.panelMenu?.minigames?.games?.crash;
    if (crash) {
      crash.isLoading = false;
      crash.active = true;
      crash.crashValue = 2.47;
      crash.currentGame = { id: 1, players: [] };
      crash.game = { active: true, crashed_at: null, gameStartTime: Date.now(), endGame: null };
    }
  }

  function mockJackpotGame(store) {
    store.commit('panelMenu/minigames/jackpotSetLoading', false);
    const jackpot = store.state.panelMenu?.minigames?.games?.jackpot;
    if (jackpot) {
      jackpot.isLoading = false;
      jackpot.active = true;
      jackpot.jackpot = 150000;
      jackpot.currentGame = { id: 1, bets: [] };
    }
  }

  global.__cefPresetSeeds = {
    wheel: mockWheelGame,
    crash: mockCrashGame,
    jackpot: mockJackpotGame,
  };

  global.__cefIpadMock = {
    seedIpad,
    openOrgApp,
    openBusinessApp,
    seedMainClock,
    fixIpadLogos,
    applyFractionSchema,
    getFraction,
    listFractions: () => Object.values(IPAD_FRACTIONS),
    buildFractionOpenPayload,
    buildFamilyOpenPayload,
    handleIpadCallClient,
  };

  const prevMp2Trigger = global.mp2?.trigger?.bind(global.mp2);
  global.mp2 = global.mp2 || {};
  global.mp2.trigger = function mp2Trigger(event, ...args) {
    if (global.__cefViewerMock?.handleViewerCallClient?.(event, ...args)) return;
    if (handleIpadCallClient(event, ...args)) return;
    if (typeof prevMp2Trigger === 'function') prevMp2Trigger(event, ...args);
  };

  global.mp = global.mp || {};
  global.mp.isFake = true;
  const prevMpTrigger = global.mp.trigger?.bind(global.mp);
  global.mp.trigger = function mpTrigger(...args) {
    const event = args.length >= 3 ? args[2] : args[0];
    const rest = args.length >= 3 ? args.slice(3) : args.slice(1);
    if (global.__cefViewerMock?.handleViewerCallClient?.(event, ...rest)) return;
    if (handleIpadCallClient(event, ...rest)) return;
    if (typeof prevMpTrigger === 'function') return prevMpTrigger(...args);
  };
})(globalThis);
