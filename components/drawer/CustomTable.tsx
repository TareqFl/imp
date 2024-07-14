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
import VisibilityIcon from "@mui/icons-material/Visibility";

type VOICECATEGORY =
  | "Happy"
  | "Sad"
  | "Angry"
  | "Excited"
  | "Calm"
  | "Fearful"
  | "Surprised"
  | "Disgusted"
  | "Confident"
  | "Neutral";

interface Data {
  name: string;
  language: string;
  text: string;
  type: "AI" | "Human";
  category: VOICECATEGORY;
  team: "AI" | string;
  progress: "Done" | "Pending" | "In Progress" | "Denied";
  reason: string;
}

function genData(
  name: string,
  language: string,
  text: string,
  type: "AI" | "Human",
  category: VOICECATEGORY,
  team: "AI" | string,
  progress: "Done" | "Pending" | "Denied" | "In Progress",
  reason: string
): Data {
  return {
    name,
    language,
    text,
    type,
    category,
    team: type === "AI" ? "AI" : team,
    progress,
    reason,
  };
}

const rows = [
  genData(
    "John111",
    "IN",
    "Sample Text 1",
    "Human",
    "Happy",
    "Marwa",
    "Pending",
    "Reason 1"
  ),
  genData(
    "Ahmad4324",
    "CN",
    "Sample Text 2",
    "Human",
    "Sad",
    "Hussein",
    "Done",
    "Reason 2"
  ),
  genData(
    "Mustafa",
    "IT",
    "Sample Text 3",
    "Human",
    "Angry",
    "Marwa",
    "Denied",
    "Reason 3"
  ),
  genData(
    "Khalid",
    "US",
    "Sample Text 4",
    "Human",
    "Excited",
    "Sara",
    "In Progress",
    "Reason 4"
  ),
  genData(
    "Abu Ali",
    "CA",
    "Sample Text 5",
    "Human",
    "Calm",
    "Khalid",
    "Done",
    "Reason 5"
  ),
  genData(
    "Gharib",
    "AU",
    "Sample Text 6",
    "Human",
    "Fearful",
    "Bilal",
    "Denied",
    "Reason 6"
  ),
  genData(
    "Hussein",
    "DE",
    "Sample Text 7",
    "Human",
    "Surprised",
    "Ahmad",
    "In Progress",
    "Reason 7"
  ),
  genData(
    "Muhammad",
    "IE",
    "Sample Text 8",
    "Human",
    "Disgusted",
    "Human",
    "Done",
    "Reason 8"
  ),
  genData(
    "Sara",
    "MX",
    "Sample Text 9",
    "Human",
    "Confident",
    "Sara",
    "Denied",
    "Reason 9"
  ),
  genData(
    "Fatima",
    "JP",
    "Sample Text 10",
    "Human",
    "Neutral",
    "Sara",
    "Pending",
    "Reason 10"
  ),
  genData(
    "Lara",
    "FR",
    "Sample Text 11",
    "Human",
    "Happy",
    "Sara",
    "Done",
    "Reason 11"
  ),
  genData(
    "Lorence",
    "GB",
    "Sample Text 12",
    "Human",
    "Sad",
    "Khalid",
    "Denied",
    "Reason 12"
  ),
  genData(
    "Sara_213",
    "RU",
    "Sample Text 13",
    "Human",
    "Angry",
    "Mustapha",
    "Pending",
    "Reason 13"
  ),
  genData(
    "Zeinab_mlb",
    "NG",
    "Sample Text 14",
    "Human",
    "Excited",
    "Sara",
    "Done",
    "Reason 14"
  ),
  genData(
    "Khalid93",
    "BR",
    "Sample Text 15",
    "Human",
    "Calm",
    "Hiba",
    "Denied",
    "Reason 15"
  ),
];

interface Column {
  id:
    | "name"
    | "language"
    | "text"
    | "category"
    | "team"
    | "progress"
    | "reason"
    | "action";
  label: string;
  minWidth?: number;
  align?: "right";
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { id: "name", label: "Name" },
  { id: "language", label: "Language" },
  { id: "text", label: "Text" },
  { id: "category", label: "Category" },
  { id: "team", label: "Team" },
  { id: "progress", label: "Progress" },
  { id: "reason", label: "Reason" },
  { id: "action", label: "Action" },
];

export default function PanelTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleVisibilityClick = (name: string) => {
    console.log(`Visibility clicked for ${name}`);
  };

  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row.name}>
                    {columns.map((column) => {
                      const value = row[column.id as keyof Data];
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {column.id === "action" ? (
                            <IconButton
                              onClick={() => handleVisibilityClick(row.name)}
                            >
                              <VisibilityIcon />
                            </IconButton>
                          ) : column.format && typeof value === "number" ? (
                            column.format(value)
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
