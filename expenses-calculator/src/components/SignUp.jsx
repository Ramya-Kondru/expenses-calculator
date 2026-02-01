import React, { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react'; // Added X for crossmark
import './SignUp.css';
import googleIcon from '../assets/googleicon.jpg';
import facebookIcon from '../assets/facebook.jpg';

const Login = ({ onLoginSuccess, onClose }) => { // Added onClose prop
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      onLoginSuccess({ username, email });
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        <p className="heading">BUDGET BUDDY</p>
        <form id="login-form" onSubmit={handleSubmit}>
          <div className="form-group">

            
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
         
         
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
         
          
            <label htmlFor="password">Password</label>
            <input
              type={passwordVisible ? 'text' : 'password'}
              id="password"
              name="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span className="toggle-password" onClick={togglePasswordVisibility}>
              {passwordVisible ? <Eye size={16} /> : <EyeOff size={16} />}
            </span>
          </div>
          <button type="submit" className="login-btn">Sign Up</button>
          <div className="separator">or continue with</div>
          <div className="social-login">
            <button type="button" className="social-btn">
              <img src={googleIcon} alt="Google" /> Google
            </button>
            <button type="button" className="social-btn">
              <img src={facebookIcon} alt="Facebook" /> Facebook
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;