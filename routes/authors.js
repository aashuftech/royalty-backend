const express = require("express");
const router = express.Router();

const Author = require("../models/Author");
const Book = require("../models/Book");
const Sale = require("../models/Sale");
const Withdrawal = require("../models/Withdrawal");



const calculateTotals = async (authorId) => {

  const books = await Book.find({ author: authorId });

  let totalEarnings = 0;

  for (let book of books) {
    const sales = await Sale.find({ book: book._id });

    for (let sale of sales) {
      totalEarnings += sale.quantity * book.royalty;
    }
  }

  const withdrawals = await Withdrawal.find({ author: authorId });

  const withdrawnAmount = withdrawals.reduce(
    (sum, w) => sum + w.amount,
    0
  );

  return {
    totalEarnings,
    currentBalance: totalEarnings - withdrawnAmount
  };
};


// Get authors
router.get("/", async (req, res) => {

  const authors = await Author.find();

  const result = [];

  for (let author of authors) {
    const totals = await calculateTotals(author._id);

    result.push({
      id: author._id,
      name: author.name,
      total_earnings: totals.totalEarnings,
      current_balance: totals.currentBalance
    });
  }

  res.json(result);
});


// Get authors-id
router.get("/:id", async (req, res) => {

  const author = await Author.findById(req.params.id);

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  const books = await Book.find({ author: author._id });

  const bookDetails = [];

  for (let book of books) {

    const sales = await Sale.find({ book: book._id });

    const totalSold = sales.reduce(
      (sum, s) => sum + s.quantity,
      0
    );

    bookDetails.push({
      id: book._id,
      title: book.title,
      royalty_per_sale: book.royalty,
      total_sold: totalSold,
      total_royalty: totalSold * book.royalty
    });
  }

  const totals = await calculateTotals(author._id);

  res.json({
    id: author._id,
    name: author.name,
    email: author.email,
    total_books: books.length,
    total_earnings: totals.totalEarnings,
    current_balance: totals.currentBalance,
    books: bookDetails
  });
});


// Get authors-id/sales
router.get("/:id/sales", async (req, res) => {

  const books = await Book.find({ author: req.params.id });

  const bookIds = books.map(b => b._id);

  const sales = await Sale
    .find({ book: { $in: bookIds } })
    .populate("book")
    .sort({ date: -1 });

  const result = sales.map(s => ({
    book_title: s.book.title,
    quantity: s.quantity,
    royalty_earned: s.quantity * s.book.royalty,
    sale_date: s.date
  }));

  res.json(result);
});

module.exports = router;
