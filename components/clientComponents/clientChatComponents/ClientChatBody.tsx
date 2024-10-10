"use client";
import { useAppSelector } from "@/redux/hooks";
import { Paper, Typography } from "@mui/material";
import React from "react";

const ClientChatBody = () => {
  const { chats } = useAppSelector((state) => state.chats);

  const chatContainerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chats]);
  return (
    <Paper
      ref={chatContainerRef}
      variant="outlined"
      sx={{
        borderBottomWidth: 0,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        height: 600,
        overflowY: "auto",
        padding: 2,
        backgroundColor: "#121212",
      }}
    >
      {chats.map((el, indx) => {
        return (
          <Paper
            key={indx}
            sx={{
              width: "50%",
              alignSelf: el.isClient ? "start" : "end",
              padding: 1,
              backgroundColor: el.isClient ? "#333" : "#1e1e1e",
              display: "flex",
              flexDirection: "column",
              p: {
                color: "white",
              },
            }}
          >
            <Typography> {el.isClient ? "" : "Admin"}</Typography>
            <Typography> {el.message}</Typography>
          </Paper>
        );
      })}
    </Paper>
  );
};

export default ClientChatBody;
