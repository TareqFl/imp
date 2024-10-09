"use client";
import dynamic from "next/dynamic";
import React from "react";
import PageLoader from "../PageLoader";

const ControlPanelDrawer = dynamic(() => import("./ControlPanelDrawer"), {
  ssr: false,
  loading: () => <PageLoader />,
});

const ControlPanelWrapper = ({ children }: { children: React.ReactNode }) => {
  return <ControlPanelDrawer>{children}</ControlPanelDrawer>;
};

export default ControlPanelWrapper;
