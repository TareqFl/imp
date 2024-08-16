import dynamic from "next/dynamic";
import React from "react";

const Authenticate = dynamic(() => import("@/pages/Authenticate"), {
  ssr: false,
});

const AuthPage = () => <Authenticate />;

export default AuthPage;
