import React from 'react';

const AiDataServices: React.FC = () => {
  const serviceCategories = [
    {
      title: 'Video',
      desc: 'Collection, labelling, audit, live broadcast, subtitle generation',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200'
    },
    {
      title: 'Image',
      desc: 'Collection, labelling, classification, audit, object detection and tagging',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200'
    },
    {
      title: 'Audio',
      desc: 'Collection, labelling, voice categorization, music categorization, intelligent cs',
      image: '/images/audio-wave.svg?v=2'
    },
    {
      title: 'Text',
      desc: 'Text collection, labelling, transcription, utterance collection, sentiment analysis',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1200'
    }
  ];

  return (
    <section id="ai-services" className="py-24 bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-3 h-3 rounded-full bg-black" />
            <div className="w-3 h-3 rounded-full border border-slate-300" />
            <div className="h-px w-24 border-b border-dashed border-slate-300" />
          </div>

          <h2 className="text-5xl md:text-6xl font-black text-[#0A1014] uppercase tracking-tighter mb-6">AI Data Services</h2>
          <p className="max-w-4xl text-slate-700 text-lg leading-relaxed font-medium">
            Lifewood delivers end-to-end AI data solutions from multi-language data collection and annotation to model
            training and generative AI content. Leveraging our global workforce, industrialized methodology, and
            proprietary LIFT platform, we enable organizations to scale efficiently, reduce costs, and accelerate
            decision-making with high-quality, domain-specific datasets.
          </p>

          <button className="mt-8 bg-[#F7B955] hover:bg-[#D4AF37] text-[#012620] px-5 py-2 rounded-full font-bold text-xs flex items-center gap-2 transition-all">
            Contact Us
            <span className="w-5 h-5 rounded-full bg-[#0D4A30] text-white inline-flex items-center justify-center text-[11px]">+</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {serviceCategories.map((cat, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-[2rem] p-5 shadow-sm group">
              <div className="mb-4 rounded-2xl overflow-hidden">
                <img src={cat.image} alt={cat.title} className="w-full h-40 object-cover" />
              </div>
              <h3 className="text-5xl font-black text-slate-300 group-hover:text-[#F7B955] transition-colors mb-2">{cat.title}</h3>
              <p className="text-slate-600 font-medium leading-snug max-h-0 opacity-0 -translate-y-2 overflow-hidden transition-all duration-500 ease-out group-hover:max-h-40 group-hover:opacity-100 group-hover:translate-y-0">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-24 rounded-[2rem] bg-white border border-slate-200 p-5 shadow-sm">
          <div className="aspect-video rounded-[1.25rem] overflow-hidden relative bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/WsYfQmbgc6E"
              title="Lifewood AI Services Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <div className="text-center mb-12">
          <p className="text-sm font-bold text-slate-700 mb-4">+ Why brands trust us</p>
          <h3 className="text-5xl md:text-7xl font-black text-[#0A1014] leading-[0.95] tracking-tighter">
            Comprehensive
            <br />
            Data Solutions
          </h3>
          <button className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-slate-700">
            Get started
            <span className="w-8 h-8 rounded-full bg-black text-white inline-flex items-center justify-center">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 bg-[#050B14] text-white rounded-2xl p-8 min-h-[620px] relative overflow-hidden">
            <h4 className="text-4xl font-black mb-5">Data Validation</h4>
            <p className="text-slate-300 font-medium leading-relaxed mb-4">
              The goal is to create data that is consistent, accurate and complete, preventing data loss or errors in
              transfer, code or configuration.
            </p>
            <p className="text-slate-300 font-medium leading-relaxed">
              We verify that data conforms to predefined standards, rules or constraints, ensuring the information is
              trustworthy and fit for its intended purpose.
            </p>
            <div className="absolute bottom-[-90px] right-[-40px] w-[280px] h-[280px] rounded-full border-[20px] border-slate-500/20" />
            <p className="absolute bottom-7 left-8 text-xs font-bold text-slate-400">© 2026 Lifewood Data Technology</p>
          </div>

          <div className="md:col-span-4 bg-white border border-slate-200 rounded-2xl p-8 min-h-[360px]">
            <h4 className="text-4xl font-black text-[#0A1014] mb-4">Data Collection</h4>
            <p className="text-slate-600 font-medium leading-relaxed mb-6">
              Lifewood delivers multi-modal data collection across text, audio, image, and video, supported by
              advanced workflows for categorization, labeling, tagging, transcription, sentiment analysis, and
              subtitle generation.
            </p>
            <div className="bg-[#101828] rounded-xl p-6 text-white">
              <div className="w-10 h-10 rounded-md bg-[#F7B955] mb-4" />
              <p className="text-sm text-slate-200 leading-snug">
                Our scalable processes ensure accuracy and cultural nuance across 30+ languages and regions.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 bg-white border border-slate-200 rounded-2xl p-8 min-h-[360px] relative overflow-hidden">
            <h4 className="text-4xl font-black text-[#0A1014] mb-4">Data Acquisition</h4>
            <p className="text-slate-600 font-medium leading-relaxed">
              We provide end-to-end data acquisition solutions capturing, processing, and managing large-scale,
              diverse datasets.
            </p>
            <div className="absolute bottom-8 right-8 w-44 h-44 rounded-full border border-slate-200 flex items-center justify-center">
              <span className="font-black text-[#0D4A30] text-2xl">lifewooD</span>
            </div>
          </div>

          <div className="md:col-span-4 bg-white border border-slate-200 rounded-2xl p-8 min-h-[250px]">
            <h4 className="text-4xl font-black text-[#0A1014] mb-4">Data Curation</h4>
            <p className="text-slate-600 font-medium leading-relaxed">
              We sift, select and index data to ensure reliability, accessibility and ease of classification.
            </p>
          </div>

          <div className="md:col-span-8 bg-white border border-slate-200 rounded-2xl p-8 min-h-[250px] relative overflow-hidden">
            <h4 className="text-4xl font-black text-[#0A1014] mb-4">Data Annotation</h4>
            <p className="text-slate-600 font-medium leading-relaxed max-w-3xl">
              In the age of AI, data is the fuel for all analytic and machine learning. With our in-depth library of
              services, we support your digital strategy and accelerate your organization&apos;s cognitive systems
              development.
            </p>
            <div className="absolute bottom-0 right-0 w-40 h-40 rounded-tl-full bg-[#F7B955]/20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiDataServices;
