import { SOUNDCARD, TeamMember } from "@/const";
import { db, storage } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { RestartAlt } from "@mui/icons-material";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { doc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes } from "firebase/storage";
import React from "react";
import { IoPause, IoPlay } from "react-icons/io5";
import { MdClear } from "react-icons/md";
import { toast } from "react-toastify";
import CustomTooltip from "../CustomTooltip";
import { setCloseManagementModal } from "@/redux/reducers";
import CustomAutoComplete from "../CustomAutoComplete";
import { VscDebugRestart } from "react-icons/vsc";

const TeamSoundCardsManagementComps = () => {
  const fileRef = React.useRef<HTMLInputElement>(null);

  const dispatch = useAppDispatch();
  // this id is only to view the selected card
  //  to be edited, in case of team member name change
  //  the id must change to the new team member
  const categoryAndSettings = useAppSelector(
    (state) => state.categoryAndSettings
  );

  const managementModal = useAppSelector((state) => state.managementModal);

  const team = useAppSelector((state) => state.team);

  const allCards = useAppSelector((state) => state.soundCards.allCards);

  const initialCardIndex = allCards.findIndex(
    (el) => el.id === managementModal.id
  );
  const initialCard = allCards[initialCardIndex];

  const [form, setForm] = React.useState<SOUNDCARD>(initialCard);

  // file name to the new audio
  const [fileName, setFileName] = React.useState("");

  // disable form when theres no change
  const [disabled, setdisabled] = React.useState(true);

  const [open, setOpen] = React.useState(false);

  const [filterMember, setFilterMember] =
    React.useState<Array<TeamMember>>(team);

  const [isLoading, setIsLoading] = React.useState(false);

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isUploading, setIsuploading] = React.useState(false);

  const [resetForm, setResetForm] = React.useState({
    categoryField: false,
    countryCodeField: false,
    languageField: false,
    languageCodeField: false,
  });

  const { category, code, human, lang, language, name } = form;
  const { id } = managementModal;
  const { categoryField, countryCodeField, languageCodeField, languageField } =
    resetForm;

  const handleCancelFile = () => {
    if (!fileRef.current) return;

    fileRef.current.value = "";
    setForm((prev) => ({ ...prev, audio: initialCard.audio }));
    setFileName((prev) => (prev = ""));
  };

  const handleResetForm = () => {
    setForm((prev) => (prev = initialCard));
    setResetForm(() => ({
      categoryField: !categoryField,
      countryCodeField: !countryCodeField,
      languageField: !languageField,
      languageCodeField: !languageCodeField,
    }));
    setFileName((prev) => (prev = ""));
    setFilterMember([]);
    setOpen(false);
    if (!fileRef.current) return;
    fileRef.current.value = "";
  };
  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const {
      currentTarget: { files },
    } = event;

    if (!files) return;

    let file = files[0];
    const { name } = file;

    setForm((prev) => ({ ...prev, audio: name }));
    setFileName((prev) => (prev = name));
  };

  const handleSubmit = async () => {
    try {
      setIsuploading(true);
      const { audio, id, ...others } = form;
      const fireStoreRef = doc(db, "soundCards", id);
      await updateDoc(fireStoreRef, { ...others });
      // if (!fileRef.current?.files?.[0]) return;
      // const file = fileRef.current.files[0];
      // const audio_storage_ref = ref(storage, `audio/${id}`);
      // await uploadBytes(audio_storage_ref, file);
      if (
        fileRef.current !== null &&
        fileRef.current.files &&
        fileRef.current.files.length > 0
      ) {
        const file = fileRef.current.files[0];
        const audio_storage_ref = ref(storage, `audio/${id}`);
        await uploadBytes(audio_storage_ref, file);
      }

      toast("Sound card updated Succussfully", {
        theme: "colored",
        type: "success",
        position: "bottom-left",
      });

      dispatch(setCloseManagementModal());
    } catch (error) {
      const err = error as Error;
      toast(err.message, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    } finally {
      setIsuploading(false);
    }
  };

  React.useEffect(() => {
    if (JSON.stringify(initialCard) === JSON.stringify(form)) {
      setdisabled(true);
    } else {
      setdisabled(false);
    }
  }, [form]);

  return (
    <Stack direction={"column"} gap={2}>
      <CustomTooltip title="Reset to original Card">
        <Button endIcon={<RestartAlt />} onClick={handleResetForm}>
          Reset Form
        </Button>
      </CustomTooltip>
      <Stack direction={"row"} alignItems={"center"}>
        <TextField
          fullWidth
          autoComplete="off"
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
              newFilter[0].user.toLocaleLowerCase() ===
                value.toLocaleLowerCase()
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
        <IconButton
          disabled={name === initialCard.name}
          onClick={() => {
            setForm((prev) => ({ ...prev, name: initialCard.name }));
            setFilterMember([]);
            setOpen(false);
          }}
        >
          <VscDebugRestart />
        </IconButton>
      </Stack>

      <CustomAutoComplete
        data={categoryAndSettings.category.map((el) => ({
          id: el.id,
          title: el.category,
        }))}
        label="Category"
        onChange={(value) => {
          if (!value)
            return setResetForm((prev) => ({
              ...prev,
              categoryField: !categoryField,
            }));
          setForm((prev) => ({ ...prev, category: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        originalValue={initialCard.category}
        resetToOriginal={categoryField}
        // resetButton
      />
      <CustomAutoComplete
        data={categoryAndSettings.countryCode.map((el) => ({
          id: el.id,
          title: el.countryCode,
        }))}
        label="Country Code LB-US"
        onChange={(value) => {
          if (!value)
            return setResetForm((prev) => ({
              ...prev,
              countryCodeField: !countryCodeField,
            }));
          setForm((prev) => ({ ...prev, code: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        originalValue={initialCard.code}
        resetToOriginal={countryCodeField}
        // resetButton
      />
      <CustomAutoComplete
        data={categoryAndSettings.language.map((el) => ({
          id: el.id,
          title: el.language,
        }))}
        label="Language"
        onChange={(value) => {
          if (!value)
            return setResetForm((prev) => ({
              ...prev,
              languageField: !languageField,
            }));
          setForm((prev) => ({ ...prev, language: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        originalValue={initialCard.language}
        resetToOriginal={languageField}
        // resetButton
      />
      <CustomAutoComplete
        data={categoryAndSettings.languageCode.map((el) => ({
          id: el.id,
          title: el.languageCode,
        }))}
        label="Language Code"
        onChange={(value) => {
          if (!value)
            return setResetForm((prev) => ({
              ...prev,
              languageCodeField: !languageCodeField,
            }));
          setForm((prev) => ({ ...prev, lang: value.title }));
        }}
        height={100}
        fullWidth
        found={false}
        originalValue={initialCard.lang}
        resetToOriginal={languageCodeField}
        // resetButton
      />

      {/* <Stack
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
      <Stack direction="row" alignItems="center">
        <TextField
          fullWidth
          autoComplete="off"
          label="Category"
          value={category}
          onChange={(e) => {
            const {
              currentTarget: { value },
            } = e;
            setForm((prev) => ({ ...prev, category: value }));
          }}
        />
        <IconButton
          disabled={category === initialCard.category}
          onClick={() =>
            setForm((prev) => ({ ...prev, category: initialCard.category }))
          }
        >
          <RestartAlt />
        </IconButton>
      </Stack>
      <Stack direction="row" alignItems="center">
        <TextField
          fullWidth
          label="Country Code LB-US-CA"
          value={code}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, code: e.target.value }))
          }
        />
        <IconButton
          disabled={code === initialCard.code}
          onClick={() =>
            setForm((prev) => ({ ...prev, code: initialCard.code }))
          }
        >
          <RestartAlt />
        </IconButton>
      </Stack>
      <Stack direction="row" alignItems="center">
        <TextField
          fullWidth
          label="Language"
          value={language}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, language: e.target.value }))
          }
        />
        <IconButton
          disabled={language === initialCard.language}
          onClick={() =>
            setForm((prev) => ({ ...prev, language: initialCard.language }))
          }
        >
          <RestartAlt />
        </IconButton>
      </Stack>
      <Stack direction="row" alignItems="center">
        <TextField
          fullWidth
          label="Language Code AR-EN-FR"
          value={lang}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, lang: e.target.value }))
          }
        />
        <IconButton
          disabled={lang === initialCard.lang}
          onClick={() =>
            setForm((prev) => ({ ...prev, lang: initialCard.lang }))
          }
        >
          <RestartAlt />
        </IconButton>
      </Stack> */}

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
        <IconButton
          disabled={human === initialCard.human}
          onClick={() =>
            setForm((prev) => ({ ...prev, human: initialCard.human }))
          }
        >
          <RestartAlt />
        </IconButton>
      </FormGroup>

      <Paper variant="outlined">
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          gap={4}
          sx={{ input: { display: "none" } }}
        >
          <Button onClick={() => fileRef.current?.click()} size="small">
            Change Audio
          </Button>
          <input
            ref={fileRef}
            type="file"
            multiple={false}
            accept=".mp3, .wav"
            onChange={handleUpload}
          />
        </Stack>
      </Paper>
      <Stack direction={"row"} alignItems={"center"}>
        <Box flex={1}>
          <Typography textAlign={"center"} fontSize={12}>
            {fileName}
          </Typography>
        </Box>
        <CustomTooltip title="Reset to original sound card audio">
          <span>
            <IconButton
              onClick={handleCancelFile}
              disabled={
                fileRef.current &&
                fileRef.current.files &&
                fileRef.current.files.length > 0
                  ? false
                  : true
              }
            >
              <MdClear />
            </IconButton>
          </span>
        </CustomTooltip>
      </Stack>
      <Button onClick={handleSubmit} size="small" disabled={disabled}>
        {isUploading ? (
          <React.Fragment>
            <CircularProgress />
          </React.Fragment>
        ) : (
          " Submit"
        )}
      </Button>
    </Stack>
  );
};

export default TeamSoundCardsManagementComps;
