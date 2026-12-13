import Link from 'next/link';
import { Bell, LogOut } from 'lucide-react';

export function CandidateDashboardHeader() {
  return (
    <header className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 h-16 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3">
        <div className="size-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-[1px] shadow-lg shadow-cyan-500/20">
          <div className="w-full h-full bg-[#0B0F17] rounded-[11px] flex items-center justify-center font-bold text-cyan-400 text-xs">BX</div>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-bold text-white tracking-tight">Bexis</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-400 font-semibold">Candidate</span>
        </div>
      </Link>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800 transition-colors">
          <Bell className="size-4" />
          <span className="absolute top-1.5 right-1.5 size-2 bg-cyan-400 rounded-full animate-ping" />
          <span className="absolute top-1.5 right-1.5 size-2 bg-cyan-400 rounded-full" />
        </button>
        <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
          <div className="size-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs flex items-center justify-center shadow-md">AR</div>
          <div className="hidden sm:block">
            <div className="text-xs font-bold text-white leading-none">Alex Rivera</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Senior Product Manager</div>
          </div>
        </div>
        <Link href="/" className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-900 transition-colors" title="Log Out">
          <LogOut className="size-4" />
        </Link>
      </div>
    </header>
  );
}
