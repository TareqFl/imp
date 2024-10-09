"use client";
import { useAppSelector } from "@/redux/hooks";
import { Button, Paper, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import ChatBody from "./leftSideComps/ChatBody";
import { Send } from "@mui/icons-material";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/firebase";

const LeftSideChat = () => {
  const { open, chatId, chats, clientIsTyping, adminIsTyping } = useAppSelector(
    (state) => state.chats
  );

  const [message, setMessage] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [label, setLabel] = React.useState("Type a message");

  const handleChat = async () => {
    setIsLoading(true);

    const docRef = doc(db, "chats", chatId);
    const newMessage = { date: "adsasd", isClient: false, message };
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
      <Typography
        sx={{
          color: "white",
          fontSize: 12,
          mb: 0.5,
        }}
      >
        {clientIsTyping ? "Client Is Writing A Message...." : ""}
      </Typography>
      <Stack
        direction="row"
        alignItems="center"
        sx={{ backgroundColor: "#121212", mt: "auto" }}
      >
        <TextField
          label={label}
          variant="outlined"
          fullWidth
          autoComplete="off"
          autoCorrect="false"
          sx={{
            backgroundColor: "#272727",
            ":focus": {
              borderTopRightRadius: 0,
              borderBottomRightRadius: 0,
            },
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
              if (myDoc.exists() && adminIsTyping) {
                await updateDoc(docRef, { adminIsTyping: false });
              }
            } else {
              setLabel("");
              if (myDoc.exists() && !adminIsTyping) {
                await updateDoc(docRef, { adminIsTyping: true });
                setTimeout(
                  async () => await updateDoc(docRef, { adminIsTyping: false }),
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
          sx={{
            height: "100%",
            transition: "1s",
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
          }}
          onClick={handleChat}
        >
          Send
        </Button>
      </Stack>
    </Paper>
  );
};

export default LeftSideChat;
