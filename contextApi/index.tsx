"use client";
import ThemeModeProvider from "@/components/CustomThemeProvider";
import {
  DummyCard,
  DummyCards,
  generateDummyCards,
  shuffleArray,
} from "@/const";
import { app, auth } from "@/firebase";
import {  onAuthStateChanged, signOut, User } from "firebase/auth";
import { createContext, useContext, useEffect, useReducer } from "react";

const LIGHT_DARK = "LIGHT_DARK";
const GENERATE_SOUNDCARDS = "GENERATE_SOUNDCARDS";
const FILTER_SOUNDCARDS = "FILTER_SOUNDCARDS";
const RESET_FILTER = "RESET_FILTER";
const TEAM_VIEWER = "TEAM_VIEWER";
const SIGN_IN_USER = "SIGN_IN_USER";
const SIGN_OUT_USER = "SIGN_OUT_USER";

export type ThemeMode = boolean;
type TTEAM_VIEWER = "team" | "soundCard";

export type AppState = {
  mode: ThemeMode;
  initialShuffle: DummyCards;
  filteredSoundCards: DummyCards;
  teamViewer: TTEAM_VIEWER;
  user: User | null;
};

const initialState: AppState = {
  mode: false as ThemeMode,
  initialShuffle: [] as DummyCards,
  filteredSoundCards: [] as DummyCards,
  teamViewer: "team",
  user: null,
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

    case SIGN_IN_USER:
      return { ...state, user: payload };

    case SIGN_OUT_USER:
      return { ...state, user: null };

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
  signInUser: (payload: User) => void;
  signOutUser: () => void;
}>({
  state: initialState,
  changeTheme: () => {},
  resetFilter: () => {},
  genDummyCards: async () => {},
  filterSoundCards: () => {},
  setTeamViewer: () => {},
  signInUser: () => {},
  signOutUser: () => {},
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

  function signInUser(payload: User) {
    dispatch({
      type: SIGN_IN_USER,
      payload,
    });
  }
  async function signOutUser() {
    await signOut(auth);

    dispatch({
      type: SIGN_OUT_USER,
    });
  }

  useEffect(() => {
    (async () => await genDummyCards())();


    onAuthStateChanged(auth, (user) => {
      if (user) {
        signInUser(user);
      }
    });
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
        signInUser,
        signOutUser,
      }}
    >
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
