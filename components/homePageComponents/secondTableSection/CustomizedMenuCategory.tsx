import { MenuItem } from "@mui/material";
import React from "react";

const CustomizedMenuCategory = ({ text }: { text: string }) => {
  return <MenuItem>{text}</MenuItem>;
};

export default CustomizedMenuCategory;
