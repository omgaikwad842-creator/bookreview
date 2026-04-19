const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const SECRET = "mysecretkey";

let users = [];

let books = {
  "1": {
    title: "JavaScript Basics",
    author: "John",
    reviews: {}
  },
  "2": {
    title: "Node.js Guide",
    author: "David",
    reviews: {}
  },
  "3": {
    title: "Express Master",
    author: "Smith",
    reviews: {}
  }
};

// Task 1 - Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Task 2 - Get by ISBN
app.get("/books/isbn/:id", (req, res) => {
  res.json(books[req.params.id]);
});

// Task 3 - Get by Author
app.get("/books/author/:name", (req, res) => {
  const result = Object.values(books).filter(
    book => book.author.toLowerCase() === req.params.name.toLowerCase()
  );
  res.json(result);
});

// Task 4 - Get by Title
app.get("/books/title/:name", (req, res) => {
  const result = Object.values(books).filter(
    book => book.title.toLowerCase().includes(req.params.name.toLowerCase())
  );
  res.json(result);
});

// Task 5 - Get Review
app.get("/books/review/:id", (req, res) => {
  res.json(books[req.params.id].reviews);
});

// Task 6 - Register
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password });
  res.json({ message: "User Registered" });
});

// Task 7 - Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    const token = jwt.sign({ username }, SECRET);
    res.json({ token });
  } else {
    res.status(401).json({ message: "Invalid Login" });
  }
});

// Middleware
function verifyToken(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.sendStatus(403);

  jwt.verify(token, SECRET, (err, data) => {
    if (err) return res.sendStatus(403);
    req.user = data;
    next();
  });
}

// Task 8 - Add Review
app.put("/review/:id", verifyToken, (req, res) => {
  books[req.params.id].reviews[req.user.username] = req.body.review;
  res.json({ message: "Review Added" });
});

// Task 9 - Delete Review
app.delete("/review/:id", verifyToken, (req, res) => {
  delete books[req.params.id].reviews[req.user.username];
  res.json({ message: "Review Deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});