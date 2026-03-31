import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  History,
  User,
  LogOut
} from "lucide-react";
import { useAuth } from "../../context/authContext";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logOut } = useAuth();

  const isActive = (path) => {
    if (path === "/dashboard") return location.pathname === "/dashboard";
    return location.pathname.startsWith(path);
  };

  const itemClass = (path) =>
    `flex items-center gap-3 px-6 py-3.5 rounded-2xl cursor-pointer transition-all duration-500 group relative overflow-hidden ${
      isActive(path)
        ? "bg-blue-600/20 text-blue-400 shadow-[inset_0_0_20px_rgba(37,99,235,0.1)] border border-blue-500/30"
        : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
    }`;

  const navItems = [
    { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
    { icon: Activity, label: "Detect Seizure", path: "/dashboard/detect" },
    { icon: History, label: "History Updates", path: "/dashboard/history" },
    { icon: User, label: "Profile", path: "/dashboard/profile" },
  ];

  return (
    <>
      {/* 🖥 Desktop Sidebar */}
      <div className="hidden lg:flex flex-col w-72 h-screen fixed left-0 top-0 bg-[#0A0F1E] border-r border-white/5 p-6 z-40">
        <div className="mb-12 px-4">
          <div className="font-['Outfit'] font-black text-2xl tracking-tighter text-white">
            SEIZURE<span className="text-blue-500">AI</span>
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-1">Clinical Dashboard</div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              className={itemClass(item.path)}
            >
              {isActive(item.path) && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-blue-500 rounded-r-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
              )}
              <item.icon size={20} className={`transition-colors duration-500 ${isActive(item.path) ? "text-blue-400" : "group-hover:text-white"}`} />
              <span className="font-medium text-sm tracking-wide">{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5">
          <button
            onClick={logOut}
            className="flex items-center gap-3 w-full px-6 py-4 rounded-2xl text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all duration-300 group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold text-sm">Sign Out</span>
          </button>
        </div>
      </div>

      {/* 📱 Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className="bg-[#0A0F1E]/80 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2">
          <div className="flex justify-around items-center">
            {navItems.map((item) => (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`p-4 rounded-2xl transition-all duration-300 ${
                  isActive(item.path)
                    ? "bg-blue-600/20 text-blue-400 shadow-[inset_0_0_10px_rgba(37,99,235,0.1)] border border-blue-500/20"
                    : "text-gray-500"
                }`}
              >
                <item.icon size={22} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
