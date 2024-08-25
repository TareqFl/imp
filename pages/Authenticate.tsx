import Logo from "@/components/Logo";
import { logoColor } from "@/theme";
import { Box, Paper, Stack, Typography, Link } from "@mui/material";
import dynamic from "next/dynamic";
import React from "react";
const AuthForm = dynamic(() => import("@/components/authForm/AuthForm"), {
  ssr: false,
});

const Authenticate = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Stack alignItems={"center"} justifyContent={"center"} gap={4}>
        <Logo
          color={logoColor}
          sx={{ fontWeight: "bold", color: logoColor }}
          component="div"
        />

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
