import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../App";

const Appointments = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/appointments");
      setAppointments(response.data);
    } catch (error) {
      setError("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;

    try {
      await axios.put(
        `http://localhost:5000/api/appointments/${appointmentId}/cancel`
      );
      fetchAppointments();
    } catch (error) {
      setError("Failed to cancel appointment");
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString();

  if (loading) {
    return (
      <div className="center">
        <p className="loading">Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="appointments-container">
      <h2 className="title">My Appointments</h2>

      {error && <div className="error-box">{error}</div>}

      {appointments.length === 0 ? (
        <p className="empty">No appointments found.</p>
      ) : (
        <div className="appointments-grid">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment._id}>
              <div className="card-header">
                <h3>
                  {user.role === "patient"
                    ? `Dr. ${appointment.doctorId.name}`
                    : `Patient: ${appointment.patientId.name}`}
                </h3>

                <span
                  className={`status ${appointment.status}`}
                >
                  {appointment.status}
                </span>
              </div>

              <div className="card-body">
                <p><strong>Date:</strong> {formatDate(appointment.date)}</p>
                <p><strong>Time:</strong> {appointment.time}</p>
                {appointment.notes && (
                  <p><strong>Notes:</strong> {appointment.notes}</p>
                )}
              </div>

              {appointment.status === "scheduled" && (
                <button
                  className="cancel-btn"
                  onClick={() => handleCancelAppointment(appointment._id)}
                >
                  Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Styles */}
      <style>{`
        .appointments-container {
          padding: 20px;
          max-width: 1200px;
          margin: auto;
        }

        .title {
          text-align: center;
          margin-bottom: 20px;
        }

        .appointments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 16px;
        }

        .appointment-card {
          background: #ffffff;
          border-radius: 10px;
          padding: 16px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .card-body p {
          margin: 4px 0;
          color: #444;
        }

        .status {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 12px;
          text-transform: capitalize;
        }

        .status.scheduled {
          background: #e7f7ee;
          color: #1e7e34;
        }

        .status.completed {
          background: #e3f2fd;
          color: #0d47a1;
        }

        .status.cancelled {
          background: #fdecea;
          color: #b71c1c;
        }

        .cancel-btn {
          margin-top: 12px;
          padding: 10px;
          border: none;
          border-radius: 6px;
          background: #dc3545;
          color: #fff;
          cursor: pointer;
          transition: background 0.3s;
        }

        .cancel-btn:hover {
          background: #b52a37;
        }

        .error-box {
          background: #fdecea;
          color: #b71c1c;
          padding: 10px;
          border-radius: 6px;
          margin-bottom: 16px;
          text-align: center;
        }

        .loading, .empty {
          text-align: center;
          color: #555;
        }

        .center {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 60vh;
        }

        @media (max-width: 480px) {
          .card-header h3 {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default Appointments;
