'use client';
import React from 'react';
import { Users, Briefcase, GraduationCap, School, Lightbulb } from 'lucide-react';

const audience = [
  {
    icon: <GraduationCap className="w-10 h-10 text-indigo-600" />,
    title: 'College Students',
    description: 'Upgrade your skills and gain practical experience while still in college.',
  },
  {
    icon: <Briefcase className="w-10 h-10 text-green-600" />,
    title: 'Working Professionals',
    description: 'Switch domains or upskill to stay relevant in today’s job market.',
  },
  {
    icon: <School className="w-10 h-10 text-yellow-600" />,
    title: 'Freshers',
    description: 'Jumpstart your career with industry-aligned learning and certifications.',
  },
  {
    icon: <Lightbulb className="w-10 h-10 text-pink-600" />,
    title: 'Career Changers',
    description: 'Transition into tech or explore new fields confidently and strategically.',
  },
];

const WhoShouldJoin: React.FC = () => {
  return (
    <section className="py-16 bg-white" id="who-should-join">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <Users className="mx-auto w-10 h-10 text-indigo-600 mb-2" />
          <h2 className="text-4xl font-bold text-gray-800">Who Should Join?</h2>
          <p className="text-gray-500 mt-2">This program is designed for a wide range of learners</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {audience.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 shadow-md rounded-xl p-6 text-center hover:shadow-xl transition duration-300"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoShouldJoin;
