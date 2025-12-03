import React, { useState } from "react";
import { DdayData } from "./Calendar/types";
import { formatDateWithWeekday } from "./utils/dateUtils";

interface Props {
  year: number;
  month: number;
  onPrev: () => void;
  onNext: () => void;
  onOpenDialog: () => void;
  onToggleMenu: () => void;
  menuOpen: boolean;
  ddayList: DdayData[];
  onOpenDdayList: () => void; // クリックで表示
}

const CalendarHeader: React.FC<Props> = ({
  year,
  month,
  onPrev,
  onNext,
  onToggleMenu,
  menuOpen,
  onOpenDialog,
  ddayList,
  onOpenDdayList,
}) => {
  const [hover, setHover] = useState(false);

  // ✨ D-day を過去 → 現在 → 未来（昇順）で統一
  const sorted = [...ddayList].sort((a, b) => b.dday - a.dday);
  const top2 = sorted.slice(0, 2);

  const renderDdayLabel = (d: DdayData) => {
    return d.dday === 0
      ? "D-0"
      : d.dday > 0
      ? `D-${d.dday}`
      : `D+${Math.abs(d.dday)}`;
  };

  return (
    <div className="relative flex items-center justify-between mb-4">
      <button onClick={onToggleMenu} className="text-3xl px-2">
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className="text-center flex items-center gap-2 cursor-default">
        <button onClick={onPrev} className="text-lg">◀</button>
        <button onClick={onOpenDialog} className="text-2xl font-bold">
          {year}年{String(month + 1).padStart(2, "0")}月
        </button>
        <button onClick={onNext} className="text-lg">▶</button>
      </div>

      {/* D-Day エリア */}
      <div
        className="relative cursor-default"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          className="text-sm px-3 py-1 rounded-lg cursor-pointer bg-gray-100"
          title="クリックで一覧表示"
          onClick={onOpenDdayList}
        >
          {top2.map((d) => (
            <div
              key={d.id}
              style={{ color: d.color || "#1E40AF" }}
              className="font-medium"
            >
              {renderDdayLabel(d)}（{formatDateWithWeekday(d.date)}：{d.title}）
            </div>
          ))}
          {ddayList.length > 2 && <div>…</div>}
        </div>

        {/* ホバー時のポップアップ */}
        {hover && sorted.length > 0 && (
          <div className="absolute right-0 mt-1 w-64 max-h-64 overflow-auto bg-white border shadow-lg rounded-lg z-50 p-2">
            {sorted.map((d) => (
              <div key={d.id} className="px-2 py-1 border-b last:border-b-0">
                <span
                  style={{ color: d.color || "#1E40AF" }}
                  className="font-medium"
                >
                  {renderDdayLabel(d)}
                </span>
                <span className="text-gray-500 text-sm ml-1">
                  {formatDateWithWeekday(d.date)}
                </span>
                <div className="text-gray-400 text-sm">{d.title}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarHeader;
