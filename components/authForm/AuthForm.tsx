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
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth, db } from "@/firebase";

import { doc, getDoc, setDoc } from "firebase/firestore";
import { AddUserType, UserProvider } from "@/const";
import { useAppDispatch } from "@/redux/hooks";
import { signInUser } from "@/redux/reducers";

const RepeatedButton = ({
  icon,
  text,
  onClick,
}: {
  icon: React.ReactNode;
  text: string;
  onClick: () => void;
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
      onClick={onClick}
    >
      <Typography> {text}</Typography>
    </Button>
  );
};

const AuthForm = () => {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState<AddUserType>({
    user: "",
    email: "",
    password: "",
  });
  const { email } = form;

  const router = useRouter();

  const handleGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({
        login_hint: "user@example.com",
      });

      const result = await signInWithPopup(auth, provider);
      // This gives you a Google Access Token. You can use it to access the Google API.
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential === null) {
        throw new Error();
      }
      const token = credential.accessToken;
      // The signed-in user info.
      const user = result.user;
      // IdP data available using getAdditionalUserInfo(result)
      // ...

      dispatch(signInUser(JSON.stringify(user)));
      const { displayName, email } = user;
      const docRef = doc(db, "client", user.email!);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        const userEntry: UserProvider = {
          user: displayName!,
          email: email!,
        };
        await setDoc(docRef, userEntry);
      }
      if (docSnap.exists()) {
        alert(docSnap.get("user"));
      }

      router.replace("/");
    } catch (err) {
      const error = err as any;
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GoogleAuthProvider.credentialFromError(error);
    }
  };

  return (
    <React.Fragment>
      <Stack gap={1}>
        <RepeatedButton
          icon={<FcGoogle size={24} />}
          text="Sign in With Google"
          onClick={handleGoogle}
        />
        <RepeatedButton
          icon={<TfiFacebook size={24} color="#0966ff" />}
          text="Sign in With Facebook"
          onClick={() => {}}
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
          onChange={(e) =>
            setForm((prev) => ({ ...prev, user: e.target.value }))
          }
          label={"Username"}
          fullWidth
        />
        <TextField
          name="email"
          value={email}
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
