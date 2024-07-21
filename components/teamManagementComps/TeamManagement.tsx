'use client'
import React from "react";
import TeamButtons from "./TeamButtons";
import { useAppContext } from "@/contextApi";

const TeamManagement = () => {
    const {state:{teamViewer}} = useAppContext()
  return (
    <div>
      <TeamButtons />
      {teamViewer}
    </div>
  );
};

export default TeamManagement;
