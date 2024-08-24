import { Container } from "@mui/material";
import React from "react";
import RequestsTable from "../requestTableComponents/RequestsTable";

const RequestBody = () => {
  return (
    <Container maxWidth="xl">
      <RequestsTable />
    </Container>
  );
};

export default RequestBody;
