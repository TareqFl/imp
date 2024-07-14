import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { usePathname } from "next/navigation";
import React from "react";
import { changetheme } from "@/redux/reducers";
import { setCookie, getCookie } from "cookies-next";
export default function ThemeModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.themeMode);

  const darkTheme = createTheme({
    palette: {
      mode: pathname === "/" ? "light" : mode ? "dark" : "light",
    },
  });

  // React.useEffect(() => {
  //   const cookieMode = getCookie("mode");
  //   if (cookieMode !== undefined) {
  //     dispatch(changetheme(cookieMode === "light" ? false : true));
  //   }
  // }, []);
  // React.useEffect(() => {
  //   setCookie("mode", pathname !== "/" && mode ? "dark" : "light");
  // }, [mode]);
  // React.useEffect(() => {
  //   const cookieMode = getCookie("mode");
  //   if (pathname !== "/" && cookieMode !== undefined) {
  //     dispatch(changetheme(cookieMode === "light" ? false : true));
  //   }
  // }, [pathname]);
  

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
