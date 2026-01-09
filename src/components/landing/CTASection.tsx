'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

export default function CTASection() {
  const [isHovered, setIsHovered] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background with gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-800 opacity-95"></div>
      
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/grid-pattern.svg')] bg-repeat"></div>
      </div>
      
      {/* Subtle geometric shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white opacity-5 -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white opacity-5 translate-y-1/2 -translate-x-1/4"></div>
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-white mb-6"
              >
                SPECIAL OFFER
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight"
              >
                Ready to Transform Your Billiards Venue?
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-lg text-blue-100 mb-8 max-w-lg mx-auto lg:mx-0"
              >
                Join hundreds of billiards business owners who have increased revenue and enhanced customer satisfaction with our platform.
              </motion.p>
              
              <motion.ul 
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="space-y-4 mb-8 max-w-md mx-auto lg:mx-0"
              >
                {[
                  'No hardware required - works on any device',
                  'Easy setup process - be up and running in minutes',
                  'Dedicated support for billiards businesses',
                  'Regular updates with new features and improvements',
                ].map((item, index) => (
                  <motion.li 
                    key={index} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    className="flex items-start text-white"
                  >
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-400/20 flex items-center justify-center mr-3 mt-0.5">
                      <Check className="w-3 h-3 text-white" />
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center gap-4 sm:gap-4 mb-4 justify-center lg:justify-start"
              >
                <Link href="/signup">
                  <button
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="w-full sm:w-auto group relative overflow-hidden flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <span className="flex items-center">
                      Get Started Free
                      <ChevronRight size={16} className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </button>
                </Link>
                
                <Link href="/demo">
                  <button className="w-full sm:w-auto flex items-center justify-center rounded-xl bg-transparent border border-white/30 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-all duration-300">
                    Schedule a Demo
                  </button>
                </Link>
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.8 }}
                className="text-sm text-blue-200"
              >
                <span className="opacity-70">No credit card required. 14-day free trial.</span>
              </motion.p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
              <div className="text-center mb-6">
                <motion.h3 
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="text-2xl font-bold text-gray-900 mb-2"
                >
                  Get Started in Minutes
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="text-gray-600"
                >
                  Create your account and start optimizing your business today
                </motion.p>
              </div>
              
              <motion.form 
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="business-name" className="block text-sm font-medium text-gray-700 mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    id="business-name"
                    className="w-full px-4 py-3 text-gray-700 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="Enter your business name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 text-gray-700 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="you@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className="w-full px-4 py-3 text-gray-700 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="Create a password"
                  />
                </div>
                
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-4 rounded-xl transition-colors shadow-lg hover:shadow-xl shadow-blue-500/20 relative overflow-hidden group"
                  >
                    <span className="relative z-10">Create Free Account</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 group-hover:opacity-0 transition-opacity duration-300"></span>
                  </button>
                </div>
              </motion.form>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                className="mt-4 text-center"
              >
                <p className="text-sm text-gray-500">
                  By signing up, you agree to our{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                    Terms
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                    Privacy Policy
                  </a>
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                className="mt-8 border-t border-gray-100 pt-6"
              >
                <div className="flex flex-col items-center">
                  <p className="text-sm text-gray-500 mb-4">Trusted by billiards venues worldwide</p>
                  <div className="flex justify-center space-x-8">
                    <div className="w-16 h-8 bg-gray-200 rounded-md"></div>
                    <div className="w-16 h-8 bg-gray-200 rounded-md"></div>
                    <div className="w-16 h-8 bg-gray-200 rounded-md"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
} 