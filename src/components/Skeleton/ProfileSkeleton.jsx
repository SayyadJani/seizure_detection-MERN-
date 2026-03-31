function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-12 max-w-4xl">
      <div className="flex items-center gap-4 border-b border-white/5 pb-8">
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5"></div>
        <div>
          <div className="h-10 w-64 bg-white/5 rounded-2xl mb-3"></div>
          <div className="h-4 w-48 bg-white/5 rounded-full"></div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white/5 p-10 text-center relative overflow-hidden rounded-3xl h-80 border border-white/5">
            <div className="w-32 h-32 mx-auto rounded-full bg-white/10 mb-8"></div>
            <div className="h-8 w-40 bg-white/10 rounded-full mx-auto mb-4"></div>
            <div className="h-4 w-24 bg-white/10 rounded-full mx-auto"></div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white/5 p-10 h-64 rounded-3xl border border-white/5 overflow-hidden">
              <div className="h-4 w-32 bg-white/10 rounded-full mb-10 text-xs font-bold uppercase tracking-[0.2em]">Personal Information</div>
              <div className="grid sm:grid-cols-2 gap-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-4">
                    <div className="h-2 w-16 bg-white/10 rounded-full mb-3"></div>
                    <div className="h-4 w-32 bg-white/10 rounded-full"></div>
                  </div>
                ))}
              </div>
           </div>
           <div className="bg-white/5 h-24 rounded-3xl border border-white/5"></div>
        </div>
      </div>
    </div>
  );
}

export default ProfileSkeleton;
