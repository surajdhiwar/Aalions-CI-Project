import Link from "next/link";

export default function jocpage() {
  return (
    <section
      className="relative flex items-center justify-center min-h-screen w-full bg-cover bg-center bg-no-repeat px-4 py-16"
      style={{ backgroundImage: "url('/joc.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/30 z-0" />

      
      <div className="relative z-10 w-full max-w-4xl text-center md:text-left bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl space-y-6">
    
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
          Empower Your Career with
          <span className="text-blue-700"> Job Oriented Courses</span>
        </h2>

        
        <p className="text-md sm:text-lg md:text-xl text-gray-700 leading-relaxed">
          Our courses are designed to provide
          <span className="font-semibold text-blue-700"> hands-on skills</span> and
          <span className="font-semibold text-blue-700"> industry-ready training</span>.
          Whether you're a student, a fresh graduate, or a professional looking to switch,
          we help you become truly <span className="font-semibold">job-ready</span>.
        </p>

        
        <div className="flex justify-center md:justify-start">
          <Link
            href="/joc-profile-form"
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold px-8 py-3 rounded-full shadow-xl hover:scale-105 hover:from-yellow-400 hover:to-yellow-300 hover:text-black transition-all duration-300"
          >
            Explore
          </Link>
        </div>
      </div>
    </section>
  );
}
