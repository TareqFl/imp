import { AddTeamMember, SOUNDCARD, TeamMember, UserType } from "@/const";
import { db } from "@/firebase";
import { Female } from "@mui/icons-material";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  Stack,
  TextField,
} from "@mui/material";
import { doc, getDoc, setDoc } from "firebase/firestore";
import React from "react";

const initialState: SOUNDCARD = {
  category: "",
  code: "",
  lang: "",
  language: "",
  name: "",
  sex: "Female",
};
const AddSoundCardForm = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [form, setForm] = React.useState<SOUNDCARD>(initialState);
  const { category, code, lang, language, name, sex } = form;

  const handleSubmit = async () => {
    try {
      if (
        name === "" ||
        language === "" ||
        lang === "" ||
        code === "" ||
        category === ""
      )
        return alert("Empty Fields");

      setIsLoading(true);
      const docRef = doc(db, "soundCards", name);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        await setDoc(docRef, form);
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

  return (
    <Stack flex={1} gap={1}>
      <TextField
        label="Category"
        value={category}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, category: e.target.value }))
        }
      />
      <TextField
        label="Code"
        value={code}
        onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
      />
      <TextField
        label="Language"
        value={language}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, email: e.target.value }))
        }
      />
      <TextField
        label="Lang"
        value={lang}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, email: e.target.value }))
        }
      />
      <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
        <Box>Team Type</Box>

        <FormGroup sx={{ flexDirection: "row" }}>
          <FormControlLabel
            control={<Checkbox />}
            label="Male"
            value={sex === "Male"}
            onChange={(e, v) =>
              setForm((prev) => ({ ...prev, sex: v ? "Male" : "Female" }))
            }
          />
          <FormControlLabel
            control={<Checkbox />}
            label="Female"
            value={sex === "Female"}
            onChange={(e, v) =>
              setForm((prev) => ({ ...prev, sex: v ? "Female" : "Male" }))
            }
          />
        </FormGroup>
      </Stack>
      <TextField type="file" />
      <Button
        variant="contained"
        fullWidth
        // onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? <CircularProgress /> : "Submit"}
      </Button>
    </Stack>
  );
};

export default AddSoundCardForm;
