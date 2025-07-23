
import Link from "next/link";
const HeroSection = () => (
  <section className="relative min-h-[70vh] flex flex-col justify-center items-center bg-gradient-to-br from-blue-900 via-purple-900 to-black px-2">
    <div className="max-w-5xl mx-auto text-center pt-24 pb-16 z-10 relative">
      <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight text-white shadow-lg">
        Next-Gen <span className="text-yellow-400 drop-shadow-xl">English</span><br />
        for Global Jobs
      </h1>
      <p className="mt-6 text-2xl md:text-3xl text-blue-200 max-w-3xl mx-auto font-medium">
        <span className="bg-blue-800/30 px-4 py-1 rounded-md font-bold text-cyan-200">Master job communication,</span> ace interviews, and showcase your skills with <span className="text-yellow-300">real projects & recruiter connections.</span>
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10 mb-6">
        <Link href="/fees">
        <button className="px-10 py-4 rounded-full bg-yellow-400 hover:bg-yellow-500 font-bold text-lg text-gray-900 shadow-xl transition transform hover:scale-105">
          Browse Courses
        </button>
        </Link>
    <Link href="/book-demo" >
        <button className="px-10 py-4 rounded-full border-2 border-white text-white hover:bg-white hover:text-blue-800 font-bold text-lg shadow-lg transition transform hover:scale-105">
          Book Demo
        </button>
    </Link>
      </div>
      <div className="flex flex-wrap gap-4 pt-8 justify-center">
        <span className="bg-green-500/20 rounded-full px-6 py-2 text-green-200 text-md font-semibold shadow">3200+ Careers Launched</span>
        <span className="bg-yellow-500/20 rounded-full px-6 py-2 text-yellow-100 font-semibold shadow">98% Placement Success</span>
        <span className="bg-cyan-700/20 rounded-full px-6 py-2 text-cyan-200 font-semibold shadow">HR + AI Interview Labs</span>
      </div>
    </div>
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute top-2 left-1/4 w-80 h-80 bg-gradient-to-br from-yellow-400 via-white/20 to-transparent rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 right-1/3 w-96 h-48 bg-gradient-to-br from-cyan-400 via-blue-300 to-purple-700 blur-2xl opacity-20" />
      <div className="absolute top-20 right-0 w-36 h-36 bg-pink-400/30 rounded-full blur-2xl opacity-70" />
    </div>
  </section>
);

export default HeroSection;