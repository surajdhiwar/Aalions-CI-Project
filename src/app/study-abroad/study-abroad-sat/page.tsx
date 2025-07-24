"use client";
import Link from "next/link";
import { useState } from "react";
import FooterSection from "~/app/_components/footer1";
import NavigationSection from "~/app/_components/navigation1";
import TestimonialsCarousel from "~/app/_components/study-abroad/ietls-preparation/TestimonialsCarousel";
import HeroSection2 from "~/app/_components/study-abroad/study-abroad-sat/HeroSection";
import SectionNav from "~/app/_components/study-abroad/study-abroad-sat/Sections";
import YourJourney from "~/app/_components/study-abroad/your-journey";
import MultiStepConsultationForm from "~/app/_components/FreeExpertConsultation";

function Sat() {
    
    const [showModal, setShowModal] = useState(false);


    return (
        <div>
            <NavigationSection />
            <div className="mx-25">
                <section className="text-blue-700 my-10 text-lg">
                    <p>
                        <Link href={"/"}>Home</Link> &gt;&nbsp;
                        <Link href={"/"}>Test Preparation</Link> &gt;&nbsp;
                        <strong>SAT </strong>
                    </p>
                </section>
            </div>
            <HeroSection2 onConsultClick={() => setShowModal(true)}
/>
            <SectionNav />
            <TestimonialsCarousel />
            <YourJourney />
            <FooterSection />
            {/* Modal Component */}
      <MultiStepConsultationForm show={showModal} onClose={() => setShowModal(false)} />
        </div>
    )

}
export default Sat;