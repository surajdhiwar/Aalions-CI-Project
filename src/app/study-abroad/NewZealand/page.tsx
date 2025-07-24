'use client';

import { useState } from 'react'; // ✅ Make sure this is at the top
import FooterSection from '~/app/_components/footer1';
import Navigation from '~/app/_components/navigation1';
import BookConsultationForm from '~/app/_components/study-abroad/BookConsultationForm';
import CareerProspect from '~/app/_components/study-abroad/study-abrod-NewZealand/CareerProspect';
import CostOfStudy from '~/app/_components/study-abroad/study-abrod-NewZealand/CostOfStudy';
import HeroSection from '~/app/_components/study-abroad/study-abrod-NewZealand/HeroSection';
import MoreAbout from '~/app/_components/study-abroad/study-abrod-NewZealand/MoreAbout';
import PopularCoursesSection from '~/app/_components/study-abroad/study-abrod-NewZealand/PopularCorses';
import RelatedArticle from '~/app/_components/study-abroad/study-abrod-NewZealand/RelatedArticle';
import Scholarships from '~/app/_components/study-abroad/study-abrod-NewZealand/Scholarship';
import SuccessStories from '~/app/_components/study-abroad/study-abrod-NewZealand/SuccessStory';
import Testimonials from '~/app/_components/study-abroad/study-abrod-NewZealand/Testimonials';
import UniversityList from '~/app/_components/study-abroad/study-abrod-NewZealand/UniversityList';
import WhyStudy from '~/app/_components/study-abroad/study-abrod-NewZealand/WhyStudy';
import YourJourney from "~/app/_components/study-abroad/your-journey";
import FreeExpertConsultation from '~/app/_components/FreeExpertConsultation'; // ✅ Fix typo
import ContactFormSection from '~/app/_components/study-abroad/home/contact-form';

function NewZealandPage() {
  const [showModal, setShowModal] = useState(false); // ✅ Add this

  return (
    <>
      <Navigation />
      <HeroSection onConsultClick={() => setShowModal(true)} />
      <WhyStudy />
      < ContactFormSection/>
      <UniversityList />
      <PopularCoursesSection />
      <CostOfStudy />
      <Scholarships />
      <CareerProspect />
      <MoreAbout onConsultClick={() => setShowModal(true)} />
      <Testimonials />
      <YourJourney />
      <FooterSection />
      <FreeExpertConsultation show={showModal} onClose={() => setShowModal(false)} /> {/* ✅ Correct name */}
    </>
  );
}

export default NewZealandPage;
