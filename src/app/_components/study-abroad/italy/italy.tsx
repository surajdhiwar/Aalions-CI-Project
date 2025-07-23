<<<<<<< HEAD
import { Award } from "lucide-react";

function Whystudy() {
  const reasons = [
    {
      title: "Academic excellence",
      description:
        "Singapore is home to top-ranking international universities such as the National University of Singapore (NUS) and Nanyang Technological University (NTU), which are recognised globally for their academic excellence and research contributions.",
      icon: Award,
    },
    {
      title: "Diverse environment",
      description:
        "Singapore is known for its multicultural society and diverse population. This creates a rich and enriching environment and helps develop cross-cultural understanding.",
      icon: Award,
    },
    {
      title: "A global hub for business",
      description:
        "Singapore is a global business and financial hub. This makes it an attractive destination for students across various fields. You can confidently study abroad in Singapore as the country has a strong economy and a business-friendly environment that provides good career opportunities.",
      icon: Award,
    },
    {
      title: "Research and innovation",
      description:
        "Singapore emphasizes strongly on research and innovation. Most of the universities in Singapore have collaborations with industries and research institutions. This provides cutting-edge research facilities.",
      icon: Award,
    },
    {
      title: "Career opportunities",
      description:
        "There are many internship opportunities for students that are available. This is beneficial for gaining practical knowledge and experience. Public universities offer a selection of part-time undergraduate programs and certificate courses that are specially catered for working adults to future-proof themselves.",
      icon: Award,
    },
    {
      title: "IELTS is not mandatory in Singapore",
      description:
        "IELTS scores are not mandatory for getting an education in Singapore even for professional courses like design, nursing, or management.",
      icon: Award,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 gap-10 py-12 md:px-20 bg-white">
      <div className="grid md:grid-cols-3 gap-10 items-start">
        {/* Left - Reasons */}
        <div className="md:col-span-2">
          <h2 className="text-3xl md:text-4xl font-semibold mb-8">
            Why{" "}
            <span className="font-bold text-black underline decoration-red-500">
              Study In Singapore?
            </span>
          </h2>
=======
"use client";
import StudyAbroadModal from '../study-mauritius/StudyAbroadModal';
import { useEffect, useRef, useState, type JSX } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Play } from "lucide-react";
import React from "react";
import Image from "next/image";
import { FileText, FileSearch } from "lucide-react";
import BookConsultationForm from "../BookConsultationForm";
import Link from "next/link";
import FAQ from "~/app/_components/study-abroad/faq";
import YourJourney from "~/app/_components/study-abroad/your-journey";

const Herosection = () => {
    const [showModal, setShowModal] = useState(false);
    return (
        <>
            <section className="bg-gradient-to-r from-white to-[#fef5f5] px-4 md:px-20 py-10">
                <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
                    <div className="text-center md:text-left flex-1">
                        <h1 className="text-3xl md:text-5xl font-medium leading-tight">
                            <span className="font-bold text-black underline decoration-red-500">Italy:</span> A country of
                            knowledge,
                            <br /> innovation and culture
                        </h1>
                        
                            <button className="mt-6 bg-[#143B85] text-white hover:bg-white hover:text-[#143B85] border border-[#143B85] px-6 py-3 rounded-md font-semibold transition-colors duration-300"
                             onClick={() => setShowModal(true)}
                             >
                                Free Expert Consultation
                            </button>
                        
                    </div>
>>>>>>> c905e845c088ce8d0565024af868d4bc3ae4def9

          <ul className="space-y-6">
            {reasons.map((item, i) => (
              <li key={i} className="flex items-start gap-4 border-b pb-6">
                <div className="w-10 h-10 rounded-full bg-[#EDF2FA] flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-gray-600 mt-1">{item.description}</p>
                </div>
<<<<<<< HEAD
              </li>
            ))}
          </ul>
=======
                {showModal && <StudyAbroadModal onClose={() => setShowModal(false)} />}
            </section>
        </>
    );
};

const Secondsection = () => {
    const whyitaly = [
        {
            title: "Excellent degree programs",
            description:
                "The degrees from universities in Italy are highly recognised. Business, Engineering, Fashion, and Designing are some of the most popular courses offered here.",
        },
        {
            title: "Affordable country",
            description:
                "Italy is considered an afforable country as the cost of studying there is among the lowest in Europe. Additionally, scholarships and grants are available to students based on merit.",
        },
        {
            title: "Better career opportunities",
            description:
                "Internships and job placements are available to all students across various sectors like fashion, design, travel, and many others. With many foreign businesses based in Italy, the exposure gained is highly valuable.",
        },
        {
            title: "Language and linguistic diversity",
            description:
                "Studying in Italy offers the opportunity to learn Italian, which enhances communication skills, cognitive development, and cross-cultural understanding. Proficiency in another language also boosts travel experiences and job prospects.",
        },
        {
            title: "Central Location in Europe",
            description:
                "Italy's central location in Europe makes it easy to travel and explore other European countries during breaks or weekends.",
        },
        {
            title: "Cultural Immersion",
            description:
                "Italian universities provide international students with the chance to immerse themselves in the Italian language, cuisine, and lifestyle, enriching the overall educational experience.",
        },
    ];
    return (
        <section>
            <div className="py-12 px-6 md:px-20 bg-white">
                <div className="grid md:grid-cols-3 gap-10">
                    <div className="md:col-span-2">
                        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-12">
                            <span className="font-medium">Why</span>{" "}
                            <span className="font-semibold underline decoration-red-500">Study In Italy?</span>
                        </h2>

                        <div className="space-y-12">
                            {whyitaly.map((item, idx) => (
                                <div key={idx}>
                                    <div className="flex gap-5 items-start">
                                        <div className="bg-blue-100 p-3 rounded-full">
                                            <BookOpen className="text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                                            <p className="text-gray-600 text-justify leading-relaxed mt-2">
                                                {item.description}
                                            </p>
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
};

const universities = [
    {
        name: "Istituto Marangoni",
        image: "/istituto-marangoni.webp",
        popularFor: "Fashion Design",
        ranking: "51-100",
    },
    {
        name: "Nuova Accademia di Belle Arti",
        image: "/nuova-accademia-di-belle-arti.webp",
        popularFor: "Graphic Design",
        ranking: "51-100",
    },
    {
        name: " Domus Academy Milan",
        image: "/domus-academy-milan.webp",
        popularFor: "Interior & Living Design",
        ranking: "151-200",
    },
    {
        name: "Sapienza-University of Rome ",
        image: "/sapienza-university-of-rome.webp",
        popularFor: "Classics and Ancient History",
        ranking: "151-200",
    },
    {
        name: "University of Bologna",
        image: "/university-of-bologna.webp",
        popularFor: " Law",
        ranking: "100-151",
    },
];

const UniversityList = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const container = scrollRef.current;
        if (!container || universities.length < 4) return;

        const cardWidth = 280 + 24;
        const totalCards = universities.length;

        let currentIndex = 0;

        const interval = setInterval(() => {
            currentIndex++;
            if (currentIndex > totalCards) {
                currentIndex = 1;
                container.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                container.scrollTo({ left: cardWidth * currentIndex, behavior: "smooth" });
            }

            setIndex(currentIndex);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const duplicatedList = universities.length >= 4 ? [...universities, ...universities.slice(0, 4)] : universities;

    return (
        <div className="bg-[#e8eff8] py-10 px-4">
            <h2 className="text-3xl font-bold text-center">
                <span className="underline decoration-red-500 underline-offset-4">List of Universities</span> In Mauritius
            </h2>
            <p className="text-center text-gray-600 mt-2">
                Mauritius is a top choice for international students seeking a prestigious education.
                <br />
                Here are some top universities where we have successfully placed students.
            </p>

            <div className="relative mt-10">
                <div ref={scrollRef} className="flex overflow-x-hidden gap-6 scroll-smooth">
                    {duplicatedList.map((uni, i) => (
                        <div
                            key={i}
                            className="w-[290px] flex-shrink-0 bg-white rounded-3xl p-6 shadow-md border border-gray-200"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <Image
                                    src={uni.image}
                                    alt={""}
                                    width={64}
                                    height={64}
                                    className="object-contain border-2 border-blue-600 rounded"
                                />
                                <h3 className="font-semibold text-[15px] text-gray-900 leading-snug break-words">
                                    {uni.name}
                                </h3>
                            </div>

                            <hr className="mb-3 border-gray-300" />

                            <div className="flex items-start gap-2 mb-2">
                                <span className="text-blue-600 text-xl">🎓</span>
                                <div className="text-sm text-gray-800">
                                    <p className="font-medium">Popular For</p>
                                    <p className="font-semibold">{uni.popularFor}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2">
                                <span className="text-blue-600 text-xl">🎖️</span>
                                <div className="text-sm text-gray-800">
                                    <p className="font-medium">QS World Ranking</p>
                                    <p className="font-semibold">{uni.ranking}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {universities.length >= 4 && (
                    <div className="w-full mt-4 px-5 relative">
                        <div className="h-[1px] bg-gray-300 relative overflow-hidden">
                            <div
                                className="absolute top-0 h-[1px] w-[40%] bg-blue-600 transition-all duration-700"
                                style={{
                                    transform: `translateX(${index * 20}%)`,
                                }}
                            ></div>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex justify-center items-center p-8">
                <Link href="/partnered-universities">
                    <button className="bg-white hover:bg-[#143B85] text-blue-800 hover:text-white font-semibold py-3 px-8 rounded-lg border-2 border-[#143B85] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300">
                        View our Partnered Universities
                    </button>
                </Link>
            </div>
>>>>>>> c905e845c088ce8d0565024af868d4bc3ae4def9
        </div>

        {/* Right - Free Consultation Form */}
        <div className="border border-blue-200 rounded-3xl p-6 shadow-sm md:col-span-1">
          <h3 className="text-lg font-semibold text-[#143B85] mb-4">
            Book your Free Consultation <br /> with Trustworthy Counsellors
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-md"
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              className="w-full px-4 py-2 border rounded-md"
            />
            <input
              type="text"
              placeholder="Preferred Course"
              className="w-full px-4 py-2 border rounded-md"
            />
            <select className="w-full px-4 py-2 border rounded-md">
              <option>Select Month</option>
              <option>January</option>
              <option>May</option>
              <option>September</option>
            </select>
            <select className="w-full px-4 py-2 border rounded-md">
              <option>Select Year</option>
              <option>2025</option>
              <option>2026</option>
              <option>2027</option>
            </select>
            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input type="checkbox" className="mt-1" />
              I consent to receiving Calls, WhatsApp, Email and Google RCS from
              Edwise to assist with this enquiry.
            </label>
            <button
              type="submit"
              className="bg-[#143B85] text-white w-full py-2 rounded-md font-semibold"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Whystudy;
