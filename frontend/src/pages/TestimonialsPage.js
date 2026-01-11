import React, { useState } from 'react';
import { FiCode, FiSmartphone, FiTrendingUp, FiPenTool } from 'react-icons/fi';

const ServicesPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const services = [
    {
      category: 'development',
      icon: <FiCode />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies like React, Node.js, and more.',
      features: ['Responsive Design', 'E-commerce Solutions', 'CMS Development', 'API Integration']
    },
    {
      category: 'development',
      icon: <FiSmartphone />,
      title: 'Mobile Apps',
      description: 'iOS and Android applications that provide seamless user experiences across all devices.',
      features: ['Native Apps', 'Cross-Platform', 'App Store Deployment', 'Push Notifications']
    },
    {
      category: 'design',
      icon: <FiPenTool />, // Changed to FiPenTool
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive designs that enhance user experience and drive engagement.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems']
    },
    {
      category: 'marketing',
      icon: <FiTrendingUp />,
      title: 'Digital Marketing',
      description: 'Strategies to boost your online presence, reach target audiences, and drive conversions.',
      features: ['SEO', 'Social Media', 'Content Marketing', 'PPC Campaigns']
    }
  ];

  const filters = [
    { id: 'all', label: 'All Services' },
    { id: 'development', label: 'Development' },
    { id: 'design', label: 'Design' },
    { id: 'marketing', label: 'Marketing' }
  ];

  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(service => service.category === activeFilter);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Comprehensive digital solutions tailored to your business needs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeFilter === filter.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredServices.map((service, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-6">
                <div className="text-white text-2xl">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{service.description}</p>
              
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center">
                    <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mr-3">
                      <div className="w-2 h-2 rounded-full bg-green-600 dark:bg-green-400" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '01', title: 'Discovery', desc: 'Understand your goals and requirements' },
              { number: '02', title: 'Planning', desc: 'Create detailed strategy and roadmap' },
              { number: '03', title: 'Execution', desc: 'Develop and implement solutions' },
              { number: '04', title: 'Launch & Support', desc: 'Deploy and provide ongoing support' }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;