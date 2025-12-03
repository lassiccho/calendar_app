import React, { useEffect, useState } from "react";
import { ScheduleData, ScheduleItem } from "./types";
import ScheduleList from "./ScheduleList";
import { toDateKey } from "../utils/dateKey";
import { v4 as uuidv4 } from "uuid";

interface Props {
  date: Date;
  schedules: ScheduleData;
  setSchedules: (data: ScheduleData) => void;
  onClose: () => void;
}

const ScheduleModal: React.FC<Props> = ({ date, schedules, setSchedules, onClose }) => {
  const dateKey = date.toISOString().split("T")[0];

  const [scheduleText, setScheduleText] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const userId = "golder1023";

  // ✅ 選択日が変わるたびに該当日の情報を初期化
  useEffect(() => {
    setScheduleText("");
    setEditingIndex(null);
    // ✅ 現在時刻を10分単位で丸めて初期値設定
    const now = new Date();
    const minutes = now.getMinutes();
    const roundedMinutes = Math.floor(minutes / 5) * 5;
    const formattedTime = `${String(now.getHours()).padStart(2, "0")}:${String(roundedMinutes).padStart(2, "0")}`;
    setScheduleTime(formattedTime);
  }, [date]);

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

  const handleSave = () => {
    if (!scheduleText.trim()) return;

    const newItem: ScheduleItem = { id: uuidv4(), dateKey, time: scheduleTime || "--:--", text: scheduleText.trim() };
    const daySchedules = schedules[dateKey] || [];

    let newSchedules: ScheduleData;
    if (editingIndex !== null) {
      const updated = [...daySchedules];
      updated[editingIndex] = newItem;
      newSchedules = { ...schedules, [dateKey]: updated };
    } else {
      newSchedules = { ...schedules, [dateKey]: [...daySchedules, newItem] };
    }

    setSchedules(newSchedules);
    localStorage.setItem("calendarSchedules", JSON.stringify(newSchedules));
    saveToServer(userId, "calendarSchedules", newSchedules);

    setScheduleText("");
    setEditingIndex(null);

    // ✅ 保存後も現在時刻を再設定
    const now = new Date();
    const roundedMinutes = Math.floor(now.getMinutes() / 5) * 5;
    setScheduleTime(`${String(now.getHours()).padStart(2, "0")}:${String(roundedMinutes).padStart(2, "0")}`);
  };

  const handleEdit = (index: number) => {
    const item = schedules[dateKey][index];
    setScheduleText(item.text);
    setScheduleTime(item.time);
    setEditingIndex(index);
  };

  const handleDelete = (index: number) => {
    const updated = schedules[dateKey].filter((_, i) => i !== index);
    const newSchedules = { ...schedules, [dateKey]: updated };
    setSchedules(newSchedules);
    localStorage.setItem("calendarSchedules", JSON.stringify(newSchedules));
    saveToServer(userId, "calendarSchedules", newSchedules);
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-lg w-96 p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold mb-3 text-center">
          {date.toLocaleDateString()} の予定
        </h2>

        {/* ✅ 選択された日の予定のみを表示 */}
        <ScheduleList
          items={schedules[dateKey] || []}
          onEdit={handleEdit}
          onDelete={handleDelete}
          editingIndex={editingIndex}
        />

        {/* 時間 + 内容入力欄 */}
        <div className="flex items-center space-x-2 mb-2">
          <input
            type="time"
            value={scheduleTime}
            onChange={(e) => setScheduleTime(e.target.value)}
            className="border rounded-md p-1 text-sm w-28"
          />
          <textarea
            value={scheduleText}
            onChange={(e) => setScheduleText(e.target.value)}
            className="w-full border rounded-md p-2 text-sm"
            placeholder="予定内容を入力..."
            rows={2}
          />
        </div>

        <div className="flex justify-end space-x-2 mt-3">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-300 rounded-md hover:bg-gray-400"
          >
            閉じる
          </button>
          <button
            onClick={handleSave}
            className={`px-3 py-1 text-white rounded-md ${
              editingIndex !== null
                ? "bg-green-500 hover:bg-green-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {editingIndex !== null ? "保存" : "追加"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;
