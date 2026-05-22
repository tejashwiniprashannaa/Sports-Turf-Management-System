import api from "../api/api";

export const getTurfs = () => api.get("/turfs");

export const addTurf = (turf) => api.post("/turfs", turf);

export const deleteTurf = (id) => api.delete(`/turfs/${id}`);