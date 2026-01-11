import React, { useState } from 'react';
import { FiCheck, FiX, FiHelpCircle } from 'react-icons/fi';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses',
      monthlyPrice: '$99',
      yearlyPrice: '$999',
      features: [
        { included: true, text: '5 Page Website' },
        { included: true, text: 'Basic SEO' },
        { included: true, text: 'Mobile Responsive' },
        { included: false, text: 'E-commerce' },
        { included: false, text: 'Premium Support' },
        { included: false, text: 'Advanced Analytics' }
      ],
      popular: false
    },
    {
      name: 'Professional',
      description: 'Ideal for growing businesses',
      monthlyPrice: '$299',
      yearlyPrice: '$2,999',
      features: [
        { included: true, text: 'Unlimited Pages' },
        { included: true, text: 'Advanced SEO' },
        { included: true, text: 'E-commerce Ready' },
        { included: true, text: 'Priority Support' },
        { included: true, text: 'Basic Analytics' },
        { included: false, text: 'Custom Integrations' }
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      description: 'For large scale businesses',
      monthlyPrice: '$599',
      yearlyPrice: '$5,999',
      features: [
        { included: true, text: 'Custom Development' },
        { included: true, text: 'Full SEO Suite' },
        { included: true, text: 'Advanced E-commerce' },
        { included: true, text: '24/7 Premium Support' },
        { included: true, text: 'Advanced Analytics' },
        { included: true, text: 'Custom Integrations' }
      ],
      popular: false
    }
  ];

  const faqs = [
    {
      question: 'Can I change plans later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time.'
    },
    {
      question: 'Do you offer custom pricing?',
      answer: 'Yes, contact us for custom enterprise solutions.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'We offer a 14-day money-back guarantee on all plans.'
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Choose the perfect plan for your business needs. All plans include our core features.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-100 dark:bg-gray-800 rounded-full p-1 mb-12">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
              }`}
            >
              Yearly <span className="ml-1 text-sm text-green-500">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 shadow-lg ${
                plan.popular
                  ? 'border-2 border-blue-500 bg-white dark:bg-gray-800'
                  : 'bg-white dark:bg-gray-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="px-4 py-1 bg-blue-600 text-white rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{plan.description}</p>
                
                <div className="mb-4">
                  <span className="text-5xl font-bold">
                    {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>

                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  Get Started
                </button>
              </div>

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center">
                    {feature.included ? (
                      <FiCheck className="text-green-500 mr-3 flex-shrink-0" />
                    ) : (
                      <FiX className="text-gray-300 dark:text-gray-600 mr-3 flex-shrink-0" />
                    )}
                    <span
                      className={
                        feature.included
                          ? 'text-gray-700 dark:text-gray-300'
                          : 'text-gray-400 dark:text-gray-500'
                      }
                    >
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <div className="flex items-start">
                  <FiHelpCircle className="text-blue-500 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">{faq.question}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Solution CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Need a Custom Solution?</h2>
            <p className="mb-6 text-blue-100">
              Have unique requirements? Contact us for a custom quote tailored to your specific needs.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Request Custom Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;