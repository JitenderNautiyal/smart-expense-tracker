const express = require("express");
const router = express.Router();

let expenses = require("../data/expenses");

// GET all expenses
router.get("/", (req, res) => {
  res.json(expenses);
});

// ADD a new expense
router.post("/", (req, res) => {
  const expense = req.body;
  expenses.push(expense);
  res.status(201).json({ message: "Expense added" });
});

module.exports = router;
