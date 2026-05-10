/**
 * デモ用の疑似データ（公式APIではありません）
 */

export const CAMPUSES = [
  { id: "waseda", name: "早稲田キャンパス" },
  { id: "toyama", name: "戸山キャンパス" },
  { id: "nishiwaseda", name: "西早稲田キャンパス" },
  { id: "tokorozawa", name: "所沢キャンパス" },
];

/** 月〜土（index 0-5） */
export const WEEKDAYS = ["月", "火", "水", "木", "金", "土"];

export const PERIODS = [1, 2, 3, 4, 5, 6, 7];

function seededUnit(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

/** 混雑 1〜5 のラベル */
export const CROWD_LABELS = {
  1: "空いている",
  2: "やや空き",
  3: "普通",
  4: "やや混雑",
  5: "とても混雑",
};

/**
 * キャンパス別・施設タイプ別の予算帯（目安・デモ表示用）
 */
export const MEAL_BUDGET_BANDS_BY_CAMPUS = {
  waseda: {
    食堂: "約520〜980円（定食・麺・カレーなど、メニューにより異なる）",
    生協: "約380〜880円（売店スナック〜日替わり定食、コーナーにより幅あり）",
    カフェテリア:
      "約420〜1,050円（パスタ・セットなど、ドリンク単品は〜380円程度）",
  },
  toyama: {
    食堂: "約480〜920円（ヘルシーラインや麺類などキャンパスで変動）",
    生協: "約350〜820円（売店〜軽食・定食、時間帯によって選べる幅あり）",
    カフェテリア:
      "約390〜980円（サンド・ボウルなど、モーニングは〜450円程度も）",
  },
  nishiwaseda: {
    食堂: "約510〜960円（理工エリアのメニュー構成をイメージした目安）",
    生協: "約360〜860円（コンビニ寄り軽食〜ボリューム定食まで）",
    カフェテリア:
      "約430〜1,020円（カフェライン・軽食セット、単品ドリンク〜350円）",
  },
  tokorozawa: {
    食堂: "約490〜930円（大学食堂・フードコート型メニューのイメージ）",
    生協: "約340〜800円（売店おにぎり〜日替わり、館内で価格差あり）",
    カフェテリア:
      "約410〜990円（パン・ドリンクセット〜プレート、〜380円の軽食も）",
  },
};

/** @deprecated 互換用（早稲田キャンパス相当） */
export const MEAL_BUDGET_BANDS = MEAL_BUDGET_BANDS_BY_CAMPUS.waseda;

export function getMealBudgetBands(campusId) {
  return (
    MEAL_BUDGET_BANDS_BY_CAMPUS[campusId] ?? MEAL_BUDGET_BANDS_BY_CAMPUS.waseda
  );
}

/**
 * キャンパスごとの簡易マップ（viewBox 0–100 × 0–60）
 */
const LAYOUTS = {
  waseda: {
    buildings: [
      { id: "w1", label: "1号館", x: 18, y: 22, w: 14, h: 18 },
      { id: "w2", label: "2号館", x: 38, y: 18, w: 16, h: 22 },
      { id: "w3", label: "3号館", x: 62, y: 28, w: 14, h: 16 },
      { id: "w4", label: "理工", x: 22, y: 46, w: 20, h: 12 },
    ],
    eateries: [
      { id: "w-食堂", kind: "食堂", x: 52, y: 44 },
      { id: "w-生協", kind: "生協", x: 72, y: 36 },
      { id: "w-カフェ", kind: "カフェテリア", x: 34, y: 52 },
    ],
  },
  toyama: {
    buildings: [
      { id: "t1", label: "36号館", x: 24, y: 20, w: 18, h: 20 },
      { id: "t2", label: "37号館", x: 48, y: 24, w: 16, h: 18 },
      { id: "t3", label: "体育館", x: 68, y: 38, w: 14, h: 14 },
      { id: "t4", label: "アリーナ", x: 30, y: 46, w: 22, h: 10 },
    ],
    eateries: [
      { id: "t-食堂", kind: "食堂", x: 56, y: 48 },
      { id: "t-生協", kind: "生協", x: 40, y: 34 },
      { id: "t-カフェ", kind: "カフェテリア", x: 74, y: 22 },
    ],
  },
  nishiwaseda: {
    buildings: [
      { id: "n1", label: "51号館", x: 20, y: 26, w: 16, h: 18 },
      { id: "n2", label: "52号館", x: 42, y: 22, w: 18, h: 20 },
      { id: "n3", label: "53号館", x: 64, y: 30, w: 14, h: 16 },
      { id: "n4", label: "メディア棟", x: 28, y: 48, w: 20, h: 10 },
    ],
    eateries: [
      { id: "n-食堂", kind: "食堂", x: 50, y: 46 },
      { id: "n-生協", kind: "生協", x: 68, y: 40 },
      { id: "n-カフェ", kind: "カフェテリア", x: 36, y: 38 },
    ],
  },
  tokorozawa: {
    buildings: [
      { id: "k1", label: "東館", x: 22, y: 24, w: 18, h: 18 },
      { id: "k2", label: "西館", x: 46, y: 20, w: 16, h: 22 },
      { id: "k3", label: "中央", x: 66, y: 32, w: 14, h: 14 },
      { id: "k4", label: "図書館", x: 32, y: 46, w: 22, h: 12 },
    ],
    eateries: [
      { id: "k-食堂", kind: "食堂", x: 58, y: 48 },
      { id: "k-生協", kind: "生協", x: 74, y: 26 },
      { id: "k-カフェ", kind: "カフェテリア", x: 40, y: 36 },
    ],
  },
};

export function getCampusLayout(campusId) {
  return LAYOUTS[campusId] ?? LAYOUTS.waseda;
}

function roomCodes(seed, n) {
  const floors = [2, 3, 4, 5];
  const rooms = [];
  for (let i = 0; i < n; i++) {
    const f = floors[Math.floor(seededUnit(seed + i * 13) * floors.length)];
    const no = 10 + Math.floor(seededUnit(seed + i * 7) * 15);
    rooms.push(`${f}${no.toString().padStart(2, "0")}`);
  }
  return [...new Set(rooms)].slice(0, 8);
}

/**
 * 空き教室のモック（キャンパス・曜日 index・時限に応じて変化）
 */
export function getMockEmptyRooms(campusId, weekdayIndex, period) {
  const layout = getCampusLayout(campusId);
  const seedBase =
    campusId.split("").reduce((a, c) => a + c.charCodeAt(0), 0) +
    weekdayIndex * 31 +
    period * 17;

  return layout.buildings
    .map((b, i) => {
      const s = seedBase + i * 23;
      const u = seededUnit(s);
      if (u < 0.18) return null;
      const count = Math.min(6, 1 + Math.floor(seededUnit(s + 3) * 5));
      return {
        ...b,
        emptyRooms: roomCodes(s + period, count),
      };
    })
    .filter(Boolean);
}

/**
 * 混雑（静的モック・レガシー）
 */
export function getMockCrowdLevels(campusId) {
  const layout = getCampusLayout(campusId);
  const base = campusId.split("").reduce((a, c) => a + c.charCodeAt(0), 0);

  return layout.eateries.map((e, i) => {
    const level = 1 + Math.floor(seededUnit(base + i * 41 + 9) * 5);
    return {
      ...e,
      level,
      label: CROWD_LABELS[level],
    };
  });
}

/**
 * リアルタイム風：tickMs（経過時間）でレベルが変動するデモ混雑データ
 */
export function getLiveCrowdLevels(campusId, tickMs) {
  const layout = getCampusLayout(campusId);
  const base = campusId.split("").reduce((a, c) => a + c.charCodeAt(0), 0);

  return layout.eateries.map((e, i) => {
    const t = tickMs / 3500 + i * 1.7;
    const wave =
      seededUnit(base + i * 13 + Math.floor(tickMs / 4000)) * 0.55 +
      Math.sin(t) * 0.22 +
      0.35;
    let level = 1 + Math.floor(wave * 5);
    if (level < 1) level = 1;
    if (level > 5) level = 5;
    return {
      ...e,
      level,
      label: CROWD_LABELS[level],
    };
  });
}

/** 周辺バイト求人（マップピン・詳細はデモ） */
export const JOB_LIST = [
  {
    id: "jw1",
    campusId: "waseda",
    title: "キャンパス近くのカフェレジ",
    x: 10,
    y: 42,
    wage: "時給 1,180円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jw2",
    campusId: "waseda",
    title: "ファミレスホール（早稲田通り）",
    x: 88,
    y: 28,
    wage: "時給 1,220円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jw3",
    campusId: "waseda",
    title: "塾講師アシスタント",
    x: 46,
    y: 10,
    wage: "時給 1,350円",
    uniform: false,
    piercingAllowed: true,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jt1",
    campusId: "toyama",
    title: "コンビニ夜勤スタッフ",
    x: 14,
    y: 50,
    wage: "時給 1,160円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jt2",
    campusId: "toyama",
    title: "書店レジ・品出し",
    x: 82,
    y: 36,
    wage: "時給 1,140円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: true,
    tattooAllowed: false,
  },
  {
    id: "jt3",
    campusId: "toyama",
    title: "スポーツジム受付",
    x: 52,
    y: 14,
    wage: "時給 1,280円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jn1",
    campusId: "nishiwaseda",
    title: "コワーキングカフェ洗い場",
    x: 12,
    y: 30,
    wage: "時給 1,130円",
    uniform: false,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jn2",
    campusId: "nishiwaseda",
    title: "デザイン事務所データ入力",
    x: 78,
    y: 44,
    wage: "時給 1,300円",
    uniform: false,
    piercingAllowed: true,
    nailAllowed: true,
    tattooAllowed: false,
  },
  {
    id: "jn3",
    campusId: "nishiwaseda",
    title: "居酒屋ホール（西早エリア）",
    x: 48,
    y: 12,
    wage: "時給 1,250円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jk1",
    campusId: "tokorozawa",
    title: "イオンモールフードコート",
    x: 18,
    y: 38,
    wage: "時給 1,190円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jk2",
    campusId: "tokorozawa",
    title: "所沢駅前イベント販売",
    x: 86,
    y: 24,
    wage: "時給 1,400円",
    uniform: true,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
  {
    id: "jk3",
    campusId: "tokorozawa",
    title: "学習塾事務・電話対応",
    x: 54,
    y: 14,
    wage: "時給 1,210円",
    uniform: false,
    piercingAllowed: false,
    nailAllowed: false,
    tattooAllowed: false,
  },
];

export function getJobsForCampus(campusId) {
  return JOB_LIST.filter((j) => j.campusId === campusId);
}

/** @deprecated 旧カード用 — 求人マップでは JOB_LIST を使用 */
export const MOCK_JOBS = JOB_LIST.slice(0, 4).map((j, i) => ({
  id: j.id,
  title: j.title,
  campus: CAMPUSES.find((c) => c.id === j.campusId)?.name ?? "",
  wage: j.wage,
  tags: ["デモ"],
}));
