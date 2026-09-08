"use client";

import { useState } from "react";
import { loginCopy } from "../content/copy";
import { authApi, saveAuth } from "../lib/api";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mode, setMode] = useState("login");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fillDemoAccount = () => {
    setEmail("lin.xiao@university.edu");
    setPassword("knowledge-demo");
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password || (mode === "register" && !name)) {
      setError(loginCopy.missingCredentials);
      return;
    }
    setSubmitting(true);
    setError("");
    const request = mode === "login"
      ? authApi.login({ email, password })
      : authApi.register({ email, password, name });
    request.then((auth) => {
      saveAuth(auth);
      window.location.href = "/workspace";
    }).catch((requestError) => setError(requestError.message)).finally(() => setSubmitting(false));
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        {mode === "register" && <><label htmlFor="name">姓名</label><input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="你的姓名" autoComplete="name" /></>}
        <label htmlFor="email">{loginCopy.emailLabel}</label>
        <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={loginCopy.emailPlaceholder} autoComplete="email" />
      </div>
      <div className="form-field">
        <div className="password-row"><label htmlFor="password">{loginCopy.passwordLabel}</label><a href="#password-help">{loginCopy.forgotPassword}</a></div>
        <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder={loginCopy.passwordPlaceholder} autoComplete="current-password" />
      </div>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button className="primary-button" type="submit" disabled={submitting}>{submitting ? "处理中..." : mode === "login" ? loginCopy.submit : "创建账号"} <span aria-hidden="true">→</span></button>
      <button className="demo-button" type="button" onClick={fillDemoAccount}>{loginCopy.demoAction}</button>
      <button className="demo-button" type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "首次使用？创建账号" : "已有账号？返回登录"}</button>
      <p className="demo-hint">{loginCopy.demoHint}</p>
    </form>
  );
}
