// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

// ---------- 追加：theme を localStorage に自動保存 ----------
store.subscribe(() => {
  const state = store.getState();
  const data = JSON.stringify(state.theme);
  localStorage.setItem("themeData", data);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
