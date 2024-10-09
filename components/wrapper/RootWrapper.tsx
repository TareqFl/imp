"use client";
import dynamic from "next/dynamic";
import React from "react";

const RootProvider = dynamic(() => import("./RootProvider"), { ssr: false });

const RootWrapper = ({ children }: { children: React.ReactNode }) => {
  return <RootProvider>{children}</RootProvider>;
};

export default RootWrapper;
