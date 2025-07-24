"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Facebook, Linkedin, Twitter } from "lucide-react";

import hsectionData from "../hsection-data"; // Ensure default export with .id fields
import FAQ from "~/app/_components/study-abroad/faq";
import Cards from "~/app/cost-of-studying/cards-studying";
import Navigation from "~/app/_components/navigation1";
import FooterSection from "~/app/_components/footer1";

function HsectionDetailPage() {
  const params = useParams();
  const id = parseInt(params?.id as string, 10); // Parse correctly
  const data = Array.isArray(hsectionData)
    ? hsectionData.find((item) => item.id === id)
    : undefined;

  if (!data) {
    return <div className="p-10 text-red-600 text-lg">Blog not found.</div>;
  }

  const {
    breadcrumb,
    heading,
    bannerImage,
    introParagraph,
    whyStudyInUSA,
    bachelors,
    masters,
    universities,
    costParagraphs,
    scholarships,
    faq,
    ausis,
  } = data;

  return (
    <>
      <Navigation />
      <div className="flex flex-col items-center xl:px-30 px-5 py-5">
        <div className="flex md:flex-row flex-col text-sm text-gray-600 py-5">
          <div className="flex items-center text-lg text-gray-600">
            {breadcrumb.map((item: { path: string; title: string }, i: number) => (
              <React.Fragment key={i}>
                <Link href={item.path} className="hover:underline text-blue-600">{item.title}</Link>
                <ChevronRight className="w-4 h-4" />
              </React.Fragment>
            ))}
          </div>
          <span className="text-blue-800 font-medium text-lg">{heading}</span>
        </div>
        <h3 className="xl:text-5xl text-3xl lg:text-4xl py-5">{heading}</h3>
      </div>

      <div className="flex flex-col items-center px-5 xl:px-20">
        <img src={bannerImage} alt="Banner" className="rounded-3xl w-full xl:h-[35rem] object-cover" />
      </div>

      <div className="xl:px-55 flex flex-col gap-10 px-10 md:text-justify">
        <p className="leading-8 mt-15 text-l">{introParagraph}</p>

        {whyStudyInUSA?.length > 0 && (
          <div className="flex flex-col gap-8">
            <h3 className="text-blue-500 text-2xl">WHY STUDY IN USA?</h3>
            <ul className="list-disc pl-6 flex flex-col gap-4">
              {whyStudyInUSA.map((point: string, i: number) => <li key={i}>{point}</li>)}
            </ul>
          </div>
        )}

        {bachelors?.length > 0 && (
          <div className="flex flex-col gap-8">
            <h3 className="text-blue-500 text-2xl">Popular Bachelor's Degrees in the USA</h3>
            <ul className="list-disc pl-6 flex flex-col gap-4">
              {bachelors.map((course: string, i: number) => <li key={i}>{course}</li>)}
            </ul>
          </div>
        )}

        {masters?.length > 0 && (
          <div className="flex flex-col gap-8">
            <h3 className="text-blue-500 text-2xl">Popular Master's Degrees in the USA</h3>
            <ul className="list-disc pl-6 flex flex-col gap-4">
              {masters.map((course: string, i: number) => <li key={i}>{course}</li>)}
            </ul>
          </div>
        )}

        {universities?.length > 0 && (
          <div className="flex flex-col gap-8">
            <h3 className="text-blue-500 text-2xl">Affordable Universities in USA for Indian Students</h3>
            <ul className="list-disc pl-6 flex flex-col gap-4">
              {universities.map((uni: string, i: number) => <li key={i}>{uni}</li>)}
            </ul>
          </div>
        )}

        {costParagraphs?.length > 0 && (
          <div className="flex flex-col gap-8">
            <h3 className="text-blue-500 text-2xl">HOW MUCH DOES IT COST TO STUDY IN USA?</h3>
            {costParagraphs.map((para: string, i: number) => <p key={i}>{para}</p>)}
          </div>
        )}

        {scholarships?.length > 0 && (
          <div className="flex flex-col gap-8">
            <h3 className="text-blue-500 text-2xl">SCHOLARSHIPS TO STUDY IN USA</h3>
            <ul className="list-disc pl-6 flex flex-col gap-4">
              {scholarships.map((sch: string, i: number) => <li key={i}>{sch}</li>)}
            </ul>
          </div>
        )}

        <img
          src="/Cost-of-Study2-Ausis.webp"
          alt="Image"
          className="rounded-3xl w-[50rem] px-2 md:px-0 xl:h-[25rem] object-cover"
        />
      </div>

      <section className="bg-white py-14 px-4 md:px-20 scroll-mt-15">
        <FAQ
          faqs={faq?.filter((item: { answer: unknown }) => item.answer)
            .map((item: { [key: string]: any; answer: unknown }) => ({
              ...item,
              answer: typeof item.answer === "string" || React.isValidElement(item.answer)
                ? item.answer
                : String(item.answer ?? ""),
            }))}
        />
      </section>

      <div className="xl:px-40 px-5 py-5">
        {ausis?.map((item: any, i: number) => (
          <div key={i}>
            {item.description && (
              <p className="xl:text-justify">{item.description}</p>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 px-8 mt-10 xl:px-50">
        <p>Share Blog via :</p>
        <span className="flex gap-4">
          <Link href="https://facebook.com" className="bg-blue-800 text-white hover:-translate-y-2 transition-transform rounded-full w-8 h-8 flex items-center justify-center">
            <Facebook className="h-4 w-4" />
          </Link>
          <Link href="https://linkedin.com" className="bg-blue-800 text-white hover:-translate-y-2 transition-transform rounded-full w-8 h-8 flex items-center justify-center">
            <Linkedin className="h-4 w-4" />
          </Link>
          <Link href="https://twitter.com" className="bg-blue-800 text-white hover:-translate-y-2 transition-transform rounded-full w-8 h-8 flex items-center justify-center">
            <Twitter className="h-4 w-4" />
          </Link>
        </span>
      </div>

      <Cards />
      <FooterSection />
    </>
  );
}

export default HsectionDetailPage;
