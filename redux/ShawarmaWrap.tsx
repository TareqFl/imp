"use client"
import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import ThemeModeProvider from "@/components/CustomThemeProvider";
const ShawarmaWrap = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </Provider>
  );
};

export default ShawarmaWrap;
