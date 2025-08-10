import * as React from "react";
import Typography from "@mui/material/Typography";
import { Box, IconButton, Paper, Stack } from "@mui/material";
import { Pause, PlayArrow } from "@mui/icons-material";
import Image from "next/image";

export default function CustomCard({ index, data }: any) {
  const [hoverMe, setHoverMe] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const handlePlay = () => {
    if (audioRef.current && videoRef.current && isPlaying == false) {
      audioRef.current.play();
      videoRef.current.play();
      setIsPlaying(true);
    }
    if (audioRef.current && videoRef.current && isPlaying == true) {
      audioRef.current.pause();
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const video =
    "https://dcpulqntjvqrprvt.public.blob.vercel-storage.com/graduation.mp4";

  return (
    <Paper
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 8,
        flex: 1,
      }}
      onMouseEnter={() => setHoverMe(true)}
      onMouseLeave={() => setHoverMe(false)}
    >
      <video
        ref={videoRef}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source src={video} type="video/mp4" />
      </video>

      <Stack
        flexDirection={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        sx={{
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          position: "absolute",
          bottom: hoverMe ? 0 : -10,
          left: 0,
          right: 0,
          borderTopRightRadius: 10,
          borderBottomLeftRadius: 10,
          borderBottomRightRadius: 10,
          transition: ".15s",
          padding: 2,
        }}
      >
        <Typography color={"white"}>{data.name}</Typography>
        <IconButton onClick={handlePlay}>
          <audio
            ref={audioRef}
            src={data.src}
            onEnded={() => {
              setIsPlaying(false)
            if(videoRef.current){
              videoRef.current.pause();
                videoRef.current.currentTime = 0;
            }
            }}
          />
          {isPlaying ? (
            <Pause sx={{ fill: "white" }} />
          ) : (
            <PlayArrow sx={{ fill: "white" }} />
          )}
        </IconButton>
      </Stack>
    </Paper>
  );
}
