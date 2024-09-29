import * as React from "react";
import { Switch } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { changeTheme } from "@/redux/reducers";

export default function ThemeButton() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.mode);
  return (
    <React.Fragment>
      <Switch
        sx={{ m: 1 }}
        checked={mode === "dark" ? true : false}
        onChange={() => {
          if (mode === "dark") {
            dispatch(changeTheme("light"));
          } else {
            dispatch(changeTheme("dark"));
          }
        }}
        inputProps={{ "aria-label": "controlled" }}
      />
    </React.Fragment>
  );
}
