import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "patient",
    name: "",
    email: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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
      await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );
      setSuccess("Registration successful! Redirecting to login...");
      setError("");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
      setSuccess("");
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Create Account</h2>
        <p className="subtitle">Join the Hospital Appointment System</p>

        {error && <div className="error-box">{error}</div>}
        {success && <div className="success-box">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Optional"
              />
            </div>
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <p className="footer-text">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>

      {/* Styles */}
      <style>{`
        .register-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #198754, #0d6efd);
          padding: 16px;
        }

        .register-card {
          background: #ffffff;
          padding: 30px;
          width: 100%;
          max-width: 520px;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        h2 {
          text-align: center;
          margin-bottom: 4px;
        }

        .subtitle {
          text-align: center;
          color: #666;
          margin-bottom: 20px;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 12px;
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

        input,
        select {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        input:focus,
        select:focus {
          outline: none;
          border-color: #0d6efd;
        }

        .register-btn {
          width: 100%;
          padding: 12px;
          margin-top: 10px;
          border: none;
          border-radius: 6px;
          background: #198754;
          color: #fff;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.3s;
        }

        .register-btn:hover {
          background: #157347;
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

        .success-box {
          background: #e6f4ea;
          color: #1e7e34;
          padding: 10px;
          border-radius: 6px;
          margin-bottom: 14px;
          text-align: center;
        }

        @media (max-width: 480px) {
          .register-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;
