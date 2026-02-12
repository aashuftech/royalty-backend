const express = require("express");
const router = express.Router();

const Author = require("../models/Author");
const Withdrawal = require("../models/Withdrawal");
const Book = require("../models/Book");
const Sale = require("../models/Sale");


const calculateBalance = async (authorId) => {

  const books = await Book.find({ author: authorId });

  let total = 0;

  for (let book of books) {
    const sales = await Sale.find({ book: book._id });

    for (let sale of sales) {
      total += sale.quantity * book.royalty;
    }
  }

  const withdrawals = await Withdrawal.find({ author: authorId });

  const withdrawnAmount = withdrawals.reduce(
    (sum, w) => sum + w.amount,
    0
  );

  return total - withdrawnAmount;
};


// Post withdrawals
router.post("/withdrawals", async (req, res) => {

  const { author_id, amount } = req.body;

  const author = await Author.findById(author_id);

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  if (amount < 500) {
    return res.status(400).json({ message: "Minimum withdrawal is ₹500" });
  }

  const balance = await calculateBalance(author_id);

  if (amount > balance) {
    return res.status(400).json({ message: "Amount exceeds current balance" });
  }

  const withdrawal = await Withdrawal.create({
    author: author_id,
    amount,
    status: "pending"
  });

//   res.status(201).json({
//     id: withdrawal._id,
//     amount,
//     status: withdrawal.status,
//     new_balance: balance - amount
//   });
// });

  res.status(201).json({
  id: withdrawal._id.toString(),  
  amount: withdrawal.amount,      
  status: withdrawal.status,
  new_balance: balance - amount
});
});

// Get authors-id/withdrawals
// router.get("/authors/:id/withdrawals", async (req, res) => {

//   const withdrawals = await Withdrawal
//     .find({ author: req.params.id })
//     .sort({ createdAt: -1 });

//   res.json(withdrawals);
// });

    // Get authors-id/withdrawals
router.get("/authors/:id/withdrawals", async (req, res) => {

  const withdrawals = await Withdrawal
    .find({ author: req.params.id })
    .sort({ createdAt: -1 });

  const formatted = withdrawals.map(w => ({
    id: w._id.toString(),      // clean id
    amount: w.amount,
    status: w.status,
    created_at: w.createdAt    // rename field as per PDF
  }));

  res.json(formatted);
});


module.exports = router;
