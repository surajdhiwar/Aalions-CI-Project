"use client";

import React, { useEffect, useState } from "react";
import {
  Headphones,
  Bot,
  BadgeCheck,
  ClipboardCheck,
  Presentation,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: <Headphones size={28} className="text-blue-600" />,
    title: "100% English JOC Focus",
    desc: "All content, practice labs, and assignments focus only on job communication and career English—no distractions, just results.",
  },
  {
    icon: <Bot size={28} className="text-blue-600" />,
    title: "AI + Human Mentoring",
    desc: "Get 24/7 practice with a futuristic AI practice lab and personal 1-on-1 mentoring for feedback. Real career coaches, real voice calls, real HR-scenario prep.",
  },
  {
    icon: <BadgeCheck size={28} className="text-blue-600" />,
    title: "Global Certification & Placement Portfolio",
    desc: "Earn a globally recognized certificate and create a job-ready digital showcase: interview videos, writing samples, group presentations.",
  },
  {
    icon: <ClipboardCheck size={28} className="text-blue-600" />,
    title: "Placement Assistance Program",
    desc: "Job portal, mock tests, resume/LinkedIn audits, and direct recruiter connects—our support starts even before you finish your course.",
  },
  {
    icon: <Presentation size={28} className="text-blue-600" />,
    title: "Work Culture Simulation",
    desc: "Roleplays, emails, presentations, and teamwork that go beyond theory—practice like you're already in the job.",
  },
  {
    icon: <Globe size={28} className="text-blue-600" />,
    title: "Anytime, Anywhere Learning",
    desc: "Mobile-friendly, video transcripts, community scores, and monthly feature updates. Futureproof your skills for the digital workplace.",
  },
];

const AnimatedNumber = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(duration / target);
    const interval = setInterval(() => {
      start += 1;
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(start);
      }
    }, step);
    return () => clearInterval(interval);
  }, [target, duration]);

  return <>{count}</>;
};

const WhyChooseUs = () => (
  <section className="bg-[#f8fbff] py-20 text-center px-4">
  <h2 className="text-3xl md:text-4xl font-bold flex justify-center items-center gap-2 text-black mb-3">
      Why Choose Us for Job-Oriented English?
    </h2>
    <p className="text-md text-gray-700 mb-2 font-medium">
      <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full font-semibold">
        English-First Training. Global Careers. JOC Guarantee.
      </span>
    </p>
    <p className="text-gray-600 max-w-2xl mx-auto mb-12">
      Our platform is engineered for <strong>job success</strong>: specialized English, future
      skills, and personalized placement support at every step.
    </p>

    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map(({ icon, title, desc }, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
        >
          <div className="flex justify-center mb-4">{icon}</div>
          <h3 className="text-lg font-semibold text-blue-900">{title}</h3>
          <p className="text-gray-600 text-sm mt-2">{desc}</p>
        </div>
      ))}
    </div>

    <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-blue-600 via-purple-500 to-yellow-400 text-white rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 text-center text-sm sm:text-base font-semibold shadow-lg">
      <div>
        <span className="text-2xl font-bold block">
          <AnimatedNumber target={100} />%
        </span>
        English-Only Curriculum
      </div>
      <div>
        <span className="text-2xl font-bold block">
          <AnimatedNumber target={98} />%
        </span>
        Placement Success
      </div>
      <div>
        <span className="text-2xl font-bold block">
          <AnimatedNumber target={3200} />+
        </span>
        Careers Launched
      </div>
      <div>
        <span className="text-2xl font-bold block">
          <AnimatedNumber target={24} />/7
        </span>
        AI + Human Mentoring
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
