const express = require("express");
const app = express();
const port = 3000;
const cors = require("cors");
const userLogin = require("./routes/userLogin/userLogin");
const addExpenseRoute = require("./routes/expense/addExpense");
const deleteExpenseRoute = require("./routes/expense/deleteExpense");

app.use(express.json());
app.use(cors());
app.use("/", userLogin);
app.use("/addexpense", addExpenseRoute);
app.use("/deleteexpense", deleteExpenseRoute);

app.listen(port, () => {
  console.log("Server is running on port ", port);
});
