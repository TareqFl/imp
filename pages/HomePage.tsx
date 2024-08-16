import Spacer from "@/components/Spacer";
// import FirstSection from "@/components/homePageComponents/FirstSection";
// import SecondSection from "@/components/homePageComponents/SecondSection";
// import ThirdSection from "@/components/homePageComponents/ThirdSection";
// import NavBar from "@/components/navBar/NavBar";
import { Container } from "@mui/material";
import dynamic from "next/dynamic";
import React from "react";

const FirstSection = dynamic(
  () => import("@/components/homePageComponents/FirstSection"),
  { ssr: false }
);
const SecondSection = dynamic(
  () => import("@/components/homePageComponents/SecondSection"),
  { ssr: false }
);
const ThirdSection = dynamic(
  () => import("@/components/homePageComponents/ThirdSection"),
  { ssr: false }
);
const NavBar = dynamic(() => import("@/components/navBar/NavBar"), {
  ssr: false,
});

const HomePage = () => {
  return (
    <div>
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
      </Container>
    </div>
  );
};

export default HomePage;
