import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import Overview from "../components/dashboard/Overview";
import DetectSeizure from "../components/dashboard/DetectSeizure";
import History from "../components/dashboard/History";
import Profile from "../components/dashboard/Profile";

function Dashboard() {


  return (
    <div className="min-h-screen">
      {/* Background Mesh for Dashboard context too */}
      <div className="mesh-gradient pointer-events-none opacity-40">
        <div className="mesh-gradient-blob bg-blue-600/10 -top-20 -left-20" />
        <div className="mesh-gradient-blob bg-violet-600/10 -bottom-20 -right-20" />
      </div>

      <Sidebar />

      {/* Main Content - No margin on mobile (bottom nav), margin on desktop (sidebar) */}
      <div className="lg:ml-72 p-4 sm:p-8 lg:p-12 min-h-screen relative z-10 transition-all duration-500 pb-28 lg:pb-12">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="detect" element={<DetectSeizure />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
}

export default Dashboard;




