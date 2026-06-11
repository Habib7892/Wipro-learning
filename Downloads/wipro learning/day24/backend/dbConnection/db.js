const mongoose = require("mongoose");
const url =
  "mongodb+srv://habibullam18042_db_user:k6E3LpFpuquTo85M@todo.expep4r.mongodb.net/";

mongoose
  .connect(url)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

module.exports = mongoose;
