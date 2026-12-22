import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const users = JSON.parse(
      localStorage.getItem("darshanUsers") || "[]"
    );

    if (isSignup) {
      if (password !== confirmPassword) {
        setMessage("Passwords do not match!");
        return;
      }

      const exists = users.find(
        user => user.email.toLowerCase() === email.toLowerCase()
      );

      if (exists) {
        setMessage("Account already exists. Please Log In.");
        return;
      }

      users.push({ email, password });

      localStorage.setItem(
        "darshanUsers",
        JSON.stringify(users)
      );

      setMessage("Account created successfully! Please Log In.");
      setIsSignup(false);
      setPassword("");
      setConfirmPassword("");
    } else {
      const validUser = users.find(
        user =>
          user.email.toLowerCase() === email.toLowerCase() &&
          user.password === password
      );

     if (validUser) {
  sessionStorage.setItem("loggedInEmail", validUser.email);
  navigate("/home");
} else {
  setMessage("Invalid email or password!");
}
    }
  }

  return (
    <div className="login-page">

      <div className="flowers">
        {["🌸", "🌺", "🌼", "🌸", "🌺", "🌼"].map(
          (flower, i) => (
            <span key={i} style={{
              left: `${i * 17}%`,
              animationDelay: `${i * 0.8}s`
            }}>
              {flower}
            </span>
          )
        )}
      </div>

      <div className="login-box">

        <h1>🙏 DarshanEase</h1>

        <h2>
          {isSignup ? "Create New Account" : "Welcome Back!"}
        </h2>

        <p>
          {isSignup
            ? "Sign up to book your darshan"
            : "Login to book your darshan"}
        </p>

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          {isSignup && (
            <>
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
              />
            </>
          )}

          <button type="submit">
            {isSignup ? "Sign Up" : "Log In"}
          </button>

        </form>

        {message && <p>{message}</p>}

        <p>
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage("");
              setPassword("");
              setConfirmPassword("");
            }}
          >
            {isSignup ? "Log In" : "Sign Up"}
          </button>
        </p>

      </div>
    </div>
  );
}

export default Login;