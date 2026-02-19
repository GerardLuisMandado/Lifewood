
import React from 'react';

const Philanthropy: React.FC = () => {
  const impactSections = [
    {
      title: 'Impact',
      desc: 'Through purposeful partnership and sustainable investment, we empower communities across Africa and the Indian sub-continent.',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Partnership',
      desc: 'Collaborating with local experts in Nigeria, Ethiopia, Namibia, Zambia, Zimbabwe, Liberia, Sierra Leone, and Bangladesh.',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Application',
      desc: 'Deploying educational resources and data tools that facilitate long-term growth and community autonomy.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Expanding',
      desc: 'Our network grows every day, reaching more remote communities and creating new pathways for digital inclusion.',
      image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=800',
    }
  ];

  return (
    <section className="bg-white min-h-screen">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-6">
          <div className="flex -space-x-1">
            <div className="w-3 h-3 rounded-full bg-black" />
            <div className="w-3 h-3 rounded-full bg-slate-300" />
          </div>
          <div className="h-px w-20 bg-slate-200" />
        </div>
        <h1 className="text-6xl font-black text-[#012620] uppercase tracking-tighter mb-8">Philanthropy and Impact</h1>
        <p className="max-w-4xl text-slate-600 text-lg leading-relaxed font-medium">
          We direct resources into education and developmental projects that create lasting change. Our approach goes beyond giving; it builds sustainable growth and empowers communities for the future.
        </p>
        <button className="mt-8 bg-[#F7B955] hover:bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all">
          Contact Us
          <div className="w-6 h-6 rounded-full bg-[#012620] flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17l9.2-9.2M17 17V7H7" strokeWidth="2.5"/></svg>
          </div>
        </button>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="aspect-[21/9] rounded-[3rem] overflow-hidden shadow-2xl relative">
          <img 
            src="https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover grayscale transition-all duration-1000 hover:grayscale-0" 
            alt="People climbing a mountain"
          />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute top-8 right-8">
            <button className="bg-white/80 backdrop-blur-md text-black px-6 py-2.5 rounded-full flex items-center gap-3 shadow-lg">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.69.59 1 1 0 011 1V20a1 1 0 01-1 1A19 19 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.69 1 1 0 01-.27 1.11l-2.2 2.2z"/></svg>
              <span className="text-[10px] font-black uppercase tracking-widest">Start a call</span>
            </button>
          </div>
        </div>
      </div>

      {/* Vision Statement */}
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="w-2 h-2 bg-black rounded-full mx-auto mb-10" />
        <h2 className="text-4xl md:text-5xl font-medium text-[#012620] leading-tight mb-12">
          Our vision is of a world where financial investment plays a central role in solving the social and environmental challenges facing the global community, specifically in Africa and the Indian sub-continent.
        </h2>
        <button className="bg-[#012620] hover:bg-black text-[#F7B955] px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs flex items-center gap-3 mx-auto transition-all group">
          Know Us Better
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transition-transform group-hover:translate-x-1">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2.5"/></svg>
          </div>
        </button>
      </div>

      {/* Transforming Communities Map Section */}
      <div className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-100 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
          <h2 className="text-6xl font-black text-[#012620] uppercase tracking-tighter leading-none">
            Transforming Communities<br/>Worldwide
          </h2>
          <div className="relative">
            <div className="w-24 h-24 rounded-full border border-slate-200 flex items-center justify-center relative">
               <div className="w-12 h-12 bg-[#F7B955] rounded-full flex items-center justify-center">
                 <div className="w-2 h-2 bg-white rounded-full" />
               </div>
               {/* Decorative text ring */}
               <div className="absolute inset-0 animate-spin-slow pointer-events-none">
                 <svg viewBox="0 0 100 100" className="w-full h-full">
                   <path id="ringPath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                   <text className="text-[10px] font-black uppercase tracking-widest fill-slate-300">
                     <textPath xlinkHref="#ringPath">be amazed • be amazed • be amazed •</textPath>
                   </text>
                 </svg>
               </div>
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-[#F7B955]">
               <svg className="w-4 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m0 0l-4-4m4 4l4-4" strokeWidth="2.5"/></svg>
            </div>
          </div>
        </div>

        {/* Global Map Focus Mockup */}
        <div className="bg-slate-50 rounded-[3rem] overflow-hidden relative shadow-2xl border border-slate-200 h-[600px]">
          <div className="absolute inset-0 opacity-40 grayscale" style={{
            backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/e/ec/World_Map_Blank.svg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />
          
          {/* Focused Pins in Africa and Asia */}
          {[
            { t: '55%', l: '45%' }, { t: '58%', l: '48%' }, { t: '52%', l: '50%' },
            { t: '65%', l: '42%' }, { t: '70%', l: '45%' }, { t: '62%', l: '38%' },
            { t: '50%', l: '40%' }, { t: '48%', l: '35%' }, { t: '55%', l: '32%' },
            { t: '45%', l: '55%' }, { t: '42%', l: '58%' }, { t: '50%', l: '70%' },
            { t: '55%', l: '72%' }
          ].map((pin, i) => (
            <div key={i} className="absolute w-8 h-8 -translate-x-1/2 -translate-y-full" style={{ top: pin.t, left: pin.l }}>
              <svg className="w-full h-full text-[#F7B955]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
          ))}

          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-1 rounded text-[10px] text-slate-400 font-bold">
            Leaflet | © OpenStreetMap contributors
          </div>
        </div>
      </div>

      {/* Alternating Content Sections */}
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-32">
        {impactSections.map((section, idx) => (
          <div key={idx} className={`flex flex-col md:flex-row items-center gap-16 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="md:w-1/3">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-slate-200" />
                <h3 className="text-3xl font-black text-slate-300 uppercase tracking-tighter">{section.title}</h3>
              </div>
              <p className="text-xl text-slate-500 font-medium leading-relaxed">
                {section.desc}
              </p>
            </div>
            <div className="md:w-2/3">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[450px]">
                <img src={section.image} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt={section.title} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Closing Quote */}
      <div className="max-w-4xl mx-auto px-6 py-32 text-center">
        <h3 className="text-4xl md:text-5xl font-black text-[#012620] uppercase tracking-tighter leading-tight">
          Working with new<br/>intelligence for a better world.
        </h3>
      </div>
    </section>
  );
};

export default Philanthropy;
