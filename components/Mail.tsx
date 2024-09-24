"use client";
import React, { useState } from "react";

export default function AudioForm() {
  const [audioFile, setAudioFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAudioFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!audioFile) return;

    const formData = new FormData();
    formData.append("to", JSON.stringify(["tareq.fleyfel@gmail.com"]));
    formData.append("subject", "Mail Subject");
    formData.append("text", "Some Text");
    formData.append("audio", audioFile);

    await fetch("/api/mail/attach", {
      method: "POST",
      body: formData,
    });
  };

  return (
    <React.Fragment>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          multiple={false}
        />
        <button type="submit">Send Audio</button>
      </form>
      <button
        onClick={async () => {
          const response = await fetch("/api/tracker?id=1234");
          const data = await response.json();
          console.log(data);
        }}
      >
        Tracker
      </button>
    </React.Fragment>
  );
}
