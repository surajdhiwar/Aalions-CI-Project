'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Presentation, FileText, Users, BookOpenCheck } from 'lucide-react';

const weeks = [
  {
    title: 'Week 1: Grammar Foundation',
    icon: <BookOpenCheck className="w-8 h-8 text-indigo-600" />,
    details: 'Parts of speech, tenses, and sentence structure for clear communication.',
  },
  {
    title: 'Week 2: Vocabulary Boost',
    icon: <FileText className="w-8 h-8 text-green-600" />,
    details: 'Learn 500+ new words with usage in daily life and industry-specific contexts.',
  },
  {
    title: 'Week 3: Speaking & Listening',
    icon: <Users className="w-8 h-8 text-rose-500" />,
    details: 'Group discussions, listening practices, and accent training.',
  },
  {
    title: 'Week 4: Presentations & Debate',
    icon: <Presentation className="w-8 h-8 text-yellow-600" />,
    details: 'Deliver presentations, participate in debates, and gain public speaking skills.',
  },
  {
    title: 'Week 5: Interview Mastery',
    icon: <CalendarCheck className="w-8 h-8 text-purple-600" />,
    details: 'Mock interviews, HR questions, and feedback to boost performance.',
  },
];

export default function WeeklyCurriculum() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Weekly Curriculum Overview
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {weeks.map((week, index) => (
            <motion.div
              key={index}
              className="p-6 bg-gradient-to-br from-purple-50 to-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gray-100 p-3 rounded-full">
                  {week.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{week.title}</h3>
              </div>
              <p className="text-gray-600 text-sm">{week.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
