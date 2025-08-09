"use client";
import React from "react";
import { Pause, PlayArrow, Send } from "@mui/icons-material";
import {
  Button,
  Fab,
  Paper,
  Slider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { getDownloadURL, ref } from "firebase/storage";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useAppSelector } from "@/redux/hooks";
import {
  //  db, 
   storage } from "@/firebase";
import ClientChatBody from "./ClientChatBody";
import { formatTime } from "@/helper";
import { toast } from "react-toastify";

const ClientChat = () => {
  const account = useAppSelector((state) => state.user);
  const { chatId, chats, adminIsTyping, clientIsTyping, audio } =
    useAppSelector((state) => state.chats);

  const [message, setMessage] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [label, setLabel] = React.useState("Type a message");
  const [audioLink, setAudioLink] = React.useState<string | null>(null);
  const [audioDuration, setAudioDuration] = React.useState(0); // Total duration of the audio
  const [audioCurrentTime, setAudioCurrentTime] = React.useState(0); // Current playback time
  const [isPLaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null); // Ref for the audio element

  // const handleChat = async () => {
  //   setIsLoading(true);
  //   if (!account) return;

  //   const { email } = account;
  //   const docRef = doc(db, "chats", chatId);
  //   const newMessage = {
  //     date: new Date().toISOString(),
  //     email,
  //     isClient: true,
  //     message,
  //   };
  //   try {
  //     const newChat = [...chats, newMessage];
  //     const myDoc = await getDoc(docRef);

  //     if (myDoc.exists()) {
  //       await updateDoc(docRef, { chats: newChat });
  //     } else {
  //       await setDoc(docRef, { chats: [newMessage] });
  //     }
  //   } catch (error) {
  //     console.error("Error updating chat:", error);
  //   } finally {
  //     setIsLoading(false);
  //     setMessage("");
  //   }
  // };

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
        toast("Cannot play Audio please contact the admin for support", {
          position: "bottom-left",
          type: "error",
          theme: "colored",
        });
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

  // Handle slider change (when user drags the slider)
  const handleSliderChange = (event: Event, newValue: number | number[]) => {
    if (audioRef.current) {
      const time = Array.isArray(newValue) ? newValue[0] : newValue;
      audioRef.current.currentTime = time; // Set the audio's current time based on slider value
      setAudioCurrentTime(time); // Update the current time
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
        height: 750,
        padding: 0.5,
        position: "relative",
        overflowY: "hidden",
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
        sx={{
          backgroundColor: "#121212",
          justifySelf: "end",
          mt: "auto",
          transition: "1s",
        }}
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
            // const { value } = e.currentTarget;
            // setMessage(value);
            // const docRef = doc(db, "chats", chatId);
            // const myDoc = await getDoc(docRef);
            // if (value.length === 0) {
            //   setLabel("Type a message");
            //   if (myDoc.exists() && clientIsTyping) {
            //     await updateDoc(docRef, { clientIsTyping: false });
            //   }
            // } else {
            //   setLabel("");
            //   if (myDoc.exists() && !clientIsTyping) {
            //     await updateDoc(docRef, { clientIsTyping: true });
            //     setTimeout(async () => {
            //       await updateDoc(docRef, { clientIsTyping: false });
            //     }, 3000);
            //   }
            // }
          }}
        />

        <Button
          disabled={message.length === 0 || isLoading}
          variant="contained"
          endIcon={<Send />}
          sx={{ height: "100%", transition: "1s" }}
          // onClick={handleChat}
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

export default ClientChat;
