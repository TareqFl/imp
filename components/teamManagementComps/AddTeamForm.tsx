import { AddTeamMember } from "@/const";
import { db } from "@/firebase";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { doc, getDoc, setDoc } from "firebase/firestore";
import React from "react";
import { toast } from "react-toastify";

const initialState: AddTeamMember = {
  user: "",
  email: "",
  password: "",
  isAdmin: false,
  isTeam: true,
  isClient: false,
  human: "Male",
  id: "",
};
const AddTeamForm = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [form, setForm] = React.useState<AddTeamMember>(initialState);
  const { id, ...others } = form;
  const { email, isAdmin, isTeam, user, password, human } = others;

  React.useEffect(() => {}, [form]);

  const handleSubmit = async () => {
    try {
      if (user === "" || email === "" || password === "")
        return toast("Empty Fields", {
          theme: "colored",
          type: "error",
          position: "bottom-left",
        });

      setIsLoading(true);
      const docRef = doc(db, "members", email);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        await setDoc(docRef, others);
        setIsLoading(false);
        return setForm(initialState);
      } else {
        setIsLoading(false);
        return alert("Email already used");
      }
    } catch (error) {
      setIsLoading(false);
      const err = error as Error;
      alert(err.message);
    }
  };
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };
  return (
    <Stack flex={1} gap={1}>
      <Typography variant="body1">Add a new member</Typography>
      <TextField
        label="Username"
        value={user}
        onChange={(e) => setForm((prev) => ({ ...prev, user: e.target.value }))}
      />

      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, email: e.target.value }))
        }
      />

      <OutlinedInput
        id="outlined-adornment-password"
        type={showPassword ? "text" : "password"}
        placeholder="Enter you password"
        fullWidth
        value={password}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, password: e.target.value }))
        }
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={() => setShowPassword((prev) => !prev)}
              onMouseDown={handleMouseDownPassword}
              edge="end"
            >
              {showPassword ? <Visibility /> : <VisibilityOff />}
            </IconButton>
          </InputAdornment>
        }
      />

      <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
        <Box>Team Type</Box>

        <FormGroup sx={{ flexDirection: "row" }}>
          <FormControlLabel
            control={<Checkbox />}
            label="Admin"
            checked={isAdmin}
            onChange={(e, v) =>
              setForm((prev) => ({ ...prev, isAdmin: v, isTeam: !v }))
            }
          />
          <FormControlLabel
            control={<Checkbox />}
            label="Team"
            checked={isTeam}
            onChange={(e, v) =>
              setForm((prev) => ({ ...prev, isTeam: v, isAdmin: !v }))
            }
          />
          <FormControlLabel
            control={<Checkbox />}
            label="Male"
            checked={human === "Male"}
            onChange={(e, v) =>
              setForm((prev) => ({ ...prev, human: v ? "Male" : "Female" }))
            }
          />
          <FormControlLabel
            control={<Checkbox />}
            label="Female"
            checked={human === "Female"}
            onChange={(e, v) =>
              setForm((prev) => ({ ...prev, human: v ? "Female" : "Male" }))
            }
          />
        </FormGroup>
      </Stack>
      <Button
        variant="contained"
        fullWidth
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? <CircularProgress /> : "Submit"}
      </Button>
    </Stack>
  );
};

export default AddTeamForm;
