"use client";

import { useRef, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export interface Testimonial {
  text: string;
  name: string;
  exam: string;
  profile: string;
}

const allTestimonials: Testimonial[] = [
  {
    text: "TOEFL sessions were fun with the faculty engaging all the students with simultaneous exercises. The assessments were all digital and with time constraints.",
    name: "THANESHVAR",
    exam: "TOEFL",
    profile: "/alltestTestimonialimg1.webp",
  },
  {
    text: "I have taken IELTS test & Glad to say that the teachers here are very supportive, attentive and helpful. All thanks to my teacher that I scored a total of 7 bands.",
    name: "Jaspreet Kaur Chauhan",
    exam: "IELTS",
    profile: "/alltestTestimonialimg2.webp",
  },
  {
    text: "I am very much satisfied with the methods you teach and well planned classes. Each and every part of the sessions were always interesting, worksheets given for practices too.",
    name: "Varuneswar K V",
    exam: "PTE",
    profile: "/alltestTestimonialimg3.webp",
  },
  {
    text: "Thank you for the exceptional IELTS coaching at Edwise International. I felt well-prepared and was ultimately admitted to my desired university.",
    name: "Pragatheesh",
    exam: "IELTS",
    profile: "/alltestTestimonialimg4.webp",
  },
  {
    text: "The coaching for TOEFL was top-notch. The mock tests helped me improve my timing and accuracy. Faculty guidance was excellent throughout.",
    name: "Sneha Reddy",
    exam: "TOEFL",
    profile: "/alltestTestimonialimg5.webp",
  },
  {
    text: "I took PTE coaching here and found the strategies taught to be very effective. I gained a lot of confidence in speaking and writing tasks.",
    name: "Manish Verma",
    exam: "PTE",
    profile: "/alltestTestimonialimg6.webp",
  },
  {
    text: "Thanks to the IELTS coaching at Edwise, I managed to score 8 bands. The personal attention and constant feedback made a big difference.",
    name: "Aarushi Patel",
    exam: "IELTS",
    profile: "/alltestTestimonialimg7.webp",
  },
  {
    text: "The faculty is amazing and always ready to help. My TOEFL preparation went smoothly, and I was able to achieve my target score.",
    name: "Rohan Mehta",
    exam: "TOEFL",
    profile: "/alltestTestimonialimg8.webp",
  },
  {
    text: "Excellent experience overall! The PTE classes were very structured, and the practice materials covered every possible question type.",
    name: "Divya Narayanan",
    exam: "PTE",
    profile: "/alltestTestimonialimg9.webp",
  },
  {
    text: "The one-on-one speaking sessions really boosted my confidence. I'm grateful to the trainers who made learning so easy and enjoyable.",
    name: "Anjali Sharma",
    exam: "IELTS",
    profile: "/alltestTestimonialimg10.webp",
  },
  {
    text: "With continuous support and realistic practice tests, I improved steadily in every module of TOEFL. Highly recommended!",
    name: "Abhishek Dutta",
    exam: "TOEFL",
    profile: "/alltestTestimonialimg11.webp",
  },
  {
    text: "The learning environment is motivating and the study resources are up to date. I cracked my PTE exam with great scores.",
    name: "Harshitha Iyer",
    exam: "PTE",
    profile: "/alltestTestimonialimg12.webp",
  },
  {
    text: "I never expected online coaching to be this effective. The virtual IELTS sessions were interactive and thorough.",
    name: "Kunal Singh",
    exam: "IELTS",
    profile: "/alltestTestimonialimg13.webp",
  },
  {
    text: "Edwise gave me the confidence and skills to ace my TOEFL exam. The speaking mock drills were particularly useful.",
    name: "Nikita Rao",
    exam: "TOEFL",
    profile: "/alltestTestimonialimg14.webp",
  },
];

const getRandomTestimonials = (
  testimonials: Testimonial[],
  count: number = 4
): Testimonial[] => {
  const shuffled = [...testimonials].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export default function SuccessStories({
  testimonials = allTestimonials,
}: {
  testimonials?: Testimonial[];
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const selectedTestimonials = useMemo(
    () => getRandomTestimonials(testimonials),
    [testimonials]
  );

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      const offset = direction === "left" ? -scrollAmount : scrollAmount;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-[#d5deeb] py-8 px-3 sm:py-12 sm:px-4 md:px-8 lg:px-16 xl:px-20 rounded-[20px] sm:rounded-[30px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
        <div className="mb-4 sm:mb-0">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 relative">
            <span className="inline-block relative z-10">
              Success Stories
              <span className="absolute left-0 bottom-1 w-full h-1 bg-gradient-to-r from-red-400 via-red-500 to-red-600 z-[-1] rounded-full"></span>
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2 font-medium">
            Real experiences from our students
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 sm:p-3 bg-[#1e3a8a] text-white rounded-full shadow hover:bg-[#1a347a] transition"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 sm:p-3 bg-[#1e3a8a] text-white rounded-full shadow hover:bg-[#1a347a] transition"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-4"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {selectedTestimonials.map((story, index) => (
            <div
              key={`${story.name}-${index}`}
              className="flex-shrink-0 w-[80%] sm:w-[50%] md:w-[35%] bg-white rounded-2xl p-5 shadow hover:-translate-y-1 transition"
              style={{ scrollSnapAlign: "center" }}
            >
              <span className="inline-block mb-2 px-2 py-1 bg-[#1e3a8a] text-white text-xs font-semibold rounded-full">
                {story.exam}
              </span>
              <p className="text-gray-700 text-sm mb-4">"{story.text}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-gray-100 mt-3">
                <div className="w-12 h-12 relative rounded-full overflow-hidden ring-1 ring-[#1e3a8a]/10">
                  <Image
                    src={story.profile}
                    alt={story.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold">{story.name}</p>
                  <p className="text-xs text-gray-500">
                    {story.exam} Test Taker
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
