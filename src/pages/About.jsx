import { Cpu, Zap, Activity, ShieldCheck, Microscope, Database } from "lucide-react";

function About() {
  return (
    <div className="relative min-h-screen pt-32 pb-20 overflow-hidden selection:bg-blue-500/30">
      {/* Background Mesh */}
      <div className="mesh-gradient opacity-30">
        <div className="mesh-gradient-blob bg-blue-600/20 -top-20 -left-20" />
        <div className="mesh-gradient-blob bg-violet-600/20 -bottom-20 -right-20" />
      </div>

      {/* About Intro */}
      <section
        data-aos="fade-up"
        className="max-w-5xl mx-auto px-6 mb-24 relative z-10 text-center space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
           <Microscope size={14} />
           <span>System Architecture Documentation</span>
        </div>
        
        <h2 className="text-5xl md:text-7xl font-['Outfit'] font-black text-white tracking-tight leading-none">
          Inside <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">SeizureAI</span>
        </h2>

        <p className="max-w-3xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed font-light italic">
          "Bridging the gap between clinical neurophysiology and automated deep learning intelligence to provide high-fidelity seizure detection in real-time."
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent mx-auto rounded-full"></div>
      </section>

      {/* Model Architecture Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 mb-24">
        <div data-aos="fade-up" className="text-center mb-16 space-y-3">
          <h2 className="text-3xl md:text-4xl font-['Outfit'] font-bold text-white tracking-tight">Our ML Methodology</h2>
          <p className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">Comparative study of architecture performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Logistic Regression",
              type: "Baseline Model",
              desc: "Established a linear relationship performance boundary for EEG signal classification using classical statistics.",
              accuracy: "82%",
              complexity: "Low",
              color: "blue",
            },
            {
              title: "Vanilla CNN-1D",
              type: "Automated Features",
              desc: "Utilized 1D Convolutional layers to automatically extract temporal features from raw EEG waves without manual engineering.",
              accuracy: "94%",
              complexity: "Medium",
              color: "indigo",
            },
            {
              title: "CNN + Attention",
              type: "FINAL CLINICAL CHOICE",
              desc: "Our premium model using spatial attention mechanisms to focus on high-variance seizure spikes within the EEG timeline.",
              accuracy: "97.4%",
              complexity: "High",
              color: "violet",
              featured: true
            }
          ].map((model, i) => (
            <div 
              key={i} 
              data-aos="zoom-in" 
              data-aos-delay={i * 100}
              className={`glass-card p-10 relative group transition-all duration-500 hover:-translate-y-2 ${model.featured ? 'ring-2 ring-blue-500/50 bg-white/[0.04]' : 'hover:border-white/20'}`}
            >
              {model.featured && (
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-blue-600 text-white text-[10px] font-bold tracking-widest rounded-bl-xl uppercase shadow-lg">
                   Clinical Ready
                </div>
              )}
              
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{model.type}</span>
                <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{model.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-light mb-8">{model.desc}</p>
                
                <div className="pt-8 border-t border-white/5 space-y-4 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex justify-between items-center text-gray-500">
                     <span>Accuracy Rate</span>
                     <span className={model.featured ? 'text-blue-400 text-lg' : 'text-white text-lg'}>{model.accuracy}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-500">
                     <span>Complexity</span>
                     <span className="text-gray-400">{model.complexity}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 space-y-32 mb-20">
        <div data-aos="fade-up" className="text-center mb-16 space-y-3">
          <h2 className="text-3xl md:text-4xl font-['Outfit'] font-bold text-white tracking-tight text-glow">Use Case Integration</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        {[
          {
            id: "01",
            title: "EEG-Based Diagnostic Support",
            desc: "Signals collected from patients are analyzed using our trained neural networks to detect abnormal patterns associated with epilepsy.",
            icon: <Activity className="text-blue-400" />,
            img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=1000"
          },
          {
            id: "02",
            title: "Hospital Monitoring In-Loop",
            desc: "SeizureAI integrates into clinical monitoring systems to assist professionals with real-time risk analysis for admitted ICU patients.",
            icon: <Database className="text-indigo-400" />,
            img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000",
            reverse: true
          },
          {
            id: "03",
            title: "Clinical Decision Augmentation",
            desc: "Using our confidence scores, clinicians can make highly informed decisions regarding patient treatment and long-term management.",
            icon: <ShieldCheck className="text-violet-400" />,
            img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000"
          }
        ].map((item, i) => (
          <div 
            key={i} 
            data-aos={item.reverse ? "fade-left" : "fade-right"} 
            className={`grid lg:grid-cols-2 gap-16 items-center ${item.reverse ? 'lg:flex-row-reverse' : ''}`}
          >
            <div className={`space-y-8 ${item.reverse ? 'lg:order-2' : ''}`}>
               <div className="flex items-center gap-4">
                  <div className="text-5xl font-['Outfit'] font-black text-white/10">{item.id}</div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-blue-500/50 transition-colors">
                    {item.icon}
                  </div>
               </div>
               <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">{item.title}</h3>
               <p className="text-gray-400 text-lg font-light leading-relaxed max-w-xl">{item.desc}</p>
               <button className="btn-glass px-10 text-xs font-bold uppercase tracking-widest flex items-center gap-2 group">
                 <span>Learn More</span>
                 <Zap size={14} className="group-hover:scale-125 transition-transform text-yellow-500" />
               </button>
            </div>
            
            <div className={`relative group ${item.reverse ? 'lg:order-1' : ''}`}>
               <div className="absolute -inset-4 bg-blue-600/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
               <img
                 src={item.img}
                 alt={item.title}
                 className="relative w-full rounded-[2.5rem] border border-white/10 shadow-2xl transition duration-700 group-hover:scale-[1.03] group-hover:rotate-1"
               />
            </div>
          </div>
        ))}
      </section>

      {/* Tech Stack Footer Iconography */}
      <section className="relative z-10 py-32 text-center opacity-40 hover:opacity-100 transition-opacity duration-700">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-10 md:gap-20 grayscale hover:grayscale-0 transition-all duration-700">
           {['React 19', 'NodeJS', 'TensorFlow', 'MongoDB', 'Python 3'].map((tech) => (
             <span key={tech} className="text-sm font-black uppercase tracking-[0.4em] text-gray-500">{tech}</span>
           ))}
        </div>
      </section>
    </div>
  );
}

export default About;
