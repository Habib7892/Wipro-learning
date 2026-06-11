const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  console.log("Received new expense data in separate route:", req.body);

  const newExpenseData = req.body;

  const response = await fetch("http://localhost:3001/expense", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newExpenseData),
  });

  const savedData = await response.json();

  // Send the successfully saved data back to React
  res.status(201).send(savedData);
});

module.exports = router;
