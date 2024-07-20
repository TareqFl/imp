import * as React from "react";
import { Switch } from "@mui/material";
import { useAppContext } from "@/contextApi";

export default function ThemeButton() {
  const {
    changeTheme,
    state: { mode },
  } = useAppContext();
  return (
    <React.Fragment>
      <Switch
        sx={{ m: 1 }}
        checked={mode}
        onChange={() => changeTheme()}
        inputProps={{ "aria-label": "controlled" }}
      />
    </React.Fragment>
  );
}
