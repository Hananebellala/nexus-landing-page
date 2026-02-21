import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Hero from '@/components/Hero.jsx';
import ServicesSection from '@/components/ServicesSection.jsx';
import ExpertiseSection from '@/components/ExpertiseSection.jsx';
import AboutSection from '@/components/AboutSection.jsx';
import ContactSection from '@/components/ContactSection.jsx';
import Footer from '@/components/Footer.jsx';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-nexus-light font-satoshi">
      <Helmet>
        <title>NEXUS Consulting | Intelligent Solutions</title>
        <meta name="description" content="Transform your organization with intelligent solutions, quality management, and digital transformation." />
      </Helmet>
      
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <ExpertiseSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;