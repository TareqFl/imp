import { useAppSelector } from "@/redux/hooks";
import { Paper, Stack, TextField, Typography } from "@mui/material";
import React from "react";

const MemberTaskView = () => {
  const { taskView, team, user } = useAppSelector((state) => {
    return {
      taskView: state.memberTasks.taskView,
      team: state.team,
      user: state.user,
    };
  });

  const { theme,id } = taskView;

  const [updatedForm, setUpdatedForm] = React.useState({
    text: taskView.text,
    note: taskView.note,
  });

  const { note, text } = updatedForm;

  if (!user || id.length === 0) return <React.Fragment></React.Fragment>;

  const isEditor = team.some((el) => el.user === user.user);

  return (
    <Stack direction={"row"} alignItems={"center"} gap={2}>
      <TextField
        value={text}
        label="CLient Text"
        multiline
        maxRows={20}
        minRows={5}
        sx={{ flex: 1 }}
        // disabled={isEditor}
        onChange={(e) => {
          const {
            currentTarget: { value },
          } = e;
          setUpdatedForm((prev) => ({ ...prev, text: value }));
        }}
      />

      <Paper
        variant="outlined"
        sx={{
          flex: 1,
          padding:2,
          display: "flex",
          flexDirection: "column",
          gap:2
        }}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Event type</Typography>
          <Typography>{theme}</Typography>
        </Stack>
        <TextField
          value={note}
          label="CLient Note"
          multiline
          maxRows={20}
          minRows={5}
          fullWidth
          // disabled={isEditor}
          onChange={(e) => {
            const {
              currentTarget: { value },
            } = e;
            setUpdatedForm((prev) => ({ ...prev, note: value }));
          }}
        />
      </Paper>
    </Stack>
  );
};

export default MemberTaskView;
