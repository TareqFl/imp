import { useAppSelector } from "@/redux/hooks";
import { Paper, Stack } from "@mui/material";
import React from "react";
import MemberTaskRow from "./MemberTaskRow";

const MemberTaskTable = () => {
  const memberTasks = useAppSelector((state) => state.memberTasks);
  return (
    <Stack gap={2}  sx={{ overflowX: "scroll" }}>
      {memberTasks.map((el, index) => {
        return <MemberTaskRow key={index} {...el} />;
      })}
    </Stack>
  );
};

export default MemberTaskTable;
