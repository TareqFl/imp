import { SOUNDCARDS } from "@/const";
import { Stack } from "@mui/material";
import TeamSoundCard from "../../Cards/TeamSoundCard";
import React from "react";

const CardTableViewer = ({
  soundCardsSelected,
  id,
}: {
  soundCardsSelected: SOUNDCARDS;
  id: string;
}) => {
  return (
    <Stack
      flexDirection={"row"}
      flexWrap={"wrap"}
      alignItems={"center"}
      justifyContent={"center"}
      gap={4}
      maxHeight={400}
      overflow={"auto"}
    >
      {soundCardsSelected.map((item, idx) => {
        return <TeamSoundCard key={idx} {...item} disabled />;
      })}
    </Stack>
  );
};

export default CardTableViewer;
