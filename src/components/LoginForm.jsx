import React, { useState } from "react";
import "../styles/LoginForm.css";

export default function LoginForm({ onLogin }) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);

  const isPhoneValid = phone.length === 10;

  const handleLogin = () => {
    if (isPhoneValid) {
      onLogin("User with phone " + phone);
    }
  };

  const handleRegister = () => {
    if (isPhoneValid && name && email) {
      setAccountCreated(true);
      setTimeout(() => {
        setAccountCreated(false);
        setIsRegistering(false);
        onLogin(name);
      }, 1500);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isRegistering ? "📝 Create Account" : "📱 Login with Phone"}</h2>

        {accountCreated && (
          <p className="success-msg">🎉 Account created successfully!</p>
        )}

        <input
          type="tel"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
          required
        />

        {isRegistering && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </>
        )}

        <button
          onClick={isRegistering ? handleRegister : handleLogin}
          disabled={!isPhoneValid || (isRegistering && (!name || !email))}
        >
          {isRegistering ? "Create Account" : "Login"}
        </button>

        {!accountCreated && (
          <p
            className="toggle-form"
            onClick={() => setIsRegistering((prev) => !prev)}
          >
            {isRegistering
              ? "🔐 Already have an account? Login"
              : "➕ Create a new account"}
          </p>
        )}
      </div>
    </div>
  );
}
