'use client'
import { useBreakpoints } from "@/components/useBreakpoints";
import Footer from "@/components/Footer";
import Spacer from "@/components/Spacer";
import FirstSection from "@/components/homePageComponents/FirstSection";


import { Container } from "@mui/material";
import dynamic from "next/dynamic";
import React from "react";
import CallToAction from "@/components/CallToAction";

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
  const {isDesktop,isMobile,isTablet}= useBreakpoints();
  return (
    <>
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
        maxWidth={isMobile? 'xs': isTablet? 'md':isDesktop && 'lg'}
      >
        <FirstSection />
        <SecondSection />
        <ThirdSection />
        {/* <Footer /> */}
        <CallToAction/>
      </Container>
    </>
  );
};

export default HomePage;
