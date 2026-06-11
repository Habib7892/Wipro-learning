import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import addExpenseToDB from "../../service/addExpenseService";

function AddExpense() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleAddExpense = async (e) => {
    e.preventDefault();

    const newExpenseData = {
      userId: 1,
      title: title,
      description: description,
      amount: Number(amount),
    };

    const savedExpense = await addExpenseToDB(newExpenseData);

    if (savedExpense) {
      console.log("Expense added successfully!");
      navigate("/expense");
    }
  };

  return (
    <Box sx={{ padding: 4, display: "flex", justifyContent: "center" }}>
      <Paper
        elevation={3}
        sx={{ padding: 4, width: "100%", maxWidth: 500, borderRadius: 2 }}
      >
        <Typography variant="h5" gutterBottom color="primary" sx={{ mb: 3 }}>
          Add New Expense
        </Typography>

        <Box
          component="form"
          onSubmit={handleAddExpense}
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          <TextField
            label="Title (ex: Groceries)"
            variant="outlined"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Description"
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Amount (₹)"
            variant="outlined"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            fullWidth
          />

          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <Button variant="contained" color="primary" type="submit" fullWidth>
              Save Expense
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/expense")}
              fullWidth
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default AddExpense;
