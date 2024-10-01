import React from "react";
import { styled } from "@mui/material/styles";

import Tooltip, { TooltipProps, tooltipClasses } from "@mui/material/Tooltip";

const HtmlTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#f5f5f9",
    color: "rgba(0, 0, 0, 0.87)",
    maxWidth: 220,
    fontSize: theme.typography.pxToRem(12),
    border: "1px solid #dadde9",
  },
}));
const CustomTooltip = ({
  children,
  title,
  followCursor,
}: {
  title: string;
  children: React.ReactElement;
  followCursor?: boolean;
}) => {
  return (
    <HtmlTooltip title={title} followCursor={followCursor}>
      <span> {children}</span>
    </HtmlTooltip>
  );
};

export default CustomTooltip;
