"use client";
import { useAppSelector } from "@/redux/hooks";
import {
  Button,
  Fab,
  IconButton,
  Paper,
  Slider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import ChatBody from "./leftSideComps/ChatBody";
import {
  ArrowForwardIos,
  AttachFile,
  Pause,
  PlayArrow,
  Send,
} from "@mui/icons-material";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { 
  // db, 
  storage } from "@/firebase";
import CustomModal from "../CustomModals.tsx/CustomModal";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { formatTime } from "@/helper";
import CustomTooltip from "../CustomTooltip";

const pickAFile = "Please Pick A File";

const LeftSideChat = () => {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const { open, chatId, chats, clientIsTyping, adminIsTyping, audio } =
    useAppSelector((state) => state.chats);

  const [message, setMessage] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [label, setLabel] = React.useState("Type a message");

  const [fileName, setFileName] = React.useState(pickAFile);
  const [openModal, setOpenModal] = React.useState(false);

  const [audioLink, setAudioLink] = React.useState<string | null>(null);
  const [audioDuration, setAudioDuration] = React.useState(0); // Total duration of the audio
  const [audioCurrentTime, setAudioCurrentTime] = React.useState(0); // Current playback time
  const [isPLaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const handleChat = async () => {
    // setIsLoading(true);

    // const docRef = doc(db, "chats", chatId);
    // const newMessage = { date: "adsasd", isClient: false, message };
    // try {
    //   const newChat = [...chats, newMessage];
    //   const myDoc = await getDoc(docRef);

    //   if (myDoc.exists()) {
    //     await updateDoc(docRef, { chats: newChat });
    //   }
    //   if (!myDoc.exists()) {
    //     await setDoc(docRef, {
    //       chats: [newMessage],
    //     });
    //   }
    // } catch (error) {
    // } finally {
    //   setIsLoading(false);
    //   setMessage("");
    // }
  };

  const handleSubmit = async () => {
    // const file = fileRef.current?.files?.[0];
    // if (!file) return;

    // const docRef = doc(db, "chats", chatId);

    // try {
    //   const myDoc = await getDoc(docRef);

    //   if (myDoc.exists()) {
    //     await updateDoc(docRef, { audio: false });
    //   }

    //   // If admin started the chat and theres no messages
    //   if (!myDoc.exists()) {
    //     await setDoc(docRef, { audio: false });
    //   }

    //   const audio_storage_ref = ref(storage, `demoAudio/${chatId}`);
    //   await uploadBytes(audio_storage_ref, file);

    //   await updateDoc(docRef, { audio: true });
    //   setOpenModal(false);
    // } catch (error) {
    // } finally {
    // }
  };

  // Handle slider change (when user drags the slider)
  const handleSliderChange = (event: Event, newValue: number | number[]) => {
    if (audioRef.current) {
      const time = Array.isArray(newValue) ? newValue[0] : newValue;
      audioRef.current.currentTime = time; // Set the audio's current time based on slider value
      setAudioCurrentTime(time); // Update the current time
    }
  };

  // Fetch audio link
  React.useEffect(() => {
    const fetchAudio = async () => {
      try {
        if (audio) {
          const audioStorageRef = ref(storage, `demoAudio/${chatId}`);
          const url = await getDownloadURL(audioStorageRef);
          setAudioLink(url);
        } else {
          audioRef.current?.pause();
          setIsPlaying(false);
        }
      } catch (error) {
        console.error("Error fetching audio URL:", error);
      }
    };

    fetchAudio();
  }, [audio, chatId]);

  // Update audio duration once the audio metadata is loaded
  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.addEventListener("loadedmetadata", () => {
        setAudioDuration(audioRef.current!.duration);
      });

      // Sync slider with current time during playback
      audioRef.current.addEventListener("timeupdate", () => {
        setAudioCurrentTime(audioRef.current!.currentTime);
      });

      audioRef.current.addEventListener("ended", () => {
        setIsPlaying(false);
      });
    }
  }, [audioLink]);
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
          right: 20,
          transform: "translate(50%,50%)",
          height: 35,
          width: 50,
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
        <CustomTooltip title="Upload Audio Demo">
          <IconButton
            size="small"
            onClick={() => {
              setOpenModal(true);
              fileRef?.current?.click();
            }}
          >
            <AttachFile fontSize="small" />
          </IconButton>
        </CustomTooltip>
      </Paper>
      {/* Chat Body */}
      <ChatBody />
      {/* Chat Body */}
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
            // const {
            //   currentTarget: { value },
            // } = e;
            // setMessage(value);
            // const docRef = doc(db, "chats", chatId);
            // const myDoc = await getDoc(docRef);
            // if (value.length === 0) {
            //   setLabel("Type a message");
            //   if (myDoc.exists() && adminIsTyping) {
            //     await updateDoc(docRef, { adminIsTyping: false });
            //   }
            // } else {
            //   setLabel("");
            //   if (myDoc.exists() && !adminIsTyping) {
            //     await updateDoc(docRef, { adminIsTyping: true });
            //     setTimeout(
            //       async () => await updateDoc(docRef, { adminIsTyping: false }),
            //       3000
            //     );
            //   }
            // }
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
      <Paper
        variant="outlined"
        sx={{
          flex: 1,
          height: "auto",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#222",
          padding: 1,
          transition: "1s",
          mt: 1,
        }}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          flex={1}
        >
          <Fab
            disabled={!audio}
            onClick={() => {
              if (isPLaying) {
                setIsPlaying(false);
                audioRef.current?.pause();
              } else {
                setIsPlaying(true);
                audioRef.current?.play();
              }
            }}
          >
            {isPLaying ? <Pause /> : <PlayArrow />}
          </Fab>

          <audio ref={audioRef} src={audioLink ?? ""} controls={false} />
        </Stack>

        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
          gap={2}
          sx={{
            pl: 2,
            pr: 2,
          }}
        >
          <Typography color="white">{formatTime(audioCurrentTime)}</Typography>
          {/* Custom slider */}
          <Slider
            disabled={!audio}
            value={audioCurrentTime}
            max={audioDuration}
            onChange={handleSliderChange}
            size="small"
            aria-label="Audio Playback"
            valueLabelDisplay="auto"
          />
          <Typography color="white">{formatTime(audioDuration)}</Typography>
        </Stack>
      </Paper>
    </Paper>
  );
};

export default LeftSideChat;
