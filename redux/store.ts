// store.ts
import { configureStore } from "@reduxjs/toolkit";
import {
  clientsRequests,
  mode,
  requestedText,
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
} from "./reducers";

export const store = configureStore({
  reducer: {
    categoryAndSettings,
    rowHandler,
    memberTasks,
    managementModal,
    audioPlayer,
    clients,
    soundCards,
    requestedText,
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
