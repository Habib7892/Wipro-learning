import { useState, useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export const Dashboard = ({ targetId }) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => {
        const foundUser = data.find((users) => users.id === targetId);
        setUserData(foundUser);
        console.log(foundUser);
      });
  }, []);
  const expenses = userData?.expense || [];

  return (
    <TableContainer
      component={Paper}
      sx={{ maxWidth: 800, margin: "auto", mt: 4 }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="expense table">
        <TableHead>
          <TableRow>
            <TableCell>
              <b>Description</b>
            </TableCell>
            <TableCell align="right">
              <b>Date</b>
            </TableCell>
            <TableCell align="right">
              <b>Amount&nbsp;(Rs)</b>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {expenses.map((row, index) => (
            <TableRow
              key={index}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.description}
              </TableCell>
              <TableCell align="right">{row.date}</TableCell>
              <TableCell align="right">{row.amount.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
