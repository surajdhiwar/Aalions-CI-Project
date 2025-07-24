import React from 'react'
import ApplyForm from "~/app/_components/job-details/ApplyForm";
import Navigation from '../../_components/Navigation';
import Footer from '../../_components/Footer';
const page = () => {
  return (
  <>
    <Navigation />
    <section className="max-w-5sxl mx-auto px-6 py-12 bg-white">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Job Application</h1>
      <ApplyForm />
    </section>
    <Footer />
  
  </>
  )
}

export default page