import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar"; // Sidebar with logout at bottom
import Dashboard from "../pages/Dashboard";
import Settings from "../pages/Settings";
import AddWebsite from "../pages/AddWebsite";

const Layout = () => {
  return (
    <div className="flex h-[500px] w-full bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main section */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 p-2 overflow-auto">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/add-site" element={<AddWebsite />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Layout;
