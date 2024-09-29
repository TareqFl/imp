import { Container } from "@mui/material";
import React from "react";
import ClientTabs from "./ClientBodyComps/ClientTabs";

const ClientBody = () => {
  return (
    <Container maxWidth={"xl"}>
      <ClientTabs />
    </Container>
  );
};

export default ClientBody;
