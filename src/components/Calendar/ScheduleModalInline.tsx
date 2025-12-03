// import React, { useState, useEffect } from "react";
// import { ScheduleItem, ScheduleData } from "./types";

// interface Props {
//   date: string;
//   onClose: () => void;
//   schedules: ScheduleData;
//   onSave: (date: string, item: ScheduleItem) => void;
// }

// const ScheduleModalInline: React.FC<Props> = ({
//   date,
//   onClose,
//   schedules,
//   onSave,
// }) => {
//   const [scheduleText, setScheduleText] = useState("");
//   const [scheduleTime, setScheduleTime] = useState("");

//   // ---- ★ 現在時刻→次の5分刻みへ ----
//   useEffect(() => {
//     const now = new Date();
//     now.setSeconds(0);

//     const remainder = now.getMinutes() % 5;
//     if (remainder !== 0) {
//       now.setMinutes(now.getMinutes() + (5 - remainder));
//     }

//     const hh = String(now.getHours()).padStart(2, "0");
//     const mm = String(now.getMinutes()).padStart(2, "0");

//     setScheduleTime(`${hh}:${mm}`);
//   }, []);

//   const formatDateLabel = (dateString: string) => {
//     const d = new Date(dateString);
//     const week = ["日", "月", "火", "水", "木", "金", "土"];
//     const y = d.getFullYear();
//     const m = String(d.getMonth() + 1).padStart(2, "0");
//     const day = String(d.getDate()).padStart(2, "0");
//     return `${y}.${m}.${day}(${week[d.getDay()]})`;
//   };

//   const handleAdd = () => {
//     if (!scheduleText.trim()) return;

//     const newItem: ScheduleItem = {
//       id: crypto.randomUUID(),
//       time: scheduleTime || "--:--",
//       text: scheduleText,
//     };

//     onSave(date, newItem);
//     setScheduleText("");
//     setScheduleTime("");
//     onClose();
//   };

//   return (
//     <div
//       className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-30 backdrop-blur-sm z-50"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white p-4 rounded-xl shadow-lg w-80"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <h2 className="text-lg font-bold text-center mb-4">
//           予定 {formatDateLabel(date)}
//         </h2>

//         <div className="mb-2">
//           <label className="block text-sm mb-1">時間</label>
//           <input
//             type="time"
//             value={scheduleTime}
//             onChange={(e) => setScheduleTime(e.target.value)}
//             className="border rounded-md p-2 w-full"
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block text-sm mb-1">内容</label>
//           <textarea
//             value={scheduleText}
//             onChange={(e) => setScheduleText(e.target.value)}
//             className="border rounded-md p-2 w-full resize-none"
//             placeholder="予定内容を入力"
//           />
//         </div>

//         <div className="flex gap-3 justify-between">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-300 hover:bg-gray-400 text-black font-semibold py-2 rounded-md"
//           >
//             閉じる
//           </button>

//           <button
//             onClick={handleAdd}
//             className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-md"
//           >
//             追加
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ScheduleModalInline;


import React, { useState, useEffect } from "react";
import { ScheduleItem, ScheduleData } from "./types";
import ScheduleList from "./ScheduleList";

interface Props {
  date: string;
  onClose: () => void;
  schedules: ScheduleData;
  onSave: (date: string, item: ScheduleItem) => void;
  onUpdate?: (date: string, items: ScheduleItem[]) => void; // 更新用
}

const ScheduleModalInline: React.FC<Props> = ({
  date,
  onClose,
  schedules,
  onSave,
  onUpdate,
}) => {
  const [scheduleText, setScheduleText] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const items = schedules[date] || [];

  // 時刻初期値
  useEffect(() => {
    const now = new Date();
    now.setSeconds(0);
    const remainder = now.getMinutes() % 5;
    if (remainder !== 0) now.setMinutes(now.getMinutes() + (5 - remainder));

    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setScheduleTime(`${hh}:${mm}`);
  }, []);

  const handleAddOrUpdate = () => {
    if (!scheduleText.trim()) return;

    const newItem: ScheduleItem = {
      id: editingIndex !== null ? items[editingIndex].id : crypto.randomUUID(),
      dateKey: date,
      time: scheduleTime || "--:--",
      text: scheduleText,
    };

    let updatedItems: ScheduleItem[];
    if (editingIndex !== null) {
      updatedItems = [...items];
      updatedItems[editingIndex] = newItem;
      setEditingIndex(null);
    } else {
      updatedItems = [...items, newItem];
    }

    onUpdate ? onUpdate(date, updatedItems) : onSave(date, newItem);
    setScheduleText("");
    setScheduleTime("");
  };

  const handleEdit = (index: number) => {
    const item = items[index];
    setScheduleText(item.text);
    setScheduleTime(item.time);
    setEditingIndex(index);
  };

  const handleDelete = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index);
    onUpdate && onUpdate(date, updatedItems);
  };

  return (
    <div
      className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-30 backdrop-blur-sm z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-4 rounded-xl shadow-lg w-80 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-center mb-4">{date} の予定</h2>

        {/* 予定一覧 */}
        <ScheduleList items={items} onEdit={handleEdit} onDelete={handleDelete} editingIndex={null} />

        {/* 入力欄 */}
        <div className="mb-2">
          <label className="block text-sm mb-1">時間</label>
          <input
            type="time"
            value={scheduleTime}
            onChange={(e) => setScheduleTime(e.target.value)}
            className="border rounded-md p-2 w-full"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-1">内容</label>
          <textarea
            value={scheduleText}
            onChange={(e) => setScheduleText(e.target.value)}
            className="border rounded-md p-2 w-full resize-none"
            placeholder="予定内容を入力"
          />
        </div>

        <div className="flex gap-3 justify-between">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-black font-semibold py-2 rounded-md"
          >
            閉じる
          </button>
          <button
            onClick={handleAddOrUpdate}
            className={`flex-1 ${
              editingIndex !== null ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"
            } text-white font-semibold py-2 rounded-md`}
          >
            {editingIndex !== null ? "保存" : "追加"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModalInline;
