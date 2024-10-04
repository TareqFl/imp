"use client";
import { useAppSelector } from "@/redux/hooks";
import { Button, Paper, Stack, TextField } from "@mui/material";
import React from "react";
import ChatBody from "./leftSideComps/ChatBody";
import { Send } from "@mui/icons-material";

const LeftSideChat = () => {
  const { open } = useAppSelector((state) => state.AdminChat);

  return (
    <Paper
      variant={open ? "outlined" : "elevation"}
      elevation={0.5}
      sx={{
        display: "flex",
        flexDirection: "column",
        width: open ? "50%" : 0,
        overflow: "hidden",
        transition: "0.5s",
        backgroundColor: "#121212",
        height: 600,
      }}
    >
      <ChatBody />
      <Stack
        direction="row"
        alignItems="center"
        sx={{ backgroundColor: "#121212" }}
      >
        <TextField
          variant="outlined"
          fullWidth
          autoComplete="off"
          autoCorrect="false"
          sx={{
            backgroundColor: "#272727",
          }}
          InputProps={{
            style: { color: "white" },
          }}
        />
        <Button variant="contained" endIcon={<Send />} sx={{ height: "100%" }}>
          Send
        </Button>
      </Stack>
    </Paper>
  );
};

export default LeftSideChat;
