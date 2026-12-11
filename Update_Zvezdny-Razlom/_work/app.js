const D0 = [
    {
      id: "atk",
      name: "Атака",
      icon: "⚔️",
      color: "#ff5d73",
      desc: "Урон, скорострельность, криты",
    },
    {
      id: "def",
      name: "Защита",
      icon: "🛡️",
      color: "#4cc9f0",
      desc: "Корпус, щиты, ремонт",
    },
    {
      id: "eco",
      name: "Добыча",
      icon: "💎",
      color: "#ffd166",
      desc: "Осколки, опыт, удача",
    },
  ],
  be = (c) => `${Math.round(c * 100)}%`,
  Ns = [
    {
      id: "m_dmg",
      branch: "atk",
      name: "Плазменный заряд",
      icon: "💥",
      max: 25,
      base: 15,
      growth: 1.27,
      req: 0,
      per: 0.08,
      fmt: (c) => `+${be(c)} урона`,
    },
    {
      id: "m_rate",
      branch: "atk",
      name: "Разгон затвора",
      icon: "⚡",
      max: 20,
      base: 25,
      growth: 1.29,
      req: 0,
      per: 0.04,
      fmt: (c) => `+${be(c)} скорострельности`,
    },
    {
      id: "m_crit",
      branch: "atk",
      name: "Тактический прицел",
      icon: "🎯",
      max: 15,
      base: 45,
      growth: 1.3,
      req: 4,
      per: 0.02,
      fmt: (c) => `+${be(c)} шанс крита`,
    },
    {
      id: "m_critd",
      branch: "atk",
      name: "Резонатор",
      icon: "✴️",
      max: 15,
      base: 70,
      growth: 1.3,
      req: 8,
      per: 0.1,
      fmt: (c) => `+${be(c)} урон крита`,
    },
    {
      id: "m_gun",
      branch: "atk",
      name: "Второй ствол",
      icon: "🔫",
      max: 2,
      base: 600,
      growth: 5,
      req: 14,
      per: 1,
      fmt: (c) => `+${c} ствол на старте`,
    },
    {
      id: "m_hp",
      branch: "def",
      name: "Прочная обшивка",
      icon: "🧱",
      max: 25,
      base: 15,
      growth: 1.27,
      req: 0,
      per: 10,
      fmt: (c) => `+${c} макс. HP`,
    },
    {
      id: "m_regen",
      branch: "def",
      name: "Ремонтный дрон",
      icon: "🔧",
      max: 15,
      base: 40,
      growth: 1.3,
      req: 3,
      per: 0.15,
      fmt: (c) => `+${c.toFixed(2)} HP/с`,
    },
    {
      id: "m_armor",
      branch: "def",
      name: "Ионная броня",
      icon: "🛡️",
      max: 15,
      base: 55,
      growth: 1.3,
      req: 6,
      per: 0.02,
      fmt: (c) => `−${be(c)} получаемого урона`,
    },
    {
      id: "m_shield",
      branch: "def",
      name: "Силовое поле",
      icon: "🔵",
      max: 3,
      base: 350,
      growth: 3.2,
      req: 10,
      per: 1,
      fmt: (c) => `+${c} щит на старте`,
    },
    {
      id: "m_revive",
      branch: "def",
      name: "Феникс",
      icon: "🔥",
      max: 1,
      base: 1800,
      growth: 1,
      req: 16,
      per: 1,
      fmt: (c) => (c ? "1 воскрешение за забег" : "Нет воскрешения"),
    },
    {
      id: "m_shards",
      branch: "eco",
      name: "Мародёр",
      icon: "💰",
      max: 25,
      base: 20,
      growth: 1.27,
      req: 0,
      per: 0.07,
      fmt: (c) => `+${be(c)} осколков`,
    },
    {
      id: "m_xp",
      branch: "eco",
      name: "Наставник",
      icon: "📘",
      max: 20,
      base: 35,
      growth: 1.3,
      req: 3,
      per: 0.05,
      fmt: (c) => `+${be(c)} опыта`,
    },
    {
      id: "m_magnet",
      branch: "eco",
      name: "Гравитационный захват",
      icon: "🧲",
      max: 15,
      base: 30,
      growth: 1.28,
      req: 3,
      per: 0.08,
      fmt: (c) => `+${be(c)} радиус сбора`,
    },
    {
      id: "m_start",
      branch: "eco",
      name: "Ускоренный старт",
      icon: "🚀",
      max: 5,
      base: 220,
      growth: 2.3,
      req: 8,
      per: 1,
      fmt: (c) => `+${c} ур. на старте`,
    },
    {
      id: "m_luck",
      branch: "eco",
      name: "Удача",
      icon: "🍀",
      max: 10,
      base: 120,
      growth: 1.4,
      req: 12,
      per: 0.03,
      fmt: (c) => `+${be(c)} шанс редких карт`,
    },
  ],
  po = Object.fromEntries(Ns.map((c) => [c.id, c])),
  W0 = [
    {
      id: "c_dmg",
      name: "Сила предков",
      icon: "🔱",
      max: 20,
      base: 1,
      growth: 1.28,
      per: 0.12,
      fmt: (c) => `+${be(c)} урона`,
    },
    {
      id: "c_hp",
      name: "Живучесть",
      icon: "❤️",
      max: 20,
      base: 1,
      growth: 1.28,
      per: 0.12,
      fmt: (c) => `+${be(c)} макс. HP`,
    },
    {
      id: "c_shards",
      name: "Алчность",
      icon: "🪙",
      max: 20,
      base: 1,
      growth: 1.28,
      per: 0.2,
      fmt: (c) => `+${be(c)} осколков`,
    },
    {
      id: "c_xp",
      name: "Мудрость",
      icon: "🧠",
      max: 15,
      base: 1,
      growth: 1.3,
      per: 0.08,
      fmt: (c) => `+${be(c)} опыта`,
    },
    {
      id: "c_keep",
      name: "Сейф",
      icon: "🏦",
      max: 10,
      base: 2,
      growth: 1.35,
      per: 0.04,
      fmt: (c) => `${be(c)} осколков сохраняется`,
    },
    {
      id: "c_reroll",
      name: "Переброс",
      icon: "🎲",
      max: 3,
      base: 3,
      growth: 2,
      per: 1,
      fmt: (c) => `+${c} переброса карт за забег`,
    },
    {
      id: "c_choice",
      name: "Расширенный выбор",
      icon: "🃏",
      max: 1,
      base: 12,
      growth: 1,
      per: 1,
      fmt: (c) => (c ? "4 карты на выбор" : "3 карты на выбор"),
    },
  ],
  js = Object.fromEntries(W0.map((c) => [c.id, c]));
function F0(c, s) {
  return Math.round(c.base * Math.pow(c.growth, s));
}
function I0(c, s) {
  return Math.max(1, Math.ceil(c.base * Math.pow(c.growth, s)));
}
const As = [
    {
      id: "guardian",
      name: "Страж",
      desc: "Сбалансированный корабль. Хорош для старта.",
      hue: 195,
      hp: 1,
      dmg: 1,
      rate: 1,
      crit: 0,
      armor: 0,
      start: {},
      cost: {},
    },
    {
      id: "hawk",
      name: "Ястреб",
      desc: "Очень быстрая стрельба, но хрупкий корпус.",
      hue: 28,
      hp: 0.75,
      dmg: 0.88,
      rate: 1.4,
      crit: 0.05,
      armor: 0,
      start: {},
      cost: { shards: 700 },
    },
    {
      id: "titan",
      name: "Титан",
      desc: "Тяжёлая броня и мощные, но редкие выстрелы.",
      hue: 140,
      hp: 1.7,
      dmg: 1.45,
      rate: 0.78,
      crit: 0,
      armor: 0.1,
      start: {},
      cost: { shards: 3500 },
    },
    {
      id: "phantom",
      name: "Призрак",
      desc: "Криты и 2 орбитальных клинка с самого старта.",
      hue: 275,
      hp: 0.85,
      dmg: 1.05,
      rate: 1.05,
      crit: 0.14,
      armor: 0,
      start: { orbit: 2 },
      cost: { cores: 4 },
    },
    {
      id: "tesla",
      name: "Тесла",
      desc: "Стартует с цепной молнией. Любит толпы.",
      hue: 58,
      hp: 1,
      dmg: 0.95,
      rate: 1,
      crit: 0,
      armor: 0,
      start: { chain: 2 },
      cost: { cores: 8 },
    },
    {
      id: "herald",
      name: "Вестник",
      desc: "Начинает с ракетами и повышенным запасом HP.",
      hue: 335,
      hp: 1.15,
      dmg: 1,
      rate: 0.95,
      crit: 0.04,
      armor: 0.05,
      start: { missile: 2 },
      cost: { cores: 15 },
    },
  ],
  Es = Object.fromEntries(As.map((c) => [c.id, c])),
  Pa = (c) => ({
    enemyHp: 1,
    enemySpeed: 1,
    spawn: 1,
    xp: 1,
    shards: 1,
    playerHp: 1,
    playerDmg: 1,
    magnet: 1,
    rocks: 0,
    ...c,
  }),
  Pc = [
    Pa({
      id: "calm",
      name: "Тихий сектор",
      icon: "🌌",
      desc: "Без особенностей",
      weight: 2,
    }),
    Pa({
      id: "rain",
      name: "Метеоритный дождь",
      icon: "☄️",
      desc: "Много астероидов, больше опыта",
      weight: 1,
      rocks: 1,
      xp: 1.25,
    }),
    Pa({
      id: "gold",
      name: "Золотая лихорадка",
      icon: "💰",
      desc: "Осколков ×1.5, враги крепче",
      weight: 1,
      shards: 1.5,
      enemyHp: 1.25,
    }),
    Pa({
      id: "swarm",
      name: "Быстрый рой",
      icon: "🐝",
      desc: "Врагов больше и они быстрее, опыта ×1.3",
      weight: 1,
      enemySpeed: 1.2,
      spawn: 1.35,
      xp: 1.3,
    }),
    Pa({
      id: "brittle",
      name: "Хрупкий корпус",
      icon: "🔩",
      desc: "HP −30%, урон +35%",
      weight: 1,
      playerHp: 0.7,
      playerDmg: 1.35,
    }),
    Pa({
      id: "storm",
      name: "Магнитная буря",
      icon: "🧲",
      desc: "Радиус сбора ×2, враги крепче на 10%",
      weight: 1,
      magnet: 2,
      enemyHp: 1.1,
    }),
  ],
  oo = [
    { id: 0, name: "Обычная", mult: 1, color: "#9fb3c8" },
    { id: 1, name: "Редкая", mult: 1.6, color: "#4cc9f0" },
    { id: 2, name: "Эпическая", mult: 2.5, color: "#d67bff" },
  ],
  Ze = Math.round,
  P0 = [
    {
      id: "dmg",
      name: "Усиленные заряды",
      icon: "💥",
      cat: "atk",
      max: 10,
      weight: 10,
      desc: (c) => `+${Ze(12 * c)}% урона`,
      apply: (c, s) => {
        c.dmgMul *= 1 + 0.12 * s;
      },
    },
    {
      id: "rate",
      name: "Ускоритель",
      icon: "⚡",
      cat: "atk",
      max: 10,
      weight: 10,
      desc: (c) => `+${Ze(10 * c)}% скорострельности`,
      apply: (c, s) => {
        c.rateMul *= 1 + 0.1 * s;
      },
    },
    {
      id: "gun",
      name: "Дополнительный ствол",
      icon: "🔫",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 6,
      desc: () => "+1 снаряд за выстрел",
      apply: (c) => {
        c.guns += 1;
      },
    },
    {
      id: "pierce",
      name: "Бронебойные",
      icon: "🏹",
      cat: "atk",
      max: 4,
      fixed: !0,
      weight: 6,
      desc: () => "Пули пробивают +1 врага",
      apply: (c) => {
        c.pierce += 1;
      },
    },
    {
      id: "crit",
      name: "Меткость",
      icon: "🎯",
      cat: "atk",
      max: 6,
      weight: 7,
      desc: (c) => `+${Ze(7 * c)}% шанс крита`,
      apply: (c, s) => {
        c.crit += 0.07 * s;
      },
    },
    {
      id: "critd",
      name: "Смертельный удар",
      icon: "☠️",
      cat: "atk",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(25 * c)}% урон крита`,
      apply: (c, s) => {
        c.critMul += 0.25 * s;
      },
    },
    {
      id: "missile",
      name: "Рой ракет",
      icon: "🚀",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 6,
      desc: (c, s) =>
        `Залп ${s + 1} ракет каждые ${(3.4 - 0.3 * s).toFixed(1)}с`,
      apply: (c, s, o) => {
        c.missile = o;
      },
    },
    {
      id: "chain",
      name: "Цепная молния",
      icon: "🌩️",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 6,
      desc: (c, s) => `Молния: ${Ze(15 + 7 * s)}% шанс, ${s + 1} прыжков`,
      apply: (c, s, o) => {
        c.chain = o;
      },
    },
    {
      id: "orbit",
      name: "Орбитальные клинки",
      icon: "🌀",
      cat: "atk",
      max: 6,
      fixed: !0,
      weight: 6,
      desc: (c, s) => `Клинков вокруг корабля: ${s}`,
      apply: (c, s, o) => {
        c.orbit = o;
      },
    },
    {
      id: "nova",
      name: "Импульс",
      icon: "🌟",
      cat: "atk",
      max: 5,
      fixed: !0,
      weight: 5,
      desc: (c, s) =>
        `Взрыв каждые ${(7.5 - 0.8 * s).toFixed(1)}с, чистит снаряды`,
      apply: (c, s, o) => {
        c.nova = o;
      },
    },
    {
      id: "slow",
      name: "Криопули",
      icon: "❄️",
      cat: "atk",
      max: 3,
      fixed: !0,
      weight: 5,
      desc: (c, s) => `Пули замедляют врагов на ${20 * s}%`,
      apply: (c, s, o) => {
        c.slow = o;
      },
    },
    {
      id: "explode",
      name: "Взрывчатка",
      icon: "🧨",
      cat: "atk",
      max: 4,
      fixed: !0,
      weight: 5,
      desc: (c, s) => `Пули взрываются (радиус ${45 + 10 * s})`,
      apply: (c, s, o) => {
        c.explode = o;
      },
    },
    {
      id: "hp",
      name: "Бронепластина",
      icon: "❤️",
      cat: "def",
      max: 8,
      weight: 9,
      desc: (c) => `+${Ze(20 * c)} макс. HP и лечение`,
      apply: (c, s) => {
        const o = Ze(20 * s);
        ((c.maxHp += o), (c.hp = Math.min(c.maxHp, c.hp + o)));
      },
    },
    {
      id: "regen",
      name: "Наноремонт",
      icon: "🩹",
      cat: "def",
      max: 6,
      weight: 6,
      desc: (c) => `+${(0.7 * c).toFixed(1)} HP/с`,
      apply: (c, s) => {
        c.regen += 0.7 * s;
      },
    },
    {
      id: "shield",
      name: "Энергощит",
      icon: "🔵",
      cat: "def",
      max: 4,
      fixed: !0,
      weight: 6,
      desc: () => "+1 щит (блок удара, восстанавливается)",
      apply: (c) => {
        ((c.shieldMax += 1), (c.shields += 1));
      },
    },
    {
      id: "armor",
      name: "Укрепление",
      icon: "🛡️",
      cat: "def",
      max: 6,
      weight: 6,
      desc: (c) => `−${Ze(6 * c)}% получаемого урона`,
      apply: (c, s) => {
        c.armor = Math.min(0.75, c.armor + 0.06 * s);
      },
    },
    {
      id: "vamp",
      name: "Вампиризм",
      icon: "🩸",
      cat: "def",
      max: 5,
      weight: 5,
      desc: (c) => `+${(0.3 * c).toFixed(1)} HP за убийство`,
      apply: (c, s) => {
        c.vamp += 0.3 * s;
      },
    },
    {
      id: "heal",
      name: "Аптечка",
      icon: "💊",
      cat: "def",
      max: 999,
      fixed: !0,
      weight: 4,
      desc: () => "Восстановить 40% HP",
      apply: (c) => {
        c.hp = Math.min(c.maxHp, c.hp + c.maxHp * 0.4);
      },
    },
    {
      id: "magnet",
      name: "Магнит",
      icon: "🧲",
      cat: "tech",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(35 * c)}% радиус сбора`,
      apply: (c, s) => {
        c.magnet *= 1 + 0.35 * s;
      },
    },
    {
      id: "xp",
      name: "Обучение",
      icon: "📘",
      cat: "tech",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(12 * c)}% опыта`,
      apply: (c, s) => {
        c.xpMul *= 1 + 0.12 * s;
      },
    },
    {
      id: "loot",
      name: "Сборщик",
      icon: "💎",
      cat: "tech",
      max: 5,
      weight: 6,
      desc: (c) => `+${Ze(15 * c)}% осколков`,
      apply: (c, s) => {
        c.shardMul *= 1 + 0.15 * s;
      },
    },
  ],
  ha = Object.fromEntries(P0.map((c) => [c.id, c])),
  ay = { atk: "#ff5d73", def: "#4cc9f0", tech: "#ffd166" },
  ny = { atk: "Оружие", def: "Защита", tech: "Тех" },
  th = "zvezdny-razlom-save-v1",
  eh = "zvezdny-razlom",
  lh = 1;
function xo() {
  return {
    shards: 0,
    cores: 0,
    meta: {},
    perks: {},
    ships: ["guardian"],
    ship: "guardian",
    diff: 1,
    maxDiff: 1,
    rebirths: 0,
    cycleBest: 0,
    bestWave: 0,
    stats: { runs: 0, kills: 0, bosses: 0, time: 0, shardsTotal: 0 },
    settings: { sound: !0, vibe: !0, quality: 0 },
    savedAt: Date.now(),
  };
}
const oe = (c, s, o = 0, u = 1e15) => {
  const f = typeof c == "number" && Number.isFinite(c) ? c : s;
  return Math.min(u, Math.max(o, f));
};
function R0(c, s) {
  const o = {};
  if (c && typeof c == "object")
    for (const [u, f] of Object.entries(c)) {
      const d = s[u];
      d && (o[u] = Math.floor(oe(f, 0, 0, d.max)));
    }
  return o;
}
function ah(c) {
  if (!c || typeof c != "object") return null;
  const s = c,
    o = xo(),
    u = Array.isArray(s.ships)
      ? s.ships.filter((b) => typeof b == "string" && Es[b])
      : [];
  u.includes("guardian") || u.unshift("guardian");
  const f =
      typeof s.ship == "string" && u.includes(s.ship) ? s.ship : "guardian",
    d = Math.floor(oe(s.maxDiff, 1, 1, 10)),
    y = s.stats && typeof s.stats == "object" ? s.stats : {},
    h = s.settings && typeof s.settings == "object" ? s.settings : {};
  return {
    shards: Math.floor(oe(s.shards, 0)),
    cores: Math.floor(oe(s.cores, 0)),
    meta: R0(s.meta, po),
    perks: R0(s.perks, js),
    ships: Array.from(new Set(u)),
    ship: f,
    diff: Math.floor(oe(s.diff, 1, 1, d)),
    maxDiff: d,
    rebirths: Math.floor(oe(s.rebirths, 0)),
    cycleBest: Math.floor(oe(s.cycleBest, 0, 0, 9999)),
    bestWave: Math.floor(oe(s.bestWave, 0, 0, 9999)),
    stats: {
      runs: Math.floor(oe(y.runs, 0)),
      kills: Math.floor(oe(y.kills, 0)),
      bosses: Math.floor(oe(y.bosses, 0)),
      time: Math.floor(oe(y.time, 0)),
      shardsTotal: Math.floor(oe(y.shardsTotal, 0)),
    },
    settings: {
      sound: h.sound !== !1,
      vibe: h.vibe !== !1,
      quality: Math.floor(oe(h.quality, 0, 0, 2)),
    },
    savedAt: oe(s.savedAt, o.savedAt),
  };
}
function iy() {
  try {
    const c = localStorage.getItem(th);
    if (c) {
      const s = ah(JSON.parse(c));
      if (s) return s;
    }
  } catch {}
  return xo();
}
function H0(c) {
  try {
    localStorage.setItem(th, JSON.stringify({ ...c, savedAt: Date.now() }));
  } catch {}
}
function nh(c) {
  let s = 2166136261;
  for (let o = 0; o < c.length; o++)
    ((s ^= c.charCodeAt(o)), (s = Math.imul(s, 16777619)));
  return (s >>> 0).toString(16);
}
function sy(c) {
  const s = JSON.stringify({ ...c, savedAt: Date.now() }),
    o = JSON.stringify(
      { game: eh, version: lh, sum: nh(s), data: JSON.parse(s) },
      null,
      1,
    ),
    u = new Date(),
    f = (v) => String(v).padStart(2, "0"),
    d = `zvezdny-razlom_${u.getFullYear()}-${f(u.getMonth() + 1)}-${f(u.getDate())}_${f(u.getHours())}-${f(u.getMinutes())}.json`,
    y = new Blob([o], { type: "application/json" }),
    h = URL.createObjectURL(y),
    b = document.createElement("a");
  return (
    (b.href = h),
    (b.download = d),
    document.body.appendChild(b),
    b.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(h), b.remove());
    }, 1500),
    d
  );
}
async function uy(c) {
  if (c.size > 2e6) throw new Error("Файл слишком большой");
  const s = await c.text();
  let o;
  try {
    o = JSON.parse(s);
  } catch {
    throw new Error("Файл не является сохранением (ошибка чтения)");
  }
  if (!o || o.game !== eh || !o.data)
    throw new Error("Это не файл сохранения «Звёздного разлома»");
  if (typeof o.version == "number" && o.version > lh)
    throw new Error("Сохранение создано в более новой версии игры");
  if (o.sum !== nh(JSON.stringify(o.data)))
    throw new Error("Файл повреждён или изменён");
  const u = ah(o.data);
  if (!u) throw new Error("Данные сохранения некорректны");
  return u;
}
class cy {
  ctx = null;
  master = null;
  noise = null;
  enabled = !0;
  last = {};
  pitch = 0;
  pitchT = 0;
  unlock() {
    if (this.enabled)
      try {
        if (!this.ctx) {
          const s = window.AudioContext || window.webkitAudioContext;
          if (!s) return;
          ((this.ctx = new s()),
            (this.master = this.ctx.createGain()),
            (this.master.gain.value = 0.35),
            this.master.connect(this.ctx.destination));
          const o = this.ctx.sampleRate * 0.5;
          this.noise = this.ctx.createBuffer(1, o, this.ctx.sampleRate);
          const u = this.noise.getChannelData(0);
          for (let f = 0; f < o; f++) u[f] = Math.random() * 2 - 1;
        }
        this.ctx.state === "suspended" && this.ctx.resume();
      } catch {}
  }
  tone(s, o, u, f, d, y = 0) {
    const h = this.ctx;
    if (!h || !this.master) return;
    const b = h.currentTime + y,
      v = h.createOscillator(),
      g = h.createGain();
    ((v.type = s),
      v.frequency.setValueAtTime(o, b),
      v.frequency.exponentialRampToValueAtTime(Math.max(20, u), b + f),
      g.gain.setValueAtTime(d, b),
      g.gain.exponentialRampToValueAtTime(1e-4, b + f),
      v.connect(g).connect(this.master),
      v.start(b),
      v.stop(b + f + 0.02));
  }
  burst(s, o, u) {
    const f = this.ctx;
    if (!f || !this.master || !this.noise) return;
    const d = f.currentTime,
      y = f.createBufferSource();
    y.buffer = this.noise;
    const h = f.createBiquadFilter();
    ((h.type = "lowpass"),
      h.frequency.setValueAtTime(u, d),
      h.frequency.exponentialRampToValueAtTime(80, d + s));
    const b = f.createGain();
    (b.gain.setValueAtTime(o, d),
      b.gain.exponentialRampToValueAtTime(1e-4, d + s),
      y.connect(h).connect(b).connect(this.master),
      y.start(d),
      y.stop(d + s + 0.02));
  }
  play(s) {
    if (!this.enabled || !this.ctx) return;
    const o = performance.now(),
      u = {
        hit: 45,
        boom: 60,
        pick: 40,
        level: 200,
        hurt: 150,
        boss: 500,
        nova: 200,
        click: 40,
        shoot: 90,
        wave: 400,
        coin: 50,
      };
    if (!(o - (this.last[s] || 0) < u[s]))
      switch (((this.last[s] = o), s)) {
        case "hit":
          this.tone("square", 260, 120, 0.05, 0.05);
          break;
        case "shoot":
          this.tone("sawtooth", 700, 300, 0.06, 0.025);
          break;
        case "boom":
          (this.burst(0.28, 0.35, 1800), this.tone("sine", 140, 40, 0.25, 0.3));
          break;
        case "pick": {
          (o - this.pitchT > 300 && (this.pitch = 0),
            (this.pitchT = o),
            (this.pitch = Math.min(this.pitch + 1, 10)),
            this.tone(
              "triangle",
              600 + this.pitch * 55,
              900 + this.pitch * 60,
              0.08,
              0.09,
            ));
          break;
        }
        case "coin":
          (this.tone("square", 988, 1318, 0.1, 0.05),
            this.tone("square", 1318, 1318, 0.12, 0.05, 0.07));
          break;
        case "level":
          [523, 659, 784, 1047].forEach((f, d) =>
            this.tone("triangle", f, f * 1.01, 0.18, 0.18, d * 0.07),
          );
          break;
        case "hurt":
          (this.tone("sawtooth", 220, 55, 0.3, 0.25),
            this.burst(0.2, 0.25, 900));
          break;
        case "boss":
          (this.tone("sawtooth", 90, 60, 0.9, 0.3),
            this.tone("square", 135, 90, 0.9, 0.15));
          break;
        case "nova":
          (this.tone("sine", 220, 880, 0.35, 0.25), this.burst(0.35, 0.2, 3e3));
          break;
        case "wave":
          this.tone("triangle", 330, 495, 0.25, 0.12);
          break;
        case "click":
          this.tone("triangle", 520, 700, 0.06, 0.12);
          break;
      }
  }
}
const gt = new cy();
function ih(c) {
  var s,
    o,
    u = "";
  if (typeof c == "string" || typeof c == "number") u += c;
  else if (typeof c == "object")
    if (Array.isArray(c)) {
      var f = c.length;
      for (s = 0; s < f; s++)
        c[s] && (o = ih(c[s])) && (u && (u += " "), (u += o));
    } else for (o in c) c[o] && (u && (u += " "), (u += o));
  return u;
}
function oy() {
  for (var c, s, o = 0, u = "", f = arguments.length; o < f; o++)
    (c = arguments[o]) && (s = ih(c)) && (u && (u += " "), (u += s));
  return u;
}
const fy = (c, s) => {
    const o = new Array(c.length + s.length);
    for (let u = 0; u < c.length; u++) o[u] = c[u];
    for (let u = 0; u < s.length; u++) o[c.length + u] = s[u];
    return o;
  },
  ry = (c, s) => ({ classGroupId: c, validator: s }),
  sh = (c = new Map(), s = null, o) => ({
    nextPart: c,
    validators: s,
    classGroupId: o,
  }),
  _s = "-",
  U0 = [],
  dy = "arbitrary..",
  hy = (c) => {
    const s = yy(c),
      { conflictingClassGroups: o, conflictingClassGroupModifiers: u } = c;
    return {
      getClassGroupId: (y) => {
        if (y.startsWith("[") && y.endsWith("]")) return my(y);
        const h = y.split(_s),
          b = h[0] === "" && h.length > 1 ? 1 : 0;
        return uh(h, b, s);
      },
      getConflictingClassGroupIds: (y, h) => {
        if (h) {
          const b = u[y],
            v = o[y];
          return b ? (v ? fy(v, b) : b) : v || U0;
        }
        return o[y] || U0;
      },
    };
  },
  uh = (c, s, o) => {
    if (c.length - s === 0) return o.classGroupId;
    const f = c[s],
      d = o.nextPart.get(f);
    if (d) {
      const v = uh(c, s + 1, d);
      if (v) return v;
    }
    const y = o.validators;
    if (y === null) return;
    const h = s === 0 ? c.join(_s) : c.slice(s).join(_s),
      b = y.length;
    for (let v = 0; v < b; v++) {
      const g = y[v];
      if (g.validator(h)) return g.classGroupId;
    }
  },
  my = (c) =>
    c.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const s = c.slice(1, -1),
            o = s.indexOf(":"),
            u = s.slice(0, o);
          return u ? dy + u : void 0;
        })(),
  yy = (c) => {
    const { theme: s, classGroups: o } = c;
    return vy(o, s);
  },
  vy = (c, s) => {
    const o = sh();
    for (const u in c) {
      const f = c[u];
      go(f, o, u, s);
    }
    return o;
  },
  go = (c, s, o, u) => {
    const f = c.length;
    for (let d = 0; d < f; d++) {
      const y = c[d];
      by(y, s, o, u);
    }
  },
  by = (c, s, o, u) => {
    if (typeof c == "string") {
      py(c, s, o);
      return;
    }
    if (typeof c == "function") {
      xy(c, s, o, u);
      return;
    }
    gy(c, s, o, u);
  },
  py = (c, s, o) => {
    const u = c === "" ? s : ch(s, c);
    u.classGroupId = o;
  },
  xy = (c, s, o, u) => {
    if (Sy(c)) {
      go(c(u), s, o, u);
      return;
    }
    (s.validators === null && (s.validators = []), s.validators.push(ry(o, c)));
  },
  gy = (c, s, o, u) => {
    const f = Object.entries(c),
      d = f.length;
    for (let y = 0; y < d; y++) {
      const [h, b] = f[y];
      go(b, ch(s, h), o, u);
    }
  },
  ch = (c, s) => {
    let o = c;
    const u = s.split(_s),
      f = u.length;
    for (let d = 0; d < f; d++) {
      const y = u[d];
      let h = o.nextPart.get(y);
      (h || ((h = sh()), o.nextPart.set(y, h)), (o = h));
    }
    return o;
  },
  Sy = (c) => "isThemeGetter" in c && c.isThemeGetter === !0,
  My = (c) => {
    if (c < 1) return { get: () => {}, set: () => {} };
    let s = 0,
      o = Object.create(null),
      u = Object.create(null);
    const f = (d, y) => {
      ((o[d] = y), s++, s > c && ((s = 0), (u = o), (o = Object.create(null))));
    };
    return {
      get(d) {
        let y = o[d];
        if (y !== void 0) return y;
        if ((y = u[d]) !== void 0) return (f(d, y), y);
      },
      set(d, y) {
        d in o ? (o[d] = y) : f(d, y);
      },
    };
  },
  fo = "!",
  k0 = ":",
  Ty = [],
  B0 = (c, s, o, u, f) => ({
    modifiers: c,
    hasImportantModifier: s,
    baseClassName: o,
    maybePostfixModifierPosition: u,
    isExternal: f,
  }),
  zy = (c) => {
    const { prefix: s, experimentalParseClassName: o } = c;
    let u = (f) => {
      const d = [];
      let y = 0,
        h = 0,
        b = 0,
        v;
      const g = f.length;
      for (let ht = 0; ht < g; ht++) {
        const At = f[ht];
        if (y === 0 && h === 0) {
          if (At === k0) {
            (d.push(f.slice(b, ht)), (b = ht + 1));
            continue;
          }
          if (At === "/") {
            v = ht;
            continue;
          }
        }
        At === "["
          ? y++
          : At === "]"
            ? y--
            : At === "("
              ? h++
              : At === ")" && h--;
      }
      const _ = d.length === 0 ? f : f.slice(b);
      let U = _,
        q = !1;
      _.endsWith(fo)
        ? ((U = _.slice(0, -1)), (q = !0))
        : _.startsWith(fo) && ((U = _.slice(1)), (q = !0));
      const V = v && v > b ? v - b : void 0;
      return B0(d, q, U, V);
    };
    if (s) {
      const f = s + k0,
        d = u;
      u = (y) =>
        y.startsWith(f) ? d(y.slice(f.length)) : B0(Ty, !1, y, void 0, !0);
    }
    if (o) {
      const f = u;
      u = (d) => o({ className: d, parseClassName: f });
    }
    return u;
  },
  Ay = (c) => {
    const s = new Map();
    return (
      c.orderSensitiveModifiers.forEach((o, u) => {
        s.set(o, 1e6 + u);
      }),
      (o) => {
        const u = [];
        let f = [];
        for (let d = 0; d < o.length; d++) {
          const y = o[d],
            h = y[0] === "[",
            b = s.has(y);
          h || b
            ? (f.length > 0 && (f.sort(), u.push(...f), (f = [])), u.push(y))
            : f.push(y);
        }
        return (f.length > 0 && (f.sort(), u.push(...f)), u);
      }
    );
  },
  Ey = (c) => ({
    cache: My(c.cacheSize),
    parseClassName: zy(c),
    sortModifiers: Ay(c),
    ...hy(c),
  }),
  _y = /\s+/,
  Ny = (c, s) => {
    const {
        parseClassName: o,
        getClassGroupId: u,
        getConflictingClassGroupIds: f,
        sortModifiers: d,
      } = s,
      y = [],
      h = c.trim().split(_y);
    let b = "";
    for (let v = h.length - 1; v >= 0; v -= 1) {
      const g = h[v],
        {
          isExternal: _,
          modifiers: U,
          hasImportantModifier: q,
          baseClassName: V,
          maybePostfixModifierPosition: ht,
        } = o(g);
      if (_) {
        b = g + (b.length > 0 ? " " + b : b);
        continue;
      }
      let At = !!ht,
        F = u(At ? V.substring(0, ht) : V);
      if (!F) {
        if (!At) {
          b = g + (b.length > 0 ? " " + b : b);
          continue;
        }
        if (((F = u(V)), !F)) {
          b = g + (b.length > 0 ? " " + b : b);
          continue;
        }
        At = !1;
      }
      const kt = U.length === 0 ? "" : U.length === 1 ? U[0] : d(U).join(":"),
        rt = q ? kt + fo : kt,
        mt = rt + F;
      if (y.indexOf(mt) > -1) continue;
      y.push(mt);
      const dt = f(F, At);
      for (let Ot = 0; Ot < dt.length; ++Ot) {
        const tt = dt[Ot];
        y.push(rt + tt);
      }
      b = g + (b.length > 0 ? " " + b : b);
    }
    return b;
  },
  jy = (...c) => {
    let s = 0,
      o,
      u,
      f = "";
    for (; s < c.length;)
      (o = c[s++]) && (u = oh(o)) && (f && (f += " "), (f += u));
    return f;
  },
  oh = (c) => {
    if (typeof c == "string") return c;
    let s,
      o = "";
    for (let u = 0; u < c.length; u++)
      c[u] && (s = oh(c[u])) && (o && (o += " "), (o += s));
    return o;
  },
  wy = (c, ...s) => {
    let o, u, f, d;
    const y = (b) => {
        const v = s.reduce((g, _) => _(g), c());
        return (
          (o = Ey(v)),
          (u = o.cache.get),
          (f = o.cache.set),
          (d = h),
          h(b)
        );
      },
      h = (b) => {
        const v = u(b);
        if (v) return v;
        const g = Ny(b, o);
        return (f(b, g), g);
      };
    return ((d = y), (...b) => d(jy(...b)));
  },
  Cy = [],
  $t = (c) => {
    const s = (o) => o[c] || Cy;
    return ((s.isThemeGetter = !0), s);
  },
  fh = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  rh = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  Oy = /^\d+\/\d+$/,
  Dy = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  Ry =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  Hy = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  Uy = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  ky =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  tn = (c) => Oy.test(c),
  it = (c) => !!c && !Number.isNaN(Number(c)),
  Xl = (c) => !!c && Number.isInteger(Number(c)),
  to = (c) => c.endsWith("%") && it(c.slice(0, -1)),
  yl = (c) => Dy.test(c),
  By = () => !0,
  qy = (c) => Ry.test(c) && !Hy.test(c),
  dh = () => !1,
  Gy = (c) => Uy.test(c),
  Yy = (c) => ky.test(c),
  Ly = (c) => !Y(c) && !L(c),
  Xy = (c) => nn(c, yh, dh),
  Y = (c) => fh.test(c),
  fa = (c) => nn(c, vh, qy),
  eo = (c) => nn(c, Jy, it),
  q0 = (c) => nn(c, hh, dh),
  Qy = (c) => nn(c, mh, Yy),
  Ss = (c) => nn(c, bh, Gy),
  L = (c) => rh.test(c),
  ei = (c) => sn(c, vh),
  Zy = (c) => sn(c, $y),
  G0 = (c) => sn(c, hh),
  Vy = (c) => sn(c, yh),
  Ky = (c) => sn(c, mh),
  Ms = (c) => sn(c, bh, !0),
  nn = (c, s, o) => {
    const u = fh.exec(c);
    return u ? (u[1] ? s(u[1]) : o(u[2])) : !1;
  },
  sn = (c, s, o = !1) => {
    const u = rh.exec(c);
    return u ? (u[1] ? s(u[1]) : o) : !1;
  },
  hh = (c) => c === "position" || c === "percentage",
  mh = (c) => c === "image" || c === "url",
  yh = (c) => c === "length" || c === "size" || c === "bg-size",
  vh = (c) => c === "length",
  Jy = (c) => c === "number",
  $y = (c) => c === "family-name",
  bh = (c) => c === "shadow",
  Wy = () => {
    const c = $t("color"),
      s = $t("font"),
      o = $t("text"),
      u = $t("font-weight"),
      f = $t("tracking"),
      d = $t("leading"),
      y = $t("breakpoint"),
      h = $t("container"),
      b = $t("spacing"),
      v = $t("radius"),
      g = $t("shadow"),
      _ = $t("inset-shadow"),
      U = $t("text-shadow"),
      q = $t("drop-shadow"),
      V = $t("blur"),
      ht = $t("perspective"),
      At = $t("aspect"),
      F = $t("ease"),
      kt = $t("animate"),
      rt = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      mt = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      dt = () => [...mt(), L, Y],
      Ot = () => ["auto", "hidden", "clip", "visible", "scroll"],
      tt = () => ["auto", "contain", "none"],
      Q = () => [L, Y, b],
      lt = () => [tn, "full", "auto", ...Q()],
      ue = () => [Xl, "none", "subgrid", L, Y],
      jt = () => ["auto", { span: ["full", Xl, L, Y] }, Xl, L, Y],
      St = () => [Xl, "auto", L, Y],
      Ft = () => ["auto", "min", "max", "fr", L, Y],
      Ht = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      Lt = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      j = () => ["auto", ...Q()],
      k = () => [
        tn,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...Q(),
      ],
      R = () => [c, L, Y],
      bt = () => [...mt(), G0, q0, { position: [L, Y] }],
      xt = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      M = () => ["auto", "cover", "contain", Vy, Xy, { size: [L, Y] }],
      O = () => [to, ei, fa],
      H = () => ["", "none", "full", v, L, Y],
      B = () => ["", it, ei, fa],
      W = () => ["solid", "dashed", "dotted", "double"],
      nt = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      $ = () => [it, to, G0, q0],
      It = () => ["", "none", V, L, Y],
      Ct = () => ["none", it, L, Y],
      Ve = () => ["none", it, L, Y],
      vl = () => [it, L, Y],
      bl = () => [tn, "full", ...Q()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [yl],
        breakpoint: [yl],
        color: [By],
        container: [yl],
        "drop-shadow": [yl],
        ease: ["in", "out", "in-out"],
        font: [Ly],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [yl],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [yl],
        shadow: [yl],
        spacing: ["px", it],
        text: [yl],
        "text-shadow": [yl],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", tn, Y, L, At] }],
        container: ["container"],
        columns: [{ columns: [it, Y, L, h] }],
        "break-after": [{ "break-after": rt() }],
        "break-before": [{ "break-before": rt() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: dt() }],
        overflow: [{ overflow: Ot() }],
        "overflow-x": [{ "overflow-x": Ot() }],
        "overflow-y": [{ "overflow-y": Ot() }],
        overscroll: [{ overscroll: tt() }],
        "overscroll-x": [{ "overscroll-x": tt() }],
        "overscroll-y": [{ "overscroll-y": tt() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: lt() }],
        "inset-x": [{ "inset-x": lt() }],
        "inset-y": [{ "inset-y": lt() }],
        start: [{ start: lt() }],
        end: [{ end: lt() }],
        top: [{ top: lt() }],
        right: [{ right: lt() }],
        bottom: [{ bottom: lt() }],
        left: [{ left: lt() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Xl, "auto", L, Y] }],
        basis: [{ basis: [tn, "full", "auto", h, ...Q()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [it, tn, "auto", "initial", "none", Y] }],
        grow: [{ grow: ["", it, L, Y] }],
        shrink: [{ shrink: ["", it, L, Y] }],
        order: [{ order: [Xl, "first", "last", "none", L, Y] }],
        "grid-cols": [{ "grid-cols": ue() }],
        "col-start-end": [{ col: jt() }],
        "col-start": [{ "col-start": St() }],
        "col-end": [{ "col-end": St() }],
        "grid-rows": [{ "grid-rows": ue() }],
        "row-start-end": [{ row: jt() }],
        "row-start": [{ "row-start": St() }],
        "row-end": [{ "row-end": St() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": Ft() }],
        "auto-rows": [{ "auto-rows": Ft() }],
        gap: [{ gap: Q() }],
        "gap-x": [{ "gap-x": Q() }],
        "gap-y": [{ "gap-y": Q() }],
        "justify-content": [{ justify: [...Ht(), "normal"] }],
        "justify-items": [{ "justify-items": [...Lt(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...Lt()] }],
        "align-content": [{ content: ["normal", ...Ht()] }],
        "align-items": [{ items: [...Lt(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...Lt(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": Ht() }],
        "place-items": [{ "place-items": [...Lt(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...Lt()] }],
        p: [{ p: Q() }],
        px: [{ px: Q() }],
        py: [{ py: Q() }],
        ps: [{ ps: Q() }],
        pe: [{ pe: Q() }],
        pt: [{ pt: Q() }],
        pr: [{ pr: Q() }],
        pb: [{ pb: Q() }],
        pl: [{ pl: Q() }],
        m: [{ m: j() }],
        mx: [{ mx: j() }],
        my: [{ my: j() }],
        ms: [{ ms: j() }],
        me: [{ me: j() }],
        mt: [{ mt: j() }],
        mr: [{ mr: j() }],
        mb: [{ mb: j() }],
        ml: [{ ml: j() }],
        "space-x": [{ "space-x": Q() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": Q() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: k() }],
        w: [{ w: [h, "screen", ...k()] }],
        "min-w": [{ "min-w": [h, "screen", "none", ...k()] }],
        "max-w": [
          { "max-w": [h, "screen", "none", "prose", { screen: [y] }, ...k()] },
        ],
        h: [{ h: ["screen", "lh", ...k()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...k()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...k()] }],
        "font-size": [{ text: ["base", o, ei, fa] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [u, L, eo] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              to,
              Y,
            ],
          },
        ],
        "font-family": [{ font: [Zy, Y, s] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [f, L, Y] }],
        "line-clamp": [{ "line-clamp": [it, "none", L, eo] }],
        leading: [{ leading: [d, ...Q()] }],
        "list-image": [{ "list-image": ["none", L, Y] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", L, Y] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: R() }],
        "text-color": [{ text: R() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...W(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [it, "from-font", "auto", L, fa] },
        ],
        "text-decoration-color": [{ decoration: R() }],
        "underline-offset": [{ "underline-offset": [it, "auto", L, Y] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: Q() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              L,
              Y,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", L, Y] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: bt() }],
        "bg-repeat": [{ bg: xt() }],
        "bg-size": [{ bg: M() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Xl,
                  L,
                  Y,
                ],
                radial: ["", L, Y],
                conic: [Xl, L, Y],
              },
              Ky,
              Qy,
            ],
          },
        ],
        "bg-color": [{ bg: R() }],
        "gradient-from-pos": [{ from: O() }],
        "gradient-via-pos": [{ via: O() }],
        "gradient-to-pos": [{ to: O() }],
        "gradient-from": [{ from: R() }],
        "gradient-via": [{ via: R() }],
        "gradient-to": [{ to: R() }],
        rounded: [{ rounded: H() }],
        "rounded-s": [{ "rounded-s": H() }],
        "rounded-e": [{ "rounded-e": H() }],
        "rounded-t": [{ "rounded-t": H() }],
        "rounded-r": [{ "rounded-r": H() }],
        "rounded-b": [{ "rounded-b": H() }],
        "rounded-l": [{ "rounded-l": H() }],
        "rounded-ss": [{ "rounded-ss": H() }],
        "rounded-se": [{ "rounded-se": H() }],
        "rounded-ee": [{ "rounded-ee": H() }],
        "rounded-es": [{ "rounded-es": H() }],
        "rounded-tl": [{ "rounded-tl": H() }],
        "rounded-tr": [{ "rounded-tr": H() }],
        "rounded-br": [{ "rounded-br": H() }],
        "rounded-bl": [{ "rounded-bl": H() }],
        "border-w": [{ border: B() }],
        "border-w-x": [{ "border-x": B() }],
        "border-w-y": [{ "border-y": B() }],
        "border-w-s": [{ "border-s": B() }],
        "border-w-e": [{ "border-e": B() }],
        "border-w-t": [{ "border-t": B() }],
        "border-w-r": [{ "border-r": B() }],
        "border-w-b": [{ "border-b": B() }],
        "border-w-l": [{ "border-l": B() }],
        "divide-x": [{ "divide-x": B() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": B() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...W(), "hidden", "none"] }],
        "divide-style": [{ divide: [...W(), "hidden", "none"] }],
        "border-color": [{ border: R() }],
        "border-color-x": [{ "border-x": R() }],
        "border-color-y": [{ "border-y": R() }],
        "border-color-s": [{ "border-s": R() }],
        "border-color-e": [{ "border-e": R() }],
        "border-color-t": [{ "border-t": R() }],
        "border-color-r": [{ "border-r": R() }],
        "border-color-b": [{ "border-b": R() }],
        "border-color-l": [{ "border-l": R() }],
        "divide-color": [{ divide: R() }],
        "outline-style": [{ outline: [...W(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [it, L, Y] }],
        "outline-w": [{ outline: ["", it, ei, fa] }],
        "outline-color": [{ outline: R() }],
        shadow: [{ shadow: ["", "none", g, Ms, Ss] }],
        "shadow-color": [{ shadow: R() }],
        "inset-shadow": [{ "inset-shadow": ["none", _, Ms, Ss] }],
        "inset-shadow-color": [{ "inset-shadow": R() }],
        "ring-w": [{ ring: B() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: R() }],
        "ring-offset-w": [{ "ring-offset": [it, fa] }],
        "ring-offset-color": [{ "ring-offset": R() }],
        "inset-ring-w": [{ "inset-ring": B() }],
        "inset-ring-color": [{ "inset-ring": R() }],
        "text-shadow": [{ "text-shadow": ["none", U, Ms, Ss] }],
        "text-shadow-color": [{ "text-shadow": R() }],
        opacity: [{ opacity: [it, L, Y] }],
        "mix-blend": [
          { "mix-blend": [...nt(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": nt() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [it] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": $() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": $() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": R() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": R() }],
        "mask-image-t-from-pos": [{ "mask-t-from": $() }],
        "mask-image-t-to-pos": [{ "mask-t-to": $() }],
        "mask-image-t-from-color": [{ "mask-t-from": R() }],
        "mask-image-t-to-color": [{ "mask-t-to": R() }],
        "mask-image-r-from-pos": [{ "mask-r-from": $() }],
        "mask-image-r-to-pos": [{ "mask-r-to": $() }],
        "mask-image-r-from-color": [{ "mask-r-from": R() }],
        "mask-image-r-to-color": [{ "mask-r-to": R() }],
        "mask-image-b-from-pos": [{ "mask-b-from": $() }],
        "mask-image-b-to-pos": [{ "mask-b-to": $() }],
        "mask-image-b-from-color": [{ "mask-b-from": R() }],
        "mask-image-b-to-color": [{ "mask-b-to": R() }],
        "mask-image-l-from-pos": [{ "mask-l-from": $() }],
        "mask-image-l-to-pos": [{ "mask-l-to": $() }],
        "mask-image-l-from-color": [{ "mask-l-from": R() }],
        "mask-image-l-to-color": [{ "mask-l-to": R() }],
        "mask-image-x-from-pos": [{ "mask-x-from": $() }],
        "mask-image-x-to-pos": [{ "mask-x-to": $() }],
        "mask-image-x-from-color": [{ "mask-x-from": R() }],
        "mask-image-x-to-color": [{ "mask-x-to": R() }],
        "mask-image-y-from-pos": [{ "mask-y-from": $() }],
        "mask-image-y-to-pos": [{ "mask-y-to": $() }],
        "mask-image-y-from-color": [{ "mask-y-from": R() }],
        "mask-image-y-to-color": [{ "mask-y-to": R() }],
        "mask-image-radial": [{ "mask-radial": [L, Y] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": $() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": $() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": R() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": R() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": mt() }],
        "mask-image-conic-pos": [{ "mask-conic": [it] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": $() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": $() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": R() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": R() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: bt() }],
        "mask-repeat": [{ mask: xt() }],
        "mask-size": [{ mask: M() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", L, Y] }],
        filter: [{ filter: ["", "none", L, Y] }],
        blur: [{ blur: It() }],
        brightness: [{ brightness: [it, L, Y] }],
        contrast: [{ contrast: [it, L, Y] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", q, Ms, Ss] }],
        "drop-shadow-color": [{ "drop-shadow": R() }],
        grayscale: [{ grayscale: ["", it, L, Y] }],
        "hue-rotate": [{ "hue-rotate": [it, L, Y] }],
        invert: [{ invert: ["", it, L, Y] }],
        saturate: [{ saturate: [it, L, Y] }],
        sepia: [{ sepia: ["", it, L, Y] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", L, Y] }],
        "backdrop-blur": [{ "backdrop-blur": It() }],
        "backdrop-brightness": [{ "backdrop-brightness": [it, L, Y] }],
        "backdrop-contrast": [{ "backdrop-contrast": [it, L, Y] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", it, L, Y] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [it, L, Y] }],
        "backdrop-invert": [{ "backdrop-invert": ["", it, L, Y] }],
        "backdrop-opacity": [{ "backdrop-opacity": [it, L, Y] }],
        "backdrop-saturate": [{ "backdrop-saturate": [it, L, Y] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", it, L, Y] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": Q() }],
        "border-spacing-x": [{ "border-spacing-x": Q() }],
        "border-spacing-y": [{ "border-spacing-y": Q() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              L,
              Y,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [it, "initial", L, Y] }],
        ease: [{ ease: ["linear", "initial", F, L, Y] }],
        delay: [{ delay: [it, L, Y] }],
        animate: [{ animate: ["none", kt, L, Y] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [ht, L, Y] }],
        "perspective-origin": [{ "perspective-origin": dt() }],
        rotate: [{ rotate: Ct() }],
        "rotate-x": [{ "rotate-x": Ct() }],
        "rotate-y": [{ "rotate-y": Ct() }],
        "rotate-z": [{ "rotate-z": Ct() }],
        scale: [{ scale: Ve() }],
        "scale-x": [{ "scale-x": Ve() }],
        "scale-y": [{ "scale-y": Ve() }],
        "scale-z": [{ "scale-z": Ve() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: vl() }],
        "skew-x": [{ "skew-x": vl() }],
        "skew-y": [{ "skew-y": vl() }],
        transform: [{ transform: [L, Y, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: dt() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: bl() }],
        "translate-x": [{ "translate-x": bl() }],
        "translate-y": [{ "translate-y": bl() }],
        "translate-z": [{ "translate-z": bl() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: R() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: R() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              L,
              Y,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": Q() }],
        "scroll-mx": [{ "scroll-mx": Q() }],
        "scroll-my": [{ "scroll-my": Q() }],
        "scroll-ms": [{ "scroll-ms": Q() }],
        "scroll-me": [{ "scroll-me": Q() }],
        "scroll-mt": [{ "scroll-mt": Q() }],
        "scroll-mr": [{ "scroll-mr": Q() }],
        "scroll-mb": [{ "scroll-mb": Q() }],
        "scroll-ml": [{ "scroll-ml": Q() }],
        "scroll-p": [{ "scroll-p": Q() }],
        "scroll-px": [{ "scroll-px": Q() }],
        "scroll-py": [{ "scroll-py": Q() }],
        "scroll-ps": [{ "scroll-ps": Q() }],
        "scroll-pe": [{ "scroll-pe": Q() }],
        "scroll-pt": [{ "scroll-pt": Q() }],
        "scroll-pr": [{ "scroll-pr": Q() }],
        "scroll-pb": [{ "scroll-pb": Q() }],
        "scroll-pl": [{ "scroll-pl": Q() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", L, Y] },
        ],
        fill: [{ fill: ["none", ...R()] }],
        "stroke-w": [{ stroke: [it, ei, fa, eo] }],
        stroke: [{ stroke: ["none", ...R()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  Fy = wy(Wy);
function xe(...c) {
  return Fy(oy(c));
}
const ro = 12,
  ho = (c) => 1 + 0.4 * (c - 1),
  Y0 = (c) => 1 + 0.03 * (c - 1),
  ph = (c) => 1 + 0.5 * (c - 1),
  an = (c, s) => c.meta[s] ?? 0,
  ln = (c, s) => c.perks[s] ?? 0;
function mo(c, s) {
  let o = 0;
  for (const u of Ns) u.branch === s && (o += an(c, u.id));
  return o;
}
function yo(c) {
  return c < ro ? 0 : Math.floor(2 * Math.pow((c - 6) / 6, 1.4));
}
function Iy(c = Math.random) {
  let s = 0;
  for (const u of Pc) s += u.weight;
  let o = c() * s;
  for (const u of Pc) if (((o -= u.weight), o <= 0)) return u;
  return Pc[0];
}
function Py(c, s) {
  const o = Es[c.ship] ?? Es.guardian,
    u = c.rebirths,
    f = (y) => an(c, y) * po[y].per,
    d = (y) => ln(c, y) * js[y].per;
  return {
    maxHp: Math.round(
      (100 + f("m_hp")) * o.hp * (1 + d("c_hp")) * (1 + 0.05 * u) * s.playerHp,
    ),
    dmgMul:
      o.dmg *
      (1 + f("m_dmg")) *
      (1 + d("c_dmg")) *
      (1 + 0.05 * u) *
      s.playerDmg,
    rateMul: o.rate * (1 + f("m_rate")),
    crit: 0.05 + o.crit + f("m_crit"),
    critMul: 1.8 + f("m_critd"),
    regen: f("m_regen"),
    armor: Math.min(0.7, o.armor + f("m_armor")),
    shields: Math.round(f("m_shield")),
    magnet: 110 * (1 + f("m_magnet")) * s.magnet,
    xpMul: (1 + f("m_xp")) * (1 + d("c_xp")) * s.xp,
    shardMul:
      (1 + f("m_shards")) * (1 + d("c_shards")) * (1 + 0.1 * u) * s.shards,
    guns: 1 + Math.round(f("m_gun")),
    startLevel: Math.round(f("m_start")),
    revives: Math.round(f("m_revive")),
    rerolls: 1 + Math.round(d("c_reroll")),
    choices: 3 + Math.round(d("c_choice")),
    luck: f("m_luck"),
    startCards: { ...o.start },
    anomaly: s,
    diff: c.diff,
    hue: o.hue,
    shipId: o.id,
  };
}
function L0(c, s) {
  const o = po[s],
    u = an(c, s),
    f = F0(o, u);
  return u >= o.max
    ? { ok: !1, reason: "Максимум", cost: f }
    : mo(c, o.branch) < o.req
      ? { ok: !1, reason: `Нужно ${o.req} ур. в ветке`, cost: f }
      : c.shards < f
        ? { ok: !1, reason: "Не хватает осколков", cost: f }
        : { ok: !0, cost: f };
}
function tv(c, s) {
  const o = js[s],
    u = ln(c, s),
    f = I0(o, u);
  return u >= o.max
    ? { ok: !1, reason: "Максимум", cost: f }
    : c.cores < f
      ? { ok: !1, reason: "Не хватает ядер", cost: f }
      : { ok: !0, cost: f };
}
function ev(c) {
  const s = yo(c.cycleBest),
    o = Math.floor(c.shards * Math.min(0.5, ln(c, "c_keep") * js.c_keep.per));
  return {
    ...c,
    cores: c.cores + s,
    shards: o,
    meta: {},
    rebirths: c.rebirths + 1,
    cycleBest: 0,
    diff: 1,
  };
}
function lv(c) {
  let s = 0;
  for (const o of Ns) s += an(c, o.id);
  return s;
}
function Ye(c) {
  if (c < 1e4) return String(Math.floor(c));
  const s = ["", "K", "M", "B", "T"];
  let o = 0;
  for (; c >= 1e3 && o < s.length - 1;) ((c /= 1e3), o++);
  return (
    (c >= 100 ? c.toFixed(0) : c >= 10 ? c.toFixed(1) : c.toFixed(2)).replace(
      /\.?0+$/,
      "",
    ) + s[o]
  );
}
function xh(c) {
  const s = Math.floor(c / 60),
    o = Math.floor(c % 60);
  return `${s}:${String(o).padStart(2, "0")}`;
}
function Kt({
  children: c,
  onClick: s,
  disabled: o,
  className: u,
  tone: f = "cyan",
}) {
  const d = {
    cyan: "from-cyan-400 to-blue-600 text-white shadow-cyan-500/30",
    gold: "from-amber-300 to-orange-500 text-slate-900 shadow-amber-500/30",
    red: "from-rose-400 to-red-600 text-white shadow-rose-500/30",
    violet: "from-fuchsia-400 to-violet-600 text-white shadow-violet-500/30",
    green: "from-emerald-300 to-teal-600 text-white shadow-emerald-500/30",
    gray: "from-slate-600 to-slate-700 text-slate-200 shadow-black/20",
  };
  return p.jsx("button", {
    disabled: o,
    onClick: () => {
      (gt.unlock(), gt.play("click"), s?.());
    },
    className: xe(
      "rounded-2xl bg-gradient-to-b px-4 py-3 text-base font-extrabold shadow-lg transition active:scale-95",
      d[f],
      o && "opacity-45 saturate-50 active:scale-100",
      u,
    ),
    children: c,
  });
}
function ai({ children: c, className: s }) {
  return p.jsx("div", {
    className: xe("rounded-2xl border border-white/10 bg-slate-900/70 p-3", s),
    children: c,
  });
}
function X0({ icon: c, value: s, color: o, label: u }) {
  return p.jsxs("div", {
    className:
      "flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5",
    "aria-label": u,
    children: [
      p.jsx("span", { className: "text-lg leading-none", children: c }),
      p.jsx("span", {
        className: "text-base font-extrabold tabular-nums",
        style: { color: o },
        children: Ye(s),
      }),
    ],
  });
}
function vo({ children: c, onClose: s }) {
  return p.jsx("div", {
    className:
      "absolute inset-0 z-50 flex items-center justify-center bg-black/75 p-5",
    onClick: s,
    children: p.jsx("div", {
      className:
        "pop w-full max-w-sm rounded-3xl border border-white/15 bg-slate-900 p-5 shadow-2xl",
      onClick: (o) => o.stopPropagation(),
      children: c,
    }),
  });
}
const J = (c, s, o, u = 1) => `hsla(${c},${s}%,${o}%,${u})`;
function we(c, s, o, u) {
  const f = document.createElement("canvas");
  ((f.width = Math.max(1, Math.ceil(s * c))),
    (f.height = Math.max(1, Math.ceil(o * c))));
  const d = f.getContext("2d");
  return (
    d.scale(f.width / s, f.height / o),
    d.translate(s / 2, o / 2),
    (d.lineJoin = "round"),
    (d.lineCap = "round"),
    u(d),
    { c: f, w: s, h: o }
  );
}
function Q0(c) {
  const s = document.createElement("canvas");
  ((s.width = c.c.width), (s.height = c.c.height));
  const o = s.getContext("2d");
  return (
    o.drawImage(c.c, 0, 0),
    (o.globalCompositeOperation = "source-in"),
    (o.fillStyle = "#fff"),
    o.fillRect(0, 0, s.width, s.height),
    { c: s, w: c.w, h: c.h }
  );
}
function ma(c, s) {
  (c.beginPath(), c.moveTo(s[0][0], s[0][1]));
  for (let o = 1; o < s.length; o++) c.lineTo(s[o][0], s[o][1]);
  for (let o = s.length - 2; o >= 1; o--) c.lineTo(-s[o][0], s[o][1]);
  c.closePath();
}
function da(c, s, o, u, f = 10, d = 60) {
  const y = c.createLinearGradient(-u, 0, u, 0);
  (y.addColorStop(0, J(o, d, 16)),
    y.addColorStop(0.5, J(o, d - 10, 48)),
    y.addColorStop(1, J(o, d, 16)),
    ma(c, s),
    (c.fillStyle = y),
    (c.shadowColor = J(o, 100, 60)),
    (c.shadowBlur = f),
    c.fill(),
    (c.shadowBlur = 0),
    (c.lineWidth = 2),
    (c.strokeStyle = J(o, 100, 72)),
    c.stroke());
}
function Wt(c, s, o, u, f, d = 70) {
  const y = c.createRadialGradient(s, o, 0, s, o, u);
  (y.addColorStop(0, "#fff"),
    y.addColorStop(0.35, J(f, 100, d)),
    y.addColorStop(1, J(f, 100, 50, 0)),
    (c.fillStyle = y),
    c.beginPath(),
    c.arc(s, o, u, 0, 6.2832),
    c.fill());
}
const Z0 = {
  guardian: {
    pts: [
      [0, -44],
      [8, -30],
      [10, -10],
      [34, 14],
      [42, 32],
      [28, 32],
      [14, 22],
      [10, 38],
      [0, 34],
    ],
    inner: [
      [0, -32],
      [5, -14],
      [6, 8],
      [0, 22],
    ],
  },
  hawk: {
    pts: [
      [0, -48],
      [6, -26],
      [8, -6],
      [44, -14],
      [48, 6],
      [16, 20],
      [10, 40],
      [0, 34],
    ],
    inner: [
      [0, -34],
      [4, -12],
      [4, 10],
      [0, 24],
    ],
    extra: (c, s) => {
      (Wt(c, 40, -4, 5, s), Wt(c, -40, -4, 5, s));
    },
  },
  titan: {
    pts: [
      [0, -38],
      [14, -34],
      [18, -14],
      [40, -8],
      [46, 22],
      [32, 38],
      [12, 36],
      [0, 40],
    ],
    inner: [
      [0, -28],
      [8, -12],
      [9, 14],
      [0, 28],
    ],
    extra: (c, s) => {
      for (const o of [-1, 1])
        ((c.fillStyle = J(s, 30, 25)),
          (c.strokeStyle = J(s, 100, 70)),
          (c.lineWidth = 2),
          c.beginPath(),
          c.roundRect(o * 28 - 5, -34, 10, 28, 3),
          c.fill(),
          c.stroke());
    },
  },
  phantom: {
    pts: [
      [0, -48],
      [6, -18],
      [40, 8],
      [46, 36],
      [18, 26],
      [8, 42],
      [0, 32],
    ],
    inner: [
      [0, -34],
      [3, -12],
      [12, 14],
      [0, 22],
    ],
    extra: (c, s) => Wt(c, 0, -16, 6, s, 80),
  },
  tesla: {
    pts: [
      [0, -42],
      [14, -26],
      [16, 0],
      [34, 10],
      [38, 30],
      [16, 28],
      [10, 40],
      [0, 36],
    ],
    inner: [
      [0, -30],
      [6, -12],
      [7, 10],
      [0, 24],
    ],
    extra: (c, s) => {
      for (const o of [-1, 1])
        (Wt(c, o * 38, 14, 9, s, 75),
          (c.strokeStyle = J(s, 100, 75)),
          (c.lineWidth = 2),
          c.beginPath(),
          c.arc(0, 0, 34, o > 0 ? -0.5 : 2.64, o > 0 ? 0.5 : 3.64),
          c.stroke());
    },
  },
  herald: {
    pts: [
      [0, -44],
      [10, -30],
      [12, -6],
      [30, -4],
      [34, 12],
      [34, 34],
      [22, 30],
      [12, 42],
      [0, 38],
    ],
    inner: [
      [0, -32],
      [5, -14],
      [6, 10],
      [0, 26],
    ],
    extra: (c, s) => {
      for (const o of [-1, 1])
        ((c.fillStyle = J(s, 20, 80)),
          c.beginPath(),
          c.moveTo(o * 40, -6),
          c.lineTo(o * 44, 6),
          c.lineTo(o * 36, 6),
          c.closePath(),
          c.fill(),
          c.fillRect(o * 40 - 4, 6, 8, 20));
    },
  },
};
function gh(c, s, o) {
  const u = Z0[s] ?? Z0.guardian;
  return we(c, 120, 120, (f) => {
    (da(f, u.pts, o, 44),
      ma(f, u.inner),
      (f.fillStyle = J(o, 70, 30, 0.85)),
      f.fill(),
      (f.strokeStyle = J(o, 100, 80, 0.6)),
      (f.lineWidth = 1.2),
      f.stroke(),
      u.extra?.(f, o));
    const d = f.createLinearGradient(0, -22, 0, 2);
    (d.addColorStop(0, "#e8fdff"),
      d.addColorStop(1, J(o + 20, 100, 55)),
      (f.fillStyle = d),
      (f.shadowColor = "#bff"),
      (f.shadowBlur = 8),
      f.beginPath(),
      f.ellipse(0, -10, 6, 12, 0, 0, 6.2832),
      f.fill(),
      (f.shadowBlur = 0),
      (f.fillStyle = J(o, 40, 20)),
      (f.strokeStyle = J(o, 100, 70)),
      (f.lineWidth = 1.5));
    for (const y of [-1, 1])
      (f.beginPath(),
        f.roundRect(y * 9 - 4, 30, 8, 9, 2),
        f.fill(),
        f.stroke());
  });
}
function av(c, s) {
  const o = [64, 64, 100, 80, 60, 90][s];
  return we(c, o, o, (u) => {
    switch ((u.scale(1, -1), s)) {
      case 0: {
        (da(
          u,
          [
            [0, -24],
            [14, -10],
            [22, 8],
            [12, 22],
            [0, 16],
          ],
          355,
          22,
          10,
          70,
        ),
          ma(u, [
            [0, -14],
            [8, -2],
            [10, 8],
            [0, 10],
          ]),
          (u.fillStyle = "rgba(60,0,10,.7)"),
          u.fill(),
          Wt(u, 0, 2, 8, 50, 65));
        break;
      }
      case 1: {
        (da(
          u,
          [
            [0, -24],
            [10, -12],
            [28, 4],
            [26, 16],
            [9, 8],
            [0, 20],
          ],
          140,
          26,
          10,
          60,
        ),
          Wt(u, 0, -2, 7, 90, 65),
          (u.strokeStyle = J(140, 100, 80, 0.7)),
          (u.lineWidth = 1.5),
          u.beginPath(),
          u.moveTo(-18, 8),
          u.lineTo(-6, -2),
          u.moveTo(18, 8),
          u.lineTo(6, -2),
          u.stroke());
        break;
      }
      case 2: {
        (da(
          u,
          [
            [0, -36],
            [20, -32],
            [36, -14],
            [36, 14],
            [22, 34],
            [0, 38],
          ],
          28,
          36,
          12,
          45,
        ),
          ma(u, [
            [0, -24],
            [14, -20],
            [22, -6],
            [22, 12],
            [12, 24],
            [0, 26],
          ]),
          (u.fillStyle = "rgba(40,20,0,.55)"),
          u.fill(),
          (u.strokeStyle = J(28, 100, 65, 0.8)),
          (u.lineWidth = 1.5),
          u.stroke(),
          (u.fillStyle = J(28, 30, 22)),
          (u.strokeStyle = J(28, 100, 70)),
          u.beginPath(),
          u.roundRect(-6, 18, 12, 28, 3),
          u.fill(),
          u.stroke(),
          Wt(u, 0, -2, 11, 20, 62));
        for (const f of [-1, 1]) Wt(u, f * 26, -8, 4, 45, 70);
        break;
      }
      case 3: {
        const f = u.createLinearGradient(0, -16, 0, 18);
        (f.addColorStop(0, J(280, 50, 55)),
          f.addColorStop(1, J(280, 60, 16)),
          (u.fillStyle = f),
          (u.shadowColor = J(280, 100, 65)),
          (u.shadowBlur = 12),
          u.beginPath(),
          u.ellipse(0, 4, 32, 15, 0, 0, 6.2832),
          u.fill(),
          (u.shadowBlur = 0),
          (u.strokeStyle = J(280, 100, 75)),
          (u.lineWidth = 2),
          u.stroke(),
          (u.fillStyle = J(280, 80, 80, 0.35)),
          u.beginPath(),
          u.ellipse(0, -2, 15, 11, 0, Math.PI, 0),
          u.fill(),
          u.stroke());
        for (const d of [-20, 0, 20]) Wt(u, d, 8, 4, 300, 70);
        ((u.fillStyle = J(280, 30, 25)), u.fillRect(-3, 16, 6, 14));
        break;
      }
      case 4: {
        (da(
          u,
          [
            [0, -26],
            [14, 4],
            [10, 10],
            [0, 24],
          ],
          52,
          16,
          14,
          80,
        ),
          ma(u, [
            [0, -16],
            [5, 2],
            [0, 12],
          ]),
          (u.fillStyle = "rgba(70,20,0,.8)"),
          u.fill(),
          Wt(u, 0, 4, 7, 5, 60),
          (u.strokeStyle = J(52, 100, 70)),
          (u.lineWidth = 2));
        for (const f of [-1, 1])
          (u.beginPath(),
            u.moveTo(f * 12, 0),
            u.lineTo(f * 24, 12),
            u.stroke());
        break;
      }
      case 5: {
        const f = Sh(7),
          d = [],
          y = 11;
        for (let b = 0; b < y; b++) {
          const v = (b / y) * 6.2832,
            g = 30 + f() * 12 - 6;
          d.push([Math.cos(v) * g, Math.sin(v) * g]);
        }
        const h = u.createRadialGradient(-10, -10, 4, 0, 0, 42);
        (h.addColorStop(0, "#9a8574"),
          h.addColorStop(1, "#40342c"),
          (u.fillStyle = h),
          (u.shadowColor = "#f95"),
          (u.shadowBlur = 8),
          u.beginPath(),
          d.forEach((b, v) =>
            v ? u.lineTo(b[0], b[1]) : u.moveTo(b[0], b[1]),
          ),
          u.closePath(),
          u.fill(),
          (u.shadowBlur = 0),
          (u.strokeStyle = "rgba(255,170,110,.7)"),
          (u.lineWidth = 2),
          u.stroke(),
          (u.fillStyle = "rgba(0,0,0,.28)"));
        for (let b = 0; b < 4; b++)
          (u.beginPath(),
            u.arc((f() - 0.5) * 34, (f() - 0.5) * 34, 4 + f() * 6, 0, 6.2832),
            u.fill());
        break;
      }
    }
  });
}
function Sh(c) {
  let s = c >>> 0;
  return () => (
    (s = (Math.imul(s, 1664525) + 1013904223) >>> 0),
    s / 4294967296
  );
}
function nv(c, s) {
  return we(c, 260, 240, (o) => {
    if ((o.scale(1, -1), s === 0)) {
      (da(
        o,
        [
          [0, -76],
          [40, -68],
          [88, -24],
          [84, 28],
          [46, 70],
          [0, 84],
        ],
        355,
        90,
        18,
        55,
      ),
        ma(o, [
          [0, -56],
          [30, -48],
          [62, -16],
          [58, 22],
          [32, 52],
          [0, 60],
        ]),
        (o.fillStyle = "rgba(40,0,10,.55)"),
        o.fill(),
        (o.strokeStyle = J(355, 100, 70, 0.7)),
        (o.lineWidth = 2),
        o.stroke());
      for (const f of [-1, 1])
        ((o.fillStyle = J(355, 70, 40)),
          (o.strokeStyle = J(355, 100, 75)),
          o.beginPath(),
          o.moveTo(f * 80, -10),
          o.lineTo(f * 118, 14),
          o.lineTo(f * 84, 34),
          o.closePath(),
          o.fill(),
          o.stroke(),
          Wt(o, f * 40, 4, 13, 45, 65));
      (Wt(o, 0, -4, 24, 40, 65), Wt(o, 0, 40, 11, 355, 65));
    } else if (s === 1) {
      (da(
        o,
        [
          [0, -64],
          [22, -52],
          [52, -74],
          [112, -34],
          [96, 14],
          [44, 12],
          [30, 54],
          [0, 78],
        ],
        285,
        100,
        18,
        55,
      ),
        ma(o, [
          [0, -46],
          [18, -38],
          [42, -54],
          [78, -28],
          [62, 0],
          [20, 0],
          [0, 40],
        ]),
        (o.fillStyle = "rgba(20,0,40,.6)"),
        o.fill(),
        (o.strokeStyle = J(285, 100, 75, 0.7)),
        (o.lineWidth = 2),
        o.stroke(),
        Wt(o, 0, -12, 28, 320, 65));
      for (const f of [-1, 1])
        (Wt(o, f * 80, -26, 10, 300, 70), Wt(o, f * 36, 28, 8, 300, 70));
    } else {
      const f = o.createRadialGradient(0, -10, 10, 0, 0, 110);
      (f.addColorStop(0, J(170, 50, 45)),
        f.addColorStop(1, J(170, 60, 12)),
        (o.fillStyle = f),
        (o.shadowColor = J(170, 100, 60)),
        (o.shadowBlur = 20),
        o.beginPath(),
        o.ellipse(0, 0, 112, 82, 0, 0, 6.2832),
        o.fill(),
        (o.shadowBlur = 0),
        (o.strokeStyle = J(170, 100, 70)),
        (o.lineWidth = 3),
        o.stroke(),
        (o.lineWidth = 2));
      for (const d of [0.78, 0.55])
        ((o.strokeStyle = J(170, 100, 70, 0.55)),
          o.beginPath(),
          o.ellipse(0, 0, 112 * d, 82 * d, 0, 0, 6.2832),
          o.stroke());
      for (let d = 0; d < 6; d++) {
        const y = (d / 6) * 6.2832 + 0.5;
        Wt(o, Math.cos(y) * 80, Math.sin(y) * 58, 9, 190, 70);
      }
      (Wt(o, 0, 0, 30, 60, 65),
        (o.fillStyle = J(170, 40, 18)),
        (o.strokeStyle = J(170, 100, 70)),
        (o.lineWidth = 2));
      for (const d of [-1, 1])
        (o.beginPath(),
          o.roundRect(d * 56 - 7, 60, 14, 30, 4),
          o.fill(),
          o.stroke());
    }
  });
}
const Mh = [
  "#ffffff",
  "#ffb347",
  "#ff5d73",
  "#7dffb0",
  "#d67bff",
  "#ffd166",
  "#4cc9f0",
];
function iv(c, s, o) {
  const u = [0, 1, 2, 3, 4, 5].map((d) => av(c, d)),
    f = [0, 1, 2].map((d) => nv(c, d));
  return {
    S: c,
    hue: o,
    ship: gh(c, s, o),
    flame: we(c, 30, 56, (d) => {
      const y = d.createLinearGradient(0, -26, 0, 26);
      (y.addColorStop(0, "rgba(255,255,255,.95)"),
        y.addColorStop(0.25, J(o + 10, 100, 70, 0.9)),
        y.addColorStop(1, J(o, 100, 50, 0)),
        (d.fillStyle = y),
        d.beginPath(),
        d.moveTo(-8, -26),
        d.quadraticCurveTo(-11, 0, 0, 26),
        d.quadraticCurveTo(11, 0, 8, -26),
        d.closePath(),
        d.fill());
    }),
    pb: we(c, 24, 48, (d) => {
      const y = d.createLinearGradient(0, -22, 0, 22);
      (y.addColorStop(0, "#fff"),
        y.addColorStop(0.5, J(o, 100, 70)),
        y.addColorStop(1, J(o, 100, 55, 0)),
        (d.shadowColor = J(o, 100, 65)),
        (d.shadowBlur = 8),
        (d.fillStyle = y),
        d.beginPath(),
        d.roundRect(-4, -22, 8, 44, 4),
        d.fill());
    }),
    eb: we(c, 36, 36, (d) => {
      (Wt(d, 0, 0, 17, 335, 62),
        (d.fillStyle = "#fff"),
        d.beginPath(),
        d.arc(0, 0, 4.5, 0, 6.2832),
        d.fill());
    }),
    missile: we(c, 30, 56, (d) => {
      d.scale(1, -1);
      const y = d.createLinearGradient(0, 0, 0, 26);
      (y.addColorStop(0, "rgba(255,200,80,.9)"),
        y.addColorStop(1, "rgba(255,80,0,0)"),
        (d.fillStyle = y),
        d.beginPath(),
        d.moveTo(-4, 6),
        d.lineTo(0, 26),
        d.lineTo(4, 6),
        d.fill(),
        (d.fillStyle = "#dfe6ee"),
        (d.strokeStyle = "#8aa"),
        (d.lineWidth = 1),
        d.beginPath(),
        d.roundRect(-4, -14, 8, 22, 2),
        d.fill(),
        d.stroke(),
        (d.fillStyle = "#ff4d5e"),
        d.beginPath(),
        d.moveTo(-4, -14),
        d.lineTo(0, -24),
        d.lineTo(4, -14),
        d.fill(),
        (d.fillStyle = "#789"),
        d.fillRect(-8, 0, 4, 8),
        d.fillRect(4, 0, 4, 8));
    }),
    gem: [150, 200, 285].map((d, y) =>
      we(c, 30 + y * 8, 30 + y * 8, (h) => {
        const b = 8 + y * 3.5;
        ((h.shadowColor = J(d, 100, 60)), (h.shadowBlur = 10));
        const v = h.createLinearGradient(-b, -b, b, b);
        (v.addColorStop(0, "#fff"),
          v.addColorStop(0.45, J(d, 100, 62)),
          v.addColorStop(1, J(d, 90, 35)),
          (h.fillStyle = v),
          h.beginPath(),
          h.moveTo(0, -b * 1.25),
          h.lineTo(b, 0),
          h.lineTo(0, b * 1.25),
          h.lineTo(-b, 0),
          h.closePath(),
          h.fill(),
          (h.shadowBlur = 0),
          (h.strokeStyle = "rgba(255,255,255,.8)"),
          (h.lineWidth = 1.2),
          h.stroke());
      }),
    ),
    coin: we(c, 34, 34, (d) => {
      ((d.shadowColor = "#ffcf40"), (d.shadowBlur = 10));
      const y = d.createRadialGradient(-3, -3, 1, 0, 0, 12);
      (y.addColorStop(0, "#fff7c2"),
        y.addColorStop(0.6, "#ffc928"),
        y.addColorStop(1, "#c98a00"),
        (d.fillStyle = y),
        d.beginPath(),
        d.arc(0, 0, 11, 0, 6.2832),
        d.fill(),
        (d.shadowBlur = 0),
        (d.strokeStyle = "#fff0a0"),
        (d.lineWidth = 1.5),
        d.stroke(),
        (d.fillStyle = "rgba(160,90,0,.7)"),
        d.beginPath(),
        d.moveTo(0, -6),
        d.lineTo(5, 0),
        d.lineTo(0, 6),
        d.lineTo(-5, 0),
        d.closePath(),
        d.fill());
    }),
    blade: we(c, 44, 44, (d) => {
      ((d.shadowColor = "#9ff"), (d.shadowBlur = 10));
      const y = d.createLinearGradient(-16, -16, 16, 16);
      (y.addColorStop(0, "#fff"),
        y.addColorStop(1, "#5ad7ff"),
        (d.fillStyle = y),
        d.beginPath(),
        d.moveTo(0, -18),
        d.quadraticCurveTo(10, -4, 4, 8),
        d.lineTo(0, 18),
        d.lineTo(-4, 8),
        d.quadraticCurveTo(-10, -4, 0, -18),
        d.fill());
    }),
    heart: we(c, 30, 30, (d) => {
      ((d.fillStyle = "#ff5d73"),
        (d.shadowColor = "#ff5d73"),
        (d.shadowBlur = 6),
        d.beginPath(),
        d.moveTo(0, 10),
        d.bezierCurveTo(-16, -2, -8, -14, 0, -6),
        d.bezierCurveTo(8, -14, 16, -2, 0, 10),
        d.fill());
    }),
    enemy: u,
    enemyW: u.map(Q0),
    boss: f,
    bossW: f.map(Q0),
    glow: Mh.map((d) =>
      we(c * 0.5, 40, 40, (y) => {
        const h = y.createRadialGradient(0, 0, 0, 0, 0, 20);
        (h.addColorStop(0, "rgba(255,255,255,1)"),
          h.addColorStop(0.25, d),
          h.addColorStop(1, "rgba(0,0,0,0)"),
          (y.fillStyle = h),
          y.fillRect(-20, -20, 40, 40));
      }),
    ),
    shield: we(c, 120, 120, (d) => {
      const y = d.createRadialGradient(0, 0, 36, 0, 0, 54);
      (y.addColorStop(0, "rgba(80,180,255,0)"),
        y.addColorStop(0.8, "rgba(100,200,255,.35)"),
        y.addColorStop(1, "rgba(180,240,255,.9)"),
        (d.fillStyle = y),
        d.beginPath(),
        d.arc(0, 0, 54, 0, 6.2832),
        d.fill());
    }),
  };
}
const en = 540,
  pe = 1024;
function sv(c, s) {
  const o = Sh(s * 13 + 5),
    u = Math.min(c, 1.25),
    f = document.createElement("canvas");
  ((f.width = Math.ceil(en * u)), (f.height = Math.ceil(pe * u)));
  const d = f.getContext("2d");
  (d.scale(u, u), (d.fillStyle = J(s, 60, 5)), d.fillRect(0, 0, en, pe));
  for (let b = 0; b < 9; b++) {
    const v = o() * en,
      g = o() * pe,
      _ = 120 + o() * 220,
      U = s + (o() - 0.5) * 70;
    for (const q of [-pe, 0, pe]) {
      const V = d.createRadialGradient(v, g + q, 0, v, g + q, _);
      (V.addColorStop(0, J(U, 80, 38, 0.32)),
        V.addColorStop(0.5, J(U, 80, 28, 0.14)),
        V.addColorStop(1, J(U, 80, 20, 0)),
        (d.fillStyle = V),
        d.fillRect(v - _, g + q - _, _ * 2, _ * 2));
    }
  }
  for (let b = 0; b < 170; b++) {
    const v = o() * en,
      g = o() * pe,
      _ = 0.6 + o() * 0.8;
    ((d.fillStyle = J(s + o() * 80 - 20, 70, 85, 0.4 + o() * 0.5)),
      d.beginPath(),
      d.arc(v, g, _, 0, 6.2832),
      d.fill());
  }
  const y = 44,
    h = new Float32Array(y * 4);
  for (let b = 0; b < y; b++)
    ((h[b * 4] = o() * en),
      (h[b * 4 + 1] = o() * pe),
      (h[b * 4 + 2] = 1 + o() * 1.6),
      (h[b * 4 + 3] = 0.45 + o() * 0.55));
  return { hue: s, nebula: f, near: h };
}
const lo = {};
function Th(c, s) {
  const o = c + s;
  return (lo[o] || (lo[o] = gh(1.6, c, s).c.toDataURL("image/png")), lo[o]);
}
function uv({ save: c, update: s, onStart: o }) {
  const u = As.filter((b) => c.ships.includes(b.id)),
    f = Es[c.ship] ?? As[0],
    d = u.findIndex((b) => b.id === f.id),
    y = (b) => {
      const v = u[(d + b + u.length) % u.length];
      s((g) => ({ ...g, ship: v.id }));
    },
    h = (b) =>
      s((v) => ({ ...v, diff: Math.min(v.maxDiff, Math.max(1, v.diff + b)) }));
  return p.jsxs("div", {
    className: "flex h-full flex-col items-center px-4 pb-3",
    children: [
      p.jsxs("div", {
        className: "pt-1 text-center",
        children: [
          p.jsxs("h1", {
            className:
              "bg-gradient-to-b from-white via-cyan-200 to-sky-500 bg-clip-text text-[34px] font-black leading-[1.12] tracking-wide text-transparent drop-shadow-[0_0_14px_rgba(76,201,240,.6)]",
            children: ["ЗВЁЗДНЫЙ", p.jsx("br", {}), "РАЗЛОМ"],
          }),
          p.jsx("p", {
            className:
              "mt-1.5 text-sm font-semibold tracking-widest text-cyan-200/80",
            children: "РОГАЛИК-ШУТЕР",
          }),
        ],
      }),
      p.jsxs("div", {
        className:
          "relative my-1 flex min-h-0 w-full flex-1 flex-col items-center justify-center",
        children: [
          p.jsx("div", {
            className:
              "absolute inset-x-6 top-1/2 h-40 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-2xl",
          }),
          p.jsxs("div", {
            className: "flex w-full items-center justify-between",
            children: [
              p.jsx("button", {
                disabled: u.length < 2,
                onClick: () => y(-1),
                className:
                  "h-14 w-14 rounded-full border border-white/15 bg-black/40 text-2xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Предыдущий корабль",
                children: "◀",
              }),
              p.jsx("img", {
                src: Th(f.id, f.hue),
                alt: f.name,
                className:
                  "floaty relative h-[150px] w-[150px] drop-shadow-[0_8px_22px_rgba(76,201,240,.45)]",
                draggable: !1,
              }),
              p.jsx("button", {
                disabled: u.length < 2,
                onClick: () => y(1),
                className:
                  "h-14 w-14 rounded-full border border-white/15 bg-black/40 text-2xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Следующий корабль",
                children: "▶",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "mt-1 text-center",
            children: [
              p.jsx("div", {
                className: "text-2xl font-black",
                children: f.name,
              }),
              p.jsx("div", {
                className:
                  "mx-auto mt-0.5 max-w-[300px] text-sm leading-snug text-slate-300",
                children: f.desc,
              }),
            ],
          }),
        ],
      }),
      p.jsxs(ai, {
        className: "mb-3 w-full",
        children: [
          p.jsxs("div", {
            className: "flex items-center justify-between",
            children: [
              p.jsx("button", {
                disabled: c.diff <= 1,
                onClick: () => h(-1),
                className:
                  "h-11 w-11 rounded-xl bg-white/10 text-xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Сложность меньше",
                children: "−",
              }),
              p.jsxs("div", {
                className: "text-center",
                children: [
                  p.jsxs("div", {
                    className: "text-lg font-black",
                    children: ["Сложность ", c.diff],
                  }),
                  p.jsxs("div", {
                    className: "text-[13px] leading-tight text-slate-300",
                    children: [
                      "Враги ×",
                      ho(c.diff).toFixed(1),
                      " HP · награда ×",
                      ph(c.diff).toFixed(1),
                    ],
                  }),
                ],
              }),
              p.jsx("button", {
                disabled: c.diff >= c.maxDiff,
                onClick: () => h(1),
                className:
                  "h-11 w-11 rounded-xl bg-white/10 text-xl font-black active:scale-90 disabled:opacity-25",
                "aria-label": "Сложность больше",
                children: "+",
              }),
            ],
          }),
          c.diff === c.maxDiff &&
            c.maxDiff < 10 &&
            p.jsxs("div", {
              className: "mt-1.5 text-center text-[13px] text-amber-200/90",
              children: [
                "Дойди до волны 10 — откроется сложность ",
                c.maxDiff + 1,
              ],
            }),
        ],
      }),
      p.jsx(Kt, {
        onClick: o,
        className: "pulse-glow w-full py-4 text-2xl tracking-wide",
        children: "▶ В БОЙ",
      }),
      p.jsxs("div", {
        className: "mt-3 grid w-full grid-cols-3 gap-2 text-center",
        children: [
          p.jsx(ao, {
            label: "Рекорд",
            value: `${c.bestWave || "—"}`,
            icon: "🏆",
          }),
          p.jsx(ao, { label: "Забегов", value: Ye(c.stats.runs), icon: "🚀" }),
          p.jsx(ao, { label: "Перерожд.", value: `${c.rebirths}`, icon: "♻️" }),
        ],
      }),
    ],
  });
}
function ao({ label: c, value: s, icon: o }) {
  return p.jsxs("div", {
    className: "rounded-xl border border-white/10 bg-black/30 py-1.5",
    children: [
      p.jsxs("div", {
        className: "text-base font-extrabold leading-tight",
        children: [o, " ", s],
      }),
      p.jsx("div", { className: "text-xs text-slate-400", children: c }),
    ],
  });
}
function cv({ save: c, update: s, toast: o }) {
  const [u, f] = zt.useState("atk"),
    d = D0.find((v) => v.id === u),
    y = mo(c, u),
    h = Ns.filter((v) => v.branch === u),
    b = (v) => {
      const g = L0(c, v);
      if (!g.ok) {
        o(g.reason ?? "Нельзя");
        return;
      }
      (gt.play("level"),
        s((_) => ({
          ..._,
          shards: _.shards - g.cost,
          meta: { ..._.meta, [v]: an(_, v) + 1 },
        })));
    };
  return p.jsxs("div", {
    className: "flex h-full flex-col px-3",
    children: [
      p.jsx("div", {
        className: "mb-2 grid grid-cols-3 gap-2",
        children: D0.map((v) =>
          p.jsxs(
            "button",
            {
              onClick: () => f(v.id),
              className: xe(
                "rounded-xl border-2 py-2 text-center transition active:scale-95",
                v.id === u
                  ? "bg-white/10"
                  : "border-white/10 bg-black/30 opacity-70",
              ),
              style:
                v.id === u
                  ? { borderColor: v.color, boxShadow: `0 0 14px ${v.color}66` }
                  : void 0,
              children: [
                p.jsx("div", {
                  className: "text-xl leading-none",
                  children: v.icon,
                }),
                p.jsx("div", {
                  className: "mt-0.5 text-sm font-extrabold",
                  children: v.name,
                }),
                p.jsxs("div", {
                  className: "text-xs text-slate-400",
                  children: [mo(c, v.id), " ур."],
                }),
              ],
            },
            v.id,
          ),
        ),
      }),
      p.jsxs("div", {
        className: "mb-2 text-center text-sm text-slate-300",
        children: [
          d.desc,
          " · вложено ",
          p.jsx("b", { style: { color: d.color }, children: y }),
        ],
      }),
      p.jsxs("div", {
        className: "scroll-y relative min-h-0 flex-1 pb-3",
        children: [
          p.jsx("div", {
            className:
              "absolute bottom-6 left-[27px] top-6 w-1 rounded-full opacity-40",
            style: { background: d.color },
          }),
          p.jsx("div", {
            className: "space-y-2.5",
            children: h.map((v) => {
              const g = an(c, v.id),
                _ = g >= v.max,
                U = y < v.req,
                q = L0(c, v.id);
              return p.jsxs(
                "div",
                {
                  className: xe(
                    "relative flex items-center gap-3 rounded-2xl border p-2.5",
                    U
                      ? "border-white/5 bg-black/40 opacity-60"
                      : "border-white/15 bg-slate-900/80",
                  ),
                  children: [
                    p.jsx("div", {
                      className:
                        "relative z-10 flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl border-2 text-2xl",
                      style: {
                        borderColor: U ? "#445" : d.color,
                        background: "#0b1030",
                      },
                      children: U ? "🔒" : v.icon,
                    }),
                    p.jsxs("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        p.jsxs("div", {
                          className:
                            "flex items-baseline justify-between gap-2",
                          children: [
                            p.jsx("div", {
                              className:
                                "text-[15px] font-extrabold leading-tight",
                              children: v.name,
                            }),
                            p.jsxs("div", {
                              className:
                                "shrink-0 text-sm font-bold text-slate-300",
                              children: [g, "/", v.max],
                            }),
                          ],
                        }),
                        p.jsx("div", {
                          className: "text-[13px] leading-snug text-slate-300",
                          children: U
                            ? `Нужно ${v.req} ур. в ветке`
                            : _
                              ? v.fmt(g * v.per)
                              : g === 0
                                ? v.fmt(v.per)
                                : `${v.fmt(g * v.per)} → ${v.fmt((g + 1) * v.per).replace(/^[+−]/, "")}`,
                        }),
                        p.jsx("div", {
                          className:
                            "mt-1 h-1.5 overflow-hidden rounded-full bg-black/50",
                          children: p.jsx("div", {
                            className: "h-full rounded-full",
                            style: {
                              width: `${(g / v.max) * 100}%`,
                              background: d.color,
                            },
                          }),
                        }),
                      ],
                    }),
                    p.jsx("button", {
                      onClick: () => b(v.id),
                      disabled: U || _,
                      className: xe(
                        "w-[78px] shrink-0 rounded-xl px-1 py-2 text-center text-sm font-extrabold transition active:scale-90",
                        _
                          ? "bg-emerald-600/40 text-emerald-200"
                          : q.ok
                            ? "bg-gradient-to-b from-amber-300 to-orange-500 text-slate-900"
                            : "bg-slate-700/80 text-slate-300",
                      ),
                      children: _
                        ? "МАКС"
                        : p.jsxs(p.Fragment, {
                            children: ["💎 ", Ye(F0(v, g))],
                          }),
                    }),
                  ],
                },
                v.id,
              );
            }),
          }),
        ],
      }),
    ],
  });
}
const no = (c) => (c === 1 ? "×1" : `×${c.toFixed(2).replace(/0$/, "")}`);
function ov({ save: c, update: s, toast: o }) {
  return p.jsx("div", {
    className: "scroll-y h-full space-y-3 px-3 pb-3",
    children: As.map((u) => {
      const f = c.ships.includes(u.id),
        d = c.ship === u.id,
        y = u.cost.shards ?? 0,
        h = u.cost.cores ?? 0,
        b = c.shards >= y && c.cores >= h,
        v = Object.entries(u.start)
          .map(([g, _]) => `${ha[g].icon} ${ha[g].name} ${_}`)
          .join(", ");
      return p.jsxs(
        "div",
        {
          className: xe(
            "rounded-2xl border-2 bg-slate-900/80 p-3",
            d
              ? "border-cyan-400 shadow-[0_0_16px_rgba(76,201,240,.4)]"
              : "border-white/10",
          ),
          children: [
            p.jsxs("div", {
              className: "flex items-center gap-3",
              children: [
                p.jsx("img", {
                  src: Th(u.id, u.hue),
                  alt: u.name,
                  className: xe(
                    "h-[84px] w-[84px] shrink-0",
                    !f && "brightness-50 grayscale",
                  ),
                  draggable: !1,
                }),
                p.jsxs("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    p.jsx("div", {
                      className: "text-xl font-black leading-tight",
                      children: u.name,
                    }),
                    p.jsx("div", {
                      className: "text-[13px] leading-snug text-slate-300",
                      children: u.desc,
                    }),
                  ],
                }),
              ],
            }),
            p.jsxs("div", {
              className: "mt-2 grid grid-cols-4 gap-1.5 text-center text-xs",
              children: [
                p.jsx(Ts, { label: "HP", v: no(u.hp), good: u.hp >= 1 }),
                p.jsx(Ts, { label: "Урон", v: no(u.dmg), good: u.dmg >= 1 }),
                p.jsx(Ts, {
                  label: "Скорость",
                  v: no(u.rate),
                  good: u.rate >= 1,
                }),
                p.jsx(Ts, {
                  label: "Крит",
                  v: `+${Math.round(u.crit * 100 + 5)}%`,
                  good: u.crit > 0,
                }),
              ],
            }),
            v &&
              p.jsxs("div", {
                className: "mt-1.5 text-[13px] text-amber-200",
                children: ["Старт: ", v],
              }),
            p.jsx("div", {
              className: "mt-2.5",
              children: f
                ? p.jsx(Kt, {
                    tone: d ? "gray" : "cyan",
                    disabled: d,
                    className: "w-full py-2.5",
                    onClick: () => s((g) => ({ ...g, ship: u.id })),
                    children: d ? "✔ Выбран" : "Выбрать",
                  })
                : p.jsxs(Kt, {
                    tone: b ? "gold" : "gray",
                    className: "w-full py-2.5",
                    onClick: () => {
                      if (!b)
                        return o(
                          h && c.cores < h
                            ? "Не хватает ядер перерождения"
                            : "Не хватает осколков",
                        );
                      (gt.play("level"),
                        s((g) => ({
                          ...g,
                          shards: g.shards - y,
                          cores: g.cores - h,
                          ships: [...g.ships, u.id],
                          ship: u.id,
                        })),
                        o(`${u.name} открыт!`));
                    },
                    children: [
                      "Открыть: ",
                      y > 0 && p.jsxs(p.Fragment, { children: ["💎 ", Ye(y)] }),
                      h > 0 && p.jsxs(p.Fragment, { children: ["⚛️ ", h] }),
                    ],
                  }),
            }),
          ],
        },
        u.id,
      );
    }),
  });
}
function Ts({ label: c, v: s, good: o }) {
  return p.jsxs("div", {
    className: "rounded-lg bg-black/40 py-1",
    children: [
      p.jsx("div", {
        className: xe(
          "text-sm font-extrabold",
          o ? "text-emerald-300" : "text-rose-300",
        ),
        children: s,
      }),
      p.jsx("div", { className: "text-slate-400", children: c }),
    ],
  });
}
function fv({ save: c, update: s, toast: o }) {
  const [u, f] = zt.useState(!1),
    d = yo(c.cycleBest),
    y = c.cycleBest >= ro,
    h = yo(c.cycleBest + 5);
  return p.jsxs("div", {
    className: "scroll-y h-full space-y-3 px-3 pb-3",
    children: [
      p.jsxs(ai, {
        className:
          "border-violet-400/30 bg-gradient-to-b from-violet-900/40 to-slate-900/70",
        children: [
          p.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              p.jsx("div", { className: "text-5xl", children: "♻️" }),
              p.jsxs("div", {
                children: [
                  p.jsx("div", {
                    className: "text-xl font-black leading-tight",
                    children: "Перерождение",
                  }),
                  p.jsxs("div", {
                    className: "text-[13px] leading-snug text-slate-300",
                    children: [
                      "Сбрасывает древо улучшений и осколки, но даёт ",
                      p.jsx("b", {
                        className: "text-violet-300",
                        children: "ядра ⚛️",
                      }),
                      " и постоянный бонус: +5% урона/HP и +10% осколков за каждое перерождение.",
                    ],
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "mt-3 grid grid-cols-3 gap-2 text-center",
            children: [
              p.jsx(io, {
                label: "Лучшая волна цикла",
                value: String(c.cycleBest),
              }),
              p.jsx(io, {
                label: "Получишь ядер",
                value: `⚛️ ${d}`,
                accent: !0,
              }),
              p.jsx(io, { label: "Перерождений", value: String(c.rebirths) }),
            ],
          }),
          y
            ? p.jsxs("div", {
                className: "mt-3 text-center text-[13px] text-slate-300",
                children: [
                  "Дойдёшь до волны ",
                  c.cycleBest + 5,
                  " — получишь ⚛️ ",
                  h,
                  ". Вложено в древо: ",
                  lv(c),
                  " ур.",
                ],
              })
            : p.jsxs("div", {
                className:
                  "mt-3 rounded-xl bg-black/40 p-2.5 text-center text-sm text-amber-200",
                children: [
                  "Доберись до волны ",
                  ro,
                  ", чтобы переродиться. Сейчас: ",
                  c.cycleBest,
                  ".",
                ],
              }),
          p.jsx(Kt, {
            tone: "violet",
            disabled: !y,
            className: "mt-3 w-full py-3 text-lg",
            onClick: () => f(!0),
            children: "♻️ Переродиться",
          }),
        ],
      }),
      p.jsxs("div", {
        className: "flex items-center justify-between px-1",
        children: [
          p.jsx("div", {
            className: "text-lg font-black",
            children: "Дар предков",
          }),
          p.jsxs("div", {
            className:
              "rounded-full bg-black/40 px-3 py-1 text-base font-extrabold text-violet-300",
            children: ["⚛️ ", c.cores],
          }),
        ],
      }),
      W0.map((b) => {
        const v = ln(c, b.id),
          g = v >= b.max,
          _ = tv(c, b.id);
        return p.jsxs(
          "div",
          {
            className:
              "flex items-center gap-3 rounded-2xl border border-violet-400/20 bg-slate-900/80 p-2.5",
            children: [
              p.jsx("div", {
                className:
                  "flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl border-2 border-violet-400/70 bg-[#0b1030] text-2xl",
                children: b.icon,
              }),
              p.jsxs("div", {
                className: "min-w-0 flex-1",
                children: [
                  p.jsxs("div", {
                    className: "flex items-baseline justify-between gap-2",
                    children: [
                      p.jsx("div", {
                        className: "text-[15px] font-extrabold leading-tight",
                        children: b.name,
                      }),
                      p.jsxs("div", {
                        className: "shrink-0 text-sm font-bold text-slate-300",
                        children: [v, "/", b.max],
                      }),
                    ],
                  }),
                  p.jsx("div", {
                    className: "text-[13px] leading-snug text-slate-300",
                    children:
                      v === 0
                        ? b.fmt(b.per)
                        : g
                          ? b.fmt(v * b.per)
                          : `${b.fmt(v * b.per)} → ${b.fmt((v + 1) * b.per).replace(/^[+−]/, "")}`,
                  }),
                ],
              }),
              p.jsx("button", {
                disabled: g,
                onClick: () => {
                  if (!_.ok) return o(_.reason ?? "Нельзя");
                  (gt.play("level"),
                    s((U) => ({
                      ...U,
                      cores: U.cores - _.cost,
                      perks: { ...U.perks, [b.id]: ln(U, b.id) + 1 },
                    })));
                },
                className: xe(
                  "w-[70px] shrink-0 rounded-xl px-1 py-2 text-center text-sm font-extrabold transition active:scale-90",
                  g
                    ? "bg-emerald-600/40 text-emerald-200"
                    : _.ok
                      ? "bg-gradient-to-b from-fuchsia-400 to-violet-600 text-white"
                      : "bg-slate-700/80 text-slate-300",
                ),
                children: g
                  ? "МАКС"
                  : p.jsxs(p.Fragment, { children: ["⚛️ ", I0(b, v)] }),
              }),
            ],
          },
          b.id,
        );
      }),
      u &&
        p.jsx(vo, {
          onClose: () => f(!1),
          children: p.jsxs("div", {
            className: "text-center",
            children: [
              p.jsx("div", { className: "text-5xl", children: "♻️" }),
              p.jsx("div", {
                className: "mt-1 text-2xl font-black",
                children: "Переродиться?",
              }),
              p.jsxs("p", {
                className: "mt-2 text-[15px] leading-snug text-slate-300",
                children: [
                  "Ты получишь ",
                  p.jsxs("b", {
                    className: "text-violet-300",
                    children: ["⚛️ ", d],
                  }),
                  ". Древо улучшений сбросится, осколки",
                  ln(c, "c_keep") > 0 ? " (кроме доли «Сейфа»)" : "",
                  " обнулятся (",
                  Ye(c.shards),
                  " 💎). Корабли, ядра и дары предков останутся.",
                ],
              }),
              p.jsxs("div", {
                className: "mt-4 grid grid-cols-2 gap-3",
                children: [
                  p.jsx(Kt, {
                    tone: "gray",
                    onClick: () => f(!1),
                    children: "Отмена",
                  }),
                  p.jsx(Kt, {
                    tone: "violet",
                    onClick: () => {
                      (s((b) => ev(b)),
                        f(!1),
                        gt.play("level"),
                        o(`Перерождение! +${d} ядер`));
                    },
                    children: "Да!",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
function io({ label: c, value: s, accent: o }) {
  return p.jsxs("div", {
    className: "rounded-xl bg-black/40 px-1 py-2",
    children: [
      p.jsx("div", {
        className: xe("text-lg font-black", o && "text-violet-300"),
        children: s,
      }),
      p.jsx("div", {
        className: "text-xs leading-tight text-slate-400",
        children: c,
      }),
    ],
  });
}
function rv({ save: c, update: s, replace: o, toast: u }) {
  const f = zt.useRef(null),
    [d, y] = zt.useState(null),
    [h, b] = zt.useState(0),
    v = (g, _) => s((U) => ({ ...U, settings: { ...U.settings, [g]: _ } }));
  return p.jsxs("div", {
    className: "scroll-y h-full space-y-3 px-3 pb-3",
    children: [
      p.jsxs(ai, {
        children: [
          p.jsx("div", {
            className: "text-lg font-black",
            children: "💾 Сохранение",
          }),
          p.jsx("p", {
            className: "mt-1 text-[13px] leading-snug text-slate-300",
            children:
              "Прогресс автоматически хранится в браузере. Чтобы перенести его или сделать копию — сохрани в файл и загрузи позже.",
          }),
          p.jsxs("div", {
            className: "mt-3 grid grid-cols-2 gap-2.5",
            children: [
              p.jsx(Kt, {
                tone: "green",
                onClick: () => {
                  const g = sy(c);
                  u(`Файл сохранён: ${g}`);
                },
                children: "⬇ В файл",
              }),
              p.jsx(Kt, {
                tone: "cyan",
                onClick: () => f.current?.click(),
                children: "⬆ Из файла",
              }),
            ],
          }),
          p.jsx("input", {
            ref: f,
            type: "file",
            accept: ".json,application/json",
            className: "hidden",
            onChange: async (g) => {
              const _ = g.target.files?.[0];
              if (((g.target.value = ""), !!_))
                try {
                  y(await uy(_));
                } catch (U) {
                  u(
                    U instanceof Error
                      ? U.message
                      : "Не удалось прочитать файл",
                  );
                }
            },
          }),
        ],
      }),
      p.jsxs(ai, {
        children: [
          p.jsx("div", {
            className: "mb-2 text-lg font-black",
            children: "⚙️ Настройки",
          }),
          p.jsx(V0, {
            label: "Звук",
            on: c.settings.sound,
            onChange: (g) => {
              ((gt.enabled = g), g && gt.unlock(), v("sound", g));
            },
          }),
          p.jsx(V0, {
            label: "Вибрация",
            on: c.settings.vibe,
            onChange: (g) => v("vibe", g),
          }),
          p.jsx("div", {
            className: "mt-2 text-[15px] font-bold",
            children: "Графика",
          }),
          p.jsx("div", {
            className: "mt-1.5 grid grid-cols-3 gap-2",
            children: ["Авто", "Высокая", "Экономия"].map((g, _) =>
              p.jsx(
                "button",
                {
                  onClick: () =>
                    s((U) => ({
                      ...U,
                      settings: { ...U.settings, quality: _ },
                    })),
                  className: xe(
                    "rounded-xl border py-2 text-sm font-bold active:scale-95",
                    c.settings.quality === _
                      ? "border-cyan-400 bg-cyan-500/20"
                      : "border-white/10 bg-black/30",
                  ),
                  children: g,
                },
                g,
              ),
            ),
          }),
          p.jsx("div", {
            className: "mt-1 text-xs text-slate-400",
            children: "«Авто» сама снижает эффекты, если игра тормозит.",
          }),
        ],
      }),
      p.jsxs(ai, {
        children: [
          p.jsx("div", {
            className: "mb-1 text-lg font-black",
            children: "📊 Статистика",
          }),
          p.jsx(ra, { k: "Забегов", v: Ye(c.stats.runs) }),
          p.jsx(ra, { k: "Убито врагов", v: Ye(c.stats.kills) }),
          p.jsx(ra, { k: "Боссов повержено", v: Ye(c.stats.bosses) }),
          p.jsx(ra, { k: "Время в игре", v: xh(c.stats.time) }),
          p.jsx(ra, { k: "Осколков добыто", v: Ye(c.stats.shardsTotal) }),
          p.jsx(ra, { k: "Лучшая волна", v: String(c.bestWave) }),
          p.jsx(ra, { k: "Перерождений", v: String(c.rebirths) }),
        ],
      }),
      p.jsx(Kt, {
        tone: "red",
        className: "w-full",
        onClick: () => b(1),
        children: "🗑 Сбросить весь прогресс",
      }),
      p.jsx("div", {
        className: "pb-1 text-center text-xs text-slate-500",
        children: "Звёздный разлом · v1.0",
      }),
      d &&
        p.jsx(vo, {
          onClose: () => y(null),
          children: p.jsxs("div", {
            className: "text-center",
            children: [
              p.jsx("div", { className: "text-4xl", children: "📂" }),
              p.jsx("div", {
                className: "mt-1 text-xl font-black",
                children: "Загрузить сохранение?",
              }),
              p.jsx("p", {
                className: "mt-2 text-sm text-slate-300",
                children: "Текущий прогресс будет заменён.",
              }),
              p.jsxs("div", {
                className:
                  "mt-2 rounded-xl bg-black/40 p-2.5 text-left text-sm leading-relaxed",
                children: [
                  "💎 Осколки: ",
                  p.jsx("b", { children: Ye(d.shards) }),
                  p.jsx("br", {}),
                  "⚛️ Ядра: ",
                  p.jsx("b", { children: d.cores }),
                  " · ♻️ Перерождений: ",
                  p.jsx("b", { children: d.rebirths }),
                  p.jsx("br", {}),
                  "🏆 Лучшая волна: ",
                  p.jsx("b", { children: d.bestWave }),
                ],
              }),
              p.jsxs("div", {
                className: "mt-4 grid grid-cols-2 gap-3",
                children: [
                  p.jsx(Kt, {
                    tone: "gray",
                    onClick: () => y(null),
                    children: "Отмена",
                  }),
                  p.jsx(Kt, {
                    tone: "green",
                    onClick: () => {
                      (o(d), y(null), u("Сохранение загружено!"));
                    },
                    children: "Загрузить",
                  }),
                ],
              }),
            ],
          }),
        }),
      h > 0 &&
        p.jsx(vo, {
          onClose: () => b(0),
          children: p.jsxs("div", {
            className: "text-center",
            children: [
              p.jsx("div", { className: "text-4xl", children: "⚠️" }),
              p.jsx("div", {
                className: "mt-1 text-xl font-black",
                children: h === 1 ? "Сбросить прогресс?" : "Точно удалить всё?",
              }),
              p.jsx("p", {
                className: "mt-2 text-sm text-slate-300",
                children:
                  h === 1
                    ? "Будут удалены все улучшения, корабли и ядра."
                    : "Это действие нельзя отменить. Сначала сохрани файл, если нужна копия.",
              }),
              p.jsxs("div", {
                className: "mt-4 grid grid-cols-2 gap-3",
                children: [
                  p.jsx(Kt, {
                    tone: "gray",
                    onClick: () => b(0),
                    children: "Отмена",
                  }),
                  p.jsx(Kt, {
                    tone: "red",
                    onClick: () => {
                      h === 1
                        ? b(2)
                        : (o({ ...xo(), settings: c.settings }),
                          b(0),
                          u("Прогресс сброшен"));
                    },
                    children: h === 1 ? "Дальше" : "Удалить",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
function V0({ label: c, on: s, onChange: o }) {
  return p.jsxs("button", {
    onClick: () => o(!s),
    className: "flex w-full items-center justify-between py-1.5",
    children: [
      p.jsx("span", { className: "text-[15px] font-bold", children: c }),
      p.jsx("span", {
        className: xe(
          "relative h-7 w-12 rounded-full transition",
          s ? "bg-emerald-500" : "bg-slate-600",
        ),
        children: p.jsx("span", {
          className: xe(
            "absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all",
            s ? "left-[22px]" : "left-0.5",
          ),
        }),
      }),
    ],
  });
}
function ra({ k: c, v: s }) {
  return p.jsxs("div", {
    className:
      "flex justify-between border-b border-white/5 py-1 text-[15px] last:border-0",
    children: [
      p.jsx("span", { className: "text-slate-300", children: c }),
      p.jsx("b", { children: s }),
    ],
  });
}
const P = 540,
  li = 14,
  dv = 3.4,
  hv = 15,
  so = 16;
class Ql {
  items = [];
  cur = 0;
  constructor(s, o) {
    for (let u = 0; u < s; u++) this.items.push(o());
  }
  get() {
    const s = this.items.length;
    for (let o = 0; o < s; o++) {
      const u = (this.cur + o) % s,
        f = this.items[u];
      if (!f.a) return ((this.cur = u + 1), (f.a = !0), f);
    }
    return null;
  }
  clear() {
    for (const s of this.items) s.a = !1;
  }
}
const mv = [1, 1.3, 6, 2.5, 0.8, 3.5],
  yv = [95, 85, 48, 70, 175, 110],
  vv = [20, 20, 34, 24, 18, 28],
  bv = [1, 1.5, 5, 3, 1.5, 3],
  pv = [0.1, 0.1, 0.5, 0.25, 0.1, 0.18],
  uo = ["Матка Улья", "Жнец Бездны", "Левиафан"],
  K0 = [235, 275, 195, 330, 150],
  J0 = (c) => 1 + 0.12 * c + 0.012 * c * c,
  $0 = (c, s) => (8 + c * 1.1) * (1 + 0.1 * (s - 1)),
  co = (c) => Math.round(6 + 4 * c + 0.45 * c * c);
class xv {
  canvas;
  ctx;
  cfg;
  cb;
  base;
  P;
  H = 1170;
  S = 1;
  cssW = 360;
  cssH = 780;
  dpr = 1;
  prCap = 2;
  state = "play";
  spr;
  bd;
  bdCache = new Map();
  dirty = !0;
  raf = 0;
  lastTs = 0;
  destroyed = !1;
  px = P / 2;
  py = 900;
  tx = P / 2;
  ty = 900;
  tilt = 0;
  invuln = 0;
  hurtFlash = 0;
  fireT = 0;
  missileT = 2;
  novaT = 4;
  shieldT = 0;
  orbitA = 0;
  revives = 0;
  shake = 0;
  t = 0;
  wave = 1;
  waveT = 0;
  spawnT = 1;
  bossAlive = !1;
  bossRef = null;
  kills = 0;
  coins = 0;
  bossKills = 0;
  level = 1;
  xp = 0;
  need = co(1);
  pending = 0;
  rerolls = 0;
  lvls = {};
  offers = [];
  vacuum = 0;
  idc = 1;
  bgT = 0;
  bannerT = 0;
  bannerText = "";
  bannerSub = "";
  bannerSub2 = "";
  anomalyT = 0;
  fxq = 1;
  lowFx = !1;
  autoplay = !1;
  autoPick = !1;
  nextId = 1;
  bul;
  ebul;
  en;
  gems;
  parts;
  rings;
  txts;
  arcs;
  dragging = !1;
  dragId = -1;
  sx = 0;
  sy = 0;
  spx = 0;
  spy = 0;
  keys = {};
  frameAcc = 0;
  frameN = 0;
  badWindows = 0;
  tmpHit = [];
  cleanup = [];
  constructor(s, o, u) {
    ((this.canvas = s),
      (this.ctx = s.getContext("2d", { alpha: !1 })),
      (this.cfg = o),
      (this.cb = u),
      (this.base = o.base),
      (this.lowFx = o.quality === 2),
      (this.fxq = this.lowFx ? 0.5 : 1),
      (gt.enabled = o.sound));
    const f = this.base;
    ((this.P = {
      maxHp: f.maxHp,
      hp: f.maxHp,
      regen: f.regen,
      armor: f.armor,
      shieldMax: f.shields,
      shields: f.shields,
      dmgMul: f.dmgMul,
      rateMul: f.rateMul,
      crit: f.crit,
      critMul: f.critMul,
      guns: f.guns,
      pierce: 0,
      magnet: f.magnet,
      xpMul: f.xpMul,
      shardMul: f.shardMul,
      vamp: 0,
      missile: 0,
      chain: 0,
      orbit: 0,
      nova: 0,
      slow: 0,
      explode: 0,
    }),
      (this.bul = new Ql(240, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        dmg: 0,
        crit: !1,
        pierce: 0,
        kind: 0,
        ang: 0,
        tid: 0,
        tidx: 0,
        life: 0,
        hits: new Int32Array(6),
        nh: 0,
      }))),
      (this.ebul = new Ql(320, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        dmg: 0,
      }))),
      (this.en = new Ql(90, () => ({
        a: !1,
        id: 0,
        type: 0,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        hp: 0,
        maxHp: 0,
        r: 0,
        t: 0,
        ph: 0,
        spd: 0,
        cd: 0,
        flash: 0,
        slow: 0,
        slowF: 1,
        orbitCd: 0,
        xp: 0,
        ax: 0,
        boss: 0,
        hov: 0,
        rot: 0,
      }))),
      (this.gems = new Ql(200, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        v: 0,
        tier: 0,
        coin: !1,
      }))),
      (this.parts = new Ql(420, () => ({
        a: !1,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        max: 1,
        size: 1,
        col: 0,
        drag: 0,
      }))),
      (this.rings = new Ql(24, () => ({
        a: !1,
        x: 0,
        y: 0,
        r: 0,
        rmax: 0,
        life: 0,
        max: 1,
        col: 0,
        w: 4,
      }))),
      (this.txts = new Ql(20, () => ({
        a: !1,
        x: 0,
        y: 0,
        life: 0,
        text: "",
        col: "#fff",
        size: 24,
      }))),
      (this.arcs = new Ql(24, () => ({
        a: !1,
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        life: 0,
      }))),
      (this.revives = f.revives),
      (this.rerolls = f.rerolls),
      (this.wave = o.startWave ?? 1));
    for (const [d, y] of Object.entries(f.startCards)) {
      for (let h = 1; h <= y; h++) ha[d].apply(this.P, 1, h);
      this.lvls[d] = y;
    }
    (this.setSize(360, 780, 2),
      this.bindInput(),
      (this.invuln = 1.5),
      (this.shieldT = 0),
      this.banner(
        `Волна ${this.wave}`,
        `${f.anomaly.icon} ${f.anomaly.name}`,
        3.4,
        f.anomaly.id === "calm" ? "" : f.anomaly.desc,
      ),
      (this.anomalyT = 4),
      this.wave % 10 === 0 && this.spawnBoss(),
      f.startLevel > 0 &&
        ((this.level = 1 + f.startLevel),
        (this.need = co(this.level)),
        (this.pending = f.startLevel),
        this.openLevelUp()),
      (this.raf = requestAnimationFrame(this.loop)));
  }
  setSize(s, o, u) {
    ((this.cssW = s), (this.cssH = o), (this.dpr = u));
    const f = Math.min(u, this.prCap),
      d = Math.max(2, Math.round(s * f)),
      y = Math.max(2, Math.round(o * f)),
      h = d / P,
      b = y / h;
    ((this.H = Math.min(1500, Math.max(760, b))),
      (this.canvas.width !== d || this.canvas.height !== y) &&
        ((this.canvas.width = d), (this.canvas.height = y)),
      (!this.spr || Math.abs(this.spr.S - h) / h > 0.02) &&
        ((this.S = h),
        (this.spr = iv(h, this.base.shipId, this.base.hue)),
        this.bdCache.clear(),
        (this.bd = this.getBackdrop())),
      (this.S = h));
    const v = this.H * 0.3,
      g = this.H - 80;
    ((this.py > g || this.py < v) &&
      ((this.py = Math.min(g, Math.max(v, this.H - 220))), (this.ty = this.py)),
      (this.dirty = !0));
  }
  getBackdrop() {
    const s = K0[Math.floor((this.wave - 1) / 10) % K0.length];
    let o = this.bdCache.get(s);
    return (o || ((o = sv(this.S, s)), this.bdCache.set(s, o)), o);
  }
  bindInput() {
    const s = this.canvas,
      o = (v) => {
        const g = s.getBoundingClientRect();
        return {
          x: ((v.clientX - g.left) * P) / g.width,
          y: ((v.clientY - g.top) * this.H) / g.height,
        };
      },
      u = (v) => {
        gt.unlock();
        const g = o(v);
        if (
          this.state === "play" &&
          Math.hypot(g.x - (P - 42), g.y - 56) < 48
        ) {
          this.pause();
          return;
        }
        if (!this.dragging) {
          ((this.dragging = !0),
            (this.dragId = v.pointerId),
            (this.sx = g.x),
            (this.sy = g.y),
            (this.spx = this.tx),
            (this.spy = this.ty));
          try {
            s.setPointerCapture(v.pointerId);
          } catch {}
        }
      },
      f = (v) => {
        if (!this.dragging || v.pointerId !== this.dragId) return;
        const g = o(v);
        ((this.tx = this.spx + (g.x - this.sx) * 1.25),
          (this.ty = this.spy + (g.y - this.sy) * 1.25));
      },
      d = (v) => {
        v.pointerId === this.dragId && (this.dragging = !1);
      },
      y = (v) => {
        ((this.keys[v.key.toLowerCase()] = !0),
          (v.key === "Escape" || v.key.toLowerCase() === "p") &&
            (this.state === "pause" ? this.resume() : this.pause()));
      },
      h = (v) => {
        this.keys[v.key.toLowerCase()] = !1;
      },
      b = () => {
        document.hidden && this.pause();
      };
    (s.addEventListener("pointerdown", u),
      s.addEventListener("pointermove", f),
      s.addEventListener("pointerup", d),
      s.addEventListener("pointercancel", d),
      window.addEventListener("keydown", y),
      window.addEventListener("keyup", h),
      document.addEventListener("visibilitychange", b),
      this.cleanup.push(() => {
        (s.removeEventListener("pointerdown", u),
          s.removeEventListener("pointermove", f),
          s.removeEventListener("pointerup", d),
          s.removeEventListener("pointercancel", d),
          window.removeEventListener("keydown", y),
          window.removeEventListener("keyup", h),
          document.removeEventListener("visibilitychange", b));
      }));
  }
  destroy() {
    ((this.destroyed = !0),
      cancelAnimationFrame(this.raf),
      this.cleanup.forEach((s) => s()),
      (this.cleanup = []));
  }
  pause() {
    this.state === "play" &&
      ((this.state = "pause"),
      (this.dragging = !1),
      this.cb.onPause(!0),
      (this.dirty = !0));
  }
  resume() {
    this.state === "pause" &&
      ((this.state = "play"), (this.lastTs = 0), this.cb.onPause(!1));
  }
  surrender() {
    this.state !== "over" && this.finish(!1);
  }
  getOwned() {
    return Object.entries(this.lvls)
      .filter(([, s]) => s > 0)
      .map(([s, o]) => ({ id: s, lvl: o }));
  }
  getInfo() {
    return {
      wave: this.wave,
      level: this.level,
      kills: this.kills,
      hp: this.P.hp,
      maxHp: this.P.maxHp,
    };
  }
  rollOffers() {
    const s = this.P,
      o = [];
    for (const y of P0) {
      const h = this.lvls[y.id] || 0;
      if (h >= y.max) continue;
      let b = y.weight;
      (y.id === "heal"
        ? (b = s.hp < s.maxHp * 0.7 ? 9 : 0)
        : h > 0 && (b *= 1.6),
        b > 0 && o.push({ c: y, w: b }));
    }
    const u = [],
      f = this.base.choices,
      d = this.base.luck;
    for (let y = 0; y < f && o.length; y++) {
      let h = 0;
      for (const U of o) h += U.w;
      let b = Math.random() * h,
        v = 0;
      for (; v < o.length - 1 && ((b -= o[v].w), !(b <= 0)); v++);
      const g = o[v].c;
      o.splice(v, 1);
      let _ = 0;
      if (!g.fixed) {
        const U = Math.random(),
          q = 0.04 + d * 0.4 + this.wave * 0.0012,
          V = 0.24 + d + this.wave * 0.004;
        _ = U < q ? 2 : U < q + V ? 1 : 0;
      }
      u.push({ id: g.id, rarity: _ });
    }
    return (u.length || u.push({ id: "heal", rarity: 0 }), u);
  }
  openLevelUp() {
    ((this.state = "levelup"),
      (this.dragging = !1),
      (this.offers = this.rollOffers()),
      gt.play("level"),
      this.cb.onLevelUp(this.offers, this.rerolls, this.level),
      (this.dirty = !0),
      this.autoPick &&
        setTimeout(
          () =>
            this.state === "levelup" &&
            this.pickCard(Math.floor(Math.random() * this.offers.length)),
          0,
        ));
  }
  pickCard(s) {
    if (this.state !== "levelup") return;
    const o = this.offers[s];
    if (!o) return;
    const u = ha[o.id],
      f = (this.lvls[o.id] || 0) + 1;
    ((this.lvls[o.id] = f),
      u.apply(this.P, oo[o.rarity].mult, f),
      gt.play("pick"),
      this.pending--,
      this.addText(this.px, this.py - 70, u.name, oo[o.rarity].color, 26),
      this.pending > 0
        ? this.openLevelUp()
        : ((this.state = "play"),
          (this.lastTs = 0),
          (this.invuln = Math.max(this.invuln, 0.8)),
          this.cb.onLevelUp(null, this.rerolls, this.level)));
  }
  reroll() {
    this.state !== "levelup" ||
      this.rerolls <= 0 ||
      (this.rerolls--,
      (this.offers = this.rollOffers()),
      gt.play("click"),
      this.cb.onLevelUp(this.offers, this.rerolls, this.level));
  }
  loop = (s) => {
    if (!this.destroyed)
      if (
        ((this.raf = requestAnimationFrame(this.loop)), this.state === "play")
      ) {
        this.lastTs === 0 && (this.lastTs = s);
        const o = s - this.lastTs;
        if (o < 12) return;
        this.lastTs = s;
        const u = Math.min(0.033, o / 1e3);
        (this.update(u), this.render(), this.watchFps(o));
      } else this.dirty && (this.render(), (this.dirty = !1));
  };
  watchFps(s) {
    if (
      !(this.cfg.quality !== 0 || this.lowFx) &&
      ((this.frameAcc += Math.min(s, 100)), ++this.frameN >= 90)
    ) {
      const o = this.frameAcc / this.frameN;
      ((this.badWindows = o > 26 ? this.badWindows + 1 : 0),
        (this.frameAcc = 0),
        (this.frameN = 0),
        this.badWindows >= 2 &&
          ((this.lowFx = !0),
          (this.fxq = 0.5),
          (this.prCap = 1.25),
          this.setSize(this.cssW, this.cssH, this.dpr)));
    }
  }
  simulate(s, o = 1 / 30) {
    let u = Math.round(s / o);
    for (; u-- > 0 && this.state !== "over";) {
      if (this.state === "levelup") {
        this.pickCard(Math.floor(Math.random() * this.offers.length));
        continue;
      }
      if (this.state !== "play") break;
      this.update(o);
    }
  }
  update(s) {
    const o = this.P;
    ((this.t += s),
      (this.bgT += s * (this.bossAlive ? 30 : 50)),
      this.invuln > 0 && (this.invuln -= s),
      this.hurtFlash > 0 && (this.hurtFlash -= s),
      this.shake > 0 && (this.shake = Math.max(0, this.shake - s * 40)),
      this.bannerT > 0 && (this.bannerT -= s),
      this.anomalyT > 0 && (this.anomalyT -= s),
      this.vacuum > 0 && (this.vacuum -= s),
      this.autoplay && this.botSteer());
    const u = this.keys;
    ((u.arrowleft || u.a) && (this.tx -= 520 * s),
      (u.arrowright || u.d) && (this.tx += 520 * s),
      (u.arrowup || u.w) && (this.ty -= 520 * s),
      (u.arrowdown || u.s) && (this.ty += 520 * s),
      (this.tx = Math.min(P - 34, Math.max(34, this.tx))),
      (this.ty = Math.min(this.H - 80, Math.max(this.H * 0.3, this.ty))));
    const f = this.px,
      d = Math.min(1, s * 20);
    ((this.px += (this.tx - this.px) * d),
      (this.py += (this.ty - this.py) * d),
      (this.tilt +=
        (Math.max(-0.4, Math.min(0.4, (this.px - f) * 0.05)) - this.tilt) *
        Math.min(1, s * 12)),
      o.regen > 0 &&
        o.hp < o.maxHp &&
        (o.hp = Math.min(o.maxHp, o.hp + o.regen * s)),
      o.shields < o.shieldMax &&
        ((this.shieldT += s),
        this.shieldT >= 11 - o.shieldMax &&
          ((this.shieldT = 0),
          o.shields++,
          this.ring(this.px, this.py, 70, 6, 0.4))));
    let y = dv * o.rateMul,
      h = 1;
    (y > so && ((h = y / so), (y = so)), (this.fireT -= s));
    let b = 0;
    for (; this.fireT <= 0 && b++ < 3;) (this.fire(h), (this.fireT += 1 / y));
    for (
      this.fireT < -0.2 && (this.fireT = 0),
        o.missile > 0 &&
          ((this.missileT -= s),
          this.missileT <= 0 &&
            ((this.missileT = 3.4 - 0.3 * o.missile),
            this.fireMissiles(o.missile + 1))),
        o.nova > 0 &&
          ((this.novaT -= s),
          this.novaT <= 0 &&
            ((this.novaT = 7.5 - 0.8 * o.nova),
            this.nova(
              240 + 25 * o.nova,
              li * o.dmgMul * (2.5 + 0.5 * o.nova),
            ))),
        o.orbit > 0 && this.updateOrbit(s),
        this.updateWave(s),
        this.updateEnemies(s),
        this.updateBullets(s),
        this.updateEBullets(s),
        this.updateGems(s),
        this.updateFx(s);
      this.xp >= this.need;
    )
      ((this.xp -= this.need),
        this.level++,
        (this.need = co(this.level)),
        this.pending++);
    (this.pending > 0 && this.state === "play" && this.openLevelUp(),
      o.hp <= 0 && this.state !== "over" && this.onDeath());
  }
  fire(s) {
    const o = this.P,
      u = o.guns,
      f = u > 4 ? 11 : 15;
    for (let d = 0; d < u; d++) {
      const y = this.bul.get();
      if (!y) return;
      const h = d - (u - 1) / 2,
        b = h * 0.05;
      ((y.x = this.px + h * f),
        (y.y = this.py - 32 + Math.abs(h) * 3),
        (y.vx = Math.sin(b) * 950),
        (y.vy = -Math.cos(b) * 950),
        (y.kind = 0),
        (y.crit = Math.random() < o.crit),
        (y.dmg = li * o.dmgMul * s * (y.crit ? o.critMul : 1)),
        (y.pierce = o.pierce),
        (y.nh = 0),
        (y.life = 1.6));
    }
    this.fxq === 1 && Math.random() < 0.35 && gt.play("shoot");
  }
  fireMissiles(s) {
    const o = this.P;
    for (let u = 0; u < s; u++) {
      const f = this.bul.get();
      if (!f) return;
      ((f.kind = 1),
        (f.x = this.px + (u - (s - 1) / 2) * 14),
        (f.y = this.py - 20),
        (f.ang = -Math.PI / 2 + (u - (s - 1) / 2) * 0.5),
        (f.vx = Math.cos(f.ang) * 380),
        (f.vy = Math.sin(f.ang) * 380),
        (f.crit = !1),
        (f.dmg = li * o.dmgMul * 2.6),
        (f.pierce = 0),
        (f.nh = 0),
        (f.life = 3.2),
        (f.tid = 0),
        (f.tidx = -1));
      const d = this.pickTarget(u);
      d && ((f.tid = d.id), (f.tidx = this.en.items.indexOf(d)));
    }
  }
  pickTarget(s) {
    let o = null,
      u = 1e9,
      f = 0;
    for (const d of this.en.items) {
      if (!d.a || d.y < 20) continue;
      const y =
        Math.hypot(d.x - this.px, d.y - this.py) +
        (f++ % 3 === s % 3 ? 0 : 120);
      y < u && ((u = y), (o = d));
    }
    return o;
  }
  nova(s, o) {
    (gt.play("nova"),
      (this.shake = Math.max(this.shake, 8)),
      this.ring(this.px, this.py, s, 4, 0.5),
      this.ring(this.px, this.py, s * 0.7, 6, 0.35));
    for (const u of this.en.items) {
      if (!u.a) continue;
      Math.hypot(u.x - this.px, u.y - this.py) < s + u.r &&
        this.hitEnemy(u, o, !1);
    }
    for (const u of this.ebul.items)
      u.a &&
        Math.hypot(u.x - this.px, u.y - this.py) < s &&
        ((u.a = !1), this.spark(u.x, u.y, 2, 6, 80));
  }
  updateOrbit(s) {
    const o = this.P;
    this.orbitA += s * 3.4;
    const u = o.orbit,
      f = u > 4 ? 98 : 84,
      d = li * o.dmgMul * 0.9;
    for (let y = 0; y < u; y++) {
      const h = this.orbitA + (y / u) * 6.2832,
        b = this.px + Math.cos(h) * f,
        v = this.py + Math.sin(h) * f;
      for (const g of this.en.items) {
        if (!g.a) continue;
        if (g.orbitCd > 0) {
          g.orbitCd -= s / u;
          continue;
        }
        const _ = g.x - b,
          U = g.y - v,
          q = g.r + 16;
        _ * _ + U * U < q * q && ((g.orbitCd = 0.3), this.hitEnemy(g, d, !1));
      }
      for (const g of this.ebul.items) {
        if (!g.a) continue;
        const _ = g.x - b,
          U = g.y - v;
        _ * _ + U * U < 576 && ((g.a = !1), this.spark(g.x, g.y, 2, 6, 70));
      }
    }
  }
  updateWave(s) {
    if (
      (this.bossAlive ||
        ((this.waveT += s), this.waveT >= hv && this.nextWave()),
      (this.spawnT -= s),
      this.spawnT <= 0)
    ) {
      const o = this.base.anomaly,
        u = this.base.diff;
      let f =
        Math.max(0.28, 1.05 * Math.pow(0.965, this.wave)) /
        o.spawn /
        (1 + 0.05 * (u - 1));
      (this.bossAlive && (f *= 2.6), (this.spawnT = f));
      let d = 0;
      for (const y of this.en.items) y.a && d++;
      d < 64 && this.spawnSomething();
    }
  }
  nextWave() {
    (this.wave++,
      (this.waveT = 0),
      (this.vacuum = 1.3),
      gt.play("wave"),
      (this.bd = this.getBackdrop()),
      this.banner(
        `Волна ${this.wave}`,
        this.wave % 10 === 0 ? "⚠ БОСС ⚠" : "",
        2,
      ),
      this.wave % 10 === 0 && this.spawnBoss());
  }
  spawnSomething() {
    const s = this.wave,
      o = this.base.anomaly;
    if (s >= 2 && Math.random() < 0.1) {
      const h = Math.random();
      if (h < 0.4)
        for (let b = 0; b < 5; b++)
          this.spawnEnemy(0, 70 + b * 100, -40 - (b % 2) * 30);
      else if (h < 0.75)
        for (let b = 0; b < 4; b++)
          this.spawnEnemy(1, 150 + (b % 2) * 240, -40 - b * 55);
      else
        for (let b = 0; b < 5; b++)
          this.spawnEnemy(0, P / 2 + (b - 2) * 90, -40 - Math.abs(b - 2) * 50);
      this.spawnT += 1.6;
      return;
    }
    const u = [
      10,
      s >= 2 ? 6 : 0,
      s >= 6 ? 2 + s * 0.05 : 0,
      s >= 4 ? 4 : 0,
      s >= 5 ? 2 + s * 0.08 : 0,
      o.rocks * 7 + (s >= 3 ? 1.5 : 0),
    ];
    let f = 0;
    for (const h of u) f += h;
    let d = Math.random() * f,
      y = 0;
    for (; y < 5 && ((d -= u[y]), !(d <= 0)); y++);
    this.spawnEnemy(y, 40 + Math.random() * (P - 80), -40);
  }
  spawnEnemy(s, o, u) {
    const f = this.en.get();
    if (!f) return null;
    const d = this.base.anomaly,
      y = this.base.diff;
    return (
      (f.id = this.nextId++),
      (f.type = s),
      (f.x = o),
      (f.y = u),
      (f.ax = o),
      (f.r = vv[s]),
      (f.maxHp = f.hp = 18 * mv[s] * J0(this.wave) * ho(y) * d.enemyHp),
      (f.spd = yv[s] * d.enemySpeed * Y0(y) * (0.9 + Math.random() * 0.2)),
      (f.vx = (Math.random() - 0.5) * 40),
      (f.vy = f.spd),
      (f.t = 0),
      (f.ph = Math.random() * 6.28),
      (f.cd = 1 + Math.random() * 1.5),
      (f.flash = 0),
      (f.slow = 0),
      (f.slowF = 1),
      (f.orbitCd = 0),
      (f.boss = 0),
      (f.hov = 100 + Math.random() * 200),
      (f.xp = bv[s] * (1 + this.wave * 0.1)),
      (f.rot = Math.random() * 6.28),
      s === 4 && ((f.vx = 0), (f.vy = f.spd * 0.6)),
      f
    );
  }
  spawnBoss() {
    const s = Math.floor(this.wave / 10),
      o = (s - 1) % 3,
      u = this.en.get();
    if (!u) return;
    const f = this.base.anomaly;
    ((u.id = this.nextId++),
      (u.type = 6),
      (u.boss = o + 1),
      (u.x = u.ax = P / 2),
      (u.y = -140),
      (u.r = 78),
      (u.maxHp = u.hp =
        1260 *
        J0(this.wave) *
        ho(this.base.diff) *
        f.enemyHp *
        (1 + 0.1 * (s - 1))),
      (u.spd = 0),
      (u.vx = 0),
      (u.vy = 0),
      (u.t = 0),
      (u.ph = 0),
      (u.cd = 2.2),
      (u.flash = 0),
      (u.slow = 0),
      (u.slowF = 1),
      (u.orbitCd = 0),
      (u.xp = 120 * (1 + this.wave * 0.1)),
      (u.rot = 0),
      (this.bossAlive = !0),
      (this.bossRef = u),
      this.banner(
        "⚠ БОСС ⚠",
        `${uo[o]}${s > 3 ? " " + "I".repeat(Math.min(5, Math.floor((s - 1) / 3))) : ""}`,
        3,
      ),
      gt.play("boss"));
  }
  shootAt(s, o, u = 0, f = 1) {
    const d = Math.atan2(this.py - s.y, this.px - s.x) + u;
    this.enemyBullet(s.x, s.y + s.r * 0.5, d, o, f);
  }
  enemyBullet(s, o, u, f, d = 1) {
    const y = this.ebul.get();
    if (!y) return;
    const h = f * Y0(this.base.diff);
    ((y.x = s),
      (y.y = o),
      (y.vx = Math.cos(u) * h),
      (y.vy = Math.sin(u) * h),
      (y.dmg = $0(this.wave, this.base.diff) * d));
  }
  bspeed() {
    return Math.min(340, 205 + this.wave * 2.4);
  }
  updateEnemies(s) {
    const o = this.px,
      u = this.py;
    for (const f of this.en.items) {
      if (!f.a) continue;
      ((f.t += s), f.flash > 0 && (f.flash -= s));
      let d = 1;
      f.slow > 0 && ((f.slow -= s), (d = f.slowF));
      const y = s * d;
      switch (f.type) {
        case 0:
          ((f.x += f.vx * y),
            (f.y += f.vy * y),
            (f.x < 25 || f.x > P - 25) && (f.vx = -f.vx));
          break;
        case 1:
          ((f.y += f.vy * y),
            (f.x = f.ax + Math.sin(f.t * 2.3 + f.ph) * 75),
            (f.x = Math.min(P - 24, Math.max(24, f.x))));
          break;
        case 2:
          ((f.y += f.vy * y),
            (f.x += Math.sin(f.t + f.ph) * 12 * y),
            (f.cd -= y),
            f.cd <= 0 &&
              f.y > 30 &&
              f.y < this.H * 0.65 &&
              ((f.cd = 2.6), this.shootAt(f, this.bspeed() * 0.85, 0, 1.3)));
          break;
        case 3: {
          if (
            (f.y < f.hov && f.t < 9
              ? (f.y += f.vy * 1.3 * y)
              : f.t >= 9
                ? (f.y += f.vy * 1.6 * y)
                : (f.x += Math.sin(f.t * 0.9 + f.ph) * 70 * y),
            (f.x = Math.min(P - 30, Math.max(30, f.x))),
            (f.cd -= y),
            f.cd <= 0 && f.y > 20)
          ) {
            f.cd = 2.1;
            const g = this.bspeed();
            this.wave >= 15
              ? (this.shootAt(f, g, -0.22),
                this.shootAt(f, g, 0),
                this.shootAt(f, g, 0.22))
              : this.wave >= 8
                ? (this.shootAt(f, g, -0.12), this.shootAt(f, g, 0.12))
                : this.shootAt(f, g);
          }
          break;
        }
        case 4: {
          const g = o - f.x,
            _ = u - f.y,
            U = Math.hypot(g, _) || 1,
            q = f.spd * (f.t < 0.6 ? 0.45 : 1),
            V = Math.min(1, y * 2.4);
          ((f.vx += ((g / U) * q - f.vx) * V),
            (f.vy += ((_ / U) * q - f.vy) * V),
            (f.x += f.vx * y),
            (f.y += f.vy * y),
            (f.rot = Math.atan2(f.vy, f.vx) - Math.PI / 2));
          break;
        }
        case 5:
          ((f.x += f.vx * y), (f.y += f.vy * y), (f.rot += y * 1.4));
          break;
        case 6:
          this.updateBoss(f, s);
          break;
      }
      if (f.y > this.H + 80 || f.x < -100 || f.x > P + 100) {
        f.a = !1;
        continue;
      }
      const h = f.x - o,
        b = f.y - u,
        v = f.r * (f.type === 6 ? 0.8 : 1) + 14;
      if (f.y > -20 && h * h + b * b < v * v) {
        const g = $0(this.wave, this.base.diff) * 1.5,
          _ = this.hurt(g);
        f.type !== 2 &&
          f.type !== 6 &&
          (_ || this.invuln > 0) &&
          this.killEnemy(f);
      }
    }
  }
  updateBoss(s, o) {
    const u = Math.floor(this.wave / 10),
      f = s.hp < s.maxHp * 0.4 ? 0.7 : 1,
      d = this.bspeed();
    if (s.y < 270) {
      s.y += 110 * o;
      return;
    }
    const y = P / 2 + Math.sin(s.t * 0.55) * (P / 2 - 130);
    ((s.x += (y - s.x) * Math.min(1, o * 2)),
      (s.y = 270 + Math.sin(s.t * 0.9) * 18),
      (s.cd -= o));
    const h = s.boss - 1;
    if (h === 0) {
      if (s.cd <= 0) {
        const b = s.ph++ % 3;
        if (((s.cd = 1.5 * f), b === 0)) {
          const v = 5 + Math.min(6, u);
          for (let g = 0; g < v; g++)
            this.shootAt(s, d * 1.1, (g - (v - 1) / 2) * 0.17);
        } else if (b === 1) {
          const v = 14 + 2 * Math.min(8, u),
            g = s.t;
          for (let _ = 0; _ < v; _++)
            this.enemyBullet(s.x, s.y + 30, g + (_ / v) * 6.2832, d * 0.85);
        } else {
          for (let v = 0; v < 2 + Math.min(3, u); v++)
            this.spawnEnemy(v % 2 ? 4 : 0, s.x + (v - 1.5) * 60, s.y + 40);
          for (let v = -1; v <= 1; v++) this.shootAt(s, d, v * 0.2);
        }
      }
    } else if (h === 1) {
      if (s.t % 7 < 4.5 && ((s.ph -= o), s.ph <= 0)) {
        s.ph = 0.12 * f;
        const v = u >= 3 ? 3 : 2;
        for (let g = 0; g < v; g++)
          this.enemyBullet(
            s.x,
            s.y + 20,
            s.t * 2.4 + (g / v) * 6.2832,
            d * 0.9,
          );
      }
      if (s.cd <= 0) {
        s.cd = 3.5 * f;
        for (let v = 0; v < 2 + Math.min(3, u); v++)
          this.spawnEnemy(4, s.x + (v - 1) * 70, s.y + 50);
        this.shootAt(s, d * 1.3);
      }
    } else {
      if (((s.ph -= o), s.ph <= 0)) {
        s.ph = 0.42 * f;
        for (let b = 0; b < 3; b++)
          this.enemyBullet(
            30 + Math.random() * (P - 60),
            s.y + 40,
            Math.PI / 2,
            d * 1,
          );
      }
      if (s.cd <= 0) {
        s.cd = 2.6 * f;
        const b = 16 + Math.min(10, u * 2);
        for (let v = 0; v < b; v++)
          this.enemyBullet(s.x, s.y + 20, (v / b) * 6.2832 + s.t, d * 0.8);
        for (let v = -1; v <= 1; v++) this.shootAt(s, d * 1.5, v * 0.12);
      }
    }
  }
  hitEnemy(s, o, u) {
    ((s.hp -= o),
      (s.flash = 0.07),
      u &&
        this.txts.items.length &&
        this.addText(
          s.x + (Math.random() - 0.5) * 20,
          s.y - s.r,
          String(Math.round(o)),
          "#ffd166",
          24,
        ),
      s.hp <= 0 ? this.killEnemy(s) : gt.play("hit"));
  }
  killEnemy(s) {
    if (!s.a) return;
    ((s.a = !1), this.kills++);
    const o = this.P;
    if (s.type === 6) {
      (this.bossKills++,
        (this.bossAlive = !1),
        (this.bossRef = null),
        gt.play("boom"),
        (this.shake = 16),
        this.explosion(s.x, s.y, 3));
      for (let u = 0; u < 14; u++)
        this.spawnGem(
          s.x + (Math.random() - 0.5) * 120,
          s.y + (Math.random() - 0.5) * 80,
          s.xp / 14,
          2,
          !1,
        );
      for (let u = 0; u < 10; u++)
        this.spawnGem(
          s.x + (Math.random() - 0.5) * 140,
          s.y + (Math.random() - 0.5) * 100,
          5 * (1 + this.wave * 0.06) * o.shardMul,
          0,
          !0,
        );
      for (const u of this.ebul.items)
        u.a && ((u.a = !1), this.spark(u.x, u.y, 1, 6, 60));
      for (const u of this.en.items)
        u.a && u.type !== 6 && this.hitEnemy(u, 1e9, !1);
      (this.nextWave(),
        (this.vacuum = 2),
        this.banner("Босс повержен!", `Волна ${this.wave}`, 2.6));
      return;
    }
    (gt.play("boom"),
      this.explosion(s.x, s.y, s.type === 2 ? 1.5 : 1),
      this.spawnGem(s.x, s.y, s.xp, s.xp > 8 ? 2 : s.xp > 3 ? 1 : 0, !1),
      Math.random() < pv[s.type] &&
        this.spawnGem(
          s.x + 10,
          s.y,
          2 * (1 + this.wave * 0.06) * o.shardMul,
          0,
          !0,
        ),
      o.vamp > 0 &&
        o.hp < o.maxHp &&
        (o.hp = Math.min(o.maxHp, o.hp + o.vamp)));
  }
  spawnGem(s, o, u, f, d) {
    const y = this.gems.get();
    if (!y) {
      d ? (this.coins += u) : (this.xp += u * this.P.xpMul);
      return;
    }
    ((y.x = s), (y.y = o));
    const h = Math.random() * 6.2832,
      b = 30 + Math.random() * 80;
    ((y.vx = Math.cos(h) * b),
      (y.vy = Math.sin(h) * b - 30),
      (y.v = u),
      (y.tier = f),
      (y.coin = d));
  }
  updateBullets(s) {
    const o = this.P,
      u = this.en.items;
    for (const f of this.bul.items)
      if (f.a) {
        if (
          ((f.life -= s),
          f.kind === 1 && this.steerMissile(f, s),
          (f.x += f.vx * s),
          (f.y += f.vy * s),
          f.life <= 0 ||
            f.y < -40 ||
            f.y > this.H + 40 ||
            f.x < -40 ||
            f.x > P + 40)
        ) {
          f.a = !1;
          continue;
        }
        f.kind === 1 &&
          Math.random() < 0.6 &&
          this.addPart(
            f.x - f.vx * 0.02,
            f.y - f.vy * 0.02,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30,
            0.35,
            9,
            1,
            3,
          );
        for (let d = 0; d < u.length; d++) {
          const y = u[d];
          if (!y.a || y.y < -10) continue;
          const h = y.x - f.x,
            b = y.y - f.y,
            v = y.r + (f.kind ? 10 : 7);
          if (h * h + b * b > v * v) continue;
          let g = !1;
          for (let _ = 0; _ < f.nh; _++) f.hits[_] === y.id && (g = !0);
          if (!g) {
            (this.hitEnemy(y, f.dmg, f.crit),
              this.spark(f.x, f.y, 0, 2, 120),
              o.slow > 0 &&
                ((y.slow = 1.6), (y.slowF = Math.max(0.4, 1 - 0.2 * o.slow))),
              f.kind === 1
                ? (this.aoe(f.x, f.y, 70, f.dmg * 0.6, y),
                  this.explosion(f.x, f.y, 0.8),
                  (f.a = !1))
                : (o.explode > 0 &&
                    this.aoe(f.x, f.y, 45 + 10 * o.explode, f.dmg * 0.35, y),
                  o.chain > 0 &&
                    Math.random() < 0.15 + 0.07 * o.chain &&
                    this.chain(y, f.dmg * 0.6),
                  f.pierce > 0 && f.nh < 6
                    ? ((f.hits[f.nh++] = y.id), f.pierce--)
                    : (f.a = !1)));
            break;
          }
        }
      }
  }
  steerMissile(s, o) {
    let u = null;
    if (s.tidx >= 0) {
      const d = this.en.items[s.tidx];
      d.a && d.id === s.tid && (u = d);
    }
    u ||
      ((u = this.pickTarget(0)),
      u && ((s.tid = u.id), (s.tidx = this.en.items.indexOf(u))));
    const f = Math.min(640, Math.hypot(s.vx, s.vy) + 500 * o);
    if (u) {
      let y = Math.atan2(u.y - s.y, u.x - s.x) - s.ang;
      for (; y > Math.PI;) y -= 6.2832;
      for (; y < -Math.PI;) y += 6.2832;
      s.ang += Math.max(-6 * o, Math.min(6 * o, y));
    }
    ((s.vx = Math.cos(s.ang) * f), (s.vy = Math.sin(s.ang) * f));
  }
  aoe(s, o, u, f, d) {
    this.ring(s, o, u, 3, 0.25, 1);
    for (const y of this.en.items) {
      if (!y.a || y === d) continue;
      const h = y.x - s,
        b = y.y - o,
        v = u + y.r;
      h * h + b * b < v * v && this.hitEnemy(y, f, !1);
    }
  }
  chain(s, o) {
    const u = this.tmpHit;
    ((u.length = 0), u.push(s));
    let f = s.x,
      d = s.y;
    const y = this.P.chain + 1;
    for (let h = 0; h < y; h++) {
      let b = null,
        v = 48400;
      for (const _ of this.en.items) {
        if (!_.a || _.y < 0 || u.includes(_)) continue;
        const U = (_.x - f) ** 2 + (_.y - d) ** 2;
        U < v && ((v = U), (b = _));
      }
      if (!b) break;
      const g = this.arcs.get();
      (g &&
        ((g.x1 = f), (g.y1 = d), (g.x2 = b.x), (g.y2 = b.y), (g.life = 0.18)),
        (f = b.x),
        (d = b.y),
        u.push(b),
        this.hitEnemy(b, o, !1));
    }
  }
  updateEBullets(s) {
    const o = this.px,
      u = this.py;
    for (const f of this.ebul.items) {
      if (!f.a) continue;
      if (
        ((f.x += f.vx * s),
        (f.y += f.vy * s),
        f.y > this.H + 30 || f.y < -60 || f.x < -30 || f.x > P + 30)
      ) {
        f.a = !1;
        continue;
      }
      const d = f.x - o,
        y = f.y - u;
      d * d + y * y < 484 &&
        ((f.a = !1), this.hurt(f.dmg), this.spark(f.x, f.y, 2, 5, 100));
    }
  }
  hurt(s) {
    if (this.invuln > 0) return !1;
    const o = this.P;
    if (((this.invuln = 0.7), o.shields > 0))
      return (
        o.shields--,
        (this.shieldT = 0),
        this.ring(this.px, this.py, 80, 6, 0.4),
        (this.shake = Math.max(this.shake, 5)),
        gt.play("nova"),
        !1
      );
    if (
      ((o.hp -= s * (1 - o.armor)),
      (this.hurtFlash = 0.35),
      (this.shake = Math.max(this.shake, 10)),
      this.spark(this.px, this.py, 2, 10, 160),
      gt.play("hurt"),
      this.cfg.vibe && navigator.vibrate)
    )
      try {
        navigator.vibrate(40);
      } catch {}
    return !0;
  }
  onDeath() {
    if (this.revives > 0) {
      (this.revives--,
        (this.P.hp = this.P.maxHp * 0.6),
        (this.invuln = 2.5),
        this.nova(420, li * this.P.dmgMul * 6),
        this.banner("Феникс!", "Воскрешение", 1.6));
      return;
    }
    this.finish(!0);
  }
  finish(s) {
    ((this.state = "over"), this.explosion(this.px, this.py, 2));
    const o = this.wave,
      u = (Math.pow(o, 1.6) * 2.2 + this.kills * 0.15) * this.P.shardMul,
      f = Math.floor((this.coins + u) * ph(this.base.diff));
    ((this.dirty = !0),
      this.render(),
      this.cb.onOver({
        wave: o,
        kills: this.kills,
        time: this.t,
        coins: Math.floor(this.coins),
        shards: f,
        bosses: this.bossKills,
        level: this.level,
        died: s,
        anomaly: this.base.anomaly.name,
        cards: this.getOwned(),
      }));
  }
  updateGems(s) {
    const o = this.P,
      u = this.px,
      f = this.py,
      d = o.magnet,
      y = this.vacuum > 0;
    for (const h of this.gems.items) {
      if (!h.a) continue;
      const b = u - h.x,
        v = f - h.y,
        g = b * b + v * v;
      if (y || g < d * d) {
        const _ = Math.sqrt(g) || 1,
          U = y ? 1e3 : 320 + (1 - _ / d) * 700;
        ((h.vx += ((b / _) * U - h.vx) * Math.min(1, s * 8)),
          (h.vy += ((v / _) * U - h.vy) * Math.min(1, s * 8)));
      } else
        ((h.vx *= 1 - Math.min(1, s * 2)),
          (h.vy += (70 - h.vy) * Math.min(1, s * 2)));
      if (
        ((h.x += h.vx * s),
        (h.y += h.vy * s),
        h.y > this.H + 30 || h.x < -30 || h.x > P + 30)
      ) {
        h.a = !1;
        continue;
      }
      g < 900 &&
        ((h.a = !1),
        h.coin
          ? ((this.coins += h.v), gt.play("coin"))
          : ((this.xp += h.v * o.xpMul), gt.play("pick")));
    }
  }
  addPart(s, o, u, f, d, y, h, b) {
    const v = this.parts.get();
    v &&
      ((v.x = s),
      (v.y = o),
      (v.vx = u),
      (v.vy = f),
      (v.life = v.max = d),
      (v.size = y),
      (v.col = h),
      (v.drag = b));
  }
  spark(s, o, u, f, d) {
    f = Math.max(1, Math.round(f * this.fxq));
    for (let y = 0; y < f; y++) {
      const h = Math.random() * 6.2832,
        b = d * (0.3 + Math.random() * 0.7);
      this.addPart(
        s,
        o,
        Math.cos(h) * b,
        Math.sin(h) * b,
        0.25 + Math.random() * 0.3,
        8 + Math.random() * 8,
        u,
        3,
      );
    }
  }
  explosion(s, o, u) {
    const f = Math.round(14 * u * this.fxq);
    for (let d = 0; d < f; d++) {
      const y = Math.random() * 6.2832,
        h = (60 + Math.random() * 220) * Math.sqrt(u);
      this.addPart(
        s,
        o,
        Math.cos(y) * h,
        Math.sin(y) * h,
        0.35 + Math.random() * 0.45,
        (14 + Math.random() * 16) * Math.sqrt(u),
        Math.random() < 0.6 ? 1 : 2,
        3.5,
      );
    }
    (this.addPart(s, o, 0, 0, 0.3, 60 * u, 0, 0),
      this.ring(s, o, 40 + 30 * u, 3, 0.3, 1));
  }
  ring(s, o, u, f, d, y = 6) {
    const h = this.rings.get();
    h &&
      ((h.x = s),
      (h.y = o),
      (h.r = 4),
      (h.rmax = u),
      (h.life = h.max = d),
      (h.col = y),
      (h.w = f));
  }
  addText(s, o, u, f, d) {
    const y = this.txts.get();
    y &&
      ((y.x = Math.min(P - 60, Math.max(60, s))),
      (y.y = o),
      (y.text = u),
      (y.col = f),
      (y.size = d),
      (y.life = 0.9));
  }
  banner(s, o, u, f = "") {
    ((this.bannerText = s),
      (this.bannerSub = o),
      (this.bannerSub2 = f),
      (this.bannerT = u));
  }
  updateFx(s) {
    for (const o of this.parts.items) {
      if (!o.a) continue;
      if (((o.life -= s), o.life <= 0)) {
        o.a = !1;
        continue;
      }
      const u = Math.max(0, 1 - o.drag * s);
      ((o.vx *= u), (o.vy *= u), (o.x += o.vx * s), (o.y += o.vy * s));
    }
    for (const o of this.rings.items)
      o.a &&
        ((o.life -= s),
        o.life <= 0
          ? (o.a = !1)
          : (o.r = o.rmax * (1 - Math.pow(o.life / o.max, 2))));
    for (const o of this.txts.items)
      o.a && ((o.life -= s), (o.y -= 50 * s), o.life <= 0 && (o.a = !1));
    for (const o of this.arcs.items)
      o.a && ((o.life -= s), o.life <= 0 && (o.a = !1));
  }
  botSteer() {
    let s = this.px,
      o = -1e9;
    for (let u = 50; u <= P - 50; u += 25) {
      let f = 0;
      for (const h of this.ebul.items) {
        if (!h.a) continue;
        const b = this.py - h.y;
        if (b < -30 || b > 380) continue;
        const v = h.x + h.vx * (b / Math.max(60, h.vy || 60)),
          g = Math.abs(v - u);
        g < 70 && (f += ((70 - g) / 70) * (1 - Math.max(0, b) / 480));
      }
      for (const h of this.en.items) {
        if (!h.a) continue;
        const b = this.py - h.y;
        if (b < -40 || b > 300) continue;
        Math.abs(h.x - u) < h.r + 50 && (f += 1.3);
      }
      let d = 0;
      for (const h of this.gems.items)
        h.a &&
          Math.abs(h.x - u) < 80 &&
          h.y > this.py - 220 &&
          h.y < this.py + 60 &&
          (d += 0.05);
      for (const h of this.en.items)
        h.a &&
          h.y > 0 &&
          Math.abs(h.x - u) < 36 &&
          (d += 0.35 * (h.y / this.H));
      const y = -f * 4 + d - Math.abs(u - this.px) * 0.002;
      y > o && ((o = y), (s = u));
    }
    ((this.tx = s), (this.ty = this.H - 230));
  }
  drawTile(s, o) {
    const u = this.ctx;
    let f = -(((o % pe) + pe) % pe);
    for (; f < this.H; f += pe) u.drawImage(s, 0, f, en, pe + 1);
  }
  img(s, o, u, f = 1) {
    const d = s.w * f,
      y = s.h * f;
    this.ctx.drawImage(s.c, o - d / 2, u - y / 2, d, y);
  }
  render() {
    const s = this.ctx,
      o = this.S,
      u = this.spr,
      f = this.H;
    (s.setTransform(o, 0, 0, o, 0, 0),
      (s.globalAlpha = 1),
      (s.globalCompositeOperation = "source-over"),
      this.drawTile(this.bd.nebula, this.bgT * 0.35));
    {
      const h = this.bd.near;
      s.fillStyle = "#dfeaff";
      const b = this.bgT * 1.3;
      for (let v = 0; v < h.length; v += 4) {
        let g = (h[v + 1] + b) % pe;
        s.globalAlpha = h[v + 3];
        const _ = h[v + 2];
        for (; g < f; g += pe) s.fillRect(h[v], g, _, _ * 1.6);
      }
      s.globalAlpha = 1;
    }
    this.shake > 0 &&
      s.translate(
        (Math.random() - 0.5) * this.shake,
        (Math.random() - 0.5) * this.shake,
      );
    for (const h of this.gems.items)
      h.a && this.img(h.coin ? u.coin : u.gem[h.tier], h.x, h.y);
    for (const h of this.en.items) {
      if (!h.a) continue;
      if (h.type === 6) {
        const g = u.boss[h.boss - 1];
        (this.img(g, h.x, h.y),
          h.flash > 0 &&
            ((s.globalAlpha = 0.7),
            this.img(u.bossW[h.boss - 1], h.x, h.y),
            (s.globalAlpha = 1)));
        continue;
      }
      const b = u.enemy[h.type];
      (h.type === 4 || h.type === 5
        ? (s.save(),
          s.translate(h.x, h.y),
          s.rotate(h.rot),
          s.drawImage(b.c, -b.w / 2, -b.h / 2, b.w, b.h),
          h.flash > 0 &&
            ((s.globalAlpha = 0.7),
            s.drawImage(u.enemyW[h.type].c, -b.w / 2, -b.h / 2, b.w, b.h)),
          s.restore())
        : (this.img(b, h.x, h.y),
          h.flash > 0 &&
            ((s.globalAlpha = 0.7),
            this.img(u.enemyW[h.type], h.x, h.y),
            (s.globalAlpha = 1))),
        h.slow > 0 &&
          ((s.strokeStyle = "rgba(120,220,255,.7)"),
          (s.lineWidth = 3),
          s.beginPath(),
          s.arc(h.x, h.y, h.r + 4, 0, 6.2832),
          s.stroke()),
        h.type === 2 &&
          h.hp < h.maxHp &&
          ((s.fillStyle = "rgba(0,0,0,.6)"),
          s.fillRect(h.x - 56 / 2, h.y - h.r - 16, 56, 6),
          (s.fillStyle = "#ff9f43"),
          s.fillRect(h.x - 56 / 2, h.y - h.r - 16, (56 * h.hp) / h.maxHp, 6)));
    }
    for (const h of this.ebul.items) h.a && this.img(u.eb, h.x, h.y);
    for (const h of this.bul.items)
      h.a &&
        (h.kind === 1
          ? (s.save(),
            s.translate(h.x, h.y),
            s.rotate(h.ang + Math.PI / 2),
            s.drawImage(u.missile.c, -15, -28, 30, 56),
            s.restore())
          : this.img(u.pb, h.x, h.y, h.crit ? 1.35 : 1));
    if (this.P.orbit > 0) {
      const h = this.P.orbit,
        b = h > 4 ? 98 : 84;
      for (let v = 0; v < h; v++) {
        const g = this.orbitA + (v / h) * 6.2832;
        (s.save(),
          s.translate(this.px + Math.cos(g) * b, this.py + Math.sin(g) * b),
          s.rotate(g + Math.PI),
          s.drawImage(u.blade.c, -22, -22, 44, 44),
          s.restore());
      }
    }
    if (this.state !== "over") {
      const h = this.invuln > 0 && Math.floor(this.t * 14) % 2 === 0,
        b = 0.85 + Math.sin(this.t * 40) * 0.15;
      ((s.globalAlpha = h ? 0.45 : 1),
        s.save(),
        s.translate(this.px, this.py),
        s.rotate(this.tilt),
        (s.globalCompositeOperation = "lighter"),
        s.drawImage(u.flame.c, -15, 24, 30, 56 * b),
        (s.globalCompositeOperation = "source-over"),
        s.drawImage(u.ship.c, -54, -54, 108, 108),
        s.restore(),
        this.P.shields > 0 &&
          ((s.globalAlpha = 0.6 + Math.sin(this.t * 6) * 0.2),
          this.img(u.shield, this.px, this.py, 1.25)),
        (s.globalAlpha = 1));
    }
    s.globalCompositeOperation = "lighter";
    for (const h of this.parts.items) {
      if (!h.a) continue;
      const b = h.life / h.max;
      s.globalAlpha = b;
      const v = h.size * (0.4 + 0.6 * b);
      s.drawImage(u.glow[h.col].c, h.x - v, h.y - v, v * 2, v * 2);
    }
    s.lineWidth = 3;
    for (const h of this.rings.items)
      h.a &&
        ((s.globalAlpha = Math.min(1, (h.life / h.max) * 1.4)),
        (s.strokeStyle = Mh[h.col]),
        (s.lineWidth = h.w),
        s.beginPath(),
        s.arc(h.x, h.y, h.r, 0, 6.2832),
        s.stroke());
    for (const h of this.arcs.items) {
      if (!h.a) continue;
      s.globalAlpha = Math.min(1, h.life * 8);
      const b = (h.x1 + h.x2) / 2 + (Math.random() - 0.5) * 30,
        v = (h.y1 + h.y2) / 2 + (Math.random() - 0.5) * 30;
      ((s.strokeStyle = "rgba(90,200,255,.6)"),
        (s.lineWidth = 7),
        s.beginPath(),
        s.moveTo(h.x1, h.y1),
        s.lineTo(b, v),
        s.lineTo(h.x2, h.y2),
        s.stroke(),
        (s.strokeStyle = "#fff"),
        (s.lineWidth = 2),
        s.stroke());
    }
    ((s.globalAlpha = 1),
      (s.globalCompositeOperation = "source-over"),
      (s.textAlign = "center"),
      (s.textBaseline = "middle"),
      (s.lineJoin = "round"));
    for (const h of this.txts.items)
      h.a &&
        ((s.globalAlpha = Math.min(1, h.life * 2)),
        (s.font = `800 ${h.size}px system-ui, sans-serif`),
        (s.lineWidth = 5),
        (s.strokeStyle = "rgba(0,0,0,.75)"),
        s.strokeText(h.text, h.x, h.y),
        (s.fillStyle = h.col),
        s.fillText(h.text, h.x, h.y));
    ((s.globalAlpha = 1), s.setTransform(o, 0, 0, o, 0, 0));
    const d = this.P.hp < this.P.maxHp * 0.3 && this.state === "play",
      y = Math.max(
        this.hurtFlash * 1.6,
        d ? 0.25 + Math.sin(this.t * 5) * 0.1 : 0,
      );
    if (y > 0) {
      const h = s.createRadialGradient(
        P / 2,
        f / 2,
        f * 0.25,
        P / 2,
        f / 2,
        f * 0.72,
      );
      (h.addColorStop(0, "rgba(255,0,40,0)"),
        h.addColorStop(1, `rgba(255,0,40,${Math.min(0.7, y)})`),
        (s.fillStyle = h),
        s.fillRect(0, 0, P, f));
    }
    this.drawHud();
  }
  drawHud() {
    const s = this.ctx,
      o = this.spr,
      u = this.P;
    ((s.textBaseline = "middle"),
      (s.fillStyle = "rgba(0,0,0,.55)"),
      s.fillRect(0, 0, P, 12));
    const f = s.createLinearGradient(0, 0, P, 0);
    (f.addColorStop(0, "#35e0a1"),
      f.addColorStop(1, "#4cc9f0"),
      (s.fillStyle = f),
      s.fillRect(0, 0, P * Math.min(1, this.xp / this.need), 12));
    const d = 14,
      y = 26,
      h = 236,
      b = 34;
    ((s.fillStyle = "rgba(10,14,30,.75)"),
      s.beginPath(),
      s.roundRect(d, y, h, b, 10),
      s.fill());
    const v = Math.max(0, u.hp / u.maxHp),
      g = s.createLinearGradient(0, y, 0, y + b);
    (g.addColorStop(0, v > 0.3 ? "#ff7b8d" : "#ff3b3b"),
      g.addColorStop(1, v > 0.3 ? "#d6264a" : "#a30f1f"),
      (s.fillStyle = g),
      s.beginPath(),
      s.roundRect(d + 3, y + 3, Math.max(0, (h - 6) * v), b - 6, 8),
      s.fill(),
      (s.strokeStyle = "rgba(255,255,255,.35)"),
      (s.lineWidth = 2),
      s.beginPath(),
      s.roundRect(d, y, h, b, 10),
      s.stroke(),
      (s.textAlign = "center"),
      (s.font = "800 22px system-ui, sans-serif"),
      (s.fillStyle = "#fff"),
      (s.lineWidth = 4),
      (s.strokeStyle = "rgba(0,0,0,.6)"));
    const _ = `${Math.ceil(Math.max(0, u.hp))} / ${Math.round(u.maxHp)}`;
    (s.strokeText(_, d + h / 2, y + b / 2 + 1),
      s.fillText(_, d + h / 2, y + b / 2 + 1));
    for (let kt = 0; kt < u.shieldMax; kt++)
      ((s.fillStyle = kt < u.shields ? "#5fd0ff" : "rgba(95,208,255,.2)"),
        s.beginPath(),
        s.arc(d + 12 + kt * 22, y + b + 16, 8, 0, 6.2832),
        s.fill());
    ((s.font = "800 28px system-ui, sans-serif"), (s.lineWidth = 5));
    const U = `Волна ${this.wave}`;
    (s.strokeText(U, 352, 42),
      (s.fillStyle = "#fff"),
      s.fillText(U, 352, 42),
      (s.fillStyle = "rgba(10,14,30,.75)"),
      s.beginPath(),
      s.arc(P - 42, 56, 28, 0, 6.2832),
      s.fill(),
      (s.strokeStyle = "rgba(255,255,255,.5)"),
      (s.lineWidth = 2),
      s.stroke(),
      (s.fillStyle = "#fff"),
      s.fillRect(P - 52, 44, 8, 24),
      s.fillRect(P - 38, 44, 8, 24),
      (s.textAlign = "left"),
      (s.font = "800 22px system-ui, sans-serif"),
      (s.lineWidth = 4));
    const q = this.P.shieldMax > 0 ? 106 : 90,
      V = `Ур. ${this.level}`;
    (s.strokeText(V, 16, q),
      (s.fillStyle = "#7dffc8"),
      s.fillText(V, 16, q),
      (s.textAlign = "right"));
    const ht = String(Math.floor(this.coins));
    (s.strokeText(ht, P - 54, 100),
      (s.fillStyle = "#ffd166"),
      s.fillText(ht, P - 54, 100),
      s.drawImage(o.coin.c, P - 48, 85, 30, 30),
      (s.textAlign = "center"));
    const At = `☠ ${this.kills}`;
    (s.strokeText(At, 352, 82),
      (s.fillStyle = "#cfd8ee"),
      s.fillText(At, 352, 82));
    const F = this.bossRef;
    if (this.bossAlive && F && F.a) {
      const rt = (P - 420) / 2,
        mt = 128;
      ((s.fillStyle = "rgba(10,14,30,.8)"),
        s.beginPath(),
        s.roundRect(rt, mt, 420, 22, 8),
        s.fill(),
        (s.fillStyle = "#ff5d73"),
        s.beginPath(),
        s.roundRect(rt + 2, mt + 2, Math.max(0, 416 * (F.hp / F.maxHp)), 18, 6),
        s.fill(),
        (s.font = "800 20px system-ui, sans-serif"),
        (s.fillStyle = "#fff"),
        s.strokeText(uo[F.boss - 1], P / 2, mt - 12),
        s.fillText(uo[F.boss - 1], P / 2, mt - 12));
    }
    if (this.bannerT > 0) {
      const kt = Math.min(
        1,
        this.bannerT * 2,
        (3.4 - Math.min(3.4, this.bannerT)) * 3 + 0.2,
      );
      s.globalAlpha = Math.max(0, Math.min(1, kt));
      const rt = this.H * 0.3;
      if (
        ((s.font = "900 50px system-ui, sans-serif"),
        (s.lineWidth = 8),
        (s.strokeStyle = "rgba(0,0,0,.7)"),
        s.strokeText(this.bannerText, P / 2, rt),
        (s.fillStyle = "#fff"),
        s.fillText(this.bannerText, P / 2, rt),
        this.bannerSub)
      ) {
        let mt = 25;
        s.font = `700 ${mt}px system-ui, sans-serif`;
        const dt = s.measureText(this.bannerSub).width;
        (dt > P - 40 &&
          ((mt = Math.floor((25 * (P - 40)) / dt)),
          (s.font = `700 ${mt}px system-ui, sans-serif`)),
          (s.lineWidth = 5),
          s.strokeText(this.bannerSub, P / 2, rt + 50),
          (s.fillStyle = "#ffd166"),
          s.fillText(this.bannerSub, P / 2, rt + 50));
      }
      (this.bannerSub2 &&
        ((s.font = "600 22px system-ui, sans-serif"),
        (s.lineWidth = 4),
        s.strokeText(this.bannerSub2, P / 2, rt + 88),
        (s.fillStyle = "#e6ecff"),
        s.fillText(this.bannerSub2, P / 2, rt + 88)),
        (s.globalAlpha = 1));
    }
  }
}
function gv({ save: c, onResult: s, onExit: o, onRetry: u }) {
  const f = zt.useRef(null),
    d = zt.useRef(null),
    y = zt.useRef(null),
    h = zt.useRef(c),
    b = zt.useRef(s);
  b.current = s;
  const [v, g] = zt.useState(null),
    [_, U] = zt.useState(0),
    [q, V] = zt.useState(1),
    [ht, At] = zt.useState(!1),
    [F, kt] = zt.useState(null),
    [rt, mt] = zt.useState(!1);
  zt.useEffect(() => {
    const lt = h.current,
      ue = Py(lt, Iy());
    gt.enabled = lt.settings.sound;
    const jt = new xv(
      d.current,
      {
        base: ue,
        quality: lt.settings.quality,
        sound: lt.settings.sound,
        vibe: lt.settings.vibe,
      },
      {
        onLevelUp: (Ht, Lt, j) => {
          (g(Ht), U(Lt), V(j));
        },
        onOver: (Ht) => {
          (kt(Ht), b.current(Ht));
        },
        onPause: (Ht) => {
          (At(Ht), Ht || mt(!1));
        },
      },
    );
    ((y.current = jt), (window.__game = jt));
    const St = () => {
      const Ht = f.current.getBoundingClientRect();
      jt.setSize(Ht.width, Ht.height, window.devicePixelRatio || 1);
    };
    St();
    const Ft = new ResizeObserver(St);
    return (
      Ft.observe(f.current),
      () => {
        (Ft.disconnect(), jt.destroy(), (y.current = null));
      }
    );
  }, []);
  const dt = y.current,
    Ot = dt ? dt.getOwned() : [],
    tt = F && F.wave > h.current.bestWave,
    Q =
      F &&
      F.wave >= 10 &&
      h.current.diff === h.current.maxDiff &&
      h.current.maxDiff < 10;
  return p.jsxs("div", {
    ref: f,
    className: "absolute inset-0 select-none overflow-hidden bg-black",
    children: [
      p.jsx("canvas", { ref: d, className: "h-full w-full" }),
      v &&
        !F &&
        p.jsxs("div", {
          className:
            "absolute inset-0 z-20 flex flex-col justify-center bg-[#050818]/95 px-3 py-3",
          children: [
            p.jsxs("div", {
              className: "mb-3 text-center",
              children: [
                p.jsx("div", {
                  className:
                    "text-sm font-bold uppercase tracking-[0.25em] text-emerald-300",
                  children: "Новый уровень",
                }),
                p.jsxs("div", {
                  className: "text-4xl font-black leading-none",
                  children: ["Уровень ", q],
                }),
                p.jsx("div", {
                  className: "mt-1 text-[15px] text-slate-300",
                  children: "Выбери улучшение",
                }),
              ],
            }),
            p.jsx("div", {
              className: "space-y-2.5",
              children: v.map((lt, ue) => {
                const jt = ha[lt.id],
                  St = oo[lt.rarity],
                  Ft = (dt?.lvls[lt.id] ?? 0) + 1;
                return p.jsxs(
                  "button",
                  {
                    onClick: () => dt?.pickCard(ue),
                    className:
                      "pop relative flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition active:scale-[0.97]",
                    style: {
                      borderColor: St.color,
                      background: `linear-gradient(135deg, ${St.color}33, #0c1233 70%)`,
                      boxShadow: lt.rarity ? `0 0 16px ${St.color}55` : void 0,
                      animationDelay: `${ue * 50}ms`,
                    },
                    children: [
                      p.jsx("div", {
                        className:
                          "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/40 text-3xl",
                        children: jt.icon,
                      }),
                      p.jsxs("div", {
                        className: "min-w-0 flex-1",
                        children: [
                          p.jsxs("div", {
                            className:
                              "flex items-center justify-between gap-2",
                            children: [
                              p.jsx("div", {
                                className:
                                  "text-[17px] font-black leading-tight",
                                children: jt.name,
                              }),
                              p.jsx("div", {
                                className:
                                  "shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-extrabold uppercase",
                                style: {
                                  background: St.color,
                                  color: "#071022",
                                },
                                children:
                                  jt.fixed && lt.rarity === 0
                                    ? ny[jt.cat]
                                    : St.name,
                              }),
                            ],
                          }),
                          p.jsx("div", {
                            className: "text-[15px] font-semibold leading-snug",
                            style: { color: ay[jt.cat] },
                            children: jt.desc(St.mult, Ft),
                          }),
                          p.jsxs("div", {
                            className: "text-[12px] text-slate-400",
                            children: [
                              Ft === 1 ? "Новое" : `Ур. ${Ft - 1} → ${Ft}`,
                              jt.max < 99 ? ` (макс. ${jt.max})` : "",
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  lt.id + ue,
                );
              }),
            }),
            p.jsx("div", {
              className: "mt-3 flex justify-center",
              children: p.jsxs(Kt, {
                tone: "gray",
                disabled: _ <= 0,
                onClick: () => dt?.reroll(),
                className: "px-6 py-2.5",
                children: ["🎲 Перебросить (", _, ")"],
              }),
            }),
          ],
        }),
      ht &&
        !F &&
        p.jsxs("div", {
          className:
            "absolute inset-0 z-30 flex flex-col justify-center bg-[#050818]/88 px-5",
          children: [
            p.jsxs("div", {
              className: "pop text-center",
              children: [
                p.jsx("div", {
                  className: "text-4xl font-black",
                  children: "Пауза",
                }),
                dt &&
                  p.jsxs("div", {
                    className: "mt-1 text-[15px] text-slate-300",
                    children: [
                      "Волна ",
                      dt.getInfo().wave,
                      " · Ур. ",
                      dt.getInfo().level,
                      " · ☠ ",
                      dt.getInfo().kills,
                    ],
                  }),
                p.jsxs("div", {
                  className: "mt-1 text-sm text-amber-200",
                  children: [dt?.base.anomaly.icon, " ", dt?.base.anomaly.name],
                }),
              ],
            }),
            p.jsx("div", {
              className: "my-4 min-h-[64px]",
              children:
                Ot.length > 0
                  ? p.jsx("div", {
                      className: "flex flex-wrap justify-center gap-2",
                      children: Ot.map((lt) =>
                        p.jsxs(
                          "div",
                          {
                            className:
                              "flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/40 px-2.5 py-1.5 text-[15px] font-bold",
                            children: [
                              p.jsx("span", {
                                className: "text-xl",
                                children: ha[lt.id].icon,
                              }),
                              p.jsx("span", { children: lt.lvl }),
                            ],
                          },
                          lt.id,
                        ),
                      ),
                    })
                  : p.jsx("div", {
                      className: "text-center text-sm text-slate-400",
                      children: "Улучшений пока нет — собирай кристаллы!",
                    }),
            }),
            rt
              ? p.jsxs("div", {
                  className: "space-y-3",
                  children: [
                    p.jsx("div", {
                      className: "text-center text-[15px] text-slate-200",
                      children:
                        "Завершить забег? Награда за достигнутую волну сохранится.",
                    }),
                    p.jsxs("div", {
                      className: "grid grid-cols-2 gap-3",
                      children: [
                        p.jsx(Kt, {
                          tone: "gray",
                          onClick: () => mt(!1),
                          children: "Назад",
                        }),
                        p.jsx(Kt, {
                          tone: "red",
                          onClick: () => dt?.surrender(),
                          children: "Завершить",
                        }),
                      ],
                    }),
                  ],
                })
              : p.jsxs("div", {
                  className: "space-y-3",
                  children: [
                    p.jsx(Kt, {
                      tone: "green",
                      className: "w-full py-3.5 text-xl",
                      onClick: () => dt?.resume(),
                      children: "▶ Продолжить",
                    }),
                    p.jsx(Kt, {
                      tone: "gray",
                      className: "w-full",
                      onClick: () => mt(!0),
                      children: "Завершить забег",
                    }),
                  ],
                }),
          ],
        }),
      F &&
        p.jsxs("div", {
          className:
            "absolute inset-0 z-40 flex flex-col justify-center bg-[#050818]/90 px-5",
          children: [
            p.jsxs("div", {
              className: "pop text-center",
              children: [
                p.jsx("div", {
                  className:
                    "text-sm font-bold uppercase tracking-[0.25em] text-rose-300",
                  children: F.died ? "Корабль уничтожен" : "Забег завершён",
                }),
                p.jsxs("div", {
                  className: "mt-1 text-5xl font-black",
                  children: ["Волна ", F.wave],
                }),
                tt &&
                  p.jsx("div", {
                    className: "mt-1 text-lg font-extrabold text-amber-300",
                    children: "🏆 Новый рекорд!",
                  }),
                Q &&
                  p.jsxs("div", {
                    className: "mt-1 text-base font-extrabold text-emerald-300",
                    children: ["🔓 Открыта сложность ", h.current.maxDiff + 1],
                  }),
              ],
            }),
            p.jsxs("div", {
              className: "pop mt-4 grid grid-cols-2 gap-2 text-center",
              style: { animationDelay: "80ms" },
              children: [
                p.jsx(zs, {
                  label: "Убито врагов",
                  value: Ye(F.kills),
                  icon: "☠",
                }),
                p.jsx(zs, { label: "Время", value: xh(F.time), icon: "⏱" }),
                p.jsx(zs, {
                  label: "Уровень",
                  value: String(F.level),
                  icon: "⭐",
                }),
                p.jsx(zs, {
                  label: "Боссов",
                  value: String(F.bosses),
                  icon: "👾",
                }),
              ],
            }),
            p.jsxs("div", {
              className:
                "pop mt-3 rounded-2xl border border-amber-300/40 bg-amber-300/10 py-3 text-center",
              style: { animationDelay: "160ms" },
              children: [
                p.jsx("div", {
                  className: "text-sm text-amber-100",
                  children: "Добыто осколков",
                }),
                p.jsxs("div", {
                  className: "text-4xl font-black text-amber-300",
                  children: ["💎 +", Ye(F.shards)],
                }),
              ],
            }),
            F.cards.length > 0 &&
              p.jsx("div", {
                className: "mt-3 flex flex-wrap justify-center gap-1.5",
                children: F.cards.map((lt) =>
                  p.jsxs(
                    "div",
                    {
                      className:
                        "flex items-center gap-1 rounded-lg bg-black/40 px-2 py-1 text-sm font-bold",
                      children: [
                        p.jsx("span", {
                          className: "text-lg",
                          children: ha[lt.id].icon,
                        }),
                        lt.lvl,
                      ],
                    },
                    lt.id,
                  ),
                ),
              }),
            p.jsxs("div", {
              className: "mt-5 grid grid-cols-2 gap-3",
              children: [
                p.jsx(Kt, {
                  tone: "gray",
                  className: "py-3.5",
                  onClick: o,
                  children: "В меню",
                }),
                p.jsx(Kt, {
                  tone: "cyan",
                  className: "py-3.5",
                  onClick: u,
                  children: "↻ Ещё раз",
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function zs({ label: c, value: s, icon: o }) {
  return p.jsxs("div", {
    className: "rounded-2xl border border-white/10 bg-black/40 py-2",
    children: [
      p.jsxs("div", {
        className: "text-2xl font-black",
        children: [o, " ", s],
      }),
      p.jsx("div", { className: "text-[13px] text-slate-400", children: c }),
    ],
  });
}
const Sv = [
  { id: "home", icon: "⚔️", label: "Бой" },
  { id: "tree", icon: "🌳", label: "Древо" },
  { id: "ships", icon: "🚀", label: "Корабли" },
  { id: "rebirth", icon: "♻️", label: "Рождение" },
  { id: "system", icon: "⚙️", label: "Меню" },
];
function Mv() {
  const [c, s] = zt.useState(iy),
    o = zt.useRef(c),
    [u, f] = zt.useState("home"),
    [d, y] = zt.useState(0),
    [h, b] = zt.useState(null),
    v = zt.useCallback((q) => {
      ((o.current = q), s(q), H0(q), (gt.enabled = q.settings.sound));
    }, []),
    g = zt.useCallback(
      (q) => {
        v(q(o.current));
      },
      [v],
    ),
    _ = zt.useCallback((q) => b({ t: q, k: Date.now() }), []);
  (zt.useEffect(() => {
    gt.enabled = c.settings.sound;
    const q = () => H0(o.current);
    return (
      window.addEventListener("pagehide", q),
      () => window.removeEventListener("pagehide", q)
    );
  }, []),
    zt.useEffect(() => {
      if (!h) return;
      const q = setTimeout(() => b(null), 2600);
      return () => clearTimeout(q);
    }, [h]));
  const U = zt.useCallback(
    (q) => {
      g((V) => ({
        ...V,
        shards: V.shards + q.shards,
        bestWave: Math.max(V.bestWave, q.wave),
        cycleBest: Math.max(V.cycleBest, q.wave),
        maxDiff:
          q.wave >= 10 && V.diff === V.maxDiff && V.maxDiff < 10
            ? V.maxDiff + 1
            : V.maxDiff,
        stats: {
          runs: V.stats.runs + 1,
          kills: V.stats.kills + q.kills,
          bosses: V.stats.bosses + q.bosses,
          time: V.stats.time + Math.floor(q.time),
          shardsTotal: V.stats.shardsTotal + q.shards,
        },
      }));
    },
    [g],
  );
  return u === "game"
    ? p.jsx("div", {
        className: "relative mx-auto h-full w-full",
        children: p.jsx(
          gv,
          {
            save: o.current,
            onResult: U,
            onExit: () => f("home"),
            onRetry: () => y((q) => q + 1),
          },
          d,
        ),
      })
    : p.jsxs("div", {
        className: "relative mx-auto h-full w-full max-w-[520px]",
        children: [
          p.jsx("div", { className: "menu-bg" }),
          p.jsxs("div", {
            className:
              "relative z-10 flex h-full flex-col pt-[max(env(safe-area-inset-top),8px)]",
            children: [
              p.jsxs("div", {
                className: "flex items-center justify-between px-3 pb-2",
                children: [
                  p.jsx(X0, {
                    icon: "💎",
                    value: c.shards,
                    color: "#ffd166",
                    label: "Осколки",
                  }),
                  p.jsx(X0, {
                    icon: "⚛️",
                    value: c.cores,
                    color: "#d6a5ff",
                    label: "Ядра",
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "min-h-0 flex-1",
                children: [
                  u === "home" &&
                    p.jsx(uv, {
                      save: c,
                      update: g,
                      onStart: () => {
                        (gt.unlock(), y((q) => q + 1), f("game"));
                      },
                    }),
                  u === "tree" && p.jsx(cv, { save: c, update: g, toast: _ }),
                  u === "ships" && p.jsx(ov, { save: c, update: g, toast: _ }),
                  u === "rebirth" &&
                    p.jsx(fv, { save: c, update: g, toast: _ }),
                  u === "system" &&
                    p.jsx(rv, { save: c, update: g, replace: v, toast: _ }),
                ],
              }),
              p.jsx("nav", {
                className:
                  "grid grid-cols-5 gap-1 border-t border-white/10 bg-[#070b22]/95 px-1.5 pt-1.5 pb-[max(env(safe-area-inset-bottom),6px)]",
                children: Sv.map((q) =>
                  p.jsxs(
                    "button",
                    {
                      onClick: () => {
                        (gt.unlock(), gt.play("click"), f(q.id));
                      },
                      className: xe(
                        "flex flex-col items-center rounded-xl py-1.5 transition active:scale-90",
                        u === q.id
                          ? "bg-cyan-400/15 text-cyan-200"
                          : "text-slate-400",
                      ),
                      children: [
                        p.jsx("span", {
                          className: "text-[22px] leading-none",
                          children: q.icon,
                        }),
                        p.jsx("span", {
                          className:
                            "mt-0.5 text-[12px] font-bold leading-tight",
                          children: q.label,
                        }),
                      ],
                    },
                    q.id,
                  ),
                ),
              }),
            ],
          }),
          h &&
            p.jsx(
              "div",
              {
                className:
                  "pop pointer-events-none absolute inset-x-4 bottom-24 z-[60] flex justify-center",
                children: p.jsx("div", {
                  className:
                    "max-w-full rounded-2xl border border-white/20 bg-slate-800/95 px-4 py-2.5 text-center text-[15px] font-bold shadow-xl",
                  children: h.t,
                }),
              },
              h.k,
            ),
        ],
      });
}
ly.createRoot(document.getElementById("root")).render(
  p.jsx(zt.StrictMode, { children: p.jsx(Mv, {}) }),
);
