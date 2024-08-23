import { Stack } from "@mui/material";
import React from "react";
import SoundCard from "../../soundCards/SoundCard";

import { useAppSelector } from "@/redux/hooks";

const SoundCardsGrid = () => {
  const { filteredSoundCards } = useAppSelector((state) => state.soundCards);
  return (
    <Stack
      flexDirection={"row"}
      alignItems={"center"}
      justifyContent={"space-between"}
      flexWrap={"wrap"}
      gap={1}
      padding={2}
    >
      {filteredSoundCards.map((e, i) => (
        <SoundCard {...e} key={i} />
      ))}
    </Stack>
  );
};

export default SoundCardsGrid;
