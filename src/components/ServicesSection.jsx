import React from 'react';
import { CheckCircle, Cpu, BrainCircuit, BarChart3 } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: <CheckCircle size={32} />,
      title: 'Quality Management & ISO 9001',
      description: 'Comprehensive quality management systems implementation and ISO 9001 certification support to ensure operational excellence and compliance.'
    },
    {
      icon: <Cpu size={32} />,
      title: 'Business Process Automation',
      description: 'Streamline operations with Robotic Process Automation (RPA) and Algorithmic Process Automation (APA) to reduce manual effort and errors.'
    },
    {
      icon: <BrainCircuit size={32} />,
      title: 'Artificial Intelligence Solutions',
      description: 'Leverage cutting-edge AI technologies to optimize workflows, predict trends, and unlock new capabilities within your organization.'
    },
    {
      icon: <BarChart3 size={32} />,
      title: 'Decision-Making Dashboards',
      description: 'Custom analytics and visualization dashboards that transform complex data into actionable insights for strategic decision-making.'
    }
  ];

  return (
    <section id="services" className="py-24 bg-nexus-light">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-nexus-purple font-bold tracking-wider uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-black text-nexus-dark mb-6">Comprehensive Solutions for Modern Organizations</h3>
          <p className="text-gray-600 text-lg">
            We provide end-to-end consulting and implementation services designed to modernize your operations and drive sustainable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 border border-gray-100"
            >
              <div className="w-16 h-16 bg-nexus-purple/10 rounded-xl flex items-center justify-center text-nexus-purple mb-6 group-hover:bg-nexus-purple group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold text-nexus-dark mb-4">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;