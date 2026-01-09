"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, HelpCircle } from 'lucide-react';

// Define the features for each pricing tier - with shorter descriptions
const tiers = [
  {
    name: "Starter",
    price: {
      monthly: 49,
      yearly: 39,
    },
    description: "For small venues with up to 5 tables",
    features: [
      "5 tables maximum",
      "Table management",
      "Basic POS system",
      "Customer database",
      "Email support",
      "Basic reporting",
    ],
    cta: "Start free trial",
    popular: false,
  },
  {
    name: "Professional",
    price: {
      monthly: 99,
      yearly: 79,
    },
    description: "For established venues up to 15 tables",
    features: [
      "15 tables maximum",
      "Advanced table management",
      "Full POS system",
      "Inventory management",
      "Customer loyalty program",
      "Reservation system",
      "Tournament management",
      "Priority support",
    ],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: {
      monthly: 199,
      yearly: 159,
    },
    description: "For large or multi-location businesses",
    features: [
      "Unlimited tables",
      "Multi-location management",
      "Advanced POS integrations",
      "Staff scheduling",
      "Advanced inventory",
      "VIP customer management",
      "Custom analytics",
      "API access",
      "24/7 support",
    ],
    cta: "Contact sales",
    popular: false,
  },
];

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const discount = 20; // 20% yearly discount

  return (
    <section id="pricing" className="bg-gradient-to-b from-white to-gray-50">
      <div className="text-center mb-6">
        <h2 className="font-bold text-gray-900 mb-2">
          Simple, Transparent Pricing
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose the plan that fits your billiards venue's needs. All plans include a 14-day free trial.
        </p>
        
        <div className="mt-5 inline-flex items-center p-1 bg-gray-100 rounded-full">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`py-1.5 px-4 rounded-full text-sm font-medium transition-colors ${
              billingCycle === 'monthly' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`py-1.5 px-4 rounded-full text-sm font-medium transition-colors relative ${
              billingCycle === 'yearly' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            Yearly
            <span className="absolute -top-2 -right-2 bg-teal-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              Save {discount}%
            </span>
          </button>
        </div>
      </div>

      <div className="features-grid md:grid-cols-3">
        {tiers.map((tier, index) => (
          <div
            key={tier.name}
            className={`relative rounded-lg overflow-hidden border shadow-sm hover:shadow-md transition-all ${
              tier.popular 
                ? 'border-teal-500 md:scale-105 md:z-10' 
                : 'border-gray-200'
            }`}
          >
            {tier.popular && (
              <div className="absolute top-0 left-0 right-0 bg-teal-500 text-white text-center text-xs font-medium py-1">
                Most Popular
              </div>
            )}
            
            <div className={`p-4 ${tier.popular ? 'pt-7' : 'pt-4'}`}>
              <h3 className="font-bold text-gray-900 mb-1">{tier.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{tier.description}</p>
              
              <div className="flex items-baseline mb-3">
                <span className="text-2xl font-bold text-gray-900">
                  ${billingCycle === 'monthly' ? tier.price.monthly : tier.price.yearly}
                </span>
                <span className="text-gray-600 ml-1 text-sm">/ month</span>
              </div>
              
              {billingCycle === 'yearly' && (
                <div className="mb-3 bg-green-50 text-green-700 text-xs p-1.5 rounded-md flex items-center">
                  <Check className="w-3 h-3 mr-1 flex-shrink-0" />
                  <span>
                    Save ${(tier.price.monthly * 12) - (tier.price.yearly * 12)} per year
                  </span>
                </div>
              )}
              
              <button
                className={`w-full py-2 px-4 rounded-md text-center text-sm font-medium transition-colors mb-4 ${
                  tier.popular
                    ? 'bg-teal-600 text-white hover:bg-teal-700'
                    : 'bg-white text-teal-600 border border-teal-600 hover:bg-teal-50'
                }`}
              >
                {tier.cta}
              </button>
              
              <div>
                <p className="font-medium text-sm text-gray-900 mb-2">Includes:</p>
                <ul className="space-y-1.5">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-4 h-4 text-teal-500 mr-1.5 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-4 max-w-2xl mx-auto">
        <div className="flex flex-col md:flex-row items-center">
          <div className="mb-3 md:mb-0 md:mr-5">
            <HelpCircle className="w-7 h-7 text-teal-600 mx-auto md:mx-0" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-1 text-center md:text-left">
              Need a custom solution?
            </h3>
            <p className="text-sm text-gray-600 mb-2 text-center md:text-left">
              We offer custom plans for franchises and large enterprises with specific requirements.
            </p>
            <div className="flex justify-center md:justify-start">
              <a 
                href="#" 
                className="inline-flex items-center text-teal-600 text-sm font-medium hover:text-teal-800"
              >
                Contact our sales team
                <svg className="w-3 h-3 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600 mb-3">
          All plans include a 14-day free trial. No credit card required.
        </p>
        <div className="flex flex-wrap justify-center gap-3 text-xs">
          <div className="flex items-center">
            <Check className="w-3 h-3 text-teal-500 mr-1" />
            <span className="text-gray-700">Secure data</span>
          </div>
          <div className="flex items-center">
            <Check className="w-3 h-3 text-teal-500 mr-1" />
            <span className="text-gray-700">Cancel anytime</span>
          </div>
          <div className="flex items-center">
            <Check className="w-3 h-3 text-teal-500 mr-1" />
            <span className="text-gray-700">24/7 support</span>
          </div>
          <div className="flex items-center">
            <Check className="w-3 h-3 text-teal-500 mr-1" />
            <span className="text-gray-700">Regular updates</span>
          </div>
        </div>
      </div>
    </section>
  );
} 