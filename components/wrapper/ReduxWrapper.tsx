"use client";
import dynamic from "next/dynamic";
import React from "react";

const ReduxProvider = dynamic(
  () => import("@/components/wrapper/ReduxProvider"),
  { ssr: false }
);

const ReduxWrapper = ({ children }: { children: React.ReactNode }) => {
  return <ReduxProvider>{children}</ReduxProvider>;
};

export default ReduxWrapper;
