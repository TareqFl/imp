import {
  DummyCard,
  generateDummyCards,
  TVoiceCategories,
} from "@/components/drawer/const";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "ThemeMode",
  initialState: false,
  reducers: {
    changetheme: (state, action: PayloadAction<boolean>) => {
      state = action.payload;
      return state;
    },
  },
});

export const { changetheme } = themeSlice.actions;
export const themeMode = themeSlice.reducer;

const dummyCardsSlice = createSlice({
  name: "DummyCards",
  initialState: [] as Array<DummyCard>,
  reducers: {
    resetFilter: (state) => {
      state = generateDummyCards();
      return state;
    },
    genDummyCards: (state, action: PayloadAction<Array<DummyCard>>) => {
      state = action.payload;
      return state;
    },
    filterDummyCards: (state, action: PayloadAction<Array<DummyCard>>) => {
      state = action.payload;
      return state;
    },
  },
});

export const { resetFilter, genDummyCards,filterDummyCards } = dummyCardsSlice.actions;
export const dummyCards = dummyCardsSlice.reducer;
