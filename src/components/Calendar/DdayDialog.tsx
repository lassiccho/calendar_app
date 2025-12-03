import React, { useEffect, useState } from "react";
import { DdayData } from "./types";

interface Props {
  isOpen: boolean;
  initialData?: DdayData | null;
  onClose: () => void;
  onSave: (data: DdayData | null) => void; // null → delete
}

const DdayDialog: React.FC<Props> = ({ isOpen, initialData, onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [color, setColor] = useState("#1E40AF");

  // ★ 削除確認ダイアログ状態
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  // ※編集のときだけ初期入力
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setTitle(initialData.title);
        setDate(initialData.date);
        setColor(initialData.color ?? "#1E40AF");
      } else {
        setTitle("");
        setDate("");
        setColor("#1E40AF");
      }
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!title || !date) {
      return; // 今後エラーUIつけるならここ
    }

    const id = initialData
      ? initialData.id
      : `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    
    // 今日との日数差を計算
  const today = new Date();
  const targetDate = new Date(date);
  // 日数差（正:未来, 負:過去）
  const diffTime = targetDate.getTime() - today.setHours(0, 0, 0, 0);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const data: DdayData = {
    id,
    title,
    date,
    color,
    dday: diffDays, // ← 修正
  };
    onSave(data);
  };

  const confirmDelete = () => {
    setConfirmDeleteOpen(true);
  };

  const executeDelete = () => {
    setConfirmDeleteOpen(false);
    onSave(null);
  };

  return (
    <>
      {/* --- メイン編集ダイアログ --- */}
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 p-4">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-5">
          <h3 className="text-lg font-bold mb-3">
            {initialData ? "D-DAY 編集" : "D-DAY 作成"}
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-sm mb-1">タイトル</label>
              <input
                value={title}
                maxLength={10}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">日付</label>
              <input
                type="date"
                min="1900-01-01"
                max="2100-12-31"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">バッジ色</label>
              <div className="flex items-center gap-2 select-none">
                {/* <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-12 h-8 border rounded"
                /> */}
                {/* 簡単プリセット色 */}
                {["#1E40AF", "#EF4444", "#10B981", "#F59E0B", "#8B5CF6"].map((c) => (
                <div
                    key={c}
                    onClick={() => setColor(c)}
                    style={{
                    backgroundColor: c,
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    border: c === color ? "2px solid black" : "1px solid #ccc",
                    cursor: "pointer",
                    }}
                />
                ))}
                <div className="text-sm text-gray-500">表示色を選択</div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-3">
            {initialData && (
              <button
                className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
                onClick={confirmDelete}
              >
                削除
              </button>
            )}
            <button className="px-3 py-1 border rounded" onClick={onClose}>
              キャンセル
            </button>
            <button className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700" onClick={handleSave}>
              保存
            </button>
          </div>
        </div>
      </div>

      {/* --- 削除確認ダイアログ --- */}
      {confirmDeleteOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-4 w-64 text-center shadow-xl">
              <p className="font-bold mb-3">本当に削除しますか？</p>

              <div className="flex gap-2">
                <button
                  className="flex-1 bg-gray-300 rounded-lg py-1"
                  onClick={() => setConfirmDeleteOpen(false)}
                >
                  キャンセル
                </button>

                <button
                  className="flex-1 bg-red-500 text-white rounded-lg py-1"
                  onClick={executeDelete}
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

export default DdayDialog;
