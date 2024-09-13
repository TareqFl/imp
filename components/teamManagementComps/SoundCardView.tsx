import { Stack, TextField } from "@mui/material";
import React from "react";
import TeamSoundCard from "../Cards/TeamSoundCard";
import AddSoundCardForm from "./AddSoundCardForm";
import { useAppSelector } from "@/redux/hooks";
import { SOUNDCARD, THuman } from "@/const";

interface UPLOAD_SOUNDCARD {
  category: string;
  code: string;
  lang: string;
  language: string;
  name: string;
  human: THuman;
}

const initialState: UPLOAD_SOUNDCARD = {
  category: "",
  code: "",
  human: "Female",
  lang: "",
  language: "",
  name: "",
};
const SoundCardView = () => {
  const allSoundCards = useAppSelector((state) => state.soundCards.allCards);
  const [form, setForm] = React.useState<UPLOAD_SOUNDCARD>(initialState);
  const [filterMember, setFilterMember] =
    React.useState<Array<SOUNDCARD>>(allSoundCards);
  const [open, setOpen] = React.useState(false);
  return (
    <Stack gap={2}>
      <TextField
        autoComplete="off"
        label="Search Voice Card"
        placeholder="Search By Team Name, Category"
        onChange={(e) => {
          const {
            target: { value },
          } = e;
          setForm((prev) => ({ ...prev, name: value }));
          if (value.length === 0) {
            setFilterMember([]);
            return setOpen(false);
          }

          const newFilter: Array<SOUNDCARD> = [];
          allSoundCards.forEach((t) => {
            t.name.toLocaleLowerCase().includes(value.toLocaleLowerCase()) &&
              newFilter.push(t);
          });

          setFilterMember(newFilter);
          setOpen(true);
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
        {filterMember.map((teamSoundCardProps, index) => (
          <TeamSoundCard key={index} {...teamSoundCardProps} />
        ))}
      </Stack>
      <AddSoundCardForm />
    </Stack>
  );
};

export default SoundCardView;
