// src/pages/users/UserEdit.jsx
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAllUsers, updateUser } from "../../api/index";

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await getAllUsers();
        const user = data.find((u) => u.id == id);
        if (!user) {
          navigate("/users");
          return;
        }
        setUsername(user.username);
        setRole(user.role);
      } catch (err) {
        console.error(err);
      }
      setFetching(false);
    }
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!username) {
      setError("Username is required");
      return;
    }
    if (!role) {
      setError("Please select a role");
      return;
    }

    setLoading(true);

    const data = password ? { username, password, role } : { username, role };

    try {
      const { ok, data: res } = await updateUser(id, data);

      if (ok) {
        navigate("/users");
      } else {
        setError(res.message || "Failed to update user");
      }
    } catch (err) {
      setError("Cannot connect to server");
    }

    setLoading(false);
  }

  if (fetching) return <p className="text-gray-500">Loading...</p>;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/users")}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          ← Back
        </button>
        <h2 className="text-xl font-semibold text-gray-800">Edit User</h2>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-md">
        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-500 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Username *
            </label>
            <input
              type="text"
              value={username}
              disabled
              className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm bg-gray-50 cursor-not-allowed"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              New Password{" "}
              <span className="text-gray-400 font-normal">
                (leave blank to keep current)
              </span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Role *
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Select role</option>
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
              <option value="viewer">Viewer</option>
            </select>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-6 py-2 rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/users")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium px-6 py-2 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
