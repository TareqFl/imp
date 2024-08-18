"use client";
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
import CustomSnackBar from "../snackBars/CustomSnackBar";
import { useAppDispatch } from "@/redux/hooks";
import { setSnackBar } from "@/redux/reducers";

export default function NavBar() {
  const dispatch = useAppDispatch();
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

              <Button
                variant="contained"
                onClick={() =>
                  dispatch(
                    setSnackBar({
                      message: "Wow so easy!",
                      position: "bottom-left",
                      hideProgressBar: false,
                      closeOnClick: false,
                      pauseOnHover: true,
                      draggable: true,
                      progress: undefined,
                      theme: "colored",
                      type: "error",
                    })
                  )
                }
              >
                Info
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
