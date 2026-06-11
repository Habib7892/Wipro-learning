const express = require("express");
const router = express.Router();

router.post("/login", async (req, res) => {
  console.log("from login");
  const { username, pass } = req.body;
  let message = { message: "failed" };
  await fetch("http://localhost:3001/users")
    .then((res) => res.json())
    .then((data) => {
      data.map((e) => {
        if (username == e.userName && pass == e.password) {
          console.log("inside if");
          message = { message: "successfull" };
        }
      });
    });
  // send message to login service
  res.send(message);
});

module.exports = router;
