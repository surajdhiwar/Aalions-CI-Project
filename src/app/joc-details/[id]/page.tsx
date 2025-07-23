"use client";

import { jobList } from "~/app/_components/joc-home-page/job-data";
import { ArrowLeft, Briefcase, Calendar, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import Navigation from "~/app/_components/Navigation";
import Footer from "~/app/_components/Footer";
import Link from "next/link";
export default function JobDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const job = jobList.find((job) => job.id === params.id);

  if (!job) {
    return <div className="text-center text-red-500 mt-10">Job not found</div>;
  }

  return (

    <>
    <Navigation />
    <section className="max-w-4xl mx-auto px-6 py-12 bg-white">
      <button
        onClick={() => router.back()}
        className="flex items-center text-blue-600 hover:underline mb-6"
      >
        <ArrowLeft className="mr-2" size={18} />
        Back to Jobs
      </button>

      <h1 className="text-3xl font-bold text-gray-800 mb-2">{job.title}</h1>
      <div className="flex items-center text-sm text-gray-500 gap-6 mb-6">
        <span className="flex items-center gap-1">
          <MapPin size={16} className="text-blue-500" /> {job.location}
        </span>
        <span className="flex items-center gap-1">
          <Briefcase size={16} className="text-green-600" /> {job.type}
        </span>
        <span className="flex items-center gap-1">
          <Calendar size={16} className="text-purple-600" /> Posted: {job.postedDate}
        </span>
      </div>

  <Link href={`/joc-jobdetails-form/${job.id}`} className="block">
      <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-md font-semibold mb-10">
        Apply Now
      </button>
  </Link>

      <div className="space-y-6 text-gray-700 leading-relaxed">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Job Description</h3>
          <p>{job.description}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Responsibilities</h3>
          <ul className="list-disc list-inside space-y-1">
            {job.responsibilities.map((r, idx) => <li key={idx}>{r}</li>)}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Requirements</h3>
          <ul className="list-disc list-inside space-y-1">
            {job.requirements.map((r, idx) => <li key={idx}>{r}</li>)}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">About the Company</h3>
          <p>{job.companyInfo}</p>
        </div>
      </div>
    </section>
    <Footer />

    </>
  );
}
