import React from 'react';

const ExpertiseSection = () => {
  const categories = [
    {
      title: 'Management',
      skills: ['Quality Management', 'ISO 9001 Compliance', 'Agile Project Management', 'Change Management', 'Strategic Planning']
    },
    {
      title: 'Technology',
      skills: ['Information Systems', 'Data Governance', 'Artificial Intelligence', 'Cloud Architecture', 'System Integration']
    },
    {
      title: 'Methodologies',
      skills: ['BPMN/UML Modeling', 'RPA/APA Implementation', 'Decision-Making Systems', 'Lean Six Sigma', 'Design Thinking']
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="md:w-1/3 sticky top-32">
            <h2 className="text-nexus-purple font-bold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-4xl font-black text-nexus-dark mb-6">Core Competencies</h3>
            <p className="text-gray-600 text-lg mb-8">
              Our multidisciplinary team brings together deep domain knowledge across management, technology, and proven methodologies to deliver holistic solutions.
            </p>
            <div className="w-20 h-2 bg-nexus-purple rounded-full"></div>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <div key={index} className={`bg-nexus-light p-8 rounded-2xl ${index === 2 ? 'sm:col-span-2' : ''}`}>
                <h4 className="text-2xl font-bold text-nexus-dark mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-nexus-purple/20 flex items-center justify-center text-nexus-purple text-sm">
                    0{index + 1}
                  </span>
                  {category.title}
                </h4>
                <ul className="space-y-3">
                  {category.skills.map((skill, sIndex) => (
                    <li key={sIndex} className="flex items-center gap-3 text-gray-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-nexus-purple"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;