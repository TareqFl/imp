import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  DummyCard,
  generateDummyCards,
  shuffleArray,
} from "@/components/drawer/const";

const themeSlice = createSlice({
  name: "ThemeMode",
  initialState: false,
  reducers: {
    changetheme: (state, action: PayloadAction<boolean>) => action.payload,
  },
});

export const { changetheme } = themeSlice.actions;
export const themeMode = themeSlice.reducer;

const dummyCardsSlice = createSlice({
  name: "DummyCards",
  initialState: {
    initialShuffle: [] as Array<DummyCard>,
    filtered: [] as Array<DummyCard>,
  },
  reducers: {
    resetFilter: (state) => {
      return { ...state, filtered: state.initialShuffle };
    },
    genDummyCards: (state) => {
      const initialShuffle = shuffleArray(generateDummyCards());
      return { filtered: initialShuffle, initialShuffle };
    },
    filterDummyCards: (state, action: PayloadAction<Array<DummyCard>>) => {
      return { ...state, filtered: action.payload };
    },
  },
});

export const { resetFilter, genDummyCards, filterDummyCards } =
  dummyCardsSlice.actions;
export const dummyCards = dummyCardsSlice.reducer;
