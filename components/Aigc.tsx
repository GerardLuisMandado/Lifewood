
import React from 'react';

const Aigc: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-6">
          <div className="flex -space-x-1"><div className="w-3 h-3 rounded-full bg-black" /><div className="w-3 h-3 rounded-full bg-slate-300" /></div>
          <div className="h-px w-20 bg-slate-200" />
        </div>
        <h1 className="text-6xl font-black text-[#012620] uppercase tracking-tighter mb-8">AI Generated Content (AIGC)</h1>
        <p className="max-w-4xl text-slate-600 text-lg leading-relaxed font-medium mb-12">
          Lifewood's early adoption of AI tools has seen the company rapidly evolve the use of AI generated content, which has been integrated into video production for the company's communication requirements. This has been enormously successful, and these text, voice, image and video skills that comprise AIGC production, combined with more traditional production methods and our story development skills, are now being sought by other companies.
        </p>
        <button className="bg-[#F7B955] hover:bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all">
          Contact Us
          <div className="w-6 h-6 rounded-full bg-[#012620] flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17l9.2-9.2M17 17V7H7" strokeWidth="2.5"/></svg>
          </div>
        </button>
      </section>

      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="aspect-video bg-slate-100 rounded-[3rem] overflow-hidden relative shadow-2xl border border-slate-200">
           <img src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="AIGC Visual" />
           <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-[#012620] fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </button>
           </div>
           <div className="absolute top-6 right-6">
              <button className="bg-white text-black px-6 py-2.5 rounded-full flex items-center gap-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.69.59 1 1 0 011 1V20a1 1 0 01-1 1A19 19 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.69 1 1 0 01-.27 1.11l-2.2 2.2z"/></svg>
                  <span className="text-[10px] font-black uppercase tracking-widest">Start a call</span>
              </button>
           </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl font-black text-[#012620] uppercase tracking-tighter mb-8">Our Approach</h2>
          <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-lg mb-8">
            Our motivation is to express the personality of your brand in a compelling and distinctive way. We specialize in story-driven content, for companies looking to join the communication revolution.
          </p>
        </div>
        <div className="relative group flex justify-center">
           <div className="relative w-80 h-96">
              <div className="absolute inset-0 bg-slate-200 rounded-[2rem] rotate-3 -translate-x-6 translate-y-6 shadow-xl overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?fit=crop&w=400&q=80" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-slate-100 rounded-[2rem] -rotate-3 translate-x-6 -translate-y-6 shadow-xl overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?fit=crop&w=400&q=80" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100">
                 <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&q=80" className="w-full h-full object-cover" />
              </div>
           </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-100">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <svg className="w-8 h-8 text-slate-300 mb-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
            <p className="text-3xl text-slate-400 font-medium leading-snug">
              We use advanced film, video and editing techniques, combined with generative AI, to create cinematic worlds for your videos.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
             <div className="h-32 bg-slate-100 rounded-2xl overflow-hidden shadow-md"><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=300&q=80" className="w-full h-full object-cover" /></div>
             <div className="h-32 bg-slate-100 rounded-2xl overflow-hidden shadow-md"><img src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?fit=crop&w=300&q=80" className="w-full h-full object-cover" /></div>
             <div className="h-32 bg-slate-100 rounded-2xl overflow-hidden shadow-md"><img src="https://images.unsplash.com/photo-1589254065878-42c9da997008?fit=crop&w=300&q=80" className="w-full h-full object-cover" /></div>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-4 gap-4">
           <div className="md:col-span-2 rounded-[2rem] overflow-hidden h-64 bg-slate-50 relative p-8 flex items-end">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-20" />
              <p className="relative z-10 text-slate-600 font-bold max-w-xs">We can quickly adjust the culture and language of your video to suit different world markets.</p>
           </div>
           <div className="rounded-[2rem] bg-slate-100 h-64 flex flex-col justify-center items-center text-center p-6 border border-slate-200">
              <span className="text-sm font-black text-[#012620] uppercase tracking-widest mb-2">Multiple</span>
              <span className="text-lg font-bold text-slate-400 uppercase tracking-widest">Languages</span>
           </div>
           <div className="rounded-[2rem] bg-[#FCFBF7] h-64 flex flex-col justify-center items-center text-center p-6 border border-slate-200">
              <span className="text-6xl font-black text-slate-200 mb-2">100+</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Countries</span>
           </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <blockquote className="text-3xl font-black text-[#012620] leading-tight mb-8">
          “We understand that your customers spend hours looking at screens: so finding the one, most important thing, on which to build your message is integral to our approach, as we seek to deliver surprise and originality.”
        </blockquote>
        <p className="text-slate-400 text-xs font-black uppercase tracking-widest">— Lifewood —</p>
      </section>
    </div>
  );
};

export default Aigc;
