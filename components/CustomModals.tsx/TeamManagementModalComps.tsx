import { useAppSelector } from "@/redux/hooks";
import React from "react";

const TeamManagementModalComps = () => {
  const { id } = useAppSelector((state) => state.managementModal);
  return <div>Team Member ID:s{id}</div>;
};

export default TeamManagementModalComps;
