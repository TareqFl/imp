"use client";

import { db } from "@/firebase";
import { Send } from "@mui/icons-material";
import { Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import React from "react";
import ClientChatBody from "./ClientChatBody";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

const ClientChat = () => {
  const account = useAppSelector((state) => state.user);
  const { chatId, chats, adminIsTyping, clientIsTyping } = useAppSelector(
    (state) => state.chats
  );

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
      }
      if (!myDoc.exists()) {
        await setDoc(docRef, {
          chats: [newMessage],
        });
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
      setMessage("");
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
        height: 700,
        padding: 0.5,
        position: "relative",
      }}
    >
      <ClientChatBody />
      <Typography
        sx={{
          color: "white",
          fontSize: 12,
        }}
      >
        {adminIsTyping ? "Admin Is Writing A Message...." : ""}
      </Typography>
      <Stack
        direction="row"
        alignItems="center"
        sx={{ backgroundColor: "#121212", justifySelf: "end", mt: "auto" }}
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
          onChange={async (e) => {
            const {
              currentTarget: { value },
            } = e;
            setMessage(value);
            const docRef = doc(db, "chats", chatId);
            const myDoc = await getDoc(docRef);
            if (value.length === 0) {
              setLabel("Type a message");
              if (myDoc.exists() && clientIsTyping) {
                await updateDoc(docRef, { clientIsTyping: false });
              }
            } else {
              setLabel("");
              if (myDoc.exists() && !clientIsTyping) {
                await updateDoc(docRef, { clientIsTyping: true });
                setTimeout(
                  async () =>
                    await updateDoc(docRef, { clientIsTyping: false }),
                  3000
                );
              }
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
