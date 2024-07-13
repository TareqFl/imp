"use client";
import {
  Button,
  Checkbox,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { TfiFacebook } from "react-icons/tfi";
interface FORM {
  email: string;
  password: string;
}

const RepeatedButton = ({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) => {
  return (
    <Button
      variant="outlined"
      startIcon={icon}
      sx={{
        textTransform: "none",
        color: "gray",
        border: "1px solid rgb(212, 212, 212)",
      }}
      fullWidth
    >
      <Typography> {text}</Typography>
    </Button>
  );
};

const AuthForm = () => {
  const [form, setForm] = useState<FORM>({ email: "", password: "" });
  const { email, password } = form;

  const router = useRouter();

  return (
    <React.Fragment>
      <Stack gap={1}>
        <RepeatedButton
          icon={<FcGoogle size={24} />}
          text="Sign in With Google"
        />
        <RepeatedButton
          icon={<TfiFacebook size={24} color="#0966ff" />}
          text="Sign in With Facebook"
        />
      </Stack>
      <Divider>
        <Typography color={"GrayText"} fontWeight={"bold"}>
          OR
        </Typography>
      </Divider>
      <Stack gap={1}>
        <TextField
          name="username"
          value={email}
          type="email"
          onChange={(e) =>
            setForm((prev) => ({ ...prev, email: e.target.value }))
          }
          label={"Email"}
          fullWidth
        />
        <Stack
          flexDirection={"row"}
          alignItems={"center"}
          justifyContent={"start"}
        >
          <Checkbox sx={{ alignSelf: "start" }} />
          <Typography variant="caption" fontWeight={500} fontSize={14}>
            Remember Me
          </Typography>
        </Stack>
        <Button variant="contained" onClick={() => router.push("/client")}>
          Continue
        </Button>
      </Stack>
    </React.Fragment>
  );
};

export default AuthForm;
