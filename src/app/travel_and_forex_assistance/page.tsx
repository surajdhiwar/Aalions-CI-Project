"use client";
import React, { useState } from "react";
import FooterSection from "../_components/footer1";
import NavigationSection from "../_components/navigation1";
import YourJourney from "../_components/study-abroad/your-journey";
import ForexAssistance from "../_components/travel_and_forex_assistance/ForexAssistance";
import HeroBanner from "../_components/travel_and_forex_assistance/HeroBanner";
import TravelAssistance from "../_components/travel_and_forex_assistance/TravelAssistance";
import MultiStepConsultationForm from "../_components/FreeExpertConsultation";


export default function TravelForexPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <NavigationSection />
      <HeroBanner onConsultClick={() => setShowModal(true)}/>
        {/* Modal Component */}
      <MultiStepConsultationForm show={showModal} onClose={() => setShowModal(false)} />
      <TravelAssistance />
      <ForexAssistance />
      <YourJourney />
      <FooterSection />
    </>
  );
}