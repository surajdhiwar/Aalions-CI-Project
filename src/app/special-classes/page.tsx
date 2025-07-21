import Navigation from "../_components/Navigation";
//import SpokenWithPDCCPage from "~/app/_components/special-classes/main"
import HeroSection from "../_components/special-classes/Hero";
import HighlightsSection from "../_components/special-classes/Heighlights";
import SkillMastery from "../_components/special-classes/Skillmystry";
import WeeklyCurriculum from "../_components/special-classes/Weekly";
import TrainingPrograms from "../_components/special-classes/Training";
import CountdownTimer from "../_components/special-classes/Countdown";
import OurSuccess from "../_components/special-classes/Success";
import Testimonials from "../_components/special-classes/Teastimonials";
import JoinNow from "../_components/special-classes/JoinNow";
import Footer from "../_components/Footer";
import TrainerBio from "../_components/special-classes/TrainerBio";
import BenefitsSection from "../_components/special-classes/Benifit";
import PricingPlans from "../_components/special-classes/Pricing";
import RegistrationProcess from "../_components/special-classes/RegistrationaProcess";
import Faq from "../_components/special-classes/Faq";
import WhoShouldJoin from "../_components/special-classes/WhoJOin";
import ConfidenceGuarantee from "../_components/special-classes/Gaurantee";
import FinalCTA from "../_components/special-classes/FinalCTA";
export default function Specialclasses() {
    return (
        <>
            <Navigation />
            <HeroSection />
            <HighlightsSection/>
                        <CountdownTimer />

            <SkillMastery />
            <WeeklyCurriculum />
            <TrainingPrograms />
            <WhoShouldJoin />
            <TrainerBio />
            <OurSuccess />
            <BenefitsSection />
            <PricingPlans />
                        <ConfidenceGuarantee />

            <RegistrationProcess />
                        <Testimonials />


            <Faq />
            <FinalCTA />
            <Footer />
        </>
    )

}