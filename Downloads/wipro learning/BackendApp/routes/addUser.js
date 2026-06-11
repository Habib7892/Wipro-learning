const express = require("express");
const router = express.Router();
const db = require("../database/db_mysql");
const app = express();
app.use(express.json());

router.post("/", (req, res) => {
  const { first_name, last_name, email, password } = req.body;
  console.log(req / body());
  const sqlQuery =
    "INSERT INTO users (first_name,last_name,email,password) VALUES (?,?,?,?)";
  db.query(
    sqlQuery,
    [first_name, last_name, email, password],
    (err, results) => {
      if (err) {
        console.error("Database insertion failed:", err);
        return res
          .status(500)
          .json({ error: "Failed to save user to database" });
      }
      res.status(201).json({
        message: "User successfully added",
        userId: results.insertId,
      });
    }
  );
});
