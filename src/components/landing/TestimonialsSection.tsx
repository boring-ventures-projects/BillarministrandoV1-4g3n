'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

// Shorter testimonials
const testimonials = [
  {
    name: "Michael Rodriguez",
    role: "Owner, Cue Master Billiards",
    image: "/images/testimonials/michael.jpg",
    content: "Since implementing this platform, we've seen a 30% increase in table utilization and revenue. The system has streamlined our operations significantly.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Manager, Pocket Billiards Club",
    image: "/images/testimonials/sarah.jpg",
    content: "The analytics feature has been a game-changer. We've optimized staffing during peak hours and created more effective promotions.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Owner, Eight Ball Lounge",
    image: "/images/testimonials/david.jpg",
    content: "Our customers love the online reservation system. It's reduced no-shows and helped us manage our venue more efficiently.",
    rating: 4,
  },
  {
    name: "Maria Garcia",
    role: "Director, Championship Billiards",
    image: "/images/testimonials/maria.jpg",
    content: "The tournament management feature has allowed us to host professional-level competitions with ease. Registration and scoring are seamless.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Owner, Cue & Cushion",
    image: "/images/testimonials/james.jpg",
    content: "The POS system integrates perfectly with our food and beverage service. We can track everything in one place, from table time to bar tabs.",
    rating: 4,
  },
  {
    name: "Olivia Taylor",
    role: "Manager, Elite Snooker Club",
    image: "/images/testimonials/olivia.jpg",
    content: "We switched from another system and the difference is night and day. The interface is intuitive, and our staff required minimal training.",
    rating: 5,
  }
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  // Function to render star rating
  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <Star 
        key={i}
        size={14}
        className={`${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  // Auto-rotate testimonials
  useEffect(() => {
    if (!autoplay) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [autoplay]);

  // Handle navigation
  const handlePrev = () => {
    setAutoplay(false);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setAutoplay(false);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Pagination dots
  const handleDotClick = (index: number) => {
    setAutoplay(false);
    setActiveIndex(index);
  };

  return (
    <section id="testimonials" className="bg-gray-50">
      <div className="text-center mb-6">
        <h2 className="font-bold text-gray-900 mb-2">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover how billiard venue owners are transforming their businesses with our platform.
        </p>
      </div>

      <div className="relative">
        {/* Featured testimonial */}
        <div className="relative max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-5 relative z-10 overflow-hidden">
            {/* Decorative elements - smaller */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-16 h-16 bg-teal-100 rounded-full opacity-50"></div>
            <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-20 h-20 bg-teal-50 rounded-full opacity-50"></div>

            <div className="relative z-10">
              <div className="flex items-center mb-3">
                <div className="relative h-10 w-10 mr-3 rounded-full overflow-hidden border-2 border-teal-500">
                  <Image
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{testimonials[activeIndex].name}</h3>
                  <p className="text-xs text-gray-600">{testimonials[activeIndex].role}</p>
                  <div className="flex mt-1">
                    {renderStars(testimonials[activeIndex].rating)}
                  </div>
                </div>
              </div>

              <blockquote>
                <div className="text-md font-medium text-gray-800 mb-2">
                  "{testimonials[activeIndex].content}"
                </div>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-center mt-4">
          <button
            onClick={handlePrev}
            className="mx-1 p-1.5 rounded-full bg-white shadow-sm hover:bg-teal-50 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-teal-600" />
          </button>
          
          <div className="flex items-center mx-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`mx-0.5 w-2 h-2 rounded-full transition-colors ${
                  index === activeIndex ? 'bg-teal-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={handleNext}
            className="mx-1 p-1.5 rounded-full bg-white shadow-sm hover:bg-teal-50 transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-teal-600" />
          </button>
        </div>
      </div>

      {/* Testimonial grid for larger screens - more compact */}
      <div className="mt-6 hidden md:block">
        <div className="features-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              onClick={() => handleDotClick(index)}
              className={`feature-card bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
                index === activeIndex ? 'ring-1 ring-teal-500' : ''
              }`}
            >
              <div className="flex items-center mb-2">
                <div className="relative h-8 w-8 mr-2 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-xs text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-2">
                {renderStars(testimonial.rating)}
              </div>
              <p className="text-xs text-gray-700 line-clamp-3">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center">
        <a 
          href="#" 
          className="inline-flex items-center bg-teal-600 text-white text-sm font-medium py-2 px-4 rounded-md hover:bg-teal-700 transition-colors"
        >
          Read all customer stories
          <ChevronRight className="ml-1.5 w-3 h-3" />
        </a>
      </div>
    </section>
  );
} 