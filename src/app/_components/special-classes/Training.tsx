'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, ArrowRightCircle } from 'lucide-react';
import { Card, CardContent } from '~/components/ui/card';

const trainingPrograms = [
  {
    title: "English Foundation (Personal)",
    description: "Build a strong foundation in English grammar, vocabulary, and basic conversation skills suitable for beginners.",
    href: "/english-foundation-course",
  },
  {
    title: "English Business (Personal)",
    description: "Develop professional communication, email writing, and presentation skills tailored for business environments.",
    href: "/english-business-course",
  },
  {
    title: "English Advanced (Personal)",
    description: "Master advanced grammar, fluent communication, and high-level comprehension to communicate confidently in complex settings.",
    href: "/english-advanced-course",
  },
  {
    title: "Soft Skill Personal Training",
    description: "Improve soft skills including public speaking, teamwork, leadership, time management, and emotional intelligence.",
    href: "/soft-skills-personal-training",
  },
  {
    title: "Corporate Training (English)",
    description: "Customized English training programs for corporate teams focused on workplace communication and collaboration.",
    href: "/corporate-training-english",
  },
];

export default function TrainingPrograms() {
  return (
    <section className="py-16 px-4 md:px-12 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold flex justify-center items-center gap-2 text-black">
          <Sparkles className="w-8 h-8 text-black" />
          Our Training Programs
        </h2>
        <p className="text-gray-700 mt-4 max-w-2xl mx-auto">
          Choose from our personalized English and soft skill training programs designed to boost your confidence and communication.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {trainingPrograms.map((program, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            viewport={{ once: true }}
          >
            <Link href={program.href}>
              <Card className="h-full border border-gray-200 hover:border-blue-500 transition-all duration-300 shadow-md hover:shadow-lg rounded-2xl group cursor-pointer bg-white hover:bg-blue-50">
                <CardContent className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-3 group-hover:text-blue-800">
                      {program.title}
                    </h3>
                    <p className="text-gray-700 text-sm group-hover:text-gray-800 mb-4">
                      {program.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-semibold text-sm group-hover:underline">
                      Learn More
                    </span>
                    <ArrowRightCircle className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
