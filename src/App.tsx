import { Sidebar } from "./components/Sidebar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Timeline } from "./components/Timeline";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="flex h-screen w-full bg-bg-main text-slate-200 overflow-hidden">
      {/* Fixed Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <main className="flex-grow flex flex-col relative overflow-y-auto overflow-x-hidden scroll-smooth">
        {/* Background Atmosphere */}
        <div className="fixed inset-y-0 right-0 w-full lg:w-[calc(100%-20rem)] z-[-1] pointer-events-none opacity-50">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-brand-secondary/10 rounded-full blur-[100px]" />
        </div>

        <Hero />
        <Timeline />
        <Projects />
        
        <Footer />
      </main>
    </div>
  );
}

