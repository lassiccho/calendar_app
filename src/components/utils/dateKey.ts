export const toDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** YYYY-MM-DD -> Date (ローカル) */
export const parseDateKey = (key: string) => {
  const [y, m, d] = key.split("-").map((s) => parseInt(s, 10));
  return new Date(y, m - 1, d);
};