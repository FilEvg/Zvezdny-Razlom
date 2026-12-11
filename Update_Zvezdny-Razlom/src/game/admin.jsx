// Админ-панель «Звёздного разлома».
// Открывается из вкладки «Меню» (кнопка в самом низу), защищена паролем.
// @ts-nocheck
import * as React from "react";
import { cn } from "@/utils/cn";

const PASSWORD = "213213";
const MAX_CUR = 1e15;

// ───────────────────────── вспомогательные функции ─────────────────────────

function compact(n) {
  n = Math.floor(n || 0);
  if (n < 10000) return String(n);
  const u = ["", "K", "M", "B", "T", "Q"];
  let i = 0;
  while (n >= 1000 && i < u.length - 1) {
    n /= 1000;
    i++;
  }
  return (
    (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2))
      .replace(/(\.\d*?)0+$/, "$1")
      .replace(/\.$/, "") + u[i]
  );
}

/** «1500», «1.5k», «2м», «3b» → число. Возвращает null, если не удалось разобрать. */
function parseAmount(str) {
  const t = String(str ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]/g, "")
    .replace(",", ".");
  const m = t.match(/^(\d+(?:\.\d+)?)([kкmмbбtт])?$/);
  if (!m) return null;
  const mult =
    { k: 1e3, к: 1e3, m: 1e6, м: 1e6, b: 1e9, б: 1e9, t: 1e12, т: 1e12 }[
      m[2]
    ] ?? 1;
  const v = Math.floor(parseFloat(m[1]) * mult);
  return Number.isFinite(v) ? v : null;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// ───────────────────────── мелкие UI-компоненты ─────────────────────────

function Btn({ children, onClick, tone = "gray", className, disabled }) {
  const tones = {
    gray: "bg-slate-700/90 text-slate-100",
    cyan: "bg-gradient-to-b from-cyan-400 to-blue-600 text-white",
    green: "bg-gradient-to-b from-emerald-400 to-teal-600 text-white",
    gold: "bg-gradient-to-b from-amber-300 to-orange-500 text-slate-900",
    red: "bg-gradient-to-b from-rose-400 to-red-600 text-white",
    violet: "bg-gradient-to-b from-fuchsia-400 to-violet-600 text-white",
  };
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "rounded-xl px-3 py-2.5 text-[14px] font-extrabold leading-tight shadow transition active:scale-95 disabled:opacity-35",
        tones[tone],
        className,
      )}
    >
      {children}
    </button>
  );
}

function Card({ title, icon, children, className }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-slate-900/70 p-3",
        className,
      )}
    >
      {title && (
        <div className="mb-2 flex items-center gap-2 text-[17px] font-black">
          {icon && <span className="text-xl">{icon}</span>}
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

function Toggle({ label, hint, on, onChange }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className="flex w-full items-center justify-between gap-3 py-2 text-left"
    >
      <span className="min-w-0">
        <span className="block text-[15px] font-bold">{label}</span>
        {hint && (
          <span className="block text-[12px] leading-snug text-slate-400">
            {hint}
          </span>
        )}
      </span>
      <span
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition",
          on ? "bg-emerald-500" : "bg-slate-600",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-6 w-6 rounded-full bg-white transition-all",
            on ? "left-[22px]" : "left-0.5",
          )}
        />
      </span>
    </button>
  );
}

function Chips({ options, value, onPick, format = (v) => v }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onPick(o)}
          className={cn(
            "min-w-[52px] rounded-xl border px-2.5 py-2 text-[14px] font-extrabold active:scale-95",
            value === o
              ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
              : "border-white/10 bg-black/30 text-slate-200",
          )}
        >
          {format(o)}
        </button>
      ))}
    </div>
  );
}

function NumberField({ value, onChange, placeholder, className }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      inputMode="decimal"
      autoComplete="off"
      placeholder={placeholder}
      className={cn(
        "w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-[17px] font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-400",
        className,
      )}
    />
  );
}

// ───────────────────────── редактор валюты ─────────────────────────

function CurrencyEditor({ icon, label, color, value, quick, onSet, toast }) {
  const [amount, setAmount] = React.useState("1000");

  const apply = (mode) => {
    const n = parseAmount(amount);
    if (n === null || n < 0)
      return toast("Введите число, например 5000, 2.5k или 3m");
    const next = mode === "add" ? value + n : mode === "sub" ? value - n : n;
    onSet(clamp(Math.floor(next), 0, MAX_CUR));
    toast(
      mode === "add"
        ? `${icon} +${compact(n)}`
        : mode === "sub"
          ? `${icon} −${compact(n)}`
          : `${icon} Установлено: ${compact(n)}`,
    );
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[17px] font-black">
          <span className="text-2xl">{icon}</span>
          {label}
        </div>
        <div
          className="rounded-full bg-black/50 px-3 py-1 text-[17px] font-black tabular-nums"
          style={{ color }}
        >
          {compact(value)}
        </div>
      </div>
      <div className="mt-1 text-right text-[12px] text-slate-400">
        точно: {Math.floor(value).toLocaleString("ru-RU")}
      </div>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {quick.map((q) => (
          <button
            key={q}
            onClick={() => {
              onSet(clamp(value + q, 0, MAX_CUR));
              toast(`${icon} +${compact(q)}`);
            }}
            className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-[14px] font-extrabold text-emerald-200 active:scale-95"
          >
            +{compact(q)}
          </button>
        ))}
      </div>

      <div className="mt-3">
        <div className="mb-1 text-[12px] text-slate-400">
          Своя сумма (можно 5k, 2.5m, 1b):
        </div>
        <NumberField value={amount} onChange={setAmount} placeholder="Сумма" />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Btn tone="green" onClick={() => apply("add")}>
          ＋ Добавить
        </Btn>
        <Btn tone="gold" onClick={() => apply("set")}>
          = Задать
        </Btn>
        <Btn tone="red" onClick={() => apply("sub")}>
          − Убрать
        </Btn>
      </div>
      <Btn
        tone="gray"
        className="mt-2 w-full"
        onClick={() => {
          onSet(0);
          toast(`${icon} Обнулено`);
        }}
      >
        Обнулить
      </Btn>
    </Card>
  );
}

// ───────────────────────── редактор уровней (древо/дары) ─────────────────────────

function LevelRow({ icon, name, level, max, accent, onChange }) {
  const btn =
    "h-10 flex-1 rounded-lg bg-slate-700 text-xl font-black active:scale-90 disabled:opacity-30";
  return (
    <div className="rounded-xl bg-black/30 p-2">
      <div className="flex items-center gap-2">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-[#0b1030] text-xl"
          style={{ borderColor: accent }}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1 text-[15px] font-extrabold leading-tight">
          {name}
        </div>
        <div className="shrink-0 rounded-lg bg-black/40 px-2 py-1 text-[14px] font-black tabular-nums text-slate-200">
          {level}/{max}
        </div>
      </div>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => onChange(clamp(level - 1, 0, max))}
          disabled={level <= 0}
          className={btn}
          aria-label="Уровень меньше"
        >
          −
        </button>
        <button
          onClick={() => onChange(clamp(level + 1, 0, max))}
          disabled={level >= max}
          className={btn}
          aria-label="Уровень больше"
        >
          +
        </button>
        <button
          onClick={() => onChange(max)}
          disabled={level >= max}
          className="h-10 flex-[1.4] rounded-lg bg-amber-400 text-[13px] font-black text-slate-900 active:scale-90 disabled:opacity-30"
        >
          МАКС
        </button>
        <button
          onClick={() => onChange(0)}
          disabled={level <= 0}
          className="h-10 flex-1 rounded-lg bg-slate-800 text-[13px] font-black text-slate-300 active:scale-90 disabled:opacity-30"
        >
          0
        </button>
      </div>
    </div>
  );
}

// ───────────────────────── экран пароля ─────────────────────────

function PasswordGate({ onOk, onClose, toast }) {
  const [code, setCode] = React.useState("");
  const [bad, setBad] = React.useState(0);

  const press = (d) => {
    if (code.length >= PASSWORD.length) return;
    const next = code + d;
    setCode(next);
    if (next.length === PASSWORD.length) {
      if (next === PASSWORD) {
        onOk();
      } else {
        setBad((b) => b + 1);
        toast("Неверный пароль");
        setTimeout(() => setCode(""), 280);
      }
    }
  };

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"];

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050818]/97 px-6 backdrop-blur-sm">
      <div className="w-full max-w-[320px]">
        <div className="text-center">
          <div className="text-5xl">🔐</div>
          <div className="mt-1 text-2xl font-black">Админ-панель</div>
          <div className="mt-1 text-[14px] text-slate-400">Введите пароль</div>
        </div>

        <div
          key={bad}
          className={cn("my-5 flex justify-center gap-3", bad > 0 && "shake-x")}
        >
          {Array.from({ length: PASSWORD.length }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-4 w-4 rounded-full border-2 transition",
                i < code.length
                  ? "border-cyan-300 bg-cyan-300"
                  : "border-white/30 bg-transparent",
              )}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {keys.map((k) => (
            <button
              key={k}
              onClick={() => {
                if (k === "C") setCode("");
                else if (k === "⌫") setCode((c) => c.slice(0, -1));
                else press(k);
              }}
              className={cn(
                "h-[62px] rounded-2xl border border-white/10 text-2xl font-black active:scale-90",
                k === "C" || k === "⌫"
                  ? "bg-slate-800 text-slate-300"
                  : "bg-slate-700/80 text-white",
              )}
            >
              {k}
            </button>
          ))}
        </div>

        <Btn tone="gray" className="mt-4 w-full py-3" onClick={onClose}>
          Отмена
        </Btn>
      </div>
    </div>
  );
}

// ───────────────────────── вкладки панели ─────────────────────────

function TabCurrency({ save, update, toast }) {
  return (
    <div className="space-y-3">
      <CurrencyEditor
        icon="💎"
        label="Осколки"
        color="#ffd166"
        value={save.shards}
        quick={[1e3, 1e5, 1e7, 1e9, 1e12]}
        onSet={(v) => update((s) => ({ ...s, shards: v }))}
        toast={toast}
      />
      <CurrencyEditor
        icon="⚛️"
        label="Ядра перерождения"
        color="#d6a5ff"
        value={save.cores}
        quick={[10, 100, 1e3, 1e4]}
        onSet={(v) => update((s) => ({ ...s, cores: v }))}
        toast={toast}
      />
      <Btn
        tone="violet"
        className="w-full py-3"
        onClick={() => {
          update((s) => ({ ...s, shards: MAX_CUR, cores: MAX_CUR }));
          toast("Бесконечные ресурсы 🤑");
        }}
      >
        🤑 Максимум обеих валют
      </Btn>
    </div>
  );
}

function TabDifficulty({ save, update, toast, data }) {
  const cap = data.maxDiffCap;
  const nums = Array.from({ length: cap }, (_, i) => i + 1);
  return (
    <div className="space-y-3">
      <Card title="Сложности" icon="☠️">
        <div className="text-[13px] leading-snug text-slate-300">
          Сейчас открыто до: <b className="text-amber-300">{save.maxDiff}</b> из{" "}
          {cap}. Выбрана: <b className="text-cyan-300">{save.diff}</b>.
        </div>
        <div className="mt-3 text-[13px] font-bold text-slate-300">
          Открыть до уровня:
        </div>
        <div className="mt-1.5 grid grid-cols-5 gap-2">
          {nums.map((n) => (
            <button
              key={n}
              onClick={() => {
                update((s) => ({
                  ...s,
                  maxDiff: n,
                  diff: Math.min(s.diff, n),
                }));
                toast(`Открыто сложностей: ${n}`);
              }}
              className={cn(
                "h-12 rounded-xl border-2 text-[17px] font-black active:scale-90",
                n <= save.maxDiff
                  ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-100"
                  : "border-white/10 bg-black/40 text-slate-500",
              )}
            >
              {n <= save.maxDiff ? n : `🔒${n}`}
            </button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Btn
            tone="green"
            onClick={() => {
              update((s) => ({ ...s, maxDiff: cap }));
              toast("Все сложности открыты 🔓");
            }}
          >
            🔓 Открыть все
          </Btn>
          <Btn
            tone="red"
            onClick={() => {
              update((s) => ({ ...s, maxDiff: 1, diff: 1 }));
              toast("Сложности сброшены 🔒");
            }}
          >
            🔒 Закрыть все
          </Btn>
        </div>
      </Card>

      <Card title="Текущая сложность в бою" icon="🎚️">
        <div className="grid grid-cols-5 gap-2">
          {nums.map((n) => (
            <button
              key={n}
              disabled={n > save.maxDiff}
              onClick={() => update((s) => ({ ...s, diff: n }))}
              className={cn(
                "h-12 rounded-xl border-2 text-[17px] font-black active:scale-90 disabled:opacity-30",
                n === save.diff
                  ? "border-cyan-400 bg-cyan-500/25 text-white"
                  : "border-white/10 bg-black/40 text-slate-300",
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

function TabProgress({ save, update, toast, data }) {
  const [section, setSection] = React.useState("ships");
  const meta = data.meta;
  const perks = data.perks;

  const setMeta = (id, lvl) =>
    update((s) => ({ ...s, meta: { ...s.meta, [id]: lvl } }));
  const setPerk = (id, lvl) =>
    update((s) => ({ ...s, perks: { ...s.perks, [id]: lvl } }));

  const secs = [
    ["ships", "🚀 Корабли"],
    ["tree", "🌳 Древо"],
    ["perks", "🔱 Дары"],
    ["rec", "🏆 Рекорды"],
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-1.5">
        {secs.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSection(id)}
            className={cn(
              "rounded-xl border px-1 py-2 text-[13px] font-extrabold leading-tight active:scale-95",
              section === id
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-white/10 bg-black/30 text-slate-300",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {section === "ships" && (
        <Card title="Корабли" icon="🚀">
          <div className="space-y-1.5">
            {data.ships.map((sh) => {
              const own = save.ships.includes(sh.id);
              const locked = sh.id === "guardian";
              return (
                <div
                  key={sh.id}
                  className="flex items-center gap-2 rounded-xl bg-black/30 p-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[15px] font-extrabold leading-tight">
                      {sh.name}
                    </div>
                    <div className="text-[12px] text-slate-400">
                      {own ? "Открыт" : "Закрыт"}
                    </div>
                  </div>
                  <Btn
                    tone={own ? "gray" : "green"}
                    disabled={locked}
                    className="min-w-[104px] py-2"
                    onClick={() =>
                      update((s) => {
                        const ships = own
                          ? s.ships.filter((x) => x !== sh.id)
                          : [...s.ships, sh.id];
                        return {
                          ...s,
                          ships,
                          ship: ships.includes(s.ship) ? s.ship : "guardian",
                        };
                      })
                    }
                  >
                    {locked ? "Базовый" : own ? "Закрыть" : "Открыть"}
                  </Btn>
                </div>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Btn
              tone="green"
              onClick={() => {
                update((s) => ({ ...s, ships: data.ships.map((x) => x.id) }));
                toast("Все корабли открыты 🚀");
              }}
            >
              Открыть все
            </Btn>
            <Btn
              tone="red"
              onClick={() => {
                update((s) => ({
                  ...s,
                  ships: ["guardian"],
                  ship: "guardian",
                }));
                toast("Корабли закрыты");
              }}
            >
              Закрыть все
            </Btn>
          </div>
        </Card>
      )}

      {section === "tree" && (
        <>
          <Card title="Древо улучшений" icon="🌳">
            <div className="grid grid-cols-2 gap-2">
              <Btn
                tone="gold"
                onClick={() => {
                  update((s) => ({
                    ...s,
                    meta: Object.fromEntries(meta.map((m) => [m.id, m.max])),
                  }));
                  toast("Всё древо прокачано до максимума 🌳");
                }}
              >
                ⭐ Макс. всё
              </Btn>
              <Btn
                tone="red"
                onClick={() => {
                  update((s) => ({ ...s, meta: {} }));
                  toast("Древо сброшено");
                }}
              >
                Сбросить всё
              </Btn>
            </div>
          </Card>
          {data.branches.map((br) => (
            <Card key={br.id} title={br.name} icon={br.icon}>
              <div className="mb-2 grid grid-cols-2 gap-2">
                <Btn
                  tone="gold"
                  className="py-2"
                  onClick={() => {
                    update((s) => {
                      const m = { ...s.meta };
                      for (const x of meta)
                        if (x.branch === br.id) m[x.id] = x.max;
                      return { ...s, meta: m };
                    });
                    toast(`${br.name}: максимум`);
                  }}
                >
                  Макс. ветку
                </Btn>
                <Btn
                  tone="gray"
                  className="py-2"
                  onClick={() => {
                    update((s) => {
                      const m = { ...s.meta };
                      for (const x of meta)
                        if (x.branch === br.id) delete m[x.id];
                      return { ...s, meta: m };
                    });
                    toast(`${br.name}: сброс`);
                  }}
                >
                  Сбросить ветку
                </Btn>
              </div>
              <div className="space-y-1.5">
                {meta
                  .filter((x) => x.branch === br.id)
                  .map((x) => (
                    <LevelRow
                      key={x.id}
                      icon={x.icon}
                      name={x.name}
                      level={save.meta[x.id] ?? 0}
                      max={x.max}
                      accent={br.color}
                      onChange={(l) => setMeta(x.id, l)}
                    />
                  ))}
              </div>
            </Card>
          ))}
        </>
      )}

      {section === "perks" && (
        <>
          <Card title="Дары предков" icon="🔱">
            <div className="text-[13px] leading-snug text-slate-300">
              Всего даров: <b>{perks.length}</b>. Прокачка бесплатная — ядра не
              тратятся.
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Btn
                tone="gold"
                onClick={() => {
                  update((s) => ({
                    ...s,
                    perks: Object.fromEntries(perks.map((m) => [m.id, m.max])),
                  }));
                  toast("Все дары предков на максимуме 🔱");
                }}
              >
                ⭐ Макс. все
              </Btn>
              <Btn
                tone="red"
                onClick={() => {
                  update((s) => ({ ...s, perks: {} }));
                  toast("Дары сброшены");
                }}
              >
                Сбросить все
              </Btn>
            </div>
          </Card>
          {Object.entries(data.groups).map(([gid, g]) => (
            <Card key={gid} title={g.name} icon={g.icon}>
              <div className="space-y-1.5">
                {perks
                  .filter((x) => x.grp === gid)
                  .map((x) => (
                    <LevelRow
                      key={x.id}
                      icon={x.icon}
                      name={x.name}
                      level={save.perks[x.id] ?? 0}
                      max={x.max}
                      accent="#a78bfa"
                      onChange={(l) => setPerk(x.id, l)}
                    />
                  ))}
              </div>
            </Card>
          ))}
        </>
      )}

      {section === "rec" && (
        <RecordsCard save={save} update={update} toast={toast} />
      )}
    </div>
  );
}

function RecordsCard({ save, update, toast }) {
  const fields = [
    ["bestWave", "🏆 Лучшая волна", save.bestWave, 9999],
    ["cycleBest", "🔁 Лучшая волна цикла", save.cycleBest, 9999],
    ["rebirths", "♻️ Перерождений", save.rebirths, 100000],
  ];
  const [vals, setVals] = React.useState(() =>
    Object.fromEntries(fields.map(([k, , v]) => [k, String(v)])),
  );

  const apply = () => {
    const patch = {};
    for (const [k, , , max] of fields) {
      const n = parseAmount(vals[k]);
      if (n === null) return toast("Проверьте числа");
      patch[k] = clamp(n, 0, max);
    }
    update((s) => ({ ...s, ...patch }));
    toast("Рекорды обновлены");
  };

  return (
    <Card title="Рекорды и счётчики" icon="🏆">
      <div className="space-y-2.5">
        {fields.map(([k, label]) => (
          <div key={k}>
            <div className="mb-1 text-[13px] font-bold text-slate-300">
              {label}
            </div>
            <NumberField
              value={vals[k]}
              onChange={(v) => setVals((o) => ({ ...o, [k]: v }))}
            />
          </div>
        ))}
      </div>
      <Btn tone="green" className="mt-3 w-full py-3" onClick={apply}>
        ✔ Применить
      </Btn>
      <div className="mt-2 text-[12px] leading-snug text-slate-400">
        «Лучшая волна цикла» влияет на число ядер при перерождении (нужна волна
        12+).
      </div>
    </Card>
  );
}

function TabRun({ save, update, toast, data }) {
  const a = save.admin ?? data.defaults;
  const set = (patch) =>
    update((s) => ({
      ...s,
      admin: { ...(s.admin ?? data.defaults), ...patch },
    }));
  const [wave, setWave] = React.useState(String(a.startWave));

  const applyWave = (n) => {
    const v = clamp(Math.floor(n), 1, 500);
    setWave(String(v));
    set({ startWave: v });
    toast(`Старт с волны ${v}`);
  };

  return (
    <div className="space-y-3">
      <Card title="Стартовая волна" icon="🌊">
        <div className="text-[13px] leading-snug text-slate-300">
          Забег начнётся сразу с выбранной волны (на волнах кратных 10 — босс).
          Сейчас: <b className="text-cyan-300">{a.startWave}</b>
        </div>
        <div className="mt-2 flex gap-2">
          <NumberField value={wave} onChange={setWave} placeholder="1 – 500" />
          <Btn
            tone="green"
            className="shrink-0 px-4"
            onClick={() => {
              const n = parseAmount(wave);
              if (n === null) return toast("Введите число от 1 до 500");
              applyWave(n);
            }}
          >
            ОК
          </Btn>
        </div>
        <div className="mt-2">
          <Chips
            options={[1, 5, 10, 20, 30, 50, 100]}
            value={a.startWave}
            onPick={applyWave}
          />
        </div>
      </Card>

      <Card title="Читы для забега" icon="🎮">
        <Toggle
          label="Бессмертие"
          hint="Корабль не получает урон"
          on={a.god}
          onChange={(v) => {
            set({ god: v });
            toast(v ? "Бессмертие включено 🛡️" : "Бессмертие выключено");
          }}
        />
        <div className="my-1 h-px bg-white/10" />
        <div className="py-2">
          <div className="text-[15px] font-bold">Множитель урона</div>
          <div className="mb-1.5 text-[12px] text-slate-400">
            Умножает весь урон корабля
          </div>
          <Chips
            options={[1, 2, 5, 10, 100]}
            value={a.dmg}
            onPick={(v) => set({ dmg: v })}
            format={(v) => `×${v}`}
          />
        </div>
        <div className="my-1 h-px bg-white/10" />
        <div className="py-2">
          <div className="text-[15px] font-bold">Множитель наград</div>
          <div className="mb-1.5 text-[12px] text-slate-400">
            Осколки за забег
          </div>
          <Chips
            options={[1, 2, 5, 10, 100]}
            value={a.reward}
            onPick={(v) => set({ reward: v })}
            format={(v) => `×${v}`}
          />
        </div>
      </Card>

      <Card title="Диагностика" icon="📈">
        <Toggle
          label="Счётчик FPS в бою"
          hint="Показывает FPS, число врагов и снарядов внизу экрана"
          on={a.fps}
          onChange={(v) => set({ fps: v })}
        />
      </Card>

      <Btn
        tone="gray"
        className="w-full"
        onClick={() => {
          set({ ...data.defaults });
          setWave("1");
          toast("Настройки забега сброшены");
        }}
      >
        ↺ Сбросить настройки забега
      </Btn>
    </div>
  );
}

function TabData({ save, update, replace, toast, data, onLock }) {
  const [confirm, setConfirm] = React.useState(0);
  return (
    <div className="space-y-3">
      <Card title="Статистика" icon="📊">
        <div className="space-y-1 text-[14px]">
          {[
            ["Забегов", save.stats.runs],
            ["Убито врагов", save.stats.kills],
            ["Боссов", save.stats.bosses],
            ["Осколков добыто", save.stats.shardsTotal],
          ].map(([k, v]) => (
            <div
              key={k}
              className="flex justify-between border-b border-white/5 py-1 last:border-0"
            >
              <span className="text-slate-300">{k}</span>
              <b>{compact(v)}</b>
            </div>
          ))}
        </div>
        <Btn
          tone="gray"
          className="mt-3 w-full"
          onClick={() => {
            update((s) => ({
              ...s,
              stats: { runs: 0, kills: 0, bosses: 0, time: 0, shardsTotal: 0 },
            }));
            toast("Статистика сброшена");
          }}
        >
          Сбросить статистику
        </Btn>
      </Card>

      <Card title="Быстрые пресеты" icon="⚡">
        <Btn
          tone="gold"
          className="w-full py-3"
          onClick={() => {
            update((s) => ({
              ...s,
              shards: 1e12,
              cores: 1e6,
              maxDiff: data.maxDiffCap,
              ships: data.ships.map((x) => x.id),
              meta: Object.fromEntries(data.meta.map((m) => [m.id, m.max])),
              perks: Object.fromEntries(data.perks.map((m) => [m.id, m.max])),
            }));
            toast("Всё открыто и прокачано 👑");
          }}
        >
          👑 Открыть и прокачать всё
        </Btn>
      </Card>

      <Card title="Опасная зона" icon="⚠️" className="border-rose-400/30">
        {confirm === 0 ? (
          <Btn tone="red" className="w-full" onClick={() => setConfirm(1)}>
            🗑 Полный сброс прогресса
          </Btn>
        ) : (
          <div>
            <div className="mb-2 text-center text-[14px] text-rose-200">
              {confirm === 1
                ? "Удалить ВЕСЬ прогресс? Это нельзя отменить."
                : "Точно-точно удалить всё?"}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Btn tone="gray" onClick={() => setConfirm(0)}>
                Отмена
              </Btn>
              <Btn
                tone="red"
                onClick={() => {
                  if (confirm === 1) return setConfirm(2);
                  replace({ ...data.fresh(), settings: save.settings });
                  setConfirm(0);
                  toast("Прогресс сброшен");
                }}
              >
                {confirm === 1 ? "Дальше" : "Удалить"}
              </Btn>
            </div>
          </div>
        )}
      </Card>

      <Btn tone="gray" className="w-full py-3" onClick={onLock}>
        🔒 Заблокировать панель
      </Btn>
    </div>
  );
}

// ───────────────────────── главный компонент ─────────────────────────

const TABS = [
  { id: "cur", icon: "💰", label: "Валюта" },
  { id: "diff", icon: "☠️", label: "Сложность" },
  { id: "prog", icon: "📈", label: "Прогресс" },
  { id: "run", icon: "🎮", label: "Забег" },
  { id: "data", icon: "💾", label: "Данные" },
];

export default function AdminPanel({
  save,
  update,
  replace,
  toast,
  onClose,
  data,
}) {
  const [authed, setAuthed] = React.useState(false);
  const [tab, setTab] = React.useState("cur");

  if (!authed) {
    return (
      <PasswordGate
        onOk={() => setAuthed(true)}
        onClose={onClose}
        toast={toast}
      />
    );
  }

  const common = { save, update, replace, toast, data };

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-[#050818] pt-[max(env(safe-area-inset-top),8px)]">
      <div className="flex items-center justify-between px-3 pb-2">
        <div>
          <div className="text-[22px] font-black leading-tight">
            🛠 Админ-панель
          </div>
          <div className="text-[12px] text-slate-400">
            💎 {compact(save.shards)} · ⚛️ {compact(save.cores)} · ☠️{" "}
            {save.maxDiff}/{data.maxDiffCap}
          </div>
        </div>
        <button
          onClick={onClose}
          className="h-11 w-11 rounded-xl bg-slate-700 text-xl font-black active:scale-90"
          aria-label="Закрыть админ-панель"
        >
          ✕
        </button>
      </div>

      <div className="scroll-y min-h-0 flex-1 px-3 pb-4">
        {tab === "cur" && <TabCurrency {...common} />}
        {tab === "diff" && <TabDifficulty {...common} />}
        {tab === "prog" && <TabProgress {...common} />}
        {tab === "run" && <TabRun {...common} />}
        {tab === "data" && <TabData {...common} onLock={onClose} />}
      </div>

      <nav className="grid grid-cols-5 gap-1 border-t border-white/10 bg-[#070b22] px-1.5 pt-1.5 pb-[max(env(safe-area-inset-bottom),6px)]">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex flex-col items-center rounded-xl py-1.5 transition active:scale-90",
              tab === t.id ? "bg-cyan-400/15 text-cyan-200" : "text-slate-400",
            )}
          >
            <span className="text-[22px] leading-none">{t.icon}</span>
            <span className="mt-0.5 text-[11px] font-bold leading-tight">
              {t.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
