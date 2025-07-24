'use client';
import React from 'react';
import { Card, CardContent } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { TrendingUp, CheckCircle, Star } from 'lucide-react';

const fullPlan = {
  title: 'AI-Powered English Fluency for Interviews',
  price: '₹36,900',
  features: [
    'Access to English Foundation Course',
    'Weekly Assignments',
    'Certificate of Completion',
    'Business & Soft Skill Training',
    'Live Classes with Trainers',
    '1-on-1 Personalized Coaching',
    'Resume & Interview Support',
    'Lifetime Access to Course Materials',
    'Free Access to Future Courses',
    'Dedicated Student Success Manager',
    '24-hour Doubt Resolution',
    'Personalized Learning Roadmap',
    'Mock Interviews with Feedback',
    'Premium Community Access',
    'Internship Opportunity Assistance',
    'Performance Tracking Dashboard',
    'Job Placement Support',
    // Additional new skills
    'Always-on speaking labs',
    'Pronunciation & clarity boosters',
    '24/7 AI mentor',
    'Confidence & clarity boosters',
  ],
  icon: <TrendingUp className="w-10 h-10 text-purple-700" />,
  href: '/enrollment',
};

const PopularCoursesCard: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-violet-50 to-indigo-100" id="pricing">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-extrabold mb-4 text-gray-800 tracking-tight">
          {fullPlan.title}
        </h2>
        <p className="text-gray-600 mb-12 text-lg">
          One complete program to master interview-ready fluency, career success skills, and 24/7 AI-powered practice.
        </p>

        <Card className="w-full bg-white shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-2xl border-2 border-purple-200">
          <CardContent className="p-10 relative">
            <div className="absolute top-4 right-4">
              <span className="inline-flex items-center gap-1 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
                <Star className="w-4 h-4" /> Best Value
              </span>
            </div>

            <div className="flex justify-center mb-6">{fullPlan.icon}</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">{fullPlan.title}</h3>
            <p className="text-4xl font-extrabold text-purple-700 mb-6">{fullPlan.price}</p>

            <div className="text-left max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-10">
              {fullPlan.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 w-5 h-5 mt-1" />
                  <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <a href={fullPlan.href}>
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white text-lg py-4 px-6 rounded-xl shadow-md transition-transform transform hover:scale-105">
                Enroll Now
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PopularCoursesCard;
