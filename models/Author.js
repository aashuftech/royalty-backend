const mongoose = require("mongoose");

const AuthorSchema = new mongoose.Schema({
  name: String,
  email: String,
  bank: String,
  ifsc: String
});

module.exports = mongoose.model("Author", AuthorSchema);
