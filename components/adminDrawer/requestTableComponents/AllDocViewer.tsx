import { RecieveRequestedText } from "@/const";
import { Typography } from "@mui/material";
import React from "react";

const AllDocViewer = ({
  viewedTableDoc,
}: {
  viewedTableDoc: RecieveRequestedText;
}) => {
  return (
    <React.Fragment>

      <Typography id="transition-modal-title" variant="h6" component="h2">
        You can change assigned team member for this request and edit the whole
        request through this panel.
      </Typography>
      <Typography id="transition-modal-description" sx={{ mt: 2 }}>
        change team Marwa, Sara, Ahmad, Khalid...etc accept, deny client
        request... check project progress.
      </Typography>
    </React.Fragment>
  );
};

export default AllDocViewer;
