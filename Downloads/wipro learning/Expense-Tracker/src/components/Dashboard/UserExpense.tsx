import React, { useState, useEffect } from "react";
import type { Expense } from "../../components/model/expense";
import { ExpenseService } from "../../components/service/ExpenseService";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";

export const UserExpense = ({ targetId }: { targetId: number }) => {
  // State for the table data
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // State for the input form
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");

  // Tracks the ID of the expense being edited (null if adding a new one)
  const [editExpenseId, setEditExpenseId] = useState<number | null>(null);

  // --- READ ---
  const loadExpenses = async () => {
    const data = await ExpenseService.getExpensesByUser(targetId);
    setExpenses(data);
  };

  // Load data when the component first appears on screen
  useEffect(() => {
    loadExpenses();
  }, [targetId]);

  // --- CREATE & UPDATE ---
  const handleSave = async () => {
    if (!description || !date || !amount) {
      alert("Please fill all fields");
      return;
    }

    if (editExpenseId !== null) {
      // If we have an ID, we are updating an existing expense
      await ExpenseService.updateExpense(editExpenseId, {
        description: description,
        date: date,
        amount: parseFloat(amount),
      });
      setEditExpenseId(null); // Leave edit mode
    } else {
      // If no ID, we are adding a brand new expense
      await ExpenseService.addExpense({
        userId: targetId,
        description: description,
        date: date,
        amount: parseFloat(amount),
      });
    }

    // Refresh the table to show the new data, and clear the form inputs
    loadExpenses();
    setDescription("");
    setDate("");
    setAmount("");
  };

  // --- PREPARE UPDATE ---
  const handleEditClick = (expense: Expense) => {
    // Fill the form with the chosen expense's details
    setDescription(expense.description);
    setDate(expense.date);
    setAmount(expense.amount.toString());
    setEditExpenseId(expense.id!); // Save the ID so handleSave knows to update, not add
  };

  // --- DELETE ---
  const handleDelete = async (id: number) => {
    await ExpenseService.deleteExpense(id);
    loadExpenses(); // Refresh the table after deleting
  };

  return (
    <div style={{ maxWidth: 800, margin: "auto", marginTop: 40 }}>
      <h2>User Dashboard</h2>

      {/* --- Form Area --- */}
      <Paper style={{ padding: 20, marginBottom: 20 }}>
        <h3>{editExpenseId !== null ? "Update Expense" : "Add New Expense"}</h3>
        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <Button variant="contained" color="primary" onClick={handleSave}>
            {editExpenseId !== null ? "Update" : "Add"}
          </Button>

          {editExpenseId !== null && (
            <Button
              variant="outlined"
              color="error"
              onClick={() => {
                // Cancel button resets the form
                setEditExpenseId(null);
                setDescription("");
                setDate("");
                setAmount("");
              }}
            >
              Cancel
            </Button>
          )}
        </div>
      </Paper>

      {/* --- Table Area --- */}
      <TableContainer component={Paper}>
        <Table aria-label="expense table">
          <TableHead>
            <TableRow>
              <TableCell>
                <b>Description</b>
              </TableCell>
              <TableCell align="center">
                <b>Date</b>
              </TableCell>
              <TableCell align="center">
                <b>Amount ($)</b>
              </TableCell>
              <TableCell align="center">
                <b>Actions</b>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {expenses.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.description}</TableCell>
                <TableCell align="center">{row.date}</TableCell>
                <TableCell align="center">{row.amount.toFixed(2)}</TableCell>
                <TableCell align="center">
                  <Button size="small" onClick={() => handleEditClick(row)}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(row.id!)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {/* Show a message if there are no expenses */}
            {expenses.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No expenses found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};
