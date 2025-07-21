'use client';

import React from 'react';
import {
  Briefcase,
  Bot,
  FileText,
  Laptop2,
  Rocket
} from 'lucide-react';

const categories = [
  {
    icon: <Briefcase className="w-7 h-7" />,
    title: 'Job Communication Mastery',
    description:
      'Real business scenarios, global interviews, meetings, and teamwork in English—build the foundation to succeed in tech and non-tech roles.',
    detail:
      'Focused modules for cross-border projects, interview clinics, remote work simulations, and global career prep.',
  },
  {
    icon: <Bot className="w-7 h-7" />,
    title: 'AI-Powered English Fluency',
    description:
      '24/7 practice with AI: instant grammar correction, voice labs, and feedback dashboards. Personalized progress tracking for interviews and presentations.',
    detail:
      'Roleplay with AI, mock interviews, automated voice scoring, and tailored lesson paths.',
  },
  {
    icon: <FileText className="w-7 h-7" />,
    title: 'Business Writing & Email Skills',
    description:
      'Master top-impact professional writing: emails, reports, and global workplace docs for real jobs and international clients.',
    detail:
      'Live workshops, error analysis, and digital portfolio building for global positions.',
  },
  {
    icon: <Laptop2 className="w-7 h-7" />,
    title: 'Digital Productivity (in English)',
    description:
      'Excel, Docs, presentations—learn to communicate insights in English using global workplace platforms. Project-based, demo-driven practice.',
    detail:
      'Document modeling, meeting etiquette, and automated feedback for reporting and collaboration.',
  },
  {
    icon: <Rocket className="w-7 h-7" />,
    title: 'Freelancing & Entrepreneurial English',
    description:
      'Pitch confidently, negotiate, and write proposals for clients worldwide. Learn business English for freelancing, marketing, and contracts.',
    detail:
      'Client mock calls, contract etiquette, and global email negotiation labs.',
  },
];

const CourseCategories = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-2 tracking-tight">
            Course Categories: Get JOC-Ready!
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Choose your focus, level up your English, and get ready for international careers!
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-7">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group cursor-pointer hover:shadow-xl border-none bg-white/90 rounded-3xl overflow-hidden p-6 shadow-md flex flex-col gap-2 transition-all hover:-translate-y-1"
            >
              <div className="flex justify-center mb-2">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-600 via-cyan-400 to-purple-700 text-white rounded-2xl flex items-center justify-center text-3xl shadow-md">
                  {cat.icon}
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-lg font-bold text-blue-900 mb-1">{cat.title}</h4>
                <p className="text-blue-600 font-semibold text-xs mb-1">{cat.description}</p>
                <p className="text-sm text-gray-700">{cat.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCategories;
