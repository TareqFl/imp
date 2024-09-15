import * as React from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { useAppSelector } from "@/redux/hooks";
import RequestedSoundCard from "./RequestedSoundCard";
import { Paper, Typography } from "@mui/material";

export default function SoundCardList() {
  const { audiosSelected } = useAppSelector(
    (state) => state.requestedVoiceOver
  );

  if (audiosSelected.length < 1) {
    return (
      <Paper variant="outlined">
        <ImageList
          sx={{
            width: 525,
            height: 225,
            alignItems: "center",
            justifyContent: "center",
          }}
          cols={2}
          rowHeight={120}
        >
          <Typography ml={"auto"}>Select A Voice Card</Typography>
        </ImageList>
      </Paper>
    );
  }

  return (
    <Paper variant="outlined">
      <ImageList sx={{ width: 525, height: 225 }} cols={2} rowHeight={120}>
        {audiosSelected.map((item, idx) => {
          return (
            <ImageListItem key={idx}>
              <RequestedSoundCard {...item} />
            </ImageListItem>
          );
        })}
      </ImageList>
    </Paper>
  );
}
