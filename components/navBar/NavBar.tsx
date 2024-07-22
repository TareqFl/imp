import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { GraphicEqRounded } from "@mui/icons-material";
import { Container, Stack } from "@mui/material";
import NavButton from "./NavButton";
import CustomizedMenus from "../menuButtons/CustomizedMenus";
import UserAvatar from "../UserAvatar";

export default function NavBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Container maxWidth={"xl"}>
          <Toolbar>
            <Stack
              flexDirection={"row"}
              alignItems={"center"}
              justifyContent={"center"}
              gap={1}
            >
              <GraphicEqRounded fontSize="large" />
              {/* <Typography variant="h4" component="div">
                I.M.P Studio
              </Typography> */}
              <Typography
                variant="h4"
                component="a"
                href="/controlPanel"
                style={{
                  textDecoration: "none",
                  color: "white",
                }}
              >
                I.M.P Studio
              </Typography>
            </Stack>
            <Stack flex={1} flexDirection={"row"}>
              <Stack
                flex={1}
                flexDirection={"row"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <CustomizedMenus />
                <CustomizedMenus />
                <CustomizedMenus />
                <CustomizedMenus />
              </Stack>
              <Stack flexDirection={"row"}>
                <NavButton path="/auth" text="Sign in" />
                <NavButton path="/auth" text="Sign up" />
              </Stack>
              <UserAvatar/>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
