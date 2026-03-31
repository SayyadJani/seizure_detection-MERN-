import { useAuth } from "../../context/authContext";
import DashboardSkeleton from "../Skeleton/DashboardSkeleton";
import { User, Activity, ClipboardList, TrendingUp } from "lucide-react";

function Overview() {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return <DashboardSkeleton />;
  }

  const lastStatus =
    user?.history && user.history.length > 0
      ? user.history[user.history.length - 1].status
      : "No data";

  const totalTests = user?.history?.length || 0;
  const seizureCount = user?.history?.filter(h => h.status.toLowerCase().includes("seizure") && !h.status.toLowerCase().includes("no")).length || 0;

  const stats = [
    { label: "Patient Profile", value: user.name, icon: <User className="text-blue-400" />, bg: "bg-blue-500/10" },
    { label: "Last Assessment", value: lastStatus, icon: <Activity className="text-emerald-400" />, bg: "bg-emerald-500/10" },
    { label: "Total Analysis", value: totalTests, icon: <ClipboardList className="text-violet-400" />, bg: "bg-violet-500/10" },
    { label: "Seizure Incidence", value: seizureCount, icon: <TrendingUp className="text-red-400" />, bg: "bg-red-500/10" },
  ];

  return (
    <div data-aos="fade-up" className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-['Outfit'] font-bold text-white mb-2">
            Clinical Dashboard
          </h1>
          <p className="text-gray-500 text-sm font-medium">Monitoring your EEG health and assessment history.</p>
        </div>
        <div className="w-fit px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-400 uppercase tracking-widest">
          Status: <span className="text-emerald-400">System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-5 sm:p-6 group transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07]">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300`}>
              {stat.icon}
            </div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{stat.label}</h3>
            <p className="text-xl font-bold text-white tracking-tight leading-none truncate">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        <div className="lg:col-span-2 glass-card p-8 min-h-[300px] flex flex-col justify-center items-center text-center space-y-4">
           <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 animate-pulse mb-2">
             <Activity size={32} />
           </div>
           <h3 className="text-xl font-bold">Signal Analytics Ready</h3>
           <p className="text-gray-500 max-w-sm">Please navigate to the Detect Seizure section to upload your new EEG data stream for deep neural analysis.</p>
        </div>
        
        <div className="glass-card p-8 flex flex-col items-center justify-center space-y-6 overflow-hidden relative group">
           <div className="absolute inset-0 bg-blue-600/5 transition-opacity opacity-0 group-hover:opacity-100"></div>
           <div className="relative text-center space-y-2">
             <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Profile Identity</h4>
             <div className="w-20 h-20 rounded-full border-2 border-blue-500 p-1 mx-auto">
               <img src={user.image} alt={user.name} className="w-full h-full rounded-full object-cover" />
             </div>
             <p className="font-bold text-lg mt-2">{user.name}</p>
             <p className="text-xs text-gray-500">{user.email}</p>
           </div>
        </div>
      </div>
    </div>
  );
}

export default Overview;
