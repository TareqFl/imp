"use client";
import { testMail } from "@/actions";
import { Box, Typography } from "@mui/material";
import React, { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";

const Mail = () => {
  type FormState = {
    message: string;
    error: string | undefined;
  };

  const initialState = {
    message: "",
    error: undefined,
  };

  async function submitFormAction(
    prevState: FormState,
    formData: FormData
  ): Promise<FormState> {
    try {
      const response = await fetch("/api/mail", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      alert(data);
      const msg: FormState = { message: "success", error: undefined };
      return msg;
    } catch (error) {
      const { message,name,cause,stack} = error as Error
      
      alert(message);
      return { error: "Something went wrong", message } as FormState;
    }
  }

  const formRef = useRef<HTMLFormElement>(null);
  const [formState, formAction] = useFormState(submitFormAction, initialState);

  function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <button type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Submit"}
      </button>
    );
  }

  useEffect(() => {
    if (formState.message === "success") {
      formRef.current?.reset();
    }
  }, [formState.message]);

  return (
    <Box
      sx={{
        form: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          paddingTop: "25%",
        },
      }}
    >
      <form ref={formRef} action={formAction}>
        {formState.message === "success" && (
          <>
            <Typography variant="body2">
              Message was sent succussfully!
            </Typography>
          </>
        )}
        <input name="text" />
        <input type="file" name="attachment" multiple={false} accept=".mp3"/>
        <SubmitButton />
      </form>
    </Box>
  );
};

export default Mail;
