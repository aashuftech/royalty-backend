require("dotenv").config();
const connectDB = require("./db");

const Author = require("./models/Author");
const Book = require("./models/Book");
const Sale = require("./models/Sale");

const seed = async () => {

  await connectDB();

  await Author.deleteMany();
  await Book.deleteMany();
  await Sale.deleteMany();

  const priya = await Author.create({
    name: "Priya Sharma",
    email: "priya@email.com",
    bank: "1234567890",
    ifsc: "HDFC0001234"
  });

  const rahul = await Author.create({
    name: "Rahul Verma",
    email: "rahul@email.com",
    bank: "0987654321",
    ifsc: "ICIC0005678"
  });

  const anita = await Author.create({
    name: "Anita Desai",
    email: "anita@email.com",
    bank: "5678901234",
    ifsc: "SBIN0009012"
  });

  const book1 = await Book.create({ title: "The Silent River", royalty: 45, author: priya._id });
  const book2 = await Book.create({ title: "Midnight in Mumbai", royalty: 60, author: priya._id });

  const book3 = await Book.create({ title: "Code & Coffee", royalty: 75, author: rahul._id });
  const book4 = await Book.create({ title: "Startup Diaries", royalty: 50, author: rahul._id });
  const book5 = await Book.create({ title: "Poetry of Pain", royalty: 30, author: rahul._id });

  const book6 = await Book.create({ title: "Garden of Words", royalty: 40, author: anita._id });

  await Sale.insertMany([
    { book: book1._id, quantity: 25, date: new Date("2025-01-05") },
    { book: book1._id, quantity: 40, date: new Date("2025-01-12") },
    { book: book2._id, quantity: 15, date: new Date("2025-01-08") },

    { book: book3._id, quantity: 60, date: new Date("2025-01-03") },
    { book: book3._id, quantity: 45, date: new Date("2025-01-15") },
    { book: book4._id, quantity: 30, date: new Date("2025-01-10") },
    { book: book5._id, quantity: 20, date: new Date("2025-01-18") },

    { book: book6._id, quantity: 10, date: new Date("2025-01-20") }
  ]);

  console.log("Seeded successfully");
  process.exit();
};

seed();
