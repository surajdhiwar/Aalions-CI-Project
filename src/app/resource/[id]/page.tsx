'use client'
import React from 'react';
import { ChevronRight, Facebook, Linkedin, Twitter } from 'lucide-react';
 // Adjust the path if necessary
 // Adjust paths accordingly

import FooterSection from '~/app/_components/footer1';
import YourJourney from '~/app/_components/study-abroad/your-journey';
import NavigationSection from '~/app/_components/navigation1';
import Link from 'next/link';
import { blogData } from '~/app/_components/resource/blogData';
import Cards from '~/app/cost-of-studying/cards-studying';
import FAQ from '~/app/_components/study-abroad/faq';

interface PageProps {
  params: {
    id: string;
  };
}


export default function BlogPage({ params }: PageProps) {
  const blog = blogData.find((item) => item.id === Number(params.id));

    if (!blog) {
        return <div>Blog not found!</div>; // Show error if blog not found
    }

    return (
        <>
            <NavigationSection />

            {/* Breadcrumb navigation */}
            <div className="md:flex-row flex-col text-sm text-gray-600 px-5 sm:px-10 xl:px-30 mt-10">
                <div className="flex text-sm text-gray-600 flex-col md:flex-row mb-5 md:text-xl">
                    <div className="flex">
                        <Link href="/" className="hover:underline text-blue-600">Home</Link>
                        <ChevronRight className="w-4 h-4 md:h-7 md:w-6" />
                        <Link href="/blogs" className="hover:underline text-blue-600">Blogs</Link>
                        <ChevronRight className="w-4 h-4 md:h-7 md:w-6" />
                    </div>
                    <div>
                        <span className="text-blue-800">{blog.title}</span>
                    </div>
                </div>

                <h3 className="xl:text-4xl text-3xl lg:text-4xl mb-3 mt-10">{blog.title}</h3>
            </div>

            {/* Blog Content */}
            <div className="flex flex-col items-center xl:px-30 px-5 py-5">
                {/* Introduction */}
                <div>
                    <div key={blog.id} className="flex flex-col gap-4 md:text-justify">
                        {blog.image && (
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="rounded-3xl xl:h-[35rem]"
                            />
                        )}
                        {blog.description && (
                            <div className="xl:px-50 flex flex-col gap-5 md:px-20 mb-15">
                                {blog.description.map((para, index) => (
                                    <p key={index} className="text-xl">{para}</p> 
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Other Blog Sections */}
                <div className="flex flex-col gap-20 ">
                    {blog.sections?.map((section, index) => (
                        <div key={index} className="xl:px-50 flex flex-col gap-10 md:px-20 md:text-justify">
                            {section.heading && (
                                <h3 className="text-3xl text-blue-800 ">{section.heading}</h3>
                            )}
                            {section.description && (
                                <p className="text-xl">{section.description}</p>
                            )}
                            {section.list && (
                                <ul className="flex flex-col gap-4">
                                    {section.list.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>

               

                {/* Related Section (could be other blog links, CTA) */}
                <div className="px-10 xl:px-50">
                    {blog.relatedBlogs?.map((related, index) => (
                        <div key={index}>
                            {related.image && (
                                <img
                                    src={related.image}
                                    alt={related.title}
                                    className="w-[50rem] xl:h-100 rounded-2xl object-center"
                                />
                            )}
                            {related.description && (
                                <p className="xl:text-justify mt-10">{related.description}</p>
                            )}
                        </div>
                    ))}
                </div>
                 {/* FAQ Section */}
{blog.faq && blog.faq.length > 0 && (
                    <section className="bg-white py-14 px-4 md:px-20 scroll-mt-15">
                        <FAQ faqs={blog.faq} />
                    </section>
                )}


                 <p className='xl:px-18'> For any further information and to <span>{" "}</span>
                <Link href="/study-abroad/study-abroad-uk" className="text-blue-900  font-bold">Study in UK</Link>,
                <Link href="/study-abroad/study-abroad-usa" className="text-blue-900  font-bold">Study in USA</Link>,
                <Link href="/study-abroad/study-abroad-canada" className="text-blue-900  font-bold">Study in Canada</Link>,
                <Link href="/study-abroad/Study-Australia" className="text-blue-900  font-bold">Study in Australia</Link>,
                <Link href="/study-abroad/NewZealand" className="text-blue-900  font-bold">study in NewZealand</Link>,
                <Link href="/study-abroad/study-abroad-singapore" className="text-blue-900  font-bold">Study in Singapore</Link>,
                <Link href="/study-abroad/ireland" className="text-blue-900  font-bold">Study in Ireland</Link>,
                <Link href="/study-abroad/study-in-france" className="text-blue-900  font-bold">Study in France</Link>,
                <Link href="/study-abroad/Germany" className="text-blue-900  font-bold">Study in Germany</Link>, <span>{" "}</span>and many more, students can reach out to Edwise International and explore our comprehensive range of services.
            </p>
            </div>

              

            {/* Social Sharing */}
            <div className="px-4 xl:px-50">
                <div className="flex items-center gap-2 mt-15">
                    <p>Share Blog via :</p>
                    <span className="flex gap-4">
                        <Link href="https://facebook.com" className="bg-blue-800 text-white transform transition-transform hover:-translate-y-2 duration-200 rounded-full w-8 h-8 flex items-center justify-center">
                            <Facebook className="h-4 w-4" />
                        </Link>
                        <Link href="https://linkedin.com" className="bg-blue-800 text-white transform transition-transform hover:-translate-y-2 duration-200 rounded-full w-8 h-8 flex items-center justify-center">
                            <Linkedin className="h-4 w-4" />
                        </Link>
                        <Link href="https://twitter.com" className="bg-blue-800 text-white transform transition-transform hover:-translate-y-2 duration-200 rounded-full w-8 h-8 flex items-center justify-center">
                            <Twitter className="h-4 w-4" />
                        </Link>
                    </span>
                </div>
            </div>

            {/* Call to Action, Cards, and Other Sections */}
            <Cards />
            <YourJourney />
            <FooterSection />
        </>
    );
}