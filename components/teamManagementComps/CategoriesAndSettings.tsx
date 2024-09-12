import { Stack } from "@mui/material";
import React from "react";
import SearchField from "../SearchField";
import { useAppSelector } from "@/redux/hooks";
import CategoryAndSettingsForm from "./CategoryAndSettingsForm";
import {
  CategoriesType,
  CountriesCodeType,
  InputName,
  LanguagesType,
} from "@/const";
import CategoryCard from "../Cards/CategoryCard";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/firebase";
import { toast } from "react-toastify";
import CustomAutoComplete from "../CustomAutoComplete";
type INPUTTYPE = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

const CategoriesAndSettings = () => {
  const categoryAndSettings = useAppSelector(
    (state) => state.categoryAndSettings
  );

  const [open, setOpen] = React.useState({
    openCategory: false,
    openCountryCode: false,
    openLanguage: false,
  });

  const [filter, setFilter] = React.useState<{
    filteredCategory: CategoriesType;
    filteredCountryCode: CountriesCodeType;
    filteredLanguage: LanguagesType;
  }>({
    filteredCategory: [{ id: "", category: "" }],
    filteredCountryCode: [{ id: "", countryCode: "" }],
    filteredLanguage: [{ id: "", language: "", languageCode: "" }],
  });

  const [disabledOption, setDisableOption] = React.useState({
    disabledCategory: true,
    disabledLanguage: true,
    disabledCountryCode: true,
  });

  const { category, countryCode, language } = categoryAndSettings;
  const { openCategory, openCountryCode, openLanguage } = open;
  const { filteredCategory, filteredCountryCode, filteredLanguage } = filter;
  const { disabledCategory, disabledCountryCode, disabledLanguage } =
    disabledOption;

  const onChange = (event: INPUTTYPE) => {
    const {
      target: { value, name },
    } = event;

    switch (name as InputName) {
      case "category":
        if (value.length < 3) {
          setFilter((prev) => ({
            ...prev,
            filteredCategory: [],
          }));
          setOpen((prev) => ({
            ...prev,
            openCategory: false,
          }));
          setDisableOption((prev) => ({ ...prev, disabledCategory: true }));
        } else {
          const newFilter: CategoriesType = [];
          category.forEach((t) => {
            const capturedValue = t.category.toLocaleLowerCase();
            if (capturedValue.includes(value.toLocaleLowerCase())) {
              newFilter.push(t);
              setOpen((prev) => ({
                ...prev,
                openCategory: true,
              }));
            }

            if (capturedValue === value.toLocaleLowerCase()) {
              setDisableOption((prev) => ({
                ...prev,
                disabledCategory: true,
              }));

              setOpen((prev) => ({
                ...prev,
                openCategory: true,
              }));
            } else {
              setDisableOption((prev) => ({
                ...prev,
                disabledCategory: false,
              }));
            }
          });

          setFilter((prev) => ({
            ...prev,
            filteredCategory: newFilter,
          }));
        }
        break;

      case "countryCode":
        if (value.length === 0) {
          setFilter((prev) => ({
            ...prev,
            filteredCountryCode: [],
          }));
          setOpen((prev) => ({
            ...prev,
            openCountryCode: false,
          }));
          setDisableOption((prev) => ({ ...prev, disabledCountryCode: true }));
        } else {
          setDisableOption((prev) => ({ ...prev, disabledCountryCode: false }));
          const newFilter: CountriesCodeType = [];
          countryCode.forEach((c) => {
            c.countryCode
              .toLocaleLowerCase()
              .includes(value.toLocaleLowerCase()) && newFilter.push(c);
          });
          setFilter((prev) => ({
            ...prev,
            filteredCountryCode: newFilter,
          }));
          setOpen((prev) => ({
            ...prev,
            openCountryCode: true,
          }));
        }
        break;

      case "language":
        if (value.length === 0) {
          setFilter((prev) => ({
            ...prev,
            filteredLanguage: [],
          }));
          setOpen((prev) => ({
            ...prev,
            openLanguage: false,
          }));
          setDisableOption((prev) => ({ ...prev, disabledLanguage: true }));
        } else {
          setDisableOption((prev) => ({ ...prev, disabledLanguage: false }));
          const newFilter: LanguagesType = [];
          language.forEach((l) => {
            l.language
              .toLocaleLowerCase()
              .includes(value.toLocaleLowerCase()) && newFilter.push(l);
          });
          setFilter((prev) => ({
            ...prev,
            filteredLanguage: newFilter,
          }));
          setOpen((prev) => ({
            ...prev,
            openLanguage: true,
          }));
        }
        break;

      default:
        break;
    }
  };

  const handleSubmit = async (v: { name: string; value: string }) => {
    const { name, value } = v;
    let fact = false;

    try {
      switch (name as InputName) {
        case "category":
          category.forEach((el) => {
            if (el.category === value) return (fact = true);
          });

          if (fact) {
            toast("This category is already registered", {
              position: "bottom-left",
              theme: "colored",
              type: "error",
              autoClose: 1500,
            });
            break;
          }

          const categoryRef = collection(db, "categories");
          await addDoc(categoryRef, {
            category: value,
          });
          toast(`category "${value}" has been added succussfully`, {
            position: "bottom-left",
            theme: "colored",
            type: "success",
          });
          break;

        case "countryCode":
          countryCode.forEach((el) => {
            if (el.countryCode === value.toUpperCase()) return (fact = true);
          });

          if (fact) {
            toast("This country code is already registered", {
              position: "bottom-left",
              theme: "colored",
              type: "error",
              autoClose: 1500,
            });
            break;
          }

          const codesRef = collection(db, "countriesCodes");
          await addDoc(codesRef, {
            countryCode: value.toUpperCase(),
          });
          toast(
            `Country code "${value.toUpperCase()}" has been added succussfully`,
            {
              position: "bottom-left",
              theme: "colored",
              type: "success",
            }
          );
          break;

        case "language":
          break;

        default:
          break;
      }
    } catch (error) {
      alert(JSON.stringify(error));
    }
  };

  return (
    <Stack gap={4}>
      <CustomAutoComplete label="Category" fullWidth={true} data={category.map((el=> ({id:el.id, title:el.category})))} />
      <SearchField
        name="category"
        label="Category"
        placeholder="Add or Search For Category"
        height={100}
        onChange={onChange}
        open={openCategory}
        submitButton={true}
        submit={handleSubmit}
        disabled={disabledCategory}
      >
        {filteredCategory.map((el, idx) => (
          <CategoryCard key={idx} {...el} />
        ))}
      </SearchField>
      <SearchField
        name="countryCode"
        label="Country Code LB-US"
        placeholder="Add or Search For Country Code"
        height={100}
        onChange={onChange}
        open={openCountryCode}
        submitButton={true}
        submit={handleSubmit}
        disabled={disabledCountryCode}
      >
        {filteredCountryCode.map((el, idx) => (
          <div key={idx}>{el.countryCode}</div>
        ))}
      </SearchField>
      <SearchField
        name="language"
        label="Language"
        placeholder="Add or Search For Language"
        height={100}
        onChange={onChange}
        open={openLanguage}
        submitButton={true}
        submit={(value) => alert("submit " + value)}
        disabled={disabledLanguage}
      >
        {filteredLanguage.map((el, idx) => (
          <div key={idx}>
            {el.language} - {el.languageCode}
          </div>
        ))}
      </SearchField>

      <CategoryAndSettingsForm />
    </Stack>
  );
};

export default CategoriesAndSettings;
