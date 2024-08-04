"use client";
import ThemeModeProvider from "@/components/CustomThemeProvider";
import {
  AppState,
  Data,
  generateDummyCards,
  shuffleArray,
  SOUNDCARDS,
  TeamMember,
  ThemeMode,
  TRequestedText,
  TTEAM_VIEWER,
} from "@/const";
import { auth, db } from "@/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { collection, onSnapshot, Timestamp } from "firebase/firestore";
import { createContext, useContext, useEffect, useReducer } from "react";

const LIGHT_DARK = "LIGHT_DARK";
const GENERATE_SOUNDCARDS = "GENERATE_SOUNDCARDS";
const FILTER_SOUNDCARDS = "FILTER_SOUNDCARDS";
const RESET_FILTER = "RESET_FILTER";
const TEAM_VIEWER = "TEAM_VIEWER";
const SIGN_IN_USER = "SIGN_IN_USER";
const SIGN_OUT_USER = "SIGN_OUT_USER";
const REQUESTED_TEXT = "REQUESTED_TEXT";
const GET_CLIENTS_REQUESTS = "GET_CLIENTS_REQUESTS";
const TEAM_MEMBER = "TEAM_MEMBER";
const initialState: AppState = {
  mode: false as ThemeMode,
  initialShuffle: [] as SOUNDCARDS,
  filteredSoundCards: [] as SOUNDCARDS,
  teamViewer: "team",
  user: null,
  requestedText: {
    text: "",
    team: "",
    theme: "",
    category: "Happy",
    client: "",
    language: "",
    note: "",
    progress: "Pending",
    date: Timestamp.now(),
  },
  clientsRequests: [],
  team: [] as Array<TeamMember>,
};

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

    case REQUESTED_TEXT:
      return { ...state, requestedText: payload };
    case GET_CLIENTS_REQUESTS:
      return { ...state, clientsRequests: payload };
    case TEAM_MEMBER:
      return { ...state, team: payload };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  changeTheme: () => void;
  resetFilter: () => void;
  genDummyCards: (arg: { value: SOUNDCARDS }) => Promise<void>;
  filterSoundCards: (payload: SOUNDCARDS) => void;
  setTeamViewer: (payload: TTEAM_VIEWER) => void;
  signInUser: (payload: User) => void;
  signOutUser: () => void;
  setRequestedText: (payload: TRequestedText) => void;
  setClientsRequests: (payload: Array<Data>) => void;
  setTeam: (payload: Array<TeamMember>) => void;
}>({
  state: initialState,
  changeTheme: () => {},
  resetFilter: () => {},
  genDummyCards: async () => {},
  filterSoundCards: () => {},
  setTeamViewer: () => {},
  signInUser: () => {},
  signOutUser: () => {},
  setRequestedText: () => {},
  setClientsRequests: () => {},
  setTeam: () => {},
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
  function filterSoundCards(payload: SOUNDCARDS) {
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

  function setRequestedText(payload: TRequestedText) {
    dispatch({
      type: REQUESTED_TEXT,
      payload,
    });
  }

  function setClientsRequests(payload: Array<Data>) {
    dispatch({
      type: GET_CLIENTS_REQUESTS,
      payload,
    });
  }
  function setTeam(payload: Array<TeamMember>) {
    dispatch({
      type: TEAM_MEMBER,
      payload,
    });
  }

  useEffect(() => {
    (async () => {
      await genDummyCards();
      onSnapshot(collection(db, "requests"), (docs) => {
        let newDocs = [] as Array<Data>;
        docs.forEach((doc) => {
          const newDock = doc.data() as Data;
          newDocs.push({
            client: newDock.client,
            category: newDock.category,
            language: newDock.language,
            note: newDock.note,
            progress: newDock.progress,
            team: newDock.team,
            text: newDock.text,
            date:
              newDock.date instanceof Timestamp
                ? newDock.date
                : Timestamp.fromDate(new Date(newDock.date)),
          });
        });
        setClientsRequests(newDocs);
      });
      onSnapshot(collection(db, "team"), (docs) => {
        let team = [] as Array<TeamMember>;
        docs.forEach((doc) => {
          const { email, isAdmin, isTeam, user, sex } =
            doc.data() as TeamMember;
          team.push({
            email,
            isAdmin,
            isTeam,
            user,
            sex,
          } as TeamMember);
        });
        setTeam(team);
      });
    })();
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
        setRequestedText,
        setClientsRequests,
        setTeam,
      }}
    >
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
