
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#FCFBF7]">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#D4AF37 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
      
      {/* Decorative Gold Circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#D4AF37] to-transparent rounded-full blur-[120px] opacity-10 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#012620] rounded-full blur-[100px] opacity-5 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#012620]/5 border border-[#D4AF37]/30 text-[#012620] text-[10px] font-black uppercase tracking-[0.2em] mb-10">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
              Data Engineering at Global Scale
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#012620] leading-[0.95] mb-8 tracking-tighter">
              Fueling the world's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#B8860B] to-[#D4AF37]">Greatest AI</span> with human insight.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-xl leading-relaxed font-medium">
              We specialize in enterprise-grade data engineering and workforce management, delivering precision-annotated datasets for the industry's pioneers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#012620] hover:bg-[#023a31] text-white px-10 py-5 rounded-xl font-black uppercase tracking-widest text-xs transition-all shadow-xl hover:shadow-[#012620]/20 flex items-center justify-center gap-3 group">
                Request a Demo
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <button className="bg-white hover:bg-slate-50 text-[#012620] border-2 border-[#D4AF37] px-10 py-5 rounded-xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 active:scale-95">
                Our Methodology
              </button>
            </div>

            <div className="mt-20 pt-10 border-t border-slate-200 flex flex-wrap items-center gap-10">
              <div>
                <p className="text-3xl font-black text-[#012620]">56K+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Active Specialists</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-3xl font-black text-[#012620]">40+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Global Delivery Hubs</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-3xl font-black text-[#012620]">99.8%</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Precision Metric</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative">
              {/* Image Frame */}
              <div className="w-[500px] h-[500px] bg-[#012620] rounded-[60px] rotate-6 relative overflow-hidden shadow-2xl border border-white/10">
                 <img 
                   src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1000" 
                   className="absolute inset-0 w-full h-full object-cover -rotate-6 scale-110 opacity-70 grayscale hover:grayscale-0 transition-all duration-1000" 
                   alt="Technology abstraction"
                 />
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#012620] via-transparent to-[#D4AF37]/10" />
              </div>
              {/* Floating element with official octagon logo */}
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 animate-float max-w-[260px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center shrink-0">
                    <img 
                      src="https://framerusercontent.com/images/BZSiFYgRc4wDUAuEybhJbZsIBQY.png" 
                      alt="Lifewood Logo" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-widest text-[#012620]">Data Integrity</span>
                    <span className="block text-[9px] font-bold text-slate-400">Verified by Lifewood Global</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#012620] to-[#D4AF37] w-[92%] animate-pulse" />
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-tighter text-slate-400">
                    <span>Precision Score</span>
                    <span className="text-[#D4AF37]">99.8%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
