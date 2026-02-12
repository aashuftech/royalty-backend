require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://royalty-env.vercel.app"
  ],
  methods: ["GET", "POST"],
}));


connectDB();

app.use("/authors", require("./routes/authors"));
app.use("/", require("./routes/withdrawals"));

const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

