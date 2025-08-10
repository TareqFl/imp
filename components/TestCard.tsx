import React, { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { Pause } from "@mui/icons-material";

const VoiceCard = ({ name, imageUrl, src, description }: any) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const handlePlay = () => {
    if (audioRef.current && isPlaying == false) {
      audioRef.current.play();
      setIsPlaying(true);
    }
    if (audioRef.current && isPlaying == true) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <Card
      sx={{
        //   backgroundColor: "rgba(233,248,251,0.5)",
        // backgroundColor: "transparent",
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover", // Ensure the image covers the entire card
        backgroundPosition: "center", // Center the image
        borderRadius: 8,
        maxWidth: 220,
        minHeight: 250,
        p: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        },
      }}
    >
      <audio
        src={src}
        ref={audioRef}
        onEnded={() => {
          setIsPlaying(false);
          audioRef.current!.pause();
        }}
      />
      <CardContent
  sx={{
    textAlign: "center",
    p: 1,
    "&:last-child": { pb: 1 },
    position: "relative",
    zIndex: 2,
  }}
>
  <Box
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.45)", // dark overlay
      borderRadius: 2,
      zIndex: 1,
    }}
  />
  <Typography
    variant="body1"
    component="div"
    gutterBottom
    color="white"
    sx={{ fontWeight: "bold", textShadow: "1px 1px 3px rgba(0,0,0,0.8)", position: "relative", zIndex: 2 }}
  >
    {name}
  </Typography>
  <Box height={16} />
  <Typography
    variant="body2"
    component="div"
    gutterBottom
    color="white"
    sx={{ textShadow: "1px 1px 3px rgba(0,0,0,0.8)", position: "relative", zIndex: 2 }}
  >
    {description}
  </Typography>
</CardContent>

      {/* <CardContent
        sx={{ textAlign: "center", p: 1, "&:last-child": { pb: 1 } }}
      >
  
        <Typography
          variant="body1"
          component="div"
          gutterBottom
          color={"white"}
        >
          {name}
        </Typography>
        <Box height={16} />
        <Typography
          variant="body2"
          component="div"
          gutterBottom
          color={"white"}
        >
          {description}
        </Typography>
      </CardContent> */}
      <Stack direction="row" spacing={1} sx={{ justifyContent: "center" }}>
        <IconButton
          color="primary"
          aria-label="play audio"
          onClick={handlePlay}
        >
          {isPlaying ? <Pause /> : <PlayArrowIcon />}
        </IconButton>
      </Stack>
    </Card>
  );
};

// Example Usage
const voiceData = [
  {
    name: "Audiobooks",
    gender: "Male",
    age: "30s",
    accent: "American",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/audioBook.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/khoudorAlKurdi/khoudor.wav",
    description: "Tell your story with a voice that keeps listeners hooked.",
  },
  {
    name: "IVR & On-Hold Messaging",
    gender: "Female",
    age: "20s",
    accent: "British",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/ivf.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/angieDarwish/E03.mp3",
    description:
      "Ensure a polished, professional first impression for your business.",
  },
  {
    name: "e-Learning & Corporate Training",
    gender: "Female",
    age: "40s",
    accent: "Spanish",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/training.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/rubaBirjawi/eng.wav",
    description:
      "Engage learners and boost retention with clear, professional narration.",
  },
  {
    name: "Film, TV & Podcasts",
    gender: "Female",
    age: "40s",
    accent: "Spanish",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/podcast.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/ibrahimSidani/tafakaro.mp3",
    description:
      "Create immersive experiences with expert voice acting and dialogue.",
  },
  {
    name: "Commercials & Marketing",
    gender: "Female",
    age: "40s",
    accent: "Spanish",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/marketing.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/roulaMikdashi/hasanAlKawas.mp3",
    description: "Deliver a compelling message that drives results.",
  },
];

const VoiceSelectionGrid = () => {
  return (
    <Box sx={{ flexGrow: 1, p: 4 }}>
      <Grid container spacing={4} justifyContent="center">
        {voiceData.map((voice, index) => (
          <Grid item key={index}>
            <VoiceCard {...voice} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default VoiceSelectionGrid;
