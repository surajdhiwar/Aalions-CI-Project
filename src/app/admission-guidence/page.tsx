"use client";

import { useState } from "react";
import NavigationSection from "../_components/navigation1";
import FooterSection from "~/app/_components/footer1";
import YourJourney from "~/app/_components/study-abroad/your-journey";
import HeroSection from "../_components/admission-guidence/Hero";
import Second from "../_components/admission-guidence/Second";
import MultiStepConsultationForm from "../_components/FreeExpertConsultation";

export default function AdmissionGuidencePage() {

  const [showModal, setShowModal] = useState(false);
  
  return (
    <>
      <NavigationSection />
      <HeroSection onConsultClick={() => setShowModal(true)} />

      <Second />
      <YourJourney />
      <FooterSection />
      {/* Modal Component */}
      <MultiStepConsultationForm show={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}