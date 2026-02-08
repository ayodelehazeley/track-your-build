interface SectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  index?: string; // This fixes the TypeScript error 2322
}

export default function Section({ title, subtitle, children, index }: SectionProps) {
  return (
    <section className="py-24 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column: Heading & Index */}
          <div className="lg:w-1/3">
            <div className="flex items-center gap-4 mb-4">
              {index && (
                <span className="text-[#FFD700] font-mono text-sm tracking-tighter">
                  {index} //
                </span>
              )}
              {subtitle && (
                <span className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">
                  {subtitle}
                </span>
              )}
            </div>
            <h2 className="text-4xl font-black uppercase leading-none text-white italic">
              {title}<span className="text-[#FFD700]">.</span>
            </h2>
            {/* The "Fluor" Industrial Line */}
            <div className="w-12 h-1 bg-[#FFD700] mt-6"></div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:w-2/3 text-gray-300 text-lg leading-relaxed font-light border-l border-white/5 pl-8 lg:pl-16">
            {children}
          </div>
          
        </div>
      </div>
    </section>
  );
}