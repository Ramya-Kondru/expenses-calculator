import React from 'react';
import './WelcomeDashboard.css';

const WelcomeDashboard = () => {
  return (
    <section className="welcome-dashboard">
      <div className="background-image"></div>
      <div className="welcome-section">
        <h1 className="welcome-title">WELCOME TO BUDGET BUDDY</h1>
        <p className="welcome-message">
          Take control of your finances with our easy-to-use tool. Track your income, expenses, and savings all in one place!
        </p>
      </div>
    </section>
  );
};

export default WelcomeDashboard;