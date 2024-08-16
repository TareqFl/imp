import { logoColor } from "@/theme";
import { GraphicEqRounded } from "@mui/icons-material";
import { Box, Paper, Stack, Typography, Link } from "@mui/material";
import dynamic from "next/dynamic";
import React from "react";
const AuthForm = dynamic(() => import("@/components/authForm/AuthForm"), {
  ssr: false,
});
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

const Authenticate = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh", // Ensure it takes full viewport height
        backgroundColor: "#f5f5f5", // Optional background color
      }}
    >
      <Stack alignItems={"center"} justifyContent={"center"} gap={4}>
        <Logo />

        <Paper elevation={4} sx={{ borderRadius: 4 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              maxWidth: 400,
              padding: 4,
              borderRadius: 4,
              border: "0.5px solid rgb(212, 212, 212)",
            }}
          >
            <Typography variant="h6" fontWeight={900} fontSize={16}>
              Welcome to I.M.P Studio
            </Typography>
            {/* Auth Form */}
            <AuthForm />
            {/* Auth Form */}
            <Typography variant="caption" fontSize={10}>
              By clicking Continue, you agree to the LOVO{" "}
              <Link href="#" underline="hover">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="#" underline="hover">
                Terms of Service
              </Link>
              .
            </Typography>
          </Box>
        </Paper>
      </Stack>
    </Box>
  );
};

export default Authenticate;
