import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../App";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const [patientsRes, doctorsRes] = await Promise.all([
        axios.get("http://localhost:5000/api/users/patients"),
        axios.get("http://localhost:5000/api/users/doctors"),
      ]);
      setPatients(patientsRes.data);
      setDoctors(doctorsRes.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="center">
        <p className="loading">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h2 className="title">Dashboard</h2>

      <div className="stats">
        <div className="stat-card">
          <h4>Total Patients</h4>
          <span>{patients.length}</span>
        </div>
        <div className="stat-card">
          <h4>Total Doctors</h4>
          <span>{doctors.length}</span>
        </div>
      </div>

      <div className="lists">
        {/* Patients */}
        <div className="list-card">
          <h3>Patients</h3>
          {patients.length === 0 ? (
            <p className="empty">No patients found</p>
          ) : (
            <ul>
              {patients.map((patient) => (
                <li key={patient._id}>
                  <strong>{patient.name}</strong>
                  <span>{patient.email}</span>
                  {patient.phone && <span>{patient.phone}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Doctors */}
        <div className="list-card">
          <h3>Doctors</h3>
          {doctors.length === 0 ? (
            <p className="empty">No doctors found</p>
          ) : (
            <ul>
              {doctors.map((doctor) => (
                <li key={doctor._id}>
                  <strong>{doctor.name}</strong>
                  <span>{doctor.email}</span>
                  {doctor.phone && <span>{doctor.phone}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .dashboard-container {
          padding: 20px;
          max-width: 1200px;
          margin: auto;
        }

        .title {
          text-align: center;
          margin-bottom: 20px;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 30px;
        }

        .stat-card {
          background: #ffffff;
          border-radius: 10px;
          padding: 20px;
          text-align: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        }

        .stat-card span {
          font-size: 28px;
          font-weight: bold;
          color: #0d6efd;
        }

        .lists {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
        }

        .list-card {
          background: #ffffff;
          border-radius: 10px;
          padding: 16px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        }

        .list-card h3 {
          margin-bottom: 10px;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        li {
          display: flex;
          flex-direction: column;
          padding: 10px 0;
          border-bottom: 1px solid #eee;
        }

        li:last-child {
          border-bottom: none;
        }

        li span {
          font-size: 14px;
          color: #555;
        }

        .empty {
          color: #777;
          font-style: italic;
        }

        .loading {
          color: #555;
        }

        .center {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 60vh;
        }

        @media (max-width: 480px) {
          .stat-card span {
            font-size: 22px;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
