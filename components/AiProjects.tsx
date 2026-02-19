
import React, { useState } from 'react';

const AiProjects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const projects = [
    {
      id: '2.1',
      title: 'AI Data Extraction',
      desc: 'Using AI, we optimize the acquisition of image and text from multiple sources. Techniques include onsite scanning, drone photography, negotiation with archives and the formation of alliances with corporations, religious organizations and governments.',
      icon: '📄'
    },
    { id: '2.2', title: 'Machine Learning Enablement', desc: 'Accelerating model training with high-quality annotated data streams for large-scale enterprise deployments.', icon: '⚙️' },
    { id: '2.3', title: 'Autonomous Driving Technology', desc: 'Precision annotation for LiDAR, Radar, and visual sensors to ensure safety in autonomous vehicle systems.', icon: '🚗' },
    { id: '2.4', title: 'AI-Enabled Customer Service', desc: 'Training conversational AI agents with industry-specific sentiment and context data.', icon: '💬' },
    { id: '2.5', title: 'Natural Language Processing and Speech Acquisition', desc: 'Multi-lingual speech datasets for advanced LLM training and localization.', icon: '🗣️' },
    { id: '2.6', title: 'Computer Vision (CV)', desc: 'Pixel-perfect segmentation and object tracking for healthcare, retail, and manufacturing sectors.', icon: '👁️' },
    { id: '2.7', title: 'Genealogy', desc: 'Historical document digitization and indexing powered by human-in-the-loop verification.', icon: '🧬' },
  ];

  return (
    <section id="ai-projects" className="py-24 bg-[#FCFBF7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              <div className="w-3 h-3 rounded-full bg-black" />
              <div className="w-3 h-3 rounded-full bg-slate-300" />
            </div>
            <div className="h-px w-20 bg-slate-200" />
          </div>
          <h2 className="text-6xl font-black text-[#012620] uppercase tracking-tighter mb-8">AI Projects</h2>
          <p className="max-w-4xl text-slate-600 text-lg leading-relaxed font-medium">
            From building AI datasets in diverse languages and environments, to developing platforms that enhance productivity and open new opportunities in under-resourced economies, you’ll see how Lifewood is shaping the future with innovation, integrity and a focus on people.
          </p>
          <button className="mt-8 bg-[#F7B955] hover:bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all">
            Contact Us
            <div className="w-6 h-6 rounded-full bg-[#012620] flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17l9.2-9.2M17 17V7H7" strokeWidth="2.5"/></svg>
            </div>
          </button>
        </div>

        <div className="text-center mb-16">
          <span className="bg-black text-white px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Projects</span>
          <h3 className="text-5xl font-black text-[#012620] uppercase tracking-tighter">What we currently handle</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side: Large Image */}
          <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[700px] border border-slate-200 relative group">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200" 
              alt="Developer working on AI" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Right Side: Accordion */}
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div 
                key={project.id} 
                className={`border-b border-slate-200 py-4 transition-all duration-500`}
              >
                <button 
                  onClick={() => setActiveIndex(index)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-xl font-bold text-slate-400 group-hover:text-[#012620] transition-colors">{project.icon}</span>
                    <span className={`text-2xl font-black tracking-tight ${activeIndex === index ? 'text-[#012620]' : 'text-slate-500 hover:text-[#012620]'} transition-colors`}>
                      {project.id} {project.title}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center transition-transform duration-500 ${activeIndex === index ? 'rotate-45 bg-[#012620] text-[#F7B955] border-[#012620]' : 'text-slate-400'}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeWidth="2.5"/></svg>
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeIndex === index ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                  <p className="text-slate-500 font-medium leading-relaxed pl-14 pr-10">
                    {project.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiProjects;
