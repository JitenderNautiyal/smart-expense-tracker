const express = require("express");

const app = express();

/* MANUAL CORS — WORKING & SIMPLE */
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

app.use(express.json());

/* IN-MEMORY DATA */
let expenses = [];

/* GET all expenses */
app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});

/* ADD expense */
app.post("/api/expenses", (req, res) => {
  const expense = req.body;
  expenses.push(expense);
  res.status(201).json({ message: "Expense added" });
});

app.listen(5001, () => {
  console.log("Backend running on port 5001");
});
