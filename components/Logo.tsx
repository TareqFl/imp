"use client";

import { Stack, SxProps, Theme, Typography } from "@mui/material";
import React from "react";
import { Bars } from "react-loader-spinner";

const Logo = ({
  sx,
  color,
  component,
}: {
  sx: SxProps<Theme>;
  color: string;
  component: "a" | "div";
}) => (
  <Stack
    flexDirection={"row"}
    alignItems={"center"}
    justifyContent={"center"}
    gap={1}
  >
    <Bars
      height="40"
      width="20"
      color={color}
      ariaLabel="bars-loading"
      wrapperStyle={{}}
      visible={true}
    />
    <Typography
      variant="h4"
      component={component}
      href="/controlPanel"
      sx={{ ...sx, textDecoration: "none" }}
    >
      I.M.P.C Studio
    </Typography>
  </Stack>
);

export default Logo;
