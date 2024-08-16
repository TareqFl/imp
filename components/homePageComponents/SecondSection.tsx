import React from "react";

import dynamic from "next/dynamic";

const CustomTable = dynamic(() => import("./secondSection/CustomTable"), {
  ssr: false,
});
const SecondSection = () => <CustomTable />;

export default SecondSection;
