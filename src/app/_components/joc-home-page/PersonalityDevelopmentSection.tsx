"use client";

import { Brain, Users, Mic, Smile } from "lucide-react";

export default function PersonalityDevelopmentSection() {
  const items = [
    {
      icon: <Brain className="text-blue-600" size={32} />,
      title: "Critical Thinking",
      desc: "Develop analytical and reasoning skills for personal and professional decisions."
    },
    {
      icon: <Users className="text-green-600" size={32} />,
      title: "Interpersonal Skills",
      desc: "Build strong relationships and enhance your emotional intelligence."
    },
    {
      icon: <Mic className="text-purple-600" size={32} />,
      title: "Public Speaking",
      desc: "Master the art of speaking confidently in front of an audience."
    },
    {
      icon: <Smile className="text-yellow-500" size={32} />,
      title: "Confidence Building",
      desc: "Enhance your self-esteem and become more assertive in daily interactions."
    }
  ];

  return (
    <section className="py-16 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
          Personality Development
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Empower yourself with soft skills that are essential for career and personal success.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center hover:shadow-md transition-all"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
