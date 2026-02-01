
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SignUp from './components/SignUp';
import WelcomeDashboard from './components/WelcomeDashboard';
import DashboardPage from './components/DashboardPage';
import ManageExpensesPage from './components/ManageExpensesPage';
import SignInDialog from './components/SignInDialog';
import ProfileDialog from './components/ProfileDialog';
import './App.css';
function App() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSignInDialog, setShowSignInDialog] = useState(false);
  const [showManageExpenses, setShowManageExpenses] = useState(false);
  const [user, setUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalSavings, setTotalSavings] = useState(0);
  const [expenses, setExpenses] = useState([]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setRegisteredUsers((prev) => [...prev, userData]);
    setShowSignUp(false);
  };

  const handleCloseLogin = () => {
    setShowSignUp(false);
  };

  const handleProfileClick = () => {
    setShowProfile(true);
    setShowSignUp(false);
    setShowSignInDialog(false);
    setShowManageExpenses(false);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
  };

  const handleSignInClick = () => {
    setShowSignInDialog(true);
    setShowSignUp(false);
    setShowProfile(false);
    setShowManageExpenses(false);
  };

  const handleCloseSignInDialog = () => {
    setShowSignInDialog(false);
  };

  const handleSignInSuccess = (userData) => {
    setUser(userData);
    setShowSignInDialog(false);
  };

  const handleManageExpensesClick = () => {
    setShowManageExpenses(true);
    setShowSignUp(false);
    setShowProfile(false);
    setShowSignInDialog(false);
  };

  const handleCloseManageExpenses = () => {
    setShowManageExpenses(false);
  };

  const handleAddExpense = (expenseData) => {
    setExpenses((prev) => [...prev, expenseData]);
  };

  const handleIncomeChange = (income) => {
    setTotalIncome(parseFloat(income) || 0);
  };

  const handleSavingsChange = (savings) => {
    setTotalSavings(parseFloat(savings) || 0);
  };

  const handleSubmitExpenses = () => {
    setShowManageExpenses(false);
  };

  return (
    <div className="app">
      {showSignUp ? (
        <SignUp onLoginSuccess={handleLoginSuccess} onClose={handleCloseLogin} />
      ) : showManageExpenses ? (
        <ManageExpensesPage
          totalIncome={totalIncome}
          totalSavings={totalSavings}
          onAddExpense={handleAddExpense}
          onClose={handleCloseManageExpenses}
          onSubmit={handleSubmitExpenses}
        />
      ) : (
        <>
          <Navbar
            onSignUpClick={() => setShowSignUp(true)}
            onProfileClick={handleProfileClick}
            onSignInClick={handleSignInClick}
          />
          <div className={`${showSignInDialog || showProfile ? 'blurred' : ''}`}>
            <WelcomeDashboard />
            <DashboardPage
              totalIncome={totalIncome}
              totalSavings={totalSavings}
              totalExpenses={expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)}
              expenses={expenses}
              onManageExpensesClick={handleManageExpensesClick}
              onIncomeChange={handleIncomeChange}
              onSavingsChange={handleSavingsChange}
            />
          </div>
          {showSignInDialog && (
            <SignInDialog
              registeredUsers={registeredUsers}
              onSignInSuccess={handleSignInSuccess}
              onClose={handleCloseSignInDialog}
            />
          )}
          {showProfile && (
            <ProfileDialog user={user} onClose={handleCloseProfile} />
          )}
        </>
      )}
    </div>
  );
}


export default App;




