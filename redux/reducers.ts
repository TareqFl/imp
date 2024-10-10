import {
  CategoriesType,
  Chat,
  Chats,
  CountriesCodeType,
  EventsType,
  ICLIENTS,
  IPanelModal,
  LanguagesCodesType,
  LanguagesType,
  RecieveRequestedText,
  SOUNDCARDS,
  TDocKeyView,
  TeamMember,
  TRequestedVoiceCard,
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
  initialState: {
    clientsRequests: [] as Array<RecieveRequestedText>,
    filterClientsRequests: [] as Array<RecieveRequestedText>,
  },
  reducers: {
    setClientsRequests: (
      state,
      action: PayloadAction<Array<RecieveRequestedText>>
    ) => {
      const { payload } = action;
      state.clientsRequests = payload;
      state.filterClientsRequests = payload;
    },
    setFiltereClientsRequests: (
      state,
      action: PayloadAction<Array<RecieveRequestedText>>
    ) => {
      const { payload } = action;

      state.filterClientsRequests = payload;
    },
    setResetFilterClientsRequests: (state) => {
      state.filterClientsRequests = state.clientsRequests;
    },
  },
});

export const {
  setClientsRequests,
  setFiltereClientsRequests,
  setResetFilterClientsRequests,
} = clientsRequestsSlice.actions;
export const clientsRequests = clientsRequestsSlice.reducer;

const requestedTextSlice = createSlice({
  name: "RequestedText",
  initialState: {
    text: "",
    note: "",
    theme: "",
    progress: "Pending",
    audiosSelected: [],
    date: "",
    id: "",
    language: "",
  } as TRequestedVoiceCard,
  reducers: {
    setRequestedVoiceOver: (
      state,
      action: PayloadAction<TRequestedVoiceCard>
    ) => {
      const { payload } = action;
      state.text = payload.text;
      state.note = payload.note;
      state.theme = payload.theme;
      state.progress = payload.progress;
      state.date = payload.date;
      state.audiosSelected = payload.audiosSelected;
      state.id = payload.id;
    },

    setRequestedText: (
      state,
      action: PayloadAction<{
        text: string;
        note: string;
        theme: string;
        language: string;
      }>
    ) => {
      const { payload } = action;

      state.text = payload.text;
      state.note = payload.note;
      state.theme = payload.theme;
      state.language = payload.language;

      return state;
    },
    setRequestedTextAudio: (
      state,
      action: PayloadAction<{ audio: string; audioId: string }>
    ) => {
      const { payload } = action;

      state.audiosSelected.push(payload);
    },
    removeSoundCard: (
      state,
      action: PayloadAction<{ audio: string; audioId: string }>
    ) => {
      const {
        payload: { audioId },
      } = action;

      state.audiosSelected = state.audiosSelected.filter(
        (el) => el.audioId !== audioId
      );
    },
    resetRequestedText: (state) => {
      state.text = "";
      state.note = "";
      state.theme = "";
      state.progress = "Pending";
      state.date = "";
      state.audiosSelected = [];
      state.id = "";
    },
  },
});
export const {
  removeSoundCard,
  setRequestedText,
  resetRequestedText,
  setRequestedTextAudio,
  setRequestedVoiceOver,
} = requestedTextSlice.actions;
export const requestedVoiceOver = requestedTextSlice.reducer;

const userSlice = createSlice({
  name: "User",
  initialState: {
    email: "",
    photoURL: "",
    user: "",
  } as UserType,
  reducers: {
    signInUser: (state, action: PayloadAction<UserType>) => {
      const { payload } = action;
      state.email = payload.email;
      state.photoURL = payload.photoURL;
      state.user = payload.user;
    },
    signOutUser: (state) => {
      state.email = "";
      state.photoURL = "";
      state.user = "";
    },
  },
});
export const { signInUser, signOutUser } = userSlice.actions;
export const user = userSlice.reducer;

const modeSlice = createSlice({
  name: "Mode",
  initialState: "light" as "light" | "dark",
  reducers: {
    changeTheme: (_state, action: PayloadAction<"light" | "dark">) => {
      const { payload } = action;
      return payload;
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
      const { payload } = action;

      state = payload;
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
    memberTasks: [
      {
        text: "",
        note: "",
        theme: "",
        approved: "On Hold",
        assignedTo: [""],
        client: "",
        date: "",
        id: "",
        language: "",
        progress: "Pending",
        soundCardsSelected: [
          {
            audio: "",
            audioId: "",
            category: "",
            code: "",
            human: "Male",
            id: "",
            lang: "",
            language: "",
            name: "",
          },
        ],
      },
    ] as Array<RecieveRequestedText>,
    filterMemberTasks: [
      {
        text: "",
        note: "",
        theme: "",
        approved: "On Hold",
        assignedTo: [""],
        client: "",
        date: "",
        id: "",
        language: "",
        progress: "Pending",
        soundCardsSelected: [
          {
            audio: "",
            audioId: "",
            category: "",
            code: "",
            human: "Male",
            id: "",
            lang: "",
            language: "",
            name: "",
          },
        ],
      },
    ] as Array<RecieveRequestedText>,
    taskView: {
      text: "",
      note: "",
      theme: "",
      id: "",
      updatedText: "",
      updatedNote: "",
      progress: "Pending",
    },
  },
  reducers: {
    setMemberTasks: (
      state,
      action: PayloadAction<Array<RecieveRequestedText>>
    ) => {
      const { payload } = action;
      state.memberTasks = payload;
      state.filterMemberTasks = payload;
    },
    viewMemberTask: (state, action: PayloadAction<RecieveRequestedText>) => {
      const { payload } = action;
      const { taskView } = state;
      taskView.text = payload.text;
      taskView.note = payload.note;
      taskView.theme = payload.theme;
      taskView.id = payload.id;
      taskView.updatedText = payload.text;
      taskView.updatedNote = payload.note;
      taskView.progress = payload.progress;
      // taskView.approved = payload.approved
    },
    setUpdateText_Note: (
      state,
      action: PayloadAction<{ updatedText: string; updatedNote: string }>
    ) => {
      const {
        payload: { updatedNote, updatedText },
      } = action;
      state.taskView.updatedNote = updatedNote;
      state.taskView.updatedText = updatedText;
    },
    setFilterMemberTasks: (
      state,
      action: PayloadAction<Array<RecieveRequestedText>>
    ) => {
      const { payload } = action;
      state.filterMemberTasks = payload;
    },
  },
});

export const {
  setMemberTasks,
  viewMemberTask,
  setUpdateText_Note,
  setFilterMemberTasks,
} = memberTasksSlice.actions;
export const memberTasks = memberTasksSlice.reducer;

const viewedTableDoc: RecieveRequestedText = {
  assignedTo: [""],
  client: "",
  id: "",
  date: "",
  language: "",
  note: "",
  progress: "Pending",
  text: "",
  theme: "",
  approved: "On Hold",
  soundCardsSelected: [],
  editor: "",
};

const rowHandlerSlice = createSlice({
  name: "Row Handler",
  initialState: {
    docKeyView: "TextView" as TDocKeyView,
    viewedTableDoc,
    openRowHandler: false,
  },
  reducers: {
    setViewedTableDoc: (state, action: PayloadAction<RecieveRequestedText>) => {
      const { payload } = action;
      state.viewedTableDoc = payload;
    },
    setDocKeyView: (state, action: PayloadAction<TDocKeyView>) => {
      const { payload } = action;
      state.docKeyView = payload;
    },
    setOpenRowHandler: (state, action: PayloadAction<boolean>) => {
      const { payload } = action;
      state.openRowHandler = payload;
    },
  },
});

export const rowHandler = rowHandlerSlice.reducer;
export const { setDocKeyView, setViewedTableDoc, setOpenRowHandler } =
  rowHandlerSlice.actions;

const categoryAndSettingsSlice = createSlice({
  name: "Category And Settings",
  initialState: {
    category: [] as CategoriesType,
    countryCode: [] as CountriesCodeType,
    language: [] as LanguagesType,
    languageCode: [] as LanguagesCodesType,
    eventTypes: [] as EventsType,
  },
  reducers: {
    setCategory: (state, action: PayloadAction<CategoriesType>) => {
      const { payload } = action;
      state.category = payload;
    },
    setCountryCode: (state, action: PayloadAction<CountriesCodeType>) => {
      const { payload } = action;
      state.countryCode = payload;
    },
    setLanugage: (state, action: PayloadAction<LanguagesType>) => {
      const { payload } = action;
      state.language = payload;
    },
    setLanugageCode: (state, action: PayloadAction<LanguagesCodesType>) => {
      const { payload } = action;
      state.languageCode = payload;
    },
    setEventType: (state, action: PayloadAction<EventsType>) => {
      const { payload } = action;
      state.eventTypes = payload;
    },
  },
});

export const categoryAndSettings = categoryAndSettingsSlice.reducer;
export const {
  setCategory,
  setCountryCode,
  setLanugage,
  setLanugageCode,
  setEventType,
} = categoryAndSettingsSlice.actions;

const chatsSlice = createSlice({
  name: "Chat",
  initialState: {
    allChats: [] as Array<Chats>,
    open: false,
    chatId: "",
    chats: [] as Array<Chat>,
    clientIsTyping: false,
    adminIsTyping: false,
    // init in false
    audio: false,
  },
  reducers: {
    openAdminChat: (state, action) => {
      const { payload } = action;
      state.open = payload;
    },
    setChatId: (state, action: PayloadAction<string>) => {
      const { payload } = action;
      state.chatId = payload;
    },
    setCurrentChat: (state, action: PayloadAction<Array<Chat>>) => {
      const { payload } = action;
      state.chats = payload;
    },
    setAllChats: (state, action: PayloadAction<Array<Chats>>) => {
      const { payload } = action;
      state.allChats = payload;
    },
    resetChat: (state) => {
      state.allChats = [];
      state.open = false;
      state.chatId = "";
      state.chats = [];
    },
    setClientIsTyping: (state, action: PayloadAction<boolean>) => {
      const { payload } = action;

      state.clientIsTyping = payload;
    },
    setAdminIsTyping: (state, action: PayloadAction<boolean>) => {
      const { payload } = action;

      state.adminIsTyping = payload;
    },
    setDemoAudio: (state, action: PayloadAction<boolean>) => {
      const { payload } = action;

      state.audio = payload;
    },
  },
});

export const {
  openAdminChat,
  resetChat,
  setAllChats,
  setChatId,
  setCurrentChat,
  setClientIsTyping,
  setAdminIsTyping,
  setDemoAudio,
} = chatsSlice.actions;
export const chats = chatsSlice.reducer;
