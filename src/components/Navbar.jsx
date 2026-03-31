import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import RegisterPopup from "./Registerpopup";
import LoginPopup from "./loginpopup";
import { useAuth } from "../context/authContext";
import { Menu, X, LogIn, UserPlus, Sparkles } from "lucide-react";

function NavLinks({ mobile = false, isActive, setIsMobileOpen }) {
  const linkItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {linkItems.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          onClick={() => setIsMobileOpen(false)}
          className={`transition-all duration-300 relative group font-medium ${
            mobile 
              ? "block py-4 text-lg border-b border-white/5" 
              : "text-sm tracking-wide"
          } ${
            isActive(link.path) 
              ? "text-blue-400" 
              : "text-gray-400 hover:text-white"
          }`}
        >
          {link.name}
          {!mobile && (
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-500 transition-all duration-300 ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
          )}
        </Link>
      ))}
    </>
  );
}

function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logOut, setActiveModal, activeModal } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  // Don't show global navbar inside dashboard - dashboard has its own sidebar/system
  const isDashboard = location.pathname.startsWith("/dashboard");

  if (isDashboard) return null;

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 px-6 ${
          isScrolled 
            ? "py-4" 
            : "py-8"
        }`}
      >
        <div className={`max-w-7xl mx-auto px-6 py-3 rounded-2xl transition-all duration-500 flex items-center justify-between border ${
          isScrolled 
            ? "bg-[#0A0F1E]/80 backdrop-blur-xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]" 
            : "bg-transparent border-transparent"
        }`}>
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] group-hover:scale-110 transition-transform">
               <Sparkles size={18} />
            </div>
            <span className="font-['Outfit'] font-black text-xl tracking-tighter text-white">
              SEIZURE<span className="text-blue-500">AI</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            <NavLinks isActive={isActive} setIsMobileOpen={setIsMobileOpen} />
          </div>

          {/* Desktop Auth Button */}
          <div className="hidden md:block">
            {isAuthenticated ? (
              <button
                onClick={logOut}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all duration-300"
              >
                Logout
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setActiveModal("login")}
                  className="text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  Authorize
                </button>
                <button
                  onClick={() => setActiveModal("register")}
                  className="btn-primary py-2.5 px-6 !text-xs !tracking-[0.2em] uppercase"
                >
                  <UserPlus size={14} />
                  Provision Identity
                </button>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
             {!isAuthenticated && !isMobileOpen && (
               <button
                 onClick={() => setActiveModal("register")}
                 className="bg-blue-600 text-white p-2.5 rounded-xl"
               >
                 <UserPlus size={18} />
               </button>
             )}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-white p-2 transition-transform active:scale-90"
            >
              {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`md:hidden fixed inset-0 top-[88px] bg-[#0A0F1E]/95 backdrop-blur-2xl transition-all duration-500 p-8 flex flex-col space-y-2 ${
          isMobileOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-10 pointer-events-none"
        }`}>
          <NavLinks mobile isActive={isActive} setIsMobileOpen={setIsMobileOpen} />
          
          <div className="pt-8 space-y-4">
             {isAuthenticated ? (
               <button
                 onClick={() => { logOut(); setIsMobileOpen(false); }}
                 className="w-full py-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold uppercase tracking-widest"
               >
                 Terminate Session
               </button>
             ) : (
               <div className="grid grid-cols-1 gap-4">
                 <button
                   onClick={() => { setActiveModal("login"); setIsMobileOpen(false); }}
                   className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest"
                 >
                   Authorize Session
                 </button>
                 <button
                   onClick={() => { setActiveModal("register"); setIsMobileOpen(false); }}
                   className="btn-primary py-4 w-full"
                 >
                   Provision Identity
                 </button>
               </div>
             )}
          </div>
        </div>
      </nav>

      {/* Auth Modals (Handled globally by useAuth check) */}
      {activeModal === "login" && (
        <LoginPopup
          onClose={() => setActiveModal(null)}
          openRegister={() => setActiveModal("register")}
        />
      )}

      {activeModal === "register" && (
        <RegisterPopup
          onClose={() => setActiveModal(null)}
          openLogin={() => setActiveModal("login")}
        />
      )}
    </>
  );
}

export default Navbar;
