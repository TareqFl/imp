import { TeamMember, THuman } from "@/const";
import {
  //  db,
   storage } from "@/firebase";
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
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import React from "react";
import { toast } from "react-toastify";
import CustomAutoComplete from "../CustomAutoComplete";
import { v4 as uuidv4 } from "uuid";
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
  const categoryAndSettings = useAppSelector(
    (state) => state.categoryAndSettings
  );
  const [isLoading, setIsLoading] = React.useState(false);
  const [form, setForm] = React.useState<UPLOAD_SOUNDCARD>(initialState);
  const [clearFields, setClearFields] = React.useState(false);

  const { category, code, lang, language, name, human } = form;

  const handleSubmit = async () => {
    // const file = fileRef.current?.files?.[0];

    // if (
    //   name === "" ||
    //   language === "" ||
    //   lang === "" ||
    //   code === "" ||
    //   category === "" ||
    //   !file
    // ) {
    //   return toast("Empty Fields", {
    //     theme: "colored",
    //     type: "error",
    //     position: "bottom-left",
    //   });
    // }

    // try {
    //   setIsLoading(true);
    //   const docRef = collection(db, "soundCards");
    //   const audio_storage_ref = ref(storage, `audio/${uuidv4()}`);
    //   const response = await uploadBytes(audio_storage_ref, file);
    //   const {
    //     ref: { name },
    //   } = response;
    //   const audio = await getDownloadURL(audio_storage_ref);
    //   await addDoc(docRef, { ...form, audio, audioId: name });

    //   setForm(initialState);
    //   fileRef.current.value = "";
    //   setClearFields((prev) => !prev);
    // } catch (error) {
    //   toast("Something went wrong please try again", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // } finally {
    //   setIsLoading(false);
    // }
  };

  React.useEffect(() => {}, [form]);

  return (
    <Stack flex={1} gap={1}>
      <Typography variant="body1">Add a new sound card</Typography>

      <CustomAutoComplete
        data={team.map((el) => ({ id: el.id, title: el.user }))}
        label="Member Name"
        onChange={(value) => {
          if (!value) return setForm((prev) => ({ ...prev, name: "" }));
          for (const el of team) {
            if (el.user === value.title) {
              setForm((prev) => ({
                ...prev,
                human: el.human,
                name: value.title,
              }));
              break;
            }
          }
        }}
        height={100}
        fullWidth
        found={false}
        clearField={clearFields}
      />
      <CustomAutoComplete
        data={categoryAndSettings.category.map((el) => ({
          id: el.id,
          title: el.category,
        }))}
        label="Category"
        onChange={(value) => {
          if (!value) return setForm((prev) => ({ ...prev, category: "" }));
          setForm((prev) => ({ ...prev, category: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        clearField={clearFields}
      />
      <CustomAutoComplete
        data={categoryAndSettings.countryCode.map((el) => ({
          id: el.id,
          title: el.countryCode,
        }))}
        label="Country Code LB-US"
        onChange={(value) => {
          if (!value) return setForm((prev) => ({ ...prev, code: "" }));
          setForm((prev) => ({ ...prev, code: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        clearField={clearFields}
      />
      <CustomAutoComplete
        data={categoryAndSettings.language.map((el) => ({
          id: el.id,
          title: el.language,
        }))}
        label="Language"
        onChange={(value) => {
          if (!value) return setForm((prev) => ({ ...prev, language: "" }));
          setForm((prev) => ({ ...prev, language: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        clearField={clearFields}
      />
      <CustomAutoComplete
        data={categoryAndSettings.languageCode.map((el) => ({
          id: el.id,
          title: el.languageCode,
        }))}
        label="Language Code"
        onChange={(value) => {
          if (!value) return setForm((prev) => ({ ...prev, lang: "" }));
          setForm((prev) => ({ ...prev, lang: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        clearField={clearFields}
      />

      <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
        <Typography color="GrayText">Team Type</Typography>

        <FormGroup sx={{ flexDirection: "row" }}>
          <FormControlLabel
            disabled
            control={<Checkbox />}
            label="Male"
            checked={human === "Male" ? true : false}
            onChange={(e, v) => setForm((prev) => ({ ...prev, human: "Male" }))}
          />
          <FormControlLabel
            disabled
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
      <Button variant="contained" fullWidth onClick={handleSubmit}>
        {isLoading ? <CircularProgress /> : "Submit"}
      </Button>
    </Stack>
  );
};

export default AddSoundCardForm;
