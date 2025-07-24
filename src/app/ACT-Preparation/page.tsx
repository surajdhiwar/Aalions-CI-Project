"use client";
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




export default function ACT_Preparation() {
    const [showModal, setShowModal] = useState(false);
    return (
        <><NavigationSection />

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

        </>


    )
}