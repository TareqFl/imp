"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";

import { BsCoin } from "react-icons/bs";
import { CiCalendar } from "react-icons/ci";
import { IoIosSettings } from "react-icons/io";
import { Avatar } from "@mui/material";
import { MdOutlineMovie } from "react-icons/md";
import Logo from "../Logo";
import { logoColor } from "@/theme";
import { useAppSelector } from "@/redux/hooks";

const drawerWidth = 240;

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * Remove this when copying and pasting into your project.
   */
  // window?: () => Window;
  children: React.ReactNode;
}

export default function ClientAppBar(props: Props) {
  const user = useAppSelector((state) => state.user);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);

  const {
    //  window,
    children,
  } = props;

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const drawer = (
    <div>
      <ListItem
        secondaryAction={
          <ListItemButton>
            <ListItemText primary={user ? user.user : ""} />
          </ListItemButton>
        }
      >
        <Avatar
          src={user ? user.photoURL : ""}
          alt="User Photo"
          sx={{ width: 56, height: 56 }}
        />
      </ListItem>
      <Divider />
      <ListItem
        secondaryAction={
          <ListItemButton>
            <ListItemText primary="Add Credit" />
          </ListItemButton>
        }
      >
        <ListItemText primary={"Credit"} secondary="1000 C" />
      </ListItem>
      <Divider />
      <ListItem>
        <ListItemIcon>
          <MdOutlineMovie />
        </ListItemIcon>
        <ListItemButton>
          <ListItemText primary="Production" />
        </ListItemButton>
      </ListItem>
      <Divider />
      <ListItem>
        <ListItemIcon>
          <BsCoin />
        </ListItemIcon>
        <ListItemButton>
          <ListItemText primary="Pricing" />
        </ListItemButton>
      </ListItem>
      <ListItem>
        <ListItemIcon>
          <CiCalendar />
        </ListItemIcon>
        <ListItemButton>
          <ListItemText primary="Subscription" />
        </ListItemButton>
      </ListItem>
      <ListItem>
        <ListItemIcon>
          <IoIosSettings />
        </ListItemIcon>
        <ListItemButton>
          <ListItemText primary="Settings" />
        </ListItemButton>
      </ListItem>
    </div>
  );

  // Remove this const when copying and pasting into your project.
  // const container =
  //   window !== undefined ? () => window().document.body : undefined;

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Logo color={logoColor} component="div" sx={{ fontWeight: "bold" }} />
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
        <Drawer
          // container={container}
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
