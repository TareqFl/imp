"use client";

import { db } from "@/firebase";
import { Send } from "@mui/icons-material";
import {
  Badge,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import React from "react";
import ClientChatBody from "./ClientChatBody";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setCurrentChat } from "@/redux/reducers";

const ClientChat = () => {
  const dispatch = useAppDispatch();
  const account = useAppSelector((state) => state.user);
  const { chatId, chats } = useAppSelector((state) => state.chats);

  const [message, setMessage] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [label, setLabel] = React.useState("Type a message");

  const handleChat = async () => {
    setIsLoading(true);
    if (!account) return;

    const { email } = account;
    const docRef = doc(db, "chats", chatId);
    const newMessage = { date: "adsasd", email, isClient: true, message };
    try {
      const newChat = [...chats, newMessage];
      const myDoc = await getDoc(docRef);

      if (myDoc.exists()) {
        await updateDoc(docRef, { chats: newChat });

        setMessage("");
      }
      if (!myDoc.exists()) {
        await setDoc(docRef, {
          chats: [newMessage],
        });
        setMessage("");
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Paper
      variant={"outlined"}
      sx={{
        display: "flex",
        flexDirection: "column",
        transition: "0.5s",
        backgroundColor: "#121212",
        height: 600,
        padding: 0.5,
        position: "relative",
      }}
    >
      <Typography
        sx={{
          position: "absolute",
          left: 0,
          bottom: 80,
          transform: "translate(50%, 50%)",
          color: "white",
          fontSize: 12,
        }}
      >
        ...Writing A Message
      </Typography>

      <ClientChatBody />
      <Stack
        direction="row"
        alignItems="center"
        sx={{ backgroundColor: "#121212" }}
      >
        <TextField
          label={label}
          disabled={isLoading}
          variant="outlined"
          fullWidth
          autoComplete="off"
          autoCorrect="false"
          value={message}
          sx={{
            backgroundColor: "#272727",
          }}
          InputProps={{
            style: { color: "white" },
          }}
          onChange={(e) => {
            const {
              currentTarget: { value },
            } = e;
            setMessage(value);
            if (value.length === 0) {
              setLabel("Type a message");
            } else {
              setLabel("Typing...");
            }
          }}
        />

        <Button
          disabled={message.length === 0 || isLoading}
          variant="contained"
          endIcon={<Send />}
          sx={{ height: "100%", transition: "1s" }}
          onClick={handleChat}
        >
          Send
        </Button>
      </Stack>
    </Paper>
  );
};

export default ClientChat;
