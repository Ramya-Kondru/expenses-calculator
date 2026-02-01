import React, { useState } from 'react';
import './DashboardPage.css';

const DashboardPage = ({ totalIncome, totalSavings, totalExpenses, expenses, onManageExpensesClick, onIncomeChange, onSavingsChange }) => {
  const [netIncome, setNetIncome] = useState(totalIncome || '');
  const [savings, setSavings] = useState(totalSavings || ''); // Initialize with prop

  // Ensure safe calculations
  const monthlyAverage = expenses?.length > 0 ? (totalExpenses || 0) / expenses.length : 0;
  // const pendingPayment = (totalIncome || 0) - (totalExpenses || 0) - monthlyAverage;

  const handleIncomeChange = (e) => {
    setNetIncome(e.target.value);
    onIncomeChange(e.target.value);
  };

  const handleSavingsChange = (e) => {
    setSavings(e.target.value);
    onSavingsChange(e.target.value);
  };

  return (
    <section className="dashboard-page">
      <div className="income-savings-container">
        <div className="input-group" id="totalIncome">
          <label>Total Net Income (₹)</label>
          <input
            type="number"
            value={netIncome}
            onChange={handleIncomeChange}
            placeholder="Enter net income"
          />
        </div>
        <div className="input-group" id="totalSavings">
          <label>Total Savings (₹)</label>
          <input
            type="number"
            value={savings}
            onChange={handleSavingsChange}
            placeholder="Enter savings"
          />
        </div>
      </div>
      <div className="dashboard-cards">
        <div className="dashboard-card total-income-card">
          <h3>Total Income</h3>
          <p>₹{(parseFloat(netIncome) || 0).toFixed(2)}</p>
        </div>
        <div className="dashboard-card total-expenses-card">
          <h3>Total Expenses</h3>
          <p>₹{(totalExpenses || 0).toFixed(2)}</p>
        </div>
        <div className="dashboard-card monthly-average-card">
          <h3>Monthly Average</h3>
          <p>₹{(monthlyAverage || 0).toFixed(2)}</p>
        </div>
        <div className="dashboard-card total-savings-card">
          <h3>Total Savings</h3>
          <p>₹{(parseFloat(totalSavings) || 0).toFixed(2)}</p>
        </div>
      </div>
      <button className="manage-expenses-btn" onClick={onManageExpensesClick}>
        Manage Expenses
      </button>
      <footer className="dashboard-footer">
        <p>© 2025 Budget Buddy. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a> | <a href="#terms">Terms of Service</a> | <a href="#contact">Contact Us</a>
        </div>
      </footer>
    </section>
  );
};

export default DashboardPage;