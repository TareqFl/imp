"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";

import {
  usePathname,
  // , useRouter
} from "next/navigation";
import React from "react";
import {
  // EventsType,
  // EventType,
  // LanguagesType,
  // LanguageType,
  // SOUNDCARDS,
  // UserType,
  SOUNDCARD,
} from "@/const";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  GenSoundCards,
  // setEventType,
  // setLanugage,
  // signInUser,
  // signOutUser,
} from "@/redux/reducers";

// import { onAuthStateChanged, User } from "firebase/auth";
// import {
//   auth,
//   , db
// } from "@/firebase";
// import { collection, doc, getDoc, onSnapshot } from "firebase/firestore";
import CustomSnackBar from "../snackBars/CustomSnackBar";
import { voice } from "@/utils";

export default function RootProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // const navigate = useRouter();
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.mode);
  const account = useAppSelector((state) => state.user);
  const pathname = usePathname();

  const darkTheme = createTheme({
    palette: {
      mode: pathname === "/" ? "light" : mode,
    },
    typography: {
      fontSize: 14, // global xs base
      h1: {
        fontSize: "2rem",
        "@media (min-width:600px)": { fontSize: "2.2rem" },
        "@media (min-width:900px)": { fontSize: "2.5rem" },
        "@media (min-width:1200px)": { fontSize: "2.8rem" },
        "@media (min-width:1536px)": { fontSize: "3rem" },
      },
      h2: {
        fontSize: "1.75rem",
        "@media (min-width:600px)": { fontSize: "1.9rem" },
        "@media (min-width:900px)": { fontSize: "2.1rem" },
        "@media (min-width:1200px)": { fontSize: "2.3rem" },
        "@media (min-width:1536px)": { fontSize: "2.5rem" },
      },
      h3: {
        fontSize: "1.5rem",
        "@media (min-width:600px)": { fontSize: "1.6rem" },
        "@media (min-width:900px)": { fontSize: "1.75rem" },
        "@media (min-width:1200px)": { fontSize: "1.9rem" },
        "@media (min-width:1536px)": { fontSize: "2rem" },
      },
      h4: {
        fontSize: "1.25rem",
        "@media (min-width:600px)": { fontSize: "1.35rem" },
        "@media (min-width:900px)": { fontSize: "1.45rem" },
        "@media (min-width:1200px)": { fontSize: "1.55rem" },
        "@media (min-width:1536px)": { fontSize: "1.65rem" },
      },
      h5: {
        fontSize: "1.1rem",
        "@media (min-width:600px)": { fontSize: "1.2rem" },
        "@media (min-width:900px)": { fontSize: "1.3rem" },
        "@media (min-width:1200px)": { fontSize: "1.4rem" },
        "@media (min-width:1536px)": { fontSize: "1.5rem" },
      },
      h6: {
        fontSize: "1rem",
        "@media (min-width:600px)": { fontSize: "1.05rem" },
        "@media (min-width:900px)": { fontSize: "1.1rem" },
        "@media (min-width:1200px)": { fontSize: "1.15rem" },
        "@media (min-width:1536px)": { fontSize: "1.2rem" },
      },
      body1: {
        fontSize: "0.875rem",
        "@media (min-width:600px)": { fontSize: "0.95rem" },
        "@media (min-width:900px)": { fontSize: "1rem" },
        "@media (min-width:1200px)": { fontSize: "1.05rem" },
        "@media (min-width:1536px)": { fontSize: "1.1rem" },
      },
      body2: {
        fontSize: "0.75rem",
        "@media (min-width:600px)": { fontSize: "0.8rem" },
        "@media (min-width:900px)": { fontSize: "0.85rem" },
        "@media (min-width:1200px)": { fontSize: "0.9rem" },
        "@media (min-width:1536px)": { fontSize: "0.95rem" },
      },
      subtitle1: {
        fontSize: "0.95rem",
        "@media (min-width:600px)": { fontSize: "1rem" },
        "@media (min-width:900px)": { fontSize: "1.05rem" },
        "@media (min-width:1200px)": { fontSize: "1.1rem" },
        "@media (min-width:1536px)": { fontSize: "1.15rem" },
      },
      subtitle2: {
        fontSize: "0.85rem",
        "@media (min-width:600px)": { fontSize: "0.9rem" },
        "@media (min-width:900px)": { fontSize: "0.95rem" },
        "@media (min-width:1200px)": { fontSize: "1rem" },
        "@media (min-width:1536px)": { fontSize: "1.05rem" },
      },
      caption: {
        fontSize: "0.7rem",
        "@media (min-width:600px)": { fontSize: "0.75rem" },
        "@media (min-width:900px)": { fontSize: "0.8rem" },
        "@media (min-width:1200px)": { fontSize: "0.85rem" },
        "@media (min-width:1536px)": { fontSize: "0.9rem" },
      },
      overline: {
        fontSize: "0.65rem",
        "@media (min-width:600px)": { fontSize: "0.7rem" },
        "@media (min-width:900px)": { fontSize: "0.75rem" },
        "@media (min-width:1200px)": { fontSize: "0.8rem" },
        "@media (min-width:1536px)": { fontSize: "0.85rem" },
      },
      button: {
        fontSize: "0.85rem",
        "@media (min-width:600px)": { fontSize: "0.9rem" },
        "@media (min-width:900px)": { fontSize: "0.95rem" },
        "@media (min-width:1200px)": { fontSize: "1rem" },
        "@media (min-width:1536px)": { fontSize: "1.05rem" },
        textTransform: "none",
      },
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
