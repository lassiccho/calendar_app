import React from "react";
import { SpecialDayData } from "./types";

interface Props {
  list: SpecialDayData[];
  onClose: () => void;
  onSelect: (item: SpecialDayData) => void; // 編集
  onDelete: (id: string) => void; // ★ 追加：削除
}

const SelectSpecialListDialog: React.FC<Props> = ({
  list,
  onClose,
  onSelect,
  onDelete,
}) => {
  if (!list.length) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white p-5 rounded-lg w-80 shadow-2xl">
        <h2 className="text-lg font-bold mb-4">特別日を選択</h2>

        <ul className="flex flex-col gap-2">
          {list.map((item) => (
            <li
              key={item.id}
              className="p-3 border rounded flex justify-between items-center hover:bg-blue-100"
            >
              <div
                className="flex-1 cursor-pointer"
                onClick={() => onSelect(item)} // 編集へ
              >
                <div className="font-semibold">{item.title || "(無題)"}</div>
                <div className="text-sm text-gray-500">{item.date}</div>
              </div>

              {/* ★ 削除ボタン */}
              <button
                className="ml-2 text-red-500 hover:text-red-700 text-sm"
                onClick={() => onDelete(item.id)}
              >
                削除
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={onClose}
          className="mt-4 w-full py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          閉じる
        </button>
      </div>
    </div>
  );
};

export default SelectSpecialListDialog;

