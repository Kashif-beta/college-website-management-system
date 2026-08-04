import axios from "axios";

// TODO: point this at your real backend base URL — reuse your existing
// axios instance/config if you already have one (e.g. the pattern used in
// admissionApi.js / courseApi.js) instead of this standalone client.
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const client = axios.create({ baseURL: API_BASE });

/**
 * Logs a student in with either an email or a phone number, plus password.
 * payload: { identifier: string, password: string, type: "email" | "phone" }
 * TODO: wire to your real endpoint, e.g. POST /students/login
 */
export const studentLogin = async (payload) => {
  const { data } = await client.post("/students/login", payload);
  return data;
};

/**
 * Requests a password reset link/OTP for a student.
 * payload: { identifier: string, type: "email" | "phone" }
 * TODO: wire to your real endpoint, e.g. POST /students/forgot-password
 */
export const requestStudentPasswordReset = async (payload) => {
  const { data } = await client.post("/students/forgot-password", payload);
  return data;
};