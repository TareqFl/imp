"use client";
import { RecieveRequestedText } from "@/const";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setMemberTasks, viewMemberTask } from "@/redux/reducers";
import { Stack } from "@mui/material";
import React from "react";
import MemberTaskTable from "../tables/MemberTaskTable";
import MemberTaskView from "./MemberTaskView";
import _ from "lodash";
const TeamPage = () => {
  const dispatch = useAppDispatch();
  const clientRequests = useAppSelector(
    (state) => state.clientsRequests.clientsRequests as Array<RecieveRequestedText>
  );
  const member = useAppSelector((state) => state.user);
  const {
    taskView: { id },
  } = useAppSelector((state) => state.memberTasks);
  React.useEffect(() => {
    if (member) {
      let myTasks: Array<RecieveRequestedText> = [];

      for (const request of clientRequests) {
        if (request.assignedTo.some((el) => el === member.user)) {
          myTasks.push(request);
        }
        if (request.editor === member.user) {
          myTasks.push(request);
        }

        if (request.id === id) {
          dispatch(viewMemberTask(request));
        }
      }

      dispatch(setMemberTasks(_.uniq(myTasks)));
    }
  }, [clientRequests, member]);

  return (
    <Stack gap={2} padding={4}>
      <MemberTaskTable />
      <MemberTaskView />
    </Stack>
  );
};

export default TeamPage;
