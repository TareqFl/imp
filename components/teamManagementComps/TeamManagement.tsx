"use client";
import React from "react";
import TeamButtons from "./TeamButtons";

import SoundCardView from "./SoundCardView";
import TeamView from "./TeamView";
import { Button, Stack } from "@mui/material";
import { useAppSelector } from "@/redux/hooks";

const TeamManagement = () => {
  const teamViewer = useAppSelector((state) => state.teamViewer);

  if (teamViewer === "soundCard") {
    return (
      <Stack gap={2}>
        <Stack direction={"row"}>
          <TeamButtons />
        </Stack>
        <SoundCardView />
      </Stack>
    );
  } else {
    return (
      <Stack gap={2}>
        <TeamButtons />
        <TeamView />
      </Stack>
    );
  }
};

export default TeamManagement;
