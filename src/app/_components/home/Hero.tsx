<<<<<<< HEAD
=======
// src/app/_components/Hero.tsx
>>>>>>> c905e845c088ce8d0565024af868d4bc3ae4def9
"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
<<<<<<< HEAD
    <section className="relative flex flex-col md:flex-row items-center bg-gradient-to-br from-[#284c87] to-[#4cc4dd] px-6 pt-10 pb-6 min-h-[460px]">
      {/* Left text */}
      <div className="flex-1 ml-0 md:ml-20 text-white max-w-xl">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4 drop-shadow-sm leading-tight">
          Turning Your Dreams Into Reality
        </h1>
        <p className="mb-8 text-lg font-medium drop-shadow-sm">
          CI is the top online education platform to learn English, French, Spanish and German along with IELTS preparation.
        </p>
        <Link
          href="/book-demo"
          className="inline-block bg-[#b8925b] hover:bg-[#965a6d] transition px-7 py-3 text-lg font-bold rounded shadow-md text-white"
        >
          Book a demo
        </Link>
      </div>

      {/* Right illustration */}
      <div className="flex justify-center lg:justify-end relative mt-8 md:mt-0 order-1 lg:order-2 w-full md:w-auto">
        <div className="rounded-lg w-full max-w-[500px] lg:max-w-[900px] h-[350px] md:h-[450px] lg:h-[600px]">
          <div className="relative rounded-lg w-full h-full overflow-hidden">
            <Image
              src="/home/professional-women.png"
              alt="Professional woman in business attire"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 900px"
              priority
            />
=======

    <>
      <section className="relative flex flex-col md:flex-row items-center bg-gradient-to-br from-cyan-500 to-cyan-700 px-6 pt-10 pb-6 min-h-[460px]">
        {/* Left text */}
        <div className="flex-1 ml-20 text-white max-w-xl">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 drop-shadow-sm leading-tight">
            Turning Your Dreams Into Reality
          </h1>
          <p className="mb-8 text-lg font-medium drop-shadow-sm">
            CI is the top online education platform to learn English, French, Spanish and German along with IELTS preparation.
          </p>
          <Link href="/book-demo" className="inline-block bg-blue-700 hover:bg-blue-500 transition px-7 py-3 text-lg font-bold rounded-4xl shadow-md text-white">
            Book a demo
          </Link>
        </div>
        {/* Right illustration */}
        <div className="flex justify-center lg:justify-end relative order-1 lg:order-2">
          <div className="rounded-lg w-full max-w-[500px] lg:max-w-[900px] h-[350px] md:h-[450px] lg:h-[600px] md:-ml-12">
            <div className="relative rounded-lg w-full h-full">
              <img
                src="../../home/professional-women.png"
                alt="Professional woman in business attire"
                className="w-full h-full object-cover" />
            </div>
>>>>>>> c905e845c088ce8d0565024af868d4bc3ae4def9
          </div>
        </div>
      </div>
    </section>
  );
}
