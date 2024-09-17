import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import { Box, Button, IconButton, Stack } from "@mui/material";
import { AutoCompleteData, InputName } from "@/const";
import { MdClear, MdOutlineClear } from "react-icons/md";
import { VscDebugRestart } from "react-icons/vsc";

function sleep(duration: number): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, duration);
  });
}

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
  const [options, setOptions] = React.useState<typeof data>([]);
  const [loading, setLoading] = React.useState(false);
  const [value, setValue] = React.useState<AutoCompleteData | null>(null);

  const handleOpen = () => {
    setOpen(true);
    // (async () => {
    //   setLoading(true);
    //   await sleep(1e3);
    //   setLoading(false);

    // })();
    setOptions([...data]);
  };

  const handleClose = () => {
    setOpen(false);
    setOptions([]);
  };
  const handleClearField = () => {
    setValue(null); // Reset the Autocomplete value
    onChange(null); // Call onChange to reset parent state if needed
  };
  const handleResetButton = () => {
    if (originalValue) {
      const original = data.filter((el) => el.title === originalValue)[0];
      setValue(original);
      onChange(original);
    }
  };

  // clear field
  React.useEffect(() => {
    setValue(null);
    onChange(null);
  }, [clearField]);

  // reset to orignal doc value
  React.useEffect(() => {
    if (originalValue) {
      const original = data.filter((el) => el.title === originalValue)[0];
      setValue(original);
    }
  }, [resetToOriginal]);
  return (
    <Box>
      <Stack
        direction={"row"}
        flex={1}
        alignItems={"center"}
        justifyContent="space-between"
      >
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
          loading={loading}
          fullWidth={fullWidth}
          clearOnEscape
          onChange={(_e, newValue) => {
            setValue(newValue);
            onChange(newValue);
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              helperText={helperText}
              // @ts-ignore
              // slotProps={{
              //   input: {
              //     ...params.InputProps,
              //     endAdornment: (
              //       <React.Fragment>
              //         {loading ? (
              //           <CircularProgress color="inherit" size={20} />
              //         ) : null}
              //         {params.InputProps.endAdornment}
              //       </React.Fragment>
              //     ),
              //   },
              // }}
            />
          )}
        />
        {resetButton && (
          <React.Fragment>
            <IconButton onClick={handleResetButton}>
              <VscDebugRestart />
            </IconButton>
          </React.Fragment>
        )}
        {clearButton && (
          <React.Fragment>
            <IconButton onClick={handleClearField}>
              <MdOutlineClear />
            </IconButton>
          </React.Fragment>
        )}
      </Stack>
      <Stack
        flexDirection={"row"}
        flexWrap={"wrap"}
        alignItems={"center"}
        justifyContent={"start"}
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
