
import React from 'react';

const TypeC: React.FC = () => {
  return (
    <div className="bg-[#FCFBF7]">
      <section className="max-w-7xl mx-auto px-6 py-12">
         <div className="flex items-center gap-2 mb-6">
          <div className="flex -space-x-1"><div className="w-3 h-3 rounded-full bg-black" /><div className="w-3 h-3 rounded-full bg-slate-300" /></div>
          <div className="h-px w-20 bg-slate-200" />
        </div>
        <div className="grid md:grid-cols-2 items-center gap-12 bg-[#F3EFDE] rounded-[3rem] p-16 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-7xl font-black text-[#012620] uppercase tracking-tighter mb-8 leading-none">Type C -<br/>Vertical LLM Data</h1>
            <p className="text-xl text-slate-700 font-medium leading-relaxed max-w-md mb-10">
              AI data solutions across specific industry verticals including autonomous driving data annotation, in-vehicle data collection and specialized data services for industry, enterprise or private LLM.
            </p>
            <button className="bg-[#F7B955] hover:bg-[#D4AF37] text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all group">
              Contact Us
              <div className="w-8 h-8 rounded-full bg-[#012620] flex items-center justify-center transition-transform group-hover:translate-x-1">
                 <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2.5"/></svg>
              </div>
            </button>
          </div>
          <div className="relative h-[400px]">
             <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-contain grayscale invert opacity-70" alt="Abstract shapes" />
             <div className="absolute bottom-4 right-4">
                <button className="bg-black text-white px-6 py-2.5 rounded-full flex items-center gap-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.69.59 1 1 0 011 1V20a1 1 0 01-1 1A19 19 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.69 1 1 0 01-.27 1.11l-2.2 2.2z"/></svg>
                  <span className="text-[10px] font-black uppercase tracking-widest">Start a call</span>
                </button>
             </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-xl text-slate-600 font-medium mb-24 max-w-4xl">
          Autonomous driving and Smart cockpit datasets for Driver Monitoring System. China Merchants Group: Enterprise-grade dataset for building "ShipGPT".
        </p>
        
        <div className="text-center mb-24">
          <h2 className="text-5xl font-black text-[#012620] uppercase tracking-tighter mb-4">2D, 3D & 4D Data for Autonomous Driving</h2>
          <p className="text-3xl text-slate-400 font-medium">The leading AI company in autonomous vehicle development</p>
        </div>

        <h2 className="text-4xl font-black text-[#012620] uppercase tracking-tighter mb-16">TYPE C: SOLUTIONS</h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl font-black text-[#012620] mb-6">Target</h3>
            <p className="text-slate-500 font-medium leading-relaxed mb-8">
              Annotate vehicles, pedestrians, and road objects with 2D & 3D techniques to enable accurate object detection for autonomous driving. Self-driving cars rely on precise visual training to detect, classify, and respond safely in real-world conditions.
            </p>
            <div className="flex flex-col gap-6">
               <div className="flex items-center gap-4 text-slate-800 font-black text-6xl">01 <span className="text-xs uppercase tracking-widest text-slate-400 mt-4">TARGET</span></div>
               <div className="flex items-center gap-4 text-slate-300 font-black text-6xl">02 <span className="text-xs uppercase tracking-widest text-slate-400 mt-4">SOLUTIONS</span></div>
               <div className="flex items-center gap-4 text-slate-300 font-black text-6xl">03 <span className="text-xs uppercase tracking-widest text-slate-400 mt-4">RESULTS</span></div>
            </div>
          </div>
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[450px]">
            <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Autonomous driving" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default TypeC;
