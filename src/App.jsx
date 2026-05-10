// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import AppointmentList from "./pages/appointments/AppointmentList";
import AppointmentAdd from "./pages/appointments/AppointmentAdd";
import AppointmentView from "./pages/appointments/AppointmentView";
import AppointmentEdit from "./pages/appointments/AppointmentEdit";

import DentistList from "./pages/dentists/DentistList";
import DentistAdd from "./pages/dentists/DentistAdd";
import DentistEdit from "./pages/dentists/DentistEdit";

import UserList from "./pages/users/UserList";
import UserAdd from "./pages/users/UserAdd";
import UserEdit from "./pages/users/UserEdit";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/appointments" element={<AppointmentList />} />
            <Route path="/appointments/add" element={<AppointmentAdd />} />
            <Route path="/appointments/:id" element={<AppointmentView />} />
            <Route
              path="/appointments/:id/edit"
              element={<AppointmentEdit />}
            />

            <Route path="/dentists" element={<DentistList />} />
            <Route path="/dentists/add" element={<DentistAdd />} />
            <Route path="/dentists/:id/edit" element={<DentistEdit />} />

            <Route path="/users" element={<UserList />} />
            <Route path="/users/add" element={<UserAdd />} />
            <Route path="/users/:id/edit" element={<UserEdit />} />
          </Route>
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
