import Link from "next/link";
import type { ReactNode } from "react";

type FAQType = {
  question: string;
  answer: ReactNode;
};

type AusisType = {
  description: ReactNode;
};

type HSectionDataType = {
  id: number;
  breadcrumb: {
    title: string;
    path: string;
  }[];
  heading: string;
  bannerImage: string;
  introParagraph: string;
  whyStudyInUSA: string[];
  bachelors: string[];
  masters: string[];
  universities: string[];
  costParagraphs: string[];
  scholarships: string[];
  faq: FAQType[];
  ausis: AusisType[];
};

const hsectionData: HSectionDataType = {
  id: 1, // Matches Resource blogData ID for "Cost of Studying in USA for Indian Students"
  breadcrumb: [
    { title: "Home", path: "/study-abroad" },
    { title: "Blogs", path: "" },
  ],
  heading: "Cost of Studying in USA for Indian Students",
  bannerImage: "../Cost-of-Study1-Ausis.webp",
  introParagraph: `The United States of America is one of the top study abroad destinations for Indian students due to its world-class institutions, cutting-edge research facilities, and career opportunities.`,
  whyStudyInUSA: [
    "Top ranking institutions: The USA has the majority of top-ranking colleges known for their academic excellence.",
    "Research opportunities: The USA offers a plethora of opportunities in academic and industrial research.",
    "Diverse and flexible programs: The country has the world’s most flexible education system.",
    "Gain a global perspective: Experience the diverse culture, ideas, and education system.",
    "Post-study work permit: The Graduate route permits students to work for 3 years after graduating.",
    "Universities with over 90% employment rate: Most of the universities in USA report excellent graduate outcomes.",
    "Specialized courses: The USA is well known for special education in data science, AI, and healthcare.",
    "Soft skills development: Study and communicate in English to boost your global employability.",
  ],
  bachelors: [
    "Bachelor of Computer Science (BCS)",
    "Bachelor of Data Science (BDS)",
    "Bachelor of Science (BSC)",
    "Bachelor of Engineering (BENG)",
    "Bachelor of Finance/Accounting",
  ],
  masters: [
    "Master of Business Administration",
    "Master of Pharmaceuticals",
    "MFA Creative Writing",
    "Master of Mechanical Engineering",
    "Master of Public Health",
    "Master of Business Analytics",
    "Master of International Business",
    "Master of Chemical Engineering",
    "Master of Data Science (MSDS)",
    "Master of Laws (LLM)",
  ],
  universities: [
    "California State University",
    "Brigham Young University",
    "Delta State University",
    "South Dakota State University",
    "Dakota State University",
    "City University of New York",
    "Mississippi University for Women",
    "University of North Georgia",
    "University of Florida",
    "Arizona State University",
    "Duke University",
    "Northeastern University",
    "Purdue University",
    "San Jose State University",
  ],
  costParagraphs: [
    `The tuition fees in USA for international students largely depends on the institution and program of study.`,
    `Fees to study in USA for undergraduate programs in public universities range from $10,000 to $30,000 per year.`,
  ],
  scholarships: [
    "Fulbright-Nehru Master's Fellowships",
    "Hubert H. Humphrey Fellowship Program",
    "Inlaks Shivdasani Foundation Scholarships",
    "Stanford Reliance Dhirubhai Fellowship",
    "AAUW International Fellowships",
    "Tata Scholarship for Cornell University",
    "University-Specific Scholarships",
  ],
  faq: [
    {
      question: "What is the difference between public and private universities?",
      answer: (
        <>
          Public universities are state-funded and generally have lower tuition fees, while private universities are
          funded through tuition and donations and may have higher costs.
        </>
      ),
    },
    {
      question: "Can students work while studying in the USA?",
      answer: (
        <>
          Yes, international students who study in USA on F1 visas can work on campus up to 20 hours a week during
          semesters and full-time during breaks.
        </>
      ),
    },
  ],
  ausis: [
    {
      description: (
        <>
          For further assistance, check our guides on{" "}
          <Link href="/study-abroad/study-abroad-uk" className="text-blue-900 font-bold">
            Study in UK
          </Link>
          ,{" "}
          <Link href="/study-abroad/study-abroad-usa" className="text-blue-900 font-bold">
            Study in USA
          </Link>
          ,{" "}
          <Link href="/study-abroad/study-abroad-canada" className="text-blue-900 font-bold">
            Study in Canada
          </Link>
          , and more.
        </>
      ),
    },
  ],
};

export default hsectionData;
