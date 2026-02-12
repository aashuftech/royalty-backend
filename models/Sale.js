const mongoose = require("mongoose");

const SaleSchema = new mongoose.Schema({
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  quantity: Number,
  date: Date
});

module.exports = mongoose.model("Sale", SaleSchema);
