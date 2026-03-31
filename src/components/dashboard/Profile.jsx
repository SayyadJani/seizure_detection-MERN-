import { useAuth } from "../../context/authContext";
import ProfileSkeleton from "../Skeleton/ProfileSkeleton";
import { User, Mail, Shield, CheckCircle, LogOut, Camera } from "lucide-react";

function Profile() {
  const { logOut, loading, user } = useAuth();

  if (loading) {
    return <ProfileSkeleton />;
  }
  if (!user) {
    return null;
  }

  const profileData = [
    { label: "Full Name", value: user.name, icon: <User size={16} /> },
    { label: "Email Address", value: user.email, icon: <Mail size={16} /> },
    { label: "Identity Status", value: "Verified Clinical Account", icon: <Shield size={16} /> },
    { label: "System Status", value: "Active", icon: <CheckCircle size={16} />, color: "text-emerald-400" },
  ];

  return (
    <div data-aos="fade-up" className="max-w-4xl space-y-10 selection:bg-blue-500/30">
      <div className="flex items-center gap-4 border-b border-white/5 pb-8">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
           <User size={24} />
        </div>
        <div>
          <h1 className="text-4xl font-['Outfit'] font-bold text-white mb-1 leading-none">
            User Identity
          </h1>
          <p className="text-gray-500 text-sm font-medium tracking-tight">Manage your clinical profile and account security settings.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-blue-600/5 transition-opacity opacity-0 group-hover:opacity-100"></div>
            <div className="relative z-10 space-y-4">
               <div className="relative w-32 h-32 mx-auto">
                 <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 blur-lg opacity-40 group-hover:opacity-60 transition duration-500"></div>
                 <img
                   src={user.image}
                   alt={user.name}
                   className="relative w-full h-full rounded-full object-cover border-4 border-white/10 group-hover:border-blue-500/50 transition-colors duration-500 shadow-2xl"
                 />
                 <button className="absolute bottom-0 right-0 p-2 rounded-full bg-blue-600 border border-white/20 text-white hover:bg-blue-500 transition-colors shadow-lg">
                   <Camera size={16} />
                 </button>
               </div>
               
               <div className="pt-2">
                 <h2 className="text-2xl font-['Outfit'] font-bold text-white truncate px-2">{user.name}</h2>
                 <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Assessment Professional</p>
               </div>
               
               <div className="pt-6">
                 <div className="w-full h-px bg-white/5 mb-6"></div>
                 <button
                   onClick={logOut}
                   className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold text-sm hover:bg-red-500 hover:text-white transition-all duration-500"
                 >
                   <LogOut size={16} />
                   Sign Out
                 </button>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <div className="glass-card p-8">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-8">Personal Information</h4>
              <div className="grid sm:grid-cols-2 gap-8">
                {profileData.map((data, i) => (
                  <div key={i} className="space-y-2 group">
                    <div className="flex items-center gap-2 text-gray-400 group-hover:text-blue-500 transition-colors duration-300">
                      {data.icon}
                      <span className="text-[10px] font-bold uppercase tracking-widest leading-none pt-0.5">{data.label}</span>
                    </div>
                    <p className={`text-base font-bold truncate ${data.color || "text-white"}`}>
                      {data.value}
                    </p>
                  </div>
                ))}
              </div>
           </div>

           <div className="glass-card p-8 border-l-4 border-l-blue-600 space-y-2 bg-blue-600/5">
              <h4 className="text-sm font-bold">Security Status</h4>
              <p className="text-gray-500 text-xs leading-relaxed font-light">Your account is secured with end-to-end encryption for all EEG data transmissions. MFA is currently disabled for this academic trial account.</p>
           </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
