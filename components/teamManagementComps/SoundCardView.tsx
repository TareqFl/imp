import { Stack, TextField } from "@mui/material";
import React from "react";
import TeamSoundCard from "./TeamSoundCard";
import AddSoundCardForm from "./AddSoundCardForm";

const SoundCardView = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack gap={2}>
      <TextField
        label="Search Voice Card"
        placeholder="Search By Team Name, Category"
        onChange={(e) => {
          const {
            target: { value },
          } = e;
          if (value.length === 0) {
            setOpen(false);
            console.log(value.length);
          } else {
            setOpen(true);
            console.log(value.length);
          }
        }}
      />

      <Stack
        flexDirection={"row"}
        flexWrap={"wrap"}
        alignItems={"center"}
        justifyContent={"start"}
        gap={4}
        sx={{ height: open ? 200 : 0, overflowY: "auto", transition: "0.35s" }}
      >
        {[1, 2, 3, 4].map((el, index) => (
          <TeamSoundCard
            key={index}
            category="Happy"
            code="LB"
            lang="AR"
            language="Arabic"
            name={`Female Voice ${index}`}
            human="Female"
            audio=""
            id=""
          />
        ))}
      </Stack>
      <AddSoundCardForm />
    </Stack>
  );
};

export default SoundCardView;
