import { useEffect, useState } from "react";
import { getTurfs } from "../services/turfService";
import { createBooking, getBookings, deleteBooking } from "../services/bookingService";

function BookingPage() {
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  const [formData, setFormData] = useState({
    turfId: "",
    userId: "",
    bookingDate: "",
    startTime: "",
    endTime: "",
    status: "BOOKED",
  });

  useEffect(() => {
    fetchTurfs();
    fetchBookings();
  }, []);

  const fetchTurfs = async () => {
    const response = await getTurfs();
    setTurfs(response.data);
  };

  const fetchBookings = async () => {
    const response = await getBookings();
    setBookings(response.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateBooking = () => {
    if (!formData.turfId) return "Please select a turf";
    if (!formData.userId) return "Please enter user ID";
    if (!formData.bookingDate) return "Please select booking date";

    const today = new Date().toISOString().split("T")[0];
    if (formData.bookingDate < today) return "Past dates are not allowed";

    if (!formData.startTime) return "Please select start time";
    if (!formData.endTime) return "Please select end time";
    if (formData.endTime <= formData.startTime) {
      return "End time must be after start time";
    }

    return "";
  };

  const handleDelete = async (id) => {
    try {
      await deleteBooking(id);
      alert("Booking deleted");
      fetchBookings();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errorMessage = validateBooking();

    if (errorMessage) {
      alert(errorMessage);
      return;
    }

    try {
      await createBooking(formData);
      alert("Booking Successful");

      setFormData({
        turfId: "",
        userId: "",
        bookingDate: "",
        startTime: "",
        endTime: "",
        status: "BOOKED",
      });

      fetchBookings();
    } catch (error) {
      alert("Slot already booked or invalid booking");
    }
  };

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <div>
          <h1 style={{ marginBottom: "5px" }}>Booking Management</h1>
          <p style={{ color: "#6b7280" }}>
            Create and manage turf slot bookings
          </p>
        </div>
      </div>

      <div style={contentStyle}>
        <form onSubmit={handleSubmit} style={formCardStyle}>
          <h2 style={{ marginBottom: "20px" }}>Book a Slot</h2>

          <label style={labelStyle}>Turf</label>
          <select
            name="turfId"
            value={formData.turfId}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select Turf</option>
            {turfs.map((turf) => (
              <option key={turf.id} value={turf.id}>
                {turf.name} - {turf.location}
              </option>
            ))}
          </select>

          <label style={labelStyle}>User ID</label>
          <input
            type="number"
            name="userId"
            placeholder="Enter user ID"
            value={formData.userId}
            onChange={handleChange}
            style={inputStyle}
          />

          <label style={labelStyle}>Booking Date</label>
          <input
            type="date"
            name="bookingDate"
            min={new Date().toISOString().split("T")[0]}
            value={formData.bookingDate}
            onChange={handleChange}
            style={inputStyle}
          />

          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Start Time</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>

            <div style={{ flex: 1 }}>
              <label style={labelStyle}>End Time</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          </div>

          <button type="submit" style={buttonStyle}>
            Confirm Booking
          </button>
        </form>

        <div style={listSectionStyle}>
          <h2 style={{ marginBottom: "20px" }}>Recent Bookings</h2>

          <div style={{ display: "grid", gap: "15px" }}>
            {bookings.map((booking) => (
              <div key={booking.id} style={bookingCardStyle}>
                <div>
                  <h3 style={{ marginBottom: "8px" }}>
                    Booking #{booking.id}
                  </h3>

                  <p style={infoStyle}>Turf ID: {booking.turfId}</p>
                  <p style={infoStyle}>User ID: {booking.userId}</p>
                  <p style={infoStyle}>Date: {booking.bookingDate}</p>
                  <p style={infoStyle}>
                    Time: {booking.startTime} - {booking.endTime}
                  </p>
                </div>

                <div style={{ textAlign: "right" }}>
                  <span style={statusStyle}>{booking.status}</span>

                  <br />

                  {role === "ADMIN" && (
                    <button
                      onClick={() => handleDelete(booking.id)}
                      style={deleteButtonStyle}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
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
  gridTemplateColumns: "380px 1fr",
  gap: "25px",
  alignItems: "start",
};

const formCardStyle = {
  background: "white",
  padding: "24px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  border: "1px solid #e5e7eb",
};

const listSectionStyle = {
  background: "white",
  padding: "24px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  border: "1px solid #e5e7eb",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontWeight: "600",
  color: "#374151",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  marginTop: "10px",
};

const bookingCardStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "18px",
  borderRadius: "12px",
  background: "#f9fafb",
  border: "1px solid #e5e7eb",
};

const infoStyle = {
  margin: "4px 0",
  color: "#4b5563",
};

const statusStyle = {
  background: "#dcfce7",
  color: "#166534",
  padding: "6px 12px",
  borderRadius: "20px",
  fontWeight: "bold",
  fontSize: "13px",
};

const deleteButtonStyle = {
  marginTop: "12px",
  padding: "8px 14px",
  background: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default BookingPage;