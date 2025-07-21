'use client';
import React from 'react';
import { ShieldCheck, Star, Smile, ThumbsUp } from 'lucide-react';

const guarantees = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-green-600" />,
    title: '100% Learning Satisfaction',
    description: 'We ensure you gain real, industry-relevant skills from day one.',
  },
  {
    icon: <ThumbsUp className="w-10 h-10 text-blue-600" />,
    title: 'Trusted by Learners',
    description: 'Hundreds have successfully transitioned their careers through our guidance.',
  },
  {
    icon: <Star className="w-10 h-10 text-yellow-500" />,
    title: 'Real Results',
    description: 'Get interview-ready with proven curriculum and mentorship.',
  },
  {
    icon: <Smile className="w-10 h-10 text-pink-500" />,
    title: 'No-Risk Commitment',
    description: 'Join with confidence — your success is our priority.',
  },
];

const ConfidenceGuarantee: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50" id="confidence-guarantee">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <ShieldCheck className="mx-auto w-10 h-10 text-green-600 mb-2" />
          <h2 className="text-4xl font-bold text-gray-800">Our Confidence Guarantee</h2>
          <p className="text-gray-500 mt-2">We're committed to your growth and success</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {guarantees.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition duration-300"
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

export default ConfidenceGuarantee;
