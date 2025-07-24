import Footer from "../_components/Footer";
import Navigation from "../_components/Navigation";
import HeroSection from "~/app/_components/joc-home-page/HeroSection";
import WhyChooseUs from "~/app/_components/joc-home-page/WhyChoose";
import CoursesSection from "~/app/_components/joc-home-page/CoursesSection";
import CourseCategories from "~/app/_components/joc-home-page/CourseCategory";
import CallToAction from "~/app/_components/joc-home-page/CallToAction";
import ResumeBuilderPage from "../_components/joc-home-page/ResumeBuilderPage";
import TrustedCompanies from "~/app/_components/home/trusted-companies";
import TrainingPrograms from "../_components/joc-home-page/trainingPrograms";
import JobListings from "../_components/joc-home-page/JobListings";
import PersonalityDevelopmentSection from "../_components/joc-home-page/PersonalityDevelopmentSection";
import PopularCoursesCard from "../_components/joc-home-page/PopularCoursesCard";
import PartneredCompanies from "../_components/joc-home-page/PartneredCompanies";
export default function JocPage() {
  return (
    <>
      <Navigation />
      <div>
        <HeroSection />
        <TrustedCompanies />
        <WhyChooseUs />
        <div className="bg-gradient-to-br from-blue-950 via-white to-purple-50 ">
          <ResumeBuilderPage />
        </div>
        <PersonalityDevelopmentSection />
        <TrainingPrograms />
        <PopularCoursesCard />
      
        <JobListings />
        <PartneredCompanies />
        <CallToAction />
      </div>
      <Footer />
    </>
  );
}