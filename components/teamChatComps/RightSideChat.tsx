"use client";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openAdminChat } from "@/redux/reducers";
import { Button, Stack } from "@mui/material";
import React from "react";

const RightSideChat = () => {
  const dispatch = useAppDispatch();
  const { open } = useAppSelector((state) => state.AdminChat);
  const chats = [1, 2, 3, 4, 5];

  return (
    <Stack flex={1} height={"100%"} gap={2}>
      {chats.map((el, idx) => {
        return (
          <Button
            key={idx}
            onClick={() => {
              if (open) {
                return dispatch(openAdminChat(false));
              }
              dispatch(openAdminChat(true));
            }}
          >
            Chat {el}
          </Button>
        );
      })}
    </Stack>
  );
};

export default RightSideChat;
