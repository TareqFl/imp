// store.ts
import { configureStore } from "@reduxjs/toolkit";
import { dummyCards, themeMode } from "./reducers";

export const store = configureStore({
  reducer: {
    themeMode,
    dummyCards,
  },
  devTools: process.env.NODE_ENV !== "production",
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
