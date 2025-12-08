// // src/components/ThemeSettingDialog.tsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ThemeData } from "../../components/Calendar/types";
import { RootState } from "../../components/redux/store";
import {
  setDayOfWeekBgColor,
  setDayOfWeekBordergColor,
  setFullBgColor,
  setLeftListBgColor,
  setLeftListItemBgColor,
  setLeftListItemHoverColor,
  setLeftListTextColor,
} from "../../components/redux/themeSlice";

interface Props {
  open: boolean;
  onClose: () => void;
}

const ThemeSettingDialog: React.FC<Props> = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme);

  const [dayOfWeekBgColor, setDayOfWeekBgColorLocal] = useState(theme.dayOfWeekBgColor);
  const [dayOfWeekBordergColor, setDayOfWeekBordergColorLocal] = useState(theme.dayOfWeekBordergColor);
  const [leftListBgColor, setLeftListBgColorLocal] = useState(theme.leftListBgColor);
  const [leftListTextColor, setLeftListTextColorLocal] = useState(theme.leftListTextColor);
  const [leftListItemBgColor, setLeftListItemBgColorLocal] = useState(theme.leftListItemBgColor);
  const [leftListItemHoverColor, setLeftListItemHoverColorLocal] = useState(theme.leftListItemHoverColor);
  const [fullBgColor, setFullBgColorLocal] = useState(theme.fullBgColor);

  const userId = "golder1023";

  if (!open) return null;

  const handleSave = async () => {
    // Redux に保存
    dispatch(setDayOfWeekBgColor(dayOfWeekBgColor));
    dispatch(setDayOfWeekBordergColor(dayOfWeekBordergColor));
    dispatch(setLeftListBgColor(leftListBgColor));
    dispatch(setLeftListTextColor(leftListTextColor));
    dispatch(setLeftListItemBgColor(leftListItemBgColor));
    dispatch(setLeftListItemHoverColor(leftListItemHoverColor));
    dispatch(setFullBgColor(fullBgColor));

    // 保存するデータ
    const themeData:ThemeData = {
      dayOfWeekBgColor: dayOfWeekBgColor,
      dayOfWeekBordergColor: dayOfWeekBordergColor,
      leftListBgColor: leftListBgColor,
      leftListTextColor: leftListTextColor,
      leftListItemBgColor: leftListItemBgColor,
      leftListItemHoverColor: leftListItemHoverColor,
      fullBgColor: fullBgColor,
    };

    const data = JSON.stringify(themeData);

    // Web上で色データを保存
    localStorage.setItem("themeData", data);

    try {
      // API に送信
      const res = await fetch("/api/saveTheme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: `${userId}_themeData`,
          data: themeData,
        }),
      });

      const json = await res.json();

      // 🎉 API が success を返してきた場合のみ onClose()
      if (!json.success) {
        console.error("保存に失敗しました（サーバーエラー）");
      }

    } catch (error) {
      console.error("保存エラー:", error);
      alert("保存中にエラーが発生しました");
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-80 space-y-4 shadow-xl">
        <h2 className="text-xl font-bold mb-2">設定（色変更）</h2>

        {/* 以下、入力フォームはそのまま */}
        <div>
          <label className="block mb-1">曜日セルの背景色</label>
          <input
            type="color"
            value={dayOfWeekBgColor}
            onChange={(e) => setDayOfWeekBgColorLocal(e.target.value)}
            className="w-full h-10"
          />
        </div>

        <div>
          <label className="block mb-1">曜日セルのBorder色</label>
          <input
            type="color"
            value={dayOfWeekBordergColor}
            onChange={(e) => setDayOfWeekBordergColorLocal(e.target.value)}
            className="w-full h-10"
          />
        </div>

        <div>
          <label className="block mb-1">左リストの背景色</label>
          <input
            type="color"
            value={leftListBgColor}
            onChange={(e) => setLeftListBgColorLocal(e.target.value)}
            className="w-full h-10"
          />
        </div>

        <div>
          <label className="block mb-1">左リストの文字色</label>
          <input
            type="color"
            value={leftListTextColor}
            onChange={(e) => setLeftListTextColorLocal(e.target.value)}
            className="w-full h-10"
          />
        </div>

        <div>
          <label className="block mb-1">左リストの項目の色</label>
          <input
            type="color"
            value={leftListItemBgColor}
            onChange={(e) => setLeftListItemBgColorLocal(e.target.value)}
            className="w-full h-10"
          />
        </div>

        <div>
          <label className="block mb-1">左リストの項目Hoverの色</label>
          <input
            type="color"
            value={leftListItemHoverColor}
            onChange={(e) => setLeftListItemHoverColorLocal(e.target.value)}
            className="w-full h-10"
          />
        </div>

        <div>
          <label className="block mb-1">全体背景色</label>
          <input
            type="color"
            value={fullBgColor}
            onChange={(e) => setFullBgColorLocal(e.target.value)}
            className="w-full h-10"
          />
        </div>

        <div className="flex justify-end space-x-3 pt-3">
          <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>
            キャンセル
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={handleSave}>
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThemeSettingDialog;
