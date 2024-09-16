"use client";
import * as React from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { Button, Tooltip } from "@mui/material";
import { setRequestedText } from "@/redux/reducers";
import CustomTooltip from "@/components/CustomTooltip";

const options = ["Arabic", "English", "French"];

const ITEM_HEIGHT = 48;

export default function LanguagePicker() {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedVoiceOver);
  // const { language } = requestedText;
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  // const handleLanguage = (language: string) => {
  //   dispatch(setRequestedText({ ...requestedText, language }));
  //   setAnchorEl(null);
  // };

  return (
    <div>
      <CustomTooltip title="Pick Voice over Language" followCursor={true}>
        <Button
          aria-label="more"
          id="long-button"
          aria-controls={open ? "long-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-haspopup="true"
          variant="contained"
          fullWidth
          onClick={handleClick}
        >
          {/* {language ? language : "Pick Language *"} */}
        </Button>
      </CustomTooltip>
      <Menu
        id="long-menu"
        MenuListProps={{
          "aria-labelledby": "long-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: "20ch",
          },
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option}
            // onClick={() => handleLanguage(option)}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
