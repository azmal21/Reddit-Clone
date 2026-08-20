import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import mockUsers from "../data/mockUsers";
import "../styles/auth.css";


function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agreed) {
      setError("Please accept the terms and conditions");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || mockUsers;

    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      setError("Email already registered");
      return;
    }

    const newUser = {
      id: users.length + 1,
      username,
      email,
      password,
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--register">
        <div className="auth-header">
          <span className="auth-logo">reddit</span>
          <h1>Registration</h1>
        </div>

        <form onSubmit={handleRegister} noValidate>
          <label className="auth-field">
            <svg className="auth-icon" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M5 19.5c1.2-3.4 4-5 7-5s5.8 1.6 7 5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <label className="auth-field">
            <svg className="auth-icon" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 6.5h18v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="m4 7 8 6 8-6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label className="auth-field">
            <svg className="auth-icon" viewBox="0 0 24 24" fill="none">
              <rect
                x="5"
                y="10.5"
                width="14"
                height="9.5"
                rx="1.8"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M8 10.5V8a4 4 0 0 1 8 0v2.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </label>

          <label className="auth-field">
            <svg className="auth-icon" viewBox="0 0 24 24" fill="none">
              <rect
                x="5"
                y="10.5"
                width="14"
                height="9.5"
                rx="1.8"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M8 10.5V8a4 4 0 0 1 8 0v2.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <div className="auth-row">
            <label className="auth-checkbox">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>I accept the terms &amp; conditions</span>
            </label>
          </div>

          <button type="submit" className="auth-submit">
            Register Now
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login" className="auth-link">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;