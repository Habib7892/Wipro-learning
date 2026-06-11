import React, { useState, useEffect } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { getExpenses } from "../../service/expenseService";
import { getUsers } from "../../service/expenseService";
import { deleteExpense } from "../../service/deleteExpenseService";
import { useNavigate } from "react-router-dom";

function Expense() {
  const [expenses, setExpenses] = useState([]);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const handleAdd = () => {
    console.log("User logged out");
    navigate("/addexpense");
  };

  useEffect(() => {
    const fetchExpenses = async () => {
      //fetching expenses from expense servce
      const data = await getExpenses();
      const usersData = await getUsers();
      setExpenses(data);
      setUsers(usersData);
    };

    fetchExpenses();
  }, []);

  const handleDelete = async (id) => {
    // Call the delete service
    const success = await deleteExpense(id);

    if (success) {
      setExpenses(expenses.filter((expense) => expense.id !== id));
    }
  };

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom>
        All Expenses
      </Typography>

      <Grid container spacing={3}>
        {expenses.map((expense) => (
          <Grid item xs={12} sm={6} md={4} key={expense.id}>
            <Card elevation={3} sx={{ minWidth: 275, borderRadius: 2 }}>
              <CardContent>
                <Typography sx={{ mb: 1, fontSize: 14 }} color="text.secondary">
                  Userid:
                  {expense.userId}
                </Typography>
                <Typography sx={{ fontSize: 14 }} color="text.secondary">
                  {expense.description}
                </Typography>

                <Typography variant="h5" component="div">
                  {expense.title}
                </Typography>

                <Typography
                  sx={{ mt: 1.5, color: "error.main", fontWeight: "bold" }}
                  variant="h6"
                >
                  ₹{expense.amount}
                </Typography>
                <Stack sx={{ padding: 4 }} spacing={2} direction="row">
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(expense.id)}
                  >
                    Delete
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Stack sx={{ padding: 4 }} spacing={2} direction="row">
        <Button variant="contained" onClick={handleAdd}>
          Add New Expense
        </Button>
      </Stack>
    </Box>
  );
}

export default Expense;
