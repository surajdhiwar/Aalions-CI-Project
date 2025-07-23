'use client';

import { Button } from '~/components/ui/button';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function JoinNow() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16 text-white px-4 md:px-10">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-4xl font-bold">Ready to Transform Your English Skills?</h2>
        <p className="text-lg">
          Whether you're a beginner or looking to go pro, our expert-led programs are tailored just for you.
        </p>
        <ul className="flex flex-col sm:flex-row justify-center gap-6 text-left text-white text-base">
          <li className="flex items-center gap-2">
            <CheckCircle className="text-green-300" /> Personalized Training Options
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="text-green-300" /> Certified Trainers
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="text-green-300" /> Flexible Schedules
          </li>
        </ul>
        <div className="mt-8">
          <Link href="/enrollment">
            <Button className="bg-white text-blue-700 hover:bg-gray-100 px-6 py-3 text-lg font-semibold rounded-xl shadow-lg transition">
              Join Now
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
