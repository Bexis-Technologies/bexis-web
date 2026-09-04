export function CandidateProfileCard() {
  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
      <div className="flex items-center gap-3">
        <div className="size-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-extrabold text-base flex items-center justify-center shadow-lg">AR</div>
        <div>
          <h3 className="text-base font-bold text-white">Alex Rivera</h3>
          <p className="text-xs text-cyan-400 font-medium">Senior Product Manager</p>
        </div>
      </div>
      <div className="space-y-2 pt-2 border-t border-slate-800/80">
        <div className="flex justify-between text-xs">
          <span className="text-slate-400">Profile Completeness</span>
          <span className="text-cyan-400 font-semibold">88%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: '88%' }} />
        </div>
      </div>
      <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400 font-medium">
        <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Actively Looking for Roles</span>
      </div>
    </div>
  );
}
