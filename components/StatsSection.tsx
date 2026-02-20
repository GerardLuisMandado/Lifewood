import React, { useState } from 'react';

type StatItem = {
  id: number;
  title: string;
  content: string;
  panelTitle: string;
  statValue: string;
  statLabel: string;
};

const StatsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(4);

  const items: StatItem[] = [
    {
      id: 1,
      title: '40+ Global Delivery Centers',
      content:
        'Our global hub network enables secure, reliable, and scalable delivery for enterprise AI data workflows.',
      panelTitle: 'Global Delivery Footprint',
      statValue: '40+',
      statLabel: 'Delivery Centers'
    },
    {
      id: 2,
      title: '30+ Countries Across All Continents',
      content:
        'Lifewood teams operate across regions with local context, ensuring cultural and linguistic relevance in data.',
      panelTitle: 'Worldwide Country Coverage',
      statValue: '30+',
      statLabel: 'Countries'
    },
    {
      id: 3,
      title: '50+ Language Capabilities and Dialects',
      content:
        'We deliver multilingual data collection, annotation, and quality assurance across diverse language variants.',
      panelTitle: 'Language Intelligence',
      statValue: '50+',
      statLabel: 'Languages & Dialects'
    },
    {
      id: 4,
      title: '56,000+ Global Online Resources',
      content:
        'With 56,788 specialists worldwide, Lifewood scales data collection, annotation, and quality assurance with 24/7 operational coverage.',
      panelTitle: 'Omni-Channel Workforce',
      statValue: '56K+',
      statLabel: 'Validated Experts'
    }
  ];

  const activeItem = items.find((item) => item.id === activeId) ?? items[items.length - 1];
  const baseBoxStyles: Record<number, string> = {
    1: 'bg-[#FCFBF7]',
    2: 'bg-[#FDF6E9]',
    3: 'bg-[#F6FAF8]',
    4: 'bg-[#F7FAFD]'
  };

  return (
    <section className="mt-20">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                className={`relative rounded-2xl border overflow-hidden transition-all duration-300 ${
                  isActive
                    ? 'border-[#D4AF37] bg-[#012620] shadow-[0_12px_24px_rgba(1,38,32,0.18)]'
                    : `border-slate-200 ${baseBoxStyles[item.id]} hover:border-[#D4AF37] hover:bg-[#012620] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(1,38,32,0.14)]`
                }`}
              >
                <span
                  className={`absolute left-0 top-0 h-full w-1 transition-colors ${
                    isActive ? 'bg-[#D4AF37]' : 'bg-transparent group-hover:bg-[#D4AF37]/70'
                  }`}
                />
                <button
                  onClick={() => setActiveId(item.id)}
                  className="w-full h-[113px] px-6 py-5 flex items-center justify-between text-left group"
                >
                  <span className={`text-lg md:text-2xl font-black uppercase tracking-tight transition-colors ${isActive ? 'text-white' : 'text-[#5B7088] group-hover:text-white'}`}>
                    {item.title}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'bg-[#F7B955] text-[#012620] shadow-[0_2px_8px_rgba(212,175,55,0.35)]'
                        : 'bg-slate-100 text-[#7D8CA0] group-hover:bg-[#F7B955] group-hover:text-[#012620] group-hover:scale-105'
                    }`}
                  >
                    <svg className={`w-4 h-4 transition-transform ${isActive ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-[#012620] to-[#004438] rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden shadow-2xl lg:h-[500px]">
          <div className="absolute top-8 right-8 opacity-20">
            <svg viewBox="0 0 100 100" className="w-24 h-24 text-[#D4AF37]">
              <path d="M30 0 L70 0 L100 30 L100 70 L70 100 L30 100 L0 70 L0 30 Z" fill="currentColor" />
            </svg>
          </div>
          <div key={activeItem.id} className="relative z-10 animate-in fade-in duration-300 h-full flex flex-col">
            <div className="w-10 h-1 bg-[#D4AF37] rounded-full mb-6" />
            <h3 className="text-4xl md:text-5xl font-black uppercase leading-[0.95] mb-5">
              {activeItem.panelTitle}
            </h3>
            <p className="text-white/90 text-lg md:text-xl font-medium leading-[1.25] mb-6">
              {activeItem.content}
            </p>
            <div className="grid grid-cols-2 gap-10 mt-auto">
              <div>
                <p className="text-5xl font-black text-[#F7B955] mb-1">{activeItem.statValue}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-black">{activeItem.statLabel}</p>
              </div>
              <div>
                <p className="text-5xl font-black text-[#F7B955] mb-1">24/7</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-black">Ops Reliability</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
