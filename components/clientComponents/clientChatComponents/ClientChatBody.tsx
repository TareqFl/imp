"use client";
import { useAppSelector } from "@/redux/hooks";
import { Paper, Typography } from "@mui/material";
import React from "react";

const ClientChatBody = () => {
  const { chats } = useAppSelector((state) => state.chats);

  // Reference to the chat container
  const chatContainerRef = React.useRef<HTMLDivElement | null>(null);
  // Scroll to the bottom when chats are updated
  React.useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chats]); // Runs whenever 'chats' array changes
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
              minHeight: 75,
              alignSelf: el.isClient ? "end" : "start",
              padding: 1,
              backgroundColor: "#1e1e1e",
              display: "flex",
              flexDirection: "column",
              p: {
                color: "white",
              },
            }}
          >
            <Typography> {el.isClient ? "" : "Admin"}</Typography>
            {el.message}
          </Paper>
        );
      })}
    </Paper>
  );
};

export default ClientChatBody;
