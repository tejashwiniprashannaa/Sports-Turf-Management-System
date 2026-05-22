import { NavLink } from "react-router-dom";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  return (
    <div
      style={{
        width: "220px",
        background: "#1f2937",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h2>Menu</h2>

      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>

      {role === "ADMIN" && (
        <NavLink to="/turfs" style={linkStyle}>
          Manage Turfs
        </NavLink>
      )}

      <NavLink to="/bookings" style={linkStyle}>
        Bookings
      </NavLink>

      <NavLink to="/analytics" style={linkStyle}>
      Analytics
      </NavLink>
    </div>
  );
}

const linkStyle = {
  display: "block",
  color: "white",
  textDecoration: "none",
  marginTop: "15px",
  padding: "12px",
  background: "#374151",
  borderRadius: "10px",
  fontWeight: "500",
  transition: "0.3s",
};

export default Sidebar;