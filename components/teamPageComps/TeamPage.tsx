"use client";
import { RecieveRequestedText } from "@/const";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setMemberTasks, viewMemberTask } from "@/redux/reducers";
import { Stack } from "@mui/material";
import React from "react";
import MemberTaskTable from "./MemberTaskTable";
import MemberTaskView from "./MemberTaskView";

const TeamPage = () => {
  const dispatch = useAppDispatch();
  const clientRequests = useAppSelector(
    (state) => state.clientsRequests as Array<RecieveRequestedText>
  );
  const member = useAppSelector((state) => state.user);
  const {
    taskView: { id },
  } = useAppSelector((state) => state.memberTasks);
  React.useEffect(() => {
    if (member) {
      let myTasks: Array<RecieveRequestedText> = [];

      for (const request of clientRequests) {
        // if (
        //   request.assignedTo === member.user
        // ) {
        //   myTasks.push(request);
        // }
        if (request.assignedTo.find((el) => el === member.user)) {
          myTasks.push(request);
        }

        if (request.id === id) {
          dispatch(viewMemberTask(request));
        }
      }

      dispatch(setMemberTasks(myTasks));
    }
  }, [clientRequests]);

  return (
    <Stack gap={2}>
      <MemberTaskTable />
      <MemberTaskView />
    </Stack>
  );
};

export default TeamPage;
