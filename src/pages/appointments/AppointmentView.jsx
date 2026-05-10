// src/pages/appointments/AppointmentView.jsx
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAppointment,
  getPerson,
  getAllDentists,
  deleteAppointment,
  deletePerson,
  getRole,
} from "../../api/index";

export default function AppointmentView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appt, setAppt] = useState(null);
  const [person, setPerson] = useState(null);
  const [dentist, setDentist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const { data: a } = await getAppointment(id);
      const { data: p } = await getPerson(a.person_id);
      const { data: dentists } = await getAllDentists();
      const d = dentists.find((d) => d.id == a.dentist_id);

      setAppt(a);
      setPerson(p);
      setDentist(d);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  async function handleDelete() {
    if (!confirm("Delete this appointment?")) return;
    await deleteAppointment(id);
    await deletePerson(appt.person_id);
    navigate("/appointments");
  }

  const getStatusStyles = (status) => {
    switch (status) {
      case "pending":
        return "bg-amber-100 text-amber-700 border border-amber-200";
      case "done":
        return "bg-emerald-100 text-emerald-700 border border-emerald-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border border-red-200";
      default:
        return "bg-gray-100 text-gray-600 border border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return "⏳";
      case "done":
        return "✅";
      case "cancelled":
        return "❌";
      default:
        return "📊";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-12 w-12 border-3 border-teal-500 border-t-transparent"></div>
          <p className="text-slate-500 text-sm font-medium">
            Loading appointment details...
          </p>
        </div>
      </div>
    );
  }

  if (!appt) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
          <span className="text-4xl">⚠️</span>
        </div>
        <h2 className="text-xl font-semibold text-slate-800">
          Appointment Not Found
        </h2>
        <p className="text-slate-500 text-sm">
          The appointment you're looking for doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate("/appointments")}
          className="mt-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-6 py-2 rounded-xl transition"
        >
          Back to Appointments
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header Section */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/appointments")}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-teal-600 text-sm font-medium transition-colors mb-4 group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Appointments
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                Appointment Details
              </h1>
              <p className="text-slate-500 text-sm mt-0.5">
                Appointment #{id} • {person?.name || "Patient"}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/appointments/${id}/edit`)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-teal-500/25"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Edit
            </button>
            {getRole() === "admin" && (
              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-2 bg-white border border-red-200 hover:bg-red-50 text-red-600 text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Status Banner */}
      <div
        className={`mb-6 rounded-xl p-4 border ${getStatusStyles(appt.status)} bg-opacity-50`}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getStatusIcon(appt.status)}</span>
          <div>
            <p className="text-sm font-semibold">
              Current Status:{" "}
              {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
            </p>
            <p className="text-xs opacity-75 mt-0.5">
              {appt.status === "pending" &&
                "This appointment is awaiting confirmation"}
              {appt.status === "done" && "This appointment has been completed"}
              {appt.status === "cancelled" &&
                "This appointment has been cancelled"}
            </p>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
          <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-teal-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-slate-700">
                Personal Information
              </h3>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 text-lg">👤</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Full Name
                  </p>
                  <p className="text-base font-semibold text-slate-800 mt-1">
                    {person?.name || "N/A"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Birthdate</p>
                    <p className="text-sm text-slate-700 mt-0.5">
                      {person?.birthdate || "N/A"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-slate-500 text-sm">📱</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Contact</p>
                    <p className="text-sm text-slate-700 mt-0.5">
                      {person?.contact || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-slate-500 text-sm">🏠</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Address</p>
                  <p className="text-sm text-slate-700 mt-0.5">
                    {person?.address || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Appointment Details Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
          <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-slate-700">
                Appointment Details
              </h3>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 text-lg">🦷</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    Dentist
                  </p>
                  <p className="text-base font-semibold text-slate-800 mt-1">
                    {dentist?.name || "N/A"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Schedule</p>
                    <p className="text-sm text-slate-700 mt-0.5">
                      {appt.schedule || "N/A"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-slate-500 text-sm">🦷</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Procedure</p>
                    <p className="text-sm text-slate-700 mt-0.5 font-medium">
                      {appt.procedure || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info Section */}
      <div className="mt-6 bg-gradient-to-r from-slate-50 to-white rounded-xl p-4 border border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-slate-600">
              Created: {new Date().toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-slate-600">Appointment ID: {id}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">📋</span>
            <span className="text-slate-600">Patient ID: {appt.person_id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
