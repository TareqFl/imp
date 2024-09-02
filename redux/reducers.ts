import {
  Data,
  ICLIENTS,
  IPanelModal,
  RecieveRequestedText,
  SOUNDCARDS,
  TeamMember,
  TRequestedText,
  TTEAM_VIEWER,
  UserType,
} from "@/const";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const soundCardsSlice = createSlice({
  name: "SoundCards",
  initialState: {
    allCards: [] as SOUNDCARDS,
    filteredSoundCards: [] as SOUNDCARDS,
  },
  reducers: {
    GenSoundCards: (state, action: PayloadAction<SOUNDCARDS>) => {
      const { payload } = action;
      state.allCards = payload;
      state.filteredSoundCards = payload;
    },

    filterSoundCards: (state, action: PayloadAction<SOUNDCARDS>) => {
      const { payload } = action;
      state.filteredSoundCards = payload;
    },
    resetFilter: (state) => {
      const { allCards } = state;
      state.filteredSoundCards = allCards;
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
    setClientsRequests: (_state, action: PayloadAction<Array<Data>>) => {
      return action.payload;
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
    signInUser: (state, action: PayloadAction<UserType>) => {
      const { payload } = action;
      state = { ...payload };
      return state;
    },
    signOutUser: (state) => {
      return null;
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
  initialState: "soundCard" as TTEAM_VIEWER,
  reducers: {
    setTeamViewer: (state, action: PayloadAction<TTEAM_VIEWER>) => {
      const { payload } = action;

      return payload;
    },
  },
});

export const { setTeamViewer } = teamViewerSlice.actions;
export const teamViewer = teamViewerSlice.reducer;

const allClientsSlice = createSlice({
  name: "Clients",
  initialState: [] as Array<ICLIENTS>,
  reducers: {
    setClients: (state, action: PayloadAction<Array<ICLIENTS>>) => {
      const { payload } = action;

      return payload;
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
    isLoading: false,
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

const panelModalSlice = createSlice({
  name: "PanelModal",
  initialState: {
    type: "soundCard",
    open: false,
    id: "",
  } as IPanelModal,
  reducers: {
    setManagementModal: (state, action: PayloadAction<IPanelModal>) => {
      const {
        payload: { id, open, type },
      } = action;

      state.id = id;
      state.open = open;
      state.type = type;
    },
    setCloseManagementModal: (state) => {
      state.open = false;
    },
  },
});

export const { setManagementModal, setCloseManagementModal } =
  panelModalSlice.actions;
export const managementModal = panelModalSlice.reducer;

const memberTasksSlice = createSlice({
  name: "Member Tasks",
  initialState: {
    taskIndex: 0,
    memberTasks: [
      {
        text: "",
        note: "",
        category: "",
        theme: "",
        approved: "On Hold",
        assignedTo: "",
        client: "",
        date: "",
        human: "Male",
        id: "",
        language: "",
        progress: "Pending",
      },
    ] as Array<RecieveRequestedText>,
  },
  reducers: {
    setMemberTasks: (
      state,
      action: PayloadAction<Array<RecieveRequestedText>>
    ) => {
      const { payload } = action;
      state.memberTasks = payload;
    },
    viewMemberTask: (state, action: PayloadAction<number>) => {
      const { payload } = action;
      state.taskIndex = payload;
    },
  },
});

export const { setMemberTasks, viewMemberTask } = memberTasksSlice.actions;
export const memberTasks = memberTasksSlice.reducer;
