import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import { Box, Stack } from "@mui/material";
import { AutoCompleteData, InputName } from "@/const";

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
}: {
  label: InputName;
  width?: number;
  fullWidth?: boolean;
  data: Array<AutoCompleteData>;
  found: boolean;
  height: number;
  helperText?: string;
  onChange: (value: AutoCompleteData | null) => void;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [options, setOptions] = React.useState<typeof data>([]);
  const [loading, setLoading] = React.useState(false);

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

  return (
    <Box>
      <Autocomplete
        sx={{ width: !fullWidth && width ? width : undefined }}
        open={open}
        onOpen={handleOpen}
        onClose={handleClose}
        isOptionEqualToValue={(option, value) => option.title === value.title}
        getOptionLabel={(option) => option.title}
        options={options}
        loading={loading}
        fullWidth={fullWidth}
        onChange={(e, value) => {
          onChange(value);
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label={label}
            helperText={helperText}
            // @ts-ignore: Suppress TypeScript error for slotProps
            slotProps={{
              input: {
                ...params.InputProps,
                endAdornment: (
                  <React.Fragment>
                    {loading ? (
                      <CircularProgress color="inherit" size={20} />
                    ) : null}
                    {params.InputProps.endAdornment}
                  </React.Fragment>
                ),
              },
            }}
          />
        )}
      />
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
