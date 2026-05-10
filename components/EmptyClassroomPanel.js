"use client";

import { useEffect, useId, useState } from "react";
import {
  CAMPUSES,
  WEEKDAYS,
  PERIODS,
  getCampusLayout,
  getMockEmptyRooms,
} from "@/lib/wasedaMock";

function RoomsMap({ campusId, buildingsWithRooms }) {
  const pid = useId().replace(/:/g, "");
  const layout = getCampusLayout(campusId);
  const availableIds = new Set(buildingsWithRooms.map((b) => b.id));
  const [hoverId, setHoverId] = useState(null);
  const hovered = buildingsWithRooms.find((b) => b.id === hoverId);

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-[#990033]/20 bg-[#f8f5f0] shadow-inner">
      <svg
        viewBox="0 0 100 60"
        className="h-auto w-full"
        role="img"
        aria-label={`${CAMPUSES.find((c) => c.id === campusId)?.name ?? ""}の簡易マップ`}
      >
        <defs>
          <pattern
            id={pid}
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 5 0 L 0 0 0 5"
              fill="none"
              stroke="#e8e0d8"
              strokeWidth="0.15"
            />
          </pattern>
        </defs>
        <rect width="100" height="60" fill={`url(#${pid})`} opacity="0.5" />
        <text
          x="50"
          y="8"
          textAnchor="middle"
          fill="#990033"
          fontSize="3"
          fontWeight="700"
        >
          {CAMPUSES.find((c) => c.id === campusId)?.name}
        </text>
        {layout.buildings.map((b) => {
          const active = availableIds.has(b.id);
          return (
            <g key={b.id}>
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx="1.2"
                fill={active ? "#dcfce7" : "#fffbeb"}
                stroke={active ? "#16a34a" : "#d6d3d1"}
                strokeWidth="0.6"
              />
              <text
                x={b.x + b.w / 2}
                y={b.y + b.h / 2 + 1}
                textAnchor="middle"
                fill="#404040"
                fontSize="2.2"
                fontWeight="700"
              >
                {b.label}
              </text>
            </g>
          );
        })}
        {buildingsWithRooms.map((b) => {
          const cx = b.x + b.w;
          const cy = b.y - 2;
          return (
            <g key={`pin-${b.id}`}>
              <circle
                cx={cx}
                cy={cy}
                r="3.5"
                fill="transparent"
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoverId(b.id)}
                onMouseLeave={() => setHoverId(null)}
              />
              <circle
                cx={cx}
                cy={cy}
                r="2"
                fill="#16a34a"
                stroke="#fff"
                strokeWidth="0.4"
                style={{ pointerEvents: "none" }}
              />
              <text
                x={cx}
                y={cy - 3.2}
                textAnchor="middle"
                fill="#1f2937"
                fontSize="1.8"
                fontWeight="700"
                style={{ pointerEvents: "none" }}
              >
                {b.emptyRooms?.length ?? 0}
              </text>
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div
          className="pointer-events-none absolute left-1/2 top-3 z-10 max-w-[min(90%,20rem)] -translate-x-1/2 rounded-xl border-2 border-[#990033]/30 bg-white px-4 py-3 text-center shadow-lg ring-2 ring-white"
          role="tooltip"
        >
          <p className="text-xs font-bold text-[#990033]">{hovered.label}</p>
          <p className="mt-1 text-sm font-bold text-neutral-800">
            教室: {hovered.emptyRooms.join(" · ")}
          </p>
        </div>
      )}
    </div>
  );
}

export function EmptyClassroomPanel() {
  const [campusId, setCampusId] = useState(CAMPUSES[0].id);
  const [weekdayIndex, setWeekdayIndex] = useState(0);
  const [period, setPeriod] = useState(1);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setRows(getMockEmptyRooms(campusId, weekdayIndex, period));
      setLoading(false);
    }, 380);
    return () => clearTimeout(t);
  }, [campusId, weekdayIndex, period]);

  return (
    <div className="mx-auto max-w-4xl text-left">
      <p className="mb-6 text-center text-xs font-bold text-neutral-500">
        ※表示はデモ用の疑似データです（公式の空き教室情報ではありません）
      </p>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm font-bold text-neutral-700">
          キャンパス
          <select
            value={campusId}
            onChange={(e) => setCampusId(e.target.value)}
            className="rounded-xl border-2 border-[#990033]/25 bg-white px-3 py-2 font-bold text-neutral-900 outline-none focus:border-[#990033]"
          >
            {CAMPUSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-bold text-neutral-700">
          曜日（月〜土）
          <select
            value={weekdayIndex}
            onChange={(e) => setWeekdayIndex(Number(e.target.value))}
            className="rounded-xl border-2 border-[#990033]/25 bg-white px-3 py-2 font-bold text-neutral-900 outline-none focus:border-[#990033]"
          >
            {WEEKDAYS.map((d, i) => (
              <option key={d} value={i}>
                {d}曜日
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-bold text-neutral-700">
          時限
          <select
            value={period}
            onChange={(e) => setPeriod(Number(e.target.value))}
            className="rounded-xl border-2 border-[#990033]/25 bg-white px-3 py-2 font-bold text-neutral-900 outline-none focus:border-[#990033]"
          >
            {PERIODS.map((p) => (
              <option key={p} value={p}>
                {p}限
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <h3 className="mb-3 text-sm font-bold text-[#990033]">キャンパスマップ</h3>
          {loading ? (
            <div className="flex h-48 items-center justify-center rounded-2xl border-2 border-dashed border-[#990033]/25 bg-white text-sm font-bold text-neutral-500">
              読み込み中…
            </div>
          ) : (
            <RoomsMap campusId={campusId} buildingsWithRooms={rows} />
          )}
          <p className="mt-2 text-xs text-neutral-500">
            緑のピンにカーソルを合わせると教室番号が表示されます。
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold text-[#990033]">空き教室一覧</h3>
          {loading ? null : rows.length === 0 ? (
            <p className="rounded-xl bg-white p-4 text-sm font-bold text-neutral-600 ring-1 ring-neutral-200">
              この条件では見つかりませんでした（デモ）
            </p>
          ) : (
            <ul className="space-y-3">
              {rows.map((b) => (
                <li
                  key={b.id}
                  className="rounded-xl border border-[#990033]/15 bg-white p-4 shadow-sm"
                >
                  <p className="font-bold text-[#990033]">{b.label}</p>
                  <p className="mt-1 text-sm font-bold text-neutral-700">
                    教室: {b.emptyRooms.join(" / ")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
