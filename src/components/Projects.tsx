import { motion } from "motion/react";
import { ExternalLink, Database, Activity } from "lucide-react";
import { Project } from "../types";

const SPACE_PROJECTS: Project[] = [
  {
    title: "Dual Video Segmentation U-Net",
    description: "Real-time semantic segmentation rendering using hybrid U-Net and F8CN architecture for ultra-high precision video analysis.",
    tags: ["U-Net", "PyTorch", "Gradio"],
    link: "https://huggingface.co/spaces/piopanjaitan/Segmentation_Unet_and_F8CN",
    updated: "Running",
  },
  {
    title: "YOLO11 People Tracking",
    description: "Advanced social observation monitoring system using YOLOv11 for high-fidelity person detection and path tracking.",
    tags: ["YOLOv11", "OpenCV", "Gradio"],
    link: "https://huggingface.co/spaces/piopanjaitan/people-tracking-yolo11",
    updated: "V1.2",
  },
  {
    title: "YOLO11 vs Faster R-CNN",
    description: "Comparative visualization benchmarking one-stage vs two-stage detectors in diverse lighting conditions.",
    tags: ["Torchvision", "Benchmarks", "Gradio"],
    link: "https://huggingface.co/spaces/piopanjaitan/people_tracking_yolo11_and_faster_rcnn",
    updated: "Active",
  },
  {
    title: "Face Recognition Analyzer",
    description: "Multi-task specialized GoogLeNet model for parsing facial micro-expressions and demographic attributes.",
    tags: ["GoogLeNet", "CNN", "Gradio"],
    link: "https://huggingface.co/spaces/piopanjaitan/Multitask_GooLeNet",
    updated: "Stable",
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-12 py-12 flex-grow flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Featured Hugging Face Spaces</h3>
        <div className="h-[1px] flex-grow mx-6 bg-white/10" />
        <a 
          href="https://huggingface.co/piopanjaitan" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow pb-12">
        {SPACE_PROJECTS.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className={`group relative bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:bg-white/[0.08] ${
              index === 0 ? "hover:border-indigo-500/50" : index === 1 ? "hover:border-purple-500/50" : index === 2 ? "hover:border-pink-500/50" : "hover:border-indigo-500/50"
            }`}
          >
            <div className="absolute top-0 right-0 p-4">
              <div className="text-[9px] py-0.5 px-1.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold tracking-widest uppercase">
                {project.updated}
              </div>
            </div>
            
            <div>
              <div className="mb-4 text-indigo-400/50 group-hover:text-indigo-400 transition-colors">
                {index % 2 === 0 ? <Activity className="w-5 h-5" /> : <Database className="w-5 h-5" />}
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">
                {project.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[90%]">
                {project.description}
              </p>
            </div>

            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[9px] px-2 py-1 bg-white/5 rounded text-slate-400 border border-white/5 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0 p-2 rounded-full bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
              >
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}

        {/* View All Card */}
        <a 
          href="https://huggingface.co/piopanjaitan" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-indigo-600/5 border border-dashed border-indigo-500/30 rounded-2xl flex flex-col items-center justify-center text-center p-6 hover:bg-indigo-600/10 transition-colors group"
        >
          <p className="text-indigo-300 text-sm font-medium mb-3 group-hover:scale-110 transition-transform">View more on Hugging Face</p>
          <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <ExternalLink className="w-4 h-4" />
          </div>
          <p className="text-[10px] text-indigo-400/60 mt-4 uppercase tracking-[0.2em] font-bold">12 Total Repositories</p>
        </a>
      </div>
    </section>
  );
}

function ChevronRight(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
