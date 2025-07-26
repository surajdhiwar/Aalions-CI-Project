"use client";
<<<<<<< HEAD
=======
import NavigationSection from "../_components/navigation1"
import FooterSection from "../_components/footer1"
import YourJourney from "../_components/study-abroad/your-journey"
import Hero from "../_components/ACT-Preparation/Hero"
import Scrollingnavbar from "~/app/_components/ACT-Preparation/Scrollingnavbar"
import Overview from "~/app/_components/ACT-Preparation/Overview"
import Pattern from "~/app/_components/ACT-Preparation/Pattern"
import Syllabus from "../_components/ACT-Preparation/Syllabus"
import Score from "../_components/ACT-Preparation/Score"
import Dates from "../_components/ACT-Preparation/Dates"
import Training from "../_components/ACT-Preparation/Training"
import Miscellaneous from "../_components/ACT-Preparation/Miscellaneous"
import FAQ from "../_components/ACT-Preparation/FAQ"
import SuccessStories from "../_components/study-abroad/Germany/SuccessStories"
import MultiStepConsultationForm from "../_components/FreeExpertConsultation";
import { useState } from 'react'

>>>>>>> d2e9fe4ed0e0939225329ab96c10e64fe94e51e2

import { useState } from "react";

import NavigationSection from "../_components/navigation1";
import FooterSection from "../_components/footer1";
import YourJourney from "../_components/study-abroad/your-journey";
import Hero from "../_components/ACT-Preparation/Hero";
import Scrollingnavbar from "~/app/_components/ACT-Preparation/Scrollingnavbar";
import Overview from "~/app/_components/ACT-Preparation/Overview";
import Pattern from "~/app/_components/ACT-Preparation/Pattern";
import Syllabus from "../_components/ACT-Preparation/Syllabus";
import Score from "../_components/ACT-Preparation/Score";
import Dates from "../_components/ACT-Preparation/Dates";
import Training from "../_components/ACT-Preparation/Training";
import Miscellaneous from "../_components/ACT-Preparation/Miscellaneous";
import Faq from "~/app/_components/study-abroad/faq";
import SuccessStories from "../_components/study-abroad/Germany/SuccessStories";
import ConsultationForm from "../_components/study-abroad/study-abroad-france/ConsultationForm";

export default function ACT_Preparation() {
  const [showModal, setShowModal] = useState(false);

<<<<<<< HEAD
  return (
    <>
      <NavigationSection />

      <Hero onFreeConsultClick={() => setShowModal(true)} />

      <ConsultationForm show={showModal} onClose={() => setShowModal(false)} />

      <Scrollingnavbar />
      <Overview />
      <Pattern />
      <Syllabus />
      <Score />
      <Dates />
      <Training />
      <Miscellaneous />

      <section id="faq">
        <Faq
          faqs={[
            {
              question: "Does ACT offer both Computer and Pen & Paper Test?",
              answer: "ACT offers both the test while registering for test.",
            },
            {
              question: "How many days will be taking to get results for ACT test?",
              answer: "From 2 days – 8 weeks after the test date.",
            },
            {
              question: "What are the materials made available for the ACT coaching provided by Edwise?",
              answer: "The Official ACT Prep Guide 2023-2024 Edition will be provided as courseware.",
            },
            {
              question: "Test Prep for ACT?",
              answer:
                "The Official ACT Prep Guide 2023-2024 Edition September, October, December, February, April, June, and July.",
            },
            {
              question: "How many times in a calendar year ACT Exams are conducted?",
              answer: "ACT exams are conducted 7 times in a year.",
            },
            {
              question: "What is a good score on the ACT?",
              answer: "The maximum score for each of the four tests is 36.",
            },
            {
              question: "What is the ACT exam fees in India?",
              answer:
                "The ACT exam fees will be different for the one with the writing aspect and for the one without the writing aspect. The full ACT (with writing) will cost you $206.50 to take the test. The ACT exam fee will be $181.50 without the writing part.",
            },
            {
              question: "Will the two ACT test formats cost the same?",
              answer:
                "Yes. Whether you choose to test online or using the paper version, your cost will be the same.",
            },
            {
              question: "What devices will be supported at test centers?",
              answer:
                "Chromebooks and Windows desktops and laptops will be supported first. We are investigating support for other platforms, such as Apple devices, in the future.",
            },
            {
              question: "Will you still offer a paper ACT test?",
              answer:
                "Yes. ACT wants to ensure you have options when it comes to your preferred test format.",
            },
            {
              question:
                "Can I switch from online to paper once I have registered, or vice versa?",
              answer:
                "Yes. You will have until the late registration deadline to make changes to your test format, for a fee. You will not be able to change your desired test format at the test center on test day.",
            },
            {
              question:
                "Will I be able to test at home on my own device or from another location?",
              answer:
                "No. The online ACT is not available as a “remote” exam and must be taken on a test center-managed device at your chosen test center. If an accommodation is needed for an alternate location (i.e. hospital, etc.), please review our accommodations policies.",
            },
            {
              question: "Will I need to print my admission ticket or ID?",
              answer:
                "The admission ticket policy is not changing. We recommend bringing your ticket, because it will contain critical information that will help you log in to the test platform on test day. While you won’t be turned away for not bringing your ticket, you will still need to bring an acceptable form of identification.",
            },
          ]}
        />
      </section>
=======
            <Hero onConsultClick={() => setShowModal(true)}/>
            <Scrollingnavbar />
            <Overview />
            <Pattern />
            <Syllabus />
            <Score />
            <Dates />
            <Training />
            <Miscellaneous />
            <FAQ />
            <SuccessStories />
            <YourJourney />
            <FooterSection />
            {/* Modal Component */}
      <MultiStepConsultationForm show={showModal} onClose={() => setShowModal(false)} />
>>>>>>> d2e9fe4ed0e0939225329ab96c10e64fe94e51e2

      <SuccessStories />
      <YourJourney />
      <FooterSection />
    </>
  );
}
