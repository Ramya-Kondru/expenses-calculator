import React, { useState, useEffect } from 'react';
import { FaCirclePlus } from 'react-icons/fa6';
import './ManageExpensesPage.css';

const ManageExpensesPage = ({ totalIncome, totalSavings, onClose, onAddExpense, onSubmit }) => {
  const [expenseName, setExpenseName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [expensesList, setExpensesList] = useState(() => {
    return JSON.parse(localStorage.getItem('expensesList')) || [];
  });

  useEffect(() => {
    localStorage.setItem('expensesList', JSON.stringify(expensesList));
  }, [expensesList]);

  const clearInputs = () => {
    setExpenseName('');
    setAmount('');
    setCategory('');
    setDate('');
    setNote('');
  };

  const handleAddExpenseClick = () => {
    if (expenseName && amount && category && date) {
      const expenseData = {
        name: expenseName,
        amount: parseFloat(amount),
        category,
        date,
        note
      };
      setExpensesList(prev => [...prev, expenseData]);
      onAddExpense(expenseData);
      clearInputs();
    } else {
      alert('Please fill all required fields.');
    }
  };

  return (
    <section className="manage-expenses-page">
      <button className="close-btn" onClick={onClose}>Close</button>
      <h2 className="page-title">Manage Expenses</h2>
      <div className="content-wrapper">
        <div className="expense-form">
          <h3 className="section-title">Add New Expense</h3>
          <div className="expense-row">
            <div className="input-group1">
              <label>Expense Name</label>
              <input
                type="text"
                value={expenseName}
                onChange={(e) => setExpenseName(e.target.value)}
                placeholder="e.g., Groceries"
              />
            </div>
            <div className="input-group1">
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
            <div className="input-group1">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">Select Category</option>
                <option value="food">Food</option>
                <option value="transportation">Transportation</option>
                <option value="health">Health</option>
                <option value="bills">Bills</option>
                <option value="shopping">Shopping</option>
                <option value="education">Education</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="input-group1">
              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>
          <div className="input-group1 note-group">
            <label>Note (Optional)</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add any additional details"
            />
          </div>
          <div className="expense-buttons">
            <button className="add-expense-btn" onClick={handleAddExpenseClick}>
              <FaCirclePlus className="add-icon" /> Add Expense
            </button>
            <button className="submit-btn" onClick={onSubmit}>Submit</button>
          </div>
        </div>
        <div className="expenses-sidebar">
          <h3 className="section-title">Added Expenses</h3>
          {expensesList.length > 0 ? (
            <table className="expenses-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Amount (₹)</th>
                  <th>Category</th>
                  <th className="col-width">Date</th>
                  <th className="note-width">Note</th>
                </tr>
              </thead>
              <tbody>
                {expensesList.map((expense, index) => (
                  <tr key={index}>
                    <td>{expense.name}</td>
                    <td>{expense.amount.toFixed(2)}</td>
                    <td>{expense.category}</td>
                    <td className="date">{expense.date}</td>
                    <td>{expense.note || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No expenses added yet.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ManageExpensesPage;