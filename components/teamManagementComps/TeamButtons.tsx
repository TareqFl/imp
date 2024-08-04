"use client";
import { useAppContext } from "@/contextApi";
import { Button, Stack } from "@mui/material";
import React from "react";

const TeamButtons = () => {
  const {
    setTeamViewer,
    state: { teamViewer },
  } = useAppContext();

  return (
    <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
      <Button
        variant={teamViewer === "team" ? "contained" : "outlined"}
        onClick={() => setTeamViewer("team")}
        sx={{ transition: teamViewer === "team" ? "1s" : "0s" }}
      >
        Team View
      </Button>
      <Button
        variant={teamViewer === "soundCard" ? "contained" : "outlined"}
        onClick={() => setTeamViewer("soundCard")}
        sx={{ transition: teamViewer === "soundCard" ? "1s" : "0s" }}
      >
        Sound Card View
      </Button>
    </Stack>
  );
};

export default TeamButtons;
