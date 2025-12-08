// // App.tsx
import React, { useEffect, useRef, useState } from "react";
import Calendar from "./components/Calendar/Calendar";
import CalendarHeader from "./components/CalendarHeader";
import YearMonthDialog from "./components/YearMonthDialog";

import SelectSpecialListDialog from "./components/Calendar/SelectSpecialListDialog";
import SpecialDayDialog from "./components/Calendar/SpecialDayDialog";
import { SpecialDayData } from "./components/Calendar/types";

import { useDispatch, useSelector } from "react-redux";
import DdayDialog from "./components/Calendar/DdayDialog";
import DdayListDialog from "./components/Calendar/DdayListDialog";
import ThemeSettingDialog from "./components/Calendar/ThemeSettingDialog";
import { DdayData } from "./components/Calendar/types";
import { RootState } from "./components/redux/store";
import {
  setDayOfWeekBgColor,
  setDayOfWeekBordergColor,
  setFullBgColor,
  setLeftListBgColor,
  setLeftListItemBgColor,
  setLeftListItemHoverColor,
  setLeftListTextColor,
} from "./components/redux/themeSlice";

const App: React.FC = () => {
  const dispatch = useDispatch();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [themeDialogOpen, setThemeDialogOpen] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const userId = "golder1023";

  const saveToServer = async (userId: string, key: string, data: any[]) => {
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
  
  // ============================
  //      特別日管理
  // ============================
  const [specialDays, setSpecialDays] = useState<SpecialDayData[]>([]);
  const [sdDialogOpen, setSdDialogOpen] = useState(false);
  const [editingSpecial, setEditingSpecial] = useState<SpecialDayData | null>(null);

  // ============================
  //      D-DAY 管理
  // ============================
  const [ddayList, setDdayList] = useState<DdayData[]>([]);
  const [ddayDialogOpen, setDdayDialogOpen] = useState(false);
  const [ddayListDialogOpen, setDdayListDialogOpen] = useState(false);
  const [editingDday, setEditingDday] = useState<DdayData | null>(null);

  // ============================
  //      初期ロード
  // ============================
  const loadUserData = async (userId: string) => {
  try {
    const res = await fetch(`/api/loadData/${userId}`);
    if (!res.ok) throw new Error("データ 取得失敗 1");
    const data = await res.json();

    // localStorage に保存
    localStorage.setItem("specialDays", JSON.stringify(data.specialDays || []));
    localStorage.setItem("ddayList", JSON.stringify(data.ddayList || []));
    localStorage.setItem("calendarSchedules", JSON.stringify(data.calendarSchedules || {}));

    // state に反映
    setSpecialDays(data.specialDays || []);
    setDdayList(data.ddayList || []);

    // ▼ Redux へ themeData を反映（ここが重要！！！！）
    const t = data.themeData;
    if (t) {
      dispatch(setDayOfWeekBgColor(t.dayOfWeekBgColor));
      dispatch(setDayOfWeekBordergColor(t.dayOfWeekBordergColor));
      dispatch(setLeftListBgColor(t.leftListBgColor));
      dispatch(setLeftListTextColor(t.leftListTextColor));
      dispatch(setLeftListItemBgColor(t.leftListItemBgColor));
      dispatch(setLeftListItemHoverColor(t.leftListItemHoverColor));
      dispatch(setFullBgColor(t.fullBgColor));
    }
  } catch (err) {
    console.error("データ 取得失敗 2", err);
  }
};

  useEffect(() => {
    const userId = "golder1023"; // 実際はログイン情報など
    loadUserData(userId);
  }, []);

  // ============================
  //  メニュー外クリックで閉じる
  // ============================
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  // ============================
  //      月移動
  // ============================
  const goPrevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else setMonth((m) => m - 1);
  };

  const goNextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else setMonth((m) => m + 1);
  };

  // ============================
  //      メニュークリック
  // ============================

  const handleMenuClick = (label: string) => {
    if (label === "D-Dayイベント") {
      setEditingDday(null);
      setDdayDialogOpen(true);
      setMenuOpen(false);
      return;
    }

    if (label === "特別日設定") {
      setEditingSpecial(null);
      setSdDialogOpen(true);
      setMenuOpen(false);
      return;
    }

    if (label === "設定") {
      setThemeDialogOpen(true);
      setMenuOpen(false);  // メニューを閉じる
      setItem1(false);
      setItem2(false);
      setItem3(false);
      return;
    }
  };

  // ============================
  //      特別日 保存・削除
  // ============================
  const handleSaveSpecial = (data: SpecialDayData | null) => {
    if (data === null && editingSpecial) {
      const next = specialDays.filter((s) => s.id !== editingSpecial.id);
      setSpecialDays(next);
      localStorage.setItem("specialDays", JSON.stringify(next));
      saveToServer(userId, "specialDays", next);
      setEditingSpecial(null);
      setSdDialogOpen(false);
      return;
    }

    if (data) {
      const exists = specialDays.find((s) => s.id === data.id);
      const next = exists
        ? specialDays.map((s) => (s.id === data.id ? data : s))
        : [...specialDays, data];

      setSpecialDays(next);
      localStorage.setItem("specialDays", JSON.stringify(next));
      saveToServer(userId, "specialDays", next);
      setSdDialogOpen(false);
      setEditingSpecial(null);
    }
  };

  // ============================
  //      D-DAY 保存・削除
  // ============================
  const handleSaveDday = (data: DdayData | null) => {
    if (data === null && editingDday) {
      const next = ddayList.filter((d) => d.id !== editingDday.id);
      setDdayList(next);
      localStorage.setItem("ddayList", JSON.stringify(next));
      saveToServer(userId, "ddayList", next);
      setEditingDday(null);
      setDdayDialogOpen(false);
      return;
    }

    if (data) {
      const exists = ddayList.find((d) => d.id === data.id);
      const next = exists
        ? ddayList.map((d) => (d.id === data.id ? data : d))
        : [...ddayList, data];

      setDdayList(next);
      localStorage.setItem("ddayList", JSON.stringify(next));
      saveToServer(userId, "ddayList", next);
      setDdayDialogOpen(false);
      setEditingDday(null);
    }
  };

  // ★ D-DAY 保存（state + localStorage）
  const saveDday = (list: DdayData[]) => {
    setDdayList(list);
    localStorage.setItem("ddayList", JSON.stringify(list));
    saveToServer(userId, "ddayList", list);
  };

  // 一括削除
  const handleDeleteAllDday = () => {
    setDdayList([]);
    localStorage.removeItem("ddayList");
    saveToServer(userId, "ddayList", []);
  };

  // ============================
  //      特別日一覧（クリック日）
  // ============================
  const [editingSpecialList, setEditingSpecialList] = useState<SpecialDayData[]>([]);
  const [selectSpecialListDialog, setSelectSpecialListDialog] = useState(false);

  const handleSelectSpecialFromList = (item: SpecialDayData) => {
    setEditingSpecial(item);
    setSelectSpecialListDialog(false);
    setSdDialogOpen(true);
  };

  const handleDeleteSpecialFromList = (id: string) => {
    const next = specialDays.filter((s) => s.id !== id);
    setSpecialDays(next);

    const filtered = next.filter((s) => s.date === editingSpecialList[0]?.date);
    setEditingSpecialList(filtered);

    if (filtered.length === 0) setSelectSpecialListDialog(false);
  };


  // ============================
  //      設定：全体色変更・左リストBG色変更・左リストText色変更
  // ============================
  const fullBgColor = useSelector((state: RootState) => state.theme.fullBgColor);
  const leftListBgColor = useSelector((state: RootState) => state.theme.leftListBgColor);
  const leftListTextColor = useSelector((state: RootState) => state.theme.leftListTextColor);
  const leftListItemBgColor = useSelector((state: RootState) => state.theme.leftListItemBgColor);
  const leftListItemHoverColor = useSelector((state: RootState) => state.theme.leftListItemHoverColor);
  const [item1, setItem1] = useState(false);
  const [item2, setItem2] = useState(false);
  const [item3, setItem3] = useState(false);

  // ============================
  //           JSX
  // ============================
  return (
    <main className="w-full h-screen flex overflow-hidden"
      style={{ backgroundColor: fullBgColor }}
      >
      {/* サイドメニュー */}
      <div
        ref={menuRef}
        className={`h-full transition-all duration-300 ease-in-out ${menuOpen ? "w-60" : "w-0"}`}
      >
        {menuOpen && (
          <div className="h-full border-r shadow-lg rounded-r-2xl p-5 flex flex-col"
            style={{ backgroundColor: leftListBgColor }}
            >
            <h2 className="font-bold text-xl mb-5"
              style={{ color: leftListTextColor }}
              >メニュー</h2>

            <ul className="space-y-4 text-lg"
              style={{ color: leftListTextColor }}
              >
              <li
                onClick={() => handleMenuClick("D-Dayイベント")}
                className="cursor-default bg-white px-4 py-2 rounded-xl shadow transition font-semibold"
                style={{
                  backgroundColor: item1 ? leftListItemHoverColor : leftListItemBgColor,
                  transition: "0.2s",
                }}
                  onMouseEnter={() => setItem1(true)}
                  onMouseLeave={() => setItem1(false)}
              >
                D-Dayイベント
              </li>

              <li
                onClick={() => handleMenuClick("特別日設定")}
                className="cursor-default bg-white px-4 py-2 rounded-xl shadow transition font-semibold"
                style={{
                  backgroundColor: item2 ? leftListItemHoverColor : leftListItemBgColor,
                  transition: "0.2s",
                }}
                  onMouseEnter={() => setItem2(true)}
                  onMouseLeave={() => setItem2(false)}
              >
                特別日設定
              </li>

              <li
                onClick={() => handleMenuClick("設定")}
                className="cursor-default bg-white px-4 py-2 rounded-xl shadow transition font-semibold"
                style={{
                  backgroundColor: item3 ? leftListItemHoverColor : leftListItemBgColor,
                  transition: "0.2s",
                }}
                  onMouseEnter={() => setItem3(true)}
                  onMouseLeave={() => setItem3(false)}
              >
                設定
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* 右側メイン */}
      <div className="flex-1 flex flex-col p-4">
        <CalendarHeader
          year={year}
          month={month}
          onPrev={goPrevMonth}
          onNext={goNextMonth}
          onOpenDialog={() => setDialogOpen(true)}
          onToggleMenu={() => setMenuOpen((o) => !o)}
          menuOpen={menuOpen}
          ddayList={ddayList}
          onOpenDdayList={() => setDdayListDialogOpen(true)}
        />

        <div className="flex-1 overflow-hidden">
          <Calendar
            year={year}
            month={month}
            specialDays={specialDays}
            onClickSpecialDays={(list) => {
              setEditingSpecialList(list);
              setSelectSpecialListDialog(true);
            }}
          />
        </div>

        {/* 年月選択 */}
        {dialogOpen && (
          <YearMonthDialog
            currentYear={year}
            currentMonth={month}
            onClose={() => setDialogOpen(false)}
            onSelect={(y, m) => {
              setYear(y);
              setMonth(m);
              setDialogOpen(false);
            }}
          />
        )}

        {/* 特別日編集 */}
        {sdDialogOpen && (
          <SpecialDayDialog
            isOpen={sdDialogOpen}
            initialData={editingSpecial}
            onClose={() => setSdDialogOpen(false)}
            onSave={handleSaveSpecial}
          />
        )}

        {/* 特別日一覧ポップアップ */}
        {selectSpecialListDialog && (
          <SelectSpecialListDialog
            list={editingSpecialList}
            onClose={() => setSelectSpecialListDialog(false)}
            onSelect={handleSelectSpecialFromList}
            onDelete={handleDeleteSpecialFromList}
          />
        )}

        {/* D-DAY ダイアログ */}
        {ddayDialogOpen && (
          <DdayDialog
            isOpen={ddayDialogOpen}
            initialData={editingDday}
            onClose={() => setDdayDialogOpen(false)}
            onSave={handleSaveDday}
          />
        )}

        {ddayListDialogOpen && (
          <DdayListDialog
            open={ddayListDialogOpen}
            ddayList={ddayList}
            onClose={() => setDdayListDialogOpen(false)}
            onEdit={(item) => {
              setEditingDday(item);
              setDdayListDialogOpen(false);
              setDdayDialogOpen(true);
            }}
            onDelete={(id) => {
              const updated = ddayList.filter((it) => it.id !== id);
              saveDday(updated);
            }}
            onDeleteAll={handleDeleteAllDday}
          />
        )}

        {themeDialogOpen && (
          <ThemeSettingDialog
            open={themeDialogOpen}
            onClose={() => setThemeDialogOpen(false)}
          />
        )}
      </div>
    </main>
  );
};

export default App;