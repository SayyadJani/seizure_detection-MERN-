import { useState } from "react";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { Mail, Lock, X, LogIn, Sparkles } from "lucide-react";

function LoginPopup({ onClose, openRegister }) {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginHandle = async () => {
    if (!email.includes("@")) {
      setError("Please enter a valid clinical email address");
      return;
    }
    setError("");

    try {
      setLoading(true);
      const res = await axiosInstance.post("/api/auth/login", {
        email,
        password,
      });

      login(res.data.token, res.data.user);
      navigate("/dashboard");
      onClose();
    } catch (error) {
      setError(error.response?.data?.message || "Authentication failed. Please verify credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-0">
      <div 
        className="absolute inset-0 bg-[#0A0F1E]/80 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />
      
      <div 
        data-aos="zoom-in"
        className="glass-card w-full max-w-md relative overflow-hidden p-1 bg-white/[0.02]"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>
        
        <div className="p-8 sm:p-10 space-y-8 relative">
           <button
             onClick={onClose}
             className="absolute top-2 right-2 p-2 text-gray-500 hover:text-white transition-colors"
           >
             <X size={20} />
           </button>

           <div className="text-center space-y-2">
             <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-500 mb-2">
                <Sparkles size={24} />
             </div>
             <h2 className="text-3xl font-['Outfit'] font-bold text-white tracking-tight">Welcome Back</h2>
             <p className="text-gray-500 text-sm font-medium">Access your diagnostic monitoring suites.</p>
           </div>

           <div className="space-y-4">
              <div className="space-y-4">
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    disabled={loading}
                  />
                </div>

                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input
                    onChange={(e) => setpassword(e.target.value)}
                    type="password"
                    placeholder="Security Credential"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    disabled={loading}
                    onKeyPress={(e) => e.key === 'Enter' && loginHandle()}
                  />
                </div>
              </div>

              {error && (
                <p className="text-red-400 text-xs font-bold px-2 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-red-400" />
                  {error}
                </p>
              )}

              <button
                onClick={loginHandle}
                disabled={loading}
                className="btn-primary w-full py-4 mt-4"
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-bold tracking-widest uppercase">Verifying...</span>
                  </div>
                ) : (
                  <>
                    <LogIn size={20} />
                    <span className="text-sm font-bold tracking-widest uppercase">Authorize Session</span>
                  </>
                )}
              </button>
           </div>

           <div className="text-center">
             <p className="text-gray-500 text-sm font-medium">
               New Clinical User?{" "}
               <span
                 onClick={openRegister}
                 className="text-blue-400 font-bold cursor-pointer hover:text-blue-300 transition-colors px-1"
               >
                 Register Identity
               </span>
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPopup;
