'use client';
import React from 'react';
import { PhoneCall, MessageCircle, Send } from 'lucide-react';
import Link from 'next/link';

const FinalCTA: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 py-16 text-white" id="final-cta">
      <div className="max-w-5xl mx-auto text-center px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to Start Your Learning Journey?
        </h2>
        <p className="text-lg sm:text-xl mb-8">
          We're here to guide you every step of the way. Reach out directly or join our WhatsApp group for quick help!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="https://wa.me/917607676998" // Replace with your WhatsApp number
            target="_blank"
            className="inline-flex items-center justify-center bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300"
          >
            <MessageCircle className="mr-2" /> Chat on WhatsApp
          </Link>

          <Link
            href="/ContactUs"
            className="inline-flex items-center justify-center bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300"
          >
            <PhoneCall className="mr-2" /> Contact Us
          </Link>

          <Link
            href="/enrollment"
            className="inline-flex items-center justify-center bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300"
          >
            <Send className="mr-2" /> Enroll Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
