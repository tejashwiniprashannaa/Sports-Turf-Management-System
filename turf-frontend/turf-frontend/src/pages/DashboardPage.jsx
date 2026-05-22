import { useEffect, useState } from "react";
import { getTurfs } from "../services/turfService";
import { getBookings } from "../services/bookingService";

function DashboardPage() {
  const [turfCount, setTurfCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const turfResponse = await getTurfs();
      const bookingResponse = await getBookings();

      setTurfCount(turfResponse.data.length);
      setBookingCount(bookingResponse.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={heroStyle}>
        <div>
          <p style={eyebrowStyle}>Turf ERP Dashboard</p>
          <h1 style={heroTitleStyle}>Manage turfs, bookings and users from one place</h1>
          <p style={heroTextStyle}>
            A full stack sports arena management system built with React,
            Spring Boot and PostgreSQL.
          </p>
        </div>
      </div>

      <div style={cardContainerStyle}>
        <div style={cardStyle}>
          <span style={iconStyle}>🏟️</span>
          <p style={cardLabelStyle}>Total Turfs</p>
          <h2 style={cardNumberStyle}>{turfCount}</h2>
        </div>

        <div style={cardStyle}>
          <span style={iconStyle}>📅</span>
          <p style={cardLabelStyle}>Total Bookings</p>
          <h2 style={cardNumberStyle}>{bookingCount}</h2>
        </div>

        <div style={cardStyle}>
          <span style={iconStyle}>🔐</span>
          <p style={cardLabelStyle}>Access Control</p>
          <h2 style={cardTextStyle}>ADMIN / USER</h2>
        </div>
      </div>

      <div style={sectionStyle}>
        <h2 style={{ marginBottom: "20px" }}>Core Modules</h2>

        <div style={moduleGridStyle}>
          <div style={moduleCardStyle}>
            <h3>🏟️ Turf Management</h3>
            <p>Add, view and delete turf records with admin-only access.</p>
          </div>

          <div style={moduleCardStyle}>
            <h3>📅 Booking Management</h3>
            <p>Create bookings with date, time and slot validation.</p>
          </div>

          <div style={moduleCardStyle}>
            <h3>📊 Analytics</h3>
            <p>Visualize bookings per turf using chart-based insights.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const pageStyle = {
  padding: "30px",
  background: "#f1f5f9",
  minHeight: "100vh",
};

const heroStyle = {
  background: "linear-gradient(135deg, #1e3a8a, #0f172a)",
  color: "white",
  padding: "36px",
  borderRadius: "24px",
  marginBottom: "28px",
  boxShadow: "0 18px 35px rgba(15,23,42,0.25)",
};

const eyebrowStyle = {
  color: "#93c5fd",
  fontWeight: "bold",
  letterSpacing: "1px",
  textTransform: "uppercase",
  fontSize: "13px",
};

const heroTitleStyle = {
  fontSize: "36px",
  maxWidth: "760px",
  margin: "10px 0",
};

const heroTextStyle = {
  color: "#cbd5e1",
  maxWidth: "650px",
  lineHeight: "1.6",
};

const cardContainerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: "22px",
  marginBottom: "30px",
};

const cardStyle = {
  background: "white",
  padding: "26px",
  borderRadius: "20px",
  boxShadow: "0 8px 22px rgba(0,0,0,0.08)",
  border: "1px solid #e5e7eb",
};

const iconStyle = {
  fontSize: "30px",
};

const cardLabelStyle = {
  color: "#64748b",
  fontWeight: "600",
  marginTop: "16px",
};

const cardNumberStyle = {
  fontSize: "38px",
  color: "#0f172a",
  margin: 0,
};

const cardTextStyle = {
  fontSize: "26px",
  color: "#0f172a",
  margin: 0,
};

const sectionStyle = {
  background: "white",
  padding: "26px",
  borderRadius: "20px",
  boxShadow: "0 8px 22px rgba(0,0,0,0.08)",
};

const moduleGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "18px",
};

const moduleCardStyle = {
  background: "#f8fafc",
  padding: "20px",
  borderRadius: "16px",
  border: "1px solid #e5e7eb",
  lineHeight: "1.6",
};

export default DashboardPage;