const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
  netIncome: { type: Number, required: true },
  savings: { type: Number, required: true },
  expenseName: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  date: { type: Date, required: true },
  note: { type: String, required: false }
});

module.exports = mongoose.model("Expense", ExpenseSchema);
