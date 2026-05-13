import { motion } from "motion/react";

export function Timeline() {
  const experiences = [
    {
      title: "Vision Systems Research",
      org: "AI/ML Development",
      period: "2023 - 2024",
      description: "Optimizing YOLO architectures for edge deployment and real-time inference across diverse environments."
    },
    {
      title: "Segmentation Architect",
      org: "Visual Intelligence Unit",
      period: "2023",
      description: "Developing pixel-precise semantic segmentation models using U-Net variations for high-stakes visual analysis."
    },
    {
      title: "ML Foundations",
      org: "Academic Excellence",
      period: "2020 - 2023",
      description: "Establishing strong core in mathematical modeling, computational theory, and neural network optimization."
    }
  ];

  return (
    <section id="about" className="px-12 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/2">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">Technical Trajectory</h3>
          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-white/5"
              >
                <div className="absolute left-0 top-1.5 -translate-x-1/2 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                <span className="text-[10px] font-mono text-indigo-400 mb-2 block uppercase tracking-widest">
                  {exp.period}
                </span>
                <h4 className="text-lg font-bold text-white mb-1">{exp.title}</h4>
                <p className="text-xs text-slate-500 mb-3">{exp.org}</p>
                <p className="text-sm text-slate-400 leading-relaxed max-w-md">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="glass rounded-2xl p-8 relative overflow-hidden h-full flex flex-col justify-center">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-[60px]" />
            <h3 className="text-2xl font-bold text-white mb-6">Synergy of <span className="italic font-serif text-indigo-300">Code</span> & <span className="italic font-serif text-purple-300">Cognition</span></h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              My approach focuses on creating systems that don't just calculate, but perceive. By leveraging state-of-the-art computer vision models, I build bridges between complex neural architectures and real-world utility.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xl font-bold text-white mb-1">0.1s</div>
                <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Inference Speed</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xl font-bold text-white mb-1">98%</div>
                <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Model Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
