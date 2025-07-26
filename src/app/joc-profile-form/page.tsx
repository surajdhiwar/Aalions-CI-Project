'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Navigation from '../_components/Navigation';
import Footer from '../_components/Footer';

export default function JocFormPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    gender: '',
    qualification: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted:', formData);
    router.push('/joc-page');
  };

  return (
    <>
      <Navigation />
      <section
        className="relative min-h-[calc(100vh-80px)] bg-cover bg-center flex items-center justify-center px-4 py-20"
        style={{ backgroundImage: "url('/joc-form-background.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50 z-0" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-xl w-full bg-white/30 backdrop-blur-md rounded-2xl shadow-2xl p-8 space-y-6 border border-white/20"
        >
          <h2 className="text-3xl font-extrabold text-center text-white">Registration Form</h2>

          <form onSubmit={handleSubmit} className="space-y-5 text-white">
            <div>
              <label className="block mb-1 font-medium">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full rounded-md px-4 py-2 bg-white/80 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-md px-4 py-2 bg-white/80 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                required
                className="w-full rounded-md px-4 py-2 bg-white/80 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full rounded-md px-4 py-2 bg-white/80 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="" disabled>Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 font-medium">Qualification</label>
              <input
                type="text"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
                className="w-full rounded-md px-4 py-2 bg-white/80 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-yellow-400 hover:to-yellow-300 hover:text-black text-white font-semibold px-8 py-2 rounded-full shadow-lg transition duration-300"
              >
                Submit
              </motion.button>
            </div>
          </form>
        </motion.div>
      </section>
      <Footer />
    </>
  );
}
