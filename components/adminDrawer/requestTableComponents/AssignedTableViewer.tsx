import TeamCard from "@/components/teamManagementComps/TeamCard";
import { TeamMember } from "@/const";
import { useAppSelector } from "@/redux/hooks";
import { Stack, TextField } from "@mui/material";
import React from "react";

const AssignedTableViewer = ({
  assignedTo,
  requestId,
}: {
  assignedTo: string;
  requestId: string;
}) => {
  const team = useAppSelector((state) => state.team);
  const [filterMember, setFilterMember] =
    React.useState<Array<TeamMember>>(team);
  const [open, setOpen] = React.useState(false);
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
  return (
    <Stack gap={2}>
      <TextField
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
          <TeamCard key={index} member={member} />
        ))}
      </Stack>
    </Stack>
  );
};

export default AssignedTableViewer;
