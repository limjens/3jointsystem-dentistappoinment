// src/pages/dentists/DentistList.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllDentists, deleteDentist, getRole } from "../../api/index";

export default function DentistList() {
  const navigate = useNavigate();
  const [dentists, setDentists] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDentists();
  }, []);

  async function loadDentists() {
    try {
      const { data } = await getAllDentists();
      setDentists(data || []);
      setFiltered(data || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  function handleSearch(e) {
    const query = e.target.value;
    setSearch(query);
    setFiltered(
      dentists.filter((d) =>
        d.name.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  }

  async function handleDelete(id) {
    if (!confirm("Delete this dentist?")) return;
    await deleteDentist(id);
    loadDentists();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-12 w-12 border-3 border-teal-500 border-t-transparent"></div>
          <p className="text-slate-500 text-sm font-medium">
            Loading dentists...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Dental Team
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Manage your dental professionals and specialists
            </p>
          </div>
          {getRole() === "admin" && (
            <button
              onClick={() => navigate("/dentists/add")}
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Dentist
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 rounded-xl p-4 border border-teal-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-teal-600 text-xs font-medium uppercase tracking-wide">
                Total Dentists
              </p>
              <p className="text-2xl font-bold text-teal-700 mt-1">
                {dentists.length}
              </p>
            </div>
            <div className="w-10 h-10 bg-teal-200 rounded-xl flex items-center justify-center">
              <span className="text-xl">🦷</span>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-xs font-medium uppercase tracking-wide">
                Specializations
              </p>
              <p className="text-2xl font-bold text-blue-700 mt-1">
                {
                  new Set(dentists.map((d) => d.specialization).filter(Boolean))
                    .size
                }
              </p>
            </div>
            <div className="w-10 h-10 bg-blue-200 rounded-xl flex items-center justify-center">
              <span className="text-xl">📚</span>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-xs font-medium uppercase tracking-wide">
                Active Team
              </p>
              <p className="text-2xl font-bold text-purple-700 mt-1">
                {filtered.length}
              </p>
            </div>
            <div className="w-10 h-10 bg-purple-200 rounded-xl flex items-center justify-center">
              <span className="text-xl">👥</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 shadow-sm">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-4 w-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search dentists by name..."
            value={search}
            onChange={handleSearch}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          />
          {search && (
            <button
              onClick={() => {
                setSearch("");
                setFiltered(dentists);
              }}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              <svg
                className="h-4 w-4 text-slate-400 hover:text-slate-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Dentists Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">🦷</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-700">
              No dentists found
            </h3>
            <p className="text-slate-400 text-sm max-w-sm">
              {search
                ? "No dentists match your search criteria."
                : "Get started by adding your first dentist to the team."}
            </p>
            {getRole() === "admin" && !search && (
              <button
                onClick={() => navigate("/dentists/add")}
                className="mt-2 inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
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
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add Your First Dentist
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((d) => (
            <div
              key={d.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <span className="text-2xl">🦷</span>
                  </div>
                  {getRole() === "admin" && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => navigate(`/dentists/${d.id}/edit`)}
                        className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <svg
                          className="w-4 h-4 text-white"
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
                      </button>
                      <button
                        onClick={() => handleDelete(d.id)}
                        className="p-1.5 bg-white/10 hover:bg-red-500/50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <svg
                          className="w-4 h-4 text-white"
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
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-800 mb-1">
                  {d.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-slate-400">Specialization</span>
                  <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full">
                    {d.specialization || "General Dentistry"}
                  </span>
                </div>

                {/* Contact Info */}
                {d.contact && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                    <span className="text-slate-400 text-sm">📱</span>
                    <span className="text-sm text-slate-600">{d.contact}</span>
                  </div>
                )}

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md">
                    <span>🆔</span> {d.id}
                  </span>
                </div>
              </div>

              {/* Card Footer - Admin only actions (mobile friendly) */}
              {getRole() === "admin" && (
                <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex gap-2 md:hidden">
                  <button
                    onClick={() => navigate(`/dentists/${d.id}/edit`)}
                    className="flex-1 text-center text-blue-600 text-sm font-medium py-1.5 px-3 rounded-lg hover:bg-blue-50 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(d.id)}
                    className="flex-1 text-center text-red-500 text-sm font-medium py-1.5 px-3 rounded-lg hover:bg-red-50 transition"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
