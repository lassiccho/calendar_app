// src/components/Calendar/Calendar.tsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useCalendarCells } from "../hook/useCalendarCells";
import { RootState } from "../redux/store";
import { parseDateKey, toDateKey } from "../utils/dateKey";
import ScheduleModalInline from "./ScheduleModalInline";
import { DdayData, ScheduleData, SpecialDayData } from "./types";

const weekLabels = ["日", "月", "火", "水", "木", "金", "土"];

interface Props {
  year: number;
  month: number;
  specialDays: SpecialDayData[];
  ddayEvents?: DdayData[];
  onClickSpecialDays?: (list: SpecialDayData[]) => void;
  onClickDday?: (dateKey: string) => void; // when D-DAY icon clicked, pass date key
}

const Calendar: React.FC<Props> = ({ year, month, specialDays, ddayEvents = [], onClickSpecialDays, onClickDday }) => {
  const [schedules, setSchedules] = useState<ScheduleData>({});
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });
  const userId = "golder1023";

  const saveToServer = async (userId: string, key: string, data: ScheduleData) => {
    const serverKey = `${userId}_${key}`; // 例)lassicCho_specialDays の形式
    try {
      await fetch("/api/saveData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: serverKey, data }),
      });
    } catch (err) {
      console.error("Server save failed:", err);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("calendarSchedules");
    if (saved) setSchedules(JSON.parse(saved));
  }, []);

  const { cells, cellRefs, getDisplayData } = useCalendarCells(year, month, schedules, specialDays);

  const adjustPopupPosition = (x: number, y: number) => {
    const padding = 12;
    const popupWidth = 220;
    const popupHeight = 160;
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    let newX = x + 15;
    let newY = y + 15;

    if (newX + popupWidth > screenWidth) newX = screenWidth - popupWidth - padding;
    if (newY + popupHeight > screenHeight) newY = screenHeight - popupHeight - padding;
    if (newX < padding) newX = padding;
    if (newY < padding) newY = padding;

    return { x: newX, y: newY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setHoverPosition(adjustPopupPosition(e.clientX, e.clientY));
  };

  // helper: get dday list for a date (supports simple repeat later if needed)
  const ddaysForDate = (date: Date) => {
    const key = toDateKey(date);
    return ddayEvents.filter((d) => d.date === key);
  };

  // pick a color for D-Day badge: if multiple ddays, use the first color if provided, else a default orange
  function ddaysHereColor(list: DdayData[]) {
    const first = list[0];
    if (first?.color) return first.color;
    return "#f59e0b"; // tailwind amber-500
  }

  // ============================
  //      設定：曜日セルの背景色
  // ============================
  const dayOfWeekBgColor = useSelector((state: RootState) => state.theme.dayOfWeekBgColor);
  const dayOfWeekBordergColor = useSelector((state: RootState) => state.theme.dayOfWeekBordergColor);

  return (
    <div className="relative w-full h-full bg-white shadow rounded-lg overflow-hidden"
      >
      {/* 曜日 */}
      <div className="grid grid-cols-7 bg-gray-300 text-center text-lg font-semibold"
        style={{ backgroundColor: dayOfWeekBgColor }}
        >
        {weekLabels.map((w, i) => (
          <div key={i} className={`border py-2 ${i === 0 ? "text-red-500" : i === 6 ? "text-blue-500" : ""}`}
            style={{ borderColor: dayOfWeekBordergColor}}
            >
            {w}
          </div>
        ))}
      </div>

      {/* 日付セル */}
      <div className="grid grid-cols-7 grid-rows-6 h-[calc(100%-48px)]">
        {cells.map((day, idx: number) => {
          const { holidaysToShow, specialToShow, schedulesToShow, showMore } = getDisplayData(day, idx);
          const ddayHere = ddaysForDate(day.date);

          return (
            <div
              key={idx}
              ref={(el: HTMLDivElement | null) => {
                if (el) cellRefs.current[idx] = el;
              }}
              className={`border p-1 relative flex flex-col overflow-hidden cursor-pointer
                ${day.isCurrentMonth ? "bg-white" : "bg-gray-50 text-gray-400"}
                ${day.holidays.length ? "!bg-red-50 text-red-600" : ""}
                ${day.isToday ? "!bg-yellow-100" : ""}
                ${day.weekday === 0 ? "text-red-500" : day.weekday === 6 ? "text-blue-500" : ""}`}
              style={{ borderColor: dayOfWeekBordergColor}}
              onMouseEnter={(e) => {
                setHoverDate(day.date);
                setHoverPosition(adjustPopupPosition(e.clientX, e.clientY));
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHoverDate(null)}
              onClick={() => setSelectedDate(day.date)}
            >
              <div className="flex items-center justify-between">
                <div className="text-right font-bold text-lg">{day.date.getDate()}</div>

                {/* 特別日バッジ（先頭のみ） */}
                {day.specialDays.length > 0 && (
                  <div
                    title={day.specialDays.map((s) => s.title).join(", ")}
                    className="text-xs ml-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClickSpecialDays?.(day.specialDays);
                    }}
                  >
                    <span className="inline-block px-1 py-0.5 rounded-full bg-pink-100 text-pink-700 text-[10px]">
                      ✨
                    </span>
                  </div>
                )}

                {/* D-DAY バッジ（複数ある場合は個数バッジ） */}
                {ddayHere.length > 0 && (
                  <div
                    className="ml-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Pass date key upwards
                      onClickDday?.(toDateKey(day.date));
                    }}
                    title={ddayHere.map((d) => d.title).join(", ")}
                  >
                    <span
                      className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{
                        background: ddaysHereColor(ddayHere),
                        color: "#fff",
                      }}
                    >
                      ⚡{ddayHere.length > 1 ? `+${ddayHere.length - 1}` : ""}
                    </span>
                  </div>
                )}
              </div>

              {holidaysToShow.map((h, i) => (
                <div key={i} className="text-[10px] text-red-500 truncate text-right cursor-default">
                  {h}
                </div>
              ))}

              {specialToShow.map((sp, i) => (
                <div key={i} className="text-[10px] text-blue-600 truncate text-right cursor-default">
                  {sp.title}
                </div>
              ))}

              <div className="flex-1 overflow-hidden mt-1 space-y-1">
                {schedulesToShow.map((s, i) => (
                  <div key={i} className="text-[10px] bg-blue-100 text-blue-700 rounded px-1 truncate">
                    {s.time} {s.text}
                  </div>
                ))}

                {showMore && <div className="text-[10px] text-gray-400">…</div>}
              </div>
            </div>
          );
        })}
      </div>

      {/* ホバー予定ポップアップ */}
      {hoverDate && (() => {
        const key = toDateKey(hoverDate);
        const items = schedules[key] || [];
        const specials = specialDays.filter((s) => {
          if (s.date === key) return true;
          if (s.repeat === "year" && s.date.slice(5) === key.slice(5)) return true;
          if (s.repeat === "month" && s.date.slice(8) === key.slice(8)) return true;
          if (s.repeat === "week") {
            if (parseDateKey(s.date).getDay() === hoverDate.getDay()) return true;
          }
          return false;
        });
        const ddays = (ddayEvents || []).filter((d) => d.date === key);
        if (!items.length && !specials.length && !ddays.length) return null;

        return (
          <div
            className="absolute z-50 bg-white shadow-xl border rounded-md text-xs p-3 w-56"
            style={{ top: hoverPosition.y, left: hoverPosition.x, position: "fixed" }}
          >
            <div className="font-bold mb-2">{hoverDate.toLocaleDateString()}</div>
            {ddays.map((d) => (
              <div key={d.id} className="mb-1 text-yellow-700">
                ⚡ {d.title}
              </div>
            ))}
            {specials.map((sp) => (
              <div key={sp.id} className="mb-1 text-pink-700">
                ⭐ {sp.title} {sp.repeat !== "none" && <span className="text-xs text-gray-400">({sp.repeat})</span>}
              </div>
            ))}
            {items.map((ev, i) => (
              <div key={i} className="mb-1">
                <span className="font-bold">{ev.time}</span> {ev.text}
              </div>
            ))}
          </div>
        );
      })()}

      {/* 予定モーダル */}
      {selectedDate && (
        <ScheduleModalInline
          date={toDateKey(selectedDate)}        // string形式
          schedules={schedules}
          onClose={() => setSelectedDate(null)}
          onSave={(dateKey, item) => {
            const updated = {
              ...schedules,
              [dateKey]: [...(schedules[dateKey] || []), item],
            };
            // const updated
            setSchedules(updated);
            localStorage.setItem("calendarSchedules", JSON.stringify(updated));
            saveToServer(userId, "calendarSchedules", updated);
          }}
          onUpdate={(dateKey, items) => {
            const updated = { ...schedules };
            if (items.length === 0) {
              // 空の場合はその日付キーを削除
              delete updated[dateKey];
            } else {
              // アイテムがある場合は更新
              updated[dateKey] = items;
            }
            // const updated = { ...schedules, [dateKey]: items };
            setSchedules(updated);
            localStorage.setItem("calendarSchedules", JSON.stringify(updated));
            saveToServer(userId, "calendarSchedules", updated);
          }}
        />
      )}
    </div>
  );
};

export default Calendar;