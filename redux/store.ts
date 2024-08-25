// store.ts
import { configureStore } from "@reduxjs/toolkit";
import {
  clientsRequests,
  mode,
  requestedText,
  snackBarReducer,
  soundCards,
  team,
  teamViewer,
  user,
  clients,
  audioPlayer,
} from "./reducers";

export const store = configureStore({
  reducer: {
    audioPlayer,
    clients,
    soundCards,
    requestedText,
    snackBarReducer,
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
