import { Mail, MapPin, Send, MessageSquare } from "lucide-react";

function Contact() {
  return (
    <div className="relative min-h-screen pt-32 pb-20 overflow-hidden selection:bg-blue-500/30 font-['Inter']">
      {/* Background Mesh */}
      <div className="mesh-gradient opacity-20">
        <div className="mesh-gradient-blob bg-blue-600/20 top-0 left-0" />
        <div className="mesh-gradient-blob bg-indigo-600/20 bottom-0 right-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div data-aos="fade-up" className="text-center mb-20 space-y-4">
          <h1 className="text-5xl md:text-6xl font-['Outfit'] font-black text-white tracking-tight">Connect With Us</h1>
          <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">Have questions about the CNN+Attention architecture or clinical integration? Our researchers are here to help.</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div data-aos="fade-right" className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white font-['Outfit']">Clinical Inquiry Contacts</h2>
              <p className="text-gray-500 leading-relaxed font-light">SeizureAI is a dedicated research project focused on automating epileptic assessment. We welcome clinical collaboration and feedback from neurophysiologists globally.</p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Mail className="text-blue-400" />, label: "Research Correspondence", value: "seizureai.project@gmail.com" },
                { icon: <MapPin className="text-indigo-400" />, label: "Academic Institution", value: "B.V. Raju Institute of Technology" },
                { icon: <MessageSquare className="text-violet-400" />, label: "Technical Domain", value: "AI in Clinical Healthcare" },
              ].map((info, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-blue-500/50 group-hover:bg-blue-600/10 transition-all duration-500 shadow-xl">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{info.label}</p>
                    <p className="text-white font-semibold text-lg">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div data-aos="zoom-in" className="glass-card p-10 sm:p-12 relative group bg-white/[0.02]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
            <h3 className="text-2xl font-bold text-white mb-8 font-['Outfit']">Direct Secure Message</h3>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Clinical Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
                <input
                  type="email"
                  placeholder="Official Email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
              </div>

              <textarea
                rows="5"
                placeholder="Message Context (e.g., Signal Quality Query, Model License)"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
              ></textarea>

              <button
                type="submit"
                className="btn-primary w-full py-5 text-sm uppercase tracking-[0.2em] font-black group"
              >
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Dispatch Communication
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
