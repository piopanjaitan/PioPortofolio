export function Footer() {
  return (
    <footer className="h-12 border-t border-white/5 bg-black/40 flex items-center justify-between px-12 mt-auto">
      <div className="flex gap-8">
        <div className="flex items-center gap-2">
          <span className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold">Location:</span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-slate-300">Jakarta, ID</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold">Status:</span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-indigo-400">Available for Collab</span>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse transition-all shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
          <span className="text-[9px] uppercase tracking-[0.2em] text-slate-300 font-bold">System Online</span>
        </div>
        <div className="h-4 w-[1px] bg-white/10" />
        <span className="text-[9px] text-slate-500 font-mono">v2.4.0-stable</span>
      </div>
    </footer>
  );
}
