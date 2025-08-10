"use client";

import { useEffect, useState } from "react";
import { useTheme, useMediaQuery } from "@mui/material";

export function useBreakpoints() { // use named export
  const theme = useTheme();
  const [mounted, setMounted] = useState(false);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"), { noSsr: true });
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"), { noSsr: true });
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"), { noSsr: true });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return { isMobile: false, isTablet: false, isDesktop: true, theme };
  }

  return { isMobile, isTablet, isDesktop, theme };
}
