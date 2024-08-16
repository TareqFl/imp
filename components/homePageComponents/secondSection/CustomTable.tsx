"use client";
import { RestartAlt } from "@mui/icons-material";
import { Box, Button, Container, Paper, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import SoundCardsGrid from "./SoundCardsGrid";
import CustomRadioButton from "./CustomRadioButton";
import FilterButton from "@/components/menuButtons/FilterButton";
import LanguageButton from "@/components/menuButtons/LanguageButton";
import { ILang, TFilterSex, TVoiceCategories } from "@/const";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { filterSoundCards, resetFilter } from "@/redux/reducers";

const CustomTable = () => {

  const dispatch = useAppDispatch();
  const { filteredSoundCards, initialShuffle } = useAppSelector(
    (state) => state.soundCards
  );

  interface IFilter {
    filterSex: TFilterSex;
    filterLanguage: ILang;
    filterCategories: TVoiceCategories;
    resetAllFilters: boolean;
  }

  const initialState: IFilter = {
    filterSex: "All",
    filterLanguage: { lang: "All", code: "All Languages" },
    filterCategories: "All",
    resetAllFilters: false,
  };

  const [filtering, setFiltering] = useState<IFilter>(initialState);
  const {
    filterSex,
    filterLanguage: { code, lang },
    filterCategories,
    resetAllFilters,
  } = filtering;

  const handleResetFilter = () => {
    dispatch(resetFilter());
    setFiltering({
      filterSex: "All",
      filterLanguage: { lang: "All", code: "All Languages" },
      filterCategories: "All",
      resetAllFilters: !resetAllFilters,
    });
  };

  const handleSexFilter = (filterSex: TFilterSex) => {
    setFiltering((prev) => ({ ...prev, filterSex }));
  };

  const handleCategoriesFilter = (filterCategories: TVoiceCategories) => {
    setFiltering((prev) => ({ ...prev, filterCategories }));
  };

  useEffect(() => {
    if (filterSex === "All" && lang === "All" && filterCategories === "All") {
      dispatch(resetFilter());
    } else {
      const newCardsFilter = initialShuffle.filter((card) => {
        if (
          filterSex === "All" &&
          lang !== "All" &&
          filterCategories !== "All"
        ) {
          return card.lang === lang && card.category === filterCategories;
        } else if (
          filterSex === "All" &&
          lang === "All" &&
          filterCategories !== "All"
        ) {
          return card.category === filterCategories;
        } else if (
          filterSex === "All" &&
          lang !== "All" &&
          filterCategories === "All"
        ) {
          return card.lang === lang;
        } else if (filterSex === "Female") {
          return (
            card.sex === "Female" &&
            (lang === "All" || card.lang === lang) &&
            (filterCategories === "All" || card.category === filterCategories)
          );
        } else if (filterSex === "Male") {
          return (
            card.sex === "Male" &&
            (lang === "All" || card.lang === lang) &&
            (filterCategories === "All" || card.category === filterCategories)
          );
        }
      });
      dispatch(filterSoundCards(newCardsFilter));
    }
  }, [filtering, initialShuffle, filterSex, lang, filterCategories]);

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
          >
            <CustomRadioButton
              name="All"
              text="All"
              onClick={handleSexFilter}
              selectedValue={filterSex}
            />
            <CustomRadioButton
              name="Male"
              text="Male"
              onClick={handleSexFilter}
              selectedValue={filterSex}
            />
            <CustomRadioButton
              name="Female"
              text="Female"
              onClick={handleSexFilter}
              selectedValue={filterSex}
            />
            <LanguageButton
              filterLanguage={{ lang, code }}
              languagePicker={(filterLanguage: ILang) =>
                setFiltering((prev) => ({ ...prev, filterLanguage }))
              }
            />
          </Stack>
          <FilterButton
            onFiltering={handleCategoriesFilter}
            resetAllFilters={resetAllFilters}
          />
          <Button
            variant="outlined"
            startIcon={<RestartAlt />}
            onClick={handleResetFilter}
          >
            Reset Filter
          </Button>
        </Stack>
        {/* End of Filtering Buttons */}

        {/* Sound Cards Grid */}
        <Box sx={{ height: 400, overflowY: "auto", flex: 1 }}>
          <SoundCardsGrid soundsCardsArray={filteredSoundCards} />
        </Box>
      </Paper>
    </Container>
  );
};

export default CustomTable;
