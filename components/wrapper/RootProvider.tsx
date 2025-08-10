"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";
import { usePathname, useRouter } from "next/navigation";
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

import { onAuthStateChanged, User } from "firebase/auth";
import {
  auth,
  // , db
} from "@/firebase";
import { collection, doc, getDoc, onSnapshot } from "firebase/firestore";
import CustomSnackBar from "../snackBars/CustomSnackBar";
import { voice } from "@/utils";

export default function RootProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useRouter();
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.mode);
  const account = useAppSelector((state) => state.user);
  const pathname = usePathname();

  const darkTheme = createTheme({
    palette: {
      mode: pathname === "/" ? "light" : mode,
    },
  });

  // useEffect(() => {
  //   (async () => {
  //     // Authentication Change
  //     onAuthStateChanged(auth, async (user) => {
  //       if (!user) {
  //         dispatch(signOutUser());

  //         return;
  //       }
  //       let signedInUser;
  //       const { displayName, email, photoURL } = user as User;

  //       const docRef = doc(db, "members", email!);
  //       const docSnap = await getDoc(docRef);
  //       // if snap exists check if client or not

  //       const { user: username, isClient } = docSnap.data() as {
  //         user: string;
  //         email: string;
  //         isAdmin: boolean;
  //         isTeam: boolean;
  //         isClient: boolean;
  //       };
  //       if (isClient) {
  //         signedInUser = {
  //           email,
  //           photoURL:
  //             photoURL !== null
  //               ? photoURL
  //               : displayName !== null
  //               ? displayName
  //               : email![0],
  //           user: displayName ?? email,
  //         } as UserType;
  //         dispatch(signInUser(signedInUser));
  //       } else {
  //         signedInUser = {
  //           email,
  //           photoURL:
  //             photoURL !== null
  //               ? photoURL
  //               : displayName !== null
  //               ? displayName
  //               : email![0],
  //           user: username,
  //         } as UserType;
  //         dispatch(signInUser(signedInUser));
  //       }
  //     });

  //     // SoundCards Collection
  //     onSnapshot(collection(db, "soundCards"), async (docs) => {
  //       try {
  //         let soundCards = [] as SOUNDCARDS;

  //         for (const doc of docs.docs) {
  //           const { id } = doc;
  //           const cardData = doc.data() as SOUNDCARD;

  //           soundCards.push({ ...cardData, id });
  //         }
  //         dispatch(GenSoundCards(soundCards));
  //       } catch (error) {}
  //     });

  //     // languages Snapshot
  //     onSnapshot(collection(db, "eventsTypes"), (docs) => {
  //       let eventsTypes = [] as EventsType;

  //       docs.forEach((doc) => {
  //         const { eventType } = doc.data() as EventType;
  //         eventsTypes.push({ id: doc.id, eventType });
  //       });
  //       dispatch(setEventType(eventsTypes));
  //     });
  //     // languages Snapshot
  //     onSnapshot(collection(db, "languages"), (docs) => {
  //       let languages = [] as LanguagesType;

  //       docs.forEach((doc) => {
  //         const { language } = doc.data() as LanguageType;
  //         languages.push({ language, id: doc.id });
  //       });
  //       dispatch(setLanugage(languages));
  //     });
  //   })();
  // }, []);

  // React.useEffect(() => {
  //   (async () => {
  //     if (account.user.length > 0 && pathname) {
  //       const docRef = doc(db, "members", account.email);
  //       const foundDoc = await getDoc(docRef);
  //       const data = foundDoc.data() as {
  //         isClient: boolean;
  //         isAdmin: boolean;
  //         isTeam: boolean;
  //       };
  //       const { isClient, isAdmin, isTeam } = data;

  //       if (isClient) {
  //         if (!pathname?.includes("/client")) {
  //           navigate.replace("/client");
  //           // dispatch(changeTheme("dark"));
  //           return;
  //         }
  //         // dispatch(changeTheme(mode));

  //         return;
  //       }

  //       // Handle team redirection
  //       if (isTeam) {
  //         if (!pathname?.includes("/team")) {
  //           navigate.replace("/team");
  //         }
  //         return;
  //       }

  //       // Handle admin redirection
  //       if (isAdmin) {
  //         if (!pathname?.includes("/controlPanel")) {
  //           navigate.replace("/controlPanel");
  //         }
  //         return;
  //       }
  //     }
  //   })();
  // }, [pathname, account]);
  // useEffect(() => {
  //   (() => {
  //     const newVoices: SOUNDCARD[] = [];

  //     voice.forEach((el, idx) => {
  //       el.src.forEach((vc, vcIdx) => {
  //         newVoices.push({
  //           // audio: vc,
  //           // audioId: vc,
  //           // human: el.sex,
  //           // name: el.name.slice(0, 2) + `${idx}` + `${vcIdx}`,
  //           audio: '',
  //           audioId: '',
  //           human: el.sex,
  //           name:`${idx}` + `${vcIdx}`,
  //           category: "",
  //           code: "",
  //           id: "",
  //           lang: "",
  //           language: "",
  //         });
  //       });

  //       dispatch(GenSoundCards(newVoices));
  //     });
  //   })();
  // }, []);

  useEffect(() => {
  (() => {
    const newVoices: SOUNDCARD[] = [];

    for (let idx = 0; idx < voice.length; idx++) {
      const el = voice[idx];
      for (let vcIdx = 0; vcIdx < el.src.length; vcIdx++) {
        const vc = el.src[vcIdx];
        newVoices.push({
          audio: vc,
          audioId: vc,
          human: el.sex,
          name: el.name,
          category: `${idx}${vcIdx}`,
          code: ``,
          id: `${idx}${vcIdx}`,
          lang: "",
          language: "",
        });
      }
    }
console.log(newVoices)
    dispatch(GenSoundCards(newVoices));
  })();
}, []);

  return (
    <React.Fragment>
      <ThemeProvider theme={darkTheme}>
        <CustomSnackBar />
        {children}
      </ThemeProvider>
    </React.Fragment>
  );
}
