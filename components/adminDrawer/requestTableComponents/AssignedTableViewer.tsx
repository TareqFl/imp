import CustomAutoComplete from "@/components/CustomAutoComplete";
import CustomTooltip from "@/components/CustomTooltip";
import { db } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setOpenRowHandler } from "@/redux/reducers";
import {
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { doc, updateDoc } from "firebase/firestore";
import React, { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { VscDebugRestart } from "react-icons/vsc";
import { toast } from "react-toastify";
import _ from "lodash";

const AssignedTableViewer = ({
  assignedTo,
  requestId,
}: {
  assignedTo: Array<string>;
  requestId: string;
}) => {
  const dispatch = useAppDispatch();
  const team = useAppSelector((state) => state.team);
  const [members, setMembers] = useState(assignedTo);
  const [editingMemberIndex, setEditingMemberIndex] = useState<number | null>(
    null
  );

  const handleAssignTo = async () => {
    if (members.some((member) => !member.trim())) {
      toast(`Member name cannot be empty`, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
      return;
    }

    const noDuplicate = _.uniq(members);

    // Prevent further execution if duplicates are found
    if (noDuplicate.length !== members.length) {
      toast(`Duplicate member detected. Please remove duplicates.`, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
      return;
    }

    try {
      const docRef = doc(db, "requests", requestId);
      await updateDoc(docRef, { assignedTo: noDuplicate });

      toast(`Successfully updated assigned members`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
      dispatch(setOpenRowHandler(false));
    } catch (error) {
      toast(`Error updating assigned members`, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  };

  const handleRemoveMember = async (memberIndex: number) => {
    if (members.length <= 1) {
      toast(
        "At least 1 member must remain. Change the current member instead.",
        {
          position: "bottom-left",
          type: "error",
          theme: "colored",
        }
      );
      return;
    }

    const updatedMembers = members.filter((m, index) => index !== memberIndex);
    setMembers(updatedMembers);
  };

  // Revert if newValue is null
  const handleChangeMember = (idx: number, newValue: string | null) => {
    const updatedMembers = [...members];

    updatedMembers[idx] = newValue ?? members[idx];
    setMembers(updatedMembers);
  };

  return (
    <Stack gap={2}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography>
          Originally Assigned To: {members.length} Members
        </Typography>
        <CustomTooltip title="Add a member" followCursor>
          <IconButton
            size="small"
            onClick={() => setMembers((prev) => [...prev, ""])}
          >
            <IoMdAdd />
          </IconButton>
        </CustomTooltip>
        <CustomTooltip
          title="Restart to original assigned members"
          followCursor
        >
          <IconButton size="small" onClick={() => setMembers(assignedTo)}>
            <VscDebugRestart />
          </IconButton>
        </CustomTooltip>
      </Stack>

      <Stack gap={1}>
        {members.map((member, idx) => (
          <Stack key={idx} gap={1} maxHeight={200} overflow="auto">
            <Paper
              variant="outlined"
              sx={{
                padding: 1,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography>{member}</Typography>
              <Stack direction="row" alignItems="center">
                <Button
                  onClick={() =>
                    setEditingMemberIndex(
                      idx === editingMemberIndex ? null : idx
                    )
                  }
                >
                  Edit
                </Button>
                <Button color="error" onClick={() => handleRemoveMember(idx)}>
                  Remove
                </Button>
              </Stack>
            </Paper>

            {/* Edit member input */}
            {editingMemberIndex === idx && (
              <Box height={100} sx={{ transition: "1s" }} overflow="hidden">
                <CustomAutoComplete
                  data={team.map((el) => ({ id: el.id, title: el.user }))}
                  label="Member Name"
                  fullWidth
                  onChange={(value) =>
                    handleChangeMember(idx, value?.title ?? null)
                  }
                  height={100}
                />
                {/* <Button
                  fullWidth
                  onClick={() => handleAssignTo()}
                  disabled={
                    assignedTo[idx] !== undefined &&
                    assignedTo[idx] === members[idx]
                  }
                >
                  Submit
                </Button> */}
                <Divider
                  variant="fullWidth"
                  orientation="horizontal"
                  flexItem
                />
              </Box>
            )}
          </Stack>
        ))}
      </Stack>
      <Button
        variant="contained"
        disabled={String(assignedTo) === String(members)}
        onClick={() => handleAssignTo()}
      >
        Submit
      </Button>
    </Stack>
  );
};

export default AssignedTableViewer;
