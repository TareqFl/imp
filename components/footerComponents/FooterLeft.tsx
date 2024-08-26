// import { GraphicEqRounded } from "@mui/icons-material";
import { Stack, Typography } from "@mui/material";
import React from "react";
import Logo from "../Logo";
import { FaYoutube } from "react-icons/fa";
import { ImFacebook2 } from "react-icons/im";
import { logoColor } from "@/theme";
import { BsLinkedin } from "react-icons/bs";
import TermsPolicy from "./TermsService";
import PrivacyPolicy from "./PrivacyPolicy";

const FooterLeft = () => {
  return (
    <Stack gap={2} alignItems={"start"}>
      <Logo
        sx={{ color: logoColor, fontWeight: "bold" }}
        color={logoColor}
        component="div"
      />
      <Stack gap={0.5}>
        <Typography>hello@imp.com</Typography>
        <Typography>
          SkyDeck 2150 Shattuck Ave, Penthouse, Suite 1300
        </Typography>
        <Typography>LOVO 2023</Typography>
      </Stack>
      <Stack flexDirection={"row"} gap={4}>
        <TermsPolicy />
        <PrivacyPolicy />
      </Stack>

      <Stack
        flexDirection={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        gap={4}
      >
        <FaYoutube fill="red" size={44} />
        <ImFacebook2 fill={logoColor} size={32} />
        <BsLinkedin fill={logoColor} size={32} />
      </Stack>
    </Stack>
  );
};

export default FooterLeft;
