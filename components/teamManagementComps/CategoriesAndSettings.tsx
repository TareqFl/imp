import { Button, Stack, TextField } from "@mui/material";
import React from "react";
import { useAppSelector } from "@/redux/hooks";
import CategoryAndSettingsForm from "./CategoryAndSettingsForm";
import { AutoCompleteData } from "@/const";

import { deleteDoc, doc, updateDoc } from "firebase/firestore";
// import { db } from "@/firebase";
import { toast } from "react-toastify";
import CustomAutoComplete from "../CustomAutoComplete";

const CategoriesAndSettings = () => {
  const categoryAndSettings = useAppSelector(
    (state) => state.categoryAndSettings
  );

  const [open, setOpen] = React.useState({
    openCategory: false,
    openCountryCode: false,
    openLanguage: false,
    openLanguageCode: false,
    openEventType: false,
  });
  const [fields, setfields] = React.useState({
    categoryField: {
      id: "",
      value: "",
      pickedValue: "",
      clearCategoryField: false,
    },
    countryCodeField: {
      id: "",
      value: "",
      pickedValue: "",
      clearCountryCodeField: false,
    },
    languageField: {
      id: "",
      value: "",
      pickedValue: "",
      clearLanguageField: false,
    },
    LanguageCodeField: {
      id: "",
      value: "",
      pickedValue: "",
      clearLanguageCodeField: false,
    },
    eventTypeField: {
      id: "",
      value: "",
      pickedValue: "",
      clearEventTypeField: false,
    },
  });
  const { category, countryCode, language, languageCode, eventTypes } =
    categoryAndSettings;
  const {
    openCategory,
    openCountryCode,
    openLanguage,
    openLanguageCode,
    openEventType,
  } = open;
  const {
    categoryField,
    countryCodeField,
    languageField,
    LanguageCodeField,
    eventTypeField,
  } = fields;

  // category
  const handleCategory = (value: AutoCompleteData | null) => {
    if (!value) {
      setOpen((prev) => ({ ...prev, openCategory: false }));
      setfields((prev) => ({
        ...prev,
        categoryField: {
          ...categoryField,
          id: "",
          pickedValue: "",
          value: "",
        },
      }));
      return;
    }

    const { id, title } = value;

    setfields((prev) => ({
      ...prev,
      categoryField: { ...categoryField, id, value: title, pickedValue: title },
    }));
    setOpen((prev) => ({ ...prev, openCategory: true }));
  };
  const handleUpdateCategory = async () => {
    // const { id, value, pickedValue } = categoryField;
    // try {
    //   const docRef = doc(db, "categories", id);
    //   await updateDoc(docRef, { category: value });
    //   toast(`Category ${pickedValue} changed to ${value}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     categoryField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearCategoryField: !categoryField.clearCategoryField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openCategory: false }));
    // } catch (error) {
    //   toast("Failed to update Category", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const handleDeleteCategory = async () => {
    // const { id, pickedValue } = categoryField;
    // try {
    //   const docRef = doc(db, "categories", id);
    //   await deleteDoc(docRef);
    //   toast(`Category ${pickedValue} deleted succussfully`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     categoryField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearCategoryField: !categoryField.clearCategoryField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openCategory: false }));
    // } catch (error) {
    //   toast(`Failed to delete Category ${pickedValue}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };

  // countryCode
  const handleCountryCode = (value: AutoCompleteData | null) => {
    if (!value) {
      setOpen((prev) => ({ ...prev, openCountryCode: false }));
      setfields((prev) => ({
        ...prev,
        countryCodeField: {
          ...countryCodeField,
          id: "",
          pickedValue: "",
          value: "",
        },
      }));
      return;
    }

    const { id, title } = value;

    setfields((prev) => ({
      ...prev,
      countryCodeField: {
        ...countryCodeField,
        id,
        value: title,
        pickedValue: title,
      },
    }));
    setOpen((prev) => ({ ...prev, openCountryCode: true }));
  };
  const handleUpdateCountryCode = async () => {
    // const { id, value, pickedValue } = countryCodeField;
    // try {
    //   const docRef = doc(db, "countriesCodes", id);
    //   await updateDoc(docRef, { countryCode: value });
    //   toast(`Category ${pickedValue} changed to ${value}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     countryCodeField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearCountryCodeField: !countryCodeField.clearCountryCodeField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openCountryCode: false }));
    // } catch (error) {
    //   toast("Failed to update Category", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const handleDeleteCountryCode = async () => {
    // const { id, pickedValue } = countryCodeField;
    // try {
    //   const docRef = doc(db, "countriesCodes", id);
    //   await deleteDoc(docRef);
    //   toast(`Country Code ${pickedValue} deleted succussfully`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     countryCodeField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearCountryCodeField: countryCodeField.clearCountryCodeField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openCountryCode: false }));
    // } catch (error) {
    //   toast(`Failed to delete Country Code ${pickedValue}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };

  // language
  const handleLanguage = (value: AutoCompleteData | null) => {
    if (!value) {
      setOpen((prev) => ({ ...prev, openLanguage: false }));
      setfields((prev) => ({
        ...prev,
        languageField: {
          ...languageField,
          id: "",
          pickedValue: "",
          value: "",
        },
      }));
      return;
    }

    const { id, title } = value;

    setfields((prev) => ({
      ...prev,
      languageField: { ...languageField, id, value: title, pickedValue: title },
    }));
    setOpen((prev) => ({ ...prev, openLanguage: true }));
  };
  const handleUpdateLanguage = async () => {
    // const { id, value, pickedValue } = languageField;

    // try {
    //   const docRef = doc(db, "languages", id);
    //   await updateDoc(docRef, { language: value });
    //   toast(`Language Code ${pickedValue} changed to ${value}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     languageField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearLanguageField: !languageField.clearLanguageField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openLanguage: false }));
    // } catch (error) {
    //   toast("Failed to update Language Code", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const handleDeleteLanguage = async () => {
    // const { id, pickedValue } = LanguageCodeField;
    // try {
    //   const docRef = doc(db, "languages", id);
    //   await deleteDoc(docRef);
    //   toast(`Language ${pickedValue} deleted succussfully`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     languageField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearLanguageField: !languageField.clearLanguageField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openLanguage: false }));
    // } catch (error) {
    //   toast(`Failed to delete Language ${pickedValue}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };

  // Language Code
  const handleLanguageCode = (value: AutoCompleteData | null) => {
    if (!value) {
      setOpen((prev) => ({ ...prev, openLanguageCode: false }));
      setfields((prev) => ({
        ...prev,
        LanguageCodeField: {
          ...LanguageCodeField,
          id: "",
          pickedValue: "",
          value: "",
        },
      }));
      return;
    }

    const { id, title } = value;

    setfields((prev) => ({
      ...prev,
      LanguageCodeField: {
        ...LanguageCodeField,
        id,
        value: title,
        pickedValue: title,
      },
    }));
    setOpen((prev) => ({ ...prev, openLanguageCode: true }));
  };
  const handleUpdateLanguageCode = async () => {
    // const { id, value, pickedValue } = LanguageCodeField;

    // try {
    //   const docRef = doc(db, "languagesCodes", id);

    //   await updateDoc(docRef, { languageCode: value });
    //   toast(`Language Code ${pickedValue} changed to ${value}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     LanguageCodeField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearLanguageCodeField: !LanguageCodeField.clearLanguageCodeField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openLanguageCode: false }));
    // } catch (error) {
    //   toast("Failed to update Language Code", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const handleDeleteLanguageCode = async () => {
    // const { id, pickedValue } = LanguageCodeField;
    // try {
    //   const docRef = doc(db, "languagesCodes", id);
    //   await deleteDoc(docRef);
    //   toast(`Language ${pickedValue} deleted succussfully`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     LanguageCodeField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearLanguageCodeField: !LanguageCodeField.clearLanguageCodeField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openLanguageCode: false }));
    // } catch (error) {
    //   toast(`Failed to delete Language ${pickedValue}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };

  // eventsTypes
  const handleEventType = async (value: AutoCompleteData | null) => {
    if (!value) {
      setOpen((prev) => ({ ...prev, openEventType: false }));
      setfields((prev) => ({
        ...prev,
        eventTypeField: {
          ...eventTypeField,
          id: "",
          pickedValue: "",
          value: "",
        },
      }));
      return;
    }

    const { id, title } = value;

    setfields((prev) => ({
      ...prev,
      eventTypeField: {
        ...eventTypeField,
        id,
        value: title,
        pickedValue: title,
      },
    }));
    setOpen((prev) => ({ ...prev, openEventType: true }));
  };
  const handleUpdateEventType = async () => {
    // const { id, value, pickedValue } = eventTypeField;
    // try {
    //   const docRef = doc(db, "eventsTypes", id);
    //   await updateDoc(docRef, { eventType: value });
    //   toast(`Event Type ${pickedValue} changed to ${value}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     eventTypeField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearEventTypeField: !eventTypeField.clearEventTypeField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openEventType: false }));
    // } catch (error) {
    //   toast("Failed to update Event Type", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };
  const handleDeleteEventType = async () => {
    // const { id, pickedValue } = eventTypeField;
    // try {
    //   const docRef = doc(db, "eventsTypes", id);
    //   await deleteDoc(docRef);
    //   toast(`Event Type ${pickedValue} deleted succussfully`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //   });
    //   setfields((prev) => ({
    //     ...prev,
    //     eventTypeField: {
    //       id: "",
    //       pickedValue: "",
    //       value: "",
    //       clearEventTypeField: !eventTypeField.clearEventTypeField,
    //     },
    //   }));
    //   setOpen((prev) => ({ ...prev, openEventType: false }));
    // } catch (error) {
    //   toast(`Failed to delete Event Tyep ${pickedValue}`, {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //   });
    // }
  };

  return (
    <Stack gap={4}>
      {/* Category */}
      <CustomAutoComplete
        label="Category"
        fullWidth={true}
        data={category.map((el) => ({ id: el.id, title: el.category }))}
        onChange={handleCategory}
        found={openCategory}
        height={100}
        clearField={categoryField.clearCategoryField}
      >
        <TextField
          label="Update Category"
          value={
            categoryField.value.length > 0
              ? categoryField.value[0].toUpperCase() +
                categoryField.value.slice(1)
              : categoryField.value
          }
          onChange={(e) => {
            const {
              target: { value },
            } = e;

            setfields((prev) => ({
              ...prev,
              categoryField: { ...categoryField, value },
            }));
          }}
        />
        <Button
          variant="contained"
          onClick={handleUpdateCategory}
          disabled={categoryField.value === categoryField.pickedValue}
        >
          Update
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={handleDeleteCategory}
        >
          Delete
        </Button>
      </CustomAutoComplete>

      {/* Country Code */}
      <CustomAutoComplete
        label="Country Code LB-US"
        fullWidth={true}
        data={countryCode.map((el) => ({ id: el.id, title: el.countryCode }))}
        onChange={handleCountryCode}
        found={openCountryCode}
        height={100}
        clearField={countryCodeField.clearCountryCodeField}
      >
        <TextField
          label="Update Country Code"
          value={countryCodeField.value}
          onChange={(e) => {
            const {
              target: { value },
            } = e;

            setfields((prev) => ({
              ...prev,
              countryCodeField: {
                ...countryCodeField,
                value: value.toUpperCase(),
              },
            }));
          }}
        />
        <Button
          variant="contained"
          onClick={handleUpdateCountryCode}
          disabled={countryCodeField.value === countryCodeField.pickedValue}
        >
          Update
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={handleDeleteCountryCode}
        >
          Delete
        </Button>
      </CustomAutoComplete>

      {/* Language */}
      <CustomAutoComplete
        label="Language"
        fullWidth={true}
        data={language.map((el) => ({
          id: el.id,
          title: el.language,
        }))}
        onChange={handleLanguage}
        found={openLanguage}
        height={100}
        clearField={languageField.clearLanguageField}
      >
        <TextField
          label={"Update Lanugage"}
          value={
            languageField.value.length > 0
              ? languageField.value[0].toUpperCase() +
                languageField.value.slice(1)
              : languageField.value
          }
          onChange={(e) => {
            const {
              target: { value },
            } = e;

            setfields((prev) => ({
              ...prev,
              languageField: {
                ...languageField,
                value,
              },
            }));
          }}
          helperText="By Deleting Language you delete the language Code too, be careful!."
        />
        <Button
          variant="contained"
          onClick={handleUpdateLanguage}
          disabled={languageField.value === languageField.pickedValue}
        >
          Update
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={handleDeleteLanguage}
        >
          Delete
        </Button>
      </CustomAutoComplete>
      {/* Language Code */}
      <CustomAutoComplete
        label="Language Code"
        fullWidth={true}
        data={languageCode.map((el) => ({
          id: el.id,
          title: el.languageCode,
        }))}
        onChange={handleLanguageCode}
        found={openLanguageCode}
        height={100}
        clearField={LanguageCodeField.clearLanguageCodeField}
      >
        <TextField
          label={"Update Lanugage Code"}
          value={LanguageCodeField.value}
          onChange={(e) => {
            const {
              target: { value },
            } = e;

            setfields((prev) => ({
              ...prev,
              LanguageCodeField: {
                ...LanguageCodeField,
                value: value.toUpperCase(),
              },
            }));
          }}
        />
        <Button
          variant="contained"
          onClick={handleUpdateLanguageCode}
          disabled={LanguageCodeField.value === LanguageCodeField.pickedValue}
        >
          Update
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={handleDeleteLanguageCode}
        >
          Delete
        </Button>
      </CustomAutoComplete>
      {/* Event Type*/}
      <CustomAutoComplete
        label="Event Type"
        fullWidth={true}
        data={eventTypes.map((el) => ({
          id: el.id,
          title: el.eventType,
        }))}
        onChange={handleEventType}
        found={openEventType}
        height={100}
        clearField={eventTypeField.clearEventTypeField}
      >
        <TextField
          label={"Update Event Type"}
          value={eventTypeField.value}
          onChange={(e) => {
            const {
              target: { value },
            } = e;

            setfields((prev) => ({
              ...prev,
              eventTypeField: {
                ...eventTypeField,
                value:
                  value.length > 0
                    ? value[0].toLocaleUpperCase() + value.slice(1)
                    : value,
              },
            }));
          }}
        />
        <Button
          variant="contained"
          onClick={handleUpdateEventType}
          disabled={eventTypeField.value === eventTypeField.pickedValue}
        >
          Update
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={handleDeleteEventType}
        >
          Delete
        </Button>
      </CustomAutoComplete>

      <CategoryAndSettingsForm />
    </Stack>
  );
};

export default CategoriesAndSettings;
