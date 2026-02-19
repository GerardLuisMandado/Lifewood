
import React from 'react';

const Offices: React.FC = () => {
  return (
    <section className="bg-white min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-6xl md:text-7xl font-black text-[#012620] leading-none uppercase tracking-tighter">
            Largest Global Data Collection<br/>Resources Distribution
          </h1>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 items-start">
          {/* Map Container */}
          <div className="lg:col-span-3 bg-slate-50 rounded-[2.5rem] overflow-hidden relative shadow-2xl border border-slate-200 h-[650px]">
            {/* Mock Map Background */}
            <div className="absolute inset-0 opacity-40" style={{
              backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/e/ec/World_Map_Blank.svg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'sepia(0.2) contrast(1.1)'
            }} />
            
            {/* Map Pins */}
            {[
              { t: '15%', l: '35%' }, { t: '25%', l: '42%' }, { t: '35%', l: '38%' }, 
              { t: '45%', l: '48%' }, { t: '48%', l: '55%' }, { t: '42%', l: '15%' },
              { t: '55%', l: '25%' }, { t: '52%', l: '32%' }, { t: '46%', l: '60%' },
              { t: '50%', l: '65%' }, { t: '58%', l: '62%' }, { t: '65%', l: '68%' },
              { t: '58%', l: '85%' }, { t: '65%', l: '58%' }, { t: '75%', l: '45%' },
              { t: '45%', l: '75%' }, { t: '30%', l: '80%' }
            ].map((pin, i) => (
              <div key={i} className="absolute w-8 h-8 -translate-x-1/2 -translate-y-full animate-bounce" style={{ top: pin.t, left: pin.l, animationDelay: `${i * 0.1}s` }}>
                <svg className="w-full h-full text-[#F7B955] drop-shadow-md" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
            ))}

            {/* Map Controls Mockup */}
            <div className="absolute top-6 left-6 flex flex-col gap-2">
              <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center font-bold text-lg text-slate-400 border border-slate-100">+</button>
              <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center font-bold text-lg text-slate-400 border border-slate-100">-</button>
            </div>
            
            <div className="absolute top-6 right-6 flex flex-col gap-2">
               <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center border border-slate-100">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" strokeWidth="2.5"/></svg>
               </button>
               <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center border border-slate-100">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeWidth="2.5"/></svg>
               </button>
            </div>

            <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-1 rounded text-[10px] text-slate-500 font-bold border border-white/20">
              Leaflet | © OpenStreetMap contributors
            </div>
          </div>

          {/* Stats Sidebar */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-center mb-4">
              <div className="relative group cursor-pointer">
                <div className="w-24 h-24 rounded-full border-2 border-slate-100 flex items-center justify-center p-2 relative">
                  <div className="w-full h-full bg-[#F7B955] rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full shadow-lg" />
                  </div>
                  {/* Decorative text ring mock */}
                  <div className="absolute inset-0 animate-spin-slow pointer-events-none">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                      <text className="text-[10px] font-black uppercase tracking-widest fill-slate-400">
                        <textPath xlinkHref="#circlePath">be amazed • be amazed • be amazed •</textPath>
                      </text>
                    </svg>
                  </div>
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-[#F7B955]">
                  <svg className="w-4 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m0 0l-4-4m4 4l4-4" strokeWidth="2.5"/></svg>
                </div>
              </div>
            </div>

            <div className="bg-[#F7B955] p-12 rounded-[2.5rem] shadow-2xl space-y-12">
              <div className="space-y-2">
                <h2 className="text-5xl font-black text-[#012620]">56,788</h2>
                <p className="text-sm font-black text-[#012620]/60 uppercase tracking-widest">Online Resources</p>
                
                {/* Embedded start call button inside stats as shown in ref */}
                <div className="pt-6">
                  <button className="bg-black text-white px-6 py-2.5 rounded-full flex items-center gap-3 hover:scale-105 transition-transform group">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.69.59 1 1 0 011 1V20a1 1 0 01-1 1A19 19 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.69 1 1 0 01-.27 1.11l-2.2 2.2z"/></svg>
                    <span className="text-[10px] font-black uppercase tracking-widest">Start a call</span>
                  </button>
                  <p className="text-[8px] font-bold text-[#012620]/40 mt-2 uppercase tracking-tight">Powered by ElevenLabs Agents</p>
                </div>
              </div>

              <div className="h-px bg-[#012620]/10" />

              <div className="space-y-2">
                <h2 className="text-5xl font-black text-[#012620]">30 +</h2>
                <p className="text-sm font-black text-[#012620]/60 uppercase tracking-widest">Countries</p>
              </div>

              <div className="h-px bg-[#012620]/10" />

              <div className="space-y-2">
                <h2 className="text-5xl font-black text-[#012620]">40 +</h2>
                <p className="text-sm font-black text-[#012620]/60 uppercase tracking-widest">Centers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offices;
