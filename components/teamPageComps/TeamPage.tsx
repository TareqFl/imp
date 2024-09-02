"use client";
import { RecieveRequestedText } from "@/const";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setMemberTasks } from "@/redux/reducers";
import { Box, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import MemberTaskTable from "./MemberTaskTable";

const TeamPage = () => {
  const dispatch = useAppDispatch();
  const clientRequests = useAppSelector(
    (state) => state.clientsRequests as Array<RecieveRequestedText>
  );
  const member = useAppSelector((state) => state.user);
  const memberTasks = useAppSelector((state) => state.memberTasks);
  React.useEffect(() => {
    if (member) {
      let myTasks: Array<RecieveRequestedText> = [];

      for (const request of clientRequests) {
        if (request.assignedTo === member.user) {
          myTasks.push(request);
        }
      }

      dispatch(setMemberTasks(myTasks));
    }
  }, [clientRequests]);

  return (
    <Box>
      <Paper sx={{ height: 400, width: 800 }}>
        <MemberTaskTable />
      </Paper>
    </Box>
  );
};

export default TeamPage;
