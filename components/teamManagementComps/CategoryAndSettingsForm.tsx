import { InputName } from "@/const";
import { db } from "@/firebase";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import React from "react";
import { toast } from "react-toastify";
type INPUTTYPE = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
const CategoryAndSettingsForm = () => {
  const [fields, setFields] = React.useState({
    category: "",
    countryCode: "",
    language: "",
    languageCode: "",
  });

  const { category, countryCode, language, languageCode } = fields;

  const handleChange = (e: INPUTTYPE) => {
    const {
      target: { name, value },
    } = e;
    const switchName = name as InputName;

    switch (switchName) {
      case "Category":
        setFields((prev) => ({ ...prev, category: value }));
        break;
      case "Country Code LB-US":
        setFields((prev) => ({ ...prev, countryCode: value.toUpperCase() }));
        break;
      case "Language":
        setFields((prev) => ({ ...prev, language: value }));
        break;
      case "Language Code":
        setFields((prev) => ({ ...prev, languageCode: value.toUpperCase() }));
        break;

      default:
        break;
    }
  };

  const submitCategory = async () => {
    try {
      const docRef = collection(db, "categories");
      await addDoc(docRef, { category });
      toast(`New category added ${category}`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
      setFields((prev) => ({ ...prev, category: "" }));
    } catch (error) {
      toast(`Failed to add ${category}`, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  };
  const submitCountryCode = async () => {
    try {
      const docRef = collection(db, "countriesCodes");
      await addDoc(docRef, { countryCode });
      toast(`New country code added ${countryCode}`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
      setFields((prev) => ({ ...prev, countryCode: "" }));
    } catch (error) {
      toast(`Failed to add ${countryCode}`, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  };
  const submitLanguage = async () => {
    try {
      const docRef = collection(db, "languages");
      await addDoc(docRef, { language, languageCode });
      toast(`New Language added ${language} ${languageCode}`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
      setFields((prev) => ({ ...prev, language: "", languageCode: "" }));
    } catch (error) {
      toast(`Failed to add  ${language} ${languageCode}`, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  };

  return (
    <Stack gap={4}>
      <Typography variant="h5">Category And Settings Form</Typography>

      {/* Category */}
      <Stack direction={"row"} alignItems={"center"} gap={4}>
        <TextField
          value={category}
          label="Add Category"
          name="Category"
          onChange={handleChange}
        />
        <Button
          variant="contained"
          disabled={category.length < 3}
          onClick={submitCategory}
        >
          Add
        </Button>
      </Stack>
      {/* Country Code */}
      <Stack direction={"row"} alignItems={"center"} gap={4}>
        <TextField
          value={countryCode}
          label="Add Country Code LB-US"
          name="Country Code LB-US"
          onChange={handleChange}
        />
        <Button
          variant="contained"
          disabled={countryCode.length < 2}
          onClick={submitCountryCode}
        >
          Add
        </Button>
      </Stack>
      {/* Language and Code */}
      <Stack direction={"column"}>
        <Stack direction={"row"} alignItems={"center"} gap={4}>
          <TextField
            value={language}
            label="Add Language"
            name="Language"
            onChange={handleChange}
          />
          <TextField
            value={languageCode}
            label="Add Language Code"
            name="Language Code"
            onChange={handleChange}
          />
          <Button
            variant="contained"
            disabled={languageCode.length < 1 || language.length < 1}
            onClick={submitLanguage}
          >
            Add
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default CategoryAndSettingsForm;
