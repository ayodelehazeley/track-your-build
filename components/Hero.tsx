import { ArrowRight, Drill } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center bg-[#050505] overflow-hidden border-b border-white/5">
      {/* 1. Background Technical Pattern (Grid) */}
      <div 
        className="absolute inset-0 opacity-[0.15]" 
        style={{ 
          backgroundImage: `radial-gradient(#FFD700 0.5px, transparent 0.5px)`, 
          backgroundSize: '30px 30px' 
        }}
      ></div>

      {/* 2. Abstract "Structural" Line Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full border-l border-white/5 skew-x-[-20deg] translate-x-32 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-64 border-t border-r border-[#FFD700]/20 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl">
          {/* Tagline with "Scanning" effect */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-[1px] bg-[#FFD700]"></span>
            <span className="text-[#FFD700] font-mono text-xs tracking-[0.3em] uppercase animate-pulse">
              System Active: Geospatial Intelligence
            </span>
          </div>

          <h1 className="text-6xl md:text-[100px] font-black leading-[0.9] tracking-tighter uppercase italic mb-8">
            WE TRACK. <br />
            <span className="text-[#FFD700] drop-shadow-[4px_4px_0px_rgba(255,215,0,0.1)]">
              YOU BUILD.
            </span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end gap-8">
            <p className="text-xl text-gray-400 max-w-md font-light leading-relaxed border-l-2 border-gray-800 pl-6">
              Africa’s leading drone-enabled engineering company. We provide 
              <span className="text-white"> precision monitoring</span> for large-scale 
              infrastructure and capital projects.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://app.trackyourbuild.com"
                className="group relative inline-flex items-center gap-3 bg-[#FFD700] text-black px-8 py-4 font-black uppercase tracking-widest overflow-hidden transition-all hover:pr-12"
              >
                <span className="relative z-10">Monitor Project</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform" size={20} />
                {/* Button Hover Shine */}
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </a>
              
              <button className="px-8 py-4 border border-white/20 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
                Capability Statement
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom HUD Detail */}
      <div className="absolute bottom-12 right-12 hidden lg:block font-mono text-[10px] text-gray-600 space-y-1 uppercase tracking-tighter text-right">
        <p>Lat: 8.484° N // Lon: 13.234° W</p>
        <p>Status: Monitoring Active</p>
        <p>© 2024 Track Your Build</p>
      </div>
    </section>
  );
}