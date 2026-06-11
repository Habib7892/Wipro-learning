const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  const newTodoData = req.body;

  const response = await fetch("http://localhost:3001/todos/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTodoData),
  });

  if (!response.ok) {
    console.log("Error");
    return;
  }

  const savedData = await response.json();

  res.status(201).json(savedData);
});

module.exports = router;
