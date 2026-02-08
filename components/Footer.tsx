import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 text-gray-400">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Identity */}
          <div className="space-y-6">
            <h3 className="text-white font-black text-2xl tracking-tighter">
              TRACK YOUR <span className="text-[#FFD700]">BUILD</span>
            </h3>
            <p className="text-sm leading-relaxed max-w-xs">
              Africa’s most trusted platform for construction monitoring and geospatial intelligence. 
              Delivering transparency through aerospace technology.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders could go here */}
              <div className="w-8 h-8 bg-white/5 border border-white/10 hover:border-[#FFD700] transition-colors cursor-pointer"></div>
              <div className="w-8 h-8 bg-white/5 border border-white/10 hover:border-[#FFD700] transition-colors cursor-pointer"></div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-6 border-l-2 border-[#FFD700] pl-3">
              Organization
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Our Solutions</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Safety & Compliance</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Project Portfolio</a></li>
              <li><a href="#" className="hover:text-[#FFD700] transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-6 border-l-2 border-[#FFD700] pl-3">
              Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#FFD700]" />
                <span>info@trackyourbuild.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#FFD700]" />
                <span>+232 (0)76 000 000</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#FFD700] shrink-0" />
                <span>Sierra Leone, Nigeria, Ghana, Senegal, The Gambia, Mauritius</span>
              </li>
            </ul>
          </div>

          {/* Monitoring Portal CTA */}
          <div className="bg-[#111] p-6 border border-white/5 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-16 h-16 bg-[#FFD700]/5 -rotate-45 translate-x-8 -translate-y-8"></div>
             <h4 className="text-white font-bold text-sm mb-4">CLIENT PORTAL</h4>
             <p className="text-xs mb-6 text-gray-500 italic">Access your real-time project monitoring dashboard.</p>
             <a
               href="https://app.trackyourbuild.com"
               className="flex items-center justify-between bg-[#FFD700] text-black px-4 py-2 text-xs font-black uppercase tracking-tighter group-hover:bg-yellow-400 transition-colors"
             >
               Login Now <ExternalLink size={14} />
             </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6 text-[10px] uppercase tracking-widest font-mono">
            <span className="text-gray-600">© {currentYear} TYB Global</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div className="text-[10px] font-mono text-gray-700">
             ISO 9001:2015 COMPLIANT // GEOSPATIAL DATA SECURED
          </div>
        </div>
      </div>
    </footer>
  );
}