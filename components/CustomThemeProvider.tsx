import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { usePathname } from "next/navigation";
import React from "react";

import {
  Data,
  generateDummyCards,
  shuffleArray,
  SOUNDCARDS,
  TeamMember,
  ThemeMode,
} from "@/const";
import { db } from "@/firebase";

import { collection, onSnapshot, Timestamp } from "firebase/firestore";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { GenSoundCards, setClientsRequests, setTeam } from "@/redux/reducers";
import CustomSnackBar from "./snackBars/CustomSnackBar";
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

  async function genDummyCards() {
    const genNewCards = await generateDummyCards();
    const initialShuffle = await shuffleArray(genNewCards);
    dispatch(GenSoundCards(initialShuffle));
  }

  useEffect(() => {
    (async () => {
      await genDummyCards();
      onSnapshot(collection(db, "requests"), (docs) => {
        let newDocs = [] as Array<Data>;
        docs.forEach((doc) => {
          const newDock = doc.data() as Data;
          newDocs.push({
            client: newDock.client,
            category: newDock.category,
            language: newDock.language,
            note: newDock.note,
            progress: newDock.progress,
            team: newDock.team,
            text: newDock.text,
            date:
              newDock.date instanceof Timestamp
                ? newDock.date
                : Timestamp.fromDate(new Date(newDock.date)),
          });
        });
        dispatch(setClientsRequests(newDocs));
      });
      onSnapshot(collection(db, "team"), (docs) => {
        let team = [] as Array<TeamMember>;
        docs.forEach((doc) => {
          const { email, isAdmin, isTeam, user, sex } =
            doc.data() as TeamMember;
          team.push({
            email,
            isAdmin,
            isTeam,
            user,
            sex,
          } as TeamMember);
        });
        dispatch(setTeam(team));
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
