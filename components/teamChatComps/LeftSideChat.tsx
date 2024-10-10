"use client";
import { useAppSelector } from "@/redux/hooks";
import {
  Button,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import ChatBody from "./leftSideComps/ChatBody";
import {
  ArrowForwardIos,
  AttachFile,
  PlayArrow,
  Send,
} from "@mui/icons-material";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db, storage } from "@/firebase";
import CustomModal from "../CustomModals.tsx/CustomModal";
import { ref, uploadBytes } from "firebase/storage";

const pickAFile = "Please Pick A File";

const LeftSideChat = () => {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const { open, chatId, chats, clientIsTyping, adminIsTyping, audio } =
    useAppSelector((state) => state.chats);

  const [message, setMessage] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [label, setLabel] = React.useState("Type a message");

  const [openTools, setOpenTools] = React.useState(false);

  const [fileName, setFileName] = React.useState(pickAFile);
  const [openModal, setOpenModal] = React.useState(false);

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

  const handleSubmit = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    const docRef = doc(db, "chats", chatId);

    try {
      const audio_storage_ref = ref(storage, `demoAudio/${chatId}`);
      await uploadBytes(audio_storage_ref, file);

      await updateDoc(docRef, { audio: true });
      setOpenModal(false);
    } catch (error) {
    } finally {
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
        position: "relative",
      }}
    >
      <Paper
        variant="elevation"
        elevation={4}
        sx={{
          borderTopLeftRadius: 20,
          borderBottomLeftRadius: 20,
          position: "absolute",
          top: -10,
          right: openTools ? 60 : -40,
          transform: "translate(50%,50%)",
          height: 35,
          width: 125,
          transition: "1s",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <input
          ref={fileRef}
          type="file"
          multiple={false}
          accept=".mp3, .wav"
          style={{ display: "none" }}
          onChange={(e) => {
            const {
              currentTarget: { files },
            } = e;

            if (!files) {
              return;
            }
            const file = files[0];
            setFileName(file.name);
          }}
        />
        <IconButton onClick={() => setOpenTools(!openTools)} size="small">
          <ArrowForwardIos
            sx={{
              rotate: openTools ? "" : "180deg",
            }}
            fontSize="small"
          />
        </IconButton>

        <CustomModal
          open={openModal}
          sx={{ display: "flex", flexDirection: "column", gap: 4 }}
          onClose={() => {
            setOpenModal(false);
            setFileName(pickAFile);
            if (fileRef?.current?.value) {
              fileRef.current.value = "";
            }
          }}
        >
          <Typography textAlign="center">{fileName}</Typography>

          <Button
            disabled={fileName === pickAFile}
            variant="contained"
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </CustomModal>
        <IconButton
          size="small"
          onClick={() => {
            setOpenModal(true);
            fileRef?.current?.click();
          }}
        >
          <AttachFile fontSize="small" />
        </IconButton>

        <IconButton size="small" disabled={!audio}>
          <PlayArrow fontSize="medium" />
        </IconButton>
      </Paper>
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
          value={message}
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
