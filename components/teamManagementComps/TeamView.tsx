import { Stack, TextField } from "@mui/material";
import React from "react";
import AddTeamForm from "./AddTeamForm";

import TeamCard from "./TeamCard";
import { TeamMember } from "@/const";
import { useAppSelector } from "@/redux/hooks";

const TeamView = () => {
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
    if (newFilter.length > 0) {
      setOpen(true);
    }
  };

  return (
    <Stack gap={2}>
      <TextField
        autoComplete="off"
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

      <AddTeamForm />
    </Stack>
  );
};

export default TeamView;
