import api from "../api/api";

export const getBookings = () => api.get("/bookings");

export const createBooking = (booking) =>
  api.post("/bookings", booking);

export const deleteBooking = (id) =>
  api.delete(`/bookings/${id}`);