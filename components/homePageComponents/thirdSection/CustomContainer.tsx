import { Button, Stack } from "@mui/material";
import React from "react";
import TextSection from "./TextSection";
import TextInfoSection from "./TextInfoSection";

const CustomContainer = () => {
  return (
   <Stack flex={1} gap={1}>
      <Stack width={'100%'} flexDirection={"row"} gap={1}>
        <TextSection />
        <TextInfoSection />
      </Stack>
      <Button variant="contained">Request VoiceOver</Button>
   </Stack>
  );
};

export default CustomContainer;
