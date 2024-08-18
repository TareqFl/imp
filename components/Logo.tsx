import { logoColor } from "@/theme";
import { GraphicEqRounded } from "@mui/icons-material";
import { Stack, Typography } from "@mui/material";
import React from "react";

const Logo = () => (
  <Stack
    flexDirection={"row"}
    alignItems={"center"}
    justifyContent={"center"}
    gap={1}
  >
    <GraphicEqRounded fontSize="large" sx={{ fill: logoColor, fontSize: 40 }} />
    <Typography
      variant="h4"
      component="div"
      sx={{ color: logoColor, fontWeight: "bold" }}
    >
      I.M.P Studio
    </Typography>
  </Stack>
);

export default Logo;
