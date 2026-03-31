import LoginPopup from "../components/loginpopup";
import RegisterPopup from "../components/Registerpopup";
import { useState } from "react";
import { Cpu, ShieldCheck, Zap, History, ChevronRight } from "lucide-react";
import SnowEffect from "../components/SnowEffect";
// Reliable Online Medical AI Image
const heroImg = "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1000";

function Landing() {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="relative min-h-screen pt-20 overflow-hidden selection:bg-blue-500/30">
      <SnowEffect />
      {/* Background Mesh */}
      <div className="mesh-gradient">
        <div className="mesh-gradient-blob bg-blue-600/30 -top-20 -left-20" />
        <div className="mesh-gradient-blob bg-indigo-600/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="mesh-gradient-blob bg-violet-600/30 -bottom-20 -right-20" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        <div data-aos="fade-right" className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold">
            <Zap size={14} className="animate-pulse" />
            <span>Next-Gen Epilepsy Monitoring</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-['Outfit'] font-extrabold tracking-tight leading-[1.1] text-glow">
            AI-Powered <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
              Seizure Detection
            </span>
          </h1>

          <p className="max-w-xl text-gray-400 text-lg md:text-xl leading-relaxed">
            Revolutionizing healthcare with state-of-the-art CNN + Attention models. 
            Real-time EEG analysis for early detection and clinical support.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => setShowRegister(true)}
              className="btn-primary group"
            >
              Get Started
              <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => setShowLogin(true)}
              className="btn-glass"
            >
              Member Login
            </button>
          </div>
        </div>

        <div data-aos="fade-left" className="relative group ml-auto flex justify-end">
          <div className="absolute -inset-4 bg-blue-600/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <img
            src={heroImg}
            alt="Medical AI Innovation"
            className="relative w-full max-w-[500px] rounded-[2.5rem] border border-white/10 shadow-2xl transition duration-700 group-hover:scale-[1.03] rotate-1 float-anim"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 border-y border-white/5 bg-white/[0.02] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-['Outfit']">
          {[
            { label: "Accuracy", value: "97.4%" },
            { label: "Processing Time", value: "<1s" },
            { label: "Model Type", value: "CNN-Att" },
            { label: "Security", value: "End-End" },
          ].map((stat, i) => (
            <div key={i} data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-500 text-sm font-medium uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div data-aos="fade-up" className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-['Outfit'] font-bold">Cutting-Edge Features</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our system combines the latest breakthroughs in clinical neurophysiology with deep learning architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Cpu className="text-blue-400" />,
                title: "Deep Signal Analysis",
                desc: "1D Convolutional Neural Networks extract temporal features from raw EEG waves automatically.",
              },
              {
                icon: <ShieldCheck className="text-emerald-400" />,
                title: "Attention Mechanism",
                desc: "Our model focuses on critical high-variance spikes within segments for superior precision.",
              },
              {
                icon: <History className="text-violet-400" />,
                title: "Patient History",
                desc: "Comprehensive tracking of seizure frequency and risk levels over time with MongoDB cloud storage.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                data-aos="zoom-in-up"
                data-aos-delay={i * 150}
                className="glass-card p-10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 ring-1 ring-white/10 group-hover:ring-blue-500/50">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-6 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.05),transparent_70%)]">
        <div data-aos="zoom-in" className="max-w-5xl mx-auto glass-card border-beam p-16 text-center space-y-8 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
          <h2 className="text-4xl md:text-6xl font-['Outfit'] font-bold tracking-tight">
            Ready to enhance medical diagnostic speed?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join the clinical community using SeizureAI for advanced monitoring support. 
            Free for academic and research institutions.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <button
               onClick={() => setShowRegister(true)}
              className="btn-primary"
            >
              Get Started Now
            </button>
            <button
              onClick={() => setShowLogin(true)}
               className="btn-glass"
            >
              Demo Access
            </button>
          </div>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="relative z-10 py-12 text-center text-gray-500 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-6 font-['Outfit'] font-bold text-white text-2xl tracking-tighter">
            SEIZURE<span className="text-blue-500">AI</span>
          </div>
          <p className="text-sm">© 2024 SeizureAI Clinical Systems. All rights reserved.</p>
        </div>
      </footer>

      {/* Modals */}
      {showLogin && (
        <LoginPopup
          onClose={() => setShowLogin(false)}
          openRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {showRegister && (
        <RegisterPopup
          onClose={() => setShowRegister(false)}
          openLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
    </div>
  );
}

export default Landing;
