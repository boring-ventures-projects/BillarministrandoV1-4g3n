"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';

export default function HeroSection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative pt-20 pb-24 overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">
      {/* Background elements - subtle geometric shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-100/20 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-teal-100/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left column - Text content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10"
            >
              <span className="mr-1.5 text-blue-500">✦</span>
              Premium Billiards Management Solution
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900"
            >
              Manage Your <span className="text-blue-600 relative">
                Billiards Business
                <span className="absolute inset-x-0 bottom-2 h-3 bg-blue-100 -z-10 transform -rotate-1"></span>
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0"
            >
              The comprehensive solution for modern billiards venues. Streamline operations, boost revenue, and elevate your customer experience.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4 lg:justify-start"
            >
              <Link href="/signup" className="w-full sm:w-auto">
                <button
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="w-full group relative overflow-hidden flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30"
                >
                  <div className="relative z-10 flex items-center font-semibold">
                    Get Started Free
                    <ChevronRight size={16} className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                  <div className="absolute inset-0 -translate-y-full group-hover:translate-y-0 bg-blue-500 transition-all duration-300 z-0"></div>
                </button>
              </Link>
              
              <Link href="#demo" className="w-full sm:w-auto">
                <button className="w-full flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-medium text-gray-800 shadow-sm hover:bg-gray-50 transition-all duration-200">
                  <Play size={16} className="mr-2" fill="currentColor" />
                  Watch Demo
                </button>
              </Link>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="mt-4 text-sm text-gray-500 flex items-center justify-center lg:justify-start"
            >
              <span className="inline-block w-4 h-4 rounded-full bg-green-100 mr-2 flex items-center justify-center">
                <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
              </span>
              No credit card required • 14-day free trial
            </motion.p>
          </motion.div>
          
          {/* Right column - Image/Illustration */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Main dashboard preview */}
              <div className={`overflow-hidden rounded-2xl border border-gray-200/50 bg-white shadow-2xl transition-all duration-300 ${
                isHovered ? 'shadow-blue-200/50 scale-[1.02]' : ''
              }`}>
                <div className="relative">
                  {/* Browser-like header */}
                  <div className="bg-gray-100 h-8 w-full border-b border-gray-200 flex items-center px-3 space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="ml-4 bg-white rounded-md h-5 w-3/4 flex-1 mx-auto"></div>
                  </div>
                  
                  <div className="aspect-[16/9] w-full overflow-hidden" style={{ position: 'relative' }}>
                    <Image
                      src="/images/dashboard-preview.jpg"
                      alt="BillarMinistrando Dashboard"
                      width={800}
                      height={450}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating elements with clean shadows and rounded corners */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="absolute -bottom-6 -left-6 rounded-xl bg-white p-3 shadow-lg"
              >
                <div className="flex items-center">
                  <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                    <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">Today's Revenue</p>
                    <p className="text-sm font-bold text-gray-900">$1,549.00</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -right-6 top-1/4 rounded-xl bg-white p-3 shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse"></span>
                    <p className="text-xs font-medium text-gray-900">18 Tables Active</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Rating badge */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.9 }}
                className="absolute -right-4 -top-4 rounded-xl bg-white p-2 shadow-lg"
              >
                <div className="flex flex-col items-center px-2 py-1">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-3.5 w-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-gray-700">Rated 4.9/5</p>
                </div>
              </motion.div>
            </div>
            
            {/* Client logos */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-8 text-center lg:text-left"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Trusted by venues worldwide</p>
              <div className="flex justify-center lg:justify-start space-x-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-20 bg-gray-200 rounded-md opacity-70"></div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
} 