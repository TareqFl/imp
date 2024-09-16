import { Stack, TextField } from "@mui/material";
import React from "react";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";
import LanguagePicker from "./LanguagePicker";

import SoundCardList from "@/components/Cards/SoundCardList";
import CustomAutoComplete from "@/components/CustomAutoComplete";

const TextInfoSection = ({ clearEventType }: { clearEventType: boolean }) => {
  const dispatch = useAppDispatch();
  const { eventTypes, language } = useAppSelector(
    (state) => state.categoryAndSettings
  );
  const requestedText = useAppSelector((state) => state.requestedVoiceOver);
  const { theme, note, ...others } = requestedText;

  return (
    <Stack flexDirection={"column"} height={"100%"} gap={2}>
      <SoundCardList />

      {/* Event Type*/}
      <CustomAutoComplete
        label="Event Type"
        fullWidth={true}
        data={eventTypes.map((el) => ({
          id: el.id,
          title: el.eventType,
        }))}
        onChange={(value) => {
          if (!value) {
            return dispatch(setRequestedText({ ...others, note, theme: "" }));
          }

          dispatch(setRequestedText({ ...others, note, theme: value.title }));
        }}
        found={false}
        height={100}
        clearField={clearEventType}
      />
      {/* <LanguagePicker /> */}
      <CustomAutoComplete
        label="Language"
        fullWidth={true}
        data={language.map((el) => ({
          id: el.id,
          title: el.language,
        }))}
        onChange={(value) => {
          if (!value) {
            return dispatch(
              setRequestedText({ ...others, theme, note, language: "" })
            );
          }
          alert(value.title);
          dispatch(
            setRequestedText({ ...others, note, theme, language: value.title })
          );
        }}
        found={false}
        height={100}
        clearField={clearEventType}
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
    </Stack>
  );
};

export default TextInfoSection;
