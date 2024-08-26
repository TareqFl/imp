// If Someone Said
"use client";
import {
  Button,
  Checkbox,
  Divider,
  IconButton,
  InputAdornment,
  OutlinedInput,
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
import { Visibility, VisibilityOff } from "@mui/icons-material";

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
  const [showPassword, setShowPassword] = React.useState(false);
  const [authFormType, setAuthFormType] = React.useState<
    "Sign In" | "Register Account"
  >("Register Account");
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
      const userProivder = result.user;
      // IdP data available using getAdditionalUserInfo(result)
      // ...

      const { displayName, email } = userProivder;
      const docRef = doc(db, "members", userProivder.email!);
      const docSnap = await getDoc(docRef);

      // if snap exists check if client or not
      if (docSnap.exists()) {
        const { isAdmin, isTeam, user } = docSnap.data() as {
          user: string;
          email: string;
          isAdmin: boolean;
          isTeam: boolean;
          isClient: boolean;
        };

        if (isAdmin) {
          router.replace("/controlPanel/");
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
        } else if (isTeam) {
          router.replace("/controlPanel/team");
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
        } else if (isClient) {
          router.replace("/");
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
      } else {
        const userEntry = {
          user: displayName!,
          email: email!,
          isClient: true,
          isAdmin: false,
          isTeam: false,
        };
        await setDoc(docRef, userEntry);
        router.replace("/");
      }
    } catch (err) {
      const error = err as any;
      // toast(`Something Went Wrong please try again ${error.message}`, {
      toast(`${error.message}`, {
        position: "bottom-left",
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });
    }
  };

  // Register with email and password
  const handleEmailAndPassword = async () => {
    try {
      const docRef = doc(db, "members", email);
      const docSnap = await getDoc(docRef);

      if (authFormType === "Register Account" && !docSnap.exists()) {
        await createUserWithEmailAndPassword(auth, email, password);
        const userEntry = {
          user,
          email,
          isClient,
        };
        await setDoc(docRef, userEntry);
        router.replace("/");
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
      if (authFormType === "Register Account" && docSnap.exists()) {
        return toast("Email is already Registered", {
          position: "bottom-left",
          theme: "colored",
          type: "error",
        });
      }

      if (authFormType === "Sign In" && docSnap.exists()) {
        await signInWithEmailAndPassword(auth, email, password);
        router.replace("/");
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
      setAuthFormType((prev) => (prev = "Register Account"));
    } else {
      setAuthFormType((prev) => (prev = "Sign In"));
    }
  };
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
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
          type="email"
          value={email}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, email: e.target.value }))
          }
          label={"Email"}
          fullWidth
        />
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? "text" : "password"}
            label="Password"
            fullWidth
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={() => setShowPassword((prev) => !prev)}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                >
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            }
            value={password}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, password: e.target.value }))
            }
          />
        </Stack>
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
          {authFormType === "Register Account" ? (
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
            {authFormType === "Register Account"
              ? "Sign In"
              : "Register Account"}
          </Button>
        </Stack>
      </Stack>
    </React.Fragment>
  );
};

export default AuthForm;
