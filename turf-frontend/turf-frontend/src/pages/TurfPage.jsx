import { useEffect, useState } from "react";

import {
  getTurfs,
  addTurf,
  deleteTurf,
} from "../services/turfService";

function TurfPage() {

  const [turfs, setTurfs] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    price: "",
  });

  useEffect(() => {
    loadTurfs();
  }, []);

  const loadTurfs = async () => {
    try {

      const response = await getTurfs();

      setTurfs(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddTurf = async (e) => {

    e.preventDefault();

    if (
      !formData.name ||
      !formData.location ||
      !formData.price
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      await addTurf(formData);

      alert("Turf Added Successfully");

      setFormData({
        name: "",
        location: "",
        price: "",
      });

      loadTurfs();

    } catch (error) {

      alert("Error adding turf");
    }
  };

  const handleDelete = async (id) => {

    try {

      await deleteTurf(id);

      alert("Turf Deleted");

      loadTurfs();

    } catch (error) {

      alert("Delete Failed");
    }
  };

  return (

    <div style={pageStyle}>

      <div style={headerStyle}>
        <div>
          <h1>Manage Turfs</h1>

          <p style={{ color: "#6b7280" }}>
            Add and manage sports turfs
          </p>
        </div>
      </div>

      <div style={contentStyle}>

        <form
          onSubmit={handleAddTurf}
          style={formCardStyle}
        >

          <h2>Add Turf</h2>

          <input
            type="text"
            name="name"
            placeholder="Turf Name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="price"
            placeholder="Price per hour"
            value={formData.price}
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            type="submit"
            style={addButtonStyle}
          >
            Add Turf
          </button>

        </form>

        <div style={gridStyle}>

          {turfs.map((turf) => (

            <div
              key={turf.id}
              style={cardStyle}
            >

              <h2>{turf.name}</h2>

              <p>📍 {turf.location}</p>

              <p
                style={{
                  color: "#16a34a",
                  fontWeight: "bold",
                }}
              >
                ₹{turf.price} / hour
              </p>

              <button
                onClick={() =>
                  handleDelete(turf.id)
                }
                style={deleteButtonStyle}
              >
                Delete Turf
              </button>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

const pageStyle = {
  padding: "30px",
  background: "#f3f4f6",
  minHeight: "100vh",
};

const headerStyle = {
  marginBottom: "25px",
};

const contentStyle = {
  display: "grid",
  gridTemplateColumns: "350px 1fr",
  gap: "25px",
};

const formCardStyle = {
  background: "white",
  padding: "24px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  height: "fit-content",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  boxSizing: "border-box",
};

const addButtonStyle = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
};

const deleteButtonStyle = {
  marginTop: "15px",
  width: "100%",
  padding: "10px",
  background: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default TurfPage;