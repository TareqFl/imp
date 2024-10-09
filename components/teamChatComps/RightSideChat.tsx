"use client";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openAdminChat, setChatId, setCurrentChat } from "@/redux/reducers";
import { Button, Stack } from "@mui/material";
import React from "react";

const RightSideChat = () => {
  const dispatch = useAppDispatch();
  const { open, allChats } = useAppSelector((state) => state.chats);

  return (
    <Stack flex={1} height={"100%"} gap={2}>
      {allChats.map((el, idx) => {
        return (
          <Button
            key={idx}
            onClick={() => {
              if (open) {
                return dispatch(openAdminChat(false));
              }
              dispatch(openAdminChat(true));
              dispatch(setChatId(el.chatId));
              dispatch(setCurrentChat(el.chats));
            }}
          >
            Chat {el.chatId}
          </Button>
        );
      })}
    </Stack>
  );
};

export default RightSideChat;
