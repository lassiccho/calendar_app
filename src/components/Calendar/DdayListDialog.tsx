import React, { useState, useEffect } from "react";
import { DdayData } from "./types";
import { formatDateWithWeekday } from "../utils/dateUtils";

interface Props {
  open: boolean;
  ddayList: DdayData[];
  onClose: () => void;
  onEdit: (item: DdayData) => void;
  onDelete: (id: string) => void;
  onDeleteAll: () => void; // 一括削除
}

const DdayListDialog: React.FC<Props> = ({
  open,
  ddayList,
  onClose,
  onEdit,
  onDelete,
  onDeleteAll,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  // D-Dayが0件になったら自動で閉じる
  useEffect(() => {
    if (ddayList.length === 0 && open) {
      onClose();
    }
  }, [ddayList, open, onClose]);

  if (!open) return null;

  return (
    <>
      {/* --- メインダイアログ --- */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-5">
          <h3 className="text-lg font-bold mb-3">D-DAY 一覧</h3>

          <div className="max-h-64 overflow-auto">
            {ddayList.map((d) => (
              <div
                key={d.id}
                className="flex justify-between items-center border-b last:border-b-0 px-2 py-1"
              >
                <div>
                  <span style={{ color: d.color || "#1E40AF" }} className="font-medium">
                    {d.dday === 0
                      ? "D-0"
                      : d.dday > 0
                      ? `D-${d.dday}`
                      : `D+${Math.abs(d.dday)}`}
                  </span>
                  <span className="text-gray-500 text-sm ml-1">
                    {formatDateWithWeekday(d.date)}
                  </span>
                  <div className="text-gray-400 text-sm">{d.title}</div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                    onClick={() => onEdit(d)}
                  >
                    編集
                  </button>
                  <button
                    className="px-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                    onClick={() => setConfirmDelete(d.id)}
                  >
                    削除
                  </button>
                </div>
              </div>
              
            ))}
          </div>

          {/* --- 下部ボタン --- */}
          <div className="mt-3 flex justify-end gap-2">
            {ddayList.length > 0 && (
              <button
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                onClick={() => setConfirmOpen(true)}
              >
                全て削除
              </button>
            )}
            <button className="px-3 py-1 border rounded" onClick={onClose}>
              閉じる
            </button>
          </div>
        </div>
      </div>

    {/* ★ 全て削除確認ダイアログ */}
    {confirmOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-4 w-64 text-center shadow-xl">
            <p className="font-bold mb-3">本当に全て削除しますか？</p>

            <div className="flex gap-2">
            <button
                className="flex-1 bg-gray-300 rounded-lg py-1"
                onClick={() => setConfirmOpen(false)}
            >
                キャンセル
            </button>

            <button
                className="flex-1 bg-red-500 text-white rounded-lg py-1"
                onClick={() => {
                onDeleteAll();
                setConfirmOpen(false);
                }}
            >
                全て削除
            </button>
            </div>
        </div>
        </div>
    )}
    {/* ★ 削除確認ダイアログ */}
    {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-4 w-64 text-center shadow-xl">
            <p className="font-bold mb-3">本当に削除しますか？</p>

            <div className="flex gap-2">
            <button
                className="flex-1 bg-gray-300 rounded-lg py-1"
                onClick={() => setConfirmDelete(null)}
            >
                キャンセル
            </button>

            <button
                className="flex-1 bg-red-500 text-white rounded-lg py-1"
                onClick={() => {
                    onDelete(confirmDelete);
                    setConfirmDelete(null);
                }}
            >
                削除
            </button>
            </div>
        </div>
        </div>
    )}
    </>
  );
};

export default DdayListDialog;
