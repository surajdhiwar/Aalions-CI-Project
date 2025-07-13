"use client";

import { useState, useRef } from "react";
import { BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ContactFormSection from "~/app/_components/study-abroad/home/contact-form";
import FAQ from "~/app/_components/study-abroad/faq";
import YourJourney from "~/app/_components/study-abroad/your-journey";

function Herosection() {
  return (
    <section className="bg-gradient-to-r from-white to-[#fef5f5] px-4 md:px-20 py-10">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl md:text-5xl font-medium leading-tight">
            <span className="font-bold text-black underline decoration-red-500">Italy:</span>{" "}
            A country of
            <br /> knowledge, innovation and culture
          </h1>
          <Link href="/study-abroad">
            <button className="mt-6 bg-[#143B85] text-white hover:bg-white hover:text-[#143B85] border border-[#143B85] px-6 py-3 rounded-md font-semibold transition-colors duration-300">
              Free Expert Consultation
            </button>
          </Link>
        </div>
        <div className="flex-1 relative w-full max-w-sm mx-auto">
          <Image
            src="/study-abrd-italy.webp"
            alt="Student"
            width={400}
            height={400}
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="bg-gradient-to-r from-white to-pink-50 max-h-96">
        <div className="mt-0 bg-gray-200 rounded-4xl p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 text-center gap-6 max-w-6xl mx-auto">
          <div><h2 className="text-4xl text-[#143B85] font-semibold">60+</h2><p className="text-gray-800 font-bold">Universities</p></div>
          <div className="md:border-l md:border-gray-400 md:pl-6"><h2 className="text-4xl text-[#143B85] font-semibold">€18k–€32k</h2><p className="text-gray-800 font-bold">Annual tuition fees</p></div>
          <div className="md:border-l md:border-gray-400 md:pl-6"><h2 className="text-4xl text-[#143B85] font-semibold">32k+</h2><p className="text-gray-800 font-bold">International Students</p></div>
          <div className="md:border-l md:border-gray-400 md:pl-6"><h2 className="text-4xl text-[#143B85] font-semibold">1 Year</h2><p className="text-gray-800 font-bold">Post-Study Work Visa</p></div>
        </div>
      </div>
    </section>
  );
}

function Secondsection() {
  const whyitaly = [
    {
      title: "Excellent degree programs",
      description: "The degrees from universities in Italy are highly recognised. Business, Engineering, Fashion, and Designing are some of the most popular courses offered here.",
    },
    {
      title: "Affordable country",
      description: "Italy is considered an affordable country as the cost of studying there is among the lowest in Europe. Additionally, scholarships and grants are available to students based on merit.",
    },
    {
      title: "Better career opportunities",
      description: "Internships and job placements are available to all students across various sectors like fashion, design, travel, and many others.",
    },
    {
      title: "Language and linguistic diversity",
      description: "Studying in Italy offers the opportunity to learn Italian, which enhances communication skills and cross-cultural understanding.",
    },
    {
      title: "Central Location in Europe",
      description: "Italy's central location makes it easy to travel and explore other European countries during breaks.",
    },
    {
      title: "Cultural Immersion",
      description: "Italian universities provide international students with the chance to immerse themselves in the Italian language, cuisine, and lifestyle.",
    },
  ];

  return (
    <section>
      <div className="py-12 px-6 md:px-20 bg-white">
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-12">
              <span className="font-medium">Why</span> <span className="font-semibold underline decoration-red-500">Study In Italy?</span>
            </h2>
            <div className="space-y-12">
              {whyitaly.map((item, idx) => (
                <div key={idx}>
                  <div className="flex gap-5 items-start">
                    <div className="bg-blue-100 p-3 rounded-full"><BookOpen className="text-blue-600" /></div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                      <p className="text-gray-600 text-justify leading-relaxed mt-2">{item.description}</p>
                    </div>
                  </div>
                  <hr className="my-6 border-gray-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Dummy Components — replace with your real implementations
const UniversityList = () => (
  <section className="py-10 px-4 text-center">
    <h2 className="text-2xl font-bold">Top Universities in Italy</h2>
    <p className="text-gray-600 mt-2">[University list goes here]</p>
  </section>
);

const PopularCoursesSection = () => (
  <section className="py-10 px-4 text-center">
    <h2 className="text-2xl font-bold">Popular Courses</h2>
    <p className="text-gray-600 mt-2">[Popular courses go here]</p>
  </section>
);

const Costofstudying = () => (
  <section className="py-10 px-4 text-center">
    <h2 className="text-2xl font-bold">Cost of Studying in Italy</h2>
    <p className="text-gray-600 mt-2">[Cost breakdown goes here]</p>
  </section>
);

const Scholarships = () => (
  <section className="py-10 px-4 text-center">
    <h2 className="text-2xl font-bold">Scholarships Available</h2>
    <p className="text-gray-600 mt-2">[Scholarship details go here]</p>
  </section>
);

const CareerProspects = () => (
  <section className="py-10 px-4 text-center">
    <h2 className="text-2xl font-bold">Career Prospects</h2>
    <p className="text-gray-600 mt-2">[Career prospects go here]</p>
  </section>
);

const Moredetailsection = () => (
  <section className="py-10 px-4 text-center">
    <h2 className="text-2xl font-bold">More About Studying in Italy</h2>
    <p className="text-gray-600 mt-2">[More details here]</p>
  </section>
);

const SucscessStories = () => (
  <section className="py-10 px-4 text-center">
    <h2 className="text-2xl font-bold">Success Stories</h2>
    <p className="text-gray-600 mt-2">[Student success stories go here]</p>
  </section>
);

// FAQs
const FaqItaly = [
  {
    question: "Is Italy affordable for Indian students?",
    answer: "Yes, Italy is among the most affordable European countries to study in, with low tuition fees and living costs.",
  },
  {
    question: "Can I work while studying in Italy?",
    answer: "Yes, international students are allowed to work part-time up to 20 hours per week.",
  },
];

const Italy = () => (
  <div>
    <Herosection />
    <Secondsection />
    <UniversityList />
    <ContactFormSection />
    <PopularCoursesSection />
    <Costofstudying />
    <Scholarships />
    <CareerProspects />
    <Moredetailsection />
    <SucscessStories />
    <FAQ faqs={FaqItaly} title="FAQs" />
    <YourJourney />
  </div>
);

export default Italy;
