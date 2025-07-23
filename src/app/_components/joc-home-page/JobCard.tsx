"use client";

import { useRouter } from "next/navigation";
import { Briefcase, MapPin, Calendar } from "lucide-react";

interface JobCardProps {
  job: {
    id: string;
    title: string;
    location: string;
    type: string;
    postedDate: string;
  };
}

export default function JobCard({ job }: JobCardProps) {
  const router = useRouter();

  return (
    <div
      className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">{job.title}</h3>

      <div className="flex items-center text-gray-600 gap-2 mb-1">
        <MapPin size={18} className="text-blue-500" />
        <span className="text-sm">{job.location}</span>
      </div>

      <div className="flex items-center text-gray-600 gap-2 mb-1">
        <Briefcase size={18} className="text-green-600" />
        <span className="text-sm">{job.type}</span>
      </div>

      <div className="flex items-center text-gray-600 gap-2 mb-4">
        <Calendar size={18} className="text-purple-600" />
        <span className="text-sm">Posted on {job.postedDate}</span>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => router.push(`/joc-details/${job.id}`)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium text-sm shadow-md hover:shadow-lg transform transition-transform duration-300 hover:scale-105"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
