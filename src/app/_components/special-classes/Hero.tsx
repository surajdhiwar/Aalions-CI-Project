// app/special-class/_components/HeroSection.tsx
'use client'

import React from 'react';
import { Button } from '~/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <motion.div
      className="text-center py-12 px-6 md:px-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <section>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Spoken English with PDCC</h1>
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          A premium spoken English and communication training course designed for students,
          professionals, and job-seekers who want to speak fluently, confidently, and with impact.
        </p>
        <Link href="/enrollment">
          <Button className="text-lg px-6 py-3">Enroll Now</Button>
        </Link>
      </section>
    </motion.div>
  );
}
