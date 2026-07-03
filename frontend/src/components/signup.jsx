// frontend/src/components/Signup.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Signup.css';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();
    setError(''); // Clear past validation errors

    // Client-side UI Validation checks
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // UI Validations cleared successfully
    console.log('Frontend Validation Passed! Form data:', { name, email, password });
    alert('Signup form validation successful! Backend connection will link here next.');
  };

  return (
    <div className="signup">
      {/* Brand logo link pointing back home */}
      <Link to="/">
        <img
          className="signup__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="Amazon Logo"
        />
      </Link>

      <div className="signup__container">
        <h1>Create Account</h1>

        {/* Dynamic validation alert element */}
        {error && <div className="signup__errorAlert">{error}</div>}

        <form onSubmit={handleSignup}>
          <h5>Your Name</h5>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First and last name"
          />

          <h5>E-mail</h5>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h5>Password</h5>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />

          <h5>Confirm Password</h5>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit" className="signup__button">
            Create your Amazon Account
          </button>
        </form>

        <p>
          By creating an account, you agree to the AMAZON CLONE Conditions of Use & Sale. 
          Please see our Privacy Notice, our Cookies Notice and our Interest-Based Ads Notice.
        </p>

        <hr className="signup__divider" />

        <div className="signup__loginRedirect">
          <span>Already have an account? </span>
          <Link to="/login" className="signup__loginLink">
            Sign-In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;