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
import { LuPartyPopper } from "react-icons/lu";
import { FaMusic, FaPodcast, FaTheaterMasks } from "react-icons/fa";
import { MdCampaign } from "react-icons/md";
import { RiVoiceprintFill } from "react-icons/ri";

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
    // width: 900,
    maxWidth: 950,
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
  onHover,
}: {
  title: string;
  subtitle: string;
  Icon: JSX.Element;
  handleClose: Function;
  onHover: Function;
}) => {
  return (
    <MenuItem
      onClick={() => handleClose()}
      onMouseEnter={() => onHover()}
      disableRipple
      sx={{
        width: 200,
        display: "flex",
        flexDirection: "column",
        gap: 0.5,
      }}
    >
      <Stack
        width={"100%"}
        flexDirection={"row"}
        alignItems={"center"}
        justifyContent={"start"}
        gap={1}
      >
        {Icon}
        {title}
      </Stack>
      <Stack
        width={"100%"}
        flexDirection={"row"}
        alignItems={"start"}
        justifyContent={"start"}
      >
        <Box sx={{ visibility: "hidden" }}> {Icon}</Box>
        <Typography variant="caption" alignSelf={"start"}>
          {subtitle}
        </Typography>
      </Stack>
    </MenuItem>
  );
};

export default function FilterButton() {
  const [displayPicture, setDp] = React.useState("Voice Over");
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
    setDp("Voice Over");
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
        Services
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
        <Stack flexDirection={"row"} width={"100%"} gap={1}>
          <Box
            width={"50%"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            {displayPicture}
          </Box>
          <Divider orientation="vertical" variant="middle" flexItem />
          <Stack
            flexDirection={"row"}
            alignItems={"center"}
            justifyContent={"start"}
            flexWrap={"wrap"}
          >
            <RepeatedMenu
              title="Voice Over"
              subtitle="Choose A Voice You Like"
              Icon={<RiVoiceprintFill size={20} color="#1976d2" />}
              handleClose={handleClose}
              onHover={() => setDp("Voice Over")}
            />
            <RepeatedMenu
              handleClose={handleClose}
              title="Anasheed"
              subtitle="Touching Melodies"
              Icon={<FaMusic size={20} color="tomato" />}
              onHover={() => setDp("Anasheed")}
            />
            <Divider sx={{ my: 0.5 }} />
            <RepeatedMenu
              handleClose={handleClose}
              title="Podcast"
              subtitle="Schedule With Us"
              Icon={<FaPodcast size={20} color="#F0A8D0" />}
              onHover={() => setDp("Podcast")}
            />
            <RepeatedMenu
              handleClose={handleClose}
              title="Advertising"
              subtitle="Use Our Platform"
              Icon={<MdCampaign size={20} color="pink" />}
              onHover={() => setDp("Advertising")}
            />
            <Divider sx={{ my: 0.5 }} />
            <RepeatedMenu
              handleClose={handleClose}
              title="Theater"
              subtitle="Theater Production Assistance"
              Icon={<FaTheaterMasks size={20} color="skyblue" />}
              onHover={() => setDp("Theater")}
            />
            <RepeatedMenu
              handleClose={handleClose}
              title="Celebrations"
              subtitle="Custom Celebration Audio Tracks"
              Icon={<LuPartyPopper size={20} color="gold" />}
              onHover={() => setDp("Celebrations")}
            />
          </Stack>
        </Stack>
      </StyledMenu>
    </div>
  );
}
