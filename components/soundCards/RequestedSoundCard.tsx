"use client";
import { SOUNDCARD } from "@/const";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setAudioId, setAudioLink, setIsPlaying } from "@/redux/reducers";
import { IconButton, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import { IoPlay, IoPause } from "react-icons/io5";
import Flag from "react-world-flags";

type SC = SOUNDCARD | undefined;

const RequestedSoundCard = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const allCards = useAppSelector((state) => state.soundCards.initialShuffle);
  const audioPlayer = useAppSelector((state) => state.audioPlayer);
  const [soundCard, setSoundCard] = React.useState<SC>({
    category: "",
    code: "",
    lang: "",
    language: "",
    name: "",
    human: "Female",
    audio: "",
    id: "",
  });

  const { audio, audioId } = requestedText;
  const { isPlaying } = audioPlayer;

  React.useEffect(() => {
    const foundCardIndex = allCards.findIndex((c) => c.id === audioId);
    const foundCard = allCards[foundCardIndex];
    setSoundCard((prev) => (prev = foundCard));
  }, [audio]);

  const handlePlayPause = () => {
    if (audioId !== audioPlayer.audioId) {
      dispatch(setAudioId(audioId));
      dispatch(setAudioLink(audio));
      dispatch(setIsPlaying(true));
    } else {
      dispatch(setIsPlaying(!isPlaying));
    }
  };

  const RequestedCardContents = (soundCard: SC) => {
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
            <Typography ml={1}>{soundCard!.name}</Typography>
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
                <Typography fontSize={12}>{soundCard!.category}</Typography>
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
                    {soundCard!.language} {soundCard!.lang}
                  </Typography>
                  <Flag code={soundCard!.code} height={10} width={10} />
                </Stack>
              </Paper>
            </Stack>
          </Stack>
          <IconButton size="small" onClick={handlePlayPause}>
            {isPlaying && audioId === audioPlayer.audioId ? (
              <IoPause fill="#303030" />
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
