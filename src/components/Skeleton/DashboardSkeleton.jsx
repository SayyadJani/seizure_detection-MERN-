function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="h-10 w-64 bg-white/5 rounded-2xl mb-12"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white/5 p-8 rounded-2xl border border-white/5 h-40">
            <div className="h-10 w-10 bg-white/10 rounded-xl mb-6"></div>
            <div className="h-4 w-24 bg-white/10 rounded-full mb-3"></div>
            <div className="h-6 w-32 bg-white/10 rounded-full"></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white/5 rounded-3xl h-[300px] border border-white/5"></div>
         <div className="bg-white/5 rounded-3xl h-[300px] border border-white/5"></div>
      </div>
    </div>
  );
}

export default DashboardSkeleton;
