import * as React from "react";
import Typography from "@mui/material/Typography";
import { IconButton, Paper, Stack } from "@mui/material";
import { PlayArrow } from "@mui/icons-material";
import Image from "next/image";

export default function ActionAreaCard({ index }: { index: number }) {
  const [hoverMe, setHoverMe] = React.useState(false);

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
        src={`/people/i${index}.avif`}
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
        <Typography color={"white"}>Person {index}</Typography>
        <IconButton>
          <PlayArrow sx={{ fill: "white" }} />
        </IconButton>
      </Stack>
    </Paper>
  );
}
