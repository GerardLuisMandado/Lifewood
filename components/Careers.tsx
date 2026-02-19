
import React from 'react';

const Careers: React.FC = () => {
  const values = [
    'Collaborative', 'Innovative', 'Flexible', 'Supportive', 'Transparent', 'Engaging', 
    'Diverse', 'Purpose-driven', 'Balanced (work-life balance)', 'Trustworthy', 'Professional', 'Reliable'
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h1 className="text-8xl font-black text-[#012620] uppercase tracking-tighter leading-none mb-12">
              Careers in<br/>Lifewood
            </h1>
            <button className="bg-[#F7B955] hover:bg-[#D4AF37] text-[#012620] px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all group shadow-xl">
              Join Us
              <div className="w-8 h-8 rounded-full bg-[#012620] flex items-center justify-center transition-transform group-hover:translate-x-1">
                 <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2.5"/></svg>
              </div>
            </button>
          </div>
          <div className="pt-12">
            <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-md">
              Innovation, adaptability and the rapid development of new services separates companies that constantly deliver at the highest level from their competitors.
            </p>
            <div className="mt-12 flex items-center gap-4">
               <button className="bg-white text-black px-6 py-2.5 rounded-full flex items-center gap-3 border border-slate-200 shadow-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.69.59 1 1 0 011 1V20a1 1 0 01-1 1A19 19 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.69 1 1 0 01-.27 1.11l-2.2 2.2z"/></svg>
                  <span className="text-[10px] font-black uppercase tracking-widest">Start a call</span>
               </button>
               <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Powered by ElevenLabs Agents</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Image Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[600px] border border-slate-100">
           <img 
             src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
             alt="Growing teams" 
           />
        </div>
      </section>

      {/* Growing Teams Section */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-6xl font-black text-[#012620] uppercase tracking-tighter leading-tight mb-8">
          It means motivating<br/>and growing teams
        </h2>
        <p className="text-xl text-slate-500 font-medium leading-relaxed mb-20 max-w-2xl mx-auto">
          Teams that can initiate and learn on the run in order to deliver evolving technologies and targets. It's a big challenge, but innovation, especially across borders, has never been the easy path.
        </p>

        {/* Value Cloud */}
        <div className="flex flex-wrap justify-center gap-4 mb-32">
          {values.map((val, i) => (
            <span 
              key={i} 
              className="bg-[#FCFBF7] text-[#012620] px-6 py-3 rounded-full text-sm font-bold border border-slate-200 shadow-sm hover:bg-[#F7B955] transition-colors cursor-default"
            >
              {val}
            </span>
          ))}
        </div>

        {/* Final CTA */}
        <p className="text-3xl text-slate-800 font-medium leading-relaxed max-w-4xl mx-auto">
          If you're looking to turn the page on a new chapter in your career make contact with us today. At Lifewood, the adventure is always before you, it's why we've been described as <span className="text-[#F7B955] font-black italic">"always on, never off."</span>
        </p>
      </section>
    </div>
  );
};

export default Careers;
