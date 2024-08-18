"use client";
import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Menu, { MenuProps } from "@mui/material/Menu";
import {
  MenuItem,
  Divider,
  Button,
  Stack,
  Box,
  Typography,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Archive,
  Campaign,
  Edit,
  FileCopy,
  Mic,
  TheaterComedy,
} from "@mui/icons-material";
import { IconType } from "react-icons";

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "center",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    width: 800,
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

const RepeatedMenu = ({
  title,
  subtitle,
  Icon,
  handleClose,
}: {
  title: string;
  subtitle: string;
  Icon: typeof Edit | IconType;
  handleClose: Function;
}) => {
  return (
    <MenuItem
      onClick={() => handleClose()}
      disableRipple
      sx={{
        width: 200,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stack flexDirection={"row"} alignItems={"center"}>
        {<Icon />}
        {title}
      </Stack>
      <Typography variant="caption">{subtitle}</Typography>
    </MenuItem>
  );
};

export default function UseCases() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        id="demo-customized-button"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        variant="contained"
        disableElevation
        onClick={handleClick}
        onMouseOver={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
        fullWidth
      >
        Use cases
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        sx={{ marginTop: 2 }}
      >
        <Stack flexDirection={"row"} width={"100%"}>
          <Box
            width={"50%"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            Picture
          </Box>
          {/* <Divider orientation="vertical" variant="middle" flexItem /> */}
          <Stack
            flexDirection={"row"}
            alignItems={"center"}
            justifyContent={"start"}
            flexWrap={"wrap"}
          >
            <RepeatedMenu
              handleClose={handleClose}
              title="Voice Over"
              subtitle="Choose A Voice You Like"
              Icon={Edit}
            />
            <RepeatedMenu
              handleClose={handleClose}
              title="Anasheed"
              subtitle="Touching Melodies"
              Icon={FileCopy}
            />
            <Divider sx={{ my: 0.5 }} />
            <RepeatedMenu
              handleClose={handleClose}
              title="Podcast"
              subtitle="Schedule With Us"
              Icon={Mic}
            />
            <RepeatedMenu
              handleClose={handleClose}
              title="Advertising"
              subtitle="Use Our Platform"
              Icon={Campaign}
            />
            <Divider sx={{ my: 0.5 }} />
            <RepeatedMenu
              handleClose={handleClose}
              title="Theater"
              subtitle="Theater Production Assistance"
              Icon={TheaterComedy}
            />
            <RepeatedMenu
              handleClose={handleClose}
              title="Celebrations"
              subtitle="Custom Celebration Audio Tracks"
              Icon={Archive}
            />
          </Stack>
        </Stack>
      </StyledMenu>
    </div>
  );
}
