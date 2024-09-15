"use client";
import { SOUNDCARD } from "@/const";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setAudioId,
  setAudioLink,
  setIsLoading,
  setIsPlaying,
} from "@/redux/reducers";
import { logoColor } from "@/theme";
import {
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { IoPlay, IoPause } from "react-icons/io5";
import { Bars } from "react-loader-spinner";
import Flag from "react-world-flags";

type SC = SOUNDCARD | undefined;
const initialState: SOUNDCARD = {
  category: "",
  code: "",
  lang: "",
  language: "",
  name: "",
  human: "Female",
  audio: "",
  id: "",
  audioStorageRef: "",
};
const RequestedSoundCard = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const { allCards } = useAppSelector((state) => state.soundCards);
  const audioPlayer = useAppSelector((state) => state.audioPlayer);
  const [soundCard, setSoundCard] = React.useState<SC>();

  const { audio, audioStorageRef } = requestedText;
  const { isPlaying, isLoading } = audioPlayer;

  React.useEffect(() => {
    const foundCardIndex = allCards.findIndex(
      (c) => c.audioStorageRef === audioStorageRef
    );
    const foundCard = allCards[foundCardIndex];
    setSoundCard((prev) => (prev = foundCard));
  }, [audio]);

  const handlePlayPause = () => {
    if (audioStorageRef !== audioPlayer.audioId) {
      dispatch(setIsLoading(true));
      dispatch(setIsPlaying(false));
      dispatch(setAudioId(audioStorageRef));
      dispatch(setAudioLink(audio));
    } else {
      dispatch(setIsPlaying(!isPlaying));
    }
  };

  const RequestedCardContents = (soundCard: SOUNDCARD) => {
    React.useEffect(() => {}, [soundCard]);

    return (
      <>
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
            {soundCard!.human}
          </Paper>
          <Stack flex={1} flexDirection={"column"}>
            <Typography ml={1} textAlign={"center"}>
              {soundCard!.category}
            </Typography>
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
                <Typography fontSize={12}>{soundCard!.language}</Typography>
              </Paper>
              <Paper
                variant="outlined"
                sx={{ paddingLeft: 1, paddingRight: 1 }}
              >
                <Stack
                  flexDirection={"row"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  gap={1}
                >
                  <Typography fontSize={10} fontWeight={0}>
                    {soundCard!.lang}
                  </Typography>
                  <Flag code={soundCard!.code} height={10} width={10} />
                </Stack>
              </Paper>
            </Stack>
          </Stack>
          <IconButton size="small" onClick={handlePlayPause}>
            {audioStorageRef === audioPlayer.audioId && isLoading ? (
              <CircularProgress size={14} />
            ) : audioStorageRef === audioPlayer.audioId && isPlaying ? (
              <Bars
              height="20"
              width="15"
              color={logoColor}
              ariaLabel="bars-loading"
              wrapperStyle={{}}
              visible={true}
            />
            ) : (
              <IoPlay fill="#303030" />
            )}
          </IconButton>
        </Stack>
      </>
    );
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        height: 100,
        width: 250,
        backgroundColor: "rgba(239,239,239,0.8)",
        marginTop: 1,
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        "& .Pick": {
          alignSelf: "center",

          marginTop: "auto",
          marginBottom: "auto",
        },
      }}
    >
      {soundCard ? (
        <RequestedCardContents {...soundCard} />
      ) : (
        <Typography className="Pick">Pick A Voice Card</Typography>
      )}
    </Paper>
  );
};

export default RequestedSoundCard;
