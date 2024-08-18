import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Stack,
} from "@mui/material";
import React from "react";
import SoundCard from "../secondSection/SoundCard";
import TextForm from "./TextForm";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";

const TextInfoSection = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const { human } = requestedText;
  return (
    <Stack flexDirection={"column"} width={400} height={"100%"} gap={2}>
      <TextForm />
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
    </Stack>
  );
};

export default TextInfoSection;
