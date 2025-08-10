import { Stack } from "@mui/material";
import React from "react";
import FooterLeft from "./footerComponents/FooterLeft";
import FooterRight from "./footerComponents/FooterRight";

const Footer = () => {
  return (
    <Stack flexDirection={"row"} gap={4}>
      <FooterLeft />
      {/* <FooterRight /> */}
    </Stack>
  );
};

export default Footer;
