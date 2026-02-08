import Section from "@/components/Section";

const leaders = [
  {
    name: "Samuel Lahai Nonie",
    role: "CEO",
    bio: "Founder and CEO. Civil engineer and entrepreneur driving innovation, stakeholder engagement, and strategic growth.",
  },
  {
    name: "Denise Turay",
    role: "Director of Operations",
    bio: "Oversees project execution, field deployments, and operational excellence across all TYB projects.",
  },
];

export default function Leadership() {
  return (
    <Section title="Leadership" subtitle="Executive Team" index="04">
      <div className="grid gap-6 md:grid-cols-2">
        {leaders.map((leader, i) => (
          <div 
            key={i} 
            className="group relative bg-[#0A0A0A] border border-white/5 p-8 transition-all hover:border-[#FFD700]/30"
          >
            {/* The Industrial Accent: A vertical yellow line that grows on hover */}
            <div className="absolute left-0 top-0 w-[2px] h-full bg-gray-800 group-hover:bg-[#FFD700] transition-colors"></div>
            
            <div className="relative">
              <span className="text-[#FFD700] font-mono text-[10px] tracking-[0.2em] uppercase block mb-2">
                // {leader.role}
              </span>
              
              <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-4">
                {leader.name}
              </h3>
              
              <div className="h-[1px] w-12 bg-gray-800 mb-4 group-hover:w-full transition-all duration-500"></div>
              
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {leader.bio}
              </p>
              
              {/* Technical detail icon/decoration */}
              <div className="mt-6 flex justify-end">
                <div className="w-6 h-6 border-r border-b border-gray-700 group-hover:border-[#FFD700] transition-colors"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}