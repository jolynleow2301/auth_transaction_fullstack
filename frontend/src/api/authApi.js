import api from "./client";

export const registerUser = (email, password) =>
  api.post("/register", { email: email, password: password });

export const loginUser = (email, password) =>
  api.post("/login", { email: email, password: password });

export const logoutUser = () => api.post("/logout");

export const getCurrentUser = () => api.get("/me");
