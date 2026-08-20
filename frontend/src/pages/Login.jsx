import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import mockUsers from "../data/mockUsers";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users =
      JSON.parse(localStorage.getItem("users")) || mockUsers;

    const user = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    navigate("/");
  };

return (
  <div className="auth-page">
    <div className="auth-card">

      <div className="auth-header">
        <span className="auth-logo">reddit</span>
        <h1>Login</h1>
      </div>

      <form onSubmit={handleLogin} noValidate>

        <label className="auth-field">
          <Mail className="auth-icon" size={20} />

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
          <Lock className="auth-icon" size={20} />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        {error && (
          <p className="auth-error">
            {error}
          </p>
        )}

        <div className="auth-row">

          <label className="auth-checkbox">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) =>
                setRemember(e.target.checked)
              }
            />
            <span>Remember me</span>
          </label>

          <Link
            to="/forgot-password"
            className="auth-link-muted"
          >
            Forgot password?
          </Link>

        </div>

        <button
          type="submit"
          className="auth-submit"
        >
          Login Now
        </button>

      </form>

      <div className="google-login">
        <button
          type="button"
          className="google-button"
          onClick={() => {
            window.location.href =
              "http://localhost:5000/api/auth/google";
          }}
        >
          <span className="google-icon">G</span>
          Continue with Google
        </button>
      </div>

      <p className="auth-footer">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="auth-link"
        >
          Sign up here
        </Link>
      </p>

    </div>
  </div>
);
}

export default Login;