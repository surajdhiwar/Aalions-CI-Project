import React from "react";

function ResumeBuilderPage() {
  return (
    <div
      className="min-h-[80vh] bg-cover bg-center relative flex items-center justify-center px-6"
      style={{ backgroundImage: "url('/resume.jpg')" }} // ← Replace with your image path
    >
    
      <div className="absolute inset-0  bg-opacity-60 z-0"></div>

  
      <div className="relative z-10 text-center text-black max-w-2xl">
        <h1 className="text-5xl font-bold mb-4">Building Resume</h1>
        <p className="text-lg mb-8">
          Create a professional resume effortlessly. Just enter your details and
          download a well-formatted resume in seconds. Perfect for freshers and experienced professionals.
        </p>
        <button className="bg-black  px-6 py-3 rounded-xl text-white text-lg transition duration-300">
          Build Resume
        </button>
      </div>
    </div>
  );
}

export default ResumeBuilderPage;
