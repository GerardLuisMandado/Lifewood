
import React from 'react';

const AiDataServices: React.FC = () => {
  const serviceCategories = [
    { title: 'Video', desc: 'Collection, labelling, audit, live broadcast, subtitle generation' },
    { title: 'Image', desc: 'Collection, labelling, classification, audit, object detection and tagging' },
    { title: 'Audio', desc: 'Collection, labelling, voice categorization, music categorization, intelligent cs' },
    { title: 'Text', desc: 'Text collection, labelling, transcription, utterance collection, sentiment analysis' },
  ];

  const gridServices = [
    {
      title: 'Data Collection',
      desc: 'Lifewood delivers multi-modal data collection across text, audio, image, and video, supported by advanced workflows for categorization, labeling, tagging, transcription, sentiment analysis, and subtitle generation.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      icon: '📁'
    },
    {
      title: 'Data Acquisition',
      desc: 'We provide end-to-end data acquisition solutions—capturing, processing, and managing large-scale, diverse datasets.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      isCustom: true
    }
  ];

  return (
    <section id="ai-services" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              <div className="w-3 h-3 rounded-full bg-black" />
              <div className="w-3 h-3 rounded-full bg-slate-300" />
            </div>
            <div className="h-px w-20 bg-slate-200" />
          </div>
          <h2 className="text-6xl font-black text-[#012620] uppercase tracking-tighter mb-8">AI DATA SERVICES</h2>
          <p className="max-w-4xl text-slate-600 text-lg leading-relaxed font-medium">
            Lifewood delivers end-to-end AI data solutions—from multi-language data collection and annotation to model training and generative AI content. Leveraging our global workforce, industrialized methodology, and proprietary LIFT platform, we enable organizations to scale efficiently, reduce costs, and accelerate decision-making with high-quality, domain-specific datasets.
          </p>
          <button className="mt-8 bg-[#F7B955] hover:bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all">
            Contact Us
            <div className="w-6 h-6 rounded-full bg-[#012620] flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17l9.2-9.2M17 17V7H7" strokeWidth="2.5"/></svg>
            </div>
          </button>
        </div>

        {/* Horizontal Scroll Categories */}
        <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar">
          {serviceCategories.map((cat, i) => (
            <div key={i} className="min-w-[280px] p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group">
              <h3 className="text-4xl font-black text-slate-200 group-hover:text-[#F7B955] transition-colors mb-6">{cat.title}</h3>
              <p className="text-slate-500 font-medium leading-snug">{cat.desc}</p>
            </div>
          ))}
        </div>

        {/* Featured Video Placeholder */}
        <div className="my-20 relative group">
          <div className="aspect-video bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl relative border border-slate-200">
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" alt="World Map AI" className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <button className="w-20 h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center hover:scale-110 transition-transform group">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-[#012620] fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </button>
            </div>
            {/* Overlay branding */}
            <div className="absolute top-8 right-8 flex items-center gap-2">
              <span className="text-[#F7B955] font-black text-xl">lifewooD</span>
            </div>
          </div>
        </div>

        {/* Comprehensive Solutions Grid */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-[#D4AF37] font-bold text-xs uppercase tracking-widest mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6.4-4.8-6.4 4.8 2.4-7.2-6-4.8h7.6z"/></svg>
            Why brands trust us
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-[#012620] uppercase tracking-tighter leading-tight">
            Comprehensive<br/>Data Solutions
          </h2>
          <button className="mt-8 group flex items-center gap-3 mx-auto">
            <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Get started</span>
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2.5"/></svg>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Detailed Card 1 - Black */}
          <div className="bg-[#0D0D0D] text-white p-12 rounded-[2.5rem] flex flex-col justify-between h-[600px] shadow-2xl relative overflow-hidden">
            <div>
              <h3 className="text-3xl font-black mb-6">Data Validation</h3>
              <p className="text-slate-400 font-medium leading-relaxed mb-6">
                The goal is to create data that is consistent, accurate and complete, preventing data loss or errors in transfer, code or configuration.
              </p>
              <p className="text-slate-400 font-medium leading-relaxed">
                We verify that data conforms to predefined standards, rules or constraints, ensuring the information is trustworthy and fit for its intended purpose.
              </p>
            </div>
            {/* 3D Ring Graphic placeholder */}
            <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-full h-2/3 opacity-30 grayscale invert">
                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-contain" />
            </div>
            <div className="relative z-10 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              © 2025 Lifewood Data Technology
            </div>
          </div>

          {/* Detailed Card 2 */}
          <div className="bg-slate-50 border border-slate-100 p-12 rounded-[2.5rem] flex flex-col justify-between h-[600px] shadow-sm">
            <div>
              <h3 className="text-3xl font-black text-[#012620] mb-6">Data Collection</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Lifewood delivers multi-modal data collection across text, audio, image, and video, supported by advanced workflows for categorization, labeling, tagging, transcription, sentiment analysis, and subtitle generation.
              </p>
            </div>
            <div className="relative flex-grow flex items-center justify-center">
              <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100 relative max-w-xs text-center">
                <div className="text-6xl mb-6">📁</div>
                <p className="text-xs font-bold text-slate-500 leading-relaxed uppercase tracking-tight">
                  Our scalable processes ensure accuracy and cultural nuance across 30+ languages and regions.
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Card 3 */}
          <div className="bg-slate-50 border border-slate-100 p-12 rounded-[2.5rem] flex flex-col justify-between h-[600px] shadow-sm">
            <div>
              <h3 className="text-3xl font-black text-[#012620] mb-6">Data Acquisition</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                We provide end-to-end data acquisition solutions—capturing, processing, and managing large-scale, diverse datasets.
              </p>
            </div>
            <div className="relative flex-grow flex items-center justify-center">
              {/* Circular Graphic Placeholder */}
              <div className="relative w-64 h-64 border-2 border-slate-100 rounded-full flex items-center justify-center">
                <div className="text-[#012620] font-black text-2xl">lifewooD</div>
                {/* Floating bubbles */}
                <div className="absolute top-0 right-4 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=100" />
                </div>
                <div className="absolute bottom-8 left-[-10px] w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-lg">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=100" />
                </div>
                <div className="absolute top-1/2 left-[-20px] w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-lg">
                   <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiDataServices;
