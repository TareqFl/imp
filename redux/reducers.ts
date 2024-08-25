import {
  Data,
  ICLIENTS,
  SNackBar,
  SOUNDCARDS,
  TeamMember,
  TRequestedText,
  TTEAM_VIEWER,
  UserType,
} from "@/const";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const soundCardsSlice = createSlice({
  name: "SoundCards",
  initialState: {
    initialShuffle: [] as SOUNDCARDS,
    filteredSoundCards: [] as SOUNDCARDS,
  },
  reducers: {
    GenSoundCards: (state, action: PayloadAction<SOUNDCARDS>) => {
      const initialShuffle = action.payload;
      state = { ...state, initialShuffle };
      return state;
    },

    filterSoundCards: (state, action: PayloadAction<SOUNDCARDS>) => {
      const filteredSoundCards = action.payload;
      state = { ...state, filteredSoundCards };
      return state;
    },
    resetFilter: (state) => {
      const { initialShuffle } = state;
      state = { ...state, filteredSoundCards: initialShuffle };
      return state;
    },
  },
});
export const { GenSoundCards, filterSoundCards, resetFilter } =
  soundCardsSlice.actions;
export const soundCards = soundCardsSlice.reducer;

const teamSlice = createSlice({
  name: "Team",
  initialState: [] as Array<TeamMember>,
  reducers: {
    setTeam: (state, action: PayloadAction<Array<TeamMember>>) => {
      state = action.payload;
      return state;
    },
  },
});
export const { setTeam } = teamSlice.actions;
export const team = teamSlice.reducer;

const clientsRequestsSlice = createSlice({
  name: "ClientsRequests",
  initialState: [] as Array<Data>,
  reducers: {
    setClientsRequests: (state, action: PayloadAction<Array<Data>>) => {
      state = action.payload;
      return state;
    },
  },
});

export const { setClientsRequests } = clientsRequestsSlice.actions;
export const clientsRequests = clientsRequestsSlice.reducer;

const requestedTextSlice = createSlice({
  name: "RequestedText",
  initialState: {
    client: "",
    text: "",
    // human: null,
    // language: null,
    note: "",
    theme: "",
    progress: "Pending",
    audio: "",
    audioId: "",
    date: "",
  } as TRequestedText,
  reducers: {
    setRequestedText: (state, action: PayloadAction<TRequestedText>) => {
      state = action.payload;
      return state;
    },
    resetRequestedText: (state) => {
      state = {
        client: "",
        text: "",
        // human: null,
        // language: null,
        note: "",
        theme: "",
        progress: "Pending",
        date: "",
        audio: "",
        audioId: "",
      };
      return state;
    },
  },
});
export const { setRequestedText, resetRequestedText } =
  requestedTextSlice.actions;
export const requestedText = requestedTextSlice.reducer;

const userSlice = createSlice({
  name: "User",
  initialState: null as null | UserType,
  reducers: {
    signInUser: (state, action: PayloadAction<UserType | null>) => {
      state = action.payload;
      return state;
    },
    signOutUser: (state) => {
      state = null;
      return state;
    },
  },
});
export const { signInUser, signOutUser } = userSlice.actions;
export const user = userSlice.reducer;

const modeSlice = createSlice({
  name: "Mode",
  initialState: false,
  reducers: {
    changeTheme: (state) => {
      state = !state;
      return state;
    },
  },
});
export const { changeTheme } = modeSlice.actions;
export const mode = modeSlice.reducer;

const teamViewerSlice = createSlice({
  name: "teamViewer",
  initialState: "team" as TTEAM_VIEWER,
  reducers: {
    setTeamViewer: (state, action: PayloadAction<TTEAM_VIEWER>) => {
      state = action.payload;
      return state;
    },
  },
});

export const { setTeamViewer } = teamViewerSlice.actions;
export const teamViewer = teamViewerSlice.reducer;

const snackBarSlice = createSlice({
  name: "SnackBar",
  initialState: {
    message: "",
  } as SNackBar,
  reducers: {
    setSnackBar: (state, action: PayloadAction<SNackBar>) => {
      const { payload } = action;
      const { message, ...rest } = payload;
      state = payload;

      toast(message, rest);

      return state;
    },
  },
});
export const { setSnackBar } = snackBarSlice.actions;
export const snackBarReducer = snackBarSlice.reducer;

const allClientsSlice = createSlice({
  name: "Clients",
  initialState: [] as Array<ICLIENTS>,
  reducers: {
    setClients: (state, action: PayloadAction<Array<ICLIENTS>>) => {
      const { payload } = action;
      state = payload;
      return state;
    },
  },
});

export const { setClients } = allClientsSlice.actions;
export const clients = allClientsSlice.reducer;

const audioPlayerSlice = createSlice({
  name: "audioPlayer",
  initialState: {
    audioId: "",
    audioLink: "",
    isPlaying: false,
    isLoading: true,
  },
  reducers: {
    setAudioId: (state, action: PayloadAction<string>) => {
      const { payload } = action;
      state.audioId = payload;
    },
    setAudioLink: (state, action: PayloadAction<string>) => {
      const { payload } = action;
      state.audioLink = payload;
    },
    setIsPlaying: (state, action: PayloadAction<boolean>) => {
      const { payload } = action;
      state.isPlaying = payload;
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      const { payload } = action;
      state.isLoading = payload;
    },
  },
});

export const { setAudioLink, setIsLoading, setIsPlaying, setAudioId } =
  audioPlayerSlice.actions;
export const audioPlayer = audioPlayerSlice.reducer;
