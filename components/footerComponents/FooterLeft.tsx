"use client";
import { Avatar, IconButton, Stack, Typography } from "@mui/material";
import React from "react";
import Logo from "../Logo";
import { FaYoutube } from "react-icons/fa";
import { ImFacebook2 } from "react-icons/im";
import { logoColor } from "@/theme";
import { BsLinkedin } from "react-icons/bs";
import TermsPolicy from "./TermsService";
import PrivacyPolicy from "./PrivacyPolicy";
import { FaXTwitter } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";

const FooterLeft = () => {
  return (
    <Stack flex={1} gap={2}
    //  alignItems={"start"}
     >
      {/* <Logo
        sx={{ color: logoColor, fontWeight: "bold" }}
        color={logoColor}
        component="div"
      /> */}
      <Stack gap={0.5}>
        <Stack direction={"row"} alignItems={"center"} justifyContent={"start"}>
          <Typography>info@nidaa.fm</Typography>
          <IconButton
           
            onClick={() => {
              window.open("http://www.nidaa.fm/", "_blank");
            }}
          >
            <Avatar src="https://www.nidaa.fm/_nuxt/img/nidaa_logo_256x256.c784006.png"  sx={{width:44,height:44}}/>
          </IconButton>
        </Stack>

        <Typography>
          Beirut, Mazraa, noeiry, Nidaa Al Maarifa Radio Station, Lebanon
        </Typography>
        <Typography>Nidaa Al Maarifa, IMPC Studio 2025</Typography>
        {/* <Typography component='a' href="https://wa.me/9611667601">+9611667601</Typography> */}
        <Typography>+9611667601</Typography>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d292.77316094122466!2d35.504476764853074!3d33.88063363361653!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f1722439cb037%3A0xfcf07dfc809c65b9!2zTmlkYWEgQWwgTWFhcmlmYSBSYWRpbyAtINil2LDYp9i52Kkg2YbYr9in2KEg2KfZhNmF2LnYsdmB2Kk!5e0!3m2!1sen!2slb!4v1754830878057!5m2!1sen!2slb"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </Stack>
      {/* <Stack flexDirection={"row"} gap={4}>
        <TermsPolicy />
        <PrivacyPolicy />
      </Stack> */}

      <Stack
        flexDirection={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        gap={4}
      >
        <IconButton
          onClick={() => {
            window.open(
              "https://www.facebook.com/NidaaAlMaarifa/about",
              "_blank"
            );
          }}
        >
          <ImFacebook2 fill={logoColor} size={44} />
        </IconButton>
        <IconButton
          onClick={() => {
            window.open("https://www.instagram.com/NidaaAlMaarifa/", "_blank");
          }}
        >
          <Avatar
            sx={{
              height: 44,
              width: 44,
            }}
            variant="square"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Instagram_logo_2022.svg/2048px-Instagram_logo_2022.svg.png"
          />
        </IconButton>
        <IconButton
          onClick={() => {
            window.open("https://www.youtube.com/NidaaAlMaarifa", "_blank");
          }}
        >
          <FaYoutube fill="red" size={44} />
        </IconButton>
        <IconButton
          onClick={() => {
            window.open("https://x.com/NidaaAlMaarifa", "_blank");
          }}
        >
          <FaXTwitter size={44} />
        </IconButton>
      </Stack>
    </Stack>
  );
};

export default FooterLeft;
