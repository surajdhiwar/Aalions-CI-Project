// app/special-class/_components/HighlightsSection.tsx
'use client'

import React from 'react';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  "Fluent & confident English speaking",
  "Group discussions & interview prep",
  "Vocabulary, grammar & fluency drills",
  "Accent neutralization & clarity",
  "Public speaking & presentations",
  "Real-time conversation practice",
];

export default function HighlightsSection() {
  return (
    <motion.section
      className="bg-gray-50 py-12 px-6 md:px-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">What's Included in the Program</h2>
        <p className="text-gray-600 mb-10">
          Our course focuses on practical communication skills with a deep emphasis on real-world speaking situations.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {highlights.map((point, index) => (
            <li key={index} className="flex items-start gap-3 text-lg text-gray-800">
              <CheckCircle className="text-green-500 mt-1" size={22} />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
