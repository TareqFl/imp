"use client";
import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Menu, { MenuProps } from "@mui/material/Menu";
import { MenuItem, Button, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { LaguagesCategories, VoiceOverCategories } from "../drawer/const";
import { Language } from "@mui/icons-material";
import Flag from "react-world-flags";

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "left",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "left",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color:
      theme.palette.mode === "light"
        ? "rgb(55, 65, 81)"
        : theme.palette.grey[300],
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        ),
      },
    },
  },
}));

export default function LanguageButton() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const [filter, setFilter] = React.useState<number>(0);

  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (value: number) => {
    setAnchorEl(null);
    setFilter(value);
  };

  return (
    <div style={{ flex: 1 }}>
      <Button
        id="demo-customized-button"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        variant="outlined"
        disableElevation
        onClick={handleClick}
        sx={{ textTransform: "none" }}
        startIcon={<Language />}
      >
        <Typography flex={1}>{LaguagesCategories[filter].lang}</Typography>
        <KeyboardArrowDownIcon />
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose(filter)}
      >
        {LaguagesCategories.map((el, i) => (
          <MenuItem
            // sx={{ display: i === 0 ? "none" : "flex" }}
            key={i}
            onClick={() => handleClose(i)}
            disableRipple
            sx={{gap:2}}
          >
            {/* <EditIcon /> */}
            <Flag code={el.code} height={18} width={18}/>
            {el.lang}
          </MenuItem>
        ))}
      </StyledMenu>
    </div>
  );
}
