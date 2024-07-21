"use client";
import React from "react";
import TeamButtons from "./TeamButtons";
import { useAppContext } from "@/contextApi";
import SoundCardView from "./SoundCardView";
import TeamView from "./TeamView";
import { Stack } from "@mui/material";

const TeamManagement = () => {
  const {
    state: { teamViewer },
  } = useAppContext();

  if (teamViewer === "soundCard") {
    return (
      <Stack gap={2}>
        <TeamButtons />
        <SoundCardView />
      </Stack>
    );
  } else {
    return (
      <Stack gap={2}>
        <TeamButtons />
       <TeamView/>
      </Stack>
    );
  }
};

export default TeamManagement;
