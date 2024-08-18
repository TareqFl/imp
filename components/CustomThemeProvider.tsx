"use client";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { usePathname } from "next/navigation";
import React from "react";
import { generateDummyCards, shuffleArray } from "@/const";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { GenSoundCards } from "@/redux/reducers";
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
