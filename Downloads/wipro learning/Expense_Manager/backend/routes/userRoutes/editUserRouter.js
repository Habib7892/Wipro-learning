const express = require("express");
const router = express.Router();

router.put("/login/:id", async (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, pass, role } = req.body;

  // Update user in json-server
  const response = await fetch(`http://localhost:3001/users/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: userId,
      userName: name,
      password: pass,
      role: role,
    }),
  });

  if (!response.ok) {
    return res.status(400).send({ message: "failed" });
  }

  const updatedUser = await response.json();

  res.send({
    message: "successful",
    data: updatedUser,
  });
});

module.exports = router;
