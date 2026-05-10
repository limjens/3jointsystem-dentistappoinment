// src/api/index.js
const API = "http://localhost:3000/api";

// ─── Auth helpers ────────────────────────────────
export function getToken() {
  return localStorage.getItem("token");
}
export function getRole() {
  return localStorage.getItem("role");
}
export function getUsername() {
  return localStorage.getItem("username");
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("username");
  window.location.href = "/login";
}

function headers() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  };
}

async function request(method, endpoint, data = null) {
  const options = { method, headers: headers() };
  if (data) options.body = JSON.stringify(data);
  const res = await fetch(`${API}${endpoint}`, options);
  return { ok: res.ok, data: await res.json() };
}

// ─── Users ───────────────────────────────────────
export async function login(username, password) {
  const res = await fetch(`${API}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return { ok: res.ok, data: await res.json() };
}

export async function getAllUsers() {
  return request("GET", "/users");
}
export async function registerUser(d) {
  return request("POST", "/users/register", d);
}
export async function updateUser(id, d) {
  return request("PUT", `/users/${id}`, d);
}
export async function deleteUser(id) {
  return request("DELETE", `/users/${id}`);
}

// ─── Persons ─────────────────────────────────────
export async function getAllPersons() {
  return request("GET", "/persons");
}
export async function getPerson(id) {
  return request("GET", `/persons/${id}`);
}
export async function searchPersons(name) {
  return request("GET", `/persons/search?name=${encodeURIComponent(name)}`);
}
export async function createPerson(d) {
  return request("POST", "/persons", d);
}
export async function updatePerson(id, d) {
  return request("PUT", `/persons/${id}`, d);
}
export async function deletePerson(id) {
  return request("DELETE", `/persons/${id}`);
}

// ─── Dentists ────────────────────────────────────
export async function getAllDentists() {
  return request("GET", "/dentists");
}
export async function getDentist(id) {
  return request("GET", `/dentists/${id}`);
}
export async function createDentist(d) {
  return request("POST", "/dentists", d);
}
export async function updateDentist(id, d) {
  return request("PUT", `/dentists/${id}`, d);
}
export async function deleteDentist(id) {
  return request("DELETE", `/dentists/${id}`);
}

// ─── Appointments ────────────────────────────────
export async function getAllAppointments() {
  return request("GET", "/appointments");
}
export async function getAppointment(id) {
  return request("GET", `/appointments/single/${id}`);
}
export async function createAppointment(d) {
  return request("POST", "/appointments", d);
}
export async function updateAppointment(id, d) {
  return request("PUT", `/appointments/${id}`, d);
}
export async function deleteAppointment(id) {
  return request("DELETE", `/appointments/${id}`);
}
