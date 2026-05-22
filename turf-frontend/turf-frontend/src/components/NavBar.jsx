import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      style={{
        background: "#111827",
        color: "white",
        padding: "15px",
        fontSize: "22px",
        fontWeight: "bold",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div>Turf ERP SaaS</div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Navbar;