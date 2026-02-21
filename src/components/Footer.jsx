import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-nexus-dark pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <a href="#home" className="text-2xl font-black text-white flex items-center gap-1 mb-6 inline-block">
              NEXU<span className="text-nexus-purple">S</span>
            </a>
            <p className="text-nexus-light/70 max-w-md leading-relaxed">
              Empowering public and academic organizations through intelligent solutions, quality management, and digital transformation.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-nexus-light/70 hover:text-nexus-purple transition-colors">Home</a></li>
              <li><a href="#services" className="text-nexus-light/70 hover:text-nexus-purple transition-colors">Services</a></li>
              <li><a href="#expertise" className="text-nexus-light/70 hover:text-nexus-purple transition-colors">Expertise</a></li>
              <li><a href="#about" className="text-nexus-light/70 hover:text-nexus-purple transition-colors">About Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-nexus-light/70 hover:text-nexus-purple transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-nexus-light/70 hover:text-nexus-purple transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-nexus-light/70 hover:text-nexus-purple transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-nexus-light/50 text-sm">
            &copy; {currentYear} NEXUS Consulting. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Social placeholders */}
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-nexus-light/70 hover:bg-nexus-purple hover:text-white transition-all">in</a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-nexus-light/70 hover:bg-nexus-purple hover:text-white transition-all">tw</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;