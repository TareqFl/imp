import { TeamMember } from "@/const";
import { Button, Paper, Stack, Typography } from "@mui/material";
import React from "react";

const AssignedToCard = ({
  assignedTo,
  requestId,
  member,
  onClick,
}: {
  member: TeamMember;
  assignedTo: string;
  requestId: string;
  onClick: (v: string) => void;
}) => {
  const { user, human } = member;

  return (
    <Paper
      variant="outlined"
      sx={{
        display: "flex",
        flexDirection: "column",
        width: 300,
        padding: 1,
        gap: 2,
      }}
    >
      <Stack
        flexDirection="row"
        alignItems={"center"}
        justifyContent={"center"}
        flexWrap="wrap"
        gap={4}
      >
        <Typography>{user}</Typography>
        <Paper
          variant="outlined"
          sx={{
            width: 48,
            height: 48,
            borderRadius: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
          }}
        >
          {human}
        </Paper>
      </Stack>

      <Button
        variant="contained"
        fullWidth
        disabled={assignedTo === user}
        onClick={() => onClick(user)}
      >
        {assignedTo === user ? "Already Picked" : "Pick"}
      </Button>
    </Paper>
  );
};

export default AssignedToCard;
