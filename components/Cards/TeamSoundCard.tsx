"use client";
import { SOUNDCARD } from "@/const";
import { 
  // db, 
  storage } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setAudioId,
  setAudioLink,
  setIsLoading,
  setIsPlaying,
  setManagementModal,
} from "@/redux/reducers";
import { CSSObject } from "@emotion/react";
import {
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { deleteDoc, doc } from "firebase/firestore";
import { deleteObject, ref } from "firebase/storage";
import React from "react";
import { GiCheckMark } from "react-icons/gi";
import { IoPlay, IoPause } from "react-icons/io5";
import { toast } from "react-toastify";
import Flag from "react-world-flags";

interface SOUNDCARDPROPS extends SOUNDCARD {
  sx?: CSSObject;
  pickVoice?: boolean;
  disabled?: boolean;
}

const SoundCard = ({
  category,
  code,
  lang,
  language,
  name,
  human,
  sx,
  pickVoice,
  audio,
  id,
  audioId,
  disabled,
}: SOUNDCARDPROPS) => {
  const dispatch = useAppDispatch();

  const {
    isPlaying,
    audioId: playerAudioId,
    isLoading,
  } = useAppSelector((state) => state.audioPlayer);
  const [hovered, setHovered] = React.useState(false);

  const handlePlayPause = () => {
    if (playerAudioId !== audioId) {
      dispatch(setIsLoading(true));
      dispatch(setIsPlaying(false));
      dispatch(setAudioId(audioId));
      dispatch(setAudioLink(audio));
    } else {
      dispatch(setIsPlaying(!isPlaying));
    }
  };

  const handleDelete = async () => {
    try {
      const fileRef = ref(storage, `audio/${audioId}`);
      await deleteObject(fileRef);
      // const docRef = doc(db, "soundCards", id);
      // await deleteDoc(docRef);
      toast("Sound card deleted", {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
    } catch (error) {
      toast("Could not delete please try again", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  };
  return (
    <Paper
      elevation={hovered ? 4 : 0}
      sx={{
        height: 100,
        width: 250,
        backgroundColor: "rgba(239,239,239,0.8)",
        marginTop: 1,
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        ...sx,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Stack
        flexDirection={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        paddingLeft={1}
        paddingRight={1}
        flex={1}
      >
        <Paper
          variant="outlined"
          sx={{
            width: 48,
            height: 48,
            borderRadius: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
          }}
        >
          {human}
        </Paper>
        <Stack flex={1} flexDirection={"column"}>
          <Typography ml={1}>{name}</Typography>
          <Stack
            flexDirection={"row"}
            alignItems={"center"}
            justifyContent={"space-between"}
            paddingLeft={1}
            paddingRight={1}
          >
            <Paper
              variant="outlined"
              sx={{ paddingLeft: 0.5, paddingRight: 0.5 }}
            >
              <Typography fontSize={12}>{category}</Typography>
            </Paper>
            <Paper
              variant="outlined"
              sx={{ paddingLeft: 0.2, paddingRight: 0.2 }}
            >
              <Stack
                flexDirection={"row"}
                alignItems={"center"}
                justifyContent={"center"}
                gap={0.5}
              >
                <Typography fontSize={10} fontWeight={0}>
                  {language} {lang}
                </Typography>
                <Flag code={code} height={10} width={10} />
              </Stack>
            </Paper>
          </Stack>
        </Stack>
        <IconButton size="small" onClick={handlePlayPause}>
          {playerAudioId === audioId && isLoading ? (
            <CircularProgress size={14} />
          ) : playerAudioId === audioId && isPlaying ? (
            <IoPause fill="#303030" />
          ) : (
            <IoPlay fill="#303030" />
          )}
        </IconButton>
      </Stack>

      <Stack direction={"row"} alignItems={"center"}>
        <Button
          disabled={disabled}
          variant="contained"
          fullWidth
          sx={{
            textTransform: "none",
            padding: 0,
            borderRadius: 0,
          }}
          onClick={() =>
            dispatch(
              setManagementModal({
                id,
                open: true,
                type: "soundCard",
              })
            )
          }
        >
          Edit
        </Button>
        <Button
          disabled={disabled}
          variant="contained"
          fullWidth
          color="error"
          sx={{
            textTransform: "none",
            padding: 0,
            borderRadius: 0,
          }}
          onClick={handleDelete}
        >
          Delete
        </Button>
      </Stack>
    </Paper>
  );
};

export default SoundCard;
