// // App.tsx
import React, { useEffect, useRef, useState } from "react";
import Calendar from "./components/Calendar/Calendar";
import YearMonthDialog from "./components/YearMonthDialog";
import CalendarHeader from "./components/CalendarHeader";

import SpecialDayDialog from "./components/Calendar/SpecialDayDialog";
import SelectSpecialListDialog from "./components/Calendar/SelectSpecialListDialog";
import { SpecialDayData } from "./components/Calendar/types";

import DdayDialog from "./components/Calendar/DdayDialog";
import { DdayData } from "./components/Calendar/types";
import DdayListDialog from "./components/Calendar/DdayListDialog";

const App: React.FC = () => {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [dialogOpen, setDialogOpen] = useState(false);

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
    if (!res.ok) throw new Error("データ取得失敗");

    const data = await res.json();

    // localStorage に保存
    localStorage.setItem("specialDays", JSON.stringify(data.specialDays || []));
    localStorage.setItem("ddayList", JSON.stringify(data.ddayList || []));
    localStorage.setItem("calendarSchedules", JSON.stringify(data.calendarSchedules || {}));

    // state に反映
    setSpecialDays(data.specialDays || []);
    setDdayList(data.ddayList || []);
  } catch (err) {
    console.error("データ取得失敗:", err);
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

    alert(`${label} を選択しました！`);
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
  //           JSX
  // ============================
  return (
    <main className="w-full h-screen flex overflow-hidden">
      {/* サイドメニュー */}
      <div
        ref={menuRef}
        className={`h-full transition-all duration-300 ease-in-out ${menuOpen ? "w-60" : "w-0"}`}
      >
        {menuOpen && (
          <div className="h-full bg-yellow-50 border-r border-yellow-200 shadow-lg rounded-r-2xl p-5 flex flex-col">
            <h2 className="font-bold text-yellow-700 text-xl mb-5">メニュー</h2>

            <ul className="space-y-4 text-lg text-yellow-700">
              <li
                onClick={() => handleMenuClick("D-Dayイベント")}
                className="cursor-default bg-white px-4 py-2 rounded-xl shadow hover:bg-yellow-100 transition"
              >
                D-Dayイベント
              </li>

              <li
                onClick={() => handleMenuClick("特別日設定")}
                className="cursor-default bg-white px-4 py-2 rounded-xl shadow hover:bg-yellow-100 transition"
              >
                特別日設定
              </li>

              <li
                onClick={() => handleMenuClick("設定")}
                className="cursor-default bg-white px-4 py-2 rounded-xl shadow hover:bg-yellow-100 transition"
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
      </div>
    </main>
  );
};

export default App;