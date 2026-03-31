function DetectSeizureSkeleton() {
  return (
    <div className="animate-pulse space-y-12 max-w-4xl selection:bg-blue-500/30">
      <div className="flex items-center gap-4 border-b border-white/5 pb-8">
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center"></div>
        <div>
          <div className="h-10 w-64 bg-white/5 rounded-2xl mb-3"></div>
          <div className="h-4 w-48 bg-white/5 rounded-full"></div>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3 space-y-8">
          <div className="h-64 bg-white/5 rounded-3xl border border-white/5 w-full"></div>
          <div className="flex gap-4">
             <div className="h-16 flex-1 bg-white/5 rounded-2xl"></div>
             <div className="h-16 w-32 bg-white/5 rounded-2xl"></div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white/5 h-40 rounded-3xl border border-white/5"></div>
           <div className="bg-white/5 h-40 rounded-3xl border border-white/5"></div>
        </div>
      </div>
    </div>
  );
}

export default DetectSeizureSkeleton;
