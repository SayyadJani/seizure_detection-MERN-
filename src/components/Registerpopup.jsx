import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { User, Mail, Lock, X, Camera, UserPlus, Sparkles } from "lucide-react";

function RegisterPopup({ onClose, openLogin }) {
  const [imagePreview, setImagePreview] = useState(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setpassword] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  }

  const registerHandle = async () => {
    if (!name || !email || !password) {
      setError("All clinical fields are required for authorization");
      return;
    }
    if (password.length < 6) {
      setError("Security credential must be at least 6 characters");
      return;
    }
    setError("");

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      await axiosInstance.post("/api/auth/register", formData);
      onClose();
      openLogin();
    } catch (error) {
      setError(error.response?.data?.message || "Registration sequence failed");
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
        
        <div className="p-8 sm:p-10 space-y-6 relative">
           <button
             onClick={onClose}
             className="absolute top-2 right-2 p-2 text-gray-500 hover:text-white transition-colors"
           >
             <X size={20} />
           </button>

           <div className="text-center space-y-2">
             <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-500 mb-2">
                <Sparkles size={20} />
             </div>
             <h2 className="text-2xl font-['Outfit'] font-bold text-white tracking-tight">Create Identity</h2>
             <p className="text-gray-500 text-xs font-medium">Join the clinical diagnostics network.</p>
           </div>

           <div className="flex flex-col items-center mb-4">
             <div className="relative group cursor-pointer" onClick={() => document.getElementById('reg-avatar').click()}>
               <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
               <div className="relative w-20 h-20 rounded-full border-2 border-white/10 group-hover:border-blue-500/50 flex items-center justify-center overflow-hidden bg-white/5 transition-colors duration-500">
                 {imagePreview ? (
                   <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                 ) : (
                   <Camera size={24} className="text-gray-500" />
                 )}
               </div>
               <div className="absolute -bottom-1 -right-1 bg-blue-600 p-1.5 rounded-full border-2 border-[#0A0F1E] text-white">
                 <UserPlus size={12} />
               </div>
               <input id="reg-avatar" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
             </div>
             <p className="mt-3 text-[10px] text-gray-500 font-bold uppercase tracking-widest">Identity Image</p>
           </div>

           <div className="space-y-3">
              {[
                { icon: User, type: "text", placeholder: "Full Name", state: setName },
                { icon: Mail, type: "email", placeholder: "Clinical Email", state: setEmail },
                { icon: Lock, type: "password", placeholder: "Security Password", state: setpassword },
              ].map((field, i) => (
                <div key={i} className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <field.icon size={16} />
                  </div>
                  <input
                    onChange={(e) => field.state(e.target.value)}
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all text-sm"
                    disabled={loading}
                  />
                </div>
              ))}

              {error && (
                <p className="text-red-400 text-[10px] font-bold px-2 flex items-center gap-2 pt-1 animate-in fade-in slide-in-from-top-1">
                  <span className="w-1 h-1 rounded-full bg-red-400" />
                  {error}
                </p>
              )}

              <button
                onClick={registerHandle}
                disabled={loading}
                className="btn-primary w-full py-3.5 mt-4"
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs font-bold tracking-widest uppercase">Provisioning Account...</span>
                  </div>
                ) : (
                  <>
                    <UserPlus size={18} />
                    <span className="text-xs font-bold tracking-widest uppercase">Create Clinical Account</span>
                  </>
                )}
              </button>
           </div>

           <div className="text-center pt-2">
             <p className="text-gray-500 text-xs font-medium">
               Existing Member?{" "}
               <span
                 onClick={openLogin}
                 className="text-blue-400 font-bold cursor-pointer hover:text-blue-300 transition-colors px-1"
               >
                 Authorize Session
               </span>
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPopup;
