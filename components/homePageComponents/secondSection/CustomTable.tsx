"use client";
import { RestartAlt } from "@mui/icons-material";
import { Box, Button, Paper, Stack } from "@mui/material";
import React from "react";
import SoundCardsGrid from "./SoundCardsGrid";
import CustomRadioButton from "./CustomRadioButton";
import FilterButton from "@/components/menuButtons/FilterButton";
import LanguageButton from "@/components/menuButtons/LanguageButton";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { filterDummyCards, genDummyCards, resetFilter } from "@/redux/reducers";
import { ILang, TFilterSex, TVoiceCategories } from "@/components/drawer/const";

const CustomTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const { filtered, initialShuffle } = useAppSelector(
    (state) => state.dummyCards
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
  const [filtering, setFiltering] = React.useState<IFilter>(initialState);
  const { filterSex, filterLanguage, filterCategories, resetAllFilters } =
    filtering;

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

  React.useEffect(() => {
    dispatch(genDummyCards());
  }, []);

  React.useEffect(() => {
    (() => {
      if (
        filterSex === "All" &&
        filterLanguage.lang === "All" &&
        filterCategories === "All"
      ) {
        return;
      } else {
        const newCardsFilter = initialShuffle.filter((card) => {
          if (
            filterSex === "All" &&
            filterLanguage.lang !== "All" &&
            filterCategories !== "All"
          ) {
            return (
              card.lang === filterLanguage.lang &&
              card.category === filterCategories
            );
          } else if (
            filterSex === "All" &&
            filterLanguage.lang === "All" &&
            filterCategories !== "All"
          ) {
            return card.category === filterCategories;
          } else if (
            filterSex === "All" &&
            filterLanguage.lang !== "All" &&
            filterCategories === "All"
          ) {
            return card.lang === filterLanguage.lang;
          } else if (filterSex === "Female") {
            return (
              card.sex === "Female" &&
              (filterLanguage.lang === "All" || card.lang === filterLanguage.lang) &&
              (filterCategories === "All" || card.category === filterCategories)
            );
          } else if (filterSex === "Male") {
            return (
              card.sex === "Male" &&
              (filterLanguage.lang === "All" || card.lang === filterLanguage.lang) &&
              (filterCategories === "All" || card.category === filterCategories)
            );
          }
        });
        dispatch(filterDummyCards(newCardsFilter));
      }
    })();
  }, [filtering]);
  

  return (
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
            filterLanguage={filterLanguage}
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
        <SoundCardsGrid soundsCardsArray={filtered} />
      </Box>
    </Paper>
  );
};

export default CustomTable;
