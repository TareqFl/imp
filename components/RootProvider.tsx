"use client";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { usePathname } from "next/navigation";
import React from "react";
import {
  EventsType,
  EventType,
  LanguagesType,
  LanguageType,
  SOUNDCARD,
  SOUNDCARDS,
  UserType,
} from "@/const";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  GenSoundCards,
  setEventType,
  setLanugage,
  signInUser,
  signOutUser,
} from "@/redux/reducers";
import CustomSnackBar from "./snackBars/CustomSnackBar";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth, db } from "@/firebase";
import { collection, doc, getDoc, onSnapshot } from "firebase/firestore";

export default function RootProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.mode);
  const pathname = usePathname();

  const darkTheme = createTheme({
    palette: {
      mode: pathname === "/" ? "light" : mode ? "dark" : "light",
    },
  });

  useEffect(() => {
    (async () => {
      // Authentication Change
      onAuthStateChanged(auth, async (user) => {
        if (!user) {
          dispatch(signOutUser());

          return;
        }
        let signedInUser;
        const { displayName, email, photoURL } = user as User;

        const docRef = doc(db, "members", email!);
        const docSnap = await getDoc(docRef);
        // if snap exists check if client or not

        const { user: username, isClient } = docSnap.data() as {
          user: string;
          email: string;
          isAdmin: boolean;
          isTeam: boolean;
          isClient: boolean;
        };
        if (isClient) {
          signedInUser = {
            email,
            photoURL:
              photoURL !== null
                ? photoURL
                : displayName !== null
                ? displayName
                : email![0],
            user: displayName ?? email,
          } as UserType;
          dispatch(signInUser(signedInUser));
        } else {
          signedInUser = {
            email,
            photoURL:
              photoURL !== null
                ? photoURL
                : displayName !== null
                ? displayName
                : email![0],
            user: username,
          } as UserType;
          dispatch(signInUser(signedInUser));
        }
      });

      // SoundCards Collection
      onSnapshot(collection(db, "soundCards"), async (docs) => {
        try {
          let soundCards = [] as SOUNDCARDS;

          for (const doc of docs.docs) {
            const { id } = doc;
            const cardData = doc.data() as SOUNDCARD;

            soundCards.push({ ...cardData, id });
          }
          dispatch(GenSoundCards(soundCards));
        } catch (error) {}
      });

      // languages Snapshot
      onSnapshot(collection(db, "eventsTypes"), (docs) => {
        let eventsTypes = [] as EventsType;

        docs.forEach((doc) => {
          const { eventType } = doc.data() as EventType;
          eventsTypes.push({ id: doc.id, eventType });
        });
        dispatch(setEventType(eventsTypes));
      });
      // languages Snapshot
      onSnapshot(collection(db, "languages"), (docs) => {
        let languages = [] as LanguagesType;

        docs.forEach((doc) => {
          const { language } = doc.data() as LanguageType;
          languages.push({ language, id: doc.id });
        });
        dispatch(setLanugage(languages));
      });
    })();
  }, []);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <CustomSnackBar />
      {children}
    </ThemeProvider>
  );
}
