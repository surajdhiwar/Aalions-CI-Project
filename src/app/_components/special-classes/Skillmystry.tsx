'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MessageCircle, Users, BookOpen } from 'lucide-react';

const skills = [
  {
    title: 'Fluency & Grammar',
    icon: <Brain className="w-10 h-10 text-indigo-600" />,
    description: 'Master spoken English fluency with grammar precision through guided sessions and real-world usage.',
  },
  {
    title: 'Confidence Building',
    icon: <Users className="w-10 h-10 text-yellow-500" />,
    description: 'Develop speaking confidence with stage exposure, debates, and regular evaluations.',
  },
  {
    title: 'Effective Communication',
    icon: <MessageCircle className="w-10 h-10 text-rose-500" />,
    description: 'Improve clarity, expression, and tone for both personal and professional communication.',
  },
  {
    title: 'Vocabulary & Reading',
    icon: <BookOpen className="w-10 h-10 text-green-600" />,
    description: 'Enhance vocabulary and comprehension with structured reading & retention techniques.',
  },
];

export default function SkillMastery() {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-10 text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Skills You'll Master
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="mb-4">{skill.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{skill.title}</h3>
              <p className="text-gray-600 text-sm">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
