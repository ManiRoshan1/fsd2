import { useState, useEffect } from "react";
import { loginUser } from "../api";
import "../styles/login.css"; // new CSS file

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true); // trigger animation on mount
  }, []);

  const handleLogin = async () => {
    const res = await loginUser({ email, password });
    if (res.token) {
      localStorage.setItem("token", res.token);
      alert("Login successful");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className={`card login-card ${animate ? "fade-in" : ""}`}>
      <h2>🔐 Login</h2>
      <input
        className="input-field"
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />
      <input
        className="input-field"
        placeholder="Password"
        type="password"
        onChange={e => setPassword(e.target.value)}
      />
      <button className="login-btn" onClick={handleLogin}>Login</button>
    </div>
  );
}