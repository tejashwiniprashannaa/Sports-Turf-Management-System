import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(formData);

      const data = response.data;
      const role = data.split(":")[0].trim();
      const token = data.split(":")[1];

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({ role }));

      navigate("/dashboard");
    } catch (error) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div style={pageStyle}>
      <div style={leftPanelStyle}>
        <h1 style={brandStyle}>Turf ERP</h1>
        <p style={taglineStyle}>
          Smart turf booking and sports arena management platform.
        </p>


      </div>

      <div style={cardStyle}>
        <h2 style={titleStyle}>Welcome Back</h2>
        <p style={subtitleStyle}>Login to continue to your dashboard</p>

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="admin@gmail.com"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  display: "grid",
  gridTemplateColumns: "1.1fr 0.9fr",
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  color: "white",
};

const leftPanelStyle = {
  padding: "80px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const brandStyle = {
  fontSize: "54px",
  marginBottom: "15px",
};

const taglineStyle = {
  fontSize: "20px",
  color: "#cbd5e1",
  maxWidth: "520px",
  lineHeight: "1.6",
};

const featureBoxStyle = {
  marginTop: "35px",
  background: "rgba(255,255,255,0.08)",
  padding: "24px",
  borderRadius: "18px",
  width: "360px",
  lineHeight: "1.8",
};

const cardStyle = {
  background: "white",
  color: "#111827",
  margin: "80px",
  padding: "40px",
  borderRadius: "24px",
  boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
  alignSelf: "center",
};

const titleStyle = {
  fontSize: "32px",
  marginBottom: "8px",
};

const subtitleStyle = {
  color: "#6b7280",
  marginBottom: "30px",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontWeight: "600",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "20px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  boxSizing: "border-box",
  fontSize: "15px",
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "16px",
};

export default LoginPage;