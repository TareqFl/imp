import { InputName } from "@/const";
// import { db } from "@/firebase";
import { useAppSelector } from "@/redux/hooks";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import React from "react";
import { toast } from "react-toastify";
type INPUTTYPE = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
const CategoryAndSettingsForm = () => {
  const categoryAndSettings = useAppSelector(
    (state) => state.categoryAndSettings
  );

  const [fields, setFields] = React.useState({
    category: "",
    countryCode: "",
    language: "",
    languageCode: "",
    eventType: "",
  });

  const { category, countryCode, language, languageCode, eventType } = fields;

  const handleChange = (e: INPUTTYPE) => {
    const {
      target: { name, value },
    } = e;
    const switchName = name as InputName;

    switch (switchName) {
      case "Category":
        setFields((prev) => ({
          ...prev,
          category:
            value.length > 0 ? value[0].toUpperCase() + value.slice(1) : value,
        }));
        break;
      case "Country Code LB-US":
        setFields((prev) => ({ ...prev, countryCode: value.toUpperCase() }));
        break;
      case "Language":
        setFields((prev) => ({
          ...prev,
          language:  value.length > 0 ? value[0].toUpperCase() + value.slice(1) : value,
        }));
        break;
      case "Language Code":
        setFields((prev) => ({ ...prev, languageCode: value.toUpperCase() }));
        break;

      case "Event Type":
        setFields((prev) => ({
          ...prev,
          eventType:  value.length > 0 ? value[0].toUpperCase() + value.slice(1) : value,
        }));
        break;

      default:
        break;
    }
  };

  const submitCategory = async () => {
    // // find a registered category in order to prevent duplication.
    // const capturedValue = categoryAndSettings.category.find(
    //   (el) => el.category === category
    // );
    // if (capturedValue)
    //   return toast(`${category} already exists`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });

    // try {
    //   const docRef = collection(db, "categories");
    //   await addDoc(docRef, { category });
    //   toast(`New category added ${category}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setFields((prev) => ({ ...prev, category: "" }));
    // } catch (error) {
    //   toast(`Failed to add ${category}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const submitCountryCode = async () => {
    // // find a registered country code in order to prevent duplication.
    // const capturedValue = categoryAndSettings.countryCode.find(
    //   (el) => el.countryCode === countryCode
    // );
    // if (capturedValue)
    //   return toast(`${countryCode} already exists`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // try {
    //   const docRef = collection(db, "countriesCodes");
    //   await addDoc(docRef, { countryCode });
    //   toast(`New country code added ${countryCode}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setFields((prev) => ({ ...prev, countryCode: "" }));
    // } catch (error) {
    //   toast(`Failed to add ${countryCode}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const submitLanguage = async () => {
    // // find a registered language in order to prevent duplication.
    // const capturedValue = categoryAndSettings.language.find(
    //   (el) => el.language === language
    // );
    // if (capturedValue)
    //   return toast(`${language}   already exists`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // try {
    //   const docRef = collection(db, "languages");
    //   await addDoc(docRef, { language, languageCode });
    //   toast(`New Language added ${language} ${languageCode}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setFields((prev) => ({ ...prev, language: "", languageCode: "" }));
    // } catch (error) {
    //   toast(`Failed to add  ${language} ${languageCode}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const submitLanguageCode = async () => {
    // // find a registered language code in order to prevent duplication.
    // const capturedValue = categoryAndSettings.languageCode.find(
    //   (el) => el.languageCode === languageCode
    // );
    // if (capturedValue)
    //   return toast(`${languageCode}   already exists`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // try {
    //   const docRef = collection(db, "languagesCodes");
    //   await addDoc(docRef, { languageCode });
    //   toast(`New Language added  ${languageCode}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setFields((prev) => ({ ...prev, languageCode: "" }));
    // } catch (error) {
    //   toast(`Failed to add  ${languageCode}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const submitEventType = async () => {
    // // find a registered event type in order to prevent duplication.
    // const capturedValue = categoryAndSettings.eventTypes.find(
    //   (el) => el.eventType === eventType
    // );
    // if (capturedValue)
    //   return toast(`${eventType}   already exists`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // try {
    //   const docRef = collection(db, "eventsTypes");
    //   await addDoc(docRef, { eventType });
    //   toast(`New Event Type added  ${eventType}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setFields((prev) => ({ ...prev, eventType: "" }));
    // } catch (error) {
    //   toast(`Failed to add  ${eventType}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };

  return (
    <Stack gap={4}>
      <Typography variant="h5">Category And Settings Form</Typography>
      <Stack direction="row" gap={6}>
        {/* Category */}
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <TextField
            autoComplete="off"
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
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <TextField
            autoComplete="off"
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
        {/* Language  */}

        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <TextField
            autoComplete="off"
            value={language}
            label="Add Language"
            name="Language"
            onChange={handleChange}
          />

          <Button
            variant="contained"
            disabled={language.length < 1}
            onClick={submitLanguage}
          >
            Add
          </Button>
        </Stack>

        {/* Language code */}
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <TextField
            autoComplete="off"
            value={languageCode}
            label="Add Language Code"
            name="Language Code"
            onChange={handleChange}
          />
          <Button
            variant="contained"
            disabled={languageCode.length < 2}
            onClick={submitLanguageCode}
          >
            Add
          </Button>
        </Stack>
        {/* Language code */}
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <TextField
            autoComplete="off"
            value={eventType}
            label="Add Event Type"
            name="Event Type"
            onChange={handleChange}
          />
          <Button
            variant="contained"
            disabled={eventType.length < 1}
            onClick={submitEventType}
          >
            Add
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default CategoryAndSettingsForm;
