const express = require("express");
const router = express.Router();

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const response = await fetch(`http://localhost:3001/expense/${id}`, {
    method: "DELETE",
  });

  if (response.ok) {
    res.status(200).send({ message: "Expense deleted successfully" });
  } else {
    res.status(404).send({ message: "Expense not found" });
  }
});

module.exports = router;
