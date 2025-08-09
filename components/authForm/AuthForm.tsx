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
import { auth
  // , db
 } from "@/firebase";
import {
  deleteField,
  doc,
  getDoc,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { AddUserType, AuthFormType } from "@/const";
import { toast } from "react-toastify";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { validateEmail } from "@/helper";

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

const initialState = {
  user: "",
  email: "",
  isClient: true,
  password: "",
};

const AuthForm = () => {
  const router = useRouter();

  const [authFormType, setAuthFormType] =
    React.useState<AuthFormType>("Sign In");

  const [showPassword, setShowPassword] = React.useState(false);
  const [form, setForm] = useState<AddUserType>(initialState);
  const { email, password, user, isClient } = form;
  const [emailValidation, setEmailValidation] = React.useState({
    warningText: "",
    isVerified: false,
  });

  // signIn/register using google provider
  const handleGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({
        login_hint: "user@example.com",
      });

      const result = await signInWithPopup(auth, provider);

      // The signed-in user info.
      const userInfo = result.user;
      const { displayName, email } = userInfo;
      // const docRef = doc(db, "members", userInfo.email!);
      // const docSnap = await getDoc(docRef);

      // if snap exists check if client or not
      // if (docSnap.exists()) {
      //   const { isAdmin, isTeam, user } = docSnap.data() as {
      //     user: string;
      //     email: string;
      //     isAdmin: boolean;
      //     isTeam: boolean;
      //     isClient: boolean;
      //   };

      //   if (isAdmin) {
      //     router.replace("/controlPanel/");
      //     return toast(`Welcome ${user} 🎉🎊`, {
      //       position: "bottom-left",
      //       hideProgressBar: false,
      //       closeOnClick: false,
      //       pauseOnHover: true,
      //       draggable: true,
      //       theme: "colored",
      //       type: "default",
      //       delay: 1500,
      //       autoClose: 2000,
      //     });
      //   } else if (isTeam) {
      //     router.replace("/team");
      //     return toast(`Welcome ${user} 🎉🎊`, {
      //       position: "bottom-left",
      //       hideProgressBar: false,
      //       closeOnClick: false,
      //       pauseOnHover: true,
      //       draggable: true,
      //       theme: "colored",
      //       type: "default",
      //       delay: 1500,
      //       autoClose: 2000,
      //     });
      //   } else if (isClient) {
      //     router.replace("/");
      //     return toast(`Welcome ${user} 🎉🎊`, {
      //       position: "bottom-left",
      //       hideProgressBar: false,
      //       closeOnClick: false,
      //       pauseOnHover: true,
      //       draggable: true,
      //       theme: "colored",
      //       type: "default",
      //       delay: 1500,
      //       autoClose: 2000,
      //     });
      //   }
      //   // If Snap doesnt exist
      // } else {
      //   const userEntry = {
      //     user: displayName!,
      //     email: email!,
      //     isClient: true,
      //     isAdmin: false,
      //     isTeam: false,
      //   };
      //   await setDoc(docRef, userEntry);
      //   router.replace("/");
      //   return toast(`Welcome ${userInfo.displayName} 🎉🎊`, {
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
    } catch (err) {
      const error = err as any;
      toast(`Something Went Wrong please try again ${error.message}`, {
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
  // const handleEmailAndPassword = async () => {
  //   const validation = validateEmail(form.email);
  //   // Validation email
  //   if (!validation)
  //     return setEmailValidation({
  //       warningText: "Please enter a valid email: user@example.com",
  //       isVerified: true,
  //     });

  //   try {
  //     const docRef = doc(db, "members", email);
  //     const docSnap = await getDoc(docRef);
  //     const snapData = docSnap.data() as {
  //       user: string;
  //       email: string;
  //       isAdmin: boolean;
  //       isClient: false;
  //       isTeam: boolean;
  //       password?: string;
  //     };
  //     if (authFormType === "Register Account" && !docSnap.exists()) {
  //       await createUserWithEmailAndPassword(auth, email, password);
  //       const userEntry = {
  //         user,
  //         email,
  //         isClient,
  //       };
  //       await setDoc(docRef, userEntry);
  //       router.replace("/");
  //       return toast(`Welcome ${user} 🎉🎊`, {
  //         position: "bottom-left",
  //         hideProgressBar: false,
  //         closeOnClick: false,
  //         pauseOnHover: true,
  //         draggable: true,
  //         theme: "colored",
  //         type: "default",
  //         delay: 1500,
  //         autoClose: 2000,
  //       });
  //     }
  //     if (authFormType === "Register Account" && docSnap.exists()) {
  //       return toast("Email is already Registered", {
  //         position: "bottom-left",
  //         theme: "colored",
  //         type: "error",
  //       });
  //     }

  //     if (authFormType === "Sign In" && docSnap.exists()) {
  //       if (snapData.isClient) {
  //         await signInWithEmailAndPassword(auth, email, password);
  //         router.replace("/");
  //         return toast(`Welcome ${snapData.user} 🎉🎊`, {
  //           position: "bottom-left",
  //           hideProgressBar: false,
  //           closeOnClick: false,
  //           pauseOnHover: true,
  //           draggable: true,
  //           theme: "colored",
  //           type: "default",
  //           delay: 1500,
  //           autoClose: 2000,
  //         });
  //       }
  //       if (snapData.isAdmin && snapData.password === undefined) {
  //         await signInWithEmailAndPassword(auth, email, password);
  //         router.replace("/controlPanel/");
  //         return toast(`Welcome ${snapData.user} 🎉🎊`, {
  //           position: "bottom-left",
  //           hideProgressBar: false,
  //           closeOnClick: false,
  //           pauseOnHover: true,
  //           draggable: true,
  //           theme: "colored",
  //           type: "default",
  //           delay: 1500,
  //           autoClose: 2000,
  //         });
  //       }
  //       if (
  //         snapData.isAdmin &&
  //         snapData.password &&
  //         snapData.password.length > 0
  //       ) {
  //         await createUserWithEmailAndPassword(auth, email, password);
  //         await updateDoc(docRef, { password: deleteField() });
  //         router.replace("/controlPanel/");
  //         return toast(`Welcome ${snapData.user} 🎉🎊`, {
  //           position: "bottom-left",
  //           hideProgressBar: false,
  //           closeOnClick: false,
  //           pauseOnHover: true,
  //           draggable: true,
  //           theme: "colored",
  //           type: "default",
  //           delay: 1500,
  //           autoClose: 2000,
  //         });
  //       }
  //       if (snapData.isTeam && snapData.password === undefined) {
  //         await signInWithEmailAndPassword(auth, email, password);
  //         router.replace("/controlPanel/team");
  //         return toast(`Welcome ${snapData.user} 🎉🎊`, {
  //           position: "bottom-left",
  //           hideProgressBar: false,
  //           closeOnClick: false,
  //           pauseOnHover: true,
  //           draggable: true,
  //           theme: "colored",
  //           type: "default",
  //           delay: 1500,
  //           autoClose: 2000,
  //         });
  //       }
  //       if (
  //         snapData.isTeam &&
  //         snapData.password &&
  //         snapData.password.length > 0
  //       ) {
  //         await createUserWithEmailAndPassword(auth, email, password);
  //         await updateDoc(docRef, { password: deleteField() });
  //         router.replace("/controlPanel/team");
  //         return toast(`Welcome ${snapData.user} 🎉🎊`, {
  //           position: "bottom-left",
  //           hideProgressBar: false,
  //           closeOnClick: false,
  //           pauseOnHover: true,
  //           draggable: true,
  //           theme: "colored",
  //           type: "default",
  //           delay: 1500,
  //           autoClose: 2000,
  //         });
  //       }
  //     }
  //   } catch (error) {
  //     const err = error as Error;

  //     toast(`Invalid Password or Email`, {
  //       position: "bottom-left",
  //       theme: "colored",
  //       type: "error",
  //     });
  //   }
  // };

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
          autoComplete="off"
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
          autoComplete="off"
          name="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmailValidation({ isVerified: false, warningText: "" });
            setForm((prev) => ({ ...prev, email: e.target.value }));
          }}
          label={"Email"}
          fullWidth
          helperText={emailValidation.warningText}
          error={emailValidation.isVerified}
        />
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? "text" : "password"}
            fullWidth
            placeholder="Enter you password"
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
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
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
          <Button
            variant="text"
            sx={{
              textTransform: "none",
              display: authFormType === "Sign In" ? "flex" : "none",
            }}
          >
            Forgot password?
          </Button>
        </Stack>
        <Button variant="contained"
        //  onClick={handleEmailAndPassword}
         >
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
