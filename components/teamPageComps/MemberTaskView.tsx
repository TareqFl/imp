import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setUpdateText_Note } from "@/redux/reducers";
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import { FaUndo } from "react-icons/fa";
import CustomTooltip from "../CustomTooltip";
import { doc, updateDoc } from "firebase/firestore";
// import { db } from "@/firebase";
import { toast } from "react-toastify";

const MemberTaskView = () => {
  const dispatch = useAppDispatch();

  const { taskView } = useAppSelector((state) => state.memberTasks);
  const team = useAppSelector((state) => state.team);
  const user = useAppSelector((state) => state.user);

  const [isEditor, setIsEditor] = React.useState(true);
  const [loading, setIsLoading] = React.useState(false);
  const { theme, updatedNote, updatedText, text, note, progress, id } =
    taskView;

  React.useEffect(() => {
    if (user) {
      const fact = team.some((el) => el.user === user.user && el.isEditor);
      setIsEditor(fact);
    }
  }, [user, team]);

  if (
    (!isEditor && progress === "Pending") ||
    (!isEditor && progress === "Denied") ||
    id.length === 0
  ) {
    return <React.Fragment></React.Fragment>;
  }

  const handleSubmit = async () => {
    // setIsLoading(true);
    // try {
    //   const docRef = doc(db, "requests", id);
    //   await updateDoc(docRef, { text: updatedText, note: updatedNote });
    //   toast("Task updated sucussfully", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    // } catch (error) {
    //   toast("Failed to updat task!.", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // } finally {
    //   setIsLoading(false);
    // }
  };
  return (
    <Stack gap={4}>
      <Paper
        variant="outlined"
        sx={{
          flex: 1,
          padding: 2,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Task ID</Typography>
          <Typography>{id}</Typography>
        </Stack>
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Event type</Typography>
          <Typography>{theme}</Typography>
        </Stack>
      </Paper>
      <Stack direction={"row"} alignItems={"center"} gap={4}>
        <Box sx={{ flex: 1 }}>
          <CustomTooltip title="Reset Client's Text To The Original">
            <Button
              endIcon={<FaUndo />}
              onClick={() =>
                dispatch(setUpdateText_Note({ updatedNote, updatedText: text }))
              }
            >
              reset text
            </Button>
          </CustomTooltip>
        </Box>
        <Box sx={{ flex: 1 }}>
          <CustomTooltip title="Reset Clients Note To The Original">
            <Button
              endIcon={<FaUndo />}
              onClick={() =>
                dispatch(setUpdateText_Note({ updatedText, updatedNote: note }))
              }
            >
              reset note
            </Button>
          </CustomTooltip>
        </Box>
      </Stack>

      <Stack direction={"row"} alignItems={"center"} gap={2}>
        <TextField
          value={loading || updatedText}
          label="CLIENT TEXT"
          multiline
          maxRows={25}
          minRows={25}
          sx={{ flex: 1 }}
          disabled={!isEditor}
          onChange={(e) => {
            const {
              currentTarget: { value },
            } = e;
            dispatch(setUpdateText_Note({ updatedNote, updatedText: value }));
          }}
        />
        <TextField
          value={loading || updatedNote}
          label="CLIENT NOTE"
          multiline
          maxRows={25}
          minRows={25}
          sx={{ flex: 1 }}
          disabled={!isEditor}
          onChange={(e) => {
            const {
              currentTarget: { value },
            } = e;

            dispatch(setUpdateText_Note({ updatedText, updatedNote: value }));
          }}
        />
      </Stack>
      <Button
        disabled={loading || (text === updatedText && note === updatedNote)}
        variant="contained"
        sx={{ justifySelf: "center", alignSelf: "center", width: "50%" }}
        onClick={handleSubmit}
      >
        {loading ? <CircularProgress color="inherit" /> : "Submit"}
      </Button>
    </Stack>
  );
};

export default MemberTaskView;
