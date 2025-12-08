// src/store/themeSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ThemeState {
  dayOfWeekBgColor: string;
  dayOfWeekBordergColor: string;
  leftListBgColor: string;
  leftListTextColor: string;
  leftListItemBgColor: string,
  leftListItemHoverColor: string,
  fullBgColor: string;
  
}

const savedTheme = localStorage.getItem("themeData");

const initialState: ThemeState = savedTheme
  ? JSON.parse(savedTheme)
  : {
      dayOfWeekBgColor: "#b9babd",
      dayOfWeekBordergColor: "#e5e7eb",
      leftListBgColor: "#ecf56b",
      leftListTextColor: "#000000ff",
      leftListItemBgColor: "#ffffff",
      leftListItemHoverColor: "#FEF9C3",
      fullBgColor: "#fffaf0",
    };

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setDayOfWeekBgColor: (state, action: PayloadAction<string>) => {
      state.dayOfWeekBgColor = action.payload;
    },
    setDayOfWeekBordergColor: (state, action: PayloadAction<string>) => {
      state.dayOfWeekBordergColor = action.payload;
    },
    setLeftListBgColor: (state, action: PayloadAction<string>) => {
      state.leftListBgColor = action.payload;
    },
    setLeftListTextColor: (state, action: PayloadAction<string>) => {
      state.leftListTextColor = action.payload;
    },
    setLeftListItemBgColor: (state, action: PayloadAction<string>) => {
      state.leftListItemBgColor = action.payload;
    },
    setLeftListItemHoverColor: (state, action: PayloadAction<string>) => {
      state.leftListItemHoverColor = action.payload;
    },
    setFullBgColor: (state, action: PayloadAction<string>) => {
      state.fullBgColor = action.payload;
    }
  },
});

export const {
  setDayOfWeekBgColor,
  setDayOfWeekBordergColor,
  setLeftListBgColor,
  setLeftListTextColor,
  setLeftListItemBgColor,
  setLeftListItemHoverColor,
  setFullBgColor,
} = themeSlice.actions;

export default themeSlice.reducer;
