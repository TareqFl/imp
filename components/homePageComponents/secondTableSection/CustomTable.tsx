"use client";
import { RestartAlt } from "@mui/icons-material";
import { Box, Button, Container, Paper, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import SoundCardsGrid from "./SoundCardsGrid";
import CustomRadioButton from "./CustomRadioButton";
import FilterButton from "@/components/menuButtons/FilterButton";
import LanguageButton from "@/components/menuButtons/LanguageButton";
import { IFilter, ILang, TFilterHuman, TVoiceCategories } from "@/const";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { filterSoundCards, resetFilter } from "@/redux/reducers";

const CustomTable = () => {
  const dispatch = useAppDispatch();
  const { allCards } = useAppSelector((state) => state.soundCards);

  const initialState: IFilter = {
    filterHuman: "All",
    filterLanguage: { lang: "All", code: "All Languages" },
    filterCategories: "All",
    resetAllFilters: false,
  };

  const [filtering, setFiltering] = useState<IFilter>(initialState);
  const {
    filterHuman,
    filterLanguage: { code, lang },
    filterCategories,
    resetAllFilters,
  } = filtering;

  const handleResetFilter = () => {
    dispatch(resetFilter());
    setFiltering({
      filterHuman: "All",
      filterLanguage: { lang: "All", code: "All Languages" },
      filterCategories: "All",
      resetAllFilters: !resetAllFilters,
    });
  };

  const handleSexFilter = (filterHuman: TFilterHuman) => {
    setFiltering((prev) => ({ ...prev, filterHuman }));
  };

  const handleCategoriesFilter = (filterCategories: TVoiceCategories) => {
    setFiltering((prev) => ({ ...prev, filterCategories }));
  };

  useEffect(() => {
    if (filterHuman === "All" && lang === "All" && filterCategories === "All") {
      dispatch(resetFilter());
    } else {
      const newCardsFilter = allCards.filter((card) => {
        if (
          filterHuman === "All" &&
          lang !== "All" &&
          filterCategories !== "All"
        ) {
          return card.lang === lang && card.category === filterCategories;
        } else if (
          filterHuman === "All" &&
          lang === "All" &&
          filterCategories !== "All"
        ) {
          return card.category === filterCategories;
        } else if (
          filterHuman === "All" &&
          lang !== "All" &&
          filterCategories === "All"
        ) {
          return card.lang === lang;
        } else if (filterHuman === "Female") {
          return (
            card.human === "Female" &&
            (lang === "All" || card.lang === lang) &&
            (filterCategories === "All" || card.category === filterCategories)
          );
        } else if (filterHuman === "Male") {
          return (
            card.human === "Male" &&
            (lang === "All" || card.lang === lang) &&
            (filterCategories === "All" || card.category === filterCategories)
          );
        }
      });
      dispatch(filterSoundCards(newCardsFilter));
    }
  }, [filtering, allCards, filterHuman, lang, filterCategories]);

  return (
    <Container maxWidth={"md"}>
      <Paper
        variant="outlined"
        sx={{
          padding: 2,
          border: "1px solid rgba(0,0,0,0.1)",
          borderRadius: 4,
          backgroundColor: "rgb(249,249,249)",
        }}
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
            gap={1}
          >
            <CustomRadioButton
              name="All"
              text="All"
              onClick={handleSexFilter}
              selectedValue={filterHuman}
            />
            <CustomRadioButton
              name="Male"
              text="Male"
              onClick={handleSexFilter}
              selectedValue={filterHuman}
            />
            <CustomRadioButton
              name="Female"
              text="Female"
              onClick={handleSexFilter}
              selectedValue={filterHuman}
            />
            {/* <LanguageButton
              filterLanguage={{ lang, code }}
              languagePicker={(filterLanguage: ILang) =>
                setFiltering((prev) => ({ ...prev, filterLanguage }))
              }
            /> */}
          </Stack>
          {/* <FilterButton
            onFiltering={handleCategoriesFilter}
            resetAllFilters={resetAllFilters}
          /> */}
          {/* <Button
            variant="outlined"
            startIcon={<RestartAlt />}
            onClick={handleResetFilter}
          >
            Reset Filter
          </Button> */}
        </Stack>
        {/* End of Filtering Buttons */}

        {/* Sound Cards Grid */}
        <Box sx={{ height: 400, overflowY: "auto", flex: 1 }}>
          <SoundCardsGrid />
        </Box>
      </Paper>
    </Container>
  );
};

export default CustomTable;
