import { Stack } from "@mui/material";
import React from "react";
import SoundCard from "./SoundCard";

const SoundCardsGrid = () => {
  const soundsCardsArray = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  ];

  return (
    <Stack
      flexDirection={"row"}
      alignItems={"center"}
      justifyContent={"space-between"}
      flexWrap={"wrap"}
      gap={1}
     padding={2}
    >
      {soundsCardsArray.map((e,i)=><SoundCard key={i}/>)}
    </Stack>
  );
};

export default SoundCardsGrid;
