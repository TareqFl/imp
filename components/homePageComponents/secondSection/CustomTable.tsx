"use client";
import { RestartAlt } from "@mui/icons-material";
import { Box, Button, Paper, Stack } from "@mui/material";
import React from "react";
import SoundCardsGrid from "./SoundCardsGrid";
import CustomRadioButton from "./CustomRadioButton";
import { RadioName } from "./secondSectionTypes";
import FilterButton from "@/components/menuButtons/FilterButton";
import LanguageButton from "@/components/menuButtons/LanguageButton";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { generateDummyCards, shuffleArray } from "@/components/drawer/const";
import { genDummyCards } from "@/redux/reducers";

const CustomTable: React.FC = () => {
  const [selectedValue, setSelectedValue] = React.useState<RadioName>("All");

  const dispatch = useAppDispatch();
  const soundsCardsArray = useAppSelector((state) => state.dummyCards);
  React.useEffect(() => {
    const card_shuffler = shuffleArray(generateDummyCards());
    dispatch(genDummyCards(card_shuffler));
  }, []);
  return (
    <Paper
      variant="outlined"
      sx={{ padding: 2, border: "1px solid rgba(0,0,0,0.1)", borderRadius: 4 }}
    >
      <Stack
        flexDirection={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        gap={1}
      >
        <Stack
          flexDirection={"row"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <CustomRadioButton
            name="All"
            text="All"
            onClick={(e: RadioName) => {
              setSelectedValue(e);
            }}
            selectedValue={selectedValue}
          />
          <CustomRadioButton
            name="Male"
            text="Male"
            onClick={(e: RadioName) => {
              setSelectedValue(e);
            }}
            selectedValue={selectedValue}
          />
          <CustomRadioButton
            name="Female"
            text="Female"
            onClick={(e: RadioName) => {
              setSelectedValue(e);
            }}
            selectedValue={selectedValue}
          />
          <LanguageButton />
        </Stack>
        <FilterButton />
        <Button variant="outlined" startIcon={<RestartAlt />}>
          Reset Filter
        </Button>
      </Stack>
      {/* End of Filtering Buttons */}

      {/* Sound Cards Grid */}
      <Box sx={{ maxHeight: 400, overflowY: "auto", flex: 1 }}>
        <SoundCardsGrid soundsCardsArray={soundsCardsArray} />
      </Box>
    </Paper>
  );
};

export default CustomTable;
