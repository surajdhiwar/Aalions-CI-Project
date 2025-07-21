'use client';
import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "What is the duration of the course?",
    answer:
      "The course lasts for 8 weeks, including live classes, assignments, and assessments.",
  },
  {
    question: "Are there any prerequisites to join?",
    answer:
      "No prerequisites are required. This course is suitable for beginners as well as intermediate learners.",
  },
  {
    question: "Will I get a certificate after completion?",
    answer:
      "Yes! You’ll receive a certificate upon successful completion of the course and all assignments.",
  },
  {
    question: "What is the mode of delivery?",
    answer:
      "The course is delivered through live online sessions, recorded videos, and interactive assignments.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "Yes, we offer a 7-day money-back guarantee if you're unsatisfied with the course.",
  },
];

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16" id="faq">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <HelpCircle className="mx-auto mb-2 w-10 h-10 text-blue-600" />
          <h2 className="text-4xl font-bold text-gray-800">Frequently Asked Questions</h2>
          <p className="text-gray-500 mt-2">Answers to common questions from learners</p>
        </div>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleIndex(index)}
              >
                <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-blue-600" />
                )}
              </div>
              {openIndex === index && (
                <p className="mt-3 text-gray-600 text-sm">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
