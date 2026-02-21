import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We will get back to you shortly.",
      duration: 5000,
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-nexus-light">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Contact Info */}
          <div className="md:w-2/5 bg-nexus-dark p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-nexus-purple/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-2">Get in Touch</h3>
              <p className="text-nexus-light/70 mb-10">Ready to start your transformation journey? Contact us today.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-nexus-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-nexus-light/70 mb-1">Email Us</h4>
                    <a href="mailto:contact@nexus-consulting.com" className="text-lg hover:text-nexus-purple transition-colors">contact@nexus-consulting.com</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-nexus-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-nexus-light/70 mb-1">Call Us</h4>
                    <p className="text-lg">+213 664657992</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-nexus-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-nexus-light/70 mb-1">Location</h4>
                    <p className="text-lg">Oued Smar<br/>Algiers, Algeria</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:w-3/5 p-12">
            <h3 className="text-2xl font-bold text-nexus-dark mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-nexus-purple focus:ring-2 focus:ring-nexus-purple/20 outline-none transition-all bg-gray-50 text-gray-900"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-nexus-purple focus:ring-2 focus:ring-nexus-purple/20 outline-none transition-all bg-gray-50 text-gray-900"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-nexus-purple focus:ring-2 focus:ring-nexus-purple/20 outline-none transition-all bg-gray-50 text-gray-900 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full py-4 bg-nexus-purple hover:bg-nexus-purple/90 text-white rounded-lg font-bold transition-all flex items-center justify-center gap-2"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;