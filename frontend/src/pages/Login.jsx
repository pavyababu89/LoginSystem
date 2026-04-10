import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("login/", {
        username,
        password,
      });

      localStorage.setItem("token", response.data.access);
      localStorage.setItem("username", username);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
  <div
    className="d-flex justify-content-center align-items-center vh-100"
    style={{
      background: "linear-gradient(135deg, #74ebd5, #9face6)",
    }}
  >
    <div
      className="card border-0 shadow-lg p-4"
      style={{
        width: "400px",
        borderRadius: "20px",
        backdropFilter: "blur(10px)",
        background: "rgba(255,255,255,0.9)",
      }}
    >
      <div className="text-center mb-4">
        <h2 className="fw-bold">Welcome Back</h2>
        <p className="text-muted">Login to continue</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleLogin} autoComplete="off">
        <div className="mb-3">
          <label className="form-label fw-semibold">Username</label>
          <input
            type="text"
            className="form-control rounded-pill px-3"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="off"
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Password</label>
          <input
            type="password"
            className="form-control rounded-pill px-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100 rounded-pill py-2 fw-semibold"
        >
          Login
        </button>
      </form>
    </div>
  </div>
);
}

export default Login;