const Book = require("../models/Book");

exports.getAllBooks = async (req, res) => {
  const { genre, available, page = 1, limit = 10 } = req.query;

  const filter = {};

  if (genre) filter.genre = genre;
  if (available) filter.available = available;

  const books = await Book.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json(books);
};

exports.getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  res.json(book);
};

exports.createBook = async (req, res) => {
  const existingBook = await Book.findOne({
    isbn: req.body.isbn,
  });

  if (existingBook) {
    return res.status(400).json({
      message: "ISBN already exists",
    });
  }

  const book = await Book.create({
    ...req.body,
    addedBy: req.user.id,
  });

  res.status(201).json(book);
};

exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    {
      $set: req.body,
    },
    {
      new: true,
    }
  );

  res.json(book);
};

exports.deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);

  res.status(204).send();
};