import CustomModal from "@/components/CustomModals.tsx/CustomModal";
import CustomTable from "@/components/homePageComponents/secondTableSection/CustomTable";
// import CustomContainer from "@/components/homePageComponents/thirdSection/CustomContainer";
import TextInfoSection from "@/components/homePageComponents/thirdSection/TextInfoSection";
import TextSection from "@/components/homePageComponents/thirdSection/TextSection";
import { Add } from "@mui/icons-material";
import { Box, Button, Stack, Typography } from "@mui/material";
import React from "react";

const NewProjectCard = () => {
  const [openModal, setOpenModal] = React.useState(false);
  const [openCardsModal, setOpenCardsModal] = React.useState(false);
  return (
    <React.Fragment>
      <CustomModal
        open={openCardsModal}
        onClose={() => setOpenCardsModal(!openCardsModal)}
        sx={{
          border: "none",
          width: 800,
          borderRadius: 8,
        }}
      >
        <CustomTable />
      </CustomModal>
      <CustomModal
        open={openModal}
        onClose={() => setOpenModal(!openModal)}
        sx={{
          border: "none",
          width: 1200,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          borderRadius: 8,
          height: "75%",
        }}
      >
        {/* <CustomContainer /> */}
        <Button
          variant="contained"
          sx={{
            textTransform: "none",
            flexDirection: "column",
            height: "100%",
            paddingLeft: 0,
            paddingRight: 0,
          }}
          onClick={() => setOpenCardsModal(true)}
        >
          <Typography>Pick</Typography>
          <Typography>Card</Typography>
        </Button>
      </CustomModal>
      <Button
        variant="outlined"
        color="info"
        sx={{
          flexDirection: "column",
        }}
        startIcon={<Add fontSize="large" />}
        onClick={() => setOpenModal(true)}
      >
        New Project
      </Button>
    </React.Fragment>
  );
};

export default NewProjectCard;
