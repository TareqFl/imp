import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import IconButton from "@mui/material/IconButton";
import { Data, genData, rows as dummyRows } from "@/const";
import { Button, Stack, Typography } from "@mui/material";
import { ChangeCircleRounded } from "@mui/icons-material";
import CustomModal from "../CustomModal";

interface Column {
  id:
    | "client"
    | "language"
    | "text"
    | "category"
    | "team"
    | "progress"
    | "note"
    | "date"
    | "action";
  label: string;
  minWidth?: number;
  align?: "right" | "center" | "left" | "inherit" | "justify";
  variant?: "body" | "footer" | "head";
  format?: (value: number) => string;
  // row?: (row: any) => React.ReactNode;
}

const columns: readonly Column[] = [
  { id: "client", label: "Client" },
  { id: "language", label: "Language" },
  { id: "text", label: "Text" },
  { id: "category", label: "Category" },
  { id: "team", label: "Team" },
  { id: "progress", label: "Progress" },
  { id: "note", label: "Note" },
  { id: "date", label: "Date" },
  { id: "action", label: "Action" },
];

export default function PanelTable() {
  const [rows, setRows] = React.useState<Array<Data>>(dummyRows);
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

  const [openTeam, setOpenTeam] = React.useState(false);

  React.useEffect(() => {}, [rows]);

  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <CustomModal open={openTeam} onClose={() => setOpenTeam((prev) => !prev)}>
        <Typography id="transition-modal-title" variant="h6" component="h2">
          You can change assigned team member for this request
        </Typography>
        <Typography id="transition-modal-description" sx={{ mt: 2 }}>
          Marwa, Sara, Ahmad, Khalid...etc
        </Typography>
      </CustomModal>
      <TableContainer sx={{ maxHeight: 440 }}>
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
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, rowIndex) => {
                return (
                  <TableRow
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={row.client}
                  >
                    {columns.map((column) => {
                      const value = row[column.id as keyof Data];
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {column.id === "action" ? (
                            <>
                              <Button variant="contained" onClick={() => {}}>
                                Open
                              </Button>
                            </>
                          ) : column.id === "date" ? (
                            <Typography>
                              {new Intl.DateTimeFormat("en-US", {
                                year: "numeric",
                                month: "numeric",
                                day: "2-digit",
                              }).format(row.date)}
                            </Typography>
                          ) : column.id === "progress" ? (
                            <Button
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
                            >
                              {row.progress}
                            </Button>
                          ) : (
                            value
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
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
