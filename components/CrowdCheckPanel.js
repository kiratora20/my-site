"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CAMPUSES,
  CROWD_LABELS,
  getCampusLayout,
  getLiveCrowdLevels,
  getMealBudgetBands,
} from "@/lib/wasedaMock";

const LEVEL_COLORS = {
  1: "#22c55e",
  2: "#84cc16",
  3: "#eab308",
  4: "#f97316",
  5: "#dc2626",
};

function CrowdMap({ campusId, spots }) {
  const campusName = CAMPUSES.find((c) => c.id === campusId)?.name ?? "";
  const layout = getCampusLayout(campusId);

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#990033]/20 bg-[#f0faf5] shadow-inner">
      <svg
        viewBox="0 0 100 60"
        className="h-auto w-full"
        role="img"
        aria-label={`${campusName}の食堂・生協・カフェの位置（簡易マップ）`}
      >
        <rect width="100" height="60" fill="#ecfdf5" />
        <text
          x="50"
          y="8"
          textAnchor="middle"
          fill="#990033"
          fontSize="3"
          fontWeight="700"
        >
          {campusName}
        </text>
        {layout.buildings.map((b) => (
          <rect
            key={b.id}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx="1"
            fill="#fff"
            stroke="#d1d5db"
            strokeWidth="0.5"
            opacity="0.85"
          />
        ))}
        {spots.map((s) => (
          <g key={s.id}>
            <line
              x1={s.x}
              y1={s.y}
              x2={s.x}
              y2={s.y + 6}
              stroke={LEVEL_COLORS[s.level]}
              strokeWidth="0.5"
              strokeDasharray="1 1"
            />
            <circle
              cx={s.x}
              cy={s.y}
              r="3.2"
              fill={LEVEL_COLORS[s.level]}
              stroke="#fff"
              strokeWidth="0.6"
            />
            <text
              x={s.x}
              y={s.y + 8.5}
              textAnchor="middle"
              fill="#1f2937"
              fontSize="2"
              fontWeight="700"
            >
              {s.kind}
            </text>
            <text
              x={s.x}
              y={s.y - 3.5}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="2.2"
              fontWeight="700"
              stroke="#00000033"
              strokeWidth="0.15"
            >
              Lv{s.level}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function CrowdCheckPanel() {
  const [campusId, setCampusId] = useState(CAMPUSES[0].id);
  const [tick, setTick] = useState(0);
  const [spots, setSpots] = useState(() =>
    getLiveCrowdLevels(CAMPUSES[0].id, 0),
  );
  const [lastUpdated, setLastUpdated] = useState(() => new Date());

  useEffect(() => {
    setSpots(getLiveCrowdLevels(campusId, tick));
    setLastUpdated(new Date());
  }, [campusId, tick]);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const timeStr = lastUpdated.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const mealBudgets = useMemo(
    () => getMealBudgetBands(campusId),
    [campusId],
  );
  const campusLabel =
    CAMPUSES.find((c) => c.id === campusId)?.name ?? "";

  return (
    <div className="mx-auto max-w-4xl text-left">
      <p className="mb-2 text-center text-xs font-bold text-neutral-500">
        ※公式の混雑情報ではありません。数秒ごとに<strong className="text-[#990033]">デモ用</strong>
        の値が更新されます（リアルタイム風）。
      </p>
      <p className="mb-6 text-center text-xs font-bold text-[#990033]">
        最終更新: {timeStr}
      </p>

      <label className="mx-auto mb-6 block max-w-md">
        <span className="mb-1 block text-sm font-bold text-neutral-700">
          キャンパス
        </span>
        <select
          value={campusId}
          onChange={(e) => setCampusId(e.target.value)}
          className="w-full rounded-xl border-2 border-[#990033]/25 bg-white px-3 py-2 font-bold text-neutral-900 outline-none focus:border-[#990033]"
        >
          {CAMPUSES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <div className="mx-auto mb-8 max-w-2xl rounded-2xl border border-[#990033]/15 bg-white p-5 text-xs font-bold leading-relaxed text-neutral-700 shadow-sm">
        <p className="mb-2 text-center text-sm font-bold text-[#990033]">
          {campusLabel}の予算帯の目安
        </p>
        <p className="mb-3 text-center text-[11px] font-bold text-neutral-500">
          （1食あたり・税込イメージ・デモ）
        </p>
        <ul className="space-y-2">
          <li>
            <span className="text-[#990033]">食堂</span>
            ：{mealBudgets["食堂"]}
          </li>
          <li>
            <span className="text-[#990033]">生協</span>
            ：{mealBudgets["生協"]}
          </li>
          <li>
            <span className="text-[#990033]">カフェテリア</span>
            ：{mealBudgets["カフェテリア"]}
          </li>
        </ul>
        <p className="mt-3 text-[11px] font-bold text-neutral-400">
          ※店舗・時期で変わります。表示は参考です。
        </p>
      </div>

      <div className="mb-6 flex flex-wrap justify-center gap-3 text-xs font-bold">
        {[1, 2, 3, 4, 5].map((lv) => (
          <span
            key={lv}
            className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 ring-1 ring-neutral-200"
          >
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: LEVEL_COLORS[lv] }}
            />
            Lv{lv} {CROWD_LABELS[lv]}
          </span>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <h3 className="mb-3 text-sm font-bold text-[#990033]">マップ表示</h3>
          <CrowdMap campusId={campusId} spots={spots} />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold text-[#990033]">施設ごとの混雑</h3>
          <ul className="space-y-3">
            {spots.map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#990033]/10 bg-white p-4 shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-neutral-900">{s.kind}</p>
                  <p className="mt-1 text-xs font-bold leading-snug text-neutral-500">
                    {mealBudgets[s.kind] ?? ""}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-sm font-bold text-white"
                    style={{ backgroundColor: LEVEL_COLORS[s.level] }}
                  >
                    Lv{s.level}
                  </span>
                  <p className="mt-1 text-xs font-bold text-neutral-600">{s.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
