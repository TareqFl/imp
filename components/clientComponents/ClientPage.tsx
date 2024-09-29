import React from "react";

import ClientBody from "./ClientBody";
import ClientAppBar from "../navBar/ClientAppBar";

const ClientPage = () => {
  return (
    <ClientAppBar>
      <ClientBody />
    </ClientAppBar>
  );
};

export default ClientPage;
