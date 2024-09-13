"use client";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { usePathname } from "next/navigation";
import React from "react";
import { SOUNDCARD, SOUNDCARDS, UserType } from "@/const";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { GenSoundCards, signInUser, signOutUser } from "@/redux/reducers";
import CustomSnackBar from "./snackBars/CustomSnackBar";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth, db, storage } from "@/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { getDownloadURL, ref } from "firebase/storage";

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
      onAuthStateChanged(auth, (user) => {
        if (!user) {
          dispatch(signOutUser());

          return;
        }
        const { displayName, email, photoURL } = user as User;
        const signedInUser = {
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
      });

      // SoundCards Collection
      onSnapshot(collection(db, "soundCards"), async (docs) => {
        try {
          let soundCards = [] as SOUNDCARDS;

          for (const doc of docs.docs) {
            const { id } = doc;
            const cardData = doc.data() as SOUNDCARD;
            const audio = await getDownloadURL(ref(storage, `audio/${id}`));

            soundCards.push({ ...cardData, audio, id });
          }
          dispatch(GenSoundCards(soundCards));
        } catch (error) {}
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
