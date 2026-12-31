const router = require("express").Router();
const Book = require("../models/Book");

const notFound = (res) => res.status(404).json({ error: "Book not found" });

router.post("/", async (req, res) => {
  res.status(201).json(await Book.create(req.body));
});

router.get("/", async (req, res) => {
  res.json(await Book.find());
});

router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  book ? res.json(book) : notFound(res);
});

router.put("/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true, // 👮 updates get checked too
  });
  book ? res.json(book) : notFound(res);
});

router.delete("/:id", async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  book ? res.json({ message: "Book deleted" }) : notFound(res);
});

module.exports = router;
