function HistorySkeleton() {
  return (
    <div className="animate-pulse space-y-10 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 shadow-lg"></div>
          <div className="space-y-3">
            <div className="h-10 w-64 bg-white/5 rounded-2xl"></div>
            <div className="h-4 w-48 bg-white/5 rounded-full"></div>
          </div>
        </div>
        <div className="h-10 w-40 bg-white/5 rounded-2xl"></div>
      </div>

      <div className="bg-white/5 h-[400px] rounded-3xl border border-white/5 overflow-hidden">
        <div className="h-16 bg-white/10 w-full mb-4"></div>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex justify-between px-8 py-6 border-b border-white/5">
             <div className="h-4 w-24 bg-white/10 rounded-full"></div>
             <div className="h-8 w-32 bg-white/10 rounded-xl"></div>
             <div className="h-6 w-16 bg-white/10 rounded-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HistorySkeleton;
