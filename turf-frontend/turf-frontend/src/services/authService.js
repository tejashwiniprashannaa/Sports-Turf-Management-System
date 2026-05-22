import api from "../api/api";

export const loginUser = (loginData) =>
  api.post("/auth/login", loginData);