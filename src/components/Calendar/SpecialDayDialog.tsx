import React, { useEffect, useState } from "react";
import { SpecialDayData } from "./types";
import { v4 as uuidv4 } from "uuid";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SpecialDayData | null) => void; // null = delete
  initialData?: SpecialDayData | null;
}

const SpecialDayDialog: React.FC<Props> = ({ isOpen, onClose, onSave, initialData }) => {
  const [date, setDate] = useState("");
  const [title, setTitle] = useState("");
  const [repeat, setRepeat] = useState<"none" | "year" | "month" | "week">("none");
  const [id, setId] = useState<string>("");

  useEffect(() => {
    if (initialData) {
      setDate(initialData.date);
      setTitle(initialData.title);
      setRepeat(initialData.repeat);
      setId(initialData.id || "");
    } else {
      setDate("");
      setTitle("");
      setRepeat("none");
      setId("");
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!date || !title) return;
    const data: SpecialDayData = {
      id: id || uuidv4(),
      date,
      title,
      repeat,
    };
    onSave(data);
  };

  const handleDelete = () => {
    if (initialData) {
      onSave(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-80 shadow-xl">
        <h2 className="text-xl font-bold mb-4">特別日設定</h2>

        <label className="block mb-2 font-semibold">日付</label>
        <input
          type="date"
          min="1900-01-01"
          max="2100-12-31"
          className="border w-full p-2 rounded mb-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label className="block mb-2 font-semibold">タイトル</label>
        <input
          type="text"
          className="border w-full p-2 rounded mb-3"
          placeholder="誕生日 / 記念日 など"
          maxLength={10}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="block mb-2 font-semibold">繰り返し</label>
        <select
          className="border w-full p-2 rounded mb-4"
          value={repeat}
          onChange={(e) => setRepeat(e.target.value as any)}
        >
          <option value="none">繰り返しなし</option>
          <option value="year">毎年</option>
          <option value="month">毎月</option>
          <option value="week">毎週</option>
        </select>

        <div className="flex justify-between">
          {initialData && (
            <button className="px-4 py-2 bg-red-500 text-white rounded" onClick={handleDelete}>
              削除
            </button>
          )}

          <div className="ml-auto flex gap-2">
            <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>
              閉じる
            </button>

            <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={handleSave}>
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialDayDialog;