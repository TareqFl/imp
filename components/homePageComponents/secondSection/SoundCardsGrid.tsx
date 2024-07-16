import { Stack } from "@mui/material";
import React from "react";
import SoundCard from "./SoundCard";
import { DummyCard } from "@/components/drawer/const";

const SoundCardsGrid = ({
  soundsCardsArray,
}: {
  soundsCardsArray: Array<DummyCard>;
}) => {
  return (
    <Stack
      flexDirection={"row"}
      alignItems={"center"}
      justifyContent={"space-between"}
      flexWrap={"wrap"}
      gap={1}
      padding={2}
    >
      {soundsCardsArray.map((e, i) => (
        <SoundCard {...e} key={i} />
      ))}
    </Stack>
  );
};

export default SoundCardsGrid;
