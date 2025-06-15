import { Layout } from "lucide-react";
import Navigation from "../_components/Navigation";
import Footer from "../_components/Footer";



const StudyInCanada = () => {
    return (

        <>
            <Navigation />

            <div >
                <div className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
                    <video
                        className="absolute  left-0 w-full h-full object-cover z-0"
                        src="video.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                    <div className="relative z-1 flex flex-col items-center justify-center w-full h-full">
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 text-center">
                            Study in the Canada
                        </h2>
                        <p className="text-lg md:text-2xl text-white text-center max-w-2xl">
                            Unlock your future with world-class education and vibrant student life in the Canada.
                        </p>
                    </div>
                </div>
                <div className="mx-40 my-8 space-y-5">
                    <h1 className="text-[35px]  font-bold text-center text-black drop-shadow-[0_0px_10px_rgba(0,0,0,0.3)] tracking-[2px]">
                        High quality education, eminence in academic, reasonability and excellence- Canada attracts attentions as an epitome study abroad destination.<br />
                    </h1>
                    <p className="text-[18px] text-gray-500">Canada entertains more than 250,000 international students & experiences an enormous increase in demand from overseas students every year..</p>
                    <h2 className="text-[30px] font-semibold">High quality education</h2>
                    <p className="text-[18px] text-gray-500">The Canada is one of the world’s most desired destinations to study higher education, with more than 500,000 international students getting enrolled each year.</p>
                    <ul className="list-disc ml-6 space-y-1">
                        <li>One of the world’s demanding destinations for international students. Canada universities are among the finest in the world & consistently perform well in world rankings. They also have a reputation for top-class research.</li>
                        <li> Canada higher education degrees & qualifications are acknowledged by employers & academics worldwide.</li>
                        <li>Students get the chance to enlarge the skills, knowledge, critical thinking, & connections to drive forward their careers.</li>
                    </ul>
                    <h2 className="text-[30px] font-semibold">Why choose higher education in the Canada?</h2>
                    <p className="text-[18px] text-gray-500">Being a part of the university in the Canada is a better way to enhance your knowledge, meet new people, experience a new culture, & enjoy new events. You get lot of support at university, & an opportunity to experience a well organised student lifestyle. Whatever your interests, there’s a wide range of clubs & societies, and a diverse social life on offer as well.</p>
                    <h2 className="text-[30px] font-semibold">The benefits:</h2>
                    <ul className="list-disc ml-6 sapce-y-1">
                        <li>Select from over 50,000 courses, in more than 25 subject areas.</li>
                        <li>Canada courses are generally shorter in comparison with other countries, assisting to reduce overall tuition fees & accommodation costs.</li>
                        <li>It is a possibility to work while you study too – find out more from Canada Visas and Immigration & the Canada Council for International Student Affairs.</li>
                    </ul>
                    <h2 className="text-[30px] font-semibold">It’s an amazing place to live & study</h2>
                    <p className="text-[18px] text-gray-500">The Canada is made up of England, Scotland, Northern Ireland, & Wales. Each country has well defined regions, each offering large cosmopolitan cities, towns, & countryside villages.</p>
                    <ul className="list-disc ml-6 space-y-1">
                        <li> The Canada is known for multicultural society, with a rich diversity of cultures, languages, & faiths.</li>
                        <li>Students get international sporting championships, widely varied cuisine, strong transport links, & famous music festivals.</li>
                    </ul>
                    <h2 className="text-[22px] font-semibold italic border-l-4 border-gray-500 pl-4">What you end up valuing the most perhaps a lot more than your course, & you can make friends for life.</h2>
                    <h2 className="text-[30px] font-semibold">Few things you should know about studying in the Canada.</h2>
                    <ol className="list-decimal ml-6 space-y-1">
                        <li>More than 395 universities & colleges, providing over 50,000 undergraduatelevel higher education courses across the Canada.</li>
                        <li> Canada higher education application is made through UCAS.</li>
                        <li>There are different deadlines for applying for different courses, & to different universities – you should look after the key dates and deadlines relevant to courses you are interested in.</li>
                        <li>You need to pay tuition fees – these vary depending on the university or college & course you opt. You may get financial help with your tuition fees, or a scholarship.</li>
                        <li>The amount of money you need to cover living costs is vary based on where you study. London & other large cities tend to be more expensive.</li>
                        <li>Many international students have to apply for a visa to study in the Cananda, & there are work permit restrictions & some English language qualifications you may require.</li>
                        <li>Universities suggest all applicants what standard of English is required for their courses. Most course providers ask you to demonstrate proficiency in English, or to take an approved English language test, if English is not your first language.</li>
                        <li>First year students often live in the university halls of residence (university accommodation) – but there are lot of other accommodation options.</li>
                    </ol>
                </div>
            </div>


            <Footer />
        </>



    );
};

export default StudyInCanada;
