// export const fixedHolidays: Record<string, string> = {
//   "1-1": "元日",
//   "2-11": "建国記念の日",
//   "2-23": "天皇誕生日",
//   "4-29": "昭和の日",
//   "5-3": "憲法記念日",
//   "5-4": "みどりの日",
//   "5-5": "こどもの日",
//   "8-11": "山の日",
//   "11-3": "文化の日",
//   "11-23": "勤労感謝の日",
//   "12-25": "クリスマス",
// };

// // 年度ごとに変動する祝日（例: 海の日、敬老の日など）
// export const getMovableHolidays = (year: number): { [key: string]: string } => {
//   const holidays: { [key: string]: string } = {};

//   // 7月第3月曜 → 海の日
//   const marineDay = getNthWeekday(year, 7, 1, 3);
//   holidays[marineDay] = "海の日";

//   // 9月第3月曜 → 敬老の日
//   const respectDay = getNthWeekday(year, 9, 1, 3);
//   holidays[respectDay] = "敬老の日";

//   // 10月第2月曜 → スポーツの日
//   const sportsDay = getNthWeekday(year, 10, 1, 2);
//   holidays[sportsDay] = "スポーツの日";

//   return holidays;
// };

// // 〇月第n○曜日を計算
// function getNthWeekday(year: number, month: number, weekday: number, nth: number): string {
//   const first = new Date(year, month - 1, 1);
//   const firstDay = first.getDay();
//   const diff = (weekday - firstDay + 7) % 7;
//   const date = 1 + diff + (nth - 1) * 7;
//   return `${String(month).padStart(2, "0")}-${String(date).padStart(2, "0")}`;
// }


// 祝日（固定）: MM-DD 形式
export const fixedHolidays: Record<string, string> = {
  "01-01": "元日",
  "02-11": "建国記念の日",
  "02-23": "天皇誕生日",
  "04-29": "昭和の日",
  "05-03": "憲法記念日",
  "05-04": "みどりの日",
  "05-05": "こどもの日",
  "08-11": "山の日",
  "11-03": "文化の日",
  "11-23": "勤労感謝の日",
  "12-25": "クリスマス",
};

// 動く祝日を Record<string, string> で返す
export const getMovableHolidays = (year: number): Record<string, string> => {
  const holidays: Record<string, string> = {};

  const marineDay = getNthWeekday(year, 7, 1, 3);   // 7月第3月曜日
  holidays[marineDay] = "海の日";

  const respectDay = getNthWeekday(year, 9, 1, 3);  // 9月第3月曜日
  holidays[respectDay] = "敬老の日";

  const sportsDay = getNthWeekday(year, 10, 1, 2);  // 10月第2月曜日
  holidays[sportsDay] = "スポーツの日";

  return holidays;
};

// (例) 10月第2月曜 → getNthWeekday(2025, 10, 1, 2)
function getNthWeekday(year: number, month: number, weekday: number, nth: number): string {
  const first = new Date(year, month - 1, 1);
  const firstDay = first.getDay();
  const diff = (weekday - firstDay + 7) % 7;
  const date = 1 + diff + (nth - 1) * 7;

  return `${String(month).padStart(2, "0")}-${String(date).padStart(2, "0")}`;
}
