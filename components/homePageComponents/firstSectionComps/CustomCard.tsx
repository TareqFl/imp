import * as React from "react";
import Typography from "@mui/material/Typography";
import { IconButton, Paper, Stack } from "@mui/material";
import { Pause, PlayArrow } from "@mui/icons-material";
import Image from "next/image";

export default function CustomCard({ index, data }: any) {
  const [hoverMe, setHoverMe] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);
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
    <Paper
      sx={{
        position: "relative",
        maxWidth: 175,
        overflow: "hidden",
        borderRadius: 8,
        minHeight:
          index === 2 ? 200 : index === 4 ? 200 : index === 6 ? 200 : 250,
        mt: index === 4 ? 0 : index === 5 ? -6 : index === 6 ? 0 : 0,
      }}
      onMouseEnter={() => setHoverMe(true)}
      onMouseLeave={() => setHoverMe(false)}
    >
      <Image
        width={200}
        height={index === 2 ? 200 : index === 4 ? 200 : index === 6 ? 200 : 250}
        // src={`/people/i${index}.avif`}
        src={data.imageUrl}
        alt="green iguana"
        style={{
          display: "block",
          objectFit: "cover",
        }}
      />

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
          <audio ref={audioRef} src={data.src}/>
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
