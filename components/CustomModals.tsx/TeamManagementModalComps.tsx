import { TeamMember } from "@/const";
// import { db } from "@/firebase";
import { useAppSelector } from "@/redux/hooks";
import {
  Button,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { doc, updateDoc } from "firebase/firestore";
import React from "react";
import { VscDebugRestart } from "react-icons/vsc";
import { toast } from "react-toastify";

interface warningInterface {
  type: "email" | "userName";
  text: string;
  error: boolean;
}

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

  const [warningText, setWarningText] = React.useState<warningInterface>({
    type: "email",
    text: "",
    error: false,
  });

  const [isLoading, setIsLoading] = React.useState(false);

  const { user, isTeam, email, human, isAdmin, isEditor } = updatedMember;

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    const fact = validateEmail(email);
    if (user.length < 1) {
      setWarningText({
        type: "userName",
        text: "Please check your username field",
        error: true,
      });
      return;
    }
    if (!fact) {
      setWarningText({
        type: "email",
        text: "Please check your email must be *user@youremail.com*",
        error: true,
      });
      return;
    }

    try {
      setIsLoading(true);
      const { id, ...others } = updatedMember;
      // const docRef = doc(db, "members", id);
      // await updateDoc(docRef, { ...others });
      toast("Member Updated succussfully", {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
    } catch (error) {
      toast("Failed to update member please try again", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    const index = team.findIndex((el) => el.id === id);
    if (index !== -1) {
      setMember(team[index]);
      setUpdateMember(team[index]);
      console.log(team[index].isEditor);
    }
  }, [id, team]);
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
            if (warningText.type === "userName") {
              setWarningText({ error: false, text: "", type: "email" });
            }
          }}
          helperText={warningText.type === "userName" ? warningText.text : ""}
          error={warningText.type === "userName" ? warningText.error : false}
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
            if (warningText.type === "email") {
              setWarningText({ error: false, text: "", type: "email" });
            }
          }}
          helperText={warningText.type === "email" ? warningText.text : ""}
          error={warningText.type === "email" ? warningText.error : false}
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
      {/* Is Team */}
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
      {/* Is Editor */}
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
      {/* Male | Female */}
      <Stack
        direction="row"
        alignItems={"center"}
        justifyContent="space-between"
      >
        <Typography>Team Type</Typography>
        <Stack direction="row" alignItems={"center"} gap={2}>
          <Button
            variant={human === "Male" ? "contained" : "outlined"}
            onClick={() =>
              setUpdateMember((prev) => ({ ...prev, human: "Male" }))
            }
          >
            Male
          </Button>
          <Button
            variant={human === "Female" ? "contained" : "outlined"}
            onClick={() =>
              setUpdateMember((prev) => ({ ...prev, human: "Female" }))
            }
          >
            Female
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
        disabled={
          isLoading
            ? isLoading
            : JSON.stringify(member) === JSON.stringify(updatedMember)
        }
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </Stack>
  );
};

export default TeamManagementModalComps;
