import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import "../styles/auth.css";

export default function AuthPage() {
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Show form after bird lands (~4s)
    const timer = setTimeout(() => setShowForm(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await API.post("/auth/register", { name, email, password });
      alert("Registered! Now login.");
    } catch (err) {
      alert(err.response?.data || "Error registering");
    }
  };

  const login = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/gallery");
    } catch (err) {
      alert(err.response?.data || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="title-container">
        <h2 className="share-title">ShareSphere</h2>
        {/* Bird SVG */}
        <svg
          className="bird"
          viewBox="0 0 512 512"
        >
          <path
            d="M512 97.248c-19.04 8.192-39.36 13.888-60.672 16.384 21.888-13.056 38.272-33.664 46.08-58.176-20.48 12.16-43.008 20.48-66.56 25.088-19.2-20.48-46.08-33.664-76.16-33.664-57.344 0-103.936 46.592-103.936 104.064 0 8.192.896 16.384 2.56 24.064-86.016-4.352-162.304-45.824-213.632-108.032-8.192 14.336-12.288 30.72-12.288 48.064 0 33.536 17.92 63.232 45.376 80.576-16.384-.512-31.232-5.12-44.48-12.288v1.28c0 46.592 33.536 85.376 77.632 94.016-8.192 2.048-16.384 3.072-25.088 3.072-6.144 0-12.288-.512-18.432-1.024 12.288 38.912 48.128 67.072 90.176 67.904-33.536 26.624-75.264 42.496-120.832 42.496-7.68 0-15.36-.512-22.528-1.28 42.624 27.648 93.312 43.008 147.2 43.008 176.896 0 273.408-146.56 273.408-273.408 0-4.352-.128-8.704-.256-13.056 18.432-13.056 34.304-29.44 46.848-48.128z"
            fill="#fff"
          />
        </svg>
      </div>

      {showForm && (
        <div className="card auth-card form-animate">
          <input
            className="input-field"
            placeholder="Name"
            onChange={e => setName(e.target.value)}
          />
          <input
            className="input-field"
            placeholder="Email"
            onChange={e => setEmail(e.target.value)}
          />
          <input
            className="input-field"
            type="password"
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
          />
          <button className="btn register-btn" onClick={register}>Register</button>
          <button className="btn login-btn" onClick={login}>Login</button>
        </div>
      )}
    </div>
  );
}