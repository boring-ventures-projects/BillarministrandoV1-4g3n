"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Table, CreditCard, BarChart3, CalendarClock, Users, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <Table className="h-5 w-5" />,
    title: "Table Management",
    description: "Track table usage in real-time. Manage reservations, monitor time spent, and optimize occupancy.",
    image: "/images/table-management.jpg",
  },
  {
    icon: <CreditCard className="h-5 w-5" />,
    title: "Point of Sale",
    description: "Complete POS system for food, beverages, and merchandise. Process payments and manage tabs.",
    image: "/images/pos-system.jpg",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Business Analytics",
    description: "Comprehensive reports on revenue, table occupancy, peak hours, and customer preferences.",
    image: "/images/analytics-dashboard.jpg",
  },
  {
    icon: <CalendarClock className="h-5 w-5" />,
    title: "Reservation System",
    description: "Online booking system that integrates with your website. Customers can reserve tables in advance.",
    image: "/images/reservation-system.jpg",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Customer Management",
    description: "Build loyalty with customer profiles, track preferences, and implement rewards programs.",
    image: "/images/customer-management.jpg",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Secure Cloud Platform",
    description: "Your data is securely stored in the cloud, accessible anywhere with enterprise-grade security.",
    image: "/images/secure-cloud.jpg",
  }
];

export default function FeaturesSection() {
  const { ref: sectionRef, inView: sectionInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="features" className="py-20 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 mb-4"
          >
            <span className="mr-1.5 text-blue-500">✦</span>
            Comprehensive Features
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Everything You Need To <span className="text-blue-600 relative">
              Succeed
              <span className="absolute inset-x-0 bottom-2 h-3 bg-blue-100 -z-10 transform -rotate-1"></span>
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Powerful tools designed specifically for billiards venues to streamline operations and enhance guest experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const { ref, inView } = useInView({
              triggerOnce: true,
              threshold: 0.1,
            });

            return (
              <motion.div
                key={index}
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200/50 overflow-hidden flex flex-col h-full transform hover:-translate-y-1"
              >
                <div className="h-44 w-full relative overflow-hidden" style={{ position: 'relative' }}>
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center">
                      <div className="bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-2 mr-3">
                        <div className="rounded-full bg-blue-600 p-1.5 text-white">
                          {feature.icon}
                        </div>
                      </div>
                      <h3 className="font-bold text-white text-lg drop-shadow-sm">{feature.title}</h3>
                    </div>
                  </div>
                </div>
                
                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-gray-600 mb-4 flex-grow">{feature.description}</p>
                  
                  <div className="text-blue-600 font-medium flex items-center mt-auto">
                    Learn more
                    <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <a 
            href="#" 
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300"
          >
            Explore All Features
            <svg className="w-4 h-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
} 