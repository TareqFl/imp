"use client";
import ThemeModeProvider from "@/components/CustomThemeProvider";
import {
  DummyCard,
  generateDummyCards,
  shuffleArray,
} from "@/components/drawer/const";
import { createContext, useContext, useEffect, useReducer } from "react";

const LIGHT_DARK = "LIGHT_DARK";
const GENERATE_SOUNDCARDS = "GENERATE_SOUNDCARDS";
const FILTER_SOUNDCARDS = "FILTER_SOUNDCARDS";
const RESET_FILTER = "RESET_FILTER";

export type ThemeMode = boolean;

export type AppState = {
  mode: ThemeMode;
  initialShuffle: Array<DummyCard>;
  filteredSoundCards: Array<DummyCard>;
};

const initialState: AppState = {
  mode: false as ThemeMode,
  initialShuffle: [] as Array<DummyCard>,
  filteredSoundCards: [] as Array<DummyCard>,
};

// type Action =
//   | { type: typeof LIGHT_DARK }
//   | { type: typeof GENERATE_SOUNDCARDS; payload: Array<DummyCard> }
//   | { type: typeof FILTER_SOUNDCARDS; payload: Array<DummyCard> }
//   | { type: typeof RESET_FILTER };

function reducer(state: AppState, action: any): AppState {
  const { payload, type } = action;

  switch (type) {
    case LIGHT_DARK:
      return { ...state, mode: !state.mode };

    case GENERATE_SOUNDCARDS:
      return { ...state, initialShuffle: payload, filteredSoundCards: payload };

    case FILTER_SOUNDCARDS:
      return { ...state, filteredSoundCards: payload };

    case RESET_FILTER:
      return { ...state, filteredSoundCards: state.initialShuffle };

    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  changeTheme: () => void;
  resetFilter: () => void;
  genDummyCards: (arg: { value: Array<DummyCard> }) => Promise<void>;
  filterSoundCards: (payload: Array<DummyCard>) => void;
}>({
  state: initialState,
  changeTheme: () => {},
  resetFilter: () => {},
  genDummyCards: async () => {},
  filterSoundCards: () => {},
});

export function ContextWrapper({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => await genDummyCards())();
  }, []);

  function changeTheme() {
    dispatch({
      type: LIGHT_DARK,
    });
  }
  function resetFilter() {
    dispatch({
      type: RESET_FILTER,
    });
  }

  async function genDummyCards() {
    const genNewCards = await generateDummyCards();
    const initialShuffle = await shuffleArray(genNewCards);

    dispatch({
      type: GENERATE_SOUNDCARDS,
      payload: initialShuffle,
    });
  }
  function filterSoundCards(payload: Array<DummyCard>) {
    dispatch({
      type: FILTER_SOUNDCARDS,
      payload,
    });
  }

  return (
    <AppContext.Provider
      value={{
        state,
        changeTheme,
        resetFilter,
        genDummyCards,
        filterSoundCards,
      }}
    >
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
