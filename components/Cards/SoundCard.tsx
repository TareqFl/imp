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
import { IoPlay } from "react-icons/io5";
import { Bars } from "react-loader-spinner";
import Flag from "react-world-flags";

interface SoundCardProps extends SOUNDCARD {
  sx?: CSSObject;
  pickVoice?: boolean;
}

const SoundCard: React.FC<SoundCardProps> = ({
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
}) => {
  const dispatch = useAppDispatch();
  const requestedVoiceOver = useAppSelector((state) => state.requestedVoiceOver);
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

  const handleSelectVoice = () => dispatch(setRequestedTextAudio({ audio, audioId }));
  const handleRemoveSoundCard = () => dispatch(removeSoundCard({ audio, audioId }));

  React.useEffect(() => {
    const fact = audiosSelected.some((el) => el.audioId === audioId);
    setIsSelected(fact);
  }, [audiosSelected, audioId]);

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
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        paddingLeft={1}
        paddingRight={1}
        flex={1}
      >
        <Paper
          variant="outlined"
          sx={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
          }}
        >
          {human}
        </Paper>
        <Stack flex={1} flexDirection="column">
          <Typography ml={1} textAlign="center">#{category}</Typography>
          <Stack
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
            paddingLeft={1}
            paddingRight={1}
          >
            <Paper variant="outlined" sx={{ paddingLeft: 1, paddingRight: 1 }}>
              <Typography fontSize={10}>{language}</Typography>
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
              <Typography fontSize={10}>{lang}</Typography>
              <Flag code={code} height={10} width={10} />
            </Paper>
          </Stack>
        </Stack>
        <IconButton size="small" onClick={handlePlayPause}>
          {audioId === playerAudioId && isLoading ? (
            <CircularProgress size={14} />
          ) : audioId === playerAudioId && isPlaying ? (
            <Bars height="20" width="15" color={logoColor} ariaLabel="bars-loading" />
          ) : (
            <IoPlay fill="#303030" />
          )}
        </IconButton>
      </Stack>
      <Button
        variant={isSelected? "contained":'outlined'}
        fullWidth
        sx={{
          marginTop: "auto",
          height: 20,
          textTransform: "none",
          display: pickVoice === undefined ? "flex" : "none",
          borderBottomLeftRadius:16,
          borderBottomRightRadius:16
          
        }}
        endIcon={isSelected ? <GiCheckMark /> : undefined}
        onClick={isSelected ? handleRemoveSoundCard : handleSelectVoice}
      >
        {isSelected ? "Selected Voice" : "Select Voice"}
      </Button>
    </Paper>
  );
};

export default SoundCard;