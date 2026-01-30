import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../App";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">🏥 Hospital appointment System</h2>

        <div className="nav-links">
          {user ? (
            <>
              <span className="welcome">
                Welcome, <b>{user.name}</b> ({user.role})
              </span>

              <Link to="/dashboard">Dashboard</Link>

              {user.role === "patient" && (
                <Link to="/book-appointment">Book Appointment</Link>
              )}

              <Link to="/appointments">My Appointments</Link>

              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .navbar {
          background: #ffffff;
          border-bottom: 1px solid #ddd;
          padding: 10px 16px;
        }

        .nav-container {
          max-width: 1200px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }

        .logo {
          margin: 0;
          color: #0d6efd;
          font-size: 20px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 500;
        }

        .nav-links a:hover {
          color: #0d6efd;
        }

        .welcome {
          font-size: 14px;
          color: #555;
        }

        .logout-btn {
          padding: 6px 12px;
          border: none;
          background: #dc3545;
          color: white;
          border-radius: 4px;
          cursor: pointer;
        }

        .logout-btn:hover {
          background: #bb2d3b;
        }

        .register-btn {
          padding: 6px 12px;
          border-radius: 4px;
          background: #0d6efd;
          color: white !important;
        }

        .register-btn:hover {
          background: #0b5ed7;
        }

        @media (max-width: 768px) {
          .nav-container {
            flex-direction: column;
            align-items: flex-start;
          }

          .nav-links {
            width: 100%;
            margin-top: 10px;
            gap: 10px;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
