import React, { useState } from 'react';
import { FiChevronDown, FiSearch } from 'react-icons/fi';

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer a comprehensive range of digital services including web development, mobile app development, UI/UX design, digital marketing, SEO optimization, and cloud solutions.',
      category: 'services'
    },
    {
      question: 'How much do your services cost?',
      answer: 'Our pricing varies based on project requirements, complexity, and scope. We offer custom quotes after understanding your specific needs. Contact us for a free consultation and detailed pricing.',
      category: 'pricing'
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines depend on complexity. Simple websites take 2-4 weeks, while complex applications can take 2-6 months. We provide detailed timelines during the planning phase.',
      category: 'process'
    },
    {
      question: 'Do you offer ongoing support?',
      answer: 'Yes, we offer various support plans including maintenance, updates, and technical support. We ensure your digital products continue to perform optimally.',
      category: 'support'
    },
    {
      question: 'What technologies do you use?',
      answer: 'We use modern technologies including React, Next.js, Node.js, Python, Flutter, AWS, and more. We choose the best stack for each project based on requirements.',
      category: 'technology'
    },
    {
      question: 'Can you work with existing teams?',
      answer: 'Absolutely! We can collaborate with your in-house teams, provide specialized expertise, or work as an extension of your existing development team.',
      category: 'collaboration'
    },
    {
      question: 'Do you provide design services?',
      answer: 'Yes, we have a dedicated team of UI/UX designers who create beautiful, user-friendly designs that align with your brand and business goals.',
      category: 'design'
    },
    {
      question: 'How do you ensure quality?',
      answer: 'We follow rigorous testing processes including unit testing, integration testing, and user acceptance testing. We also conduct code reviews and maintain documentation.',
      category: 'quality'
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">FAQ</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Find answers to common questions about our services and processes.
          </p>
          
          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          {filteredFaqs.length > 0 ? (
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <span className="font-semibold text-lg">{faq.question}</span>
                    <FiChevronDown
                      className={`transform transition-transform ${
                        activeIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {activeIndex === index && (
                    <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700">
                      <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
                      <div className="mt-3">
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm">
                          {faq.category}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">No questions found. Try a different search term.</p>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
            <p className="mb-6 text-blue-100">
              Can't find the answer you're looking for? Our team is here to help.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;