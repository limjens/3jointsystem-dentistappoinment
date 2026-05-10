// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/index";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already logged in? go to dashboard
  if (localStorage.getItem("token")) {
    navigate("/dashboard");
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    setLoading(true);

    try {
      const { ok, data } = await login(username, password);

      if (ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("username", username);
        navigate("/dashboard");
      } else {
        setError(data.message || "Invalid username or password");
      }
    } catch (err) {
      setError("Cannot connect to server. Make sure the API is running.");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 -right-32 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 -left-32 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/40 rounded-full blur-3xl"></div>

      <div className="relative w-full max-w-5xl flex flex-col md:flex-row gap-8 items-center">
        {/* Left side - Image/Illustration */}
        <div className="hidden md:block flex-1">
          <div className="bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-3xl p-6 backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=600&fit=crop"
              alt="Dental professional with patient"
              className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              style={{ aspectRatio: "1/1" }}
            />
            <div className="mt-6 text-center">
              <div className="flex items-center justify-center gap-2 text-teal-600">
                <span className="text-2xl">🦷</span>
                <span className="text-sm font-medium">
                  Professional Dental Care
                </span>
                <span className="text-2xl">✨</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Book appointments • Manage schedule • Track treatments
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Login Form */}
        <div className="flex-1 w-full max-w-md">
          {/* Header with dental icon */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl shadow-xl mb-5 ring-4 ring-teal-500/20">
              <span className="text-4xl">🦷</span>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              DentalCare
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              Sign in to manage appointments
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/50 p-8">
            {/* Error Alert */}
            {error && (
              <div className="mb-6 p-4 bg-red-50/90 backdrop-blur-sm border-l-4 border-red-500 rounded-r-xl rounded-l-lg flex items-center gap-3 shadow-sm">
                <span className="text-red-500 text-lg">⚠️</span>
                <span className="text-red-700 text-sm font-medium">
                  {error}
                </span>
              </div>
            )}

            <form onSubmit={handleLogin}>
              {/* Username Field */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-400 text-lg">👤</span>
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-400 text-lg">🔒</span>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-white font-semibold py-3 rounded-xl text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-500/25 hover:shadow-xl hover:shadow-teal-500/30 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  "Sign In"
                )}
              </button>

              {/* Demo Credentials Hint */}
              <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-400">
                  Demo credentials: any username/password
                </p>
              </div>
            </form>
          </div>

          {/* Footer note */}
          <p className="text-center text-xs text-slate-400 mt-6">
            Secure login • All data is encrypted
          </p>
        </div>
      </div>
    </div>
  );
}
