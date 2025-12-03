import React from "react";
import { ScheduleItem } from "./types";

interface Props {
  items: ScheduleItem[];
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
  editingIndex: number | null;
}

const ScheduleList: React.FC<Props> = ({ items, onEdit, onDelete, editingIndex }) => {
  if (items.length === 0) {
    return <p className="text-sm text-gray-400 text-center mb-3">まだ予定がありません</p>;
  }

  return (
    <div className="max-h-40 overflow-y-auto mb-3 border rounded-md p-2 bg-gray-50">
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`flex justify-between items-center rounded-md px-2 py-1 mb-1 ${
            editingIndex === idx ? "bg-yellow-100" : "bg-blue-50"
          }`}
        >
          <div className="flex flex-col text-left">
            <span className="text-xs text-gray-500">{item.time}</span>
            <span className="text-sm text-gray-800">{item.text}</span>
          </div>
          <div className="flex space-x-1">
            <button
              onClick={() => onEdit(idx)}
              className="text-green-600 hover:text-green-800 text-xs"
            >
              修正
            </button>
            <button
              onClick={() => onDelete(idx)}
              className="text-red-500 hover:text-red-700 text-xs"
            >
              削除
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleList;
