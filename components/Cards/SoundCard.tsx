"use client";
import { SOUNDCARD } from "@/const";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  removeSoundCard,
  setAudioId,
  setAudioLink,
  setIsLoading,
  setIsPlaying,
  setRequestedTextAudio,
  setRequestedVoiceOver,
} from "@/redux/reducers";
import { logoColor } from "@/theme";
import { CSSObject } from "@emotion/react";
import {
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { GiCheckMark } from "react-icons/gi";
import { IoPlay, IoPause } from "react-icons/io5";
import { Bars } from "react-loader-spinner";
import Flag from "react-world-flags";

interface SOUNDCARDPROPS extends SOUNDCARD {
  sx?: CSSObject;
  pickVoice?: boolean;
}

const SoundCard = ({
  category,
  code,
  lang,
  language,
  human,
  sx,
  pickVoice,
  audio,
  id,
  audioId,
}: SOUNDCARDPROPS) => {
  const dispatch = useAppDispatch();
  const requestedVoiceOver = useAppSelector(
    (state) => state.requestedVoiceOver
  );
  const audioPlayer = useAppSelector((state) => state.audioPlayer);
  const [hovered, setHovered] = React.useState(false);

  const [isSelected, setIsSelected] = React.useState(false);

  const { audiosSelected } = requestedVoiceOver;
  const { isPlaying, audioId: playerAudioId, isLoading } = audioPlayer;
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

  // Select Voice Card for Client Requested Text
  const handleSelectVoice = () =>
    dispatch(setRequestedTextAudio({ audio, audioId }));

  const handleRemoveSoundCard = () =>
    dispatch(removeSoundCard({ audio, audioId }));

  React.useEffect(() => {
    const fact = audiosSelected.find((el) => el.audioId === audioId);
    if (fact) {
      setIsSelected(true);
    } else {
      setIsSelected(false);
    }
  }, [audiosSelected]);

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
          <Typography ml={1} textAlign="center">
            {category}
          </Typography>

          <Stack
            flexDirection={"row"}
            alignItems={"center"}
            justifyContent={"space-between"}
            paddingLeft={1}
            paddingRight={1}
          >
            <Paper variant="outlined" sx={{ paddingLeft: 1, paddingRight: 1 }}>
              <Typography fontSize={10} fontWeight={0}>
                {language}
              </Typography>
            </Paper>
            <Paper
              variant="outlined"
              sx={{
                paddingLeft: 1,
                paddingRight: 1,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography fontSize={10} fontWeight={0}>
                {lang}
              </Typography>
              <Flag code={code} height={10} width={10} />
            </Paper>
          </Stack>
        </Stack>
        <IconButton size="small" onClick={handlePlayPause}>
          {audioId === playerAudioId && isLoading ? (
            <CircularProgress size={14} />
          ) : audioId === playerAudioId && isPlaying ? (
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
      {/* Match Audio id with the voice Card Id */}
      {isSelected ? (
        <Button
          variant="contained"
          fullWidth
          color="primary"
          sx={{
            marginTop: "auto",
            borderRadius: 0,
            height: 20,
            textTransform: "none",
            display: pickVoice === undefined ? "flex" : "none",
          }}
          endIcon={<GiCheckMark />}
          onClick={handleRemoveSoundCard}
        >
          Selected Voice
        </Button>
      ) : (
        <Button
          variant="contained"
          fullWidth
          sx={{
            marginTop: "auto",
            borderRadius: 0,
            height: 20,
            textTransform: "none",
            display: pickVoice === undefined ? "flex" : "none",
          }}
          onClick={handleSelectVoice}
        >
          Select Voice
        </Button>
      )}
    </Paper>
  );
};

export default SoundCard;
