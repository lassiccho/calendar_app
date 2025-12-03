// useCalendarCells.ts
import { useRef } from "react";
import { fixedHolidays, getMovableHolidays } from "../utils/holidays";
import { isSameDate } from "../utils/dateUtils";
import { ScheduleData } from "../Calendar/types";
import { SpecialDayData } from "../Calendar/types";
import { toDateKey, parseDateKey } from "../utils/dateKey";

type HolidayItem = { date: string; name: string };

const toArray = (v: any): HolidayItem[] => {
  if (!v) return [];
  if (Array.isArray(v)) return v;
  if (typeof v === "object") {
    return Object.entries(v).map(([k, val]) => ({ date: k, name: String(val) }));
  }
  return [];
};

/**
 * year: number (e.g. 2025)
 * month: number (0-based, e.g. 10 for November)
 * schedules: ScheduleData
 * specialDays: SpecialDayData[]
 */
export const useCalendarCells = (
  year: number,
  month: number,
  schedules: ScheduleData,
  specialDays: SpecialDayData[] = []
) => {
  // refs for each cell (max 42)
  const cellRefs = useRef<Array<HTMLDivElement | null>>(Array(42).fill(null));
  const lineHeightRef = useRef<number>(16);

  // 祝日処理（fixed + movable）
  const movable = getMovableHolidays(year);
  const holidayMap: Record<string, string[]> = {};
  const fixedArray = toArray(fixedHolidays);
  const movableArray = toArray(movable);

  [...fixedArray, ...movableArray].forEach((h) => {
    // fixed holidays might be "MM-DD" or "YYYY-MM-DD" depending on your util
    // Normalize to MM-DD if original is "MM-DD", or to YYYY-MM-DD if present
    const key = h.date.includes("-") && h.date.length === 5 ? h.date : h.date;
    // We'll store by "MM-DD" for matching month/day display (holidayMap used with monthDayKey)
    const mmdd = h.date.length === 5 ? h.date : h.date.slice(5);
    if (!holidayMap[mmdd]) holidayMap[mmdd] = [];
    holidayMap[mmdd].push(h.name);
  });

  // Prepare special day map keyed by YYYY-MM-DD and also repeating entries expanded when checking
  const specialMap: Record<string, SpecialDayData[]> = {};
  specialDays.forEach((s) => {
    if (!specialMap[s.date]) specialMap[s.date] = [];
    specialMap[s.date].push(s);
  });

  // カレンダー生成（42セル：6週）
  const now = new Date();
  const firstDay = new Date(year, month, 1);
  const offset = firstDay.getDay();
  const startDate = new Date(year, month, 1 - offset);

  const cells: {
    date: Date;
    schedules: import("../Calendar/types").ScheduleItem[];
    holidays: string[];
    specialDays: SpecialDayData[];
    isToday: boolean;
    isCurrentMonth: boolean;
    weekday: number;
    dateKey: string; // YYYY-MM-DD
  }[] = [];

  let cur = new Date(startDate);
  for (let i = 0; i < 42; i++) {
    const date = new Date(cur);
    // const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    // const dateKey = date.toISOString().split("T")[0];
    const dateKey = toDateKey(date);

    const monthDayKey = `${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate()
    ).padStart(2, "0")}`;

    // collect special days: exact date + repeats
    const specials: SpecialDayData[] = [];
    // exact match
    if (specialMap[dateKey]) specials.push(...specialMap[dateKey]);
    specialDays.forEach((s) => {
      if (s.repeat === "year") {
        const sMMDD = s.date.slice(5);
        const curMMDD = dateKey.slice(5);
        if (sMMDD === curMMDD && !specials.find((x) => x.id === s.id)) specials.push(s);
      } else if (s.repeat === "month") {
        const sDD = s.date.slice(8);
        const curDD = dateKey.slice(8);
        if (sDD === curDD && !specials.find((x) => x.id === s.id)) specials.push(s);
      } else if (s.repeat === "week") {
        // ← ここを new Date(s.date).getDay() から parseDateKey に置換
        const sWeekday = parseDateKey(s.date).getDay(); // ローカルの weekday
        if (sWeekday === date.getDay() && !specials.find((x) => x.id === s.id)) specials.push(s);
      }
    });

    cells.push({
      date,
      schedules: (schedules[dateKey] || []).slice().sort((a, b) => a.time.localeCompare(b.time)),
      holidays: holidayMap[monthDayKey] ? [...holidayMap[monthDayKey]] : [],
      specialDays: specials,
      isToday: isSameDate(date, now),
      isCurrentMonth: date.getMonth() === month,
      weekday: date.getDay(),
      dateKey,
    });

    cur.setDate(cur.getDate() + 1);
  }

  // レイアウト計算：セル内表示件数を決める
  const getDisplayData = (cell: typeof cells[number], index: number) => {
    const ref = cellRefs.current[index];
    if (!ref) return { holidaysToShow: cell.holidays || [], specialToShow: cell.specialDays || [], schedulesToShow: [], showMore: false };

    const cellHeight = ref.clientHeight;
    const lineHeight = lineHeightRef.current;
    const dateLine = lineHeight * 1.6;
    let available = cellHeight - dateLine;

    const holidays = cell.holidays || [];
    const holidayLines = holidays.length * lineHeight;

    if (holidays.length > 0) {
      available -= holidayLines;
      if (available <= 0) {
        return { holidaysToShow: holidays, specialToShow: cell.specialDays || [], schedulesToShow: [], showMore: true };
      }
    }

    // Reserve one line for special badge if present
    const specials = cell.specialDays || [];
    if (specials.length > 0) {
      available -= lineHeight;
      if (available <= 0) {
        return { holidaysToShow: holidays, specialToShow: specials, schedulesToShow: [], showMore: true };
      }
    }

    const schedules = cell.schedules || [];
    const availableRows = Math.max(0, Math.floor(available / lineHeight));
    const schedulesToShow = schedules.slice(0, availableRows);
    const showMore = schedules.length > availableRows;

    return { holidaysToShow: holidays, specialToShow: specials, schedulesToShow, showMore };
  };

  return {
    cellRefs,
    lineHeightRef,
    cells,
    getDisplayData,
  };
};


//--2