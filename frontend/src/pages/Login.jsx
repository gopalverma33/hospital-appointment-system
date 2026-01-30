import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../App";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );
      login(response.data.token, response.data.user);
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="footer-text">
          Don’t have an account?{" "}
          <Link to="/register">Create one</Link>
        </p>
      </div>

      {/* Styles */}
      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0d6efd, #6f42c1);
          padding: 16px;
        }

        .login-card {
          background: #ffffff;
          padding: 30px;
          width: 100%;
          max-width: 400px;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        .login-card h2 {
          text-align: center;
          margin-bottom: 5px;
        }

        .subtitle {
          text-align: center;
          color: #666;
          margin-bottom: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 14px;
        }

        label {
          font-size: 14px;
          margin-bottom: 4px;
          color: #444;
        }

        input {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        input:focus {
          outline: none;
          border-color: #0d6efd;
        }

        .login-btn {
          width: 100%;
          padding: 10px;
          margin-top: 10px;
          border: none;
          border-radius: 6px;
          background: #0d6efd;
          color: #fff;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.3s;
        }

        .login-btn:hover {
          background: #0b5ed7;
        }

        .footer-text {
          text-align: center;
          margin-top: 15px;
          font-size: 14px;
        }

        .footer-text a {
          color: #0d6efd;
          text-decoration: none;
          font-weight: 500;
        }

        .error-box {
          background: #fdecea;
          color: #b71c1c;
          padding: 10px;
          border-radius: 6px;
          margin-bottom: 14px;
          text-align: center;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
