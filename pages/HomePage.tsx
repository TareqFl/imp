import Spacer from "@/components/Spacer";
import FirstSection from "@/components/homePageComponents/FirstSection";
import NavBar from "@/components/navBar/NavBar";
import { Container } from "@mui/material";
import React from "react";

const HomePage = () => {
  return (
    <div>
      <NavBar />
      <Spacer sx={{height:64, flex:1}}/>
      <Container sx={{ display: "flex", flexDirection: "column" }}>
        <FirstSection />
      </Container>
    </div>
  );
};

export default HomePage;
