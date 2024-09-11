import AssignedToCard from "@/components/Cards/AssignedToCard";
import TeamCard from "@/components/teamManagementComps/TeamCard";
import { TeamMember } from "@/const";
import { db } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setOpenRowHandler } from "@/redux/reducers";
import { Stack, TextField, Typography } from "@mui/material";
import { doc, updateDoc } from "firebase/firestore";
import React from "react";
import { toast } from "react-toastify";

const AssignedTableViewer = ({
  assignedTo,
  requestId,
}: {
  assignedTo: string;
  requestId: string;
}) => {
  const dispatch = useAppDispatch();

  const team = useAppSelector((state) => state.team);

  const [open, setOpen] = React.useState(false);

  const [filterMember, setFilterMember] =
    React.useState<Array<TeamMember>>(team);

  const handleFilter = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const {
      target: { value },
    } = event;
    if (value.length === 0) {
      setFilterMember([]);
      return setOpen(false);
    }
    const newFilter: Array<TeamMember> = [];
    team.forEach((t) => {
      t.user.toLocaleLowerCase().includes(value.toLocaleLowerCase()) &&
        newFilter.push(t);
    });
    setFilterMember(newFilter);

    setOpen(true);
  };

  const handleAssignTo = async (v: string) => {
    try {
      const docRef = doc(db, "requests", requestId);
      await updateDoc(docRef, { assignedTo: v });

      toast(`Succusffuly Changed ${v}`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
      dispatch(setOpenRowHandler(false));
    } catch (error) {
      toast(`Error changing to ${v}`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
    }
  };

  return (
    <Stack gap={2}>
      <Typography>Originally Assigned To: {assignedTo}</Typography>

      <TextField
        autoComplete="off"
        autoCorrect="off"
        focused
        label="Search Team Member"
        placeholder="Search By Team Name"
        onChange={handleFilter}
      />

      <Stack
        flexDirection={"row"}
        flexWrap={"wrap"}
        alignItems={"center"}
        justifyContent={"start"}
        gap={4}
        sx={{ height: open ? 200 : 0, overflowY: "auto", transition: "0.35s" }}
      >
        {filterMember.map((member, index) => (
          <AssignedToCard
            key={index}
            member={member}
            assignedTo={assignedTo}
            requestId={requestId}
            onClick={handleAssignTo}
          />
        ))}
      </Stack>
    </Stack>
  );
};

export default AssignedTableViewer;
