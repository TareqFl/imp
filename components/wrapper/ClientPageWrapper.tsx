"use client";
import React from "react";

import dynamic from "next/dynamic";
import PageLoader from "../PageLoader";

const ClientAppBar = dynamic(
  async () => await import("../navBar/ClientAppBar"),
  {
    ssr: false,
    loading(_loadingProps) {
      return <PageLoader />;
    },
  }
);
const ClientPageWrapper = ({ children }: { children: React.ReactNode }) => {
  return <ClientAppBar>{children}</ClientAppBar>;
};

export default ClientPageWrapper;
