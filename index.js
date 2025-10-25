// Step 1: Import Express
const express = require("express");

// Step 2: Create an Express app
const app = express();

// Step 3: Define the port number
const PORT = 3000;

// Step 4: Allow Express to read JSON data in requests
app.use(express.json());

// Step 5: Create an in-memory list of books
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "1984", author: "George Orwell" }
];

// Step 6: GET - Return all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Step 7: POST - Add a new book
app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    author: req.body.author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// Step 8: PUT - Update a book by ID
app.put("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;

  res.json(book);
});

// Step 9: DELETE - Remove a book by ID
app.delete("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  books = books.filter(b => b.id !== bookId);
  res.json({ message: "Book deleted successfully" });
});

// Step 10: Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
