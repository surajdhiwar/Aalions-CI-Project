'use client';

import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent } from '~/components/ui/card';

const benefits = [
  "Live interactive classes with Q&A",
  "Proven techniques to improve fluency",
  "Small batches for personalized attention",
  "Mock interviews and resume reviews",
  "Recording access for all sessions",
  "Free speaking club membership",
];

const BenefitsSection = () => {
  return (
    <section className="py-16 bg-gray-50" id="benefits">
      <div className="max-w-6xl mx-auto text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Join This Training?</h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          Our training is built for real impact. Whether you're a student, professional, or job-seeker — you'll gain the confidence, clarity, and communication power to shine.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="shadow-sm h-full">
              <CardContent className="p-6 flex items-start gap-4">
                <CheckCircle className="text-green-600 mt-1" size={24} />
                <p className="text-left text-gray-700 font-medium">{benefit}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
