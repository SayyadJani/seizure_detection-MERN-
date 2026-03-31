import { useState } from "react";
import ResultCard from "./ResultCard";
import DetectSeizureSkeleton from "../Skeleton/DetectSeizureSkeleton";
import { useAuth } from "../../context/authContext";
import { predictSeizureData } from "../../api/userApi";
import { saveHistory } from "../../api/saveHistory";
import { UploadCloud, FileType, CheckCircle2, AlertCircle, Cpu, Search, Zap } from "lucide-react";

function DetectSeizure() {
  const { loading } = useAuth();
  const [result, setResult] = useState(null);
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [load, setload] = useState(false);

  if (loading) {
    return <DetectSeizureSkeleton />;
  }

  function handleFileChange(e) {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
      setError("");
    }
  }

  async function handleDetect() {
    if (!file) {
      setError("Please select an EEG file (.csv or .edf)");
      return;
    }

    setResult(null);
    setload(true);
    setError("");

    try {
      const token = localStorage.getItem("tokenSEI");
      if (!token) throw new Error("Authentication required");

      const response = await predictSeizureData(file, token);
      setResult(response);

      // Save to history automatically
      await saveHistory(response.seizure ? "Seizure Detected" : "Non-Seizure", response.confidence);
    } catch (err) {
      console.error("Detection error:", err);
      setError(err.response?.data || err.message || "Something went wrong during detection.");
    } finally {
      setload(false);
    }
  }

  return (
    <div data-aos="fade-up" className="max-w-4xl space-y-8 sm:space-y-10 selection:bg-blue-500/30">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-b border-white/5 pb-8">
        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
           <Cpu size={24} />
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-['Outfit'] font-bold text-white mb-1 leading-none">
            Deep Analysis Engine
          </h1>
          <p className="text-gray-500 text-sm font-medium tracking-tight">Upload EEG segments for CNN-Attention assessment.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-10">
        <div className="lg:col-span-3 space-y-6 sm:space-y-8">
          <div className="glass-card overflow-hidden p-1 bg-white/[0.02]">
            <label className="group flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl p-8 sm:p-12 cursor-pointer hover:bg-white/[0.03] hover:border-blue-500/50 transition-all duration-500 relative">
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-3xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 group-hover:rotate-6 transition duration-500 ring-1 ring-blue-500/30">
                  <UploadCloud size={32} />
                </div>
                
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {fileName ? "File Stage Ready" : "Import EEG Signal"}
                </h3>
                <p className="text-gray-500 text-sm max-w-xs leading-relaxed font-light">
                  {fileName ? `Loaded: ${fileName}` : "Drag and drop your temporal segments or click to browse local storage."}
                </p>
                
                <div className="mt-6 flex gap-3">
                   <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-gray-500">.CSV</div>
                   <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-gray-500">.EDF</div>
                </div>
              </div>

              <input
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <button
                onClick={handleDetect}
                disabled={load || !file}
                className={`flex-1 flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-bold text-lg transition-all duration-500 ${
                  !file
                  ? "bg-white/5 text-gray-600 cursor-not-allowed border border-white/5"
                  : load
                  ? "bg-blue-600/50 text-white cursor-wait border border-blue-500/30 shadow-[0_0_20px_rgba(37,99,235,0.2)]"
                  : "bg-blue-600 text-white border border-blue-400 hover:bg-blue-500 shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:-translate-y-1"
                }`}
              >
                {load ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing Neural Layers...</span>
                  </>
                ) : (
                  <>
                    <Search size={20} />
                    <span>Initiate Diagnostic Sweep</span>
                  </>
                )}
              </button>

              {fileName && (
                <button 
                  onClick={() => { setFile(null); setFileName(""); setResult(null); setError(""); }}
                  className="px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-gray-400 font-bold hover:bg-red-500/10 hover:text-red-400 transition-all duration-300"
                >
                  Reset
                </button>
              )}
          </div>

          {error && (
            <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 space-y-3 animate-in fade-in slide-in-from-top-2 shadow-lg shadow-red-500/5">
              <div className="flex items-center gap-3">
                <AlertCircle size={20} className="text-red-400 shrink-0" />
                <p className="text-red-400 text-base font-bold uppercase tracking-tight">{typeof error === 'string' ? error : (error.error || "Execution Error")}</p>
              </div>
              {error.details && (
                <div className="pl-8 pt-2 border-t border-red-500/10">
                   <p className="text-red-300 text-xs font-medium leading-relaxed italic opacity-80">{error.details}</p>
                   {error.raw && (
                     <pre className="mt-4 p-3 bg-black/40 rounded-xl text-[10px] text-gray-400 font-mono overflow-x-auto max-h-32 border border-white/5 scrollbar-thin scrollbar-thumb-white/10">
                        {error.raw}
                     </pre>
                   )}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
           <div className="glass-card p-8 border-l-4 border-l-blue-500">
             <h4 className="text-blue-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">Model Information</h4>
             <div className="space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400"><FileType size={16} /></div>
                   <div className="flex-1"><p className="text-xs text-gray-500 font-bold mb-0.5 uppercase tracking-tighter">Architecture</p><p className="text-sm font-bold">CNN + Spatial Attention</p></div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400"><CheckCircle2 size={16} /></div>
                   <div className="flex-1"><p className="text-xs text-gray-500 font-bold mb-0.5 uppercase tracking-tighter">Training Metric</p><p className="text-sm font-bold">97.4% Recall Accuracy</p></div>
                </div>
             </div>
           </div>

           <div className="glass-card p-8 bg-blue-600/5 group">
             <h4 className="text-sm font-bold mb-4 flex items-center gap-2 px-1">
               <Zap size={16} className="text-yellow-400" />
               Guide
             </h4>
             <ul className="space-y-3 text-xs text-gray-500 leading-relaxed list-disc list-inside px-1">
                <li className="marker:text-blue-500">Upload a CSV containing 178 EEG signal points per assessment segment.</li>
                <li className="marker:text-blue-500">The model uses an optimal probability threshold for clinical sensitivity.</li>
                <li className="marker:text-blue-500">Avoid data with high artifact noise for accurate classification results.</li>
             </ul>
           </div>
        </div>
      </div>

      {result && (
        <div className="mt-12 animate-in fade-in zoom-in duration-700">
          <ResultCard result={result} />
        </div>
      )}
    </div>
  );
}

export default DetectSeizure;
