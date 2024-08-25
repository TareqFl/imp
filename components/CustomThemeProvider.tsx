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

export default function ThemeModeProvider({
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
      onAuthStateChanged(auth, (user) => {
        const { displayName, email, photoURL } = user as User;
        const signedInUser = { email, photoURL, user: displayName } as UserType;
        if (user) return dispatch(signInUser(signedInUser));
        dispatch(signOutUser());
      });
      onSnapshot(collection(db, "soundCards"), async (docs) => {
        let soundCards = [] as SOUNDCARDS;

        for (const doc of docs.docs) {
          const { id } = doc;
          const cardData = doc.data() as SOUNDCARD;
          const audio = await getDownloadURL(ref(storage, `audio/${id}`));

          soundCards.push({ ...cardData, audio, id });
        }
        dispatch(GenSoundCards(soundCards));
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
