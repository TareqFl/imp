import { Box, Paper, Typography } from "@mui/material";
import React from "react";

const ChatBody = () => {
  const chats = [
    { client: true, message: "Yeah Thanks!" },
    { client: false, message: "Youre Welcome!" },
    { client: true, message: "Good doing business with you!" },
    { client: true, message: "Good doing business with you!" },
    { client: true, message: "Good doing business with you!" },
    { client: true, message: "Good doing business with you!" },
    { client: true, message: "Good doing business with you!" },
    { client: true, message: "Good doing business with you!" },
    { client: true, message: "Good doing business with you!" },
  ];

  return (
    <Paper
      variant="outlined"
      sx={{
        borderBottomWidth: 0,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        height: 600,
        overflowY:'auto',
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
              alignSelf: el.client ? "start" : "end",
              padding: 1,
              backgroundColor: "#1e1e1e",
              display: "flex",
              flexDirection: "column",
              p: {
                color: "white",
              },
            }}
          >
            <Typography> {el.client ? "Client" : ""}</Typography>
            {el.message}
          </Paper>
        );
      })}
    </Paper>
  );
};

export default ChatBody;
