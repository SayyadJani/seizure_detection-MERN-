import HistorySkeleton from "../Skeleton/HistorySkeleton";
import { useAuth } from "../../context/authContext";
import { Calendar, Activity, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";

function History() {
  const { loading, user } = useAuth();

  if (loading) {
    return <HistorySkeleton />;
  }

  const history = user?.history ?? [];

  return (
    <div data-aos="fade-up" className="max-w-6xl space-y-10 selection:bg-blue-500/30">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-400 border border-violet-500/20 shadow-lg shadow-violet-500/10">
             <Calendar size={24} />
          </div>
          <div>
            <h1 className="text-4xl font-['Outfit'] font-bold text-white mb-1 leading-none">
              Assessment Logs
            </h1>
            <p className="text-gray-500 text-sm font-medium tracking-tight">Full historical summary of your past detection results.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-400 uppercase tracking-widest">
           Total Assessments: <span className="text-blue-500 ml-1">{history.length}</span>
        </div>
      </div>

      <div className="glass-card overflow-hidden bg-white/[0.02]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-[0.2em] w-1/4">Assessment Date</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-[0.2em] w-1/3 text-center">Diagnostic Result</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-[0.2em] w-1/4 text-center">Seizure Probability</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-500 uppercase tracking-[0.2em] w-1/6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {history.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-8 py-20 text-center text-gray-500 font-light italic">
                     No detection history found. Upload EEG segments to begin assessment.
                  </td>
                </tr>
              ) : (
                history.map((item, i) => {
                  const isSeizure =
                    item.status.toLowerCase().includes("seizure") &&
                    !item.status.toLowerCase().includes("no");

                  return (
                    <tr
                      key={i}
                      className="group transition-all duration-300 hover:bg-white/[0.03] cursor-default"
                    >
                      <td className="px-8 py-5">
                         <div className="flex items-center gap-3">
                            <Calendar size={14} className="text-gray-500" />
                            <span className="text-sm font-semibold tracking-tight">{item.date}</span>
                         </div>
                      </td>
                      <td className="px-8 py-5">
                         <div className="flex justify-center">
                            <div className={`
                              flex items-center gap-2 px-4 py-1.5 rounded-xl border font-bold text-[10px] uppercase tracking-widest
                              ${isSeizure 
                                ? "bg-red-500/10 text-red-500 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.1)]" 
                                : "bg-emerald-500/10 text-emerald-500 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]"}
                            `}>
                              {isSeizure ? <AlertCircle size={10} /> : <CheckCircle2 size={10} />}
                              <span>{item.status}</span>
                            </div>
                         </div>
                      </td>
                      <td className="px-8 py-5">
                         <div className="flex flex-col items-center gap-1 group-hover:scale-105 transition duration-500">
                            <span className="text-base font-black text-white/90">
                              {(parseFloat(item.confidence) < 1 ? (parseFloat(item.confidence) * 100).toFixed(1) : parseFloat(item.confidence).toFixed(1)) + "%"}
                            </span>
                            <div className="w-20 bg-white/5 h-1 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${isSeizure ? "bg-red-500" : "bg-emerald-500"}`}
                                style={{ width: (parseFloat(item.confidence) < 1 ? (parseFloat(item.confidence) * 100).toFixed(1) : parseFloat(item.confidence).toFixed(1)) + "%" }}
                              ></div>
                            </div>
                         </div>
                      </td>
                      <td className="px-8 py-5 text-right opacity-0 group-hover:opacity-100 transition duration-300">
                         <button className="text-xs font-bold text-blue-500 px-3 py-1.5 rounded-lg border border-blue-500/20 hover:bg-blue-600 hover:text-white transition-all">Details</button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

       <div className="grid md:grid-cols-2 gap-8 pt-4">
          <div className="glass-card p-8 group overflow-hidden relative">
            <TrendingUp size={120} className="absolute -bottom-10 -right-10 text-blue-500/5 group-hover:text-blue-500/10 transition-colors" />
            <div className="relative z-10 space-y-4">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Diagnostic Overview</h4>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">Your assessment frequency shows consistent monitoring patterns. This metadata helps clinicians visualize detection trends over longer clinical segments.</p>
              <div className="flex gap-4">
                 <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 py-3 rounded-2xl">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">Health Rate</p>
                    <p className="text-xl font-bold font-['Outfit'] text-emerald-500">{(history.filter(h => !h.status.toLowerCase().includes("seizure") || h.status.toLowerCase().includes("no")).length / (history.length || 1) * 100).toFixed(0)}%</p>
                 </div>
                 <div className="bg-blue-500/10 border border-blue-500/20 p-4 py-3 rounded-2xl">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">Data Quality</p>
                    <p className="text-xl font-bold font-['Outfit'] text-blue-500">98%</p>
                 </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 bg-blue-600/5 border-l-4 border-l-blue-600 space-y-4">
             <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20 shadow-md">
                <Activity size={20} />
             </div>
             <h4 className="text-lg font-bold">Temporal Consistency</h4>
             <p className="text-gray-400 text-sm leading-relaxed font-light italic">"Regular EEG data uploads improve the longitudinal validity of the CNN-Attention predictive layers."</p>
             <p className="text-[10px] font-bold text-blue-500/80 uppercase tracking-widest">— System Health Protocol</p>
          </div>
       </div>
    </div>
  );
}

export default History;
