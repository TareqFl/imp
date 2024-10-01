// store.ts
import { configureStore } from "@reduxjs/toolkit";
import {
  clientsRequests,
  mode,
  requestedVoiceOver,
  soundCards,
  team,
  teamViewer,
  user,
  clients,
  audioPlayer,
  managementModal,
  memberTasks,
  rowHandler,
  categoryAndSettings,
  chats,
  AdminChat,
} from "./reducers";

export const store = configureStore({
  reducer: {
    AdminChat,
    chats,
    categoryAndSettings,
    rowHandler,
    memberTasks,
    managementModal,
    audioPlayer,
    clients,
    soundCards,
    requestedVoiceOver,
    team,
    clientsRequests,
    user,
    mode,
    teamViewer,
  },
  devTools: true,
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
