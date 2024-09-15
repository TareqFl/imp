import { Stack, TextField } from "@mui/material";
import React from "react";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";
// import LanguagePicker from "./LanguagePicker";
import RequestedSoundCard from "@/components/Cards/RequestedSoundCard";
import SoundCardList from "@/components/Cards/SoundCardList";

const TextInfoSection = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedVoiceOver);
  const { theme, note, ...others } = requestedText;
  return (
    <Stack flexDirection={"column"} height={"100%"} gap={2}>
      {/* <RequestedSoundCard /> */}
      <SoundCardList />

      <TextField
        autoComplete="off"
        autoCapitalize="off"
        required
        placeholder="For a wedding, graduation, celebration, advertise...."
        label="Event Type"
        fullWidth
        value={theme}
        onChange={(e) => {
          const {
            currentTarget: { value },
          } = e;

          dispatch(setRequestedText({ ...others, note, theme: value }));
        }}
      />

      <TextField
        autoComplete="off"
        autoCapitalize="off"
        placeholder="Add special requests Note"
        label="Special Note (optional)"
        fullWidth
        value={note}
        onChange={(e) => {
          const {
            currentTarget: { value },
          } = e;

          dispatch(setRequestedText({ ...others, theme, note: value }));
        }}
        multiline
        rows={6.5}
      />
      {/* <LanguagePicker /> */}
    </Stack>
  );
};

export default TextInfoSection;
