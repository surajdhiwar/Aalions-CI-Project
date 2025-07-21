'use client';

import { Briefcase, Smile, Users } from 'lucide-react';
import { Card, CardContent } from '~/components/ui/card';

export default function OurSuccess() {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      label: 'Students Trained',
      value: '10,000+',
    },
    {
      icon: <Briefcase className="h-8 w-8 text-green-600" />,
      label: 'Corporate Clients',
      value: '150+',
    },
    {
      icon: <Smile className="h-8 w-8 text-pink-500" />,
      label: 'Positive Feedback',
      value: '98%',
    },
  ];

  return (
    <section className="py-16 px-4 md:px-10 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">Our Success Stories</h2>
        <p className="text-gray-600 mt-2">We’re proud of the impact we’ve made in people’s careers and lives.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="bg-gray-50 hover:bg-gray-100 transition duration-300 ease-in-out transform hover:scale-105"
          >
            <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
              {stat.icon}
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
