"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setTeamViewer } from "@/redux/reducers";
import { Button, Stack } from "@mui/material";
import React from "react";

const TeamButtons = () => {
  const dispatch = useAppDispatch();
  const teamViewer = useAppSelector((state) => state.teamViewer);

  return (
    <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
      <Button
        variant={teamViewer === "team" ? "contained" : "outlined"}
        onClick={() => dispatch(setTeamViewer("team"))}
        sx={{ transition: teamViewer === "team" ? "1s" : "0s" }}
      >
        Team View
      </Button>
      <Button
        variant={teamViewer === "soundCard" ? "contained" : "outlined"}
        onClick={() => dispatch(setTeamViewer("soundCard"))}
        sx={{ transition: teamViewer === "soundCard" ? "1s" : "0s" }}
      >
        Sound Card View
      </Button>

      {teamViewer === "soundCard" && (
        <>
          <Button variant="text">Category & Language</Button>
        </>
      )}
    </Stack>
  );
};

export default TeamButtons;
