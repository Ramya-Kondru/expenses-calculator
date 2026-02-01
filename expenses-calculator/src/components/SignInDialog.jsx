import React, { useState } from 'react';
import { X } from 'lucide-react';
import './SignInDialog.css';

const SignInDialog = ({ registeredUsers, onSignInSuccess, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const userExists = registeredUsers.find((user) => user.username === username);

    if (userExists) {
      // Simplified: assuming password isn't stored; real app would verify it
      onSignInSuccess({ username });
    } else {
      setError('Account does not exist. Please sign up.');
    }
  };

  return (
    <div className="signin-dialog-overlay">
      <div className="signin-dialog">
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        <p className="heading">SIGN IN</p>
        {registeredUsers.length > 0 ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
            {error && <p className="error-message">{error}</p>}
            <button type="submit" className="signin-btn">Sign In</button>
          </form>
        ) : (
          <p>No accounts exist yet. Please sign up first.</p>
        )}
      </div>
    </div>
  );
};

export default SignInDialog;