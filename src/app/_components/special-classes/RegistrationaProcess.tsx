'use client';
import React from 'react';
import { CheckCircle, User, BookOpen, CreditCard, Rocket } from 'lucide-react';

const steps = [
  {
    icon: <User className="w-8 h-8 text-blue-600" />,
    title: 'Step 1',
    description: 'Fill in your personal details in the registration form.',
  },
  {
    icon: <BookOpen className="w-8 h-8 text-green-600" />,
    title: 'Step 2',
    description: 'Choose your preferred course and learning schedule.',
  },
  {
    icon: <CreditCard className="w-8 h-8 text-yellow-600" />,
    title: 'Step 3',
    description: 'Complete payment using secure payment methods.',
  },
  {
    icon: <Rocket className="w-8 h-8 text-purple-600" />,
    title: 'Step 4',
    description: 'Get instant access and start learning right away!',
  },
];

const RegistrationProcess: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50" id="registration-process">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <CheckCircle className="mx-auto w-10 h-10 text-blue-600 mb-2" />
          <h2 className="text-4xl font-bold text-gray-800">Registration Process</h2>
          <p className="text-gray-500 mt-2">
            Follow these simple steps to enroll in the course
          </p>
        </div>

        {/* Progress Bar */}
        <div className="relative flex justify-between items-center mb-12">
          <div className="absolute top-1/2 w-full h-1 bg-gray-300 rounded-lg transform -translate-y-1/2 z-0"></div>
          {steps.map((_, index) => (
            <div
              key={index}
              className="relative z-10 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold"
            >
              {index + 1}
            </div>
          ))}
        </div>

        {/* Step Cards */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center text-center transition-transform hover:scale-105 duration-300"
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800">{step.title}</h3>
              <p className="text-gray-500 mt-2 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RegistrationProcess;
