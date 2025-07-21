"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Clock, Star, Users } from "lucide-react";
import { courses } from "~/app/_components/joc-home-page/courses";

const CoursesSection = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedCourses = showAll ? courses : courses.slice(0, 4);

  return (
    <section id="browse" className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Our Most Popular Job-Oriented English Courses
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Accelerate your path to placement: master business English, interview fluency, and career skills. Choose the right program for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {displayedCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl group hover:shadow-yellow-200/60 transition transform hover:-translate-y-2 border-2 border-blue-200/10 flex flex-col"
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-yellow-400 text-black font-semibold text-xs rounded-full shadow-lg">
                  {course.title.includes("JOC") ? "Best Seller" : "Featured"}
                </span>
              </div>

              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-blue-900 mb-3">{course.title}</h3>
                <p className="text-gray-800 mb-2">{course.description}</p>
                <p className="text-sm text-gray-600 italic mb-4">{course.details}</p>

                <ul className="list-disc list-inside text-gray-700 text-sm mb-4">
                  {course.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>

                <div className="flex items-center justify-between text-gray-500 text-xs mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    {course.rating}★
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.students}
                  </div>
                </div>

                <div className="mt-auto">
                  <span className="text-2xl font-extrabold text-blue-700 block mb-3">
                    {course.price}
                  </span>
                  <Link
                    href={`/joc-course-info/${course.id}`}
                    className="block text-center w-full bg-blue-700 hover:bg-blue-900 text-white rounded-full px-6 py-2 font-semibold shadow hover:scale-105 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <button
            onClick={() => setShowAll(!showAll)}
            className="border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-8 py-4 rounded-full transform hover:scale-105 transition font-semibold shadow"
          >
            {showAll ? "Show Less Courses" : "View All English Courses"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
