'use client';
import Link from 'next/link';
import React from 'react';

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-900 via-purple-800 to-black">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto bg-white/10 rounded-2xl px-10 py-16 backdrop-blur-md shadow-2xl">
          <h3 className="text-3xl font-bold text-yellow-400 mb-4">
            💼 Ready for Your Dream Job?
          </h3>
          <p className="text-xl text-white mb-8">
            Book a free 1-on-1 counseling call, try our JOC demo class, or get instant assessment to find your perfect path.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-10 py-4 rounded-full shadow-lg transform hover:scale-105 transition">
              Book Free Career Call
            </button>
         <Link href={"/book-demo"}>   <button className="bg-white/10 border-2 border-yellow-400 text-yellow-400 font-semibold px-10 py-4 rounded-full shadow-lg transform hover:scale-105 hover:bg-yellow-400 hover:text-black transition">
              Book Demo 
            </button></Link>
          </div>
          <div className="mt-8 text-gray-100 text-sm flex flex-col gap-2 opacity-90">
            <span>EMI options | 24/7 mentor support | Global job assistance</span>
            <span>
              Contact: support@aalionsinfotech.com | WhatsApp: +91-7607676998
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
