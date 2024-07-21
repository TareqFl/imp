"use client";
import { useAppContext } from "@/contextApi";
import { Button, Stack } from "@mui/material";
import React from "react";

const TeamButtons = () => {
  const { setTeamViewer } = useAppContext();

  return (
    <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
      <Button variant="contained" onClick={() => setTeamViewer("team")}>
        Edit Team
      </Button>
      <Button variant="contained" onClick={() => setTeamViewer("soundCard")}>
        Edit Voice Card
      </Button>
    </Stack>
  );
};

export default TeamButtons;
