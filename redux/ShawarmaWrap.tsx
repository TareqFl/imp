"use client"
import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import dynamic from "next/dynamic";
// import ThemeModeProvider from "@/components/CustomThemeProvider";
const ThemeModeProvider = dynamic(
  () => import("@/components/CustomThemeProvider"),
  { ssr: false }
);
const ShawarmaWrap = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </Provider>
  );
};

export default ShawarmaWrap;
