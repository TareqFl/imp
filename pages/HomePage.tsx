import Footer from "@/components/Footer";
import Spacer from "@/components/Spacer";
import FirstSection from "@/components/homePageComponents/FirstSection";

import { Container } from "@mui/material";
import dynamic from "next/dynamic";
import React from "react";

const SecondSection = dynamic(
  () => import("@/components/homePageComponents/SecondSection"),
  { ssr: false }
);
const ThirdSection = dynamic(
  () => import("@/components/homePageComponents/ThirdSection"),
  { ssr: false }
);
const NavBar = dynamic(() => import("@/components/navBar/home/NavBar"), {
  ssr: false,
});
const AudioPlayer = dynamic(() => import("@/components/AudioPlayer"), {
  ssr: false,
});

const HomePage = () => {
  return (
    <div>
      <AudioPlayer />
      <NavBar />
      <Spacer sx={{ height: 64, flex: 1 }} />
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          paddingBottom: 8,
        }}
      >
        <FirstSection />
        <SecondSection />
        <ThirdSection />
        <Footer />
      </Container>
    </div>
  );
};

export default HomePage;
