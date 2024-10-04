import { Stack } from "@mui/material";
import React from "react";
import LeftSideChat from "./LeftSideChat";
import RightSideChat from "./RightSideChat";

const AdminChat = () => {
  return (
    <Stack direction="row" alignItems="center" gap={0.5} height={"100%"}>
      <LeftSideChat />
      <RightSideChat />
    </Stack>
  );
};

export default AdminChat;
