import Navigation from "../_components/Navigation";
import Footer from "../_components/Footer";

const StudyInCanada = () => {
    return (
        <>
            <Navigation />

            {/* Hero Section */}
            <div>
                <div className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
                    <video
                        className="absolute left-0 w-full h-full object-cover z-0"
                        src="video.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-4 text-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                            Study in Canada
                        </h2>
                        <p className="text-base md:text-xl lg:text-2xl text-white max-w-3xl">
                            Unlock your future with world-class education and vibrant student life in Canada.
                        </p>
                    </div>
                </div>

                {/* Highlight Section */}
                <section className="bg-gradient-to-r from-blue-100 via-white to-blue-100 py-12 px-4 md:px-10 lg:px-20 shadow-inner">
                    <div className="max-w-5xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-blue-800 mb-6">
                            Study in Canada: A Gateway to Excellence
                        </h2>
                        <p className="text-lg md:text-xl text-gray-800 font-medium leading-relaxed mb-4">
                            <span className="text-blue-900 font-bold">High-quality education</span>, academic eminence, affordability, and unmatched opportunities —
                            Canada shines as a <span className="italic font-semibold">premier study abroad destination</span>.
                        </p>
                        <p className="text-lg md:text-xl text-gray-800 font-medium leading-relaxed">
                            Every year, <span className="font-bold text-blue-700">over 250,000 international students</span> choose Canada due to its welcoming and progressive academic environment.
                        </p>
                    </div>
                </section>

                {/* Main Section */}
                <section className="bg-white py-16 px-4 md:px-8 lg:px-20">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-4xl font-bold text-blue-800 text-center mb-6">
                            Why Study in Canada?
                        </h2>

                        <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto mb-6">
                            High quality education, eminence in academics, reasonability, and excellence — Canada attracts attention as an epitome of a study abroad destination.
                            Canada welcomes more than <span className="font-semibold">250,000 international students</span> and sees enormous growth in demand every year.
                        </p>

                        <div className="bg-blue-50 p-6 rounded-xl shadow-md mb-12 text-gray-700">
                            <p>
                                <span className="font-semibold">Excellent choice!</span> With affordable tuition, post-study work opportunities, and immigration prospects, Canada stands out as a top destination for global learners.
                            </p>
                        </div>

                        <h3 className="text-3xl font-semibold text-blue-700 mb-8 text-center">
                            Why Canada could be the right opportunity for you
                        </h3>

                        {/* Features */}
                        <div className="space-y-10 text-gray-800">
                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">Matchless Education</h3>
                                <p>
                                    The level of education & living standards in Canada are among the highest in all over the world. High academic standards of Canada and relentless quality controls mean that you will get a high-quality education that will unlock the doors for your career to secure your future.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">Affordable Education</h3>
                                <p>
                                    Living & tuition fees for international students in Canada are generally lower than in other countries such as the United States & the United Kingdom. The cost of going to
                                    school in Canada is reasonable and you can earn globally recognised qualifications that set you on the path to career success.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">Diversity</h3>
                                <p>
                                    Students living in Canada you can imagine a peaceful & multicultural environment with people who are amiable and interested in learning about new cultures. With almost all over the world’s ethnic groups represented in Canada, it is not arduous to find ethnic foods & recreation activities associated with specific cultures
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">Immigration Possibilities</h3>
                                <p>
                                    International graduates from Canadian higher education institutions could work in Canada for up to three years following the completion of their course by completing the Post-Graduation Work Permit Program called (PWPP). If you are willing to apply to be a permanent resident of Canada, this may assist you.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">Research Opportunities</h3>
                                <p>
                                    Research has been one of the key elements of a Canadian post-secondary education. You will have ample opportunities to be a part of this vivacious aspect of education. In Canada, the government & industry support research including medicine, agriculture, telecommunications, environmental science, & computer technology.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">Safe & Healthy Communities</h3>
                                <p>
                                    Canada as one of the best places in the world to live is ranked by The United Nations consistently. As an international student in Canada, you can enjoy all of the same
                                    freedoms that protect Canadians – a stable & peaceful society, respect for human rights and equality.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">World-class Language Education</h3>
                                <p>
                                    Canada is considered a world leader in language training & is a bilingual country as well. Canadian universities look after both French & English as a first & second language & this is an integral part of a Canadian education. This can improve your fluency &capacity for either language.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-blue-700 mb-2">Exciting Campus Life</h3>
                                <p>
                                    Post-secondary campuses of Canada offer you limitless possibilities for learning from Olympic-quality sports facilities to public concert halls & art galleries.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <Footer />
        </>
    );
};

export default StudyInCanada;
