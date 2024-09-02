import { RecieveRequestedText } from "@/const";
import { useAppSelector } from "@/redux/hooks";
import { Paper, Stack, Typography } from "@mui/material";
import React from "react";

const MemberTaskView = () => {
  const { taskIndex, memberTasks } = useAppSelector(
    (state) => state.memberTasks
  );

  const { text, note, category, theme } = memberTasks[taskIndex];

  return (
    <Stack gap={4}>
      <Stack direction={"row"} alignItems={"center"} gap={2}>
        <Paper variant="outlined" sx={{ flex: 0.5 }}>
          <Typography variant="button">Client Text</Typography>
          <Typography>{text}</Typography>
        </Paper>

        <Paper
          variant="outlined"
          sx={{
            flex: 0.5,

            display: "flex",
            flexDirection: "column",
          }}
        >
          <Stack
            direction={"row"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Typography variant="h6">Category</Typography>
            <Typography>{category}</Typography>
          </Stack>
          <Stack
            direction={"row"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Typography variant="h6">Event type</Typography>
            <Typography>{theme}</Typography>
          </Stack>
          <Stack>
            <Typography variant="h4">Client Note</Typography>
            <Typography>{note}</Typography>
          </Stack>
        </Paper>
      </Stack>
    </Stack>
  );
};

export default MemberTaskView;
