import { NavLink, useNavigate } from "react-router-dom";
import { Globe, PlusSquare, Settings, LogOut } from "lucide-react";

const Sidebar = () => {
  const baseClasses =
    "flex items-center justify-center w-full h-12 hover:bg-gray-200 transition-colors";
  const activeClasses = "bg-blue-100 text-blue-600";

  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any session/auth state here if needed
    navigate("/"); // go back to Home
  };

  return (
    <div className="h-[500px] w-[50px] bg-white shadow-md flex flex-col justify-between">
      {/* Top icons */}
      <div className="flex flex-col items-center mt-4 space-y-4">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : ""}`
          }
        >
          <Globe size={20} />
        </NavLink>

        <NavLink
          to="/add-site"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : ""}`
          }
        >
          <PlusSquare size={20} />
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : ""}`
          }
        >
          <Settings size={20} />
        </NavLink>
      </div>

      {/* Bottom logout */}
      <div className="flex flex-col items-center mb-4">
        <button
          onClick={handleLogout}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
