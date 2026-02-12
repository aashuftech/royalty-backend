require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/authors", require("./routes/authors"));
app.use("/", require("./routes/withdrawals"));

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
