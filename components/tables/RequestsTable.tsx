//If Someone Said
"use client";
import * as React from "react";
import { Column, RecieveRequestedText, SOUNDCARDS } from "@/const";
import {
  Button,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import CustomModal from "../CustomModals.tsx/CustomModal";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { FaDeleteLeft } from "react-icons/fa6";
import { deleteDoc, doc } from "firebase/firestore";
// import { db } from "@/firebase";
import { toast } from "react-toastify";
import ParentDocKeyViewer from "../adminDrawer/requestTableComponents/ParentDocKeyViewer";
import { MdOutlinePendingActions } from "react-icons/md";
import { RiProgress5Line } from "react-icons/ri";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { ImCancelCircle } from "react-icons/im";
import ApproveMenu from "@/components/menuButtons/ApproveMenu";
import {
  setDocKeyView,
  setFiltereClientsRequests,
  setOpenRowHandler,
  setViewedTableDoc,
} from "@/redux/reducers";
import _ from "lodash";

const columns: readonly Column[] = [
  { id: "client", label: "Client" },
  { id: "text", label: "Text" },
  { id: "note", label: "Note" },
  { id: "language", label: "Language" },
  { id: "theme", label: "Event Type" },
  { id: "editor", label: "Editor" },
  { id: "assignedTo", label: "Assigned To" },
  { id: "soundCardsSelected", label: "Cards" },
  { id: "progress", label: "Progress" },
  { id: "date", label: "Date" },
  { id: "action", label: "Action" },
];

export default function RequestsTable() {
  const dispatch = useAppDispatch();
  const { openRowHandler } = useAppSelector((state) => state.rowHandler);
  const { filterClientsRequests, clientsRequests } = useAppSelector(
    (state) => state.clientsRequests
  );

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  // modal to delete a document
  const [delete_, setDelete] = React.useState({
    toDelete: false,
    deleteId: "",
  });

  const handleDelete = async (id: string) => {
    try {
      // await deleteDoc(doc(db, "requests", id));
      setDelete({ deleteId: "", toDelete: false });
      toast("Deleted!", {
        theme: "colored",
        type: "success",
        position: "bottom-left",
      });
    } catch (error) {
      toast("Oops! something went wrong, please try again", {
        theme: "colored",
        type: "error",
        position: "bottom-left",
      });
    }
  };

  return (
    <Paper variant="outlined" sx={{ width: "100%", overflow: "hidden" }}>
      {/* Document delete Dialog Modal */}
      <CustomModal
        open={delete_.toDelete}
        onClose={() => setDelete((prev) => ({ ...delete_, toDelete: !prev }))}
      >
        <Typography>Are you sure you want to delete this request?</Typography>
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          gap={4}
          mt={2}
        >
          <Button
            variant="contained"
            color="error"
            onClick={() => handleDelete(delete_.deleteId)}
          >
            Yes
          </Button>
          <Button
            variant="contained"
            onClick={() => setDelete({ deleteId: "", toDelete: false })}
          >
            Cancel
          </Button>
        </Stack>
      </CustomModal>

      {/* Modal viewer for each key in a document */}
      <CustomModal
        open={openRowHandler}
        onClose={() => dispatch(setOpenRowHandler(false))}
      >
        <ParentDocKeyViewer />
      </CustomModal>
      <TextField
        fullWidth
        label="Search ID"
        sx={{ m: "8px 0px 0px 8px" }}
        onChange={(e) => {
          const {
            currentTarget: { value },
          } = e;
          const newFilter = clientsRequests.filter(
            (el) =>
              el.id.toLowerCase().includes(value.toLowerCase()) ||
              el.client.toLowerCase().includes(value.toLowerCase())
          );
          dispatch(setFiltereClientsRequests(_.uniq(newFilter)));
        }}
      />
      <TableContainer sx={{ height: 660 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                  variant={column.variant}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filterClientsRequests
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                // access row id through typedRow
                const typedRow = row;
                return (
                  <TableRow
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={row.client}
                  >
                    {columns.map((column) => {
                      const value =
                        typedRow[column.id as keyof RecieveRequestedText];

                      return (
                        <TableCell
                          key={column.id}
                          align={column.align}
                          sx={{ button: { textTransform: "none" } }}
                        >
                          {column.id === "text" ? (
                            <Button
                              onClick={() => {
                                dispatch(setViewedTableDoc(typedRow));
                                dispatch(setDocKeyView("TextView"));
                                dispatch(setOpenRowHandler(true));
                              }}
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {(value as string).substring(0, 8)}...
                            </Button>
                          ) : column.id === "note" ? (
                            <Button
                              onClick={() => {
                                dispatch(setViewedTableDoc(typedRow));
                                dispatch(setDocKeyView("NoteView"));
                                dispatch(setOpenRowHandler(true));
                              }}
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {(value as string).substring(0, 8)}...
                            </Button>
                          ) : column.id === "theme" ? (
                            <Button
                              onClick={() => {
                                dispatch(setViewedTableDoc(typedRow));
                                dispatch(setDocKeyView("EventTypeView"));
                                dispatch(setOpenRowHandler(true));
                              }}
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {(value as string).substring(0, 8)}...
                            </Button>
                          ) : column.id === "assignedTo" ? (
                            <IconButton
                              size="small"
                              onClick={() => {
                                dispatch(setViewedTableDoc(typedRow));
                                dispatch(setDocKeyView("AssignedToView"));
                                dispatch(setOpenRowHandler(true));
                              }}
                            >
                              {(value as Array<string>).length}
                            </IconButton>
                          ) : column.id === "action" ? (
                            <Stack
                              direction={"row"}
                              alignItems={"center"}
                              gap={1}
                            >
                              <ApproveMenu
                                requestId={typedRow.id}
                                approved={typedRow.approved}
                                member={typedRow.assignedTo}
                              />
                              <IconButton
                                onClick={() =>
                                  setDelete({
                                    deleteId: typedRow.id,
                                    toDelete: true,
                                  })
                                }
                              >
                                <FaDeleteLeft color="#d32f2e" />
                              </IconButton>
                            </Stack>
                          ) : column.id === "date" ? (
                            <Typography>{value as string}</Typography>
                          ) : column.id === "progress" ? (
                            <Button
                              fullWidth
                              variant="contained"
                              color={
                                row.progress === "Denied"
                                  ? "error"
                                  : row.progress === "Done"
                                  ? "success"
                                  : row.progress === "In Progress"
                                  ? "warning"
                                  : row.progress === "Pending"
                                  ? "info"
                                  : "primary"
                              }
                              endIcon={
                                row.progress === "Denied" ? (
                                  <ImCancelCircle />
                                ) : row.progress === "Done" ? (
                                  <IoMdCheckmarkCircleOutline />
                                ) : row.progress === "In Progress" ? (
                                  <RiProgress5Line />
                                ) : row.progress === "Pending" ? (
                                  <MdOutlinePendingActions />
                                ) : (
                                  "primary"
                                )
                              }
                            >
                              {value as string}
                            </Button>
                          ) : column.id === "soundCardsSelected" ? (
                            <IconButton
                              size="small"
                              onClick={() => {
                                dispatch(setViewedTableDoc(typedRow));
                                dispatch(setDocKeyView("Card View"));
                                dispatch(setOpenRowHandler(true));
                              }}
                            >
                              {(value as SOUNDCARDS).length}
                            </IconButton>
                          ) : column.id === "editor" ? (
                            <Button
                              onClick={() => {
                                dispatch(setViewedTableDoc(typedRow));
                                dispatch(setDocKeyView("Editor View"));
                                dispatch(setOpenRowHandler(true));
                              }}
                            >
                              {value as string}
                            </Button>
                          ) : (
                            (value as React.ReactNode)
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={filterClientsRequests.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
