import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { GraphicEqRounded } from "@mui/icons-material";
import { Button, Container, Stack } from "@mui/material";
import NavButton from "./NavButton";
import UserAvatar from "../UserAvatar";
import Services from "../menuButtons/Services";
import UseCases from "../menuButtons/UseCases";
import Logo from "../Logo";

export default function NavBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Container maxWidth={"xl"}>
          <Toolbar>
            <Logo
              sx={{ color: "white", fontWeight: "bold" }}
              color="#fff"
              component="a"
            />
            <Stack flex={1} flexDirection={"row"}>
              <Stack
                flex={1}
                flexDirection={"row"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Services />
                <UseCases />
                <Button variant="contained" disableElevation>
                  Pricing
                </Button>
                <Button variant="contained" disableElevation>
                  About Us
                </Button>
              </Stack>

              <NavButton path="/auth" text="Sign in" />

              <UserAvatar />
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
