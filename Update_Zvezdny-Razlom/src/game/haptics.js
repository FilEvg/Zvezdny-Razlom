// Вибрация. Раньше вызывалась navigator.vibrate(40) — такой короткий импульс
// на многих Android-устройствах просто не ощущается (а часть браузеров его вовсе игнорирует).
// Теперь: импульсы длиннее, есть уровни силы, учёт ограничений браузера и тестовая кнопка.

const nav = typeof navigator !== "undefined" ? navigator : null;

function getFn() {
  if (!nav) return null;
  return (
    nav.vibrate ||
    nav.webkitVibrate ||
    nav.mozVibrate ||
    nav.msVibrate ||
    null
  );
}

export function vibeSupported() {
  return !!getFn();
}

// Множители длительности по уровню силы: 0 — слабая, 1 — средняя, 2 — сильная
const LEVEL_MUL = [0.7, 1.25, 2];

// Готовые «рисунки» вибрации (мс). Нечётные элементы — вибрация, чётные — пауза.
export const PATTERNS = {
  hurt: 70,
  shield: 35,
  levelup: 45,
  boss: [120, 60, 120],
  bossDead: [90, 50, 90, 50, 220],
  death: [160, 80, 320],
  revive: [60, 40, 140],
  nova: 55,
  test: [150, 80, 150, 80, 300],
};

let lastAt = 0;
let lastOk = null;

/**
 * Запустить вибрацию.
 * @param {boolean} enabled — включена ли вибрация в настройках
 * @param {number|number[]|string} pattern — миллисекунды, массив или ключ из PATTERNS
 * @param {number} level — уровень силы 0..2
 * @returns {boolean|null} true — вибрация запущена, false — браузер отказал, null — не пытались
 */
export function vibrate(enabled, pattern, level = 1) {
  if (!enabled) return null;
  const fn = getFn();
  if (!fn) return false;
  const now = performance.now();
  // защита от «дребезга»: не чаще раза в 45 мс
  if (now - lastAt < 45) return lastOk;
  lastAt = now;
  const raw = typeof pattern === "string" ? PATTERNS[pattern] : pattern;
  if (raw == null) return null;
  const mul = LEVEL_MUL[Math.max(0, Math.min(2, level))] ?? 1;
  const scale = (v) => Math.max(10, Math.round(v * mul));
  const pat = Array.isArray(raw)
    ? raw.map((v, i) => (i % 2 === 0 ? scale(v) : Math.round(v)))
    : scale(raw);
  try {
    lastOk = !!fn.call(nav, pat);
  } catch {
    lastOk = false;
  }
  return lastOk;
}

/** Проверка вибрации из настроек: возвращает понятное сообщение для пользователя. */
export function testVibration(level = 1) {
  if (!vibeSupported()) {
    return "Этот браузер не поддерживает вибрацию (iPhone/iPad и некоторые встроенные браузеры). На Android откройте игру в Chrome.";
  }
  lastAt = 0;
  const ok = vibrate(true, "test", level);
  return ok
    ? "Вибрация запущена. Если не чувствуете — включите «Вибрацию при касании» в настройках телефона и поднимите силу."
    : "Браузер заблокировал вибрацию. Коснитесь экрана и попробуйте снова.";
}
