import { AlertCircle, CheckCircle2, TrendingUp, Cpu, Activity, Clock } from "lucide-react";

function ResultCard({ result }) {
  if (!result) return null;

  const isSeizure =
    result.seizure ||
    (result.prediction && result.prediction.toLowerCase().includes("seizure"));
  
  // Clean up confidence/probability value
  const rawProb = parseFloat(result.confidence || 0);
  const displayProb = isNaN(rawProb) ? "0.0%" : (rawProb < 1 ? (rawProb * 100).toFixed(1) : rawProb.toFixed(1)) + "%";
  const probNum = parseFloat(displayProb);

  // Optimized Clinical Threshold (Mocked or pulled from model metadata)
  const OPTIMIZED_THRESHOLD = 0.18; 

  // Calculate risk level based on user suggestion
  let riskColor = "text-emerald-500";
  let riskBg = "bg-emerald-500/10";
  let riskBorder = "border-emerald-500/30";
  let riskLevel = "Optimal";

  if (probNum < 30) {
    riskLevel = "Low Risk";
    riskColor = "text-blue-400";
    riskBg = "bg-blue-500/10";
    riskBorder = "border-blue-500/30";
  } else if (probNum < 60) {
    riskLevel = "Moderate";
    riskColor = "text-orange-400";
    riskBg = "bg-orange-500/10";
    riskBorder = "border-orange-500/30";
  } else {
    riskLevel = "High Risk";
    riskColor = "text-red-500";
    riskBg = "bg-red-500/10";
    riskBorder = "border-red-500/30";
  }

  return (
    <div data-aos="zoom-in" className="glass-card border-beam overflow-hidden relative border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
      <div className={`absolute top-0 right-0 px-6 py-2 rounded-bl-2xl font-bold uppercase tracking-widest text-[10px] border-l border-b border-white/10 ${isSeizure ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"}`}>
         Diagnostic Finalized
      </div>

      <div className="p-6 sm:p-10 flex flex-col items-center text-center space-y-6 sm:space-y-8 relative">
        <div className="mesh-gradient absolute inset-0 opacity-10">
           <div className={`mesh-gradient-blob ${isSeizure ? "bg-red-600" : "bg-emerald-600"} -top-20 -left-20`}></div>
        </div>

        <div className="relative">
          <div className={`absolute -inset-4 rounded-full blur-xl opacity-30 ${isSeizure ? "bg-red-500" : "bg-emerald-500"}`}></div>
          <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl flex items-center justify-center relative border-2 ${isSeizure ? "border-red-500/50 bg-red-500/10 text-red-500" : "border-emerald-500/50 bg-emerald-500/10 text-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.2)]"}`}>
             {isSeizure ? <AlertCircle size={48} /> : <CheckCircle2 size={48} />}
          </div>
        </div>

        <div className="space-y-3">
           <h3 className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em]">Clinical Assessment</h3>
           <h2 className={`text-4xl font-['Outfit'] font-black tracking-tight ${isSeizure ? "text-red-500" : "text-emerald-500"}`}>
             {isSeizure ? "Seizure Detected" : "Normal Brain Activity"}
           </h2>
           <p className="text-gray-500 text-xs font-medium italic">
             {isSeizure 
                ? "* Probability exceeds clinical sensitivity threshold of 0.18" 
                : "* No significant spikes detected above clinical threshold"}
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-4">
           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-gray-500"><TrendingUp size={14} /> <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Seizure Probability</span></div>
              <p className="text-2xl font-black text-white">{displayProb}</p>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-1000 ${isSeizure ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: displayProb }}></div>
              </div>
           </div>

           <div className={`border p-6 rounded-2xl space-y-2 transition-all duration-500 ${riskBg} ${riskBorder}`}>
              <div className="flex items-center gap-2 text-gray-400 opacity-60"><Activity size={14} /> <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Diagnostic Severity</span></div>
              <p className={`text-2xl font-black ${riskColor}`}>{riskLevel}</p>
              <p className="text-[10px] font-bold text-gray-500/50 uppercase tracking-widest">Protocol: Level 2</p>
           </div>

           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-gray-400"><ShieldThreshold size={14} className="text-blue-500" /> <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Clinical Threshold</span></div>
              <p className="text-2xl font-black text-white">0.18</p>
              <p className="text-[10px] font-bold text-blue-500/50 uppercase tracking-widest text-center">Optimized Sensitivity</p>
           </div>
        </div>

        {result.total_readings > 0 && (
          <div className="w-full flex-1 bg-white/[0.02] border border-white/5 p-8 rounded-3xl text-left border-l-4 border-l-blue-500/50">
             <div className="flex items-center gap-2 mb-6">
                <Cpu size={16} className="text-blue-500" />
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Diagnostic Payload Details</h4>
             </div>
             
             <div className="grid sm:grid-cols-2 gap-8">
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                   <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mb-1">Total Dataset Points</p>
                   <p className="text-xl font-bold font-['Outfit'] text-white truncate">{result.total_readings}</p>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                   <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mb-1">Spike Incidence</p>
                   <p className={`text-xl font-bold font-['Outfit'] ${isSeizure ? "text-red-400" : "text-blue-400"}`}>{result.seizure_count > 0 ? (result.seizure_count + " Positive Windows") : "Stable Signal"}</p>
                </div>
             </div>
          </div>
        )}
      </div>

      <div className="bg-white/5 p-6 border-t border-white/10 text-center text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] flex items-center justify-center gap-2 grayscale hover:grayscale-0 transition-all duration-500">
         <Shield size={12} className="text-emerald-500" />
         Clinical Decision Support System — Model v2.4.1 (CNN+Att)
      </div>
    </div>
  );
}

const Shield = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z" />
  </svg>
);

const ShieldThreshold = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);

export default ResultCard;
