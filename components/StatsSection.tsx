
import React, { useState } from 'react';

const StatsSection: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(1);

  const accordions = [
    {
      id: 1,
      title: "30+ Countries Across All Continents",
      content: "Lifewood's global footprint spans 30+ countries and 40+ centers, enabling region-specific datasets that reflect cultural and linguistic diversity.",
      bg: "bg-[#FCFBF7]",
      border: "border-[#D4AF37]/20",
      accent: "text-[#D4AF37]"
    },
    {
      id: 2,
      title: "40+ Global Delivery Centers",
      content: "State-of-the-art facilities equipped with high-security infrastructure and redundant connectivity to ensure uninterrupted service delivery for our Fortune 500 clients.",
      bg: "bg-[#FCFBF7]",
      border: "border-[#D4AF37]/20",
      accent: "text-[#D4AF37]"
    }
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-stretch mt-20">
      <div className="space-y-6">
        {accordions.map((item) => (
          <div 
            key={item.id} 
            className={`rounded-2xl border transition-all duration-500 overflow-hidden ${activeAccordion === item.id ? item.bg + ' ' + item.border + ' shadow-xl' : 'bg-white border-slate-100'}`}
          >
            <button 
              onClick={() => setActiveAccordion(activeAccordion === item.id ? null : item.id)}
              className="w-full px-8 py-7 flex justify-between items-center text-left"
            >
              <span className={`text-lg font-black uppercase tracking-tight ${activeAccordion === item.id ? 'text-[#012620]' : 'text-slate-500'}`}>{item.title}</span>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeAccordion === item.id ? 'bg-[#012620] text-[#D4AF37] rotate-180' : 'bg-slate-50 text-slate-400'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            <div className={`px-8 transition-all duration-500 ease-in-out overflow-hidden ${activeAccordion === item.id ? 'max-h-96 pb-8' : 'max-h-0'}`}>
              <p className="text-slate-600 leading-relaxed font-medium">{item.content}</p>
              <button className={`mt-6 inline-flex items-center gap-2 font-black uppercase text-[10px] tracking-[0.2em] ${item.accent} hover:translate-x-1 transition-transform`}>
                Global Locations
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#012620] rounded-[2rem] p-12 text-white relative overflow-hidden flex flex-col justify-between shadow-2xl border border-[#D4AF37]/20">
        <div className="absolute top-0 right-0 p-8 opacity-20">
          <svg viewBox="0 0 100 100" className="w-32 h-32 text-[#D4AF37]">
            <path d="M30 0 L70 0 L100 30 L100 70 L70 100 L30 100 L0 70 L0 30 Z" fill="currentColor" />
          </svg>
        </div>
        
        <div className="relative z-10">
          <div className="w-12 h-1.5 bg-[#D4AF37] mb-8 rounded-full" />
          <h3 className="text-3xl font-black uppercase tracking-tight mb-6">Omni-Channel Workforce</h3>
          <p className="text-slate-300 text-lg leading-relaxed mb-12 font-medium">
            Deploying over 56,000 specialists globally, Lifewood creates a resilient bridge between diverse data requirements and scalable AI development.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-10 relative z-10">
          <div>
            <p className="text-4xl font-black text-[#D4AF37] mb-1">56K+</p>
            <p className="text-[10px] text-white opacity-60 uppercase font-black tracking-[0.2em]">Validated Experts</p>
          </div>
          <div>
            <p className="text-4xl font-black text-[#D4AF37] mb-1">24/7</p>
            <p className="text-[10px] text-white opacity-60 uppercase font-black tracking-[0.2em]">Ops Reliability</p>
          </div>
        </div>
        
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#D4AF37] opacity-5 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default StatsSection;
