"use client";
import React, { useState } from "react";
import { jobList } from "./job-data";
import JobCard from "./JobCard";

export default function JobListings() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = jobList.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold flex justify-center items-center gap-2 text-black mb-3">
          Our Job <span className="underline decoration-red-500 decoration-5 underline">Openings</span>
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Explore exciting opportunities in teaching, training, and curriculum development. We're looking for passionate professionals to join our mission in language education.
        </p>

        <div className="mb-10 flex justify-center">
          <input
            type="text"
            placeholder="Search jobs..."
            className="w-full max-w-md px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
          ) : (
            <p className="col-span-full text-center text-gray-500">No jobs found.</p>
          )}
        </div>
      </div>
    </section>
  );
}
