const express = require("express");

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

const {
  protect,
  restrictTo,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllBooks);

router.get("/:id", getBookById);

router.post("/", protect, createBook);

router.put(
  "/:id",
  protect,
  restrictTo("admin"),
  updateBook
);

router.delete(
  "/:id",
  protect,
  restrictTo("admin"),
  deleteBook
);

module.exports = router;