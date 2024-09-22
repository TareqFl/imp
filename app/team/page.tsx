import dynamic from "next/dynamic";
import React from "react";
const TeamPage = dynamic(() => import("@/components/teamPageComps/TeamPage"), {
  ssr: false,
});
const page = () => <TeamPage />;

export default page;
