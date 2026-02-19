
import React from 'react';

const PartnerLogos: React.FC = () => {
  const partners = [
    { name: 'BYU Pathway', logo: 'BYU' },
    { name: 'Ancestry', logo: 'ancestry' },
    { name: 'FamilySearch', logo: 'FamilySearch' },
    { name: 'Google Cloud', logo: 'Google' },
    { name: 'AWS', logo: 'AWS' }
  ];

  return (
    <section className="py-20 border-y border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-slate-400 text-xs font-black uppercase tracking-[0.3em] mb-12">Empowering Global Innovators</p>
        <div className="overflow-hidden w-full">
          <div
            className="flex items-center gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700 animate-marquee whitespace-nowrap"
            style={{ animation: 'marquee 18s linear infinite' }}
          >
            {partners.concat(partners).map((p, idx) => (
              <div
                key={p.name + idx}
                className="text-3xl font-black text-[#012620] tracking-tighter hover:text-[#D4AF37] transition-colors cursor-default select-none uppercase px-8"
              >
                {p.name}
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            will-change: transform;
            min-width: 200%;
          }
        `}</style>
      </div>
    </section>
  );
};

export default PartnerLogos;
