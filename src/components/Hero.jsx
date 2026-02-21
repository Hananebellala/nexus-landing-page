import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1699941150314-90a62569ef3a"
          alt="Modern office architecture representing intelligent solutions"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nexus-dark/95 via-nexus-dark/80 to-nexus-dark/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1.5 rounded-full bg-nexus-purple/20 border border-nexus-purple/30 text-nexus-purple font-medium text-sm mb-6 backdrop-blur-sm">
            Intelligent Consulting Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Transform Your Organization with <span className="text-transparent bg-clip-text bg-gradient-to-r from-nexus-purple to-purple-400">Intelligent Solutions</span>
          </h1>
          <p className="text-xl text-nexus-light/80 mb-10 max-w-2xl leading-relaxed">
            Digital transformation, quality management, and intelligent decision-making for public and academic organizations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={scrollToContact}
              className="px-8 py-4 bg-nexus-purple hover:bg-nexus-purple/90 text-white rounded-lg font-bold transition-all flex items-center justify-center gap-2 group"
            >
              Start Your Transformation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-lg font-bold transition-all backdrop-blur-sm border border-white/10"
            >
              Explore Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;