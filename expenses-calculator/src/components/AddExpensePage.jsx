import React, { useState } from 'react';
import { FaCirclePlus } from 'react-icons/fa6'; // Using react-icons for the circle-plus icon
import './AddExpensePage.css';

const AddExpensePage = () => {
  const [netIncome, setNetIncome] = useState('');
  const [savings, setSavings] = useState('');
  const [expenseName, setExpenseName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');

  const handleAddExpense = () => {
    // For now, just clear the fields; in a real app, you'd save the data first
    setExpenseName('');
    setAmount('');
    setCategory('');
    setDate('');
    setNote('');
  };

  return (
    <section className="add-expense-page">
      <h2 className="page-title">Add Financial Details</h2>
      <div className="income-savings-container">
        <div className="input-group">
          <label>Net Income (₹)</label>
          <input
            type="number"
            value={netIncome}
            onChange={(e) => setNetIncome(e.target.value)}
            placeholder="Enter net income"
          />
        </div>
        <div className="input-group">
          <label>Savings (₹)</label>
          <input
            type="number"
            value={savings}
            onChange={(e) => setSavings(e.target.value)}
            placeholder="Enter savings"
          />
        </div>
      </div>
      <div className="expense-container">
        <h3 className="section-title">Add Expense</h3>
        <div className="expense-row">
          <div className="input-group">
            <label>Expense Name</label>
            <input
              type="text"
              value={expenseName}
              onChange={(e) => setExpenseName(e.target.value)}
              placeholder="e.g., Groceries"
            />
          </div>
          <div className="input-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g., 500"
            />
          </div>
        </div>
        <div className="expense-row">
          <div className="input-group">
            <label>Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Food"
            />
          </div>
          <div className="input-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>
        <div className="input-group note-group">
          <label>Note (Optional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add any additional details"
          />
        </div>
      </div>
      <button className="add-expense-btn" onClick={handleAddExpense}>
        <FaCirclePlus className="add-icon" /> Add Expense
      </button>
    </section>
  );
};

export default AddExpensePage;