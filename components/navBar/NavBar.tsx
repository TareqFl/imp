import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { ArrowDropDown, GraphicEqRounded } from "@mui/icons-material";
import { Container, Stack } from "@mui/material";
import NavButton from "./NavButton";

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
                href="/admin"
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
                <Button color="inherit" endIcon={<ArrowDropDown />}>
                  Features
                </Button>
                <Button color="inherit" endIcon={<ArrowDropDown />}>
                  Resources
                </Button>
                <Button color="inherit" endIcon={<ArrowDropDown />}>
                  Use Cases
                </Button>
                <Button color="inherit">Pricing</Button>
              </Stack>
              <Stack flexDirection={"row"}>
                <NavButton path="/auth" text="Sign in" />
                <NavButton path="/auth" text="Sign up" />
              </Stack>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
