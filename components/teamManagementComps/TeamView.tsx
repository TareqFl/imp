import { Stack, TextField } from "@mui/material";
import React from "react";
import AddTeamForm from "./AddTeamForm";

import TeamCard from "../Cards/TeamCard";
import { AutoCompleteData, TeamMember } from "@/const";
import { useAppSelector } from "@/redux/hooks";
import CustomAutoComplete from "../CustomAutoComplete";

const initialState: TeamMember = {
  email: "",
  human: "Male",
  id: "",
  isAdmin: false,
  isClient: false,
  isEditor: false,
  isTeam: false,
  user: "",
};

const TeamView = () => {
  const team = useAppSelector((state) => state.team);
  const [member, setMember] = React.useState<TeamMember>(initialState);
  const [open, setOpen] = React.useState(false);

  const handleFilter = (value: AutoCompleteData | null) => {
    setOpen(true);
    if (!value) {
      setMember(initialState);
      setOpen(false);
      return;
    }

    const { id } = value;

    const index = team.findIndex((el) => el.id === id);
    console.log(index);
    setMember((prev) => (prev = team[index]));
  };

  return (
    <Stack gap={2}>
      <CustomAutoComplete
        data={team.map((el) => ({ id: el.id, title: el.user }))}
        found={open}
        height={200}
        label="Search Team Member"
        onChange={handleFilter}
        fullWidth
      >
        <TeamCard
          member={member}
          onDelete={() => {
            setOpen(false);
            setMember(initialState);
          }}
        />
      </CustomAutoComplete>

      <AddTeamForm />
    </Stack>
  );
};

export default TeamView;
