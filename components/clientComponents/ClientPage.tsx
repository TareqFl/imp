import React from "react";

import ClientBody from "./ClientBody";
import ClientAppBar from "../navBar/ClientAppBar";
import ClientPageWrapper from "../wrapper/ClientPageWrapper";

const ClientPage = () => {
  return (
    <ClientPageWrapper>
      <ClientAppBar>
        <ClientBody />
      </ClientAppBar>
    </ClientPageWrapper>
  );
};

export default ClientPage;
