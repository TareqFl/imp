import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea, IconButton, Stack } from "@mui/material";
import { PlayArrow } from "@mui/icons-material";

export default function ActionAreaCard({ index }: { index: number }) {
  const [hoverMe, setHoverMe] = React.useState(false);

  return (
    <Card
      sx={{
        maxWidth: 175,
        overflow: "hidden",
        borderRadius: 8,
        minHeight:index === 2? 200: index === 4? 200:index=== 6 ? 200:250,
        mt:index === 4? 0: index === 5 ? -6: index === 6? 0:0,
      }}
      onMouseEnter={() => setHoverMe(true)}
      onMouseLeave={() => setHoverMe(false)}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height={ index === 2? '200': index === 4? '200':index=== 6 ? '200':'250'}
          image={`/people/i${index}.avif`}
          alt="green iguana"
        />
        <CardContent
          sx={{
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            position: "absolute",
            bottom: hoverMe ? 0 : -10,
            left: 0,
            right: 0,
            borderTopRightRadius:10,
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
            transition: ".15s",
          }}
        >
          <Stack
            flexDirection={"row"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Typography color={"white"}>Person {index}</Typography>
            <IconButton>
              <PlayArrow sx={{ fill: "white" }} />
            </IconButton>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
