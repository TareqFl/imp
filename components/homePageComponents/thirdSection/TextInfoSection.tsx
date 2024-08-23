import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Stack,
  TextField,
} from "@mui/material";
import React from "react";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";
import LanguagePicker from "./LanguagePicker";
import RequestedSoundCard from "@/components/soundCards/RequestedSoundCard";

const TextInfoSection = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const { human, theme, note,audio } = requestedText;
  return (
    <Stack flexDirection={"column"} width={400} height={"100%"} gap={2}>


    <RequestedSoundCard />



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

          dispatch(setRequestedText({ ...requestedText, theme: value }));
        }}
      />
      <FormGroup>
        <FormLabel component="legend">Assign voice type:</FormLabel>
        <Stack flexDirection={"row"} alignItems={"center"}>
          <FormControlLabel
            required
            control={
              <Checkbox
                checked={human === "Male" ? true : false}
                onClick={() =>
                  dispatch(
                    setRequestedText({ ...requestedText, human: "Male" })
                  )
                }
              />
            }
            label="Male"
          />
          <FormControlLabel
            required
            control={
              <Checkbox
                checked={human === "Female" ? true : false}
                onClick={() =>
                  dispatch(
                    setRequestedText({ ...requestedText, human: "Female" })
                  )
                }
              />
            }
            label="Female"
          />
        </Stack>
      </FormGroup>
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

          dispatch(setRequestedText({ ...requestedText, note: value }));
        }}
        multiline
        maxRows={5}
      />
      <LanguagePicker />
    </Stack>
  );
};

export default TextInfoSection;
