// "If Someone Said";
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
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "@/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { AddUserType } from "@/const";

import { toast } from "react-toastify";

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
  const router = useRouter();
  const [authFormType, setAuthFormType] = React.useState<
    "Sign In" | "Create Account"
  >("Create Account");
  const [form, setForm] = useState<AddUserType>({
    user: "tareq",
    email: "tareq.fleyfel@gmail.com",
    isClient: true,
    password: "123456",
  });
  const { email, password, user, isClient } = form;

  // signIn/register using google provider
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
      // const token = credential.accessToken;
      // The signed-in user info.
      const user = result.user;
      // IdP data available using getAdditionalUserInfo(result)
      // ...

      const { displayName, email } = user;
      const docRef = doc(db, "members", user.email!);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        const userEntry = {
          user: displayName!,
          email: email!,
          isClient: true,
        };
        await setDoc(docRef, userEntry);
      }

      router.replace("/");
    } catch (err) {
      const error = err as any;
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      toast(errorMessage);
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GoogleAuthProvider.credentialFromError(error);
    }
  };

  // Register with email and password
  const handleEmailAndPassword = async () => {
    try {
      const docRef = doc(db, "members", email);
      const docSnap = await getDoc(docRef);

      if (authFormType === "Create Account" && !docSnap.exists()) {
        await createUserWithEmailAndPassword(auth, email, password);
        const userEntry = {
          user,
          email,
          isClient,
        };
        await setDoc(docRef, userEntry);
        return toast(`Welcome ${user} 🎉🎊`, {
          position: "bottom-left",
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          theme: "colored",
          type: "default",
          delay: 1500,
          autoClose: 2000,
        });
      }
      if (authFormType === "Create Account" && docSnap.exists()) {
        return toast("Email is already Registered", {
          position: "bottom-left",
          theme: "colored",
          type: "error",
        });
      }
      // if (authFormType === "Sign In" && !docSnap.exists()) {
      //   await signInWithEmailAndPassword(auth, email, password);

      //   const userEntry = {
      //     email,
      //     isClient,
      //   };
      //   await setDoc(docRef, userEntry);
      //   return toast(`Welcome ${email} 🎉🎊`, {
      //     position: "bottom-left",
      //     hideProgressBar: false,
      //     closeOnClick: false,
      //     pauseOnHover: true,
      //     draggable: true,
      //     theme: "colored",
      //     type: "default",
      //     delay: 1500,
      //     autoClose: 2000,
      //   });
      // }
      if (authFormType === "Sign In" && docSnap.exists()) {
        await signInWithEmailAndPassword(auth, email, password);
        return toast(`Welcome ${docSnap.data().user} 🎉🎊`, {
          position: "bottom-left",
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          theme: "colored",
          type: "default",
          delay: 1500,
          autoClose: 2000,
        });
      }
    } catch (error) {
      const err = error as any;
      toast(err.message, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  };

  const handleChangeFormType = () => {
    if (authFormType === "Sign In") {
      setAuthFormType((prev) => (prev = "Create Account"));
    } else {
      setAuthFormType((prev) => (prev = "Sign In"));
    }
  };
  return (
    <React.Fragment>
      <Stack gap={1}>
        <RepeatedButton
          icon={<FcGoogle size={24} />}
          text={`${authFormType} With Google`}
          onClick={handleGoogle}
        />
        <RepeatedButton
          icon={<TfiFacebook size={24} color="#0966ff" />}
          text={`${authFormType} With Facebook`}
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
          name="user"
          value={user}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, user: e.target.value }))
          }
          label={"Username"}
          fullWidth
          sx={{
            display: authFormType === "Sign In" ? "none" : "block",
          }}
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
        <TextField
          name="password"
          value={password}
          // type="password"
          onChange={(e) =>
            setForm((prev) => ({ ...prev, password: e.target.value }))
          }
          label={"Password"}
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
        <Button variant="contained" onClick={handleEmailAndPassword}>
          {/* Continue */}
          {authFormType}
        </Button>
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          {authFormType === "Create Account" ? (
            <Typography> Already have an account?</Typography>
          ) : (
            <Typography> Dont have an account?</Typography>
          )}
          <Button
            variant="text"
            sx={{
              textTransform: "none",
            }}
            onClick={handleChangeFormType}
          >
            {authFormType === "Create Account" ? "Sign In" : "Create Account"}
          </Button>
        </Stack>
      </Stack>
    </React.Fragment>
  );
};

export default AuthForm;
