
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D4A30] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Brand Octagon Background */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-[800px] h-[800px] text-[#F7B955]">
          <path d="M35 0 L65 0 L90 30 L90 70 L65 100 L35 100 L10 70 L10 30 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 flex items-center justify-center shrink-0 drop-shadow-[0_4px_12px_rgba(247,185,85,0.4)]">
                <svg viewBox="0 0 100 100" className="w-[32px] h-[40px]">
                  <path 
                    d="M35 0 L65 0 L90 30 L90 70 L65 100 L35 100 L10 70 L10 30 Z" 
                    fill="#F7B955" 
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold tracking-tight leading-none">lifewooD</span>
                </div>
                <span className="text-[8px] font-bold text-slate-400 tracking-tight leading-none mt-1">
                  Powered by: Lifewood Philippines
                </span>
              </div>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed font-medium">
              A legacy of precision in data engineering. Powering the next generation of artificial intelligence through ethical, high-fidelity human insight.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'Twitter', 'Facebook', 'YouTube'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#F7B955] hover:text-[#0D4A30] transition-all group">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-white group-hover:bg-[#0D4A30] rounded-sm transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-[11px] mb-8 text-[#F7B955]">Capability Grid</h4>
            <ul className="space-y-4 text-slate-400 font-medium text-sm">
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">Strategic Data Collection</a></li>
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">Human-in-the-Loop Annotation</a></li>
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">Visual Intelligence Ops</a></li>
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">Linguistic Data Training</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-[11px] mb-8 text-[#F7B955]">The Enterprise</h4>
            <ul className="space-y-4 text-slate-400 font-medium text-sm">
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">The Lifewood Way</a></li>
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">Global Delivery Network</a></li>
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">Social Responsibility</a></li>
              <li><a href="#" className="hover:text-[#F7B955] transition-colors">Career Pathways</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-[11px] mb-8 text-[#F7B955]">Global Presence</h4>
            <ul className="space-y-6 text-slate-400 font-medium text-sm">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#F7B955] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>intelligence@lifewood.com</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#F7B955] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>HQ - 1 Marina Boulevard,<br/>Singapore 018989</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
          <p>© 2024 Lifewood Data Solutions. Precision Guaranteed.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#F7B955] transition-colors">Data Privacy</a>
            <a href="#" className="hover:text-[#F7B955] transition-colors">Ethics Protocol</a>
            <a href="#" className="hover:text-[#F7B955] transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
