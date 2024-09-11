import { Box, Button, Stack, TextField } from "@mui/material";
import React from "react";

type InputType = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

const SearchField = ({
  name,
  label,
  placeholder,
  open,
  children,
  onChange,
  submit,
  height,
  submitButton,
  disabled,
}: {
  name: string;
  label: string;
  placeholder: string;
  open: boolean;
  height: number;
  submitButton?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onChange: (event: InputType) => void;
  submit?: (value: string) => void;
}) => {
  const [inputValue, setInputValue] = React.useState("");
  const handleChange = (v: InputType) => {
    onChange(v);

    const {
      target: { value },
    } = v;
    setInputValue(value);
  };

  return (
    <Box>
      <Stack direction={"row"}>
        <TextField
          name={name}
          label={label}
          autoComplete="off"
          placeholder={placeholder}
          fullWidth
          value={inputValue}
          onChange={handleChange}
        />
        <Button
          sx={{ display: submitButton ? "flex" : "none" }}
          onClick={() => (submit ? submit(inputValue) : {})}
          disabled={disabled}
        >
          Submit
        </Button>
      </Stack>

      <Stack
        flexDirection={"row"}
        flexWrap={"wrap"}
        alignItems={"center"}
        justifyContent={"start"}
        gap={4}
        sx={{
          height: open ? height : 0,
          overflowY: "auto",
          transition: "0.35s",
          mt: 2,
        }}
      >
        {children}
      </Stack>
    </Box>
  );
};

export default SearchField;
