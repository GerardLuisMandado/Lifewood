
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import AiDataServices from './components/AiDataServices';
import AiProjects from './components/AiProjects';
import AboutUs from './components/AboutUs';
import Offices from './components/Offices';
import TypeA from './components/TypeA';
import TypeB from './components/TypeB';
import TypeC from './components/TypeC';
import Aigc from './components/Aigc';
import Philanthropy from './components/Philanthropy';
import Careers from './components/Careers';
import ContactUsPage from './components/ContactUsPage';
import InternalNews from './components/InternalNews';
import Footer from './components/Footer';
import PartnerLogos from './components/PartnerLogos';
import AiAssistant from './components/AiAssistant';

type Page = 'home' | 'services' | 'projects' | 'about' | 'offices' | 'type-a' | 'type-b' | 'type-c' | 'aigc' | 'philanthropy' | 'careers' | 'contact' | 'internal-news';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/ai-services') {
        setCurrentPage('services');
        window.scrollTo(0, 0);
      } else if (hash === '#/ai-projects') {
        setCurrentPage('projects');
        window.scrollTo(0, 0);
      } else if (hash === '#/about-us') {
        setCurrentPage('about');
        window.scrollTo(0, 0);
      } else if (hash === '#/offices') {
        setCurrentPage('offices');
        window.scrollTo(0, 0);
      } else if (hash === '#/type-a') {
        setCurrentPage('type-a');
        window.scrollTo(0, 0);
      } else if (hash === '#/type-b') {
        setCurrentPage('type-b');
        window.scrollTo(0, 0);
      } else if (hash === '#/type-c') {
        setCurrentPage('type-c');
        window.scrollTo(0, 0);
      } else if (hash === '#/aigc') {
        setCurrentPage('aigc');
        window.scrollTo(0, 0);
      } else if (hash === '#/philanthropy') {
        setCurrentPage('philanthropy');
        window.scrollTo(0, 0);
      } else if (hash === '#/careers') {
        setCurrentPage('careers');
        window.scrollTo(0, 0);
      } else if (hash === '#/contact') {
        setCurrentPage('contact');
        window.scrollTo(0, 0);
      } else if (hash === '#/internal-news') {
        setCurrentPage('internal-news');
        window.scrollTo(0, 0);
      } else {
        setCurrentPage('home');
        if (hash === '#home' || hash === '' || hash === '#/') window.scrollTo(0, 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    
    // Initial check
    handleHashChange();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#D4AF37]/30">
      <Navbar scrolled={scrolled} />
      
      <main className="flex-grow">
        {currentPage === 'home' && (
          <>
            <Hero />
            
            {/* About Section */}
            <section id="about" className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                  <span className="text-sm font-bold tracking-[0.2em] text-[#D4AF37] uppercase mb-4 block">Our Legacy</span>
                  <h2 className="text-4xl md:text-5xl font-black text-[#012620] mb-8 leading-tight uppercase tracking-tighter">
                    Transformative Human Intelligence Infrastructure.
                  </h2>
                  <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
                    At Lifewood, we bridge the gap between massive data sets and intelligent outcomes. 
                    By connecting local expertise with our global infrastructure, we create opportunities, 
                    empower communities, and drive inclusive growth worldwide.
                  </p>
                  <button className="bg-[#012620] hover:bg-[#D4AF37] hover:text-[#012620] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all transform hover:scale-105 inline-flex items-center gap-2 group shadow-xl">
                    The Lifewood Story
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
                
                <StatsSection />
              </div>
            </section>


            <PartnerLogos />

            {/* AI Data Services Section (added below PartnerLogos) */}
            <AiDataServices />

            {/* Call to Action Section */}
            <section className="py-24 bg-[#012620] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full text-[#D4AF37]">
                   <path d="M30 0 L70 0 L100 30 L100 70 L70 100 L30 100 L0 70 L0 30 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8">Ready to revolutionize your AI strategy?</h2>
                    <p className="text-slate-300 text-lg mb-10 leading-relaxed font-medium">
                      Join 40+ global centers and thousands of specialists working 24/7 to deliver high-quality 
                      annotation, collection, and verification for the world's leading tech companies.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button className="bg-[#D4AF37] hover:bg-white text-[#012620] px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all transform hover:scale-105 shadow-2xl">
                        Connect With Specialists
                      </button>
                      <button className="border-2 border-[#D4AF37] hover:bg-[#D4AF37]/10 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all">
                        Global Network
                      </button>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 relative">
                      <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Tech workspace" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#012620] via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'services' && <div className="pt-20"><AiDataServices /></div>}
        {currentPage === 'projects' && <div className="pt-20"><AiProjects /></div>}
        {currentPage === 'about' && <div className="pt-20"><AboutUs /></div>}
        {currentPage === 'offices' && <div className="pt-20"><Offices /></div>}
        {currentPage === 'type-a' && <div className="pt-20"><TypeA /></div>}
        {currentPage === 'type-b' && <div className="pt-20"><TypeB /></div>}
        {currentPage === 'type-c' && <div className="pt-20"><TypeC /></div>}
        {currentPage === 'aigc' && <div className="pt-20"><Aigc /></div>}
        {currentPage === 'philanthropy' && <div className="pt-20"><Philanthropy /></div>}
        {currentPage === 'careers' && <div className="pt-20"><Careers /></div>}
        {currentPage === 'contact' && <div className="pt-20"><ContactUsPage /></div>}
        {currentPage === 'internal-news' && <div className="pt-20"><InternalNews /></div>}
      </main>

      <Footer />
      <AiAssistant />
    </div>
  );
};

export default App;
