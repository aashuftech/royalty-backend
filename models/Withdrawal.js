const mongoose = require("mongoose");

const WithdrawalSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "Author" },
  amount: Number,
  status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Withdrawal", WithdrawalSchema);
