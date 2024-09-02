import { TeamMember, THuman } from "@/const";
import { db, storage } from "@/firebase";
import { useAppSelector } from "@/redux/hooks";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { addDoc, collection } from "firebase/firestore";
import { ref, uploadBytes } from "firebase/storage";
import React from "react";
import { toast } from "react-toastify";

interface UPLOAD_SOUNDCARD {
  category: string;
  code: string;
  lang: string;
  language: string;
  name: string;
  human: THuman;
}

const initialState: UPLOAD_SOUNDCARD = {
  category: "",
  code: "",

  human: "Female",
  lang: "",
  language: "",
  name: "",
};

const AddSoundCardForm = () => {
  const fileRef = React.useRef<HTMLInputElement>(null);

  const team = useAppSelector((state) => state.team);

  const [isLoading, setIsLoading] = React.useState(false);
  const [form, setForm] = React.useState<UPLOAD_SOUNDCARD>(initialState);
  const [open, setOpen] = React.useState(false);
  const [filterMember, setFilterMember] =
    React.useState<Array<TeamMember>>(team);

  const { category, code, lang, language, name, human } = form;

  const handleSubmit = async () => {
    const file = fileRef.current?.files?.[0];

    try {
      if (
        name === "" ||
        language === "" ||
        lang === "" ||
        code === "" ||
        category === "" ||
        !file
      ) {
        return toast("Empty Fields", {
          theme: "colored",
          type: "error",
          position: "bottom-left",
        });
      }

      setIsLoading(true);
      const docRef = collection(db, "soundCards");

      const doc = await addDoc(docRef, { ...form });

      const audio_storage_ref = ref(storage, `audio/${doc.id}`);

      const snapshot = await uploadBytes(audio_storage_ref, file);
      console.log(snapshot.metadata);

      setIsLoading(false);
      setForm(initialState);
      fileRef.current.value = "";
    } catch (error) {
      setIsLoading(false);
      const err = error as Error;
    }
  };

  return (
    <Stack flex={1} gap={1}>
      <Typography variant="body1">Add a new sound card</Typography>
      <TextField
        label="Member Name"
        value={name}
        onChange={(e) => {
          const {
            target: { value },
          } = e;
          setForm((prev) => ({ ...prev, name: value }));
          if (value.length === 0) {
            setFilterMember([]);
            return setOpen(false);
          }

          const newFilter: Array<TeamMember> = [];
          team.forEach((t) => {
            t.user.toLocaleLowerCase().includes(value.toLocaleLowerCase()) &&
              newFilter.push(t);
          });

          if (
            newFilter.length == 1 &&
            newFilter[0].user.toLocaleLowerCase() === value.toLocaleLowerCase()
          ) {
            setForm((prev) => ({ ...prev, name: newFilter[0].user }));
            setFilterMember([]);
            setOpen(false);
            return;
          }

          setFilterMember(newFilter);
          setOpen(true);
        }}
      />

      <Stack
        flexDirection={"row"}
        flexWrap={"wrap"}
        alignItems={"center"}
        justifyContent={"start"}
        gap={4}
        sx={{ height: open ? 100 : 0, overflowY: "auto", transition: "0.35s" }}
      >
        {filterMember.map(({ user }, index) => (
          <Button
            variant="outlined"
            key={index}
            onClick={() => {
              setForm((prev) => ({ ...prev, name: user }));
              setOpen(false);
              setFilterMember([]);
            }}
          >
            {user}
          </Button>
        ))}
      </Stack>

      <TextField
        label="Category"
        value={category}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, category: e.target.value }))
        }
      />
      <TextField
        label="Country Code LB-US-CA"
        value={code}
        onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
      />
      <TextField
        label="Language"
        value={language}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, language: e.target.value }))
        }
      />
      <TextField
        label="Language Code AR-EN-FR"
        value={lang}
        onChange={(e) => setForm((prev) => ({ ...prev, lang: e.target.value }))}
      />
      <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
        <Box>Team Type</Box>

        <FormGroup sx={{ flexDirection: "row" }}>
          <FormControlLabel
            control={<Checkbox />}
            label="Male"
            checked={human === "Male" ? true : false}
            onChange={(e, v) => setForm((prev) => ({ ...prev, human: "Male" }))}
          />
          <FormControlLabel
            control={<Checkbox />}
            label="Female"
            checked={human === "Female" ? true : false}
            onChange={(e, v) =>
              setForm((prev) => ({ ...prev, human: v ? "Female" : "Male" }))
            }
          />
        </FormGroup>
      </Stack>
      <TextField type="file" inputRef={fileRef} />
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

export default AddSoundCardForm;


