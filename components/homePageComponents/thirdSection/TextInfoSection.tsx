import { Stack } from "@mui/material";
import React from "react";
import SoundCard from "../secondSection/SoundCard";
import TextForm from "./TextForm";

const TextInfoSection = () => {
  return (
    <Stack flexDirection={"column"} width={400} height={"100%"} gap={2}>
      <SoundCard
        category="Happy"
        code="LB"
        lang="AR"
        language="Arabic"
        name="Female Voice 1"
        sex="Female"
        sx={{
          width: "100%",
          marginTop: 0,
        }}
        pickVoice={false}
      />
      <TextForm />
    </Stack>
  );
};

export default TextInfoSection;
