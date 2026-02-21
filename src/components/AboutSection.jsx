import React from 'react';
import { Target, Eye, Award, Zap, TrendingUp, ShieldCheck, RefreshCw } from 'lucide-react';

const AboutSection = () => {
  const values = [
    { icon: <Award size={24} />, title: 'Excellence & Rigor' },
    { icon: <Zap size={24} />, title: 'Technological Innovation' },
    { icon: <TrendingUp size={24} />, title: 'Results-Oriented' },
    { icon: <ShieldCheck size={24} />, title: 'Transparency & Traceability' },
    { icon: <RefreshCw size={24} />, title: 'Continuous Improvement' },
  ];

  return (
    <section id="about" className="py-24 bg-nexus-dark text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-purple/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-nexus-purple font-bold tracking-wider uppercase text-sm mb-3">About NEXUS</h2>
          <h3 className="text-4xl md:text-5xl font-black mb-6">Driving Intelligent Transformation</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white/5 border border-white/10 p-10 rounded-2xl backdrop-blur-sm">
            <div className="w-14 h-14 bg-nexus-purple/20 rounded-xl flex items-center justify-center text-nexus-purple mb-6">
              <Target size={28} />
            </div>
            <h4 className="text-2xl font-bold mb-4">Our Mission</h4>
            <p className="text-nexus-light/80 text-lg leading-relaxed">
              Design intelligent information systems for process optimization, ISO 9001 compliance, quality control automation, and improved performance.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-10 rounded-2xl backdrop-blur-sm">
            <div className="w-14 h-14 bg-nexus-purple/20 rounded-xl flex items-center justify-center text-nexus-purple mb-6">
              <Eye size={28} />
            </div>
            <h4 className="text-2xl font-bold mb-4">Our Vision</h4>
            <p className="text-nexus-light/80 text-lg leading-relaxed">
              Accompany public and academic organizations toward intelligent, automated, and quality-compliant management models.
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-2xl font-bold text-center mb-10">Our Core Values</h4>
          <div className="flex flex-wrap justify-center gap-6">
            {values.map((value, index) => (
              <div key={index} className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-full">
                <span className="text-nexus-purple">{value.icon}</span>
                <span className="font-medium">{value.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;