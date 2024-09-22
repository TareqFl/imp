import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Container, Stack } from "@mui/material";
import UserAvatar from "../../UserAvatar";
import Logo from "../../Logo";
import NavButton from "../home/NavButton";
import ThemeButton from "@/components/ThemeButton";

export default function TeamNavBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Container maxWidth={"xl"}>
          <Toolbar>
            <Logo
              sx={{ color: "white", fontWeight: "bold" }}
              color="#fff"
              component="div"
            />
            <Stack flex={1} flexDirection={"row"} alignItems={'center'} justifyContent={"end"}>
              <NavButton path="/auth" text="Sign in" />
              {/* Light Mode || Dark Mode */}
              <ThemeButton />
              <UserAvatar />
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
