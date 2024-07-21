"use client";
import { TextareaAutosize } from "@mui/material";
import React from "react";

const TextSection = () => {
  const [text, setText] = React.useState(
    `freestar Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris auctor dictum lectus egestas varius. Nulla at ipsum gravida, blandit risus quis, ultrices quam. Nam elit neque, vehicula sit amet leo et, pharetra placerat tortor. Phasellus eu pretium enim. Curabitur ac ipsum tincidunt, interdum justo eu, mattis nibh. Nam quis lorem quis nibh fringilla aliquam. Interdum et malesuada fames ac ante ipsum primis in faucibus. Quisque lobortis lectus ac felis posuere vestibulum a at nisi. Aenean fermentum dapibus molestie. Morbi ornare augue sed rutrum blandit. Vivamus non sodales orci, vitae rutrum nisi. Maecenas feugiat placerat enim vel posuere. Donec sed ultrices tellus. Sed non ante sem. Curabitur volutpat aliquam lacus, vel viverra metus semper at.`
  );

  return (
    <TextareaAutosize
      style={{ flex: 1, height: 200 }}
      value={text}
      onChange={(event) => setText((prev) => (prev = event.target.value))}
      maxRows={10}
      placeholder="Insert Text"
    />
  );
};

export default TextSection;
