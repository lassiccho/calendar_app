import React, { useState, useEffect } from "react";

interface Props {
  currentYear: number;
  currentMonth: number;
  onClose: () => void;
  onSelect: (year: number, month: number) => void;
}

const YearMonthDialog: React.FC<Props> = ({
  currentYear,
  currentMonth,
  onClose,
  onSelect,
}) => {
  const now = new Date();

  // 初期値（仮）: 画面を開いた瞬間は currentYear を含む範囲に再設定される
  const [startYear, setStartYear] = useState(currentYear - 15);
  const [endYear, setEndYear] = useState(currentYear);
  const [showMonth, setShowMonth] = useState<number | null>(null);

  // ✅ ダイアログを開いた時（currentYearが変わるたび）に、範囲を更新
  useEffect(() => {
    setStartYear(currentYear - 15);
    setEndYear(currentYear);
  }, [currentYear]);

  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-xl p-4 w-80 shadow-lg text-center">
        <h3 className="text-lg font-bold mb-3">
          {showMonth ? `${showMonth}年の月を選択` : `${startYear}〜${endYear}年`}
        </h3>

        <div className="grid grid-cols-4 gap-2 mb-3">
          {/* ✅ 年リスト */}
          {!showMonth &&
            years.map((y) => {
              const isCurrent = y === currentYear;
              const isThisYear = y === now.getFullYear();

              return (
                <button
                  key={y}
                  onClick={() => setShowMonth(y)}
                  className={`p-2 rounded-md border transition
                    ${
                      isCurrent
                        ? "bg-green-200 font-semibold"
                        : isThisYear
                        ? "bg-yellow-100"
                        : "hover:bg-gray-100"
                    }`}
                >
                  {y}
                </button>
              );
            })}

          {/* ✅ 月リスト */}
          {showMonth &&
            Array.from({ length: 12 }, (_, i) => {
              const isCurrent =
                showMonth === currentYear && i === currentMonth;
              const isThisMonth =
                showMonth === now.getFullYear() && i === now.getMonth();

              return (
                <button
                  key={i}
                  onClick={() => onSelect(showMonth, i)}
                  className={`p-2 rounded-md border transition
                    ${
                      isCurrent
                        ? "bg-green-200 font-semibold"
                        : isThisMonth
                        ? "bg-yellow-100"
                        : "hover:bg-gray-100"
                    }`}
                >
                  {i + 1}月
                </button>
              );
            })}
        </div>

        <div className="flex gap-2">
          {showMonth ? (
            <button
              className="flex-1 bg-green-600 text-white py-2 rounded-md"
              onClick={() => setShowMonth(null)}
            >
              年に戻る
            </button>
          ) : (
            <>
              <button
                className="flex-1 bg-blue-600 text-white py-2 rounded-md"
                onClick={() => {
                  setStartYear((s) => s - 16);
                  setEndYear((e) => e - 16);
                }}
              >
                ← 前年へ
              </button>
              <button
                className="flex-1 bg-blue-600 text-white py-2 rounded-md"
                onClick={() => {
                  setStartYear((s) => s + 16);
                  setEndYear((e) => e + 16);
                }}
              >
                次年へ →
              </button>
            </>
          )}
          <button
            className="flex-1 bg-red-600 text-white py-2 rounded-md"
            onClick={onClose}
          >
            閉じる ✕
          </button>
        </div>
      </div>
    </div>
  );
};

export default YearMonthDialog;

// //--2

// import React, { useEffect, useState } from "react";

// interface Props {
//   isOpen: boolean;
//   currentYear: number;
//   currentMonth: number;
//   onClose: () => void;
//   onSelect: (year: number, month: number) => void;
// }

// const YearMonthDialog: React.FC<Props> = ({ isOpen, currentYear, currentMonth, onClose, onSelect }) => {
//   const [year, setYear] = useState(currentYear);
//   const [month, setMonth] = useState(currentMonth);

//   useEffect(() => {
//     setYear(currentYear);
//     setMonth(currentMonth);
//   }, [currentYear, currentMonth, isOpen]);

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//       <div className="bg-white rounded-lg p-6 w-80 shadow-xl">
//         <h2 className="text-xl font-bold mb-4">年月選択</h2>

//         <label className="block mb-2">年</label>
//         <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} className="border w-full p-2 rounded mb-3" />

//         <label className="block mb-2">月</label>
//         <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="border w-full p-2 rounded mb-4">
//           {Array.from({ length: 12 }).map((_, i) => (
//             <option key={i} value={i + 1}>{i + 1} 月</option>
//           ))}
//         </select>

//         <div className="flex justify-end gap-2">
//           <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>閉じる</button>
//           <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => onSelect(year, month)}>選択</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default YearMonthDialog;
