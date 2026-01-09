"use client";

import Image from 'next/image';
import Link from 'next/link';

const steps = [
  {
    id: 1,
    title: "Sign Up",
    description: "Create your free account in less than 2 minutes. No credit card required to get started.",
    icon: "/icons/signup-icon.svg",
    imageUrl: "/images/signup-screen.jpg"
  },
  {
    id: 2,
    title: "Set Up Your Venue",
    description: "Add your tables, products, and services to customize the platform for your business.",
    icon: "/icons/setup-icon.svg",
    imageUrl: "/images/venue-setup.jpg"
  },
  {
    id: 3,
    title: "Manage Tables",
    description: "Track table usage, handle reservations, and process payments all in one place.",
    icon: "/icons/manage-icon.svg",
    imageUrl: "/images/table-management.jpg"
  },
  {
    id: 4,
    title: "Grow Revenue",
    description: "Use reports and insights to identify opportunities and increase your business profits.",
    icon: "/icons/growth-icon.svg",
    imageUrl: "/images/analytics-dashboard.jpg"
  }
];

export default function HowItWorksSection() {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Our platform makes managing your billiards venue simple with these easy steps
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/4 left-0 right-0 h-0.5 bg-teal-100 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow flex flex-col items-center text-center">
                <div className="bg-teal-50 p-3 rounded-full mb-4 border-2 border-teal-100">
                  <div className="w-10 h-10 flex items-center justify-center">
                    <span className="text-teal-700 font-bold">{step.id}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{step.description}</p>
                
                <div className="mt-auto w-full h-32 relative rounded overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <Image
                    src={step.imageUrl}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-8 md:mt-10 text-center">
          <Link 
            href="/signup" 
            className="inline-flex items-center bg-teal-600 text-white font-medium px-4 py-2 text-sm rounded-md hover:bg-teal-700 transition-colors"
          >
            Get Started Free
          </Link>
          <p className="text-xs text-gray-500 mt-2">No credit card required</p>
        </div>
      </div>
    </section>
  );
} 