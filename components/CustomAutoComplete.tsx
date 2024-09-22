import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { Box, IconButton, Stack } from "@mui/material";
import { AutoCompleteData, InputName } from "@/const";
import { MdOutlineClear } from "react-icons/md";
import { VscDebugRestart } from "react-icons/vsc";

export default function CustomAutoComplete({
  label,
  width,
  fullWidth,
  data,
  found,
  height,
  helperText,
  onChange,
  children,
  resetButton,
  clearButton,
  resetToOriginal,
  originalValue,
  clearField,
}: {
  label: InputName;
  width?: number;
  fullWidth?: boolean;
  data: Array<AutoCompleteData>;
  found?: boolean;
  height: number;
  helperText?: string;
  onChange: (value: AutoCompleteData | null) => void;
  children?: React.ReactNode;
  clearButton?: boolean;
  resetButton?: boolean;
  resetToOriginal?: boolean;
  originalValue?: string;
  clearField?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [options, setOptions] = React.useState<Array<AutoCompleteData>>(data);
  const [value, setValue] = React.useState<AutoCompleteData | null>(null);

  const handleOpen = () => {
    setOpen(true);
    setOptions([...data]);
  };

  const handleClose = () => {
    setOpen(false);
    setOptions([]);
  };

  const handleClearField = () => {
    setValue(null);
    onChange(null);
  };

  const handleResetButton = () => {
    if (originalValue) {
      const original = data.find((el) => el.title === originalValue) || null;
      setValue(original);
      onChange(original);
    }
  };

  React.useEffect(() => {
    if (clearField) {
      setValue(null);
      onChange(null);
    }
  }, [clearField, onChange]);

  React.useEffect(() => {
    if (originalValue) {
      const original = data.find((el) => el.title === originalValue) || null;
      setValue(original);
    }
  }, [resetToOriginal, originalValue, data]);

  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Autocomplete
          sx={{ width: !fullWidth && width ? width : undefined }}
          open={open}
          disablePortal
          value={value}
          onOpen={handleOpen}
          onClose={handleClose}
          isOptionEqualToValue={(option, value) => option.title === value.title}
          getOptionLabel={(option) => option.title}
          options={options}
          fullWidth={fullWidth}
          clearOnEscape
          onChange={(_e, newValue) => {
            setValue(newValue);
            onChange(newValue);
          }}
          renderInput={(params) => (
            <TextField {...params} label={label} helperText={helperText} />
          )}
        />
        {resetButton && (
          <IconButton onClick={handleResetButton}>
            <VscDebugRestart />
          </IconButton>
        )}
        {clearButton && (
          <IconButton onClick={handleClearField}>
            <MdOutlineClear />
          </IconButton>
        )}
      </Stack>
      <Stack
        flexDirection="row"
        flexWrap="wrap"
        alignItems="center"
        justifyContent="start"
        gap={4}
        sx={{
          height: found ? height : 0,
          overflowY: "auto",
          transition: "0.35s",
          mt: 2,
        }}
      >
        {children}
      </Stack>
    </Box>
  );
}