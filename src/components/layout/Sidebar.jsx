
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiMenu,
  FiLogOut,
} from "react-icons/fi";
import useAuth from "../../hooks/useAuth";

export default function Sidebar({ open = true, onToggle }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();           
    navigate("/login");
  }

  return (
    <aside
      className={`flex-shrink-0 bg-gradient-to-b from-emerald-800 via-emerald-700 to-teal-800 text-white
      ${open ? "w-64" : "w-16"} transition-[width] duration-200 ease-in-out`}
    >
      <div className="h-full flex flex-col">

        
        <div
          className={`px-4 py-5 flex items-center ${
            open ? "justify-between" : "justify-center"
          }`}
        >
          {open && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center font-bold">
                KS
              </div>
              <div className="text-lg font-semibold">kloudspot</div>
            </div>
          )}

          
          <button
            onClick={onToggle}
            aria-label="toggle menu"
            className="p-2 rounded hover:bg-white/10"
          >
            <FiMenu size={20} />
          </button>
        </div>

        
        <nav className="flex-1 px-2 py-4 space-y-1">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                isActive ? "bg-white/10" : "hover:bg-white/5"
              }`
            }
          >
            <FiHome size={20} />
            {open && <span className="text-sm font-medium">Overview</span>}
          </NavLink>

          <NavLink
            to="/entries"
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                isActive ? "bg-white/10" : "hover:bg-white/5"
              }`
            }
          >
            <FiUsers size={20} />
            {open && <span className="text-sm font-medium">Crowd Entries</span>}
          </NavLink>
        </nav>

        {/* ---------------- FOOTER ---------------- */}
        <div className="p-3 border-t border-white/10 space-y-2">

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-red-500/20 transition-colors"
          >
            <FiLogOut size={20} className="text-red-300" />
            {open && (
              <span className="text-sm font-medium text-red-100">
                Logout
              </span>
            )}
          </button>

          
          <div className="text-xs text-white/60 text-center">
            {open ? "Version 1.0" : "v1"}
          </div>
        </div>
      </div>
    </aside>
  );
}
