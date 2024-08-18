import { Stack } from "@mui/material";
import React from "react";
import FooterRepeatedColumn from "./FooterRepeatedColumn";

const features = [
  "Genny",
  "Pricing",
  "LOVO Studio",
  "LOVO API",
  "Pricing",
  "LOVO Studio",
  "LOVO API",
  "Pricing",
  "LOVO Studio",
  "LOVO API",
];

const FooterRight = () => {
  return (
    <Stack direction={"row"} flex={1} gap={4}>
      <FooterRepeatedColumn title={"Features"} items={features} />
      <FooterRepeatedColumn title={"Resources"} items={features} />
      <FooterRepeatedColumn title={"Use Cases"} items={features} />
    </Stack>
  );
};

export default FooterRight;
