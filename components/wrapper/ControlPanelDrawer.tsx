"use client";
import * as React from "react";
import { styled, useTheme, Theme, CSSObject } from "@mui/material/styles";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import {
  ListItemText,
  ListItemIcon,
  ListItemButton,
  ListItem,
  Drawer as MuiDrawer,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Divider,
  List,
  Button,
  Badge,
} from "@mui/material";
import {
  ChevronRight as ChevronRightIcon,
  ChevronLeft as ChevronLeftIcon,
  Menu as MenuIcon,
  People,
  Chat as ChatIcon,
  Assignment,
  RecentActors,
} from "@mui/icons-material";
import {
  CategoriesType,
  CategoryType,
  Chat,
  Chats,
  CountriesCodeType,
  CountryCodeType,
  EventsType,
  EventType,
  ICLIENTS,
  LanguageCodeType,
  LanguagesCodesType,
  LanguagesType,
  LanguageType,
  RecieveRequestedText,
  TeamMember,
} from "@/const";
// import { db } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setAdminIsTyping,
  setAllChats,
  setCategory,
  setClientIsTyping,
  setClients,
  setClientsRequests,
  setCountryCode,
  setCurrentChat,
  setDemoAudio,
  setEventType,
  setLanugage,
  setLanugageCode,
  setManagementModal,
  setTeam,
} from "@/redux/reducers";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import ThemeButton from "../ThemeButton";
import CustomModal from "../CustomModals.tsx/CustomModal";
import TeamSoundCardsManagementComps from "../CustomModals.tsx/TeamSoundCardsManagementComps";
import TeamManagementModalComps from "../CustomModals.tsx/TeamManagementModalComps";
import UserAvatar from "../UserAvatar";
import Logo from "../Logo";
import AudioPlayer from "../AudioPlayer";

const drawerItems: Array<{
  text: string;
  IconComponent: React.FC;
  gate: string;
}> = [
  { text: "Chat", IconComponent: ChatIcon, gate: "/controlPanel/chatPage" },
  {
    text: "Team Management",
    IconComponent: People,
    gate: "/controlPanel/teamManagement",
  },
  {
    text: "Clients",
    IconComponent: RecentActors,
    gate: "/controlPanel/clients",
  },
  { text: "Request", IconComponent: Assignment, gate: "/controlPanel" },
];

// const drawerWidth = 240;
const drawerWidth = 285;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

export default function ControlPanelDrawer({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useRouter();

  const dispatch = useAppDispatch();

  const clients = useAppSelector((state) => state.clients);

  const managementModal = useAppSelector((state) => state.managementModal);

  const { chatId } = useAppSelector((state) => state.chats);

  const theme = useTheme();

  const [open, setOpen] = React.useState(false);

  const [pendingRequests, setPendingRequests] = React.useState(0);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  // React.useEffect(() => {
  //   // Collection SnapShot
  //   const q = query(collection(db, "requests"), orderBy("date", "desc"));
  //   onSnapshot(q, (docs) => {
  //     let newDocs = [] as Array<RecieveRequestedText>;
  //     let pending = 0;
  //     docs.forEach((doc) => {
  //       const request = doc.data() as RecieveRequestedText;
  //       const docDate = request.date as unknown as Timestamp;

  //       // to capture number of new requests or unhandled requests
  //       if (request.progress === "Pending") {
  //         pending = pending + 1;
  //       }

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
  //     setPendingRequests((prev) => (prev = pending));

  //     dispatch(setClientsRequests(newDocs));
  //   });
  //   // Team Snapshot
  //   onSnapshot(collection(db, "members"), (docs) => {
  //     let team = [] as Array<TeamMember>;
  //     let clients = [] as Array<ICLIENTS>;
  //     docs.forEach((doc) => {
  //       const { email, isAdmin, isTeam, user, human, isClient, isEditor } =
  //         doc.data();

  //       if (isAdmin || isTeam) {
  //         team.push({
  //           email,
  //           isAdmin,
  //           isTeam,
  //           user,
  //           human,
  //           id: doc.id,
  //           isEditor,
  //         } as TeamMember);
  //       } else if (isClient) {
  //         clients.push({
  //           email,
  //           user,
  //         });
  //       }
  //     });
  //     dispatch(setTeam(team));
  //     dispatch(setClients(clients));
  //   });
  //   // categories Snapshot
  //   onSnapshot(collection(db, "categories"), (docs) => {
  //     let categories = [] as CategoriesType;

  //     docs.forEach((doc) => {
  //       const { category } = doc.data() as CategoryType;
  //       categories.push({ category, id: doc.id });
  //     });
  //     dispatch(setCategory(categories));
  //   });
  //   // countries codes Snapshot
  //   onSnapshot(collection(db, "countriesCodes"), (docs) => {
  //     let countryCodes = [] as CountriesCodeType;

  //     docs.forEach((doc) => {
  //       const { countryCode } = doc.data() as CountryCodeType;
  //       countryCodes.push({ countryCode, id: doc.id });
  //     });
  //     dispatch(setCountryCode(countryCodes));
  //   });
  //   // languages Snapshot
  //   onSnapshot(collection(db, "languages"), (docs) => {
  //     let languages = [] as LanguagesType;

  //     docs.forEach((doc) => {
  //       const { language } = doc.data() as LanguageType;
  //       languages.push({ language, id: doc.id });
  //     });
  //     dispatch(setLanugage(languages));
  //   });
  //   // languages Snapshot
  //   onSnapshot(collection(db, "languagesCodes"), (docs) => {
  //     let languagesCodes = [] as LanguagesCodesType;

  //     docs.forEach((doc) => {
  //       const { languageCode } = doc.data() as LanguageCodeType;
  //       languagesCodes.push({ id: doc.id, languageCode });
  //     });
  //     dispatch(setLanugageCode(languagesCodes));
  //   });
  //   // languages Snapshot
  //   onSnapshot(collection(db, "eventsTypes"), (docs) => {
  //     let eventsTypes = [] as EventsType;

  //     docs.forEach((doc) => {
  //       const { eventType } = doc.data() as EventType;
  //       eventsTypes.push({ id: doc.id, eventType });
  //     });
  //     dispatch(setEventType(eventsTypes));
  //   });
  // }, []);

  // React.useEffect(() => {
  //   // chats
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

  //       chatsArr.push({
  //         chatId: doc.id,
  //         chats,
  //         adminIsTyping,
  //         clientIsTyping,
  //         date,
  //         audio,
  //       });

  //       if (doc.id === chatId) {
  //         dispatch(setCurrentChat(chats));
  //         dispatch(setClientIsTyping(clientIsTyping));
  //         dispatch(setAdminIsTyping(adminIsTyping));
  //         dispatch(setDemoAudio(audio));
  //       }
  //     });
  //     dispatch(setAllChats(chatsArr));
  //   });
  // }, [chatId]);

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              marginRight: 5,
              ...(open && { display: "none" }),
            }}
          >
            <MenuIcon />
          </IconButton>

          <Logo
            sx={{ color: "white", fontWeight: "bold" }}
            color="#fff"
            component="div"
          />

          <Box flex={1} />
          <Button color="inherit" onClick={() => navigate.replace("/")}>
            <Typography>Home</Typography>
          </Button>
          {/* Light Mode || Dark Mode */}
          <ThemeButton />
          <UserAvatar />
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "rtl" ? (
              <ChevronRightIcon />
            ) : (
              <ChevronLeftIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {drawerItems.map((el, index) => {
            const { text, IconComponent } = el;

            if (index == 2) {
              return (
                <React.Fragment key={index}>
                  <Divider
                    sx={{ opacity: open ? 1 : 0, height: open ? "auto" : 0 }}
                  >
                    <Typography
                      sx={{ opacity: open ? 1 : 0, transition: "1s" }}
                    >
                      Client
                    </Typography>
                  </Divider>
                  <ListItem key={text} disablePadding sx={{ display: "block" }}>
                    <ListItemButton
                      onClick={() => navigate.replace(el.gate)}
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                      }}
                    >
                      <Badge
                        badgeContent={open ? 0 : clients.length.toString()}
                        color="error"
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 0,
                            mr: open ? 3 : "auto",
                            justifyContent: "center",
                          }}
                        >
                          {<IconComponent />}
                        </ListItemIcon>
                      </Badge>

                      <ListItemText sx={{ opacity: open ? 1 : 0 }}>
                        <Box
                          display={"flex"}
                          flexDirection={"row"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                          paddingRight={2}
                        >
                          <Typography>{text}</Typography>
                          <Badge
                            badgeContent={`Total ${
                              open ? clients.length.toString() : 0
                            }`}
                            color="error"
                          ></Badge>
                        </Box>
                      </ListItemText>
                    </ListItemButton>
                  </ListItem>
                </React.Fragment>
              );
            } else if (index === 3) {
              return (
                <React.Fragment key={text}>
                  <ListItem disablePadding sx={{ display: "block" }}>
                    <ListItemButton
                      onClick={() => navigate.replace(el.gate)}
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                      }}
                    >
                      <Badge
                        badgeContent={open ? 0 : pendingRequests.toString()}
                        color="error"
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 0,
                            mr: open ? 3 : "auto",
                            justifyContent: "center",
                          }}
                        >
                          {<IconComponent />}
                        </ListItemIcon>
                      </Badge>

                      <ListItemText sx={{ opacity: open ? 1 : 0 }}>
                        <Box
                          display={"flex"}
                          flexDirection={"row"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                          paddingRight={2}
                        >
                          <Typography>{text}</Typography>
                          <Badge
                            badgeContent={`New ${
                              open ? pendingRequests.toLocaleString() : 0
                            }`}
                            color="error"
                          ></Badge>
                        </Box>
                      </ListItemText>
                    </ListItemButton>
                  </ListItem>
                </React.Fragment>
              );
            } else if (index == 1) {
              return (
                <React.Fragment key={text}>
                  <ListItem disablePadding sx={{ display: "block" }}>
                    <ListItemButton
                      onClick={() => navigate.replace(el.gate)}
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                      }}
                    >
                      {/* <Badge badgeContent={open ? 0 : index + 1} color="error"> */}
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: open ? 3 : "auto",
                          justifyContent: "center",
                        }}
                      >
                        {<IconComponent />}
                      </ListItemIcon>
                      {/* </Badge> */}

                      <ListItemText sx={{ opacity: open ? 1 : 0 }}>
                        <Box
                          display={"flex"}
                          flexDirection={"row"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                          paddingRight={2}
                        >
                          <Typography>{text}</Typography>
                          {/* <Badge
                        badgeContent={`New ${open ? index + 1 : 0}`}
                        color="error"
                      ></Badge> */}
                        </Box>
                      </ListItemText>
                    </ListItemButton>
                  </ListItem>
                </React.Fragment>
              );
            } else {
              return (
                <React.Fragment key={text}>
                  <ListItem disablePadding sx={{ display: "block" }}>
                    <ListItemButton
                      onClick={() => navigate.replace(el.gate)}
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: open ? 3 : "auto",
                          justifyContent: "center",
                        }}
                      >
                        {<IconComponent />}
                      </ListItemIcon>

                      <ListItemText sx={{ opacity: open ? 1 : 0 }}>
                        <Box
                          display={"flex"}
                          flexDirection={"row"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                          paddingRight={2}
                        >
                          <Typography>{text}</Typography>
                        </Box>
                      </ListItemText>
                    </ListItemButton>
                  </ListItem>
                </React.Fragment>
              );
            }
          })}
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader />
        <AudioPlayer />
        <CustomModal
          open={managementModal.open}
          onClose={() =>
            dispatch(setManagementModal({ ...managementModal, open: false }))
          }
        >
          {managementModal.type === "soundCard" && (
            <React.Fragment>
              <TeamSoundCardsManagementComps />
            </React.Fragment>
          )}
          {managementModal.type === "team" && (
            <React.Fragment>
              <TeamManagementModalComps />
            </React.Fragment>
          )}
        </CustomModal>
        {children}
      </Box>
    </Box>
  );
}
