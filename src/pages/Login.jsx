import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card" style={{maxWidth:420, margin:"0 auto"}}>
      <h2>Sign in</h2>
      <p className="muted">Use any email/password for this demo</p>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
        <label>Password</label>
        <input type="password" className="input" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="password" />
        {error && <div style={{color:"crimson", marginBottom:8}}>{error}</div>}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
          <button className="btn" disabled={loading} type="submit">{loading ? "Signing in..." : "Sign in"}</button>
          <small className="muted">Demo only — no backend</small>
        </div>
      </form>
    </div>
  );
}