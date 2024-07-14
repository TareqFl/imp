import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useAppSelector } from "@/redux/hooks";
import { usePathname } from "next/navigation";
import React from "react";
export default function ThemeModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const mode = useAppSelector((state) => state.themeMode);

  const darkTheme = createTheme({
    palette: {
      mode: pathname === "/" ? "light" : mode ? "dark" : "light",
    },
  });

  React.useEffect(() => {
    console.log(pathname, mode);
  }, [pathname]);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
