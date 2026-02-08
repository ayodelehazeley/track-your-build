// app/page.tsx
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Leadership from "@/components/Leadership"; // Adjusted path
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white selection:bg-[#FFD700] selection:text-black">
      <Hero />

      {/* Stats Bar (The Professional Touch) */}
      <div className="bg-[#111] border-y border-white/10 py-8">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Founded", val: "2017" },
            { label: "Countries", val: "6+" },
            { label: "Global Awards", val: "2" },
            { label: "Focus", val: "Geospatial" },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <p className="text-[#FFD700] text-3xl font-black">{stat.val}</p>
              <p className="text-gray-500 text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <Section title="About Us" subtitle="Identity" index="01">
        <p className="max-w-2xl mb-6">
          Track Your Build was founded to address one of Africa’s biggest challenges: 
          <span className="text-white font-medium"> a lack of transparency and accountability in infrastructure delivery.</span>
        </p>
        <p className="max-w-2xl">
          Today, we serve major capital projects across Sierra Leone, Nigeria, Ghana, 
          Senegal, The Gambia, and Mauritius.
        </p>
      </Section>

      <Section title="Mission & Vision" subtitle="Objectives" index="02">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h4 className="text-[#FFD700] font-bold uppercase text-sm mb-4 tracking-wider">The Mission</h4>
            <p className="text-sm">To bring clarity to construction through technology, innovation, and skilled expertise.</p>
          </div>
          <div>
            <h4 className="text-[#FFD700] font-bold uppercase text-sm mb-4 tracking-wider">The Vision</h4>
            <p className="text-sm">To become Africa’s most trusted platform for geospatial intelligence and sustainable infrastructure.</p>
          </div>
        </div>
      </Section>

      <Section title="Recognition" subtitle="Excellence" index="03">
        <div className="space-y-6">
          <div className="flex gap-4 items-start group">
            <div className="h-px w-8 bg-[#FFD700] mt-3 group-hover:w-12 transition-all"></div>
            <p>Top 10 Global Winner – <span className="text-white">G20 Infra-Challenge 2020</span></p>
          </div>
          <div className="flex gap-4 items-start group">
            <div className="h-px w-8 bg-[#FFD700] mt-3 group-hover:w-12 transition-all"></div>
            <p>Airbus BizLab Aerospace Accelerator – <span className="text-white">Alumnus</span></p>
          </div>
        </div>
      </Section>

      <Leadership />
      <Services />
      <Footer />
    </main>
  );
}