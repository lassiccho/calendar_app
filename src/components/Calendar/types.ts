export type RepeatType = "none" | "year" | "month" | "week";

export interface SpecialDayData {
  id: string;
  date: string; // "YYYY-MM-DD"
  title: string;
  repeat: RepeatType;
  color?: string;
}

export interface ScheduleItem {
  id: string;
  dateKey: string; // "YYYY-MM-DD"
  time: string; // e.g. "09:00"
  text: string;
}

export interface ScheduleData {
  // key: "YYYY-MM-DD"
  [dateKey: string]: ScheduleItem[];
}

export interface CalendarCell {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  weekday: number; // 0..6
  holidays: string[]; // simple holiday labels if any
  specialDays: SpecialDayData[]; // matching special days for this cell
}

export type SpecialDayItem = SpecialDayData;

//2025-11-21
/** D-Day */
export interface DdayData {
  id: string;
  date: string; // "YYYY-MM-DD"
  title: string;
  dday: number;
  color?: string; // optional color hex or tailwind name
}