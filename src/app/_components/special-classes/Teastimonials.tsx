'use client';

import { Quote } from 'lucide-react';
import { Card, CardContent } from '~/components/ui/card';

const testimonials = [
  {
    name: 'Ananya Sharma',
    feedback:
      'The English Foundation course completely changed my confidence level. I can now communicate fluently and fearlessly!',
  },
  {
    name: 'Ravi Verma',
    feedback:
      'The Corporate English training helped our team collaborate better. The trainers were amazing and engaging!',
  },
  {
    name: 'Priya Desai',
    feedback:
      'Soft skill training sessions were top-notch. I learned time management, team communication, and even public speaking!',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-gray-100 px-4 md:px-10">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">What Our Learners Say</h2>
        <p className="text-gray-600 mt-2">Real stories from our successful students and clients</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <Card
            key={index}
            className="hover:shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out bg-white"
          >
            <CardContent className="p-6 space-y-4 text-center">
              <Quote className="mx-auto h-8 w-8 text-blue-500" />
              <p className="text-gray-700 italic">"{testimonial.feedback}"</p>
              <p className="text-sm font-semibold text-gray-800 mt-4">- {testimonial.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
