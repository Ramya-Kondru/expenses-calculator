const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// Add an expense
router.post("/add", async (req, res) => {
  try {
    const { netIncome, savings, expenseName, amount, category, date, note } = req.body;

    const newExpense = new Expense({
      netIncome,
      savings,
      expenseName,
      amount,
      category,
      date,
      note
    });

    await newExpense.save();
    res.status(201).json({ message: "Expense added successfully", newExpense });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all expenses
router.get("/all", async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
