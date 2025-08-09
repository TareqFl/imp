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
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useRouter } from "next/navigation";
import {
  setAdminIsTyping,
  setAllChats,
  setClientIsTyping,
  setClientsRequests,
  setCurrentChat,
  setDemoAudio,
} from "@/redux/reducers";
import {
  collection,
  onSnapshot,
  query,
  Timestamp,
  where,
} from "firebase/firestore";
import { Chat, Chats, RecieveRequestedText } from "@/const";
// import { db } from "@/firebase";
import _ from "lodash";
const drawerWidth = 240;

export default function ClientAppBar({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useRouter();
  const dispatch = useAppDispatch();
  const account = useAppSelector((state) => state.user);
  const { chatId } = useAppSelector((state) => state.chats);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);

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
            <ListItemText primary={account ? account.user : "Loading..."} />
          </ListItemButton>
        }
      >
        {account?.photoURL && (
          <Avatar
            src={account.photoURL}
            alt="User Photo"
            sx={{ width: 56, height: 56 }}
          />
        )}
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
        <ListItemButton onClick={() => navigate.push("/client")}>
          <ListItemText primary="Projects" />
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

  // React.useEffect(() => {
  //   const { email } = account;
  //   // Collection SnapShot
  //   const q = query(collection(db, "requests"), where("client", "==", email));
  //   onSnapshot(q, (docs) => {
  //     let newDocs = [] as Array<RecieveRequestedText>;

  //     docs.forEach((doc) => {
  //       const request = doc.data() as RecieveRequestedText;
  //       const docDate = request.date as unknown as Timestamp;

  //       const {
  //         client,
  //         language,
  //         note,
  //         progress,
  //         theme,
  //         text,
  //         assignedTo,
  //         approved,
  //         soundCardsSelected,
  //         editor,
  //       } = request;
  //       newDocs.push({
  //         id: doc.id,
  //         client,
  //         language,
  //         note,
  //         progress,
  //         theme,
  //         text,
  //         assignedTo,
  //         approved,
  //         soundCardsSelected,
  //         editor,
  //         date: new Date(docDate.seconds * 1000).toLocaleDateString(),
  //       });
  //     });

  //     dispatch(setClientsRequests(newDocs));
  //   });

  //   // Chats
  //   onSnapshot(collection(db, "chats"), (docs) => {
  //     const chatsArr: Array<Chats> = [];

  //     docs.forEach((doc) => {
  //       const { chats, adminIsTyping, clientIsTyping, date, audio } =
  //         doc.data() as {
  //           chats: Array<Chat>;
  //           clientIsTyping: boolean;
  //           adminIsTyping: boolean;
  //           date: string;
  //           audio: boolean;
  //         };
  //       if (_.some(chats, { email })) {
  //         chatsArr.push({
  //           chatId: doc.id,
  //           chats,
  //           adminIsTyping,
  //           clientIsTyping,
  //           date,
  //           audio,
  //         });
  //       }
  //       if (doc.id === chatId) {
  //         dispatch(setCurrentChat(chats));
  //         dispatch(setClientIsTyping(clientIsTyping));
  //         dispatch(setAdminIsTyping(adminIsTyping));
  //         dispatch(setDemoAudio(audio));
  //       }
  //     });
  //     dispatch(setAllChats(chatsArr));
  //   });
  // }, [account, chatId]);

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
