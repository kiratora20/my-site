"use client";

import { useMemo, useState } from "react";
import { CAMPUSES, getCampusLayout, getJobsForCampus } from "@/lib/wasedaMock";

function ynBadge(ok) {
  return ok ? (
    <span className="text-emerald-700">可</span>
  ) : (
    <span className="text-neutral-600">不可</span>
  );
}

function uniformLabel(hasUniform) {
  return hasUniform ? "あり" : "なし";
}

function JobMap({ campusId, jobs, selectedId, onSelect }) {
  const layout = getCampusLayout(campusId);
  const campusName = CAMPUSES.find((c) => c.id === campusId)?.name ?? "";

  return (
    <div className="w-full">
      <p className="mb-3 text-center text-sm font-bold text-[#990033] sm:text-base">
        {campusName} 周辺（求人ピンの目安）
      </p>
      <div className="overflow-hidden rounded-2xl border-2 border-[#990033]/20 bg-[#fff9f5] shadow-inner">
        <svg
          viewBox="0 0 100 60"
          className="h-auto w-full"
          role="img"
          aria-label={`${campusName}周辺の求人ピン（デモ）`}
        >
          <rect width="100" height="60" fill="#fff5f0" />
          {layout.buildings.map((b) => (
            <rect
              key={b.id}
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="1"
              fill="#fff"
              stroke="#e7e5e4"
              strokeWidth="0.45"
            />
          ))}
        {jobs.map((job) => {
          const selected = selectedId === job.id;
          return (
            <g
              key={job.id}
              role="button"
              tabIndex={0}
              className="cursor-pointer outline-none focus:outline-none [&:focus-visible]:outline-none"
              style={{ cursor: "pointer" }}
              onClick={() => onSelect(job.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(job.id);
                }
              }}
            >
              <circle
                cx={job.x}
                cy={job.y}
                r={selected ? 5 : 4}
                fill={selected ? "#990033" : "#c94d6e"}
                stroke={selected ? "none" : "#ffffff"}
                strokeWidth={selected ? 0 : 0.8}
              />
              <text
                x={job.x}
                y={job.y - 6}
                textAnchor="middle"
                fill="#990033"
                fontSize="2"
                fontWeight="700"
              >
                {job.title.length > 10
                  ? `${job.title.slice(0, 10)}…`
                  : job.title}
              </text>
            </g>
          );
        })}
        </svg>
      </div>
    </div>
  );
}

export function JobListingsPanel() {
  const [campusId, setCampusId] = useState(CAMPUSES[0].id);
  const [selectedId, setSelectedId] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const jobs = useMemo(() => getJobsForCampus(campusId), [campusId]);
  const selected = useMemo(
    () => jobs.find((j) => j.id === selectedId) ?? null,
    [jobs, selectedId],
  );

  return (
    <div className="mx-auto max-w-4xl text-left">
      <p className="mb-6 text-center text-xs font-bold text-neutral-500">
        ※周辺求人は<strong>デモ用の架空データ</strong>です。実在の募集とは一致しません。
      </p>

      <label className="mx-auto mb-8 block max-w-md">
        <span className="mb-1 block text-sm font-bold text-neutral-700">
          キャンパス
        </span>
        <select
          value={campusId}
          onChange={(e) => {
            setCampusId(e.target.value);
            setSelectedId(null);
            setDetailOpen(false);
          }}
          className="w-full rounded-xl border-2 border-[#990033]/25 bg-white px-3 py-2 font-bold text-neutral-900 outline-none focus:border-[#990033]"
        >
          {CAMPUSES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <h3 className="mb-3 text-sm font-bold text-[#990033]">求人マップ</h3>
          {jobs.length === 0 ? (
            <p className="rounded-xl bg-white p-4 text-sm font-bold text-neutral-600 ring-1 ring-neutral-200">
              このキャンパスの求人データがありません（デモ）
            </p>
          ) : (
            <JobMap
              campusId={campusId}
              jobs={jobs}
              selectedId={selectedId}
              onSelect={(id) => setSelectedId(id)}
            />
          )}
          <p className="mt-2 text-xs text-neutral-500">
            ピンをタップして選択すると、下に詳細ボタンが表示されます。
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#990033]">選択中の求人</h3>
          {!selected ? (
            <p className="rounded-xl bg-white p-4 text-sm font-bold text-neutral-600 ring-1 ring-neutral-200">
              マップのピンを選んでください。
            </p>
          ) : (
            <div className="rounded-2xl border-2 border-[#990033]/20 bg-white p-5 shadow-sm">
              <p className="text-lg font-bold text-[#990033]">{selected.title}</p>
              <button
                type="button"
                className="mt-5 w-full rounded-full bg-[#990033] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#7a0029]"
                onClick={() => setDetailOpen(true)}
              >
                詳細を見る
              </button>
            </div>
          )}

          <ul className="space-y-2 rounded-xl bg-[#fff5f7] p-4 text-xs font-bold text-neutral-600">
            <li>・一覧から選ぶこともできます（マップと同じ内容）</li>
            {jobs.map((j) => (
              <li key={j.id}>
                <button
                  type="button"
                  className={`text-left underline decoration-[#990033]/40 underline-offset-2 hover:text-[#990033] ${selectedId === j.id ? "font-extrabold text-[#990033]" : ""}`}
                  onClick={() => setSelectedId(j.id)}
                >
                  {j.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {detailOpen && selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4"
          role="presentation"
          onClick={() => setDetailOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-detail-title"
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border-2 border-[#990033]/25 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h4
              id="job-detail-title"
              className="text-xl font-bold text-[#990033]"
            >
              {selected.title}
            </h4>
            <dl className="mt-6 space-y-4 text-sm font-bold">
              <div className="flex justify-between gap-4 border-b border-neutral-100 pb-3">
                <dt className="text-neutral-500">時給</dt>
                <dd className="text-neutral-900">{selected.wage}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-neutral-100 pb-3">
                <dt className="text-neutral-500">制服</dt>
                <dd className="text-neutral-900">
                  {uniformLabel(selected.uniform)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-neutral-100 pb-3">
                <dt className="text-neutral-500">ピアス</dt>
                <dd>{ynBadge(selected.piercingAllowed)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-neutral-100 pb-3">
                <dt className="text-neutral-500">ネイル</dt>
                <dd>{ynBadge(selected.nailAllowed)}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-1">
                <dt className="text-neutral-500">タトゥー</dt>
                <dd>{ynBadge(selected.tattooAllowed)}</dd>
              </div>
            </dl>
            <button
              type="button"
              className="mt-8 w-full rounded-full border-2 border-[#990033]/30 py-3 text-sm font-bold text-[#990033] hover:bg-[#fff5f7]"
              onClick={() => setDetailOpen(false)}
            >
              閉じる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
