
import React from 'react';

const InternalNews: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Header Indicator */}
        <div className="flex items-center gap-2 mb-8">
          <div className="flex -space-x-1">
            <div className="w-3 h-3 rounded-full bg-black" />
            <div className="w-3 h-3 rounded-full bg-slate-300" />
          </div>
          <div className="h-px w-24 bg-slate-200" />
        </div>

        {/* Content Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <div>
            <h1 className="text-7xl font-black text-[#012620] uppercase tracking-tighter leading-none mb-4">
              Rootstech 2026
            </h1>
            <p className="text-xl text-slate-400 font-medium">Coming Soon!</p>
            <div className="mt-8">
              <button className="bg-[#F7B955] hover:bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all">
                Contact Us
                <div className="w-6 h-6 rounded-full bg-[#012620] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M7 17l9.2-9.2M17 17V7H7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
            </div>
          </div>
          
          <div className="relative">
            <button className="bg-black text-white px-6 py-2.5 rounded-full flex items-center gap-3 shadow-lg hover:scale-105 transition-transform group">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.69.59 1 1 0 011 1V20a1 1 0 01-1 1A19 19 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.69 1 1 0 01-.27 1.11l-2.2 2.2z"/>
              </svg>
              <span className="text-[10px] font-black uppercase tracking-widest">Start a call</span>
            </button>
            <p className="text-[8px] font-bold text-slate-400 mt-2 uppercase tracking-widest text-center">Powered by ElevenLabs Agents</p>
          </div>
        </div>

        {/* Video Player Container */}
        <div className="max-w-[1000px] mx-auto">
          <div className="bg-[#F8F9FA] rounded-[3rem] p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 group relative overflow-hidden">
            <div className="aspect-[16/9] rounded-[2rem] overflow-hidden relative shadow-2xl border border-white/40">
              <img 
                src="https://images.unsplash.com/photo-1518014521743-157640c4900a?auto=format&fit=crop&q=80&w=1200" 
                alt="Rootstech Content Preview" 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-[#012620] fill-current ml-1" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </button>
              </div>
              
              {/* Logo Overlay on Video */}
              <div className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/20">
                <div className="w-3 h-3 bg-[#F7B955] rounded-sm rotate-45" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Lifewood</span>
              </div>
            </div>
            
            {/* Background Texture on Card */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#012620 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </div>
        </div>
      </section>

      {/* Decorative Brand Text */}
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl font-black text-[#012620] uppercase tracking-tighter leading-tight opacity-80">
          Reconnecting human lineage<br/>through digital precision.
        </h2>
      </div>
    </div>
  );
};

export default InternalNews;
