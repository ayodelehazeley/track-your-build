import Section from "@/components/Section";
import { 
  Map, 
  PenTool, 
  HardHat, 
  Box, 
  Leaf, 
  Mountain, 
  Plane 
} from "lucide-react";

const services = [
  { name: "Surveying & Mapping", icon: Map, code: "GIS-01" },
  { name: "CAD & Drafting", icon: PenTool, code: "ENG-02" },
  { name: "Civil Engineering", icon: HardHat, code: "STR-03" },
  { name: "BIM & Laser Scanning", icon: Box, code: "BIM-04" },
  { name: "ESIA Services", icon: Leaf, code: "ENV-05" },
  { name: "Geotechnical Services", icon: Mountain, code: "GEO-06" },
  { name: "Drone-Based Monitoring", icon: Plane, code: "DRN-07" },
];

export default function Services() {
  return (
    <Section title="Capabilities" subtitle="Our Expertise" index="05">
      <div className="grid gap-px bg-white/5 md:grid-cols-2 lg:grid-cols-3 border border-white/5">
        {services.map((service, i) => (
          <div
            key={i}
            className="group relative bg-black p-10 transition-all duration-500 hover:bg-[#111]"
          >
            {/* The "Scanning" Line Effect */}
            <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#FFD700] transition-all duration-500 group-hover:w-full"></div>
            
            <div className="mb-8 flex justify-between items-start">
              <div className="p-3 border border-white/10 group-hover:border-[#FFD700]/50 transition-colors">
                <service.icon size={24} className="text-gray-500 group-hover:text-[#FFD700] transition-colors" />
              </div>
              <span className="text-[10px] font-mono text-gray-700 tracking-tighter">
                {service.code}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white uppercase tracking-tight leading-tight mb-4">
              {service.name}
            </h3>
            
            <p className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">
              Industrial grade solutions optimized for precision and regulatory compliance in African infrastructure.
            </p>

            {/* Technical Corner Detail */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="w-2 h-2 bg-[#FFD700]"></div>
            </div>
          </div>
        ))}
        
        {/* Contact/CTA Tile */}
        <div className="bg-[#FFD700] p-10 flex flex-col justify-center items-center text-center">
            <p className="text-black font-black uppercase text-lg leading-tight">
                Need a Custom Solution?
            </p>
            <button className="mt-4 px-6 py-2 border-2 border-black text-black font-bold uppercase text-xs hover:bg-black hover:text-[#FFD700] transition-all">
                Download Catalog
            </button>
        </div>
      </div>
    </Section>
  );
}