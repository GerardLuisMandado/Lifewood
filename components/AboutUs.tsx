
import React, { useState } from 'react';

const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');

  const coreValues = [
    { letter: 'D', title: 'DIVERSITY', desc: 'We celebrate differences in belief, philosophy and ways of life, because they bring unique perspectives and ideas that encourage everyone to move forward.' },
    { letter: 'C', title: 'CARING', desc: 'We care for every person deeply and equally, because without care work becomes meaningless.' },
    { letter: 'I', title: 'INNOVATION', desc: 'Innovation is at the heart of all we do, enriching our lives and challenging us to continually improve ourselves and our service.' },
    { letter: 'I', title: 'INTEGRITY', desc: 'We are dedicated to act ethically and sustainably in everything we do. More than just the bare minimum. It is the basis of our existence as a company.' }
  ];

  return (
    <section className="bg-white">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-6">
          <div className="flex -space-x-1">
            <div className="w-3 h-3 rounded-full bg-black" />
            <div className="w-3 h-3 rounded-full bg-slate-300" />
          </div>
          <div className="h-px w-20 bg-slate-200" />
        </div>
        <h1 className="text-6xl font-black text-[#012620] uppercase tracking-tighter mb-8">About our company</h1>
        <p className="max-w-4xl text-slate-600 text-lg leading-relaxed font-medium">
          While we are motivated by business and economic objectives, we remain committed to our core business beliefs <span className="text-[#F7B955]">that shape our corporate and individual behaviour around the world.</span>
        </p>
        <button className="mt-8 bg-[#F7B955] hover:bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all">
          Contact Us
          <div className="w-6 h-6 rounded-full bg-[#012620] flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17l9.2-9.2M17 17V7H7" strokeWidth="2.5"/></svg>
          </div>
        </button>
      </div>

      {/* Hero Visual Section */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        <div className="md:col-span-2 rounded-[3rem] overflow-hidden shadow-xl h-[400px]">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Team meeting" />
        </div>
        <div className="flex flex-col gap-6">
          <div className="rounded-[3rem] overflow-hidden shadow-xl h-[250px] relative">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Collaboration" />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
               <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-[#012620] fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </button>
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-black text-[#012620] uppercase tracking-tighter">Lets collaborate</h3>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 py-24 border-t border-slate-100">
        <div>
          <h2 className="text-5xl font-black text-[#012620] uppercase tracking-tighter flex items-center gap-4 mb-8">
            CORE <span className="bg-[#F7B955] px-4 py-1">VALUE</span>
          </h2>
          <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-lg">
            At Lifewood we empower our company and our clients to realise the transformative power of AI: Bringing big data to life, launching new ways of thinking, innovating, learning, and doing.
          </p>
        </div>
        <div className="space-y-4">
          {coreValues.map((val, idx) => (
            <div key={idx} className="flex gap-8 group">
              <div className="w-20 h-20 bg-[#012620] text-white flex items-center justify-center text-4xl font-black shrink-0 transition-transform group-hover:scale-105">
                {val.letter}
              </div>
              <div className="pt-2">
                <h4 className="font-black text-[#D4AF37] text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></span>
                  {val.title}
                </h4>
                <p className="text-slate-500 font-medium leading-snug">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission Vision Section */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-center text-5xl font-black text-[#012620] uppercase tracking-tighter mb-16">
          What drives us today, and what inspires us for tomorrow
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[500px]">
             <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Brainstorming" />
          </div>
          <div>
            <div className="flex border-b border-slate-100 mb-8">
               <button 
                onClick={() => setActiveTab('mission')}
                className={`flex-1 py-4 text-sm font-black uppercase tracking-widest transition-all ${activeTab === 'mission' ? 'bg-[#012620] text-white' : 'text-slate-400 hover:text-black'}`}
               >
                 Mission
               </button>
               <button 
                onClick={() => setActiveTab('vision')}
                className={`flex-1 py-4 text-sm font-black uppercase tracking-widest transition-all ${activeTab === 'vision' ? 'bg-[#012620] text-white' : 'text-slate-400 hover:text-black'}`}
               >
                 Vision
               </button>
            </div>
            <div className="bg-[#FCFBF7] p-12 rounded-[2.5rem] min-h-[300px]">
              {activeTab === 'mission' ? (
                <>
                  <h3 className="text-3xl font-black text-[#012620] mb-6 uppercase tracking-tight">Our Mission</h3>
                  <p className="text-slate-600 text-lg leading-relaxed font-medium">
                    To develop and deploy cutting edge AI technologies that solve real-world problems, empower communities, and advance sustainable practices. We are committed to fostering a culture of innovation, collaborating with stakeholders across sectors, and making a meaningful impact on society and the environment.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-3xl font-black text-[#012620] mb-6 uppercase tracking-tight">Our Vision</h3>
                  <p className="text-slate-600 text-lg leading-relaxed font-medium">
                    To be the global catalyst for ethical AI development, where human potential is amplified through precise data engineering. We envision a future where technology and humanity work in perfect synergy to solve the world's most complex challenges.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Brand Gallery Section */}
      <div className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-100 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
           <svg className="w-8 h-10 text-[#F7B955]" viewBox="0 0 100 100">
              <path d="M35 0 L65 0 L90 30 L90 70 L65 100 L35 100 L10 70 L10 30 Z" fill="currentColor" />
           </svg>
        </div>
        <h3 className="text-3xl font-black text-[#012620] uppercase tracking-tighter mb-4">lifewooD</h3>
        <p className="text-slate-400 text-sm font-black uppercase tracking-[0.3em] mb-16">Be Amazed</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-4">
            <div className="rounded-[2rem] overflow-hidden h-48 shadow-lg">
              <img src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?fit=crop&w=400&q=80" className="w-full h-full object-cover grayscale" />
            </div>
          </div>
          <div className="space-y-4 md:mt-12">
             <div className="rounded-[2rem] overflow-hidden h-64 shadow-xl relative border border-slate-100 bg-white p-4">
               <img src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?fit=crop&w=400&q=80" className="w-full h-full object-cover rounded-[1.5rem]" />
               <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black text-white">A I</div>
             </div>
          </div>
          <div className="space-y-4">
             <div className="rounded-[2rem] overflow-hidden h-72 shadow-xl relative border border-slate-100 bg-white p-4">
               <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?fit=crop&w=400&q=80" className="w-full h-full object-cover rounded-[1.5rem]" />
               <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black text-white">SELF-DRIVING CAR</div>
             </div>
          </div>
          <div className="space-y-4 md:mt-8">
             <div className="rounded-[2rem] overflow-hidden h-40 shadow-lg">
               <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=400&q=80" className="w-full h-full object-cover grayscale" />
             </div>
             <div className="rounded-[2rem] overflow-hidden h-40 shadow-lg">
               <img src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?fit=crop&w=400&q=80" className="w-full h-full object-cover grayscale" />
             </div>
          </div>
        </div>
        <div className="mt-12 max-w-lg mx-auto rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 bg-white p-6">
           <div className="flex justify-between items-center mb-4">
             <span className="text-[10px] font-black uppercase text-slate-400">Data Capture</span>
           </div>
           <img src="https://images.unsplash.com/photo-1554224155-1696413565d3?fit=crop&w=600&q=80" className="w-full h-48 object-cover rounded-xl" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
