import { TeamMember } from "@/const";
import { useAppSelector } from "@/redux/hooks";
import {
  Button,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import { VscDebugRestart } from "react-icons/vsc";
const initialState: TeamMember = {
  email: "",
  human: "Male",
  id: "",
  isAdmin: false,
  isClient: false,
  isEditor: false,
  isTeam: false,
  user: "",
};
const TeamManagementModalComps = () => {
  const team = useAppSelector((state) => state.team);
  const { id } = useAppSelector((state) => state.managementModal);
  const [member, setMember] = React.useState<TeamMember>(initialState);
  const [updatedMember, setUpdateMember] =
    React.useState<TeamMember>(initialState);
  React.useEffect(() => {
    const index = team.findIndex((el) => el.id === id);
    setMember((prev) => (prev = team[index]));
    setUpdateMember((prev) => (prev = team[index]));
  }, []);

  const { user, isTeam, email, human, isAdmin, isClient, isEditor } =
    updatedMember;

  return (
    <Stack gap={2}>
      <Stack direction="row">
        <TextField
          label="Username"
          value={user.length < 1 ? user : user[0].toUpperCase() + user.slice(1)}
          fullWidth
          onChange={(event) => {
            const {
              target: { value },
            } = event;

            setUpdateMember((prev) => ({ ...prev, user: value }));
          }}
        />
        <IconButton
          size="small"
          onClick={() =>
            setUpdateMember((prev) => ({ ...prev, user: member.user }))
          }
        >
          <VscDebugRestart />
        </IconButton>
      </Stack>
      <Stack direction="row">
        <TextField
          label="Email"
          value={email}
          fullWidth
          onChange={(event) => {
            const {
              target: { value },
            } = event;

            setUpdateMember((prev) => ({ ...prev, email: value }));
          }}
          inputMode="email"
        />
        <IconButton
          size="small"
          onClick={() =>
            setUpdateMember((prev) => ({ ...prev, email: member.email }))
          }
        >
          <VscDebugRestart />
        </IconButton>
      </Stack>

      {/* Is Admin */}
      <Stack
        direction="row"
        alignItems={"center"}
        justifyContent="space-between"
      >
        <Typography>Is Admin</Typography>
        <Stack direction="row" alignItems={"center"} gap={2}>
          <Button
            variant={isAdmin ? "contained" : "outlined"}
            onClick={() => {
              setUpdateMember((prev) => ({
                ...prev,
                isTeam: false,
                isEditor: true,
                isAdmin: true,
              }));
            }}
          >
            yes
          </Button>
          <Button
            variant={!isAdmin ? "contained" : "outlined"}
            onClick={() => {
              setUpdateMember((prev) => ({
                ...prev,
                isTeam: true,
                isAdmin: false,
              }));
            }}
          >
            no
          </Button>
          <IconButton size="small">
            <VscDebugRestart />
          </IconButton>
        </Stack>
      </Stack>
      {/* Is Admin */}
      <Stack
        direction="row"
        alignItems={"center"}
        justifyContent="space-between"
      >
        <Typography>Is Team</Typography>
        <Stack direction="row" alignItems={"center"} gap={2}>
          <Button
            variant={isTeam ? "contained" : "outlined"}
            onClick={() => {
              setUpdateMember((prev) => ({
                ...prev,
                isTeam: true,
                isAdmin: false,
              }));
            }}
          >
            yes
          </Button>
          <Button
            variant={!isTeam ? "contained" : "outlined"}
            onClick={() => {
              setUpdateMember((prev) => ({
                ...prev,
                isTeam: false,
                isAdmin: true,
              }));
            }}
          >
            no
          </Button>
          <IconButton size="small">
            <VscDebugRestart />
          </IconButton>
        </Stack>
      </Stack>
      {/* Is Admin */}
      <Stack
        direction="row"
        alignItems={"center"}
        justifyContent="space-between"
      >
        <Typography>Is Editor</Typography>
        <Stack direction="row" alignItems={"center"} gap={2}>
          <Button
            variant={isEditor ? "contained" : "outlined"}
            onClick={() => {
              setUpdateMember((prev) => ({ ...prev, isEditor: true }));
            }}
          >
            yes
          </Button>
          <Button
            variant={!isEditor ? "contained" : "outlined"}
            onClick={() => {
              if (isAdmin) {
                setUpdateMember((prev) => ({
                  ...prev,

                  isEditor: true,
                }));
                return;
              }
              setUpdateMember((prev) => ({
                ...prev,

                isEditor: false,
              }));
            }}
          >
            no
          </Button>
          <IconButton size="small">
            <VscDebugRestart />
          </IconButton>
        </Stack>
      </Stack>
      {/* End */}

      <Typography variant="caption" textAlign={"center"}>
        *An Admin is always an Editor*
      </Typography>

      <Button
        fullWidth
        variant="contained"
        disabled={JSON.stringify(member) === JSON.stringify(updatedMember)}
      >
        Submit
      </Button>
    </Stack>
  );
};

export default TeamManagementModalComps;
