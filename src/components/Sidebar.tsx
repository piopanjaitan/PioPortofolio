import { motion } from "motion/react";
import { Linkedin, Brain, Mail, ChevronRight } from "lucide-react";

export function Sidebar() {
  const focusAreas = [
    { name: "Computer Vision", color: "bg-indigo-500" },
    { name: "Deep Learning", color: "bg-purple-500" },
    { name: "Model Deployment", color: "bg-pink-500" }
  ];

  return (
    <aside className="w-80 h-full border-r border-white/10 bg-black/20 flex flex-col p-8 overflow-y-auto">
      <div className="mb-8">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 shadow-2xl shadow-indigo-500/20 mb-6">
          <div className="w-full h-full rounded-xl bg-bg-main flex items-center justify-center text-3xl font-bold italic font-serif">
            PP
          </div>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white mb-1">Pio Panjaitan</h1>
        <p className="text-indigo-400 font-medium text-sm">Machine Learning Engineer</p>
      </div>

      <nav className="flex-grow space-y-8">
        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-3">Core Focus</p>
          <ul className="space-y-3">
            {focusAreas.map((area) => (
              <li key={area.name} className="flex items-center gap-3 text-sm group cursor-default">
                <div className={`w-1.5 h-1.5 rounded-full ${area.color} group-hover:shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all`} />
                <span className="text-slate-300 group-hover:text-white transition-colors">{area.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Profiles</p>
          <div className="grid grid-cols-1 gap-2">
            <a 
              href="https://www.linkedin.com/in/piopanjaitan/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="sidebar-link group"
            >
              <div className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-medium">LinkedIn</span>
              </div>
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity" />
            </a>
            <a 
              href="https://huggingface.co/piopanjaitan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="sidebar-link group"
            >
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-medium">Hugging Face</span>
              </div>
              <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">Spaces</span>
            </a>
            <a 
              href="mailto:pio.panjaitan@gmail.com" 
              className="sidebar-link group"
            >
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-pink-400" />
                <span className="text-xs font-medium">Contact</span>
              </div>
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity" />
            </a>
          </div>
        </div>
      </nav>

      <div className="mt-8 p-4 rounded-xl bg-gradient-to-tr from-indigo-900/40 to-transparent border border-indigo-500/20">
        <p className="text-xs text-indigo-200 leading-relaxed italic">
          "Building visual intelligence that translates raw data into meaningful atmosphere."
        </p>
      </div>
    </aside>
  );
}
