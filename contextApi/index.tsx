"use client";
import ThemeModeProvider from "@/components/CustomThemeProvider";
import {
  DummyCard,
  DummyCards,
  generateDummyCards,
  shuffleArray,
} from "@/const";
import { createContext, useContext, useEffect, useReducer } from "react";

const LIGHT_DARK = "LIGHT_DARK";
const GENERATE_SOUNDCARDS = "GENERATE_SOUNDCARDS";
const FILTER_SOUNDCARDS = "FILTER_SOUNDCARDS";
const RESET_FILTER = "RESET_FILTER";
const TEAM_VIEWER = "TEAM_VIEWER";

export type ThemeMode = boolean;
type TTEAM_VIEWER = "team" | "soundCard";

export type AppState = {
  mode: ThemeMode;
  initialShuffle: DummyCards;
  filteredSoundCards: DummyCards;
  teamViewer: TTEAM_VIEWER;
};

const initialState: AppState = {
  mode: false as ThemeMode,
  initialShuffle: [] as DummyCards,
  filteredSoundCards: [] as DummyCards,
  teamViewer: "team",
};

// type Action =
//   | { type: typeof LIGHT_DARK }
//   | { type: typeof GENERATE_SOUNDCARDS; payload: DummyCards }
//   | { type: typeof FILTER_SOUNDCARDS; payload: DummyCards }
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
    case TEAM_VIEWER:
      return { ...state, teamViewer: payload };

    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  changeTheme: () => void;
  resetFilter: () => void;
  genDummyCards: (arg: { value: DummyCards }) => Promise<void>;
  filterSoundCards: (payload: DummyCards) => void;
  setTeamViewer: (payload: TTEAM_VIEWER) => void;
}>({
  state: initialState,
  changeTheme: () => {},
  resetFilter: () => {},
  genDummyCards: async () => {},
  filterSoundCards: () => {},
  setTeamViewer: () => {},
});

export function ContextWrapper({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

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
  function filterSoundCards(payload: DummyCards) {
    dispatch({
      type: FILTER_SOUNDCARDS,
      payload,
    });
  }

  function setTeamViewer(payload: TTEAM_VIEWER) {
    dispatch({
      type: TEAM_VIEWER,
      payload,
    });
  }

  useEffect(() => {
    (async () => await genDummyCards())();
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        changeTheme,
        resetFilter,
        genDummyCards,
        filterSoundCards,
        setTeamViewer,
      }}
    >
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
