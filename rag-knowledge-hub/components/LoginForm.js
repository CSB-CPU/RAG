"use client";

import { useState } from "react";
import { loginCopy } from "../content/copy";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const fillDemoAccount = () => {
    setEmail("lin.xiao@university.edu");
    setPassword("knowledge-demo");
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      setError(loginCopy.missingCredentials);
      return;
    }
    window.location.href = "/workspace";
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="email">{loginCopy.emailLabel}</label>
        <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={loginCopy.emailPlaceholder} autoComplete="email" />
      </div>
      <div className="form-field">
        <div className="password-row"><label htmlFor="password">{loginCopy.passwordLabel}</label><a href="#password-help">{loginCopy.forgotPassword}</a></div>
        <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder={loginCopy.passwordPlaceholder} autoComplete="current-password" />
      </div>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button className="primary-button" type="submit">{loginCopy.submit} <span aria-hidden="true">→</span></button>
      <button className="demo-button" type="button" onClick={fillDemoAccount}>{loginCopy.demoAction}</button>
      <p className="demo-hint">{loginCopy.demoHint}</p>
    </form>
  );
}
